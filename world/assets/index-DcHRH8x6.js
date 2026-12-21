(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Pg="modulepreload",Lg=function(n,t){return new URL(n,t).href},Td={},Ig=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));s=r(e.map(h=>{if(h=Lg(h,i),h in Td)return;Td[h]=!0;const f=h.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!i)for(let v=a.length-1;v>=0;v--){const g=a[v];if(g.href===h&&(!f||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const m=document.createElement("link");if(m.rel=f?"stylesheet":Pg,f||(m.as="script"),m.crossOrigin="",m.href=h,l&&m.setAttribute("nonce",l),document.head.appendChild(m),f)return new Promise((v,g)=>{m.addEventListener("load",v),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},R0="duduri97-world-lang";function Dg(n,t,e){const i=new URLSearchParams(n).get("lang");return i==="ko"||i==="en"?i:t==="ko"||t==="en"?t:!e.length||e.some(s=>s.toLowerCase().startsWith("ko"))?"ko":"en"}function Ug(n){try{localStorage.setItem(R0,n)}catch{}}function Ng(){if(typeof document>"u")return"ko";let n=null;try{n=localStorage.getItem(R0)}catch{}return Dg(location.search,n,navigator.languages??[navigator.language])}const Ki=Ng(),Vs=Ki==="en"?(await Ig(async()=>{const{EN:n}=await import("./en-C8RD7ujo.js");return{EN:n}},[],import.meta.url)).EN:null,zg=(n,t)=>n.replace(/\{(\d+)\}/g,(e,i)=>String(t[Number(i)])),_=n=>(Vs==null?void 0:Vs[n])??n;function $t(n,...t){const e=n.reduce((i,s,o)=>o?`${i}{${o-1}}${s}`:s,"");return zg(_(e),t)}function kg(n){if(document.documentElement.lang=Ki,!Vs)return;document.title=`${_("포트폴리오 월드")} — duduri97`;const t=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);for(;t.nextNode();){const e=t.currentNode,i=e.nodeValue.trim();i&&Vs[i]&&(e.nodeValue=e.nodeValue.replace(i,Vs[i]))}for(const e of n.querySelectorAll("[aria-label], [title]"))for(const i of["aria-label","title"]){const s=e.getAttribute(i);s&&Vs[s]&&e.setAttribute(i,Vs[s])}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pu="174",Fg=0,Ad=1,Og=2,C0=1,P0=2,ms=3,Ks=0,ri=1,Qe=2,qs=0,vr=1,jn=2,Rd=3,Cd=4,Bg=5,So=100,Hg=101,Vg=102,Gg=103,Wg=104,Xg=200,$g=201,qg=202,Yg=203,Jh=204,Qh=205,jg=206,Zg=207,Kg=208,Jg=209,Qg=210,tx=211,ex=212,nx=213,ix=214,tf=0,ef=1,nf=2,Rr=3,sf=4,of=5,rf=6,af=7,vl=0,sx=1,ox=2,Ys=0,rx=1,ax=2,cx=3,lx=4,hx=5,fx=6,ux=7,L0=300,Cr=301,Pr=302,cf=303,lf=304,Ml=306,Ca=1e3,Eo=1001,hf=1002,_i=1003,dx=1004,sc=1005,is=1006,th=1007,To=1008,Ms=1009,I0=1010,D0=1011,Pa=1012,mu=1013,Io=1014,ss=1015,Ba=1016,gu=1017,xu=1018,Lr=1020,U0=35902,N0=1021,z0=1022,Hi=1023,k0=1024,F0=1025,Mr=1026,Ir=1027,_u=1028,yu=1029,O0=1030,vu=1031,Mu=1033,$c=33776,qc=33777,Yc=33778,jc=33779,ff=35840,uf=35841,df=35842,pf=35843,mf=36196,gf=37492,xf=37496,_f=37808,yf=37809,vf=37810,Mf=37811,bf=37812,Sf=37813,wf=37814,Ef=37815,Tf=37816,Af=37817,Rf=37818,Cf=37819,Pf=37820,Lf=37821,Zc=36492,If=36494,Df=36495,B0=36283,Uf=36284,Nf=36285,zf=36286,px=3200,mx=3201,bu=0,gx=1,Gs="",Ke="srgb",Dr="srgb-linear",sl="linear",qe="srgb",Ho=7680,Pd=519,xx=512,_x=513,yx=514,H0=515,vx=516,Mx=517,bx=518,Sx=519,kf=35044,Ld="300 es",xs=2e3,ol=2001;class kr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eh=Math.PI/180,Ff=180/Math.PI;function _s(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function wx(n,t){return(n%t+t)%t}function nh(n,t,e){return(1-e)*n+e*t}function es(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _e{constructor(t,e,i,s,o,r,a,c,l){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l)}set(t,e,i,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],m=i[8],v=s[0],g=s[3],p=s[6],M=s[1],w=s[4],y=s[7],R=s[2],A=s[5],D=s[8];return o[0]=r*v+a*M+c*R,o[3]=r*g+a*w+c*A,o[6]=r*p+a*y+c*D,o[1]=l*v+h*M+f*R,o[4]=l*g+h*w+f*A,o[7]=l*p+h*y+f*D,o[2]=d*v+u*M+m*R,o[5]=d*g+u*w+m*A,o[8]=d*p+u*y+m*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-i*o*h+i*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*r-a*l,d=a*c-h*o,u=l*o-r*c,m=e*f+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=f*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*r)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=u*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ih.makeScale(t,e)),this}rotate(t){return this.premultiply(ih.makeRotation(-t)),this}translate(t,e){return this.premultiply(ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ih=new _e;function V0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function rl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ex(){const n=rl("canvas");return n.style.display="block",n}const Id={};function yo(n){n in Id||(Id[n]=!0,console.warn(n))}function Tx(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Ax(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rx(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Dd=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ud=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cx(){const n={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===qe&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===qe&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?sl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dr]:{primaries:t,whitePoint:i,transfer:sl,toXYZ:Dd,fromXYZ:Ud,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:i,transfer:qe,toXYZ:Dd,fromXYZ:Ud,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),n}const ze=Cx();function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Vo;class Px{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vo===void 0&&(Vo=rl("canvas")),Vo.width=t.width,Vo.height=t.height;const i=Vo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Vo}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=rl("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ys(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ys(e[i]/255)*255):e[i]=ys(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lx=0;class Su{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(sh(s[r].image)):o.push(sh(s[r]))}else o=sh(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function sh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Px.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ix=0;class Kn extends kr{constructor(t=Kn.DEFAULT_IMAGE,e=Kn.DEFAULT_MAPPING,i=Eo,s=Eo,o=is,r=To,a=Hi,c=Ms,l=Kn.DEFAULT_ANISOTROPY,h=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=_s(),this.name="",this.source=new Su(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==L0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ca:t.x=t.x-Math.floor(t.x);break;case Eo:t.x=t.x<0?0:1;break;case hf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ca:t.y=t.y-Math.floor(t.y);break;case Eo:t.y=t.y<0?0:1;break;case hf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=L0;Kn.DEFAULT_ANISOTROPY=1;class xn{constructor(t=0,e=0,i=0,s=1){xn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,y=(u+1)/2,R=(p+1)/2,A=(h+d)/4,D=(f+v)/4,z=(m+g)/4;return w>y&&w>R?w<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(w),s=A/i,o=D/i):y>R?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=A/s,o=z/s):R<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(R),i=D/o,s=z/o),this.set(i,s,o,e),this}let M=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-v)/M,this.z=(d-h)/M,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dx extends kr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xn(0,0,t,e),this.scissorTest=!1,this.viewport=new xn(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:is,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Kn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Su(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Do extends Dx{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class G0 extends Kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Eo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ux extends Kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Eo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ws{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const d=o[r+0],u=o[r+1],m=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(f!==v||c!==d||l!==u||h!==m){let g=1-a;const p=c*d+l*u+h*m+f*v,M=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const R=Math.sqrt(w),A=Math.atan2(R,p*M);g=Math.sin(g*A)/R,a=Math.sin(a*A)/R}const y=a*M;if(c=c*g+d*y,l=l*g+u*y,h=h*g+m*y,f=f*g+v*y,g===1-a){const R=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=R,l*=R,h*=R,f*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=o[r],d=o[r+1],u=o[r+2],m=o[r+3];return t[e]=a*m+h*f+c*u-l*d,t[e+1]=c*m+h*d+l*f-a*u,t[e+2]=l*m+h*u+a*d-c*f,t[e+3]=h*m-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(o/2),d=c(i/2),u=c(s/2),m=c(o/2);switch(r){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-i*l,this._z=o*h+r*l+i*c-s*a,this._w=r*h-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=o*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,i=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*i),h=2*(a*e-o*s),f=2*(o*i-r*e);return this.x=e+c*l+r*f-a*h,this.y=i+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oh=new O,Nd=new ws;class No{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ni):Ni.fromBufferAttribute(o,r),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oc.copy(i.boundingBox)),oc.applyMatrix4(t.matrixWorld),this.union(oc)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qr),rc.subVectors(this.max,Qr),Go.subVectors(t.a,Qr),Wo.subVectors(t.b,Qr),Xo.subVectors(t.c,Qr),Is.subVectors(Wo,Go),Ds.subVectors(Xo,Wo),fo.subVectors(Go,Xo);let e=[0,-Is.z,Is.y,0,-Ds.z,Ds.y,0,-fo.z,fo.y,Is.z,0,-Is.x,Ds.z,0,-Ds.x,fo.z,0,-fo.x,-Is.y,Is.x,0,-Ds.y,Ds.x,0,-fo.y,fo.x,0];return!rh(e,Go,Wo,Xo,rc)||(e=[1,0,0,0,1,0,0,0,1],!rh(e,Go,Wo,Xo,rc))?!1:(ac.crossVectors(Is,Ds),e=[ac.x,ac.y,ac.z],rh(e,Go,Wo,Xo,rc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hs=[new O,new O,new O,new O,new O,new O,new O,new O],Ni=new O,oc=new No,Go=new O,Wo=new O,Xo=new O,Is=new O,Ds=new O,fo=new O,Qr=new O,rc=new O,ac=new O,uo=new O;function rh(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){uo.fromArray(n,o);const a=s.x*Math.abs(uo.x)+s.y*Math.abs(uo.y)+s.z*Math.abs(uo.z),c=t.dot(uo),l=e.dot(uo),h=i.dot(uo);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Nx=new No,ta=new O,ah=new O;class zo{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Nx.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);const e=ta.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ta,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(ah)),this.expandByPoint(ta.copy(t.center).sub(ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fs=new O,ch=new O,cc=new O,Us=new O,lh=new O,lc=new O,hh=new O;class bl{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ch.copy(t).add(e).multiplyScalar(.5),cc.copy(e).sub(t).normalize(),Us.copy(this.origin).sub(ch);const o=t.distanceTo(e)*.5,r=-this.direction.dot(cc),a=Us.dot(this.direction),c=-Us.dot(cc),l=Us.lengthSq(),h=Math.abs(1-r*r);let f,d,u,m;if(h>0)if(f=r*c-a,d=r*a-c,m=o*h,f>=0)if(d>=-m)if(d<=m){const v=1/h;f*=v,d*=v,u=f*(f+r*d+2*a)+d*(r*f+d+2*c)+l}else d=o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d=-o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-r*o+a)),d=f>0?-o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-o,-c),o),u=d*(d+2*c)+l):(f=Math.max(0,-(r*o+a)),d=f>0?o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l);else d=r>0?-o:o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ch).addScaledVector(cc,d),u}intersectSphere(t,e){fs.subVectors(t.center,this.origin);const i=fs.dot(this.direction),s=fs.dot(fs)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,i,s,o){lh.subVectors(e,t),lc.subVectors(i,t),hh.crossVectors(lh,lc);let r=this.direction.dot(hh),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Us.subVectors(this.origin,t);const c=a*this.direction.dot(lc.crossVectors(Us,lc));if(c<0)return null;const l=a*this.direction.dot(lh.cross(Us));if(l<0||c+l>r)return null;const h=-a*Us.dot(hh);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,i,s,o,r,a,c,l,h,f,d,u,m,v,g){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l,h,f,d,u,m,v,g)}set(t,e,i,s,o,r,a,c,l,h,f,d,u,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/$o.setFromMatrixColumn(t,0).length(),o=1/$o.setFromMatrixColumn(t,1).length(),r=1/$o.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const d=r*h,u=r*f,m=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+m*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=m+u*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,u=c*f,m=l*h,v=l*f;e[0]=d+v*a,e[4]=m*a-u,e[8]=r*l,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=u*a-m,e[6]=v+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,u=c*f,m=l*h,v=l*f;e[0]=d-v*a,e[4]=-r*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,u=r*f,m=a*h,v=a*f;e[0]=c*h,e[4]=m*l-u,e[8]=d*l+v,e[1]=c*f,e[5]=v*l+d,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,u=r*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-d*f,e[8]=m*f+u,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+m,e[10]=d-v*f}else if(t.order==="XZY"){const d=r*c,u=r*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+v,e[5]=r*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zx,t,kx)}lookAt(t,e,i){const s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Ns.crossVectors(i,ui),Ns.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Ns.crossVectors(i,ui)),Ns.normalize(),hc.crossVectors(ui,Ns),s[0]=Ns.x,s[4]=hc.x,s[8]=ui.x,s[1]=Ns.y,s[5]=hc.y,s[9]=ui.y,s[2]=Ns.z,s[6]=hc.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],m=i[2],v=i[6],g=i[10],p=i[14],M=i[3],w=i[7],y=i[11],R=i[15],A=s[0],D=s[4],z=s[8],x=s[12],S=s[1],P=s[5],I=s[9],C=s[13],N=s[2],B=s[6],F=s[10],J=s[14],H=s[3],nt=s[7],$=s[11],ht=s[15];return o[0]=r*A+a*S+c*N+l*H,o[4]=r*D+a*P+c*B+l*nt,o[8]=r*z+a*I+c*F+l*$,o[12]=r*x+a*C+c*J+l*ht,o[1]=h*A+f*S+d*N+u*H,o[5]=h*D+f*P+d*B+u*nt,o[9]=h*z+f*I+d*F+u*$,o[13]=h*x+f*C+d*J+u*ht,o[2]=m*A+v*S+g*N+p*H,o[6]=m*D+v*P+g*B+p*nt,o[10]=m*z+v*I+g*F+p*$,o[14]=m*x+v*C+g*J+p*ht,o[3]=M*A+w*S+y*N+R*H,o[7]=M*D+w*P+y*B+R*nt,o[11]=M*z+w*I+y*F+R*$,o[15]=M*x+w*C+y*J+R*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+o*c*f-s*l*f-o*a*d+i*l*d+s*a*u-i*c*u)+v*(+e*c*u-e*l*d+o*r*d-s*r*u+s*l*h-o*c*h)+g*(+e*l*f-e*a*u-o*r*f+i*r*u+o*a*h-i*l*h)+p*(-s*a*h-e*c*f+e*a*d+s*r*f-i*r*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],v=t[13],g=t[14],p=t[15],M=f*g*l-v*d*l+v*c*u-a*g*u-f*c*p+a*d*p,w=m*d*l-h*g*l-m*c*u+r*g*u+h*c*p-r*d*p,y=h*v*l-m*f*l+m*a*u-r*v*u-h*a*p+r*f*p,R=m*f*c-h*v*c-m*a*d+r*v*d+h*a*g-r*f*g,A=e*M+i*w+s*y+o*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/A;return t[0]=M*D,t[1]=(v*d*o-f*g*o-v*s*u+i*g*u+f*s*p-i*d*p)*D,t[2]=(a*g*o-v*c*o+v*s*l-i*g*l-a*s*p+i*c*p)*D,t[3]=(f*c*o-a*d*o-f*s*l+i*d*l+a*s*u-i*c*u)*D,t[4]=w*D,t[5]=(h*g*o-m*d*o+m*s*u-e*g*u-h*s*p+e*d*p)*D,t[6]=(m*c*o-r*g*o-m*s*l+e*g*l+r*s*p-e*c*p)*D,t[7]=(r*d*o-h*c*o+h*s*l-e*d*l-r*s*u+e*c*u)*D,t[8]=y*D,t[9]=(m*f*o-h*v*o-m*i*u+e*v*u+h*i*p-e*f*p)*D,t[10]=(r*v*o-m*a*o+m*i*l-e*v*l-r*i*p+e*a*p)*D,t[11]=(h*a*o-r*f*o-h*i*l+e*f*l+r*i*u-e*a*u)*D,t[12]=R*D,t[13]=(h*v*s-m*f*s+m*i*d-e*v*d-h*i*g+e*f*g)*D,t[14]=(m*a*s-r*v*s-m*i*c+e*v*c+r*i*g-e*a*g)*D,t[15]=(r*f*s-h*a*s+h*i*c-e*f*c-r*i*d+e*a*d)*D,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,f=a+a,d=o*l,u=o*h,m=o*f,v=r*h,g=r*f,p=a*f,M=c*l,w=c*h,y=c*f,R=i.x,A=i.y,D=i.z;return s[0]=(1-(v+p))*R,s[1]=(u+y)*R,s[2]=(m-w)*R,s[3]=0,s[4]=(u-y)*A,s[5]=(1-(d+p))*A,s[6]=(g+M)*A,s[7]=0,s[8]=(m+w)*D,s[9]=(g-M)*D,s[10]=(1-(d+v))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=$o.set(s[0],s[1],s[2]).length();const r=$o.set(s[4],s[5],s[6]).length(),a=$o.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],zi.copy(this);const l=1/o,h=1/r,f=1/a;return zi.elements[0]*=l,zi.elements[1]*=l,zi.elements[2]*=l,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=f,zi.elements[9]*=f,zi.elements[10]*=f,e.setFromRotationMatrix(zi),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=xs){const c=this.elements,l=2*o/(e-t),h=2*o/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let u,m;if(a===xs)u=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===ol)u=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=xs){const c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(r-o),d=(e+t)*l,u=(i+s)*h;let m,v;if(a===xs)m=(r+o)*f,v=-2*f;else if(a===ol)m=o*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const $o=new O,zi=new ye,zx=new O(0,0,0),kx=new O(1,1,1),Ns=new O,hc=new O,ui=new O,zd=new ye,kd=new ws;class Li{constructor(t=0,e=0,i=0,s=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Te(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class wu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fx=0;const Fd=new O,qo=new ws,us=new ye,fc=new O,ea=new O,Ox=new O,Bx=new ws,Od=new O(1,0,0),Bd=new O(0,1,0),Hd=new O(0,0,1),Vd={type:"added"},Hx={type:"removed"},Yo={type:"childadded",child:null},fh={type:"childremoved",child:null};class Sn extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const t=new O,e=new Li,i=new ws,s=new O(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new _e}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.multiply(qo),this}rotateOnWorldAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.premultiply(qo),this}rotateX(t){return this.rotateOnAxis(Od,t)}rotateY(t){return this.rotateOnAxis(Bd,t)}rotateZ(t){return this.rotateOnAxis(Hd,t)}translateOnAxis(t,e){return Fd.copy(t).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Od,t)}translateY(t){return this.translateOnAxis(Bd,t)}translateZ(t){return this.translateOnAxis(Hd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fc.copy(t):fc.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(ea,fc,this.up):us.lookAt(fc,ea,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),qo.setFromRotationMatrix(us),this.quaternion.premultiply(qo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vd),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hx),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vd),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,Ox),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,Bx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Sn.DEFAULT_UP=new O(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ki=new O,ds=new O,uh=new O,ps=new O,jo=new O,Zo=new O,Gd=new O,dh=new O,ph=new O,mh=new O,gh=new xn,xh=new xn,_h=new xn;class Ai{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ki.subVectors(t,e),s.cross(ki);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){ki.subVectors(s,e),ds.subVectors(i,e),uh.subVectors(t,e);const r=ki.dot(ki),a=ki.dot(ds),c=ki.dot(uh),l=ds.dot(ds),h=ds.dot(uh),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;const d=1/f,u=(l*c-a*h)*d,m=(r*h-a*c)*d;return o.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,i,s,o,r,a,c){return this.getBarycoord(t,e,i,s,ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ps.x),c.addScaledVector(r,ps.y),c.addScaledVector(a,ps.z),c)}static getInterpolatedAttribute(t,e,i,s,o,r){return gh.setScalar(0),xh.setScalar(0),_h.setScalar(0),gh.fromBufferAttribute(t,e),xh.fromBufferAttribute(t,i),_h.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(gh,o.x),r.addScaledVector(xh,o.y),r.addScaledVector(_h,o.z),r}static isFrontFacing(t,e,i,s){return ki.subVectors(i,e),ds.subVectors(t,e),ki.cross(ds).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),ki.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Ai.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;jo.subVectors(s,i),Zo.subVectors(o,i),dh.subVectors(t,i);const c=jo.dot(dh),l=Zo.dot(dh);if(c<=0&&l<=0)return e.copy(i);ph.subVectors(t,s);const h=jo.dot(ph),f=Zo.dot(ph);if(h>=0&&f<=h)return e.copy(s);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(i).addScaledVector(jo,r);mh.subVectors(t,o);const u=jo.dot(mh),m=Zo.dot(mh);if(m>=0&&u<=m)return e.copy(o);const v=u*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Zo,a);const g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Gd.subVectors(o,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(Gd,a);const p=1/(g+v+d);return r=v*p,a=d*p,e.copy(i).addScaledVector(jo,r).addScaledVector(Zo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const W0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},uc={h:0,s:0,l:0};function yh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ne{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=i,ze.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ze.workingColorSpace){if(t=wx(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=yh(r,o,t+1/3),this.g=yh(r,o,t),this.b=yh(r,o,t-1/3)}return ze.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const i=W0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ze.fromWorkingColorSpace(Wn.copy(this),t),Math.round(Te(Wn.r*255,0,255))*65536+Math.round(Te(Wn.g*255,0,255))*256+Math.round(Te(Wn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.fromWorkingColorSpace(Wn.copy(this),e);const i=Wn.r,s=Wn.g,o=Wn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case i:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-i)/f+2;break;case o:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ze.workingColorSpace){return ze.fromWorkingColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=Ke){ze.fromWorkingColorSpace(Wn.copy(this),t);const e=Wn.r,i=Wn.g,s=Wn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(uc);const i=nh(zs.h,uc.h,e),s=nh(zs.s,uc.s,e),o=nh(zs.l,uc.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new ne;ne.NAMES=W0;let Vx=0;class Es extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=vr,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=Qh,this.blendEquation=So,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(i.blending=this.blending),this.side!==Ks&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jh&&(i.blendSrc=this.blendSrc),this.blendDst!==Qh&&(i.blendDst=this.blendDst),this.blendEquation!==So&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ho&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ho&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ho&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class on extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const wn=new O,dc=new Dt;let Gx=0;class _n{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kf,this.updateRanges=[],this.gpuType=ss,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)dc.fromBufferAttribute(this,e),dc.applyMatrix3(t),this.setXY(e,dc.x,dc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=es(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=es(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=es(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=es(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kf&&(t.usage=this.usage),t}}class X0 extends _n{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class $0 extends _n{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Se extends _n{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Wx=0;const wi=new ye,vh=new Sn,Ko=new O,di=new No,na=new No,Pn=new O;class tn extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(V0(t)?$0:X0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new _e().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ko).negate(),this.translate(Ko.x,Ko.y,Ko.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Se(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new No);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];di.setFromBufferAttribute(o),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];na.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(di.min,na.min),di.expandByPoint(Pn),Pn.addVectors(di.max,na.max),di.expandByPoint(Pn)):(di.expandByPoint(na.min),di.expandByPoint(na.max))}di.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Pn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Pn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pn.fromBufferAttribute(a,l),c&&(Ko.fromBufferAttribute(t,l),Pn.add(Ko)),s=Math.max(s,i.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<i.count;z++)a[z]=new O,c[z]=new O;const l=new O,h=new O,f=new O,d=new Dt,u=new Dt,m=new Dt,v=new O,g=new O;function p(z,x,S){l.fromBufferAttribute(i,z),h.fromBufferAttribute(i,x),f.fromBufferAttribute(i,S),d.fromBufferAttribute(o,z),u.fromBufferAttribute(o,x),m.fromBufferAttribute(o,S),h.sub(l),f.sub(l),u.sub(d),m.sub(d);const P=1/(u.x*m.y-m.x*u.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(P),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(P),a[z].add(v),a[x].add(v),a[S].add(v),c[z].add(g),c[x].add(g),c[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let z=0,x=M.length;z<x;++z){const S=M[z],P=S.start,I=S.count;for(let C=P,N=P+I;C<N;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const w=new O,y=new O,R=new O,A=new O;function D(z){R.fromBufferAttribute(s,z),A.copy(R);const x=a[z];w.copy(x),w.sub(R.multiplyScalar(R.dot(x))).normalize(),y.crossVectors(A,x);const P=y.dot(c[z])<0?-1:1;r.setXYZW(z,w.x,w.y,w.z,P)}for(let z=0,x=M.length;z<x;++z){const S=M[z],P=S.start,I=S.count;for(let C=P,N=P+I;C<N;C+=3)D(t.getX(C+0)),D(t.getX(C+1)),D(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const s=new O,o=new O,r=new O,a=new O,c=new O,l=new O,h=new O,f=new O;if(t)for(let d=0,u=t.count;d<u;d+=3){const m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h);let u=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let p=0;p<h;p++)d[m++]=l[u++]}return new _n(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new tn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],f=o[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wd=new ye,po=new bl,pc=new zo,Xd=new O,mc=new O,gc=new O,xc=new O,Mh=new O,_c=new O,$d=new O,yc=new O;class ue extends Sn{constructor(t=new tn,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){_c.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],f=o[c];h!==0&&(Mh.fromBufferAttribute(f,t),r?_c.addScaledVector(Mh,h):_c.addScaledVector(Mh.sub(e),h))}e.add(_c)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(o),po.copy(t.ray).recast(t.near),!(pc.containsPoint(po.origin)===!1&&(po.intersectSphere(pc,Xd)===null||po.origin.distanceToSquared(Xd)>(t.far-t.near)**2))&&(Wd.copy(o).invert(),po.copy(t.ray).applyMatrix4(Wd),!(i.boundingBox!==null&&po.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,po)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,d=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=r[g.materialIndex],M=Math.max(g.start,u.start),w=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=M,R=w;y<R;y+=3){const A=a.getX(y),D=a.getX(y+1),z=a.getX(y+2);s=vc(this,p,t,i,l,h,f,A,D,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const M=a.getX(g),w=a.getX(g+1),y=a.getX(g+2);s=vc(this,r,t,i,l,h,f,M,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=r[g.materialIndex],M=Math.max(g.start,u.start),w=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let y=M,R=w;y<R;y+=3){const A=y,D=y+1,z=y+2;s=vc(this,p,t,i,l,h,f,A,D,z),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const M=g,w=g+1,y=g+2;s=vc(this,r,t,i,l,h,f,M,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Xx(n,t,e,i,s,o,r,a){let c;if(t.side===ri?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,t.side===Ks,a),c===null)return null;yc.copy(a),yc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(yc);return l<e.near||l>e.far?null:{distance:l,point:yc.clone(),object:n}}function vc(n,t,e,i,s,o,r,a,c,l){n.getVertexPosition(a,mc),n.getVertexPosition(c,gc),n.getVertexPosition(l,xc);const h=Xx(n,t,e,i,mc,gc,xc,$d);if(h){const f=new O;Ai.getBarycoord($d,mc,gc,xc,f),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,c,l,f,new Dt)),o&&(h.uv1=Ai.getInterpolatedAttribute(o,a,c,l,f,new Dt)),r&&(h.normal=Ai.getInterpolatedAttribute(r,a,c,l,f,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new O,materialIndex:0};Ai.getNormal(mc,gc,xc,d.normal),h.face=d,h.barycoord=f}return h}class Rt extends tn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],f=[];let d=0,u=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(f,2));function m(v,g,p,M,w,y,R,A,D,z,x){const S=y/D,P=R/z,I=y/2,C=R/2,N=A/2,B=D+1,F=z+1;let J=0,H=0;const nt=new O;for(let $=0;$<F;$++){const ht=$*P-C;for(let et=0;et<B;et++){const pt=et*S-I;nt[v]=pt*M,nt[g]=ht*w,nt[p]=N,l.push(nt.x,nt.y,nt.z),nt[v]=0,nt[g]=0,nt[p]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),f.push(et/D),f.push(1-$/z),J+=1}}for(let $=0;$<z;$++)for(let ht=0;ht<D;ht++){const et=d+ht+B*$,pt=d+ht+B*($+1),Z=d+(ht+1)+B*($+1),lt=d+(ht+1)+B*$;c.push(et,pt,lt),c.push(pt,Z,lt),H+=6}a.addGroup(u,H,x),u+=H,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ur(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function si(n){const t={};for(let e=0;e<n.length;e++){const i=Ur(n[e]);for(const s in i)t[s]=i[s]}return t}function $x(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function q0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}const qx={clone:Ur,merge:si};var Yx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Js extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yx,this.fragmentShader=jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=$x(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Y0 extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=xs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ks=new O,qd=new Dt,Yd=new Dt;class Ti extends Y0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ff*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ff*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,qd,Yd),e.subVectors(Yd,qd)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(eh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Jo=-90,Qo=1;class Zx extends Sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ti(Jo,Qo,t,e);s.layers=this.layers,this.add(s);const o=new Ti(Jo,Qo,t,e);o.layers=this.layers,this.add(o);const r=new Ti(Jo,Qo,t,e);r.layers=this.layers,this.add(r);const a=new Ti(Jo,Qo,t,e);a.layers=this.layers,this.add(a);const c=new Ti(Jo,Qo,t,e);c.layers=this.layers,this.add(c);const l=new Ti(Jo,Qo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===xs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class j0 extends Kn{constructor(t,e,i,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Cr,super(t,e,i,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kx extends Do{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new j0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:is}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rt(5,5,5),o=new Js({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:qs});o.uniforms.tEquirect.value=e;const r=new ue(s,o),a=e.minFilter;return e.minFilter===To&&(e.minFilter=is),new Zx(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class at extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jx={type:"move"};class bh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new at;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Eu{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=i}clone(){return new Eu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Qx extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class t_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kf,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_s()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_s()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ii=new O;class al{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=es(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=es(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=es(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=es(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=es(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),i=Ye(i,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new al(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rs extends Es{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let tr;const ia=new O,er=new O,nr=new O,ir=new Dt,sa=new Dt,Z0=new ye,Mc=new O,oa=new O,bc=new O,jd=new Dt,Sh=new Dt,Zd=new Dt;class bs extends Sn{constructor(t=new rs){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new tn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new t_(e,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new al(i,3,0,!1)),tr.setAttribute("uv",new al(i,2,3,!1))}this.geometry=tr,this.material=t,this.center=new Dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),Z0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-nr.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;Sc(Mc.set(-.5,-.5,0),nr,r,er,s,o),Sc(oa.set(.5,-.5,0),nr,r,er,s,o),Sc(bc.set(.5,.5,0),nr,r,er,s,o),jd.set(0,0),Sh.set(1,0),Zd.set(1,1);let a=t.ray.intersectTriangle(Mc,oa,bc,!1,ia);if(a===null&&(Sc(oa.set(-.5,.5,0),nr,r,er,s,o),Sh.set(0,1),a=t.ray.intersectTriangle(Mc,bc,oa,!1,ia),a===null))return;const c=t.ray.origin.distanceTo(ia);c<t.near||c>t.far||e.push({distance:c,point:ia.clone(),uv:Ai.getInterpolation(ia,Mc,oa,bc,jd,Sh,Zd,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Sc(n,t,e,i,s,o){ir.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(sa.x=o*ir.x-s*ir.y,sa.y=s*ir.x+o*ir.y):sa.copy(ir),n.copy(t),n.x+=sa.x,n.y+=sa.y,n.applyMatrix4(Z0)}class e_ extends Kn{constructor(t=null,e=1,i=1,s,o,r,a,c,l=_i,h=_i,f,d){super(null,r,a,c,l,h,s,o,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kd extends _n{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const sr=new ye,Jd=new ye,wc=[],Qd=new No,n_=new ye,ra=new ue,aa=new zo;class un extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,n_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new No),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),Qd.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(Qd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),aa.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),t.ray.intersectsSphere(aa)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,sr),Jd.multiplyMatrices(i,sr),ra.matrixWorld=Jd,ra.raycast(t,wc);for(let r=0,a=wc.length;r<a;r++){const c=wc[r];c.instanceId=o,c.object=this,e.push(c)}wc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Kd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new e_(new Float32Array(s*this.count),s,this.count,_u,ss));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wh=new O,i_=new O,s_=new _e;class vo{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=wh.subVectors(i,e).cross(i_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(wh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||s_.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mo=new zo,Ec=new O;class Tu{constructor(t=new vo,e=new vo,i=new vo,s=new vo,o=new vo,r=new vo){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xs){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],m=s[9],v=s[10],g=s[11],p=s[12],M=s[13],w=s[14],y=s[15];if(i[0].setComponents(c-o,d-l,g-u,y-p).normalize(),i[1].setComponents(c+o,d+l,g+u,y+p).normalize(),i[2].setComponents(c+r,d+h,g+m,y+M).normalize(),i[3].setComponents(c-r,d-h,g-m,y-M).normalize(),i[4].setComponents(c-a,d-f,g-v,y-w).normalize(),e===xs)i[5].setComponents(c+a,d+f,g+v,y+w).normalize();else if(e===ol)i[5].setComponents(a,f,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mo)}intersectsSprite(t){return mo.center.set(0,0,0),mo.radius=.7071067811865476,mo.applyMatrix4(t.matrixWorld),this.intersectsSphere(mo)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ec.x=s.normal.x>0?t.max.x:t.min.x,Ec.y=s.normal.y>0?t.max.y:t.min.y,Ec.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Au extends Es{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const cl=new O,ll=new O,tp=new ye,ca=new bl,Tc=new zo,Eh=new O,ep=new O;class o_ extends Sn{constructor(t=new tn,e=new Au){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)cl.fromBufferAttribute(e,s-1),ll.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=cl.distanceTo(ll);t.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(s),Tc.radius+=o,t.ray.intersectsSphere(Tc)===!1)return;tp.copy(s).invert(),ca.copy(t.ray).applyMatrix4(tp);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const u=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=u,g=m-1;v<g;v+=l){const p=h.getX(v),M=h.getX(v+1),w=Ac(this,t,ca,c,p,M,v);w&&e.push(w)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(u),p=Ac(this,t,ca,c,v,g,m-1);p&&e.push(p)}}else{const u=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let v=u,g=m-1;v<g;v+=l){const p=Ac(this,t,ca,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Ac(this,t,ca,c,m-1,u,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ac(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(cl.fromBufferAttribute(a,s),ll.fromBufferAttribute(a,o),e.distanceSqToSegment(cl,ll,Eh,ep)>i)return;Eh.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Eh);if(!(l<t.near||l>t.far))return{distance:l,point:ep.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const np=new O,ip=new O;class K0 extends o_{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)np.fromBufferAttribute(e,s),ip.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+np.distanceTo(ip);t.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kc extends Es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sp=new ye,Of=new bl,Rc=new zo,Cc=new O;class Th extends Sn{constructor(t=new tn,e=new Kc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(s),Rc.radius+=o,t.ray.intersectsSphere(Rc)===!1)return;sp.copy(s).invert(),Of.copy(t.ray).applyMatrix4(sp);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let m=d,v=u;m<v;m++){const g=l.getX(m);Cc.fromBufferAttribute(f,g),op(Cc,g,c,s,t,e,this)}}else{const d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let m=d,v=u;m<v;m++)Cc.fromBufferAttribute(f,m),op(Cc,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function op(n,t,e,i,s,o,r){const a=Of.distanceSqToPoint(n);if(a<e){const c=new O;Of.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Jn extends Kn{constructor(t,e,i,s,o,r,a,c,l){super(t,e,i,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class J0 extends Kn{constructor(t,e,i,s,o,r,a,c,l,h=Mr){if(h!==Mr&&h!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Mr&&(i=Io),i===void 0&&h===Ir&&(i=Lr),super(null,s,o,r,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_i,this.minFilter=c!==void 0?c:_i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Su(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class as{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);const h=i[s],d=i[s+1]-h,u=(r-h)/d;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Dt:new O);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new O,s=[],o=[],r=[],a=new O,c=new ye;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new O)}o[0]=new O,r[0]=new O;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Te(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,m))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(Te(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let m=1;m<=t;m++)o[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ru extends as{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Dt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class r_ extends Ru{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Cu(){let n=0,t=0,e=0,i=0;function s(o,r,a,c){n=o,t=a,e=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+f)+(c-a)/f;d*=h,u*=h,s(r,a,d,u)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Pc=new O,Ah=new Cu,Rh=new Cu,Ch=new Cu;class a_ extends as{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Pc.subVectors(s[0],s[1]).add(s[0]),l=Pc);const f=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Pc.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Pc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Ah.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,m,v,g),Rh.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,m,v,g),Ch.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Rh.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Ch.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Ah.calc(c),Rh.calc(c),Ch.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function rp(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+o+r)*c+(-3*e+3*i-2*o-r)*a+o*n+e}function c_(n,t){const e=1-n;return e*e*t}function l_(n,t){return 2*(1-n)*n*t}function h_(n,t){return n*n*t}function Ma(n,t,e,i){return c_(n,t)+l_(n,e)+h_(n,i)}function f_(n,t){const e=1-n;return e*e*e*t}function u_(n,t){const e=1-n;return 3*e*e*n*t}function d_(n,t){return 3*(1-n)*n*n*t}function p_(n,t){return n*n*n*t}function ba(n,t,e,i,s){return f_(n,t)+u_(n,e)+d_(n,i)+p_(n,s)}class Q0 extends as{constructor(t=new Dt,e=new Dt,i=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Dt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(ba(t,s.x,o.x,r.x,a.x),ba(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class m_ extends as{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(ba(t,s.x,o.x,r.x,a.x),ba(t,s.y,o.y,r.y,a.y),ba(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tm extends as{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class g_ extends as{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class em extends as{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Ma(t,s.x,o.x,r.x),Ma(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class x_ extends as{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Ma(t,s.x,o.x,r.x),Ma(t,s.y,o.y,r.y),Ma(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nm extends as{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(rp(a,c.x,l.x,h.x,f.x),rp(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}}var Bf=Object.freeze({__proto__:null,ArcCurve:r_,CatmullRomCurve3:a_,CubicBezierCurve:Q0,CubicBezierCurve3:m_,EllipseCurve:Ru,LineCurve:tm,LineCurve3:g_,QuadraticBezierCurve:em,QuadraticBezierCurve3:x_,SplineCurve:nm});class __ extends as{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bf[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Bf[s.type]().fromJSON(s))}return this}}class Hf extends __{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new tm(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new em(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new Q0(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s),new Dt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new nm(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,o,r,a,c),this}absellipse(t,e,i,s,o,r,a,c){const l=new Ru(t,e,i,s,o,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Sl extends tn{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Te(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,f=new O,d=new Dt,u=new O,m=new O,v=new O;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-g,u.z=p*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(m)}for(let M=0;M<=e;M++){const w=i+M*h*s,y=Math.sin(w),R=Math.cos(w);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*y,f.y=t[A].y,f.z=t[A].x*R,r.push(f.x,f.y,f.z),d.x=M/e,d.y=A/(t.length-1),a.push(d.x,d.y);const D=c[3*A+0]*y,z=c[3*A+1],x=c[3*A+0]*R;l.push(D,z,x)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){const y=w+M*t.length,R=y,A=y+t.length,D=y+t.length+1,z=y+1;o.push(R,A,z),o.push(D,z,A)}this.setIndex(o),this.setAttribute("position",new Se(r,3)),this.setAttribute("uv",new Se(a,2)),this.setAttribute("normal",new Se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sl(t.points,t.segments,t.phiStart,t.phiLength)}}class Ao extends Sl{constructor(t=1,e=1,i=4,s=8){const o=new Hf;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new Ao(t.radius,t.length,t.capSegments,t.radialSegments)}}class Vi extends tn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new O,h=new Dt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ut extends tn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],f=[],d=[],u=[];let m=0;const v=[],g=i/2;let p=0;M(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(u,2));function M(){const y=new O,R=new O;let A=0;const D=(e-t)/i;for(let z=0;z<=o;z++){const x=[],S=z/o,P=S*(e-t)+t;for(let I=0;I<=s;I++){const C=I/s,N=C*c+a,B=Math.sin(N),F=Math.cos(N);R.x=P*B,R.y=-S*i+g,R.z=P*F,f.push(R.x,R.y,R.z),y.set(B,D,F).normalize(),d.push(y.x,y.y,y.z),u.push(C,1-S),x.push(m++)}v.push(x)}for(let z=0;z<s;z++)for(let x=0;x<o;x++){const S=v[x][z],P=v[x+1][z],I=v[x+1][z+1],C=v[x][z+1];(t>0||x!==0)&&(h.push(S,P,C),A+=3),(e>0||x!==o-1)&&(h.push(P,I,C),A+=3)}l.addGroup(p,A,0),p+=A}function w(y){const R=m,A=new Dt,D=new O;let z=0;const x=y===!0?t:e,S=y===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*S,0),d.push(0,S,0),u.push(.5,.5),m++;const P=m;for(let I=0;I<=s;I++){const N=I/s*c+a,B=Math.cos(N),F=Math.sin(N);D.x=x*F,D.y=g*S,D.z=x*B,f.push(D.x,D.y,D.z),d.push(0,S,0),A.x=B*.5+.5,A.y=F*.5*S+.5,u.push(A.x,A.y),m++}for(let I=0;I<s;I++){const C=R+I,N=P+I;y===!0?h.push(N,N+1,C):h.push(N+1,N,C),z+=3}l.addGroup(p,z,y===!0?1:2),p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ut(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rn extends Ut{constructor(t=1,e=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new rn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wl extends tn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),l(i),h(),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(o.slice(),3)),this.setAttribute("uv",new Se(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const w=new O,y=new O,R=new O;for(let A=0;A<e.length;A+=3)u(e[A+0],w),u(e[A+1],y),u(e[A+2],R),c(w,y,R,M)}function c(M,w,y,R){const A=R+1,D=[];for(let z=0;z<=A;z++){D[z]=[];const x=M.clone().lerp(y,z/A),S=w.clone().lerp(y,z/A),P=A-z;for(let I=0;I<=P;I++)I===0&&z===A?D[z][I]=x:D[z][I]=x.clone().lerp(S,I/P)}for(let z=0;z<A;z++)for(let x=0;x<2*(A-z)-1;x++){const S=Math.floor(x/2);x%2===0?(d(D[z][S+1]),d(D[z+1][S]),d(D[z][S])):(d(D[z][S+1]),d(D[z+1][S+1]),d(D[z+1][S]))}}function l(M){const w=new O;for(let y=0;y<o.length;y+=3)w.x=o[y+0],w.y=o[y+1],w.z=o[y+2],w.normalize().multiplyScalar(M),o[y+0]=w.x,o[y+1]=w.y,o[y+2]=w.z}function h(){const M=new O;for(let w=0;w<o.length;w+=3){M.x=o[w+0],M.y=o[w+1],M.z=o[w+2];const y=g(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;r.push(y,1-R)}m(),f()}function f(){for(let M=0;M<r.length;M+=6){const w=r[M+0],y=r[M+2],R=r[M+4],A=Math.max(w,y,R),D=Math.min(w,y,R);A>.9&&D<.1&&(w<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),R<.2&&(r[M+4]+=1))}}function d(M){o.push(M.x,M.y,M.z)}function u(M,w){const y=M*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function m(){const M=new O,w=new O,y=new O,R=new O,A=new Dt,D=new Dt,z=new Dt;for(let x=0,S=0;x<o.length;x+=9,S+=6){M.set(o[x+0],o[x+1],o[x+2]),w.set(o[x+3],o[x+4],o[x+5]),y.set(o[x+6],o[x+7],o[x+8]),A.set(r[S+0],r[S+1]),D.set(r[S+2],r[S+3]),z.set(r[S+4],r[S+5]),R.copy(M).add(w).add(y).divideScalar(3);const P=g(R);v(A,S+0,M,P),v(D,S+2,w,P),v(z,S+4,y,P)}}function v(M,w,y,R){R<0&&M.x===1&&(r[w]=M.x-1),y.x===0&&y.z===0&&(r[w]=R/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wl(t.vertices,t.indices,t.radius,t.details)}}class Pu extends wl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pu(t.radius,t.detail)}}class Ha extends Hf{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Hf().fromJSON(s))}return this}}class y_{static triangulate(t,e,i=2){const s=e&&e.length,o=s?e[0]*i:t.length;let r=im(t,0,o,i,!0);const a=[];if(!r||r.next===r.prev)return a;let c,l,h,f,d,u,m;if(s&&(r=w_(t,e,r,i)),t.length>80*i){c=h=t[0],l=f=t[1];for(let v=i;v<o;v+=i)d=t[v],u=t[v+1],d<c&&(c=d),u<l&&(l=u),d>h&&(h=d),u>f&&(f=u);m=Math.max(h-c,f-l),m=m!==0?32767/m:0}return La(r,a,i,c,l,m,0),a}}function im(n,t,e,i,s){let o,r;if(s===N_(n,t,e,i)>0)for(o=t;o<e;o+=i)r=ap(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=ap(o,n[o],n[o+1],r);return r&&El(r,r.next)&&(Da(r),r=r.next),r}function Uo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(El(e,e.next)||mn(e.prev,e,e.next)===0)){if(Da(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function La(n,t,e,i,s,o,r){if(!n)return;!r&&o&&C_(n,i,s,o);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,o?M_(n,i,s,o):v_(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Da(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=b_(Uo(n),t,e),La(n,t,e,i,s,o,2)):r===2&&S_(n,t,e,i,s,o):La(Uo(n),t,e,i,s,o,1);break}}}function v_(n){const t=n.prev,e=n,i=n.next;if(mn(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,c=e.y,l=i.y,h=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,u=a>c?a>l?a:l:c>l?c:l;let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&ur(s,a,o,c,r,l,m.x,m.y)&&mn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function M_(n,t,e,i){const s=n.prev,o=n,r=n.next;if(mn(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,d=r.y,u=a<c?a<l?a:l:c<l?c:l,m=h<f?h<d?h:d:f<d?f:d,v=a>c?a>l?a:l:c>l?c:l,g=h>f?h>d?h:d:f>d?f:d,p=Vf(u,m,t,e,i),M=Vf(v,g,t,e,i);let w=n.prevZ,y=n.nextZ;for(;w&&w.z>=p&&y&&y.z<=M;){if(w.x>=u&&w.x<=v&&w.y>=m&&w.y<=g&&w!==s&&w!==r&&ur(a,h,c,f,l,d,w.x,w.y)&&mn(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=u&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==r&&ur(a,h,c,f,l,d,y.x,y.y)&&mn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=p;){if(w.x>=u&&w.x<=v&&w.y>=m&&w.y<=g&&w!==s&&w!==r&&ur(a,h,c,f,l,d,w.x,w.y)&&mn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=M;){if(y.x>=u&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==r&&ur(a,h,c,f,l,d,y.x,y.y)&&mn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function b_(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!El(s,o)&&sm(s,i,i.next,o)&&Ia(s,o)&&Ia(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),Da(i),Da(i.next),i=n=o),i=i.next}while(i!==n);return Uo(i)}function S_(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&I_(r,a)){let c=om(r,a);r=Uo(r,r.next),c=Uo(c,c.next),La(r,t,e,i,s,o,0),La(c,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function w_(n,t,e,i){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*i,c=o<r-1?t[o+1]*i:n.length,l=im(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(L_(l));for(s.sort(E_),o=0;o<s.length;o++)e=T_(s[o],e);return e}function E_(n,t){return n.x-t.x}function T_(n,t){const e=A_(n,t);if(!e)return t;const i=om(e,n);return Uo(i,i.next),Uo(e,e.next)}function A_(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,f;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&ur(r<l?o:i,r,c,l,r<l?i:o,r,e.x,e.y)&&(f=Math.abs(r-e.y)/(o-e.x),Ia(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&R_(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function R_(n,t){return mn(n.prev,n,t.prev)<0&&mn(t.next,n,n.next)<0}function C_(n,t,e,i){let s=n;do s.z===0&&(s.z=Vf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,P_(s)}function P_(n){let t,e,i,s,o,r,a,c,l=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,l*=2}while(r>1);return n}function Vf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function L_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ur(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function I_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!D_(n,t)&&(Ia(n,t)&&Ia(t,n)&&U_(n,t)&&(mn(n.prev,n,t.prev)||mn(n,t.prev,t))||El(n,t)&&mn(n.prev,n,n.next)>0&&mn(t.prev,t,t.next)>0)}function mn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function El(n,t){return n.x===t.x&&n.y===t.y}function sm(n,t,e,i){const s=Ic(mn(n,t,e)),o=Ic(mn(n,t,i)),r=Ic(mn(e,i,n)),a=Ic(mn(e,i,t));return!!(s!==o&&r!==a||s===0&&Lc(n,e,t)||o===0&&Lc(n,i,t)||r===0&&Lc(e,n,i)||a===0&&Lc(e,t,i))}function Lc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ic(n){return n>0?1:n<0?-1:0}function D_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&sm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ia(n,t){return mn(n.prev,n,n.next)<0?mn(n,t,n.next)>=0&&mn(n,n.prev,t)>=0:mn(n,t,n.prev)<0||mn(n,n.next,t)<0}function U_(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function om(n,t){const e=new Gf(n.i,n.x,n.y),i=new Gf(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function ap(n,t,e,i){const s=new Gf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Da(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gf(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function N_(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class js{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return js.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];cp(t),lp(i,t);let r=t.length;e.forEach(cp);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,lp(i,e[c]);const a=y_.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function cp(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function lp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Va extends tn{constructor(t=new Ha([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:z_;let w,y=!1,R,A,D,z;p&&(w=p.getSpacedPoints(h),y=!0,d=!1,R=p.computeFrenetFrames(h,!1),A=new O,D=new O,z=new O),d||(g=0,u=0,m=0,v=0);const x=a.extractPoints(l);let S=x.shape;const P=x.holes;if(!js.isClockWise(S)){S=S.reverse();for(let ft=0,ut=P.length;ft<ut;ft++){const k=P[ft];js.isClockWise(k)&&(P[ft]=k.reverse())}}const C=js.triangulateShape(S,P),N=S;for(let ft=0,ut=P.length;ft<ut;ft++){const k=P[ft];S=S.concat(k)}function B(ft,ut,k){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(ut,k)}const F=S.length,J=C.length;function H(ft,ut,k){let qt,K,q;const xt=ft.x-ut.x,Ct=ft.y-ut.y,Et=k.x-ft.x,U=k.y-ft.y,T=xt*xt+Ct*Ct,W=xt*U-Ct*Et;if(Math.abs(W)>Number.EPSILON){const _t=Math.sqrt(T),Tt=Math.sqrt(Et*Et+U*U),dt=ut.x-Ct/_t,It=ut.y+xt/_t,Mt=k.x-U/Tt,G=k.y+Et/Tt,te=((Mt-dt)*U-(G-It)*Et)/(xt*U-Ct*Et);qt=dt+xt*te-ft.x,K=It+Ct*te-ft.y;const At=qt*qt+K*K;if(At<=2)return new Dt(qt,K);q=Math.sqrt(At/2)}else{let _t=!1;xt>Number.EPSILON?Et>Number.EPSILON&&(_t=!0):xt<-Number.EPSILON?Et<-Number.EPSILON&&(_t=!0):Math.sign(Ct)===Math.sign(U)&&(_t=!0),_t?(qt=-Ct,K=xt,q=Math.sqrt(T)):(qt=xt,K=Ct,q=Math.sqrt(T/2))}return new Dt(qt/q,K/q)}const nt=[];for(let ft=0,ut=N.length,k=ut-1,qt=ft+1;ft<ut;ft++,k++,qt++)k===ut&&(k=0),qt===ut&&(qt=0),nt[ft]=H(N[ft],N[k],N[qt]);const $=[];let ht,et=nt.concat();for(let ft=0,ut=P.length;ft<ut;ft++){const k=P[ft];ht=[];for(let qt=0,K=k.length,q=K-1,xt=qt+1;qt<K;qt++,q++,xt++)q===K&&(q=0),xt===K&&(xt=0),ht[qt]=H(k[qt],k[q],k[xt]);$.push(ht),et=et.concat(ht)}for(let ft=0;ft<g;ft++){const ut=ft/g,k=u*Math.cos(ut*Math.PI/2),qt=m*Math.sin(ut*Math.PI/2)+v;for(let K=0,q=N.length;K<q;K++){const xt=B(N[K],nt[K],qt);Q(xt.x,xt.y,-k)}for(let K=0,q=P.length;K<q;K++){const xt=P[K];ht=$[K];for(let Ct=0,Et=xt.length;Ct<Et;Ct++){const U=B(xt[Ct],ht[Ct],qt);Q(U.x,U.y,-k)}}}const pt=m+v;for(let ft=0;ft<F;ft++){const ut=d?B(S[ft],et[ft],pt):S[ft];y?(D.copy(R.normals[0]).multiplyScalar(ut.x),A.copy(R.binormals[0]).multiplyScalar(ut.y),z.copy(w[0]).add(D).add(A),Q(z.x,z.y,z.z)):Q(ut.x,ut.y,0)}for(let ft=1;ft<=h;ft++)for(let ut=0;ut<F;ut++){const k=d?B(S[ut],et[ut],pt):S[ut];y?(D.copy(R.normals[ft]).multiplyScalar(k.x),A.copy(R.binormals[ft]).multiplyScalar(k.y),z.copy(w[ft]).add(D).add(A),Q(z.x,z.y,z.z)):Q(k.x,k.y,f/h*ft)}for(let ft=g-1;ft>=0;ft--){const ut=ft/g,k=u*Math.cos(ut*Math.PI/2),qt=m*Math.sin(ut*Math.PI/2)+v;for(let K=0,q=N.length;K<q;K++){const xt=B(N[K],nt[K],qt);Q(xt.x,xt.y,f+k)}for(let K=0,q=P.length;K<q;K++){const xt=P[K];ht=$[K];for(let Ct=0,Et=xt.length;Ct<Et;Ct++){const U=B(xt[Ct],ht[Ct],qt);y?Q(U.x,U.y+w[h-1].y,w[h-1].x+k):Q(U.x,U.y,f+k)}}}Z(),lt();function Z(){const ft=s.length/3;if(d){let ut=0,k=F*ut;for(let qt=0;qt<J;qt++){const K=C[qt];gt(K[2]+k,K[1]+k,K[0]+k)}ut=h+g*2,k=F*ut;for(let qt=0;qt<J;qt++){const K=C[qt];gt(K[0]+k,K[1]+k,K[2]+k)}}else{for(let ut=0;ut<J;ut++){const k=C[ut];gt(k[2],k[1],k[0])}for(let ut=0;ut<J;ut++){const k=C[ut];gt(k[0]+F*h,k[1]+F*h,k[2]+F*h)}}i.addGroup(ft,s.length/3-ft,0)}function lt(){const ft=s.length/3;let ut=0;wt(N,ut),ut+=N.length;for(let k=0,qt=P.length;k<qt;k++){const K=P[k];wt(K,ut),ut+=K.length}i.addGroup(ft,s.length/3-ft,1)}function wt(ft,ut){let k=ft.length;for(;--k>=0;){const qt=k;let K=k-1;K<0&&(K=ft.length-1);for(let q=0,xt=h+g*2;q<xt;q++){const Ct=F*q,Et=F*(q+1),U=ut+qt+Ct,T=ut+K+Ct,W=ut+K+Et,_t=ut+qt+Et;Lt(U,T,W,_t)}}}function Q(ft,ut,k){c.push(ft),c.push(ut),c.push(k)}function gt(ft,ut,k){St(ft),St(ut),St(k);const qt=s.length/3,K=M.generateTopUV(i,s,qt-3,qt-2,qt-1);le(K[0]),le(K[1]),le(K[2])}function Lt(ft,ut,k,qt){St(ft),St(ut),St(qt),St(ut),St(k),St(qt);const K=s.length/3,q=M.generateSideWallUV(i,s,K-6,K-3,K-2,K-1);le(q[0]),le(q[1]),le(q[3]),le(q[1]),le(q[2]),le(q[3])}function St(ft){s.push(c[ft*3+0]),s.push(c[ft*3+1]),s.push(c[ft*3+2])}function le(ft){o.push(ft.x),o.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return k_(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bf[s.type]().fromJSON(s)),new Va(i,t.options)}}const z_={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new Dt(o,r),new Dt(a,c),new Dt(l,h)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],v=t[o*3],g=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new Dt(r,1-c),new Dt(l,1-f),new Dt(d,1-m),new Dt(v,1-p)]:[new Dt(a,1-c),new Dt(h,1-f),new Dt(u,1-m),new Dt(g,1-p)]}};function k_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ko extends wl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ko(t.radius,t.detail)}}class gn extends tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const M=p*d-r;for(let w=0;w<l;w++){const y=w*f-o;m.push(y,-M,0),v.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const w=M+l*p,y=M+l*(p+1),R=M+1+l*(p+1),A=M+1+l*p;u.push(w,y,A),u.push(y,R,A)}this.setIndex(u),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.widthSegments,t.heightSegments)}}class to extends tn{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const d=(e-t)/s,u=new O,m=new Dt;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){const p=o+g/i*r;u.x=f*Math.cos(p),u.y=f*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let v=0;v<s;v++){const g=v*(i+1);for(let p=0;p<i;p++){const M=p+g,w=M,y=M+i+1,R=M+i+2,A=M+1;a.push(w,y,A),a.push(y,R,A)}}this.setIndex(a),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new to(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Tl extends tn{constructor(t=new Ha([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(r,2));function l(h){const f=s.length/3,d=h.extractPoints(e);let u=d.shape;const m=d.holes;js.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){const M=m[g];js.isClockWise(M)===!0&&(m[g]=M.reverse())}const v=js.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){const M=m[g];u=u.concat(M)}for(let g=0,p=u.length;g<p;g++){const M=u[g];s.push(M.x,M.y,0),o.push(0,0,1),r.push(M.x,M.y)}for(let g=0,p=v.length;g<p;g++){const M=v[g],w=M[0]+f,y=M[1]+f,R=M[2]+f;i.push(w,y,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return F_(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new Tl(i,t.curveSegments)}}function F_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Jt extends tn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const h=[],f=new O,d=new O,u=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const M=[],w=p/i;let y=0;p===0&&r===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){const A=R/e;f.x=-t*Math.cos(s+A*o)*Math.sin(r+w*a),f.y=t*Math.cos(r+w*a),f.z=t*Math.sin(s+A*o)*Math.sin(r+w*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),g.push(A+y,1-w),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const w=h[p][M+1],y=h[p][M],R=h[p+1][M],A=h[p+1][M+1];(p!==0||r>0)&&u.push(w,y,A),(p!==i-1||c<Math.PI)&&u.push(y,R,A)}this.setIndex(u),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Qn extends tn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new O,f=new O,d=new O;for(let u=0;u<=i;u++)for(let m=0;m<=s;m++){const v=m/s*o,g=u/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=s;m++){const v=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,M=(s+1)*u+m;r.push(v,g,M),r.push(g,p,M)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Lu extends tn{constructor(t=1,e=.4,i=64,s=8,o=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:s,p:o,q:r},i=Math.floor(i),s=Math.floor(s);const a=[],c=[],l=[],h=[],f=new O,d=new O,u=new O,m=new O,v=new O,g=new O,p=new O;for(let w=0;w<=i;++w){const y=w/i*o*Math.PI*2;M(y,o,r,t,u),M(y+.01,o,r,t,m),g.subVectors(m,u),p.addVectors(m,u),v.crossVectors(g,p),p.crossVectors(v,g),v.normalize(),p.normalize();for(let R=0;R<=s;++R){const A=R/s*Math.PI*2,D=-e*Math.cos(A),z=e*Math.sin(A);f.x=u.x+(D*p.x+z*v.x),f.y=u.y+(D*p.y+z*v.y),f.z=u.z+(D*p.z+z*v.z),c.push(f.x,f.y,f.z),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),h.push(w/i),h.push(R/s)}}for(let w=1;w<=i;w++)for(let y=1;y<=s;y++){const R=(s+1)*(w-1)+(y-1),A=(s+1)*w+(y-1),D=(s+1)*w+y,z=(s+1)*(w-1)+y;a.push(R,A,z),a.push(A,D,z)}this.setIndex(a),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2));function M(w,y,R,A,D){const z=Math.cos(w),x=Math.sin(w),S=R/y*w,P=Math.cos(S);D.x=A*(2+P)*.5*z,D.y=A*(2+P)*x*.5,D.z=A*Math.sin(S)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lu(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class O_ extends tn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new O,o=new O;if(t.index!==null){const r=t.attributes.position,a=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){const f=c[l],d=f.start,u=f.count;for(let m=d,v=d+u;m<v;m+=3)for(let g=0;g<3;g++){const p=a.getX(m+g),M=a.getX(m+(g+1)%3);s.fromBufferAttribute(r,p),o.fromBufferAttribute(r,M),hp(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,c=r.count/3;a<c;a++)for(let l=0;l<3;l++){const h=3*a+l,f=3*a+(l+1)%3;s.fromBufferAttribute(r,h),o.fromBufferAttribute(r,f),hp(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new Se(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function hp(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}class Nr extends Es{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ne(16777215),this.specular=new ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ve extends Es{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class B_ extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=px,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class H_ extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class rm extends Sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class V_ extends rm{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ph=new ye,fp=new O,up=new O;class G_{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tu,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new xn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(fp),up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(up),e.updateMatrixWorld(),Ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class am extends Y0{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class W_ extends G_{constructor(){super(new am(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class X_ extends rm{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new W_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $_ extends Ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class q_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=dp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=dp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function dp(){return performance.now()}const pp=new ye;class mp{constructor(t,e,i=0,s=1/0){this.ray=new bl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new wu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pp),this}intersectObject(t,e=!0,i=[]){return Wf(t,this,i,e),i.sort(gp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Wf(t[s],this,i,e);return i.sort(gp),i}}function gp(n,t){return n.distance-t.distance}function Wf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Wf(o[r],t,e,!0)}}function xp(n,t,e,i){const s=Y_(i);switch(e){case N0:return n*t;case k0:return n*t;case F0:return n*t*2;case _u:return n*t/s.components*s.byteLength;case yu:return n*t/s.components*s.byteLength;case O0:return n*t*2/s.components*s.byteLength;case vu:return n*t*2/s.components*s.byteLength;case z0:return n*t*3/s.components*s.byteLength;case Hi:return n*t*4/s.components*s.byteLength;case Mu:return n*t*4/s.components*s.byteLength;case $c:case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yc:case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uf:case pf:return Math.max(n,16)*Math.max(t,8)/4;case ff:case df:return Math.max(n,8)*Math.max(t,8)/2;case mf:case gf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _f:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Mf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Sf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ef:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Tf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Af:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Rf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Cf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Pf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Lf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zc:case If:case Df:return Math.ceil(n/4)*Math.ceil(t/4)*16;case B0:case Uf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Nf:case zf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y_(n){switch(n){case Ms:case I0:return{byteLength:1,components:1};case Pa:case D0:case Ba:return{byteLength:2,components:1};case gu:case xu:return{byteLength:2,components:4};case Io:case mu:case ss:return{byteLength:4,components:1};case U0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cm(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function j_(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){const m=f[d],v=f[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,f[d]=v)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){const v=f[u];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var Z_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K_=`#ifdef USE_ALPHAHASH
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
#endif`,J_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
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
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y1=`#define PI 3.141592653589793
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
} // validated`,v1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M1=`vec3 transformedNormal = objectNormal;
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
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T1="gl_FragColor = linearToOutputTexel( gl_FragColor );",A1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k1=`#ifdef USE_GRADIENTMAP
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
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H1=`uniform bool receiveShadow;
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
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,G1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q1=`PhysicalMaterial material;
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
#endif`,Y1=`struct PhysicalMaterial {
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
}`,j1=`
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
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ly=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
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
#endif`,uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_y=`#ifdef USE_NORMALMAP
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
#endif`,yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,Ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fy=`#ifdef USE_SKINNING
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
#endif`,Oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,By=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zy=`uniform sampler2D t2D;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`#include <common>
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
}`,nv=`#if DEPTH_PACKING == 3200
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
}`,iv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`uniform float scale;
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
}`,cv=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,xv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,Mv=`#define TOON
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
}`,bv=`#define TOON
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
}`,Sv=`uniform float size;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Tv=`uniform vec3 color;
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
}`,Av=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:Z_,alphahash_pars_fragment:K_,alphamap_fragment:J_,alphamap_pars_fragment:Q_,alphatest_fragment:t1,alphatest_pars_fragment:e1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:s1,batching_vertex:o1,begin_vertex:r1,beginnormal_vertex:a1,bsdfs:c1,iridescence_fragment:l1,bumpmap_pars_fragment:h1,clipping_planes_fragment:f1,clipping_planes_pars_fragment:u1,clipping_planes_pars_vertex:d1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:x1,color_vertex:_1,common:y1,cube_uv_reflection_fragment:v1,defaultnormal_vertex:M1,displacementmap_pars_vertex:b1,displacementmap_vertex:S1,emissivemap_fragment:w1,emissivemap_pars_fragment:E1,colorspace_fragment:T1,colorspace_pars_fragment:A1,envmap_fragment:R1,envmap_common_pars_fragment:C1,envmap_pars_fragment:P1,envmap_pars_vertex:L1,envmap_physical_pars_fragment:V1,envmap_vertex:I1,fog_vertex:D1,fog_pars_vertex:U1,fog_fragment:N1,fog_pars_fragment:z1,gradientmap_pars_fragment:k1,lightmap_pars_fragment:F1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:B1,lights_pars_begin:H1,lights_toon_fragment:G1,lights_toon_pars_fragment:W1,lights_phong_fragment:X1,lights_phong_pars_fragment:$1,lights_physical_fragment:q1,lights_physical_pars_fragment:Y1,lights_fragment_begin:j1,lights_fragment_maps:Z1,lights_fragment_end:K1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:ty,logdepthbuf_vertex:ey,map_fragment:ny,map_pars_fragment:iy,map_particle_fragment:sy,map_particle_pars_fragment:oy,metalnessmap_fragment:ry,metalnessmap_pars_fragment:ay,morphinstance_vertex:cy,morphcolor_vertex:ly,morphnormal_vertex:hy,morphtarget_pars_vertex:fy,morphtarget_vertex:uy,normal_fragment_begin:dy,normal_fragment_maps:py,normal_pars_fragment:my,normal_pars_vertex:gy,normal_vertex:xy,normalmap_pars_fragment:_y,clearcoat_normal_fragment_begin:yy,clearcoat_normal_fragment_maps:vy,clearcoat_pars_fragment:My,iridescence_pars_fragment:by,opaque_fragment:Sy,packing:wy,premultiplied_alpha_fragment:Ey,project_vertex:Ty,dithering_fragment:Ay,dithering_pars_fragment:Ry,roughnessmap_fragment:Cy,roughnessmap_pars_fragment:Py,shadowmap_pars_fragment:Ly,shadowmap_pars_vertex:Iy,shadowmap_vertex:Dy,shadowmask_pars_fragment:Uy,skinbase_vertex:Ny,skinning_pars_vertex:zy,skinning_vertex:ky,skinnormal_vertex:Fy,specularmap_fragment:Oy,specularmap_pars_fragment:By,tonemapping_fragment:Hy,tonemapping_pars_fragment:Vy,transmission_fragment:Gy,transmission_pars_fragment:Wy,uv_pars_fragment:Xy,uv_pars_vertex:$y,uv_vertex:qy,worldpos_vertex:Yy,background_vert:jy,background_frag:Zy,backgroundCube_vert:Ky,backgroundCube_frag:Jy,cube_vert:Qy,cube_frag:tv,depth_vert:ev,depth_frag:nv,distanceRGBA_vert:iv,distanceRGBA_frag:sv,equirect_vert:ov,equirect_frag:rv,linedashed_vert:av,linedashed_frag:cv,meshbasic_vert:lv,meshbasic_frag:hv,meshlambert_vert:fv,meshlambert_frag:uv,meshmatcap_vert:dv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:xv,meshphong_frag:_v,meshphysical_vert:yv,meshphysical_frag:vv,meshtoon_vert:Mv,meshtoon_frag:bv,points_vert:Sv,points_frag:wv,shadow_vert:Ev,shadow_frag:Tv,sprite_vert:Av,sprite_frag:Rv},Vt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Ji={basic:{uniforms:si([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:si([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:si([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:si([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:si([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:si([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:si([Vt.points,Vt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:si([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:si([Vt.common,Vt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:si([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:si([Vt.sprite,Vt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:si([Vt.common,Vt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:si([Vt.lights,Vt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Ji.physical={uniforms:si([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Dc={r:0,b:0,g:0},go=new Li,Cv=new ye;function Pv(n,t,e,i,s,o,r){const a=new ne(0);let c=o===!0?0:1,l,h,f=null,d=0,u=null;function m(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function v(w){let y=!1;const R=m(w);R===null?p(a,c):R&&R.isColor&&(p(R,1),y=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,y){const R=m(y);R&&(R.isCubeTexture||R.mapping===Ml)?(h===void 0&&(h=new ue(new Rt(1,1,1),new Js({name:"BackgroundCubeMaterial",uniforms:Ur(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,D,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),go.copy(y.backgroundRotation),go.x*=-1,go.y*=-1,go.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(go.y*=-1,go.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(go)),h.material.toneMapped=ze.getTransfer(R.colorSpace)!==qe,(f!==R||d!==R.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=R,d=R.version,u=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new ue(new gn(2,2),new Js({name:"BackgroundMaterial",uniforms:Ur(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ze.getTransfer(R.colorSpace)!==qe,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||d!==R.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=R,d=R.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,y){w.getRGB(Dc,q0(n)),i.buffers.color.setClear(Dc.r,Dc.g,Dc.b,y,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:v,addToRenderList:g,dispose:M}}function Lv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(S,P,I,C,N){let B=!1;const F=f(C,I,P);o!==F&&(o=F,l(o.object)),B=u(S,C,I,N),B&&m(S,C,I,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,y(S,P,I,C),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,P,I){const C=I.wireframe===!0;let N=i[S.id];N===void 0&&(N={},i[S.id]=N);let B=N[P.id];B===void 0&&(B={},N[P.id]=B);let F=B[C];return F===void 0&&(F=d(c()),B[C]=F),F}function d(S){const P=[],I=[],C=[];for(let N=0;N<e;N++)P[N]=0,I[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:C,object:S,attributes:{},index:null}}function u(S,P,I,C){const N=o.attributes,B=P.attributes;let F=0;const J=I.getAttributes();for(const H in J)if(J[H].location>=0){const $=N[H];let ht=B[H];if(ht===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor)),$===void 0||$.attribute!==ht||ht&&$.data!==ht.data)return!0;F++}return o.attributesNum!==F||o.index!==C}function m(S,P,I,C){const N={},B=P.attributes;let F=0;const J=I.getAttributes();for(const H in J)if(J[H].location>=0){let $=B[H];$===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&($=S.instanceColor));const ht={};ht.attribute=$,$&&$.data&&(ht.data=$.data),N[H]=ht,F++}o.attributes=N,o.attributesNum=F,o.index=C}function v(){const S=o.newAttributes;for(let P=0,I=S.length;P<I;P++)S[P]=0}function g(S){p(S,0)}function p(S,P){const I=o.newAttributes,C=o.enabledAttributes,N=o.attributeDivisors;I[S]=1,C[S]===0&&(n.enableVertexAttribArray(S),C[S]=1),N[S]!==P&&(n.vertexAttribDivisor(S,P),N[S]=P)}function M(){const S=o.newAttributes,P=o.enabledAttributes;for(let I=0,C=P.length;I<C;I++)P[I]!==S[I]&&(n.disableVertexAttribArray(I),P[I]=0)}function w(S,P,I,C,N,B,F){F===!0?n.vertexAttribIPointer(S,P,I,N,B):n.vertexAttribPointer(S,P,I,C,N,B)}function y(S,P,I,C){v();const N=C.attributes,B=I.getAttributes(),F=P.defaultAttributeValues;for(const J in B){const H=B[J];if(H.location>=0){let nt=N[J];if(nt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const $=nt.normalized,ht=nt.itemSize,et=t.get(nt);if(et===void 0)continue;const pt=et.buffer,Z=et.type,lt=et.bytesPerElement,wt=Z===n.INT||Z===n.UNSIGNED_INT||nt.gpuType===mu;if(nt.isInterleavedBufferAttribute){const Q=nt.data,gt=Q.stride,Lt=nt.offset;if(Q.isInstancedInterleavedBuffer){for(let St=0;St<H.locationSize;St++)p(H.location+St,Q.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let St=0;St<H.locationSize;St++)g(H.location+St);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let St=0;St<H.locationSize;St++)w(H.location+St,ht/H.locationSize,Z,$,gt*lt,(Lt+ht/H.locationSize*St)*lt,wt)}else{if(nt.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)p(H.location+Q,nt.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Q=0;Q<H.locationSize;Q++)g(H.location+Q);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let Q=0;Q<H.locationSize;Q++)w(H.location+Q,ht/H.locationSize,Z,$,ht*lt,ht/H.locationSize*Q*lt,wt)}}else if(F!==void 0){const $=F[J];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(H.location,$);break;case 3:n.vertexAttrib3fv(H.location,$);break;case 4:n.vertexAttrib4fv(H.location,$);break;default:n.vertexAttrib1fv(H.location,$)}}}}M()}function R(){z();for(const S in i){const P=i[S];for(const I in P){const C=P[I];for(const N in C)h(C[N].object),delete C[N];delete P[I]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const I in P){const C=P[I];for(const N in C)h(C[N].object),delete C[N];delete P[I]}delete i[S.id]}function D(S){for(const P in i){const I=i[P];if(I[S.id]===void 0)continue;const C=I[S.id];for(const N in C)h(C[N].object),delete C[N];delete I[S.id]}}function z(){x(),r=!0,o!==s&&(o=s,l(o.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:D,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function Iv(n,t,e){let i;function s(l){i=l}function o(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)r(l[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*d[v];e.update(m,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dv(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(D){return!(D!==Hi&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const z=D===Ba&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Ms&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ss&&!z)}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:R,maxSamples:A}}function Uv(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new vo,a=new _e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||o&&!g)o?h(null):l();else{const M=o?0:i,w=M*4;let y=p.clippingState||null;c.value=y,y=h(m,d,w,u);for(let R=0;R!==w;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=u+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,y=u;w!==v;++w,y+=4)r.copy(f[w]).applyMatrix4(M,a),r.normal.toArray(g,y),g[y+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Nv(n){let t=new WeakMap;function e(r,a){return a===cf?r.mapping=Cr:a===lf&&(r.mapping=Pr),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===cf||a===lf)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Kx(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const dr=4,_p=[.125,.215,.35,.446,.526,.582],wo=20,Lh=new am,yp=new ne;let Ih=null,Dh=0,Uh=0,Nh=!1;const Mo=(1+Math.sqrt(5))/2,or=1/Mo,vp=[new O(-Mo,or,0),new O(Mo,or,0),new O(-or,0,Mo),new O(or,0,Mo),new O(0,Mo,-or),new O(0,Mo,or),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],zv=new O;class Mp{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=zv}=o;Ih=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ih,Dh,Uh),this._renderer.xr.enabled=Nh,t.scissorTest=!1,Uc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cr||t.mapping===Pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ih=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:is,minFilter:is,generateMipmaps:!1,type:Ba,format:Hi,colorSpace:Dr,depthBuffer:!1},s=bp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bp(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kv(o)),this._blurMaterial=Fv(o,t,e)}return s}_compileMaterial(t){const e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Lh)}_sceneToCubeUV(t,e,i,s,o){const c=new Ti(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(yp),f.toneMapping=Ys,f.autoClear=!1;const m=new on({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),v=new ue(new Rt,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(yp),g=!0);for(let M=0;M<6;M++){const w=M%3;w===0?(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[M],o.y,o.z)):w===1?(c.up.set(0,0,l[M]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[M],o.z)):(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[M]));const y=this._cubeSize;Uc(s,w*y,M>2?y:0,y,y),f.setRenderTarget(s),g&&f.render(v,c),f.render(t,c)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Cr||t.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new ue(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Uc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,Lh)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=vp[(s-o-1)%vp.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ue(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*wo-1),v=o/m,g=isFinite(o)?1+Math.floor(h*v):wo;g>wo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${wo}`);const p=[];let M=0;for(let D=0;D<wo;++D){const z=D/v,x=Math.exp(-z*z/2);p.push(x),D===0?M+=x:D<g&&(M+=2*x)}for(let D=0;D<p.length;D++)p[D]=p[D]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:w}=this;d.dTheta.value=m,d.mipInt.value=w-i;const y=this._sizeLods[s],R=3*y*(s>w-dr?s-w+dr:0),A=4*(this._cubeSize-y);Uc(e,R,A,3*y,2*y),c.setRenderTarget(e),c.render(f,Lh)}}function kv(n){const t=[],e=[],i=[];let s=n;const o=n-dr+1+_p.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>n-dr?c=_p[r-n+dr-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,v=3,g=2,p=1,M=new Float32Array(v*m*u),w=new Float32Array(g*m*u),y=new Float32Array(p*m*u);for(let A=0;A<u;A++){const D=A%3*2/3-1,z=A>2?0:-1,x=[D,z,0,D+2/3,z,0,D+2/3,z+1,0,D,z,0,D+2/3,z+1,0,D,z+1,0];M.set(x,v*m*A),w.set(d,g*m*A);const S=[A,A,A,A,A,A];y.set(S,p*m*A)}const R=new tn;R.setAttribute("position",new _n(M,v)),R.setAttribute("uv",new _n(w,g)),R.setAttribute("faceIndex",new _n(y,p)),t.push(R),s>dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function bp(n,t,e){const i=new Do(n,t,e);return i.texture.mapping=Ml,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Fv(n,t,e){const i=new Float32Array(wo),s=new O(0,1,0);return new Js({name:"SphericalGaussianBlur",defines:{n:wo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function Sp(){return new Js({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function wp(){return new Js({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qs,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function Ov(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===cf||c===lf,h=c===Cr||c===Pr;if(l||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Mp(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Mp(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Bv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&yo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hv(n,t,e,i){const s={},o=new WeakMap;function r(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",r),delete s[d.id];const u=o.get(d);u&&(t.remove(u),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){const d=[],u=f.index,m=f.attributes.position;let v=0;if(u!==null){const M=u.array;v=u.version;for(let w=0,y=M.length;w<y;w+=3){const R=M[w+0],A=M[w+1],D=M[w+2];d.push(R,A,A,D,D,R)}}else if(m!==void 0){const M=m.array;v=m.version;for(let w=0,y=M.length/3-1;w<y;w+=3){const R=w+0,A=w+1,D=w+2;d.push(R,A,A,D,D,R)}}else return;const g=new(V0(d)?$0:X0)(d,1);g.version=v;const p=o.get(f);p&&t.remove(p),o.set(f,g)}function h(f){const d=o.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Vv(n,t,e){let i;function s(d){i=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,u){n.drawElements(i,u,o,d*r),e.update(u,i,1)}function l(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,o,d*r,m),e.update(u,i,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,i,1)}function f(d,u,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/r,u[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,o,d,0,v,0,m);let p=0;for(let M=0;M<m;M++)p+=u[M]*v[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Gv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Wv(n,t,e){const i=new WeakMap,s=new xn;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let x=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let w=0;u===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let y=a.attributes.position.count*w,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const A=new Float32Array(y*R*4*f),D=new G0(A,y,R,f);D.type=ss,D.needsUpdate=!0;const z=w*4;for(let S=0;S<f;S++){const P=g[S],I=p[S],C=M[S],N=y*R*4*S;for(let B=0;B<P.count;B++){const F=B*z;u===!0&&(s.fromBufferAttribute(P,B),A[N+F+0]=s.x,A[N+F+1]=s.y,A[N+F+2]=s.z,A[N+F+3]=0),m===!0&&(s.fromBufferAttribute(I,B),A[N+F+4]=s.x,A[N+F+5]=s.y,A[N+F+6]=s.z,A[N+F+7]=0),v===!0&&(s.fromBufferAttribute(C,B),A[N+F+8]=s.x,A[N+F+9]=s.y,A[N+F+10]=s.z,A[N+F+11]=C.itemSize===4?s.w:1)}}d={count:f,texture:D,size:new Dt(y,R)},i.set(a,d),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];const m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function Xv(n,t,e,i){let s=new WeakMap;function o(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const lm=new Kn,Ep=new J0(1,1),hm=new G0,fm=new Ux,um=new j0,Tp=[],Ap=[],Rp=new Float32Array(16),Cp=new Float32Array(9),Pp=new Float32Array(4);function Fr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Tp[s];if(o===void 0&&(o=new Float32Array(s),Tp[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function Rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Al(n,t){let e=Ap[t];e===void 0&&(e=new Int32Array(t),Ap[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $v(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2fv(this.addr,t),Cn(e,t)}}function Yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;n.uniform3fv(this.addr,t),Cn(e,t)}}function jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4fv(this.addr,t),Cn(e,t)}}function Zv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Pp.set(i),n.uniformMatrix2fv(this.addr,!1,Pp),Cn(e,i)}}function Kv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Cp.set(i),n.uniformMatrix3fv(this.addr,!1,Cp),Cn(e,i)}}function Jv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Rp.set(i),n.uniformMatrix4fv(this.addr,!1,Rp),Cn(e,i)}}function Qv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function tM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2iv(this.addr,t),Cn(e,t)}}function eM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3iv(this.addr,t),Cn(e,t)}}function nM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4iv(this.addr,t),Cn(e,t)}}function iM(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function sM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2uiv(this.addr,t),Cn(e,t)}}function oM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3uiv(this.addr,t),Cn(e,t)}}function rM(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4uiv(this.addr,t),Cn(e,t)}}function aM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Ep.compareFunction=H0,o=Ep):o=lm,e.setTexture2D(t||o,s)}function cM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fm,s)}function lM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||um,s)}function hM(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||hm,s)}function fM(n){switch(n){case 5126:return $v;case 35664:return qv;case 35665:return Yv;case 35666:return jv;case 35674:return Zv;case 35675:return Kv;case 35676:return Jv;case 5124:case 35670:return Qv;case 35667:case 35671:return tM;case 35668:case 35672:return eM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return oM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return hM}}function uM(n,t){n.uniform1fv(this.addr,t)}function dM(n,t){const e=Fr(t,this.size,2);n.uniform2fv(this.addr,e)}function pM(n,t){const e=Fr(t,this.size,3);n.uniform3fv(this.addr,e)}function mM(n,t){const e=Fr(t,this.size,4);n.uniform4fv(this.addr,e)}function gM(n,t){const e=Fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xM(n,t){const e=Fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _M(n,t){const e=Fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yM(n,t){n.uniform1iv(this.addr,t)}function vM(n,t){n.uniform2iv(this.addr,t)}function MM(n,t){n.uniform3iv(this.addr,t)}function bM(n,t){n.uniform4iv(this.addr,t)}function SM(n,t){n.uniform1uiv(this.addr,t)}function wM(n,t){n.uniform2uiv(this.addr,t)}function EM(n,t){n.uniform3uiv(this.addr,t)}function TM(n,t){n.uniform4uiv(this.addr,t)}function AM(n,t,e){const i=this.cache,s=t.length,o=Al(e,s);Rn(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||lm,o[r])}function RM(n,t,e){const i=this.cache,s=t.length,o=Al(e,s);Rn(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||fm,o[r])}function CM(n,t,e){const i=this.cache,s=t.length,o=Al(e,s);Rn(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||um,o[r])}function PM(n,t,e){const i=this.cache,s=t.length,o=Al(e,s);Rn(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||hm,o[r])}function LM(n){switch(n){case 5126:return uM;case 35664:return dM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return xM;case 35676:return _M;case 5124:case 35670:return yM;case 35667:case 35671:return vM;case 35668:case 35672:return MM;case 35669:case 35673:return bM;case 5125:return SM;case 36294:return wM;case 36295:return EM;case 36296:return TM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return PM}}class IM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fM(e.type)}}class DM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=LM(e.type)}}class UM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const zh=/(\w+)(\])?(\[|\.)?/g;function Lp(n,t){n.seq.push(t),n.map[t.id]=t}function NM(n,t,e){const i=n.name,s=i.length;for(zh.lastIndex=0;;){const o=zh.exec(i),r=zh.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Lp(e,l===void 0?new IM(a,n,t):new DM(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new UM(a),Lp(e,f)),e=f}}}class Jc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);NM(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Ip(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const zM=37297;let kM=0;function FM(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Dp=new _e;function OM(n){ze._getMatrix(Dp,ze.workingColorSpace,n);const t=`mat3( ${Dp.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(n)){case sl:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Up(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+FM(n.getShaderSource(t),r)}else return s}function BM(n,t){const e=OM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function HM(n,t){let e;switch(t){case rx:e="Linear";break;case ax:e="Reinhard";break;case cx:e="Cineon";break;case lx:e="ACESFilmic";break;case fx:e="AgX";break;case ux:e="Neutral";break;case hx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nc=new O;function VM(){ze.getLuminanceCoefficients(Nc);const n=Nc.x.toFixed(4),t=Nc.y.toFixed(4),e=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function WM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function XM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function pa(n){return n!==""}function Np(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $M=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xf(n){return n.replace($M,YM)}const qM=new Map;function YM(n,t){let e=Me[t];if(e===void 0){const i=qM.get(t);if(i!==void 0)e=Me[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xf(e)}const jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(n){return n.replace(jM,ZM)}function ZM(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Fp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function KM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===C0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===P0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ms&&(t="SHADOWMAP_TYPE_VSM"),t}function JM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Pr:t="ENVMAP_TYPE_CUBE";break;case Ml:t="ENVMAP_TYPE_CUBE_UV";break}return t}function QM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Pr:t="ENVMAP_MODE_REFRACTION";break}return t}function tb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vl:t="ENVMAP_BLENDING_MULTIPLY";break;case sx:t="ENVMAP_BLENDING_MIX";break;case ox:t="ENVMAP_BLENDING_ADD";break}return t}function eb(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function nb(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=KM(e),l=JM(e),h=QM(e),f=tb(e),d=eb(e),u=GM(e),m=WM(o),v=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(pa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(pa).join(`
`),p.length>0&&(p+=`
`)):(g=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),p=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ys?"#define TONE_MAPPING":"",e.toneMapping!==Ys?Me.tonemapping_pars_fragment:"",e.toneMapping!==Ys?HM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,BM("linearToOutputTexel",e.outputColorSpace),VM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pa).join(`
`)),r=Xf(r),r=Np(r,e),r=zp(r,e),a=Xf(a),a=Np(a,e),a=zp(a,e),r=kp(r),a=kp(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=M+g+r,y=M+p+a,R=Ip(s,s.VERTEX_SHADER,w),A=Ip(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function D(P){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),C=s.getShaderInfoLog(R).trim(),N=s.getShaderInfoLog(A).trim();let B=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,R,A);else{const J=Up(s,R,"vertex"),H=Up(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+J+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(C===""||N==="")&&(F=!1);F&&(P.diagnostics={runnable:B,programLog:I,vertexShader:{log:C,prefix:g},fragmentShader:{log:N,prefix:p}})}s.deleteShader(R),s.deleteShader(A),z=new Jc(s,v),x=XM(s,v)}let z;this.getUniforms=function(){return z===void 0&&D(this),z};let x;this.getAttributes=function(){return x===void 0&&D(this),x};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,zM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kM++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}let ib=0;class sb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ob(t),e.set(t,i)),i}}class ob{constructor(t){this.id=ib++,this.code=t,this.usedTimes=0}}function rb(n,t,e,i,s,o,r){const a=new wu,c=new sb,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,P,I,C){const N=I.fog,B=C.geometry,F=x.isMeshStandardMaterial?I.environment:null,J=(x.isMeshStandardMaterial?e:t).get(x.envMap||F),H=J&&J.mapping===Ml?J.image.height:null,nt=m[x.type];x.precision!==null&&(u=s.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ht=$!==void 0?$.length:0;let et=0;B.morphAttributes.position!==void 0&&(et=1),B.morphAttributes.normal!==void 0&&(et=2),B.morphAttributes.color!==void 0&&(et=3);let pt,Z,lt,wt;if(nt){const Le=Ji[nt];pt=Le.vertexShader,Z=Le.fragmentShader}else pt=x.vertexShader,Z=x.fragmentShader,c.update(x),lt=c.getVertexShaderID(x),wt=c.getFragmentShaderID(x);const Q=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Lt=C.isInstancedMesh===!0,St=C.isBatchedMesh===!0,le=!!x.map,ft=!!x.matcap,ut=!!J,k=!!x.aoMap,qt=!!x.lightMap,K=!!x.bumpMap,q=!!x.normalMap,xt=!!x.displacementMap,Ct=!!x.emissiveMap,Et=!!x.metalnessMap,U=!!x.roughnessMap,T=x.anisotropy>0,W=x.clearcoat>0,_t=x.dispersion>0,Tt=x.iridescence>0,dt=x.sheen>0,It=x.transmission>0,Mt=T&&!!x.anisotropyMap,G=W&&!!x.clearcoatMap,te=W&&!!x.clearcoatNormalMap,At=W&&!!x.clearcoatRoughnessMap,jt=Tt&&!!x.iridescenceMap,ie=Tt&&!!x.iridescenceThicknessMap,ee=dt&&!!x.sheenColorMap,Zt=dt&&!!x.sheenRoughnessMap,we=!!x.specularMap,me=!!x.specularColorMap,ke=!!x.specularIntensityMap,X=It&&!!x.transmissionMap,Bt=It&&!!x.thicknessMap,mt=!!x.gradientMap,yt=!!x.alphaMap,Ht=x.alphaTest>0,Wt=!!x.alphaHash,re=!!x.extensions;let en=Ys;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(en=n.toneMapping);const an={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:pt,fragmentShader:Z,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:St,batchingColor:St&&C._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&C.instanceColor!==null,instancingMorph:Lt&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Dr,alphaToCoverage:!!x.alphaToCoverage,map:le,matcap:ft,envMap:ut,envMapMode:ut&&J.mapping,envMapCubeUVHeight:H,aoMap:k,lightMap:qt,bumpMap:K,normalMap:q,displacementMap:d&&xt,emissiveMap:Ct,normalMapObjectSpace:q&&x.normalMapType===gx,normalMapTangentSpace:q&&x.normalMapType===bu,metalnessMap:Et,roughnessMap:U,anisotropy:T,anisotropyMap:Mt,clearcoat:W,clearcoatMap:G,clearcoatNormalMap:te,clearcoatRoughnessMap:At,dispersion:_t,iridescence:Tt,iridescenceMap:jt,iridescenceThicknessMap:ie,sheen:dt,sheenColorMap:ee,sheenRoughnessMap:Zt,specularMap:we,specularColorMap:me,specularIntensityMap:ke,transmission:It,transmissionMap:X,thicknessMap:Bt,gradientMap:mt,opaque:x.transparent===!1&&x.blending===vr&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:Ht,alphaHash:Wt,combine:x.combine,mapUv:le&&v(x.map.channel),aoMapUv:k&&v(x.aoMap.channel),lightMapUv:qt&&v(x.lightMap.channel),bumpMapUv:K&&v(x.bumpMap.channel),normalMapUv:q&&v(x.normalMap.channel),displacementMapUv:xt&&v(x.displacementMap.channel),emissiveMapUv:Ct&&v(x.emissiveMap.channel),metalnessMapUv:Et&&v(x.metalnessMap.channel),roughnessMapUv:U&&v(x.roughnessMap.channel),anisotropyMapUv:Mt&&v(x.anisotropyMap.channel),clearcoatMapUv:G&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&v(x.sheenRoughnessMap.channel),specularMapUv:we&&v(x.specularMap.channel),specularColorMapUv:me&&v(x.specularColorMap.channel),specularIntensityMapUv:ke&&v(x.specularIntensityMap.channel),transmissionMapUv:X&&v(x.transmissionMap.channel),thicknessMapUv:Bt&&v(x.thicknessMap.channel),alphaMapUv:yt&&v(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(q||T),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(le||yt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:gt,skinning:C.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:en,decodeVideoTexture:le&&x.map.isVideoTexture===!0&&ze.getTransfer(x.map.colorSpace)===qe,decodeVideoTextureEmissive:Ct&&x.emissiveMap.isVideoTexture===!0&&ze.getTransfer(x.emissiveMap.colorSpace)===qe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qe,flipSided:x.side===ri,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:re&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&x.extensions.multiDraw===!0||St)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an}function p(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(M(S,x),w(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function M(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function w(x,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){const S=m[x.type];let P;if(S){const I=Ji[S];P=qx.clone(I.uniforms)}else P=x.uniforms;return P}function R(x,S){let P;for(let I=0,C=h.length;I<C;I++){const N=h[I];if(N.cacheKey===S){P=N,++P.usedTimes;break}}return P===void 0&&(P=new nb(n,S,x,o),h.push(P)),P}function A(x){if(--x.usedTimes===0){const S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),x.destroy()}}function D(x){c.remove(x)}function z(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:A,releaseShaderCache:D,programs:h,dispose:z}}function ab(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function cb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Op(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bp(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(f,d,u,m,v,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),t++,p}function a(f,d,u,m,v,g){const p=r(f,d,u,m,v,g);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(f,d,u,m,v,g){const p=r(f,d,u,m,v,g);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||cb),i.length>1&&i.sort(d||Op),s.length>1&&s.sort(d||Op)}function h(){for(let f=t,d=n.length;f<d;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function lb(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Bp,n.set(i,[r])):s>=o.length?(r=new Bp,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function hb(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new ne};break;case"SpotLight":e={position:new O,direction:new O,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function fb(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let ub=0;function db(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function pb(n){const t=new hb,e=fb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);const s=new O,o=new ye,r=new ye;function a(l){let h=0,f=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let u=0,m=0,v=0,g=0,p=0,M=0,w=0,y=0,R=0,A=0,D=0;l.sort(db);for(let x=0,S=l.length;x<S;x++){const P=l[x],I=P.color,C=P.intensity,N=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*C,f+=I.g*C,d+=I.b*C;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],C);D++}else if(P.isDirectionalLight){const F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,H=e.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.directionalShadow[u]=H,i.directionalShadowMap[u]=B,i.directionalShadowMatrix[u]=P.shadow.matrix,M++}i.directional[u]=F,u++}else if(P.isSpotLight){const F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(I).multiplyScalar(C),F.distance=N,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[v]=F;const J=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,J.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[v]=J.matrix,P.castShadow){const H=e.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=B,y++}v++}else if(P.isRectAreaLight){const F=t.get(P);F.color.copy(I).multiplyScalar(C),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=F,g++}else if(P.isPointLight){const F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){const J=P.shadow,H=e.get(P);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=P.shadow.matrix,w++}i.point[m]=F,m++}else if(P.isHemisphereLight){const F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(C),F.groundColor.copy(P.groundColor).multiplyScalar(C),i.hemi[p]=F,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const z=i.hash;(z.directionalLength!==u||z.pointLength!==m||z.spotLength!==v||z.rectAreaLength!==g||z.hemiLength!==p||z.numDirectionalShadows!==M||z.numPointShadows!==w||z.numSpotShadows!==y||z.numSpotMaps!==R||z.numLightProbes!==D)&&(i.directional.length=u,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=y+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=D,z.directionalLength=u,z.pointLength=m,z.spotLength=v,z.rectAreaLength=g,z.hemiLength=p,z.numDirectionalShadows=M,z.numPointShadows=w,z.numSpotShadows=y,z.numSpotMaps=R,z.numLightProbes=D,i.version=ub++)}function c(l,h){let f=0,d=0,u=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const w=l[p];if(w.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(w.isSpotLight){const y=i.spot[u];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(w.isRectAreaLight){const y=i.rectArea[m];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),r.identity(),o.copy(w.matrixWorld),o.premultiply(g),r.extractRotation(o),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),m++}else if(w.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:i}}function Hp(n){const t=new pb(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function o(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function mb(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Hp(n),t.set(s,[a])):o>=r.length?(a=new Hp(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xb=`uniform sampler2D shadow_pass;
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
}`;function _b(n,t,e){let i=new Tu;const s=new Dt,o=new Dt,r=new xn,a=new B_({depthPacking:mx}),c=new H_,l={},h=e.maxTextureSize,f={[Ks]:ri,[ri]:Ks,[Qe]:Qe},d=new Js({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:gb,fragmentShader:xb}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const m=new tn;m.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ue(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=C0;let p=this.type;this.render=function(A,D,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const x=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),I=n.state;I.setBlending(qs),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const C=p!==ms&&this.type===ms,N=p===ms&&this.type!==ms;for(let B=0,F=A.length;B<F;B++){const J=A[B],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const nt=H.getFrameExtents();if(s.multiply(nt),o.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/nt.x),s.x=o.x*nt.x,H.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/nt.y),s.y=o.y*nt.y,H.mapSize.y=o.y)),H.map===null||C===!0||N===!0){const ht=this.type!==ms?{minFilter:_i,magFilter:_i}:{};H.map!==null&&H.map.dispose(),H.map=new Do(s.x,s.y,ht),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const $=H.getViewportCount();for(let ht=0;ht<$;ht++){const et=H.getViewport(ht);r.set(o.x*et.x,o.y*et.y,o.x*et.z,o.y*et.w),I.viewport(r),H.updateMatrices(J,ht),i=H.getFrustum(),y(D,z,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===ms&&M(H,z),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(x,S,P)};function M(A,D){const z=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Do(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(D,null,z,d,v,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(D,null,z,u,v,null)}function w(A,D,z,x){let S=null;const P=z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=z.isPointLight===!0?c:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const I=S.uuid,C=D.uuid;let N=l[I];N===void 0&&(N={},l[I]=N);let B=N[C];B===void 0&&(B=S.clone(),N[C]=B,D.addEventListener("dispose",R)),S=B}if(S.visible=D.visible,S.wireframe=D.wireframe,x===ms?S.side=D.shadowSide!==null?D.shadowSide:D.side:S.side=D.shadowSide!==null?D.shadowSide:f[D.side],S.alphaMap=D.alphaMap,S.alphaTest=D.alphaTest,S.map=D.map,S.clipShadows=D.clipShadows,S.clippingPlanes=D.clippingPlanes,S.clipIntersection=D.clipIntersection,S.displacementMap=D.displacementMap,S.displacementScale=D.displacementScale,S.displacementBias=D.displacementBias,S.wireframeLinewidth=D.wireframeLinewidth,S.linewidth=D.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=n.properties.get(S);I.light=z}return S}function y(A,D,z,x,S){if(A.visible===!1)return;if(A.layers.test(D.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===ms)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld);const C=t.update(A),N=A.material;if(Array.isArray(N)){const B=C.groups;for(let F=0,J=B.length;F<J;F++){const H=B[F],nt=N[H.materialIndex];if(nt&&nt.visible){const $=w(A,nt,x,S);A.onBeforeShadow(n,A,D,z,C,$,H),n.renderBufferDirect(z,null,C,$,A,H),A.onAfterShadow(n,A,D,z,C,$,H)}}}else if(N.visible){const B=w(A,N,x,S);A.onBeforeShadow(n,A,D,z,C,B,null),n.renderBufferDirect(z,null,C,B,A,null),A.onAfterShadow(n,A,D,z,C,B,null)}}const I=A.children;for(let C=0,N=I.length;C<N;C++)y(I[C],D,z,x,S)}function R(A){A.target.removeEventListener("dispose",R);for(const z in l){const x=l[z],S=A.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}const yb={[tf]:ef,[nf]:rf,[sf]:af,[Rr]:of,[ef]:tf,[rf]:nf,[af]:sf,[of]:Rr};function vb(n,t){function e(){let X=!1;const Bt=new xn;let mt=null;const yt=new xn(0,0,0,0);return{setMask:function(Ht){mt!==Ht&&!X&&(n.colorMask(Ht,Ht,Ht,Ht),mt=Ht)},setLocked:function(Ht){X=Ht},setClear:function(Ht,Wt,re,en,an){an===!0&&(Ht*=en,Wt*=en,re*=en),Bt.set(Ht,Wt,re,en),yt.equals(Bt)===!1&&(n.clearColor(Ht,Wt,re,en),yt.copy(Bt))},reset:function(){X=!1,mt=null,yt.set(-1,0,0,0)}}}function i(){let X=!1,Bt=!1,mt=null,yt=null,Ht=null;return{setReversed:function(Wt){if(Bt!==Wt){const re=t.get("EXT_clip_control");Bt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);const en=Ht;Ht=null,this.setClear(en)}Bt=Wt},getReversed:function(){return Bt},setTest:function(Wt){Wt?Q(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(Wt){mt!==Wt&&!X&&(n.depthMask(Wt),mt=Wt)},setFunc:function(Wt){if(Bt&&(Wt=yb[Wt]),yt!==Wt){switch(Wt){case tf:n.depthFunc(n.NEVER);break;case ef:n.depthFunc(n.ALWAYS);break;case nf:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case sf:n.depthFunc(n.EQUAL);break;case of:n.depthFunc(n.GEQUAL);break;case rf:n.depthFunc(n.GREATER);break;case af:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=Wt}},setLocked:function(Wt){X=Wt},setClear:function(Wt){Ht!==Wt&&(Bt&&(Wt=1-Wt),n.clearDepth(Wt),Ht=Wt)},reset:function(){X=!1,mt=null,yt=null,Ht=null,Bt=!1}}}function s(){let X=!1,Bt=null,mt=null,yt=null,Ht=null,Wt=null,re=null,en=null,an=null;return{setTest:function(Le){X||(Le?Q(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(Le){Bt!==Le&&!X&&(n.stencilMask(Le),Bt=Le)},setFunc:function(Le,cn,ln){(mt!==Le||yt!==cn||Ht!==ln)&&(n.stencilFunc(Le,cn,ln),mt=Le,yt=cn,Ht=ln)},setOp:function(Le,cn,ln){(Wt!==Le||re!==cn||en!==ln)&&(n.stencilOp(Le,cn,ln),Wt=Le,re=cn,en=ln)},setLocked:function(Le){X=Le},setClear:function(Le){an!==Le&&(n.clearStencil(Le),an=Le)},reset:function(){X=!1,Bt=null,mt=null,yt=null,Ht=null,Wt=null,re=null,en=null,an=null}}}const o=new e,r=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,u=[],m=null,v=!1,g=null,p=null,M=null,w=null,y=null,R=null,A=null,D=new ne(0,0,0),z=0,x=!1,S=null,P=null,I=null,C=null,N=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,J=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=J>=2);let nt=null,$={};const ht=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),pt=new xn().fromArray(ht),Z=new xn().fromArray(et);function lt(X,Bt,mt,yt){const Ht=new Uint8Array(4),Wt=n.createTexture();n.bindTexture(X,Wt),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<mt;re++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Bt,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,Ht):n.texImage2D(Bt+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ht);return Wt}const wt={};wt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),r.setFunc(Rr),K(!1),q(Ad),Q(n.CULL_FACE),k(qs);function Q(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function gt(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function Lt(X,Bt){return f[X]!==Bt?(n.bindFramebuffer(X,Bt),f[X]=Bt,X===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Bt),X===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Bt),!0):!1}function St(X,Bt){let mt=u,yt=!1;if(X){mt=d.get(Bt),mt===void 0&&(mt=[],d.set(Bt,mt));const Ht=X.textures;if(mt.length!==Ht.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Wt=0,re=Ht.length;Wt<re;Wt++)mt[Wt]=n.COLOR_ATTACHMENT0+Wt;mt.length=Ht.length,yt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,yt=!0);yt&&n.drawBuffers(mt)}function le(X){return m!==X?(n.useProgram(X),m=X,!0):!1}const ft={[So]:n.FUNC_ADD,[Hg]:n.FUNC_SUBTRACT,[Vg]:n.FUNC_REVERSE_SUBTRACT};ft[Gg]=n.MIN,ft[Wg]=n.MAX;const ut={[Xg]:n.ZERO,[$g]:n.ONE,[qg]:n.SRC_COLOR,[Jh]:n.SRC_ALPHA,[Qg]:n.SRC_ALPHA_SATURATE,[Kg]:n.DST_COLOR,[jg]:n.DST_ALPHA,[Yg]:n.ONE_MINUS_SRC_COLOR,[Qh]:n.ONE_MINUS_SRC_ALPHA,[Jg]:n.ONE_MINUS_DST_COLOR,[Zg]:n.ONE_MINUS_DST_ALPHA,[tx]:n.CONSTANT_COLOR,[ex]:n.ONE_MINUS_CONSTANT_COLOR,[nx]:n.CONSTANT_ALPHA,[ix]:n.ONE_MINUS_CONSTANT_ALPHA};function k(X,Bt,mt,yt,Ht,Wt,re,en,an,Le){if(X===qs){v===!0&&(gt(n.BLEND),v=!1);return}if(v===!1&&(Q(n.BLEND),v=!0),X!==Bg){if(X!==g||Le!==x){if((p!==So||y!==So)&&(n.blendEquation(n.FUNC_ADD),p=So,y=So),Le)switch(X){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFunc(n.ONE,n.ONE);break;case Rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,w=null,R=null,A=null,D.set(0,0,0),z=0,g=X,x=Le}return}Ht=Ht||Bt,Wt=Wt||mt,re=re||yt,(Bt!==p||Ht!==y)&&(n.blendEquationSeparate(ft[Bt],ft[Ht]),p=Bt,y=Ht),(mt!==M||yt!==w||Wt!==R||re!==A)&&(n.blendFuncSeparate(ut[mt],ut[yt],ut[Wt],ut[re]),M=mt,w=yt,R=Wt,A=re),(en.equals(D)===!1||an!==z)&&(n.blendColor(en.r,en.g,en.b,an),D.copy(en),z=an),g=X,x=!1}function qt(X,Bt){X.side===Qe?gt(n.CULL_FACE):Q(n.CULL_FACE);let mt=X.side===ri;Bt&&(mt=!mt),K(mt),X.blending===vr&&X.transparent===!1?k(qs):k(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),o.setMask(X.colorWrite);const yt=X.stencilWrite;a.setTest(yt),yt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ct(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(X){S!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),S=X)}function q(X){X!==Fg?(Q(n.CULL_FACE),X!==P&&(X===Ad?n.cullFace(n.BACK):X===Og?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),P=X}function xt(X){X!==I&&(F&&n.lineWidth(X),I=X)}function Ct(X,Bt,mt){X?(Q(n.POLYGON_OFFSET_FILL),(C!==Bt||N!==mt)&&(n.polygonOffset(Bt,mt),C=Bt,N=mt)):gt(n.POLYGON_OFFSET_FILL)}function Et(X){X?Q(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function U(X){X===void 0&&(X=n.TEXTURE0+B-1),nt!==X&&(n.activeTexture(X),nt=X)}function T(X,Bt,mt){mt===void 0&&(nt===null?mt=n.TEXTURE0+B-1:mt=nt);let yt=$[mt];yt===void 0&&(yt={type:void 0,texture:void 0},$[mt]=yt),(yt.type!==X||yt.texture!==Bt)&&(nt!==mt&&(n.activeTexture(mt),nt=mt),n.bindTexture(X,Bt||wt[X]),yt.type=X,yt.texture=Bt)}function W(){const X=$[nt];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function _t(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function dt(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function It(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function G(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function te(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(X){pt.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),pt.copy(X))}function Zt(X){Z.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),Z.copy(X))}function we(X,Bt){let mt=l.get(Bt);mt===void 0&&(mt=new WeakMap,l.set(Bt,mt));let yt=mt.get(X);yt===void 0&&(yt=n.getUniformBlockIndex(Bt,X.name),mt.set(X,yt))}function me(X,Bt){const yt=l.get(Bt).get(X);c.get(Bt)!==yt&&(n.uniformBlockBinding(Bt,yt,X.__bindingPointIndex),c.set(Bt,yt))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,$={},f={},d=new WeakMap,u=[],m=null,v=!1,g=null,p=null,M=null,w=null,y=null,R=null,A=null,D=new ne(0,0,0),z=0,x=!1,S=null,P=null,I=null,C=null,N=null,pt.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Q,disable:gt,bindFramebuffer:Lt,drawBuffers:St,useProgram:le,setBlending:k,setMaterial:qt,setFlipSided:K,setCullFace:q,setLineWidth:xt,setPolygonOffset:Ct,setScissorTest:Et,activeTexture:U,bindTexture:T,unbindTexture:W,compressedTexImage2D:_t,compressedTexImage3D:Tt,texImage2D:jt,texImage3D:ie,updateUBOMapping:we,uniformBlockBinding:me,texStorage2D:te,texStorage3D:At,texSubImage2D:dt,texSubImage3D:It,compressedTexSubImage2D:Mt,compressedTexSubImage3D:G,scissor:ee,viewport:Zt,reset:ke}}function Mb(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,T){return u?new OffscreenCanvas(U,T):rl("canvas")}function v(U,T,W){let _t=1;const Tt=Et(U);if((Tt.width>W||Tt.height>W)&&(_t=W/Math.max(Tt.width,Tt.height)),_t<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const dt=Math.floor(_t*Tt.width),It=Math.floor(_t*Tt.height);f===void 0&&(f=m(dt,It));const Mt=T?m(dt,It):f;return Mt.width=dt,Mt.height=It,Mt.getContext("2d").drawImage(U,0,0,dt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+dt+"x"+It+")."),Mt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function M(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(U,T,W,_t,Tt=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let dt=T;if(T===n.RED&&(W===n.FLOAT&&(dt=n.R32F),W===n.HALF_FLOAT&&(dt=n.R16F),W===n.UNSIGNED_BYTE&&(dt=n.R8)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(dt=n.R8UI),W===n.UNSIGNED_SHORT&&(dt=n.R16UI),W===n.UNSIGNED_INT&&(dt=n.R32UI),W===n.BYTE&&(dt=n.R8I),W===n.SHORT&&(dt=n.R16I),W===n.INT&&(dt=n.R32I)),T===n.RG&&(W===n.FLOAT&&(dt=n.RG32F),W===n.HALF_FLOAT&&(dt=n.RG16F),W===n.UNSIGNED_BYTE&&(dt=n.RG8)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(dt=n.RG8UI),W===n.UNSIGNED_SHORT&&(dt=n.RG16UI),W===n.UNSIGNED_INT&&(dt=n.RG32UI),W===n.BYTE&&(dt=n.RG8I),W===n.SHORT&&(dt=n.RG16I),W===n.INT&&(dt=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),W===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),W===n.UNSIGNED_INT&&(dt=n.RGB32UI),W===n.BYTE&&(dt=n.RGB8I),W===n.SHORT&&(dt=n.RGB16I),W===n.INT&&(dt=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),W===n.UNSIGNED_INT&&(dt=n.RGBA32UI),W===n.BYTE&&(dt=n.RGBA8I),W===n.SHORT&&(dt=n.RGBA16I),W===n.INT&&(dt=n.RGBA32I)),T===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),T===n.RGBA){const It=Tt?sl:ze.getTransfer(_t);W===n.FLOAT&&(dt=n.RGBA32F),W===n.HALF_FLOAT&&(dt=n.RGBA16F),W===n.UNSIGNED_BYTE&&(dt=It===qe?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function y(U,T){let W;return U?T===null||T===Io||T===Lr?W=n.DEPTH24_STENCIL8:T===ss?W=n.DEPTH32F_STENCIL8:T===Pa&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Io||T===Lr?W=n.DEPTH_COMPONENT24:T===ss?W=n.DEPTH_COMPONENT32F:T===Pa&&(W=n.DEPTH_COMPONENT16),W}function R(U,T){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==_i&&U.minFilter!==is?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function A(U){const T=U.target;T.removeEventListener("dispose",A),z(T),T.isVideoTexture&&h.delete(T)}function D(U){const T=U.target;T.removeEventListener("dispose",D),S(T)}function z(U){const T=i.get(U);if(T.__webglInit===void 0)return;const W=U.source,_t=d.get(W);if(_t){const Tt=_t[T.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&x(U),Object.keys(_t).length===0&&d.delete(W)}i.remove(U)}function x(U){const T=i.get(U);n.deleteTexture(T.__webglTexture);const W=U.source,_t=d.get(W);delete _t[T.__cacheKey],r.memory.textures--}function S(U){const T=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(T.__webglFramebuffer[_t]))for(let Tt=0;Tt<T.__webglFramebuffer[_t].length;Tt++)n.deleteFramebuffer(T.__webglFramebuffer[_t][Tt]);else n.deleteFramebuffer(T.__webglFramebuffer[_t]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[_t])}else{if(Array.isArray(T.__webglFramebuffer))for(let _t=0;_t<T.__webglFramebuffer.length;_t++)n.deleteFramebuffer(T.__webglFramebuffer[_t]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _t=0;_t<T.__webglColorRenderbuffer.length;_t++)T.__webglColorRenderbuffer[_t]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[_t]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const W=U.textures;for(let _t=0,Tt=W.length;_t<Tt;_t++){const dt=i.get(W[_t]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),r.memory.textures--),i.remove(W[_t])}i.remove(U)}let P=0;function I(){P=0}function C(){const U=P;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),P+=1,U}function N(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function B(U,T){const W=i.get(U);if(U.isVideoTexture&&xt(U),U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){const _t=U.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,U,T);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function F(U,T){const W=i.get(U);if(U.version>0&&W.__version!==U.version){Z(W,U,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function J(U,T){const W=i.get(U);if(U.version>0&&W.__version!==U.version){Z(W,U,T);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function H(U,T){const W=i.get(U);if(U.version>0&&W.__version!==U.version){lt(W,U,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}const nt={[Ca]:n.REPEAT,[Eo]:n.CLAMP_TO_EDGE,[hf]:n.MIRRORED_REPEAT},$={[_i]:n.NEAREST,[dx]:n.NEAREST_MIPMAP_NEAREST,[sc]:n.NEAREST_MIPMAP_LINEAR,[is]:n.LINEAR,[th]:n.LINEAR_MIPMAP_NEAREST,[To]:n.LINEAR_MIPMAP_LINEAR},ht={[xx]:n.NEVER,[Sx]:n.ALWAYS,[_x]:n.LESS,[H0]:n.LEQUAL,[yx]:n.EQUAL,[bx]:n.GEQUAL,[vx]:n.GREATER,[Mx]:n.NOTEQUAL};function et(U,T){if(T.type===ss&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===is||T.magFilter===th||T.magFilter===sc||T.magFilter===To||T.minFilter===is||T.minFilter===th||T.minFilter===sc||T.minFilter===To)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,nt[T.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,nt[T.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,nt[T.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,$[T.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,$[T.minFilter]),T.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,ht[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_i||T.minFilter!==sc&&T.minFilter!==To||T.type===ss&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function pt(U,T){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",A));const _t=T.source;let Tt=d.get(_t);Tt===void 0&&(Tt={},d.set(_t,Tt));const dt=N(T);if(dt!==U.__cacheKey){Tt[dt]===void 0&&(Tt[dt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),Tt[dt].usedTimes++;const It=Tt[U.__cacheKey];It!==void 0&&(Tt[U.__cacheKey].usedTimes--,It.usedTimes===0&&x(T)),U.__cacheKey=dt,U.__webglTexture=Tt[dt].texture}return W}function Z(U,T,W){let _t=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=n.TEXTURE_3D);const Tt=pt(U,T),dt=T.source;e.bindTexture(_t,U.__webglTexture,n.TEXTURE0+W);const It=i.get(dt);if(dt.version!==It.__version||Tt===!0){e.activeTexture(n.TEXTURE0+W);const Mt=ze.getPrimaries(ze.workingColorSpace),G=T.colorSpace===Gs?null:ze.getPrimaries(T.colorSpace),te=T.colorSpace===Gs||Mt===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let At=v(T.image,!1,s.maxTextureSize);At=Ct(T,At);const jt=o.convert(T.format,T.colorSpace),ie=o.convert(T.type);let ee=w(T.internalFormat,jt,ie,T.colorSpace,T.isVideoTexture);et(_t,T);let Zt;const we=T.mipmaps,me=T.isVideoTexture!==!0,ke=It.__version===void 0||Tt===!0,X=dt.dataReady,Bt=R(T,At);if(T.isDepthTexture)ee=y(T.format===Ir,T.type),ke&&(me?e.texStorage2D(n.TEXTURE_2D,1,ee,At.width,At.height):e.texImage2D(n.TEXTURE_2D,0,ee,At.width,At.height,0,jt,ie,null));else if(T.isDataTexture)if(we.length>0){me&&ke&&e.texStorage2D(n.TEXTURE_2D,Bt,ee,we[0].width,we[0].height);for(let mt=0,yt=we.length;mt<yt;mt++)Zt=we[mt],me?X&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Zt.width,Zt.height,jt,ie,Zt.data):e.texImage2D(n.TEXTURE_2D,mt,ee,Zt.width,Zt.height,0,jt,ie,Zt.data);T.generateMipmaps=!1}else me?(ke&&e.texStorage2D(n.TEXTURE_2D,Bt,ee,At.width,At.height),X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At.width,At.height,jt,ie,At.data)):e.texImage2D(n.TEXTURE_2D,0,ee,At.width,At.height,0,jt,ie,At.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){me&&ke&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,ee,we[0].width,we[0].height,At.depth);for(let mt=0,yt=we.length;mt<yt;mt++)if(Zt=we[mt],T.format!==Hi)if(jt!==null)if(me){if(X)if(T.layerUpdates.size>0){const Ht=xp(Zt.width,Zt.height,T.format,T.type);for(const Wt of T.layerUpdates){const re=Zt.data.subarray(Wt*Ht/Zt.data.BYTES_PER_ELEMENT,(Wt+1)*Ht/Zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,Wt,Zt.width,Zt.height,1,jt,re)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Zt.width,Zt.height,At.depth,jt,Zt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,ee,Zt.width,Zt.height,At.depth,0,Zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?X&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Zt.width,Zt.height,At.depth,jt,ie,Zt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,ee,Zt.width,Zt.height,At.depth,0,jt,ie,Zt.data)}else{me&&ke&&e.texStorage2D(n.TEXTURE_2D,Bt,ee,we[0].width,we[0].height);for(let mt=0,yt=we.length;mt<yt;mt++)Zt=we[mt],T.format!==Hi?jt!==null?me?X&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,Zt.width,Zt.height,jt,Zt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,ee,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?X&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Zt.width,Zt.height,jt,ie,Zt.data):e.texImage2D(n.TEXTURE_2D,mt,ee,Zt.width,Zt.height,0,jt,ie,Zt.data)}else if(T.isDataArrayTexture)if(me){if(ke&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,ee,At.width,At.height,At.depth),X)if(T.layerUpdates.size>0){const mt=xp(At.width,At.height,T.format,T.type);for(const yt of T.layerUpdates){const Ht=At.data.subarray(yt*mt/At.data.BYTES_PER_ELEMENT,(yt+1)*mt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,yt,At.width,At.height,1,jt,ie,Ht)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,jt,ie,At.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,At.width,At.height,At.depth,0,jt,ie,At.data);else if(T.isData3DTexture)me?(ke&&e.texStorage3D(n.TEXTURE_3D,Bt,ee,At.width,At.height,At.depth),X&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,jt,ie,At.data)):e.texImage3D(n.TEXTURE_3D,0,ee,At.width,At.height,At.depth,0,jt,ie,At.data);else if(T.isFramebufferTexture){if(ke)if(me)e.texStorage2D(n.TEXTURE_2D,Bt,ee,At.width,At.height);else{let mt=At.width,yt=At.height;for(let Ht=0;Ht<Bt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,ee,mt,yt,0,jt,ie,null),mt>>=1,yt>>=1}}else if(we.length>0){if(me&&ke){const mt=Et(we[0]);e.texStorage2D(n.TEXTURE_2D,Bt,ee,mt.width,mt.height)}for(let mt=0,yt=we.length;mt<yt;mt++)Zt=we[mt],me?X&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,jt,ie,Zt):e.texImage2D(n.TEXTURE_2D,mt,ee,jt,ie,Zt);T.generateMipmaps=!1}else if(me){if(ke){const mt=Et(At);e.texStorage2D(n.TEXTURE_2D,Bt,ee,mt.width,mt.height)}X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,jt,ie,At)}else e.texImage2D(n.TEXTURE_2D,0,ee,jt,ie,At);g(T)&&p(_t),It.__version=dt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function lt(U,T,W){if(T.image.length!==6)return;const _t=pt(U,T),Tt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+W);const dt=i.get(Tt);if(Tt.version!==dt.__version||_t===!0){e.activeTexture(n.TEXTURE0+W);const It=ze.getPrimaries(ze.workingColorSpace),Mt=T.colorSpace===Gs?null:ze.getPrimaries(T.colorSpace),G=T.colorSpace===Gs||It===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);const te=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,jt=[];for(let yt=0;yt<6;yt++)!te&&!At?jt[yt]=v(T.image[yt],!0,s.maxCubemapSize):jt[yt]=At?T.image[yt].image:T.image[yt],jt[yt]=Ct(T,jt[yt]);const ie=jt[0],ee=o.convert(T.format,T.colorSpace),Zt=o.convert(T.type),we=w(T.internalFormat,ee,Zt,T.colorSpace),me=T.isVideoTexture!==!0,ke=dt.__version===void 0||_t===!0,X=Tt.dataReady;let Bt=R(T,ie);et(n.TEXTURE_CUBE_MAP,T);let mt;if(te){me&&ke&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,we,ie.width,ie.height);for(let yt=0;yt<6;yt++){mt=jt[yt].mipmaps;for(let Ht=0;Ht<mt.length;Ht++){const Wt=mt[Ht];T.format!==Hi?ee!==null?me?X&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,0,0,Wt.width,Wt.height,ee,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,we,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,0,0,Wt.width,Wt.height,ee,Zt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,we,Wt.width,Wt.height,0,ee,Zt,Wt.data)}}}else{if(mt=T.mipmaps,me&&ke){mt.length>0&&Bt++;const yt=Et(jt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,we,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(At){me?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,jt[yt].width,jt[yt].height,ee,Zt,jt[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,we,jt[yt].width,jt[yt].height,0,ee,Zt,jt[yt].data);for(let Ht=0;Ht<mt.length;Ht++){const re=mt[Ht].image[yt].image;me?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,0,0,re.width,re.height,ee,Zt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,we,re.width,re.height,0,ee,Zt,re.data)}}else{me?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ee,Zt,jt[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,we,ee,Zt,jt[yt]);for(let Ht=0;Ht<mt.length;Ht++){const Wt=mt[Ht];me?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,0,0,ee,Zt,Wt.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,we,ee,Zt,Wt.image[yt])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),dt.__version=Tt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function wt(U,T,W,_t,Tt,dt){const It=o.convert(W.format,W.colorSpace),Mt=o.convert(W.type),G=w(W.internalFormat,It,Mt,W.colorSpace),te=i.get(T),At=i.get(W);if(At.__renderTarget=T,!te.__hasExternalTextures){const jt=Math.max(1,T.width>>dt),ie=Math.max(1,T.height>>dt);Tt===n.TEXTURE_3D||Tt===n.TEXTURE_2D_ARRAY?e.texImage3D(Tt,dt,G,jt,ie,T.depth,0,It,Mt,null):e.texImage2D(Tt,dt,G,jt,ie,0,It,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),q(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,Tt,At.__webglTexture,0,K(T)):(Tt===n.TEXTURE_2D||Tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,Tt,At.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(U,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,U),T.depthBuffer){const _t=T.depthTexture,Tt=_t&&_t.isDepthTexture?_t.type:null,dt=y(T.stencilBuffer,Tt),It=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=K(T);q(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,dt,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,dt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,dt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,U)}else{const _t=T.textures;for(let Tt=0;Tt<_t.length;Tt++){const dt=_t[Tt],It=o.convert(dt.format,dt.colorSpace),Mt=o.convert(dt.type),G=w(dt.internalFormat,It,Mt,dt.colorSpace),te=K(T);W&&q(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,G,T.width,T.height):q(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,G,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,G,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=i.get(T.depthTexture);_t.__renderTarget=T,(!_t.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const Tt=_t.__webglTexture,dt=K(T);if(T.depthTexture.format===Mr)q(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Tt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Tt,0);else if(T.depthTexture.format===Ir)q(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Tt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Tt,0);else throw new Error("Unknown depthTexture format")}function Lt(U){const T=i.get(U),W=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const _t=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_t){const Tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_t.removeEventListener("dispose",Tt)};_t.addEventListener("dispose",Tt),T.__depthDisposeCallback=Tt}T.__boundDepthTexture=_t}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");gt(T.__webglFramebuffer,U)}else if(W){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]===void 0)T.__webglDepthbuffer[_t]=n.createRenderbuffer(),Q(T.__webglDepthbuffer[_t],U,!1);else{const Tt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Q(T.__webglDepthbuffer,U,!1);else{const _t=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,Tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(U,T,W){const _t=i.get(U);T!==void 0&&wt(_t.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Lt(U)}function le(U){const T=U.texture,W=i.get(U),_t=i.get(T);U.addEventListener("dispose",D);const Tt=U.textures,dt=U.isWebGLCubeRenderTarget===!0,It=Tt.length>1;if(It||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=T.version,r.memory.textures++),dt){W.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[Mt]=[];for(let G=0;G<T.mipmaps.length;G++)W.__webglFramebuffer[Mt][G]=n.createFramebuffer()}else W.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)W.__webglFramebuffer[Mt]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(It)for(let Mt=0,G=Tt.length;Mt<G;Mt++){const te=i.get(Tt[Mt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),r.memory.textures++)}if(U.samples>0&&q(U)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Mt=0;Mt<Tt.length;Mt++){const G=Tt[Mt];W.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Mt]);const te=o.convert(G.format,G.colorSpace),At=o.convert(G.type),jt=w(G.internalFormat,te,At,G.colorSpace,U.isXRRenderTarget===!0),ie=K(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,jt,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,W.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(W.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),et(n.TEXTURE_CUBE_MAP,T);for(let Mt=0;Mt<6;Mt++)if(T.mipmaps&&T.mipmaps.length>0)for(let G=0;G<T.mipmaps.length;G++)wt(W.__webglFramebuffer[Mt][G],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,G);else wt(W.__webglFramebuffer[Mt],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);g(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let Mt=0,G=Tt.length;Mt<G;Mt++){const te=Tt[Mt],At=i.get(te);e.bindTexture(n.TEXTURE_2D,At.__webglTexture),et(n.TEXTURE_2D,te),wt(W.__webglFramebuffer,U,te,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,0),g(te)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Mt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,_t.__webglTexture),et(Mt,T),T.mipmaps&&T.mipmaps.length>0)for(let G=0;G<T.mipmaps.length;G++)wt(W.__webglFramebuffer[G],U,T,n.COLOR_ATTACHMENT0,Mt,G);else wt(W.__webglFramebuffer,U,T,n.COLOR_ATTACHMENT0,Mt,0);g(T)&&p(Mt),e.unbindTexture()}U.depthBuffer&&Lt(U)}function ft(U){const T=U.textures;for(let W=0,_t=T.length;W<_t;W++){const Tt=T[W];if(g(Tt)){const dt=M(U),It=i.get(Tt).__webglTexture;e.bindTexture(dt,It),p(dt),e.unbindTexture()}}}const ut=[],k=[];function qt(U){if(U.samples>0){if(q(U)===!1){const T=U.textures,W=U.width,_t=U.height;let Tt=n.COLOR_BUFFER_BIT;const dt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(U),Mt=T.length>1;if(Mt)for(let G=0;G<T.length;G++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let G=0;G<T.length;G++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Tt|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Tt|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[G]);const te=i.get(T[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,W,_t,0,0,W,_t,Tt,n.NEAREST),c===!0&&(ut.length=0,k.length=0,ut.push(n.COLOR_ATTACHMENT0+G),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ut.push(dt),k.push(dt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let G=0;G<T.length;G++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,It.__webglColorRenderbuffer[G]);const te=i.get(T[G]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const T=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function K(U){return Math.min(s.maxSamples,U.samples)}function q(U){const T=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xt(U){const T=r.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function Ct(U,T){const W=U.colorSpace,_t=U.format,Tt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==Dr&&W!==Gs&&(ze.getTransfer(W)===qe?(_t!==Hi||Tt!==Ms)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function Et(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=St,this.setupRenderTarget=le,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=q}function bb(n,t){function e(i,s=Gs){let o;const r=ze.getTransfer(s);if(i===Ms)return n.UNSIGNED_BYTE;if(i===gu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===U0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===I0)return n.BYTE;if(i===D0)return n.SHORT;if(i===Pa)return n.UNSIGNED_SHORT;if(i===mu)return n.INT;if(i===Io)return n.UNSIGNED_INT;if(i===ss)return n.FLOAT;if(i===Ba)return n.HALF_FLOAT;if(i===N0)return n.ALPHA;if(i===z0)return n.RGB;if(i===Hi)return n.RGBA;if(i===k0)return n.LUMINANCE;if(i===F0)return n.LUMINANCE_ALPHA;if(i===Mr)return n.DEPTH_COMPONENT;if(i===Ir)return n.DEPTH_STENCIL;if(i===_u)return n.RED;if(i===yu)return n.RED_INTEGER;if(i===O0)return n.RG;if(i===vu)return n.RG_INTEGER;if(i===Mu)return n.RGBA_INTEGER;if(i===$c||i===qc||i===Yc||i===jc)if(r===qe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===$c)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===$c)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ff||i===uf||i===df||i===pf)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===ff)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===df)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mf||i===gf||i===xf)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===mf||i===gf)return r===qe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===xf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_f||i===yf||i===vf||i===Mf||i===bf||i===Sf||i===wf||i===Ef||i===Tf||i===Af||i===Rf||i===Cf||i===Pf||i===Lf)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===_f)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ef)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Af)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lf)return r===qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===If||i===Df)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Zc)return r===qe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===If)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Df)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===B0||i===Uf||i===Nf||i===zf)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Zc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Uf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wb=`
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

}`;class Eb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Kn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Js({vertexShader:Sb,fragmentShader:wb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tb extends kr{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null;const v=new Eb,g=e.getContextAttributes();let p=null,M=null;const w=[],y=[],R=new Dt;let A=null;const D=new Ti;D.viewport=new xn;const z=new Ti;z.viewport=new xn;const x=[D,z],S=new $_;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=w[Z];return lt===void 0&&(lt=new bh,w[Z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=w[Z];return lt===void 0&&(lt=new bh,w[Z]=lt),lt.getGripSpace()},this.getHand=function(Z){let lt=w[Z];return lt===void 0&&(lt=new bh,w[Z]=lt),lt.getHandSpace()};function C(Z){const lt=y.indexOf(Z.inputSource);if(lt===-1)return;const wt=w[lt];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,l||r),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<w.length;Z++){const lt=y[Z];lt!==null&&(y[Z]=null,w[Z].disconnect(lt))}P=null,I=null,v.reset(),t.setRenderTarget(p),u=null,d=null,f=null,s=null,M=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",N),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Q=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=g.stencil?Ir:Mr,Q=g.stencil?Lr:Io);const Lt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:o};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Do(d.textureWidth,d.textureHeight,{format:Hi,type:Ms,depthTexture:new J0(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const wt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Do(u.framebufferWidth,u.framebufferHeight,{format:Hi,type:Ms,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(Z){for(let lt=0;lt<Z.removed.length;lt++){const wt=Z.removed[lt],Q=y.indexOf(wt);Q>=0&&(y[Q]=null,w[Q].disconnect(wt))}for(let lt=0;lt<Z.added.length;lt++){const wt=Z.added[lt];let Q=y.indexOf(wt);if(Q===-1){for(let Lt=0;Lt<w.length;Lt++)if(Lt>=y.length){y.push(wt),Q=Lt;break}else if(y[Lt]===null){y[Lt]=wt,Q=Lt;break}if(Q===-1)break}const gt=w[Q];gt&&gt.connect(wt)}}const F=new O,J=new O;function H(Z,lt,wt){F.setFromMatrixPosition(lt.matrixWorld),J.setFromMatrixPosition(wt.matrixWorld);const Q=F.distanceTo(J),gt=lt.projectionMatrix.elements,Lt=wt.projectionMatrix.elements,St=gt[14]/(gt[10]-1),le=gt[14]/(gt[10]+1),ft=(gt[9]+1)/gt[5],ut=(gt[9]-1)/gt[5],k=(gt[8]-1)/gt[0],qt=(Lt[8]+1)/Lt[0],K=St*k,q=St*qt,xt=Q/(-k+qt),Ct=xt*-k;if(lt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ct),Z.translateZ(xt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),gt[10]===-1)Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Et=St+xt,U=le+xt,T=K-Ct,W=q+(Q-Ct),_t=ft*le/U*Et,Tt=ut*le/U*Et;Z.projectionMatrix.makePerspective(T,W,_t,Tt,Et,U),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function nt(Z,lt){lt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let lt=Z.near,wt=Z.far;v.texture!==null&&(v.depthNear>0&&(lt=v.depthNear),v.depthFar>0&&(wt=v.depthFar)),S.near=z.near=D.near=lt,S.far=z.far=D.far=wt,(P!==S.near||I!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,I=S.far),D.layers.mask=Z.layers.mask|2,z.layers.mask=Z.layers.mask|4,S.layers.mask=D.layers.mask|z.layers.mask;const Q=Z.parent,gt=S.cameras;nt(S,Q);for(let Lt=0;Lt<gt.length;Lt++)nt(gt[Lt],Q);gt.length===2?H(S,D,z):S.projectionMatrix.copy(D.projectionMatrix),$(Z,S,Q)};function $(Z,lt,wt){wt===null?Z.matrix.copy(lt.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ff*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let ht=null;function et(Z,lt){if(h=lt.getViewerPose(l||r),m=lt,h!==null){const wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Q=!1;wt.length!==S.cameras.length&&(S.cameras.length=0,Q=!0);for(let St=0;St<wt.length;St++){const le=wt[St];let ft=null;if(u!==null)ft=u.getViewport(le);else{const k=f.getViewSubImage(d,le);ft=k.viewport,St===0&&(t.setRenderTargetTextures(M,k.colorTexture,d.ignoreDepthValues?void 0:k.depthStencilTexture),t.setRenderTarget(M))}let ut=x[St];ut===void 0&&(ut=new Ti,ut.layers.enable(St),ut.viewport=new xn,x[St]=ut),ut.matrix.fromArray(le.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(le.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ft.x,ft.y,ft.width,ft.height),St===0&&(S.matrix.copy(ut.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Q===!0&&S.cameras.push(ut)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){const St=f.getDepthInformation(wt[0]);St&&St.isValid&&St.texture&&v.init(t,St,s.renderState)}}for(let wt=0;wt<w.length;wt++){const Q=y[wt],gt=w[wt];Q!==null&&gt!==void 0&&gt.update(Q,lt,l||r)}ht&&ht(Z,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),m=null}const pt=new cm;pt.setAnimationLoop(et),this.setAnimationLoop=function(Z){ht=Z},this.dispose=function(){}}}const xo=new Li,Ab=new ye;function Rb(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,q0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,w,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),f(g,p)):p.isMeshPhongMaterial?(o(g,p),h(g,p)):p.isMeshStandardMaterial?(o(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,y)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),v(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ri&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ri&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),w=M.envMap,y=M.envMapRotation;w&&(g.envMap.value=w,xo.copy(y),xo.x*=-1,xo.y*=-1,xo.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(xo.y*=-1,xo.z*=-1),g.envMapRotation.value.setFromMatrix4(Ab.makeRotationFromEuler(xo)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ri&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cb(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){const y=w.program;i.uniformBlockBinding(M,y)}function l(M,w){let y=s[M.id];y===void 0&&(m(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",g));const R=w.program;i.updateUBOMapping(M,R);const A=t.render.frame;o[M.id]!==A&&(d(M),o[M.id]=A)}function h(M){const w=f();M.__bindingPointIndex=w;const y=n.createBuffer(),R=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,y),y}function f(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const w=s[M.id],y=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,D=y.length;A<D;A++){const z=Array.isArray(y[A])?y[A]:[y[A]];for(let x=0,S=z.length;x<S;x++){const P=z[x];if(u(P,A,x,R)===!0){const I=P.__offset,C=Array.isArray(P.value)?P.value:[P.value];let N=0;for(let B=0;B<C.length;B++){const F=C[B],J=v(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,I+N,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,w,y,R){const A=M.value,D=w+"_"+y;if(R[D]===void 0)return typeof A=="number"||typeof A=="boolean"?R[D]=A:R[D]=A.clone(),!0;{const z=R[D];if(typeof A=="number"||typeof A=="boolean"){if(z!==A)return R[D]=A,!0}else if(z.equals(A)===!1)return z.copy(A),!0}return!1}function m(M){const w=M.uniforms;let y=0;const R=16;for(let D=0,z=w.length;D<z;D++){const x=Array.isArray(w[D])?w[D]:[w[D]];for(let S=0,P=x.length;S<P;S++){const I=x[S],C=Array.isArray(I.value)?I.value:[I.value];for(let N=0,B=C.length;N<B;N++){const F=C[N],J=v(F),H=y%R,nt=H%J.boundary,$=H+nt;y+=nt,$!==0&&R-$<J.storage&&(y+=R-$),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=J.storage}}}const A=y%R;return A>0&&(y+=R-A),M.__size=y,M.__cache={},this}function v(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function g(M){const w=M.target;w.removeEventListener("dispose",g);const y=r.indexOf(w.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:p}}class Pb{constructor(t={}){const{canvas:e=Ex(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const M=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=Ys,this.toneMappingExposure=1;const y=this;let R=!1,A=0,D=0,z=null,x=-1,S=null;const P=new xn,I=new xn;let C=null;const N=new ne(0);let B=0,F=e.width,J=e.height,H=1,nt=null,$=null;const ht=new xn(0,0,F,J),et=new xn(0,0,F,J);let pt=!1;const Z=new Tu;let lt=!1,wt=!1;this.transmissionResolutionScale=1;const Q=new ye,gt=new ye,Lt=new O,St=new xn,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function ut(){return z===null?H:1}let k=i;function qt(L,Y){return e.getContext(L,Y)}try{const L={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pu}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),k===null){const Y="webgl2";if(k=qt(Y,L),k===null)throw qt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let K,q,xt,Ct,Et,U,T,W,_t,Tt,dt,It,Mt,G,te,At,jt,ie,ee,Zt,we,me,ke,X;function Bt(){K=new Bv(k),K.init(),me=new bb(k,K),q=new Dv(k,K,t,me),xt=new vb(k,K),q.reverseDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),Ct=new Gv(k),Et=new ab,U=new Mb(k,K,xt,Et,q,me,Ct),T=new Nv(y),W=new Ov(y),_t=new j_(k),ke=new Lv(k,_t),Tt=new Hv(k,_t,Ct,ke),dt=new Xv(k,Tt,_t,Ct),ee=new Wv(k,q,U),At=new Uv(Et),It=new rb(y,T,W,K,q,ke,At),Mt=new Rb(y,Et),G=new lb,te=new mb(K),ie=new Pv(y,T,W,xt,dt,u,c),jt=new _b(y,dt,q),X=new Cb(k,Ct,q,xt),Zt=new Iv(k,K,Ct),we=new Vv(k,K,Ct),Ct.programs=It.programs,y.capabilities=q,y.extensions=K,y.properties=Et,y.renderLists=G,y.shadowMap=jt,y.state=xt,y.info=Ct}Bt();const mt=new Tb(y,k);this.xr=mt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const L=K.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=K.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(L){L!==void 0&&(H=L,this.setSize(F,J,!1))},this.getSize=function(L){return L.set(F,J)},this.setSize=function(L,Y,it=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=L,J=Y,e.width=Math.floor(L*H),e.height=Math.floor(Y*H),it===!0&&(e.style.width=L+"px",e.style.height=Y+"px"),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(F*H,J*H).floor()},this.setDrawingBufferSize=function(L,Y,it){F=L,J=Y,H=it,e.width=Math.floor(L*it),e.height=Math.floor(Y*it),this.setViewport(0,0,L,Y)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(ht)},this.setViewport=function(L,Y,it,st){L.isVector4?ht.set(L.x,L.y,L.z,L.w):ht.set(L,Y,it,st),xt.viewport(P.copy(ht).multiplyScalar(H).round())},this.getScissor=function(L){return L.copy(et)},this.setScissor=function(L,Y,it,st){L.isVector4?et.set(L.x,L.y,L.z,L.w):et.set(L,Y,it,st),xt.scissor(I.copy(et).multiplyScalar(H).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(L){xt.setScissorTest(pt=L)},this.setOpaqueSort=function(L){nt=L},this.setTransparentSort=function(L){$=L},this.getClearColor=function(L){return L.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(L=!0,Y=!0,it=!0){let st=0;if(L){let j=!1;if(z!==null){const bt=z.texture.format;j=bt===Mu||bt===vu||bt===yu}if(j){const bt=z.texture.type,Nt=bt===Ms||bt===Io||bt===Pa||bt===Lr||bt===gu||bt===xu,Ft=ie.getClearColor(),Kt=ie.getClearAlpha(),oe=Ft.r,he=Ft.g,Qt=Ft.b;Nt?(m[0]=oe,m[1]=he,m[2]=Qt,m[3]=Kt,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=oe,v[1]=he,v[2]=Qt,v[3]=Kt,k.clearBufferiv(k.COLOR,0,v))}else st|=k.COLOR_BUFFER_BIT}Y&&(st|=k.DEPTH_BUFFER_BIT),it&&(st|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),ie.dispose(),G.dispose(),te.dispose(),Et.dispose(),T.dispose(),W.dispose(),dt.dispose(),ke.dispose(),X.dispose(),It.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",cs),mt.removeEventListener("sessionend",Or),yn.stop()};function yt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const L=Ct.autoReset,Y=jt.enabled,it=jt.autoUpdate,st=jt.needsUpdate,j=jt.type;Bt(),Ct.autoReset=L,jt.enabled=Y,jt.autoUpdate=it,jt.needsUpdate=st,jt.type=j}function Wt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function re(L){const Y=L.target;Y.removeEventListener("dispose",re),en(Y)}function en(L){an(L),Et.remove(L)}function an(L){const Y=Et.get(L).programs;Y!==void 0&&(Y.forEach(function(it){It.releaseProgram(it)}),L.isShaderMaterial&&It.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,it,st,j,bt){Y===null&&(Y=le);const Nt=j.isMesh&&j.matrixWorld.determinant()<0,Ft=Rs(L,Y,it,st,j);xt.setMaterial(st,Nt);let Kt=it.index,oe=1;if(st.wireframe===!0){if(Kt=Tt.getWireframeAttribute(it),Kt===void 0)return;oe=2}const he=it.drawRange,Qt=it.attributes.position;let Re=he.start*oe,be=(he.start+he.count)*oe;bt!==null&&(Re=Math.max(Re,bt.start*oe),be=Math.min(be,(bt.start+bt.count)*oe)),Kt!==null?(Re=Math.max(Re,0),be=Math.min(be,Kt.count)):Qt!=null&&(Re=Math.max(Re,0),be=Math.min(be,Qt.count));const hn=be-Re;if(hn<0||hn===1/0)return;ke.setup(j,st,Ft,it,Kt);let fn,Ue=Zt;if(Kt!==null&&(fn=_t.get(Kt),Ue=we,Ue.setIndex(fn)),j.isMesh)st.wireframe===!0?(xt.setLineWidth(st.wireframeLinewidth*ut()),Ue.setMode(k.LINES)):Ue.setMode(k.TRIANGLES);else if(j.isLine){let Xt=st.linewidth;Xt===void 0&&(Xt=1),xt.setLineWidth(Xt*ut()),j.isLineSegments?Ue.setMode(k.LINES):j.isLineLoop?Ue.setMode(k.LINE_LOOP):Ue.setMode(k.LINE_STRIP)}else j.isPoints?Ue.setMode(k.POINTS):j.isSprite&&Ue.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)yo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Ue.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Xt=j._multiDrawStarts,je=j._multiDrawCounts,xe=j._multiDrawCount,ai=Kt?_t.get(Kt).bytesPerElement:1,ve=Et.get(st).currentProgram.getUniforms();for(let In=0;In<xe;In++)ve.setValue(k,"_gl_DrawID",In),Ue.render(Xt[In]/ai,je[In])}else if(j.isInstancedMesh)Ue.renderInstances(Re,hn,j.count);else if(it.isInstancedBufferGeometry){const Xt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,je=Math.min(it.instanceCount,Xt);Ue.renderInstances(Re,hn,je)}else Ue.render(Re,hn)};function Le(L,Y,it){L.transparent===!0&&L.side===Qe&&L.forceSinglePass===!1?(L.side=ri,L.needsUpdate=!0,kn(L,Y,it),L.side=Ks,L.needsUpdate=!0,kn(L,Y,it),L.side=Qe):kn(L,Y,it)}this.compile=function(L,Y,it=null){it===null&&(it=L),p=te.get(it),p.init(Y),w.push(p),it.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),L!==it&&L.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const st=new Set;return L.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const bt=j.material;if(bt)if(Array.isArray(bt))for(let Nt=0;Nt<bt.length;Nt++){const Ft=bt[Nt];Le(Ft,it,j),st.add(Ft)}else Le(bt,it,j),st.add(bt)}),p=w.pop(),st},this.compileAsync=function(L,Y,it=null){const st=this.compile(L,Y,it);return new Promise(j=>{function bt(){if(st.forEach(function(Nt){Et.get(Nt).currentProgram.isReady()&&st.delete(Nt)}),st.size===0){j(L);return}setTimeout(bt,10)}K.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let cn=null;function ln(L){cn&&cn(L)}function cs(){yn.stop()}function Or(){yn.start()}const yn=new cm;yn.setAnimationLoop(ln),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(L){cn=L,mt.setAnimationLoop(L),L===null?yn.stop():yn.start()},mt.addEventListener("sessionstart",cs),mt.addEventListener("sessionend",Or),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(Y),Y=mt.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,Y,z),p=te.get(L,w.length),p.init(Y),w.push(p),gt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z.setFromProjectionMatrix(gt),wt=this.localClippingEnabled,lt=At.init(this.clippingPlanes,wt),g=G.get(L,M.length),g.init(),M.push(g),mt.enabled===!0&&mt.isPresenting===!0){const bt=y.xr.getDepthSensingMesh();bt!==null&&Ts(bt,Y,-1/0,y.sortObjects)}Ts(L,Y,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(nt,$),ft=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ft&&ie.addToRenderList(g,L),this.info.render.frame++,lt===!0&&At.beginShadows();const it=p.state.shadowsArray;jt.render(it,L,Y),lt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=g.opaque,j=g.transmissive;if(p.setupLights(),Y.isArrayCamera){const bt=Y.cameras;if(j.length>0)for(let Nt=0,Ft=bt.length;Nt<Ft;Nt++){const Kt=bt[Nt];io(st,j,L,Kt)}ft&&ie.render(L);for(let Nt=0,Ft=bt.length;Nt<Ft;Nt++){const Kt=bt[Nt];no(g,L,Kt,Kt.viewport)}}else j.length>0&&io(st,j,L,Y),ft&&ie.render(L),no(g,L,Y);z!==null&&D===0&&(U.updateMultisampleRenderTarget(z),U.updateRenderTargetMipmap(z)),L.isScene===!0&&L.onAfterRender(y,L,Y),ke.resetDefaultState(),x=-1,S=null,w.pop(),w.length>0?(p=w[w.length-1],lt===!0&&At.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Ts(L,Y,it,st){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)it=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Z.intersectsSprite(L)){st&&St.setFromMatrixPosition(L.matrixWorld).applyMatrix4(gt);const Nt=dt.update(L),Ft=L.material;Ft.visible&&g.push(L,Nt,Ft,it,St.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Z.intersectsObject(L))){const Nt=dt.update(L),Ft=L.material;if(st&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),St.copy(L.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),St.copy(Nt.boundingSphere.center)),St.applyMatrix4(L.matrixWorld).applyMatrix4(gt)),Array.isArray(Ft)){const Kt=Nt.groups;for(let oe=0,he=Kt.length;oe<he;oe++){const Qt=Kt[oe],Re=Ft[Qt.materialIndex];Re&&Re.visible&&g.push(L,Nt,Re,it,St.z,Qt)}}else Ft.visible&&g.push(L,Nt,Ft,it,St.z,null)}}const bt=L.children;for(let Nt=0,Ft=bt.length;Nt<Ft;Nt++)Ts(bt[Nt],Y,it,st)}function no(L,Y,it,st){const j=L.opaque,bt=L.transmissive,Nt=L.transparent;p.setupLightsView(it),lt===!0&&At.setGlobalState(y.clippingPlanes,it),st&&xt.viewport(P.copy(st)),j.length>0&&ls(j,Y,it),bt.length>0&&ls(bt,Y,it),Nt.length>0&&ls(Nt,Y,it),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function io(L,Y,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new Do(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Ba:Ms,minFilter:To,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const bt=p.state.transmissionRenderTarget[st.id],Nt=st.viewport||P;bt.setSize(Nt.z*y.transmissionResolutionScale,Nt.w*y.transmissionResolutionScale);const Ft=y.getRenderTarget();y.setRenderTarget(bt),y.getClearColor(N),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),ft&&ie.render(it);const Kt=y.toneMapping;y.toneMapping=Ys;const oe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),lt===!0&&At.setGlobalState(y.clippingPlanes,st),ls(L,it,st),U.updateMultisampleRenderTarget(bt),U.updateRenderTargetMipmap(bt),K.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Qt=0,Re=Y.length;Qt<Re;Qt++){const be=Y[Qt],hn=be.object,fn=be.geometry,Ue=be.material,Xt=be.group;if(Ue.side===Qe&&hn.layers.test(st.layers)){const je=Ue.side;Ue.side=ri,Ue.needsUpdate=!0,As(hn,it,st,fn,Ue,Xt),Ue.side=je,Ue.needsUpdate=!0,he=!0}}he===!0&&(U.updateMultisampleRenderTarget(bt),U.updateRenderTargetMipmap(bt))}y.setRenderTarget(Ft),y.setClearColor(N,B),oe!==void 0&&(st.viewport=oe),y.toneMapping=Kt}function ls(L,Y,it){const st=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,bt=L.length;j<bt;j++){const Nt=L[j],Ft=Nt.object,Kt=Nt.geometry,oe=st===null?Nt.material:st,he=Nt.group;Ft.layers.test(it.layers)&&As(Ft,Y,it,Kt,oe,he)}}function As(L,Y,it,st,j,bt){L.onBeforeRender(y,Y,it,st,j,bt),L.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),j.onBeforeRender(y,Y,it,st,L,bt),j.transparent===!0&&j.side===Qe&&j.forceSinglePass===!1?(j.side=ri,j.needsUpdate=!0,y.renderBufferDirect(it,Y,st,j,L,bt),j.side=Ks,j.needsUpdate=!0,y.renderBufferDirect(it,Y,st,j,L,bt),j.side=Qe):y.renderBufferDirect(it,Y,st,j,L,bt),L.onAfterRender(y,Y,it,st,j,bt)}function kn(L,Y,it){Y.isScene!==!0&&(Y=le);const st=Et.get(L),j=p.state.lights,bt=p.state.shadowsArray,Nt=j.state.version,Ft=It.getParameters(L,j.state,bt,Y,it),Kt=It.getProgramCacheKey(Ft);let oe=st.programs;st.environment=L.isMeshStandardMaterial?Y.environment:null,st.fog=Y.fog,st.envMap=(L.isMeshStandardMaterial?W:T).get(L.envMap||st.environment),st.envMapRotation=st.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,oe===void 0&&(L.addEventListener("dispose",re),oe=new Map,st.programs=oe);let he=oe.get(Kt);if(he!==void 0){if(st.currentProgram===he&&st.lightsStateVersion===Nt)return Gi(L,Ft),he}else Ft.uniforms=It.getUniforms(L),L.onBeforeCompile(Ft,y),he=It.acquireProgram(Ft,Kt),oe.set(Kt,he),st.uniforms=Ft.uniforms;const Qt=st.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Qt.clippingPlanes=At.uniform),Gi(L,Ft),st.needsLights=so(L),st.lightsStateVersion=Nt,st.needsLights&&(Qt.ambientLightColor.value=j.state.ambient,Qt.lightProbe.value=j.state.probe,Qt.directionalLights.value=j.state.directional,Qt.directionalLightShadows.value=j.state.directionalShadow,Qt.spotLights.value=j.state.spot,Qt.spotLightShadows.value=j.state.spotShadow,Qt.rectAreaLights.value=j.state.rectArea,Qt.ltc_1.value=j.state.rectAreaLTC1,Qt.ltc_2.value=j.state.rectAreaLTC2,Qt.pointLights.value=j.state.point,Qt.pointLightShadows.value=j.state.pointShadow,Qt.hemisphereLights.value=j.state.hemi,Qt.directionalShadowMap.value=j.state.directionalShadowMap,Qt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Qt.spotShadowMap.value=j.state.spotShadowMap,Qt.spotLightMatrix.value=j.state.spotLightMatrix,Qt.spotLightMap.value=j.state.spotLightMap,Qt.pointShadowMap.value=j.state.pointShadowMap,Qt.pointShadowMatrix.value=j.state.pointShadowMatrix),st.currentProgram=he,st.uniformsList=null,he}function Fn(L){if(L.uniformsList===null){const Y=L.currentProgram.getUniforms();L.uniformsList=Jc.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function Gi(L,Y){const it=Et.get(L);it.outputColorSpace=Y.outputColorSpace,it.batching=Y.batching,it.batchingColor=Y.batchingColor,it.instancing=Y.instancing,it.instancingColor=Y.instancingColor,it.instancingMorph=Y.instancingMorph,it.skinning=Y.skinning,it.morphTargets=Y.morphTargets,it.morphNormals=Y.morphNormals,it.morphColors=Y.morphColors,it.morphTargetsCount=Y.morphTargetsCount,it.numClippingPlanes=Y.numClippingPlanes,it.numIntersection=Y.numClipIntersection,it.vertexAlphas=Y.vertexAlphas,it.vertexTangents=Y.vertexTangents,it.toneMapping=Y.toneMapping}function Rs(L,Y,it,st,j){Y.isScene!==!0&&(Y=le),U.resetTextureUnits();const bt=Y.fog,Nt=st.isMeshStandardMaterial?Y.environment:null,Ft=z===null?y.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Dr,Kt=(st.isMeshStandardMaterial?W:T).get(st.envMap||Nt),oe=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,he=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Qt=!!it.morphAttributes.position,Re=!!it.morphAttributes.normal,be=!!it.morphAttributes.color;let hn=Ys;st.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(hn=y.toneMapping);const fn=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ue=fn!==void 0?fn.length:0,Xt=Et.get(st),je=p.state.lights;if(lt===!0&&(wt===!0||L!==S)){const Tn=L===S&&st.id===x;At.setState(st,L,Tn)}let xe=!1;st.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==je.state.version||Xt.outputColorSpace!==Ft||j.isBatchedMesh&&Xt.batching===!1||!j.isBatchedMesh&&Xt.batching===!0||j.isBatchedMesh&&Xt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Xt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Xt.instancing===!1||!j.isInstancedMesh&&Xt.instancing===!0||j.isSkinnedMesh&&Xt.skinning===!1||!j.isSkinnedMesh&&Xt.skinning===!0||j.isInstancedMesh&&Xt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xt.instancingMorph===!1&&j.morphTexture!==null||Xt.envMap!==Kt||st.fog===!0&&Xt.fog!==bt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==At.numPlanes||Xt.numIntersection!==At.numIntersection)||Xt.vertexAlphas!==oe||Xt.vertexTangents!==he||Xt.morphTargets!==Qt||Xt.morphNormals!==Re||Xt.morphColors!==be||Xt.toneMapping!==hn||Xt.morphTargetsCount!==Ue)&&(xe=!0):(xe=!0,Xt.__version=st.version);let ai=Xt.currentProgram;xe===!0&&(ai=kn(st,Y,j));let ve=!1,In=!1,vi=!1;const Ge=ai.getUniforms(),On=Xt.uniforms;if(xt.useProgram(ai.program)&&(ve=!0,In=!0,vi=!0),st.id!==x&&(x=st.id,In=!0),ve||S!==L){xt.buffers.depth.getReversed()?(Q.copy(L.projectionMatrix),Ax(Q),Rx(Q),Ge.setValue(k,"projectionMatrix",Q)):Ge.setValue(k,"projectionMatrix",L.projectionMatrix),Ge.setValue(k,"viewMatrix",L.matrixWorldInverse);const Dn=Ge.map.cameraPosition;Dn!==void 0&&Dn.setValue(k,Lt.setFromMatrixPosition(L.matrixWorld)),q.logarithmicDepthBuffer&&Ge.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ge.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,In=!0,vi=!0)}if(j.isSkinnedMesh){Ge.setOptional(k,j,"bindMatrix"),Ge.setOptional(k,j,"bindMatrixInverse");const Tn=j.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ge.setValue(k,"boneTexture",Tn.boneTexture,U))}j.isBatchedMesh&&(Ge.setOptional(k,j,"batchingTexture"),Ge.setValue(k,"batchingTexture",j._matricesTexture,U),Ge.setOptional(k,j,"batchingIdTexture"),Ge.setValue(k,"batchingIdTexture",j._indirectTexture,U),Ge.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null&&Ge.setValue(k,"batchingColorTexture",j._colorsTexture,U));const ti=it.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ee.update(j,it,ai),(In||Xt.receiveShadow!==j.receiveShadow)&&(Xt.receiveShadow=j.receiveShadow,Ge.setValue(k,"receiveShadow",j.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(On.envMap.value=Kt,On.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Y.environment!==null&&(On.envMapIntensity.value=Y.environmentIntensity),In&&(Ge.setValue(k,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&Xa(On,vi),bt&&st.fog===!0&&Mt.refreshFogUniforms(On,bt),Mt.refreshMaterialUniforms(On,st,H,J,p.state.transmissionRenderTarget[L.id]),Jc.upload(k,Fn(Xt),On,U)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Jc.upload(k,Fn(Xt),On,U),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ge.setValue(k,"center",j.center),Ge.setValue(k,"modelViewMatrix",j.modelViewMatrix),Ge.setValue(k,"normalMatrix",j.normalMatrix),Ge.setValue(k,"modelMatrix",j.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Tn=st.uniformsGroups;for(let Dn=0,ei=Tn.length;Dn<ei;Dn++){const Ui=Tn[Dn];X.update(Ui,ai),X.bind(Ui,ai)}}return ai}function Xa(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function so(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(L,Y,it){Et.get(L.texture).__webglTexture=Y,Et.get(L.depthTexture).__webglTexture=it;const st=Et.get(L);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Y){const it=Et.get(L);it.__webglFramebuffer=Y,it.__useDefaultFramebuffer=Y===void 0};const En=k.createFramebuffer();this.setRenderTarget=function(L,Y=0,it=0){z=L,A=Y,D=it;let st=!0,j=null,bt=!1,Nt=!1;if(L){const Kt=Et.get(L);if(Kt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(k.FRAMEBUFFER,null),st=!1;else if(Kt.__webglFramebuffer===void 0)U.setupRenderTarget(L);else if(Kt.__hasExternalTextures)U.rebindTextures(L,Et.get(L.texture).__webglTexture,Et.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Qt=L.depthTexture;if(Kt.__boundDepthTexture!==Qt){if(Qt!==null&&Et.has(Qt)&&(L.width!==Qt.image.width||L.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(L)}}const oe=L.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Nt=!0);const he=Et.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(he[Y])?j=he[Y][it]:j=he[Y],bt=!0):L.samples>0&&U.useMultisampledRTT(L)===!1?j=Et.get(L).__webglMultisampledFramebuffer:Array.isArray(he)?j=he[it]:j=he,P.copy(L.viewport),I.copy(L.scissor),C=L.scissorTest}else P.copy(ht).multiplyScalar(H).floor(),I.copy(et).multiplyScalar(H).floor(),C=pt;if(it!==0&&(j=En),xt.bindFramebuffer(k.FRAMEBUFFER,j)&&st&&xt.drawBuffers(L,j),xt.viewport(P),xt.scissor(I),xt.setScissorTest(C),bt){const Kt=Et.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Kt.__webglTexture,it)}else if(Nt){const Kt=Et.get(L.texture),oe=Y;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kt.__webglTexture,it,oe)}else if(L!==null&&it!==0){const Kt=Et.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Kt.__webglTexture,it)}x=-1},this.readRenderTargetPixels=function(L,Y,it,st,j,bt,Nt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Et.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ft=Ft[Nt]),Ft){xt.bindFramebuffer(k.FRAMEBUFFER,Ft);try{const Kt=L.texture,oe=Kt.format,he=Kt.type;if(!q.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-st&&it>=0&&it<=L.height-j&&k.readPixels(Y,it,st,j,me.convert(oe),me.convert(he),bt)}finally{const Kt=z!==null?Et.get(z).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(L,Y,it,st,j,bt,Nt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Et.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ft=Ft[Nt]),Ft){const Kt=L.texture,oe=Kt.format,he=Kt.type;if(!q.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=L.width-st&&it>=0&&it<=L.height-j){xt.bindFramebuffer(k.FRAMEBUFFER,Ft);const Qt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Qt),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),k.readPixels(Y,it,st,j,me.convert(oe),me.convert(he),0);const Re=z!==null?Et.get(z).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,Re);const be=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Tx(k,be,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Qt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.deleteBuffer(Qt),k.deleteSync(be),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Y=null,it=0){L.isTexture!==!0&&(yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,L=arguments[1]);const st=Math.pow(2,-it),j=Math.floor(L.image.width*st),bt=Math.floor(L.image.height*st),Nt=Y!==null?Y.x:0,Ft=Y!==null?Y.y:0;U.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,it,0,0,Nt,Ft,j,bt),xt.unbindTexture()};const Ii=k.createFramebuffer(),Di=k.createFramebuffer();this.copyTextureToTexture=function(L,Y,it=null,st=null,j=0,bt=null){L.isTexture!==!0&&(yo("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,L=arguments[1],Y=arguments[2],bt=arguments[3]||0,it=null),bt===null&&(j!==0?(yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=j,j=0):bt=0);let Nt,Ft,Kt,oe,he,Qt,Re,be,hn;const fn=L.isCompressedTexture?L.mipmaps[bt]:L.image;if(it!==null)Nt=it.max.x-it.min.x,Ft=it.max.y-it.min.y,Kt=it.isBox3?it.max.z-it.min.z:1,oe=it.min.x,he=it.min.y,Qt=it.isBox3?it.min.z:0;else{const ti=Math.pow(2,-j);Nt=Math.floor(fn.width*ti),Ft=Math.floor(fn.height*ti),L.isDataArrayTexture?Kt=fn.depth:L.isData3DTexture?Kt=Math.floor(fn.depth*ti):Kt=1,oe=0,he=0,Qt=0}st!==null?(Re=st.x,be=st.y,hn=st.z):(Re=0,be=0,hn=0);const Ue=me.convert(Y.format),Xt=me.convert(Y.type);let je;Y.isData3DTexture?(U.setTexture3D(Y,0),je=k.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(U.setTexture2DArray(Y,0),je=k.TEXTURE_2D_ARRAY):(U.setTexture2D(Y,0),je=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Y.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Y.unpackAlignment);const xe=k.getParameter(k.UNPACK_ROW_LENGTH),ai=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ve=k.getParameter(k.UNPACK_SKIP_PIXELS),In=k.getParameter(k.UNPACK_SKIP_ROWS),vi=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,fn.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,fn.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,oe),k.pixelStorei(k.UNPACK_SKIP_ROWS,he),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Qt);const Ge=L.isDataArrayTexture||L.isData3DTexture,On=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isDepthTexture){const ti=Et.get(L),Tn=Et.get(Y),Dn=Et.get(ti.__renderTarget),ei=Et.get(Tn.__renderTarget);xt.bindFramebuffer(k.READ_FRAMEBUFFER,Dn.__webglFramebuffer),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let Ui=0;Ui<Kt;Ui++)Ge&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Et.get(L).__webglTexture,j,Qt+Ui),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Et.get(Y).__webglTexture,bt,hn+Ui)),k.blitFramebuffer(oe,he,Nt,Ft,Re,be,Nt,Ft,k.DEPTH_BUFFER_BIT,k.NEAREST);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(j!==0||L.isRenderTargetTexture||Et.has(L)){const ti=Et.get(L),Tn=Et.get(Y);xt.bindFramebuffer(k.READ_FRAMEBUFFER,Ii),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Di);for(let Dn=0;Dn<Kt;Dn++)Ge?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ti.__webglTexture,j,Qt+Dn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ti.__webglTexture,j),On?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tn.__webglTexture,bt,hn+Dn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tn.__webglTexture,bt),j!==0?k.blitFramebuffer(oe,he,Nt,Ft,Re,be,Nt,Ft,k.COLOR_BUFFER_BIT,k.NEAREST):On?k.copyTexSubImage3D(je,bt,Re,be,hn+Dn,oe,he,Nt,Ft):k.copyTexSubImage2D(je,bt,Re,be,oe,he,Nt,Ft);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else On?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(je,bt,Re,be,hn,Nt,Ft,Kt,Ue,Xt,fn.data):Y.isCompressedArrayTexture?k.compressedTexSubImage3D(je,bt,Re,be,hn,Nt,Ft,Kt,Ue,fn.data):k.texSubImage3D(je,bt,Re,be,hn,Nt,Ft,Kt,Ue,Xt,fn):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,Re,be,Nt,Ft,Ue,Xt,fn.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,Re,be,fn.width,fn.height,Ue,fn.data):k.texSubImage2D(k.TEXTURE_2D,bt,Re,be,Nt,Ft,Ue,Xt,fn);k.pixelStorei(k.UNPACK_ROW_LENGTH,xe),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ai),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ve),k.pixelStorei(k.UNPACK_SKIP_ROWS,In),k.pixelStorei(k.UNPACK_SKIP_IMAGES,vi),bt===0&&Y.generateMipmaps&&k.generateMipmap(je),xt.unbindTexture()},this.copyTextureToTexture3D=function(L,Y,it=null,st=null,j=0){return L.isTexture!==!0&&(yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,st=arguments[1]||null,L=arguments[2],Y=arguments[3],j=arguments[4]||0),yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Y,it,st,j)},this.initRenderTarget=function(L){Et.get(L).__webglFramebuffer===void 0&&U.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?U.setTextureCube(L,0):L.isData3DTexture?U.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?U.setTexture2DArray(L,0):U.setTexture2D(L,0),xt.unbindTexture()},this.resetState=function(){A=0,D=0,z=null,xt.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}}const Ua=[125.6,36.2],pn=1200,Fi=600,Xn=3,Ri=pn*Xn,$f="샘플시",dm=["가람구","나래구","다온구","라온구","마루구","바름구","새솔구","아라구","자람구"],Sa=8,Vp=2019,Lb=2025,pm=110574,mm=111320*Math.cos(Ua[1]*Math.PI/180);function vn(n,t){return[Number((Ua[0]+n/mm).toFixed(7)),Number((Ua[1]+t/pm).toFixed(7))]}function gm(n,t){return[(n-Ua[0])*mm,(t-Ua[1])*pm]}function Rl(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function la(n,t,e,i){return[[vn(n,t),vn(e,t),vn(e,i),vn(n,i),vn(n,t)]]}function zc(n){return dm[n]}function Ib(n,t){return`${dm[n].slice(0,2)}${t+1}동`}const Gp=400,Db=760;function Ub(n,t){const[e,i]=gm(n,t),s=[{e:3e3,n:3e3,h:140,r:380},{e:2650,n:2700,h:85,r:260}];let o=6+.0022*(e+i);for(const c of s){const l=(e-c.e)**2+(i-c.n)**2;o+=c.h*Math.exp(-l/(2*c.r*c.r))}const r=Math.max(0,-e,e-Ri,-i,i-Ri),a=r>=Gp?0:.5+.5*Math.cos(Math.PI*r/Gp);return Math.max(0,o*a)}const Wp=["주거","주거","주거","상업","업무","공공"];function Nb(n=20261218){const t=Rl(n),e=[],i=[],s=[],o=[],r=[];for(let g=0;g<Xn;g++)for(let p=0;p<Xn;p++){const M=g*Xn+p,w=p*pn,y=g*pn;e.push({type:"Feature",id:`GU-${M+1}`,geometry:{type:"Polygon",coordinates:la(w,y,w+pn,y+pn)},properties:{kind:"gu",name:zc(M),city:$f,areaKm2:(pn/1e3)**2}});const R=vn(w+pn/2,y+pn/2);r.push({name:`${zc(M)} 중심`,kind:"행정구역",lon:R[0],lat:R[1]});for(let A=0;A<2;A++)for(let D=0;D<2;D++){const z=A*2+D,x=w+D*Fi,S=y+A*Fi,P=Ib(M,z);i.push({type:"Feature",id:`DONG-${M+1}-${z+1}`,geometry:{type:"Polygon",coordinates:la(x,S,x+Fi,S+Fi)},properties:{kind:"dong",name:P,gu:zc(M),city:$f}});const I=vn(x+Fi/2,S+Fi/2);if(r.push({name:P,kind:"행정구역",lon:I[0],lat:I[1]}),M!==Sa)for(let C=0;C<5;C++)for(let N=0;N<5;N++){if(t()<.42)continue;const B=104,F=x+40+N*B,J=S+40+C*B,H=22+t()*52,nt=18+t()*48,$=Wp[Math.floor(t()*Wp.length)],ht=$==="업무"?8+Math.floor(t()*22):$==="상업"?3+Math.floor(t()*10):2+Math.floor(t()*18),et=t()<.72?1985+Math.floor(t()*34):Vp+Math.floor(t()*(Lb-Vp+1)),pt=String(o.length+1).padStart(4,"0");o.push({type:"Feature",id:`BLD-${pt}`,geometry:{type:"Polygon",coordinates:la(F,J,F+H,J+nt)},properties:{kind:"building",name:`샘플 건물 ${pt}`,use:$,floors:ht,heightM:Number((ht*3.3).toFixed(1)),builtYear:et,gu:zc(M),dong:P}})}}}const a=Sa%Xn*pn,c=Math.floor(Sa/Xn)*pn;s.push({type:"Feature",id:"PARK-1",geometry:{type:"Polygon",coordinates:la(a+30,c+30,a+pn-30,c+pn-30)},properties:{kind:"park",name:"샘플산 근린공원",areaM2:(pn-60)**2}});for(const[g,p,M]of[[2,1500,300],[3,300,1500]])s.push({type:"Feature",id:`PARK-${g}`,geometry:{type:"Polygon",coordinates:la(p,M,p+160,M+120)},properties:{kind:"park",name:`샘플 소공원 ${g-1}`,areaM2:19200}});const l=vn(3e3,3e3);r.push({name:"샘플산 정상",kind:"지형",lon:l[0],lat:l[1]});const h=[],f=[];for(let g=0;g<=Xn*2;g++){const p=g*Fi,M=g%2===0,w=M?h:f,y=R=>({kind:"road",name:`${M?"샘플대로":"샘플로"} ${R}${g+1}`,roadClass:M?"대로":"중로",widthM:M?30:15});w.push({type:"Feature",id:`ROAD-EW-${g+1}`,geometry:{type:"LineString",coordinates:[vn(0,p),vn(Ri,p)]},properties:y("동서")}),w.push({type:"Feature",id:`ROAD-NS-${g+1}`,geometry:{type:"LineString",coordinates:[vn(p,0),vn(p,Ri)]},properties:y("남북")})}const d=[],u=[],m=[];for(let g=0;g<=Xn*2;g++)for(let p=0;p<=Xn*2;p++){if(t()<.45)continue;const M=String(d.length+1).padStart(3,"0");d.push({type:"Feature",id:`CCTV-${M}`,geometry:{type:"Point",coordinates:vn(g*Fi+8,p*Fi+8)},properties:{kind:"cctv",name:`샘플 CCTV ${M}`,purpose:t()<.5?"방범":"교통",installedYear:2012+Math.floor(t()*13)}})}for(let g=0;g<70;g++){const p=t()<.5,M=Math.floor(t()*(Xn*2+1))*Fi,w=30+t()*(Ri-60),y=String(g+1).padStart(3,"0");u.push({type:"Feature",id:`HYD-${y}`,geometry:{type:"Point",coordinates:p?vn(M+12,w):vn(w,M+12)},properties:{kind:"hydrant",name:`샘플 소화전 ${y}`,type:t()<.7?"지상식":"지하식"}})}for(let g=0;g<=Xn;g++)for(let p=300;p<Ri;p+=600){const M=g*pn;for(const[w,y,R]of[[M+18,p,"남북"],[p,M+18,"동서"]]){const A=String(m.length+1).padStart(3,"0");m.push({type:"Feature",id:`BUS-${A}`,geometry:{type:"Point",coordinates:vn(w,y)},properties:{kind:"busStop",name:`샘플 정류장 ${A}`,road:`샘플대로 ${R}${g*2+1}`}}),m.length%6===1&&r.push({name:`샘플 정류장 ${A}`,kind:"정류장",lon:vn(w,y)[0],lat:vn(w,y)[1]})}}const v=g=>({type:"FeatureCollection",features:g});return{gu:v(e),dong:v(i),roadMajor:v(h),roadMinor:v(f),building:v(o),cctv:v(d),hydrant:v(u),busStop:v(m),park:v(s),land:v([zb()]),places:r}}function Ga(n){return(Ri/2+Db)/(Math.abs(Math.cos(n))**6+Math.abs(Math.sin(n))**6)**.16666666666666666+90*Math.sin(3*n+1)+60*Math.sin(7*n+2)+30*Math.sin(13*n)}function zb(){const n=Ri/2,t=[],e=144;for(let i=0;i<e;i++){const s=i/e*Math.PI*2,o=Ga(s);t.push(vn(n+o*Math.cos(s),n+o*Math.sin(s)))}return t.push(t[0]),{type:"Feature",id:"LAND-1",geometry:{type:"Polygon",coordinates:[t]},properties:{kind:"land",name:`${$f} 본섬`}}}vn(Ri/2,Ri/2);const oi=6,Na=Ri/2,Xp=4,He=-.35;function Cl(n,t){return[(n-Na)/oi,-(t-Na)/oi]}function xm(n,t){return[n*oi+Na,-t*oi+Na]}function kb(n,t){const e=Math.atan2(-t,n);return Ga(e)/oi}function zr(n,t){return kb(n,t)-Math.hypot(n,t)}function _m(n,t){const e=Math.min(1,Math.max(0,t/14)),i=.25+e*.35,s=Math.max(n,i)*e+(1-e)*i;return t>=0?s:Math.max(-4,He-.1+t*.35)}function Du(n,t){const[e,i]=xm(n,t),[s,o]=vn(e,i);return _m(Ub(s,o)/oi,zr(n,t))}const Zn={x:0,z:668};function Uu(n){return 152+16*Math.sin(3*n+1.1)+9*Math.sin(5*n+.4)}function Ss(n,t){const e=n-Zn.x,i=t-Zn.z;return Uu(Math.atan2(-i,e))-Math.hypot(e,i)}const Mn={x:30,z:770,h:13,r:38},Oe={x:-60,z:665,rx:17,rz:12};function Pl(n,t){return(1-Math.hypot((n-Oe.x)/Oe.rx,(t-Oe.z)/Oe.rz))*Math.min(Oe.rx,Oe.rz)}function za(n,t){const e=(n-Mn.x)**2+(t-Mn.z)**2,i=1+Mn.h*Math.exp(-e/(2*Mn.r*Mn.r)),s=Pl(n,t),o=s>-1?Math.min(1,(s+1)/3)*.9:0;return _m(i,Ss(n,t))-o}const se={x:0,z0:398,z1:532,half:6.5};function Nu(n,t){return t<se.z0||t>se.z1?-1/0:se.half-Math.abs(n-se.x)}const $p=Du(se.x,se.z0),Fb=za(se.x,se.z1);function ma(n){const t=Math.min(1,Math.max(0,(n-se.z0)/(se.z1-se.z0)));return $p+(Fb-$p)*t+2.4*Math.sin(Math.PI*t)}const Nn={x:72,z0:404,z1:570,half:4.5};let ym=!1;function kh(n){ym=n}function zu(n,t){return!ym||t<Nn.z0||t>Nn.z1?-1/0:Nn.half-Math.abs(n-Nn.x)}const vm=He+.3,Xs={water:{name:"물 위",x:-206,z:668,hx:42,hz:26,y:He+.05,spawn:[-171,668]},ship:{name:"배 위",x:230,z:668,hx:8.5,hz:4.6,y:He+2,spawn:[226,668]},belly:{name:"물고기 뱃속",x:420,z:668,hx:21,hz:7.5,y:He+.6,spawn:[404,668]}};let Qs=null;function Ob(n){Qs=n}function Fh(){return Qs}function ku(n,t){if(!Qs)return-1/0;const e=Xs[Qs];return Math.min(e.hx-Math.abs(n-e.x),e.hz-Math.abs(t-e.z))}function Mm(n,t){return Math.max(zr(n,t),Ss(n,t),Nu(n,t),zu(n,t),ku(n,t))}function kt(n,t){if(Nu(n,t)>-1.5)return ma(t);const e=Ss(n,t)>zr(n,t)?za(n,t):Du(n,t);return zu(n,t)>-1.5?Math.max(e,vm):Qs&&ku(n,t)>0?Xs[Qs].y:e}function kc(n,t){if(Nu(n,t)>0)return"돌다리";if(zu(n,t)>0&&zr(n,t)<=0&&Ss(n,t)<=0)return"바닷길";if(Ss(n,t)>0)return"한옥 마을";if(Qs&&ku(n,t)>0)return Xs[Qs].name;if(zr(n,t)<=0)return"바다";if(Math.abs(n)<100&&Math.abs(t)<100)return"프로젝트 캠퍼스";const e=Cl(3e3,3e3);return Math.hypot(n-e[0],t-e[1])<85?"전망 언덕":Math.abs(n)<300&&Math.abs(t)<300?"샘플시 도심":"바닷가"}const Oh="https://duduri97.github.io/",pr=Cl(3e3,3e3),Ae=[{key:"twin",no:1,emoji:"🏙️",name:_("3D 디지털 트윈"),place:_("관제센터"),line:_("설비 1만 대와 땅속 관로를 2D 지도와 3D로 함께 봐요."),stat:_("설비 10,000대 · Draw Call 1회"),href:`${Oh}realtime-3d-twin/?from=world#preset=subsurface`,repo:"realtime-3d-twin",x:-52,z:-50,hx:11,hz:8,door:[-52,-36]},{key:"qa",no:2,emoji:"✅",name:_("공간데이터 QA"),place:_("검수소"),line:_("꼬인 도형을 찾아 고치고, 검사를 통과한 버전만 배포해요."),stat:_("면적 왜곡 +59.1% 보정"),href:`${Oh}spatial-data-qa/?from=world`,repo:"spatial-data-qa",x:52,z:-50,hx:9,hz:7,door:[52,-37]},{key:"api",no:3,emoji:"⚡",name:_("공간 OpenAPI"),place:_("타일 공장"),line:_("지도 타일과 공간분석을 API로 내주는 게이트웨이예요."),stat:_("벡터 타일 11,182 TPS"),href:"https://github.com/duduri97/spatial-openapi-sdk",repo:"spatial-openapi-sdk",x:-52,z:52,hx:10,hz:8,door:[-52,38]},{key:"sql",no:4,emoji:"🐘",name:_("SQL 튜닝 실험실"),place:_("도서관"),line:_("느린 조회를 실행계획으로 찾아 인덱스로 줄여요."),stat:_("읽은 버퍼 281 → 23"),href:"https://github.com/duduri97/sql-tuning-lab",repo:"sql-tuning-lab",x:52,z:52,hx:10,hz:7,door:[52,39]},{key:"map",no:5,emoji:"🗺️",name:_("2D·3D 지도 뷰어"),place:_("언덕 위 전망대"),line:_("이 섬을 2D 지도와 3D 지형으로 오가며 봐요. 같은 섬이에요!"),stat:_("2D ↔ 3D 전환 · 위치 그대로"),href:`${Oh}spatial-map-viewer/?from=world`,repo:"spatial-map-viewer",x:pr[0],z:pr[1],hx:3.2,hz:3.2,door:[pr[0]-7,pr[1]+7]}],Bb=[0,26],ns=16,Hb=4.5;function qf(n,t,e,i){const s=i[0]-e[0],o=i[1]-e[1],r=Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*o)/(s*s+o*o)));return Math.hypot(n-(e[0]+r*s),t-(e[1]+r*o))}function Vb(n,t){return Math.min(...Ae.map(e=>qf(n,t,[0,0],e.door)))}function qp(n,t,e){const i=Ae.find(r=>r.key===e);if(!i)return[];if(qf(n,t,[0,0],i.door)<3||Math.hypot(n-i.door[0],t-i.door[1])<12)return[i.door];const s=Ae.find(r=>qf(n,t,[0,0],r.door)<3),o=[];return!s&&Math.hypot(n,t)>ns&&o.push(Gb(n,t)),o.push([0,0],i.door),o}function Gb(n,t){let e=[0,0],i=1/0;for(const s of Ae){const[o,r]=s.door,a=Math.max(0,Math.min(1,(n*o+t*r)/(o*o+r*r))),c=[a*o,a*r],l=Math.hypot(n-c[0],t-c[1]);l<i&&(i=l,e=c)}return e}function Wb(n,t,e=0){const[i,s]=xm(n,t),o=Xp%Xn,r=Math.floor(Xp/Xn);return i>o*pn-e&&i<(o+1)*pn+e&&s>r*pn-e&&s<(r+1)*pn+e}function Yp(n){const t=n.map(([c,l])=>Cl(...gm(c,l))),e=t.map(c=>c[0]),i=t.map(c=>c[1]),s=Math.min(...e),o=Math.max(...e),r=Math.min(...i),a=Math.max(...i);return{x:(s+o)/2,z:(r+a)/2,hx:(o-s)/2,hz:(a-r)/2}}function jp(n,t,e,i=0){return e.some(s=>{const o=s.horizontal?t:n,r=s.horizontal?n:t;return Math.abs(o-s.at)<s.width/2+i&&r>s.from-i&&r<s.to+i})}function Xb(n=20261218){const t=Nb(n),e=[];for(const u of t.building.features){if(u.geometry.type!=="Polygon")continue;const m=Yp(u.geometry.coordinates[0]);if(Wb(m.x,m.z,0))continue;const v=Math.max(1.2,u.properties.heightM/oi);e.push({...m,height:v,base:kt(m.x,m.z)-.2,use:u.properties.use})}const i=[],s=Ri/oi/2;for(let u=0;u<=Xn*2;u++){const m=(u*Fi-Na)/oi,v=u%2===0,g=(v?30:15)/oi,p=pn/2/oi,M=Math.abs(m)<1?[[-s,-p],[p,s]]:[[-s,s]];for(const[w,y]of M)i.push({horizontal:!0,at:-m,from:w,to:y,width:g,major:v}),i.push({horizontal:!1,at:m,from:w,to:y,width:g,major:v})}const o=t.park.features.filter(u=>u.geometry.type==="Polygon").map(u=>Yp(u.geometry.coordinates[0])),r=[],a=Rl(n+7),c=(u,m)=>jp(u,m,i,1.2)||Math.hypot(u,m)<ns+3||Math.abs(u)<7&&m>0&&m<48||Vb(u,m)<Hb||Ae.some(v=>Math.abs(u-v.x)<v.hx+4&&Math.abs(m-v.z)<v.hz+4)||e.some(v=>Math.abs(u-v.x)<v.hx+1.2&&Math.abs(m-v.z)<v.hz+1.2),l=(u,m,v)=>{zr(u,m)<3||c(u,m)||r.push({x:u,z:m,y:kt(u,m),scale:v,kind:a()<.6?0:1})},h=Sa%Xn*pn,f=Math.floor(Sa/Xn)*pn;for(let u=0;u<900;u++){const[m,v]=Cl(h+40+a()*(pn-80),f+40+a()*(pn-80));Math.hypot(m-pr[0],v-pr[1])<12||l(m,v,.8+a()*.9)}for(let u=0;u<260;u++){const m=(a()-.5)*190,v=(a()-.5)*190;l(m,v,.7+a()*.6)}for(let u=0;u<900;u++){const m=a()*Math.PI*2,v=Ga(m)/oi*(.62+a()*.33),g=v*Math.cos(m),p=-v*Math.sin(m);Math.abs(g)<s+4&&Math.abs(p)<s+4||l(g,p,.8+a()*.8)}for(const u of i.filter(m=>m.major))for(let m=u.from+6;m<u.to-6;m+=9){const v=u.width/2+1.6;for(const g of[-1,1]){const p=u.horizontal?m:u.at+g*v,M=u.horizontal?u.at+g*v:m;jp(p,M,i,.4)||l(p,M,.55+a()*.25)}}const d=(u,m,v)=>Math.abs(u-se.x)<7+v&&m>40&&m<se.z0+6;return{buildings:e.filter(u=>!d(u.x,u.z,u.hx+1)),trees:r.filter(u=>!d(u.x,u.z,1)),roads:i,parks:o}}function $b(n,t,e=9){let i=null,s=1/0;for(const o of Ae){const r=Math.max(0,Math.abs(n-o.x)-o.hx),a=Math.max(0,Math.abs(t-o.z)-o.hz),c=Math.hypot(r,a);c<e&&c<s&&(i=o,s=c)}return i}const bm=9,Sm=19,qb=9.5,Yb=26,jb=.65,Zb=2.5,Kb=1.6;class Zp{constructor(t,e=20){this.boxes=t,this.cell=e;for(const i of t)for(const s of this.keysFor(i.x-i.hx,i.z-i.hz,i.x+i.hx,i.z+i.hz)){const o=this.cells.get(s);o?o.push(i):this.cells.set(s,[i])}}cells=new Map;keysFor(t,e,i,s){const o=[];for(let r=Math.floor(t/this.cell);r<=Math.floor(i/this.cell);r++)for(let a=Math.floor(e/this.cell);a<=Math.floor(s/this.cell);a++)o.push(`${r},${a}`);return o}near(t,e,i){const s=new Set;for(const o of this.keysFor(t-i,e-i,t+i,e+i))for(const r of this.cells.get(o)??[])s.add(r);return[...s]}get size(){return this.boxes.length}}function Jb(n,t,e,i){const s=Math.max(0,Math.abs(n-i.x)-i.hx),o=Math.max(0,Math.abs(t-i.z)-i.hz);return s*s+o*o<e*e}function Qb(n,t){return Mm(n,t)<Zb||Pl(n,t)>-.8}function Ro(n,t,e,i=jb){return Qb(n,t)?!0:e.near(n,t,i+1).some(s=>Jb(n,t,i,s))}function rr(n,t){return{x:n,z:t,y:kt(n,t),vy:0,heading:Math.PI,grounded:!0,moving:!1,running:!1}}function t2(n){let t=n.forward,e=n.right;const i=Math.hypot(t,e);if(i<.05)return[0,0];i>1&&(t/=i,e/=i);const s=n.run?Sm:bm,o=-Math.sin(n.yaw),r=-Math.cos(n.yaw),a=Math.cos(n.yaw),c=-Math.sin(n.yaw);return[(o*t+a*e)*s,(r*t+c*e)*s]}function e2(n,t,e,i,s,o){const r={...n},a=(f,d)=>{if(Ro(f,d,o))return!1;const u=Math.hypot(f-r.x,d-r.z),m=kt(f,d)-kt(r.x,r.z);return r.grounded&&u>0&&m/u>Kb?!1:(r.x=f,r.z=d,!0)},c=t!==0&&a(r.x+t*s,r.z),l=e!==0&&a(r.x,r.z+e*s);r.moving=c||l,Math.hypot(t,e)>.1&&(r.heading=Math.atan2(t,e));const h=kt(r.x,r.z);return i&&r.grounded&&(r.vy=qb,r.grounded=!1),r.grounded?r.y-h>.6?r.grounded=!1:r.y=h:(r.vy-=Yb*s,r.y+=r.vy*s,r.y<=h&&(r.y=h,r.vy=0,r.grounded=!0)),r}function n2(n,t,e){const i=t[0]-n.x,s=t[1]-n.z,o=Math.hypot(i,s);if(o<.8)return null;const r=Math.min(e?Sm:bm,o*4);return[i/o*r,s/o*r]}const Yf=new Map;function i2(n){const t=String(n);let e=Yf.get(t);return e||Yf.set(t,e=new Ve({vertexColors:!0,side:n})),e}const wm=n=>Yf.get(String(n.side))===n;function jf(n){return wm(n)?!0:n.type==="MeshLambertMaterial"&&!n.name&&!n.map&&!n.transparent&&!n.flatShading&&!n.vertexColors&&n.alphaTest===0&&!n.emissiveMap&&(n.emissive.getHex()===0||n.emissiveIntensity===0)}function s2(n){return jf(n)?`plain|${n.side}`:n.type!=="MeshLambertMaterial"||n.name||n.map||n.emissiveMap||n.vertexColors?n.uuid:[n.color.getHex(),n.emissive.getHex(),n.emissiveIntensity,n.side,n.transparent,n.opacity,n.depthWrite,n.flatShading].join("|")}function o2(n){var m,v;let t=0,e=0;for(const{mesh:g}of n.parts){const{position:p}=g.geometry.attributes;t+=p.count,e+=((m=g.geometry.index)==null?void 0:m.count)??p.count}const i=!n.plain&&!!n.material.map,s=new Float32Array(t*3),o=new Float32Array(t*3),r=n.plain?new Float32Array(t*3):null,a=i?new Float32Array(t*2):null,c=t>65535?new Uint32Array(e):new Uint16Array(e),l=new O,h=new _e;let f=0,d=0;for(const{mesh:g,matrix:p}of n.parts){const M=g.geometry,w=M.attributes.position,y=M.attributes.normal;h.getNormalMatrix(p);const R=g.material.color,A=wm(g.material)?M.attributes.color:null;for(let x=0;x<w.count;x++)l.fromBufferAttribute(w,x).applyMatrix4(p).toArray(s,(f+x)*3),l.fromBufferAttribute(y,x).applyMatrix3(h).normalize().toArray(o,(f+x)*3),r&&A?r.set([A.getX(x),A.getY(x),A.getZ(x)],(f+x)*3):r&&R.toArray(r,(f+x)*3),a&&a.set([M.attributes.uv.getX(x),M.attributes.uv.getY(x)],(f+x)*2);const D=p.determinant()<0,z=((v=M.index)==null?void 0:v.count)??w.count;for(let x=0;x<z;x++){const S=D?x-x%3+(2-x%3):x;c[d+x]=f+(M.index?M.index.getX(S):S)}f+=w.count,d+=z}const u=new tn;return u.setAttribute("position",new _n(s,3)),u.setAttribute("normal",new _n(o,3)),r&&u.setAttribute("color",new _n(r,3)),a&&u.setAttribute("uv",new _n(a,2)),u.setIndex(new _n(c,1)),u}const Kp=new Map;function Gt(n,{keep:t=[],key:e}={}){const i=new Set(t),s=new Map,o=[],r=(c,l)=>{for(const h of c.children){if(i.has(h))continue;if(!h.visible)throw new Error("bake: a hidden part would be shown for good, keep it instead");h.updateMatrix();const f=l.clone().multiply(h.matrix);r(h,f);const d=h;if(!d.isMesh||h.isInstancedMesh)continue;const u=d.material,m=`${s2(u)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}`;let v=s.get(m);v||s.set(m,v={plain:jf(u),material:jf(u)?i2(u.side):u,parts:[]}),v.parts.push({mesh:d,matrix:f}),o.push(h)}};r(n,new ye);let a=e?Kp.get(e):void 0;a||(a=[...s.values()].map(o2),e&&Kp.set(e,a));for(const c of o){if(r2(c,i))throw new Error("bake: a kept part hangs below a merged one");c.removeFromParent()}return[...s.values()].forEach((c,l)=>{const h=c.parts[0].mesh,f=new ue(a[l],c.material);f.castShadow=h.castShadow,f.receiveShadow=h.receiveShadow,f.renderOrder=h.renderOrder,n.add(f)}),Em(n,i),n}function r2(n,t){let e=!1;return n.traverse(i=>e||=t.has(i)),e}function Em(n,t){for(const e of[...n.children])t.has(e)||(Em(e,t),e.type==="Group"&&!e.children.length&&e.removeFromParent())}const Zf=540,Kf="#4f46e5",a2={주거:"#f6efe4",상업:"#fde3cc",업무:"#dfe5ff",공공:"#d6f3e4"};function Pe(n,t={}){return new Ve({color:n,flatShading:!0,...t})}function Ce(n,t,e=!0){const i=new ue(n,t);return i.castShadow=e,i.receiveShadow=!0,i}function yi(n,t,e,i){return n.position.set(t,e,i),n}function Tm(n,t,e=0,i=0,s=Zf){const o=document.createElement("canvas");o.width=o.height=t;const r=o.getContext("2d"),a=t/(s*2),c=m=>(m-e+s)*a,l=m=>(m-i+s)*a,h=m=>{r.beginPath();for(let v=0;v<=180;v++){const g=v/180*Math.PI*2,p=Ga(g)/oi-m,M=p*Math.cos(g),w=-p*Math.sin(g);v===0?r.moveTo(c(M),l(w)):r.lineTo(c(M),l(w))}r.closePath()};r.fillStyle="#9ed8e6",r.fillRect(0,0,t,t),h(-10),r.fillStyle="#bfe6e6",r.fill(),h(0),r.fillStyle="#f1e3c2",r.fill(),h(9),r.fillStyle="#bfe0a2",r.fill();const f=Ae.find(m=>m.key==="map"),d=r.createRadialGradient(c(f.x),l(f.z),0,c(f.x),l(f.z),110*a);d.addColorStop(0,"#9cc98a"),d.addColorStop(1,"rgba(156, 201, 138, 0)"),r.fillStyle=d,r.fillRect(0,0,t,t),r.fillStyle="#cdeab0";for(const m of n.parks)r.fillRect(c(m.x-m.hx),l(m.z-m.hz),m.hx*2*a,m.hz*2*a);for(const m of n.roads){const v=m.width*a,g=(m.to-m.from)*a,p=m.horizontal?c(m.from):c(m.at)-v/2,M=m.horizontal?l(m.at)-v/2:l(m.from);r.fillStyle="#e7e2d8",m.horizontal?r.fillRect(p,M-2,g,v+4):r.fillRect(p-2,M,v+4,g),r.fillStyle=m.major?"#8d8f99":"#a3a5ad",m.horizontal?r.fillRect(p,M,g,v):r.fillRect(p,M,v,g),m.major&&(r.strokeStyle="#f5f5f4",r.lineWidth=Math.max(1,a*.25),r.setLineDash([a*3,a*3]),r.beginPath(),m.horizontal?(r.moveTo(c(m.from),l(m.at)),r.lineTo(c(m.to),l(m.at))):(r.moveTo(c(m.at),l(m.from)),r.lineTo(c(m.at),l(m.to))),r.stroke(),r.setLineDash([]))}const u="#f1eee8";r.lineCap="round";for(const[m,v]of[[5.2,"#ddd7cc"],[4,u]]){r.strokeStyle=v,r.lineWidth=a*m;for(const g of[...Ae.map(p=>p.door),[se.x,se.z0+2]])r.beginPath(),r.moveTo(c(0),l(0)),r.lineTo(c(g[0]),l(g[1])),r.stroke()}for(const m of Ae)r.fillStyle="#ddd7cc",r.fillRect(c(m.x-m.hx-3.6),l(m.z-m.hz-3.6),(m.hx+3.6)*2*a,(m.hz+3.6)*2*a),r.fillStyle=u,r.fillRect(c(m.x-m.hx-3),l(m.z-m.hz-3),(m.hx+3)*2*a,(m.hz+3)*2*a);r.fillStyle="#ddd7cc",r.beginPath(),r.arc(c(0),l(0),(ns+.6)*a,0,Math.PI*2),r.fill(),r.fillStyle=u,r.beginPath(),r.arc(c(0),l(0),ns*a,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(79, 70, 229, 0.35)",r.lineWidth=a*.35;for(const m of[ns*.62,ns-1.4])r.beginPath(),r.arc(c(0),l(0),m*a,0,Math.PI*2),r.stroke();r.fillStyle="rgba(79, 70, 229, 0.22)";for(let m=0;m<4;m++){const v=m*Math.PI/2,g=ns-1.4;r.beginPath(),r.moveTo(c(Math.cos(v)*g),l(Math.sin(v)*g)),r.lineTo(c(Math.cos(v+.5)*5.5),l(Math.sin(v+.5)*5.5)),r.lineTo(c(Math.cos(v-.5)*5.5),l(Math.sin(v-.5)*5.5)),r.closePath(),r.fill()}return o}function c2(n,t){const i=new gn(Zf*2,Zf*2,360,360);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,Du(s.getX(a),s.getZ(a)));i.computeVertexNormals();const o=new Jn(Tm(n,2048));o.colorSpace=Ke,o.anisotropy=t;const r=new ue(i,new Ve({map:o}));return r.receiveShadow=!0,r.name="ground",r}const Bh=115;function l2(n,t,e){const i=new gn(Bh*2,Bh*2,92,92);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,kt(s.getX(a),s.getZ(a))+.05);i.computeVertexNormals();const o=new Jn(Tm(n,e,0,0,Bh));o.colorSpace=Ke,o.anisotropy=t;const r=new ue(i,new Ve({map:o,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return r.receiveShadow=!0,r.name="campus",r}function h2(n){const t=new at;t.name="buildings";const e=n.buildings.length,i=new un(new Rt(1,1,1).translate(0,.5,0),Pe("#ffffff"),e),s=new un(new Rt(1,1,1).translate(0,.5,0),Pe("#ffffff"),e),o=new ye,r=new ne;n.buildings.forEach((a,c)=>{o.makeScale(a.hx*2,a.height,a.hz*2).setPosition(a.x,a.base,a.z),i.setMatrixAt(c,o),r.set(a2[a.use]??"#f4f4f5"),i.setColorAt(c,r),o.makeScale(a.hx*2+.35,.35,a.hz*2+.35).setPosition(a.x,a.base+a.height,a.z),s.setMatrixAt(c,o),s.setColorAt(c,r.multiplyScalar(.86))});for(const a of[i,s])a.castShadow=!0,a.receiveShadow=!0,t.add(a);return t}function f2(n){const t=new at,e=n.trees,i=e.filter(m=>m.kind===0),s=e.filter(m=>m.kind===1),o=new un(new Ut(.18,.26,1.4,5).translate(0,.7,0),Pe("#9a7458"),e.length),r=new un(new rn(1.25,3,7).translate(0,2.7,0),Pe("#ffffff"),i.length),a=new un(new ko(1.25,0).translate(0,2.3,0),Pe("#ffffff"),s.length),c=new ye,l=new ws,h=new O,f=new O,d=new ne,u=["#6fb36a","#5ea860","#86c27a","#4f9a5c","#9ccc7e"];e.forEach((m,v)=>{l.setFromAxisAngle(new O(0,1,0),(m.x*13+m.z*7)%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),o.setMatrixAt(v,c)}),i.forEach((m,v)=>{l.setFromAxisAngle(new O(0,1,0),m.x*5%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),r.setMatrixAt(v,c),r.setColorAt(v,d.set(u[v%u.length]))}),s.forEach((m,v)=>{l.setFromAxisAngle(new O(0,1,0),m.z*5%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.set(m.scale,m.scale*.9,m.scale)),a.setMatrixAt(v,c),a.setColorAt(v,d.set(u[(v+2)%u.length]))});for(const m of[o,r,a])m.castShadow=!0,m.receiveShadow=!0,t.add(m);return t}function u2(){const n=new at,t=new Ve({color:"#ffffff",flatShading:!0,transparent:!0,opacity:.94}),e=new ko(1,1);for(let i=0;i<16;i++){const s=new at,o=4+i%3;for(let c=0;c<o;c++){const l=new ue(e,t),h=5+(i*7+c*3)%5;l.scale.set(h*1.3,h*.75,h),l.position.set(c*6-o*3,c*5%3*1.5,c*7%5-2),s.add(l)}const r=i/16*Math.PI*2,a=140+i*53%260;s.position.set(Math.cos(r)*a,70+i*17%35,Math.sin(r)*a),n.add(s)}for(const i of[...n.children])Gt(i);return n.update=(i,s)=>{for(const o of n.children)o.position.x+=s*2.2,o.position.x>520&&(o.position.x=-520)},n}function d2(n){var s;const t=document.createElement("canvas");t.width=640,t.height=144;const e=new Jn(t);e.colorSpace=Ke,e.anisotropy=4;const i=()=>{const o=t.getContext("2d");o.clearRect(0,0,t.width,t.height),o.fillStyle="#ffffff",o.beginPath(),o.roundRect(4,4,t.width-8,t.height-8,30),o.fill(),o.lineWidth=6,o.strokeStyle="#e4e4e7",o.stroke(),o.fillStyle=Kf,o.beginPath(),o.arc(78,72,42,0,Math.PI*2),o.fill(),o.fillStyle="#ffffff",o.font="700 50px 'Pretendard Variable', Pretendard, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(String(n.no),78,75),o.fillStyle="#18181b",o.textAlign="left",o.font="800 60px 'Pretendard Variable', Pretendard, sans-serif",o.fillText(n.place.replace(_("언덕 위 "),""),140,76),e.needsUpdate=!0};return i(),(s=document.fonts)==null||s.ready.then(i).catch(()=>{}),e}function Wa(n,t,e,i={}){const s=new ue(new gn(7,1.575),new on({map:d2(t),transparent:!0}));s.position.set(0,i.signY??4,(i.signZ??e)+.08),n.add(s),i.door&&(n.add(yi(Ce(new Rt(2.4,2.8,.3),Pe(i.door),!1),0,1.4,e)),n.add(yi(Ce(new Rt(3.2,.25,1.4),Pe("#d4d4d8"),!1),0,3,e+.6)));const o=new Ve({color:"#c7d2fe",emissive:"#818cf8",emissiveIntensity:.25});for(const r of i.windows??[])for(let a=-t.hx+1.8;a<=t.hx-1.8+.01;a+=2.6)Math.abs(a)<2.2&&r<5||n.add(yi(Ce(new Rt(1.5,1.1,.2),o,!1),a,r,e))}function Fu(n,t,e="#f4f2fb"){return Ce(new Rt(n.hx*2,t,n.hz*2).translate(0,t/2,0),Pe(e))}function p2(n){const t=new at;t.add(Fu(n,9,"#383d52")),Wa(t,n,n.hz,{door:"#a5b4fc",signY:3.9});const e=Ce(new Rt(n.hx*2+.1,1.6,n.hz*2+.1).translate(0,6.2,0),new Ve({color:"#6366f1",emissive:"#4f46e5",emissiveIntensity:.9}),!1);t.add(e);const i=Ce(new Jt(2,12,8,0,Math.PI*2,0,Math.PI/2.4),Pe("#e4e4e7"));i.rotation.x=Math.PI*.75,i.position.set(n.hx-4,10.5,-n.hz+3),t.add(i),t.add(yi(Ce(new Ut(.2,.2,2),Pe("#a1a1aa")),n.hx-4,9.8,-n.hz+3));const s=new at;s.position.set(-n.hx-7,0,6);const o=Pe("#e9d8b4");for(const[a,c,l,h]of[[12,.6,0,-4],[12,.6,0,4],[.6,8,-6,0],[.6,8,6,0]])s.add(yi(Ce(new Rt(a,.9,c),o),l,.45,h));return s.add(yi(Ce(new Rt(11.4,.1,7.4),Pe("#5b4636"),!1),0,.12,0)),["#ef4444","#f59e0b","#3b82f6","#10b981","#a855f7","#64748b"].forEach((a,c)=>{const l=Ce(new Ut(.32,.32,13,10),Pe(a));l.rotation.z=Math.PI/2,l.position.set(0,.45+c%2*.2,-3+c*1.2),s.add(l)}),t.add(s),Gt(t,{keep:[e,i]}),t.update=a=>{e.material.emissiveIntensity=.75+Math.sin(a*2.4)*.2,i.rotation.y=a*.4},t}function m2(n){const t=new at;t.add(Fu(n,6.5,"#f0fdf4")),Wa(t,n,n.hz,{door:"#10b981",windows:[1.6,5.4]}),t.add(yi(Ce(new Rt(n.hx*2+.6,.6,n.hz*2+.6),Pe("#d9d5ee")),0,6.8,0));const e=new at,i=new Ve({color:"#10b981",emissive:"#059669",emissiveIntensity:.35}),s=Ce(new Rt(1.2,3.2,.8),i);s.position.set(-1.1,1.4,0),s.rotation.z=Math.PI/4;const o=Ce(new Rt(1.2,6,.8),i);o.position.set(1.4,2.5,0),o.rotation.z=-Math.PI/6,e.add(s,o),e.position.set(0,7.2,0),t.add(e);const r=Ce(new Rt(2.6,.7,16),Pe("#3f3f46"));r.position.set(n.hx+3.4,.35,0),t.add(r);const a=[],c=new Ut(.9,.9,.9,6);for(let l=0;l<5;l++){const h=Ce(c,Pe("#f97316"));h.position.set(n.hx+3.4,1.2,-7+l*3.5),t.add(h),a.push(h)}return Gt(e),Gt(t,{keep:[e,...a]}),t.update=l=>{e.rotation.y=Math.sin(l*.8)*.4,a.forEach((h,f)=>{const d=((l*2.2+f*3.5)%17.5+17.5)%17.5-8.75;h.position.z=d;const u=d>0;h.rotation.z=u?0:.6,h.material.color.set(u?"#10b981":"#f97316")})},t}function g2(n){const t=new at;t.add(Fu(n,6,"#eef0f7")),Wa(t,n,n.hz,{door:"#4f46e5",windows:[1.6]});const e=new Ha([new Dt(0,0),new Dt(5,0),new Dt(5,2.6)]),i=new Va(e,{depth:n.hz*2,bevelEnabled:!1}).translate(0,0,-n.hz);for(let l=0;l<4;l++)t.add(yi(Ce(i,Pe("#c7cbe0")),-n.hx+l*5,6,0));const s=Ce(new Ut(1.1,1.4,9,10),Pe("#4f46e5"));s.position.set(n.hx-3,10,-n.hz+3),t.add(s),Gt(t);const o=["#818cf8","#a5b4fc","#6366f1","#c7d2fe"],r=14,a=new un(new Rt(1.5,.18,1.5),Pe("#ffffff"),r);a.receiveShadow=!0,a.frustumCulled=!1;for(let l=0;l<r;l++)a.setColorAt(l,new ne(o[l%o.length]));t.add(a);const c=new Sn;return t.update=l=>{for(let h=0;h<r;h++){const f=((l*.35+h/r)%1+1)%1;c.position.set(n.hx-3+Math.sin(h*2.1+f*3)*f*3,15+f*16,-n.hz+3+Math.cos(h*1.3)*f*3),c.rotation.set(f*2+h,f*3,0),c.scale.setScalar(1-f*.6),c.updateMatrix(),a.setMatrixAt(h,c.matrix)}a.instanceMatrix.needsUpdate=!0},t}function x2(n){const t=new at;t.add(yi(Ce(new Rt(n.hx*2+2,.8,n.hz*2+2),Pe("#e7e2d8")),0,.4,0)),t.add(yi(Ce(new Rt(n.hx*2-3,6.5,n.hz*2-3),Pe("#faf7f0")),0,4,-.8)),Wa(t,n,n.hz-2.3,{door:"#7c6a58",signY:4.6,signZ:n.hz});for(let c=0;c<6;c++){if(c===2||c===3)continue;const l=Ce(new Ut(.45,.5,6.2,10),Pe("#ffffff"));l.position.set(-n.hx+2+c*((n.hx*2-4)/5),3.9,n.hz-.6),t.add(l)}const e=Ce(new Ut(.01,n.hx+1.6,3,4,1).rotateY(Math.PI/4).scale(1,1,(n.hz+1.6)/(n.hx+1.6)),Pe("#d9d5ee"));e.position.set(0,8.5,0),t.add(e);const i=new at,s=new Ve({color:"#4f46e5",emissive:"#4338ca",emissiveIntensity:.25}),o=Pe("#a5b4fc"),r=Pe("#d4d4d8"),a=[[0,6,!0],[-2.6,3.6,!0],[2.6,3.6,!0],[-3.6,1.2,!1],[-1.6,1.2,!1],[1.6,1.2,!1],[3.6,1.2,!1]];for(const[c,l,h]of a)i.add(yi(Ce(new Rt(h?1.6:1.1,.7,.7),h?s:o),c,l,0));for(const[c,l]of[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]){const h=new O(a[c][0],a[c][1],0),f=new O(a[l][0],a[l][1],0),d=h.distanceTo(f),u=Ce(new Ut(.08,.08,d,5),r,!1);u.position.copy(h.clone().add(f).multiplyScalar(.5)),u.quaternion.setFromUnitVectors(new O(0,1,0),f.clone().sub(h).normalize()),i.add(u)}return Gt(i),i.position.set(n.hx+5,.8,n.hz-1),t.add(i),Gt(t,{keep:[i]}),t.update=c=>{i.rotation.y=Math.sin(c*.5)*.6},t}function _2(n){const t=new at,e=Ce(new Ut(.7,1.3,16,10),Pe("#f4f2fb"));e.position.y=8,t.add(e);const i=Ce(new Ut(3.2,2.6,1.2,16),Pe("#4f46e5"));i.position.y=16.2,t.add(i);const s=Ce(new Qn(3.1,.12,6,24),Pe("#e4e4e7"));s.rotation.x=Math.PI/2,s.position.y=17.4,t.add(s);const o=Ce(new Jt(1.7,16,12),new Ve({color:"#a5b4fc",wireframe:!1}));o.position.y=19;const r=new K0(new O_(new Jt(1.75,10,8)),new Au({color:"#4338ca"}));o.add(r),t.add(o);const a=Ce(new Ut(.25,.35,2.2,8),Pe("#3f3f46"));a.rotation.z=Math.PI/2.6,a.position.set(-5,1.4,4);const c=new at;Wa(c,n,0,{signY:2.6});for(const l of[-2.6,2.6])c.add(yi(Ce(new Ut(.12,.12,2.2,6),Pe("#a1a1aa")),l,1.1,-.05));return c.position.set(-1.5,0,8.5),c.rotation.y=-Math.PI/4,t.add(c),t.add(a,yi(Ce(new Ut(.08,.08,1.4,5),Pe("#71717a")),-5,.7,4)),Gt(t,{keep:[o]}),t.update=l=>{o.rotation.y=l*.5},t}function y2(){const n={twin:p2,qa:m2,api:g2,sql:x2,map:_2};return Ae.map(t=>{const e=n[t.key](t);return e.position.set(t.x,kt(t.x,t.z)-.15,t.z),t.key!=="map"&&t.z>0&&(e.rotation.y=Math.PI),e.name=`landmark-${t.key}`,e})}function v2(){const n=new at,t=kt(0,0),e=Ce(new Ut(4.2,4.6,.8,24),Pe("#e7e2d8"));e.position.set(0,t+.4,0);const i=Ce(new Ut(3.7,3.7,.2,24),new Ve({color:"#8fd0ea"}),!1);i.position.set(0,t+.75,0);const s=new at,o=Ce(new Jt(1.1,16,12),Pe(Kf));o.position.y=2.6;const r=Ce(new rn(.8,1.8,16).rotateX(Math.PI),Pe(Kf));r.position.y=1.4;const a=Ce(new Jt(.42,12,8),Pe("#ffffff"),!1);a.position.set(0,2.6,.85),s.add(o,r,a),s.position.set(0,t+.6,0),n.add(e,i,s);for(let c=0;c<6;c++){const l=c/6*Math.PI*2,h=Ce(new Rt(2.6,.5,.9),Pe("#b08a6a"));h.position.set(Math.cos(l)*11,kt(Math.cos(l)*11,Math.sin(l)*11)+.45,Math.sin(l)*11),h.rotation.y=-l+Math.PI/2,n.add(h)}return Gt(s),Gt(n,{keep:[s]}),n.update=c=>{s.position.y=t+.8+Math.sin(c*1.6)*.25,s.rotation.y=c*.6},n}function M2(n,t){const e=new Qx;e.background=new ne("#d4eaf7"),e.fog=new Eu("#d4eaf7",280,1e3);const i=new V_("#ffffff","#a9c99a",1.9);e.add(i);const s=new X_("#fff6e8",2.4);s.position.set(60,110,40),s.castShadow=!t.lowPower,s.shadow.mapSize.set(2048,2048);const o=s.shadow.camera;o.left=-70,o.right=70,o.top=70,o.bottom=-70,o.near=10,o.far=320,s.shadow.bias=-6e-4,s.shadow.normalBias=.04,e.add(s,s.target);const r=c2(n,t.anisotropy);e.add(r,l2(n,t.anisotropy,t.lowPower?1024:2048));const a=new ue(new gn(6e3,6e3).rotateX(-Math.PI/2),new Nr({color:"#7cc6e2",shininess:80,specular:"#ffffff",transparent:!0,opacity:.82}));a.position.y=He,e.add(a),e.add(h2(n)),e.add(f2(n));const c=[],l=u2();e.add(l),c.push(l);const h=v2();e.add(h),c.push(h);for(const f of y2())f.name="landmark",e.add(f),c.push(f);return{scene:e,ground:r,sun:s,hemi:i,sea:a,animated:c}}const Jf=8,Qf=5.5,b2=.35,Bi=535;function S2(n,t,e,i){const s=i[0]-e[0],o=i[1]-e[1],r=Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*o)/(s*s+o*o)));return Math.hypot(n-(e[0]+r*s),t-(e[1]+r*o))}function w2(n=20261218){const t=[],e=(y,R,A)=>t.push({x:y,z:R,hx:Jf,hz:Qf,facing:A,tint:t.length%3});for(const y of[-78,-52,-26,26,52,78])e(y,592,1);for(const y of[-78,-52,-26,26,52,78])e(y,618,-1);for(const y of[26,52,78])e(y,667,1);for(const y of[-52,-26,26,52,78])e(y,693,-1);e(-30,560,-1),e(30,560,-1);const i=[],s=(y,R,A)=>i.push({x:(y+R)/2,z:A,hx:(R-y)/2,hz:b2});for(const y of t){const R=y.z+y.facing*(y.hz+2.2);s(y.x-y.hx-1,y.x-2,R),s(y.x+2,y.x+y.hx+1,R),s(y.x-y.hx-1,y.x+y.hx+1,y.z-y.facing*(y.hz+1.5))}const o={x:0,z:Bi,opening:3.2,width:9};s(o.width,50,Bi),s(-50,-o.width,Bi);const r=[{x:(o.opening+o.width)/2,z:Bi,hx:(o.width-o.opening)/2,hz:1.2},{x:-(o.opening+o.width)/2,z:Bi,hx:(o.width-o.opening)/2,hz:1.2}],a={x:-36,z:664,hx:4.5,hz:4.5},c=[{x:4.8,z:552},{x:-4.8,z:578},{x:39,z:608.5},{x:-39,z:601.5},{x:4.8,z:640},{x:-4.8,z:700},{x:39,z:676.5},{x:-4.8,z:735}],l=[{x:65,z:620,hx:2,hz:1.5},{x:-65,z:620,hx:2,hz:1.5},{x:65,z:594,hx:2,hz:1.5}],h=[{x:-13,z:526},{x:13,z:526},{x:Mn.x-3,z:Mn.z+2},{x:Mn.x+3,z:Mn.z-1},{x:Mn.x,z:Mn.z+4}],f={x:13,z:590},d={x:0,z:590,r:14},u=[{a:[0,528],b:[0,748],width:7},{a:[-96,605],b:[96,605],width:7},{a:[-40,680],b:[100,680],width:7},{a:[0,748],b:[Mn.x,Mn.z],width:4}],m=[...t.map(y=>({x:y.x,z:y.z,hx:y.hx+.5,hz:y.hz+.5})),...i,...r,a,...l,...c.map(y=>({x:y.x,z:y.z,hx:.25,hz:.25})),...h.map(y=>({x:y.x,z:y.z,hx:.2,hz:.2})),{x:f.x,z:f.z,hx:1,hz:1}],v=Rl(n+31),g=(y,R,A)=>Ss(y,R)<4||Pl(y,R)>-3||u.some(D=>S2(y,R,D.a,D.b)<D.width/2+A)||Math.hypot(y-d.x,R-d.z)<d.r+A||m.some(D=>Math.abs(y-D.x)<D.hx+A+1&&Math.abs(R-D.z)<D.hz+A+1)||Math.abs(y)<12&&R<Bi+4,p=[],M=[];for(let y=0;y<700&&p.length<150;y++){const R=y%2===0,A=v()*Math.PI*2,D=R?Math.sqrt(v())*52:95+v()*55,z=R?Mn.x+Math.cos(A)*D:Zn.x+Math.cos(A)*D,x=R?Mn.z+Math.sin(A)*D:Zn.z+Math.sin(A)*D;g(z,x,1.5)||p.push({x:z,z:x,y:za(z,x),scale:.8+v()*.6,kind:0})}const w=[[-80,645],[-45,648],[-82,684],[-62,686],[-30,648],[92,600],[-92,612],[96,686],[18,742],[-18,742],[44,640],[-44,632]];for(const[y,R]of w)g(y,R,.8)||M.push({x:y,z:R,y:za(y,R),scale:.9+v()*.3,kind:1});return m.push(...[...p,...M].map(y=>({x:y.x,z:y.z,hx:.35*y.scale,hz:.35*y.scale}))),{houses:t,walls:i,gate:o,pavilion:a,lanterns:c,jars:l,sotdae:h,bigTree:f,yard:d,lanes:u,pines:p,cherries:M,colliders:m}}const mi=[{id:"guide",name:_("안내 로봇 또롱"),x:9,z:22,heading:Math.PI,look:6,lines:[_("어서 와요! 이 섬에는 프로젝트 건물 5곳이 있어요."),_("섬 지도 한 조각이 비었어요. 🧩 단추를 누르면 저랑 같이 채우러 가요!"),_("길바닥에 반짝이는 엽전 30개가 숨어 있어요. 🪙"),_("스쿠터 옆에서 E 를 누르면 탈 수 있어요. 🛴"),_("남쪽 산책로 끝 돌다리를 건너면 한옥 마을이에요.")]},{id:"tile",name:_("타일 공장 반장"),x:-36,z:31,heading:Math.PI/2,look:5,lines:[_("타일 상자가 잔뜩 쌓였어요. 📦"),_("옆의 노란 표시에서 E 를 누르면 배달 미션이 시작돼요."),_("언덕 위 전망대까지 90초! 스쿠터를 타면 금방이에요.")]},{id:"qa",name:_("검수 고양이 냥검"),x:67,z:-31,heading:-Math.PI/2,look:3,lines:[_("큰일이에요, 도형이 꼬였어요! 🧩"),_("주황색으로 빙글빙글 도는 도형 5개를 찾아 주세요."),_("미니맵의 노란 길을 따라가면 가장 가까운 곳이 보여요.")]},{id:"fisher",name:_("낚시 할아버지"),x:11,z:388,heading:Math.PI/2,look:2,lines:[_("허허, 이 돌다리를 건너면 한옥 마을이라네."),_("마을 뒷산에는 솟대가 있지. 새가 마을을 지켜 준다네.")]},{id:"gate",name:_("문지기 달이"),x:-8,z:550,heading:Math.PI,look:0,lines:[_("한옥 마을에 온 걸 환영해요! 🏯"),_("해가 지면 청사초롱을 켜 줄래요? 옆의 표시에서 E 를 눌러요."),_("밤에는 등불 덕분에 길이 환하답니다. 🏮")]},{id:"poet",name:_("정자 선비"),x:-36,z:674,heading:0,look:1,lines:[_("연못에 연꽃이 피었구려. 🪷"),_("정자에 앉아 바람을 맞으면 시가 절로 나온다오.")]},{id:"kid",name:_("마을 꼬마 별이"),x:-9,z:597,heading:Math.PI/2,look:4,lines:[_("느티나무 아래에서 춤춰 볼래? 2번 키를 눌러 봐! 💃"),_("1번 키를 누르면 손을 흔들 수 있어. 👋")]}],Am=3.4;function E2(n,t){let e=null,i=Am;for(const s of mi){const o=Math.hypot(s.x-n,s.z-t);o<i&&(e=s,i=o)}return e}function Jp(n,t,e=!0){const i=n.trees.map(o=>({x:o.x,z:o.z,hx:.3*o.scale,hz:.3*o.scale})),s=e?mi.map(o=>({x:o.x,z:o.z,hx:.55,hz:.55})):[];return[...n.buildings,...Ae,...i,...t.colliders,...s]}function Qp(n,t,e,i){const s=Ss(n,t)>0||t>se.z1,o=Ss(e,i)>0||i>se.z1;if(Math.abs(n-se.x)<se.half&&t>=se.z0&&t<=se.z1)return[[se.x,o?Bi+8:se.z0-8],[e,i]];if(s===o)return[[e,i]];const a=s?[se.x,Bi+8]:[se.x,se.z0-8],c=s?[se.x,se.z0-8]:[se.x,Bi+8];return[a,c,[e,i]]}const wa=205,T2="#3f4650",Ou="#8a5a35",Rm="#f6f0e2",Bu="#cbbfa8";function ce(n,t={}){return new Ve({color:n,...t})}function De(n,t,e=!0){const i=new ue(n,t);return i.castShadow=e,i.receiveShadow=!0,i}const Pi=(n,t)=>za(n,t);function A2(n,t){const e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d"),s=t/(wa*2),o=l=>(l-Zn.x+wa)*s,r=l=>(l-Zn.z+wa)*s,a=l=>{i.beginPath();for(let h=0;h<=120;h++){const f=h/120*Math.PI*2,d=Uu(f)-l,u=Zn.x+d*Math.cos(f),m=Zn.z-d*Math.sin(f);h===0?i.moveTo(o(u),r(m)):i.lineTo(o(u),r(m))}i.closePath()};i.fillStyle="#9ed8e6",i.fillRect(0,0,t,t),a(-10),i.fillStyle="#bfe6e6",i.fill(),a(0),i.fillStyle="#f1e3c2",i.fill(),a(9),i.fillStyle="#b9dc9c",i.fill();const c=i.createRadialGradient(o(Mn.x),r(Mn.z),0,o(Mn.x),r(Mn.z),70*s);c.addColorStop(0,"#86b978"),c.addColorStop(1,"rgba(134, 185, 120, 0)"),i.fillStyle=c,i.fillRect(0,0,t,t),i.lineCap="round";for(const[l,h]of[[1.4,"#cdb68e"],[0,"#e2cfa8"]]){i.strokeStyle=h;for(const f of n.lanes)i.lineWidth=(f.width+l)*s,i.beginPath(),i.moveTo(o(f.a[0]),r(f.a[1])),i.lineTo(o(f.b[0]),r(f.b[1])),i.stroke()}i.fillStyle="#e8d9b8";for(const l of n.houses)i.fillRect(o(l.x-l.hx-1),r(l.z-l.hz-1.5),(l.hx+1)*2*s,(l.hz+3.7)*s*2-4.4*s);i.fillStyle="#dcc79f",i.beginPath(),i.arc(o(n.yard.x),r(n.yard.z),n.yard.r*s,0,Math.PI*2),i.fill(),i.fillStyle="#a89c86",i.beginPath(),i.ellipse(o(Oe.x),r(Oe.z),(Oe.rx+1.2)*s,(Oe.rz+1.2)*s,0,0,Math.PI*2),i.fill(),i.fillStyle="#6fb7c4",i.beginPath(),i.ellipse(o(Oe.x),r(Oe.z),Oe.rx*s,Oe.rz*s,0,0,Math.PI*2),i.fill(),i.fillStyle="#d6cdbb";for(let l=520;l<534;l+=3)i.fillRect(o(-2.5),r(l),5*s,1.6*s);return e}function R2(n,t,e){const i=e?150:220,s=new gn(wa*2,wa*2,i,i);s.rotateX(-Math.PI/2),s.translate(Zn.x,0,Zn.z);const o=s.attributes.position;for(let c=0;c<o.count;c++){const l=Pi(o.getX(c),o.getZ(c));o.setY(c,l<He?l-.3:l)}s.computeVertexNormals();const r=new Jn(A2(n,e?1024:2048));r.colorSpace=Ke,r.anisotropy=t;const a=new ue(s,new Ve({map:r}));return a.receiveShadow=!0,a.name="village-ground",a}function Ll(n,t,e){const o=new gn(2,2,24,12),r=o.attributes.position;for(let a=0;a<r.count;a++){const c=r.getX(a),l=r.getY(a),h=1-Math.abs(l),f=1-.06*(1-c*c);let d=e*Math.pow(h,1.6)*f;const u=Math.max(0,Math.abs(c)-.72)/.28;d*=1-u*u*.55*h;const m=Math.pow(Math.abs(c),6)*.55+Math.pow(Math.abs(l),6)*.12*Math.pow(Math.abs(c),2);d+=m*e*.32,r.setXYZ(a,c*n,d,-l*t)}return o.computeVertexNormals(),o}function Hu(){const n=document.createElement("canvas");n.width=128,n.height=128;const t=n.getContext("2d");t.fillStyle="#555c66",t.fillRect(0,0,128,128);for(let i=0;i<128;i+=16){const s=t.createLinearGradient(i,0,i+16,0);s.addColorStop(0,"#3a4048"),s.addColorStop(.5,"#6b737e"),s.addColorStop(1,"#3a4048"),t.fillStyle=s,t.fillRect(i+1,0,14,128)}const e=new Jn(n);return e.colorSpace=Ke,e.wrapS=e.wrapT=Ca,e.repeat.set(6,3),e}function C2(){const n=document.createElement("canvas");n.width=256,n.height=96;const t=n.getContext("2d");t.fillStyle=Rm,t.fillRect(0,0,256,96),t.fillStyle=Ou,t.fillRect(0,0,256,7),t.fillRect(0,89,256,7);for(const i of[0,62,125,188,250])t.fillRect(i,0,7,96);for(const i of[72,135,198]){t.fillStyle="#fbf4dc",t.fillRect(i,14,44,70),t.strokeStyle="#9a6a42",t.lineWidth=2,t.strokeRect(i,14,44,70),t.lineWidth=1.2;for(let s=i+7;s<i+44;s+=7.3)t.beginPath(),t.moveTo(s,14),t.lineTo(s,84),t.stroke();for(let s=22;s<84;s+=9)t.beginPath(),t.moveTo(i,s),t.lineTo(i+44,s),t.stroke()}const e=new Jn(n);return e.colorSpace=Ke,e}function P2(){const n=document.createElement("canvas");n.width=256,n.height=96;const t=n.getContext("2d");t.fillStyle="#000000",t.fillRect(0,0,256,96),t.fillStyle="#ffffff";for(const i of[72,135,198])t.fillRect(i+2,16,40,66);const e=new Jn(n);return e.colorSpace=Ke,e}function L2(n){const t=new at;t.name="houses";const e=n.houses.length,i=Jf*2-3,s=Qf*2-3,o=ce("#ffffff",{map:C2(),emissiveMap:P2(),emissive:"#ffb347",emissiveIntensity:0}),r=new un(new Rt(i+1.4,.9,s+1.4).translate(0,.45,0),ce(Bu),e),a=new un(new Rt(i,2.6,s).translate(0,.9+1.3,0),o,e),c=ce("#ffffff",{map:Hu(),side:Qe}),l=new un(Ll(Jf+.6,Qf+.8,3.1).translate(0,3.35,0),c,e),h=new un(new Rt(i-1,.45,.6).translate(0,3.35+3,0),ce("#2f343b"),e),f=new un(new Ut(.2,.22,2.6,8).translate(0,.9+1.3,0),ce(Ou),e*4),d=new ye,u=new ye,m=new ne,v=["#ffffff","#f4efe6","#ece6da"];n.houses.forEach((g,p)=>{const M=Pi(g.x,g.z)-.1;d.makeRotationY(g.facing===1?0:Math.PI).setPosition(g.x,M,g.z),r.setMatrixAt(p,d),a.setMatrixAt(p,d),a.setColorAt(p,m.set(v[g.tint])),l.setMatrixAt(p,d),l.setColorAt(p,m.set(g.tint===1?"#e2e6ea":"#ffffff")),h.setMatrixAt(p,d),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([w,y],R)=>{u.makeTranslation(w*(i/2+.5),0,y*(s/2+.5)),f.setMatrixAt(p*4+R,d.clone().multiply(u))})});for(const g of[r,a,l,h,f])g.castShadow=!0,g.receiveShadow=!0,t.add(g);return{group:t,windows:o}}function I2(n){const t=new at,e=n.walls.length,i=new un(new Rt(1,1.25,1).translate(0,.62,0),ce("#d9cfbc"),e),s=new un(new Rt(1,.3,1).translate(0,1.38,0),ce(T2),e),o=new ye;n.walls.forEach((r,a)=>{const c=Math.min(Pi(r.x-r.hx,r.z),Pi(r.x+r.hx,r.z),Pi(r.x,r.z))-.15;o.makeScale(r.hx*2,1,Math.max(.5,r.hz*2)).setPosition(r.x,c,r.z),i.setMatrixAt(a,o),o.makeScale(r.hx*2+.3,1,Math.max(.5,r.hz*2)+.5).setPosition(r.x,c,r.z),s.setMatrixAt(a,o)});for(const r of[i,s])r.castShadow=!0,r.receiveShadow=!0,t.add(r);return t}function D2(n){const t=new at,e=Pi(n.gate.x,n.gate.z),i=ce(Ou);for(const c of[-1,1]){const l=De(new Rt(.6,4.4,.6),i);l.position.set(c*(n.gate.opening+.3),2.2,0);const h=De(new Rt(n.gate.width-n.gate.opening-.6,2.8,2),ce(Rm));h.position.set(c*((n.gate.width+n.gate.opening)/2+.3),1.4,0);const f=De(new Rt(n.gate.opening-.3,3.2,.15),ce("#9b6b43"));f.position.set(c*(n.gate.opening+.25),1.6,1.2),f.rotation.y=c*1.4,f.position.x=c*(n.gate.opening+.05)-c*.1,t.add(l,h,f)}const s=De(new Rt(n.gate.opening*2+1.6,.5,.7),i);s.position.y=4.2;const o=De(Ll(n.gate.width+1.2,2.4,1.9),ce("#ffffff",{map:Hu(),side:Qe}));o.position.y=4.45;const r=De(new Rt(2.4,.8,.12),ce("#1f2a44"));r.position.set(0,3.55,.42);const a=new ue(new gn(2.2,.7),new on({map:U2("한옥 마을","#fcd34d","#1f2a44"),transparent:!0}));return a.position.set(0,3.55,.49),t.add(s,o,r,a),Gt(t),t.name="gate",t.position.set(n.gate.x,e-.05,n.gate.z),t}function U2(n,t,e){const i=document.createElement("canvas");i.width=256,i.height=80;const s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,80),s.fillStyle=t,s.font='700 44px Pretendard, "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,42);const o=new Jn(i);return o.colorSpace=Ke,o}function N2(n){const t=new at,e=n.pavilion,i=Pi(e.x,e.z),s=De(new Rt(e.hx*2,.4,e.hz*2),ce("#a87b52"));s.position.y=1;const o=De(new Rt(e.hx*2+.6,.8,e.hz*2+.6),ce(Bu));o.position.y=.4,t.add(s,o);for(const l of[-1,1]){for(const f of[-1,1]){const d=De(new Ut(.25,.28,3.4,10),ce("#b4432f"));d.position.set(l*(e.hx-.5),2.9,f*(e.hz-.5)),t.add(d)}const h=De(new Rt(.15,.6,e.hz*2-1),ce("#b4432f"));h.position.set(l*(e.hx-.5),1.5,0),t.add(h)}const r=De(new Rt(e.hx*2,.4,e.hz*2),ce("#2f6b5e"));r.position.y=4.6;const a=De(Ll(e.hx+1.8,e.hz+1.8,2.8),ce("#ffffff",{map:Hu(),side:Qe}));a.position.y=4.8;const c=De(new Jt(.4,10,8),ce("#2f343b"));return c.position.y=7.6,t.add(r,a,c),Gt(t),t.name="pavilion",t.position.set(e.x,i-.05,e.z),t}function z2(){const n=new at,t=new ue(new Vi(1,40).rotateX(-Math.PI/2),new Nr({color:"#5fb2c2",shininess:90,specular:"#ffffff",transparent:!0,opacity:.88}));t.scale.set(Oe.rx+.2,1,Oe.rz+.2),t.position.set(Oe.x,Pi(Oe.x+Oe.rx+2,Oe.z)-.35,Oe.z),t.receiveShadow=!0,n.add(t);const e=new Vi(.8,10).rotateX(-Math.PI/2),i=ce("#3f9b4f",{side:Qe}),s=ce("#f9a8d4"),o=[];for(let a=0;a<16;a++){const c=a*2.4,l=.35+a*37%10/16,h=Oe.x+Math.cos(c)*Oe.rx*l*.85,f=Oe.z+Math.sin(c)*Oe.rz*l*.85;if(Pl(h,f)<1.2)continue;const d=new ue(e,i);if(d.position.set(h,t.position.y+.03,f),d.scale.setScalar(.7+a%3*.25),n.add(d),a%3===0){const u=new ue(new ko(.32,0),s);u.position.set(h,t.position.y+.3,f),o.push(u),n.add(u)}}const r=new ue(new Qn(3.2,.5,6,18,Math.PI),ce("#d6cdbb"));return r.scale.set(1,.55,2.6),r.position.set(Oe.x,t.position.y-.1,Oe.z),r.castShadow=!0,n.add(r),Gt(n,{keep:o}),n.update=a=>o.forEach((c,l)=>c.position.y=t.position.y+.3+Math.sin(a*1.5+l)*.04),n}function k2(n){const t=new at,e=new Jt(.55,12,10),i=new Ut(.32,.4,.14,12),s=ce("#6b3f22"),o=ce("#4a2a16");for(const r of n.jars){const a=Pi(r.x,r.z),c=De(new Rt(r.hx*2,.35,r.hz*2),ce(Bu));c.position.set(r.x,a+.1,r.z),t.add(c);for(let l=0;l<5;l++){const h=[1,.8,1.15,.7,.9][l],f=r.x-r.hx+.6+l%3*((r.hx*2-1.2)/2),d=r.z+(l<3?-.5:.55),u=De(e,s);u.scale.set(h,h*1.1,h),u.position.set(f,a+.3+.55*h,d);const m=De(i,o);m.scale.setScalar(h),m.position.set(f,a+.3+1.15*h,d),t.add(u,m)}}return Gt(t)}function F2(n){const t=new at,e=[];for(const i of n.sotdae){const s=Pi(i.x,i.z),o=6+(i.x*7+i.z)%3,r=De(new Ut(.1,.14,o,6),ce("#9a7b5c"));r.position.set(i.x,s+o/2,i.z);const a=new at,c=De(new Ao(.18,.5,4,8).rotateX(Math.PI/2),ce("#c9a77c")),l=De(new Jt(.17,8,6),ce("#c9a77c"));l.position.set(0,.12,.42);const h=De(new rn(.06,.2,5).rotateX(Math.PI/2),ce("#e9b949"));h.position.set(0,.1,.6),a.add(c,l,h),a.position.set(i.x,s+o+.15,i.z),a.rotation.y=i.x*3%6.28,e.push(Gt(a)),t.add(r,a)}return Gt(t,{keep:e}),t.update=i=>e.forEach((s,o)=>s.rotation.z=Math.sin(i*.8+o)*.05),t}function O2(n){const t=new at,e=Pi(n.bigTree.x,n.bigTree.z),i=De(new Ut(.7,1.1,5,8),ce("#7a5a3f"));i.position.y=2.5,t.add(i);const s=ce("#5f9f55",{flatShading:!0});s.name="big-tree-leaf";for(const[r,a,c,l]of[[0,7,0,4.2],[2.6,6,1.2,2.8],[-2.4,6.3,-1,3],[.6,8.6,-1.4,2.6],[-1,6,2.4,2.4]]){const h=De(new ko(l,1),s);h.position.set(r,a,c),t.add(h)}const o=De(new Qn(1.15,.08,5,18).rotateX(Math.PI/2),ce("#f5e7c6"));return o.position.y=2.2,t.add(o),Gt(t),t.position.set(n.bigTree.x,e-.1,n.bigTree.z),t}function B2(n){const t=new at,e=new ye,i=new ws,s=new O,o=new O,r=new O(0,1,0),a=new un(new Ut(.18,.3,3.4,6).translate(0,1.7,0),ce("#a4573a"),n.pines.length),c=[new un(new rn(1.9,1.3,7).translate(.4,3.1,0),ce("#3d7a4a",{flatShading:!0}),n.pines.length),new un(new rn(1.5,1.2,7).translate(-.3,4,.2),ce("#468a52",{flatShading:!0}),n.pines.length),new un(new rn(1,1.1,7).translate(.1,4.8,0),ce("#52985c",{flatShading:!0}),n.pines.length)];n.pines.forEach((u,m)=>{i.setFromAxisAngle(r,(u.x*11+u.z*5)%6.28),e.compose(o.set(u.x,u.y-.1,u.z),i,s.setScalar(u.scale)),a.setMatrixAt(m,e);for(const v of c)v.setMatrixAt(m,e)});const l=n.cherries,h=new un(new Ut(.16,.24,2,6).translate(0,1,0),ce("#6e4b3a"),l.length),f=new un(new ko(1.6,1).translate(0,2.9,0),ce("#ffffff",{flatShading:!0}),l.length*2),d=new ne;l.forEach((u,m)=>{i.setFromAxisAngle(r,u.z*3%6.28),e.compose(o.set(u.x,u.y-.1,u.z),i,s.setScalar(u.scale)),h.setMatrixAt(m,e),f.setMatrixAt(m*2,e),f.setColorAt(m*2,d.set("#f9c5d8")),e.compose(o.set(u.x+.9*u.scale,u.y+.5,u.z+.4),i,s.setScalar(u.scale*.65)),f.setMatrixAt(m*2+1,e),f.setColorAt(m*2+1,d.set("#fbd7e4"))});for(const u of[a,...c,h,f])u.castShadow=!0,u.receiveShadow=!0,t.add(u);return t}function H2(n){const t=new at,e=[],i=[],s=eo(),o=new Ut(.1,.13,3.2,6),r=new Rt(.9,.1,.1),a=new Ut(.36,.36,.42,10),c=new Ut(.36,.3,.4,10),l=[],h=new at;for(const f of n.lanterns){const d=new at,u=Pi(f.x,f.z),m=De(o,ce("#6b4a32"));m.position.y=1.6;const v=De(r,ce("#6b4a32"));v.position.set(.4,3.1,0);const g=new at,p=ce("#d33a2c",{emissive:"#ff5a3c",emissiveIntensity:0}),M=ce("#2f5bb7",{emissive:"#5b8cff",emissiveIntensity:0});e.push(p,M);const w=De(a,p,!1);w.position.y=.2;const y=De(c,M,!1);y.position.y=-.2;const R=De(new rn(.08,.35,5),ce("#f59e0b"),!1);R.position.y=-.58,R.rotation.x=Math.PI,g.add(w,y,R),g.position.set(.8,2.6,0);const A=new bs(new rs({map:s,color:"#ffb36b",transparent:!0,opacity:0,depthWrite:!1,blending:jn}));A.scale.setScalar(4.5),A.position.set(.8,2.6,0),A.visible=!1,i.push(A),d.add(g,A),d.position.set(f.x,u-.05,f.z),d.rotation.y=f.x>0?0:Math.PI,l.push(g);const D=new at;D.add(m,v),D.position.copy(d.position),D.rotation.copy(d.rotation),h.add(D),t.add(d)}return t.add(Gt(h)),t.update=f=>l.forEach((d,u)=>d.rotation.z=Math.sin(f*1.2+u)*.06),{group:t,mats:e,glows:i}}function eo(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Jn(n)}function V2(){const n=new at,t=se.z1-se.z0,e=40,i=new gn(se.half*2,t,2,e);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let h=0;h<s.count;h++){const f=s.getZ(h)+se.z0+t/2;s.setXYZ(h,s.getX(h)+se.x,ma(f)+.02,f)}i.computeVertexNormals();const o=(()=>{const h=document.createElement("canvas");h.width=64,h.height=64;const f=h.getContext("2d");f.fillStyle="#d8cfbf",f.fillRect(0,0,64,64),f.strokeStyle="#b9ae99",f.lineWidth=2;for(let u=0;u<=64;u+=16)f.beginPath(),f.moveTo(0,u),f.lineTo(64,u),f.stroke();f.beginPath(),f.moveTo(32,0),f.lineTo(32,64),f.stroke();const d=new Jn(f.canvas);return d.colorSpace=Ke,d.wrapS=d.wrapT=Ca,d.repeat.set(3,40),d})(),r=new ue(i,ce("#ffffff",{map:o}));r.receiveShadow=!0,r.name="bridge-deck",n.add(r);const a=i.clone();a.translate(0,-.9,0),n.add(new ue(a,ce("#a99f8d",{side:Qe})));const c=ce("#cfc5b2"),l=ce("#8c8170");for(const h of[-1,1])for(let f=0;f<e;f++){const d=se.z0+f/e*t,u=se.z0+(f+1)/e*t,m=ma(d),v=ma(u),g=De(new Rt(.5,.9,u-d+.05),c);if(g.position.set(se.x+h*(se.half-.25),(m+v)/2+.45,(d+u)/2),g.rotation.x=-Math.atan2(v-m,u-d),n.add(g),f%4===0){const p=De(new Rt(.75,1.5,.75),l);p.position.set(se.x+h*(se.half-.25),m+.75,d),n.add(p)}}for(let h=1;h<8;h++){const f=se.z0+h/8*t,d=ma(f)-.9,u=d+4,m=De(new Rt(se.half*1.6,u,2.2),ce("#b7ad9a"));m.position.set(se.x,d-u/2,f),n.add(m)}return Gt(n,{keep:[r]})}function G2(){const n=new at,t=[],e=[[-28,455,.4,"#c2410c"],[-36,480,-.3,"#0e7490"],[30,470,2.6,"#a16207"],[44,448,2.9,"#be123c"],[-52,500,.9,"#4d7c0f"]];for(const[i,s,o,r]of e){const a=new at,c=De(new Ut(1.2,.8,5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),ce(r));c.rotation.z=Math.PI,c.scale.set(1,.7,1);const l=De(new Rt(2,.15,.6),ce("#e7d3b0"));l.position.y=.05;const h=De(new Ut(.06,.06,3,5),ce("#6b4a32"));h.position.y=1.5;const f=De(new gn(1.4,2),ce("#fdf6e3",{side:Qe}));f.position.set(0,1.8,.7),f.rotation.y=Math.PI/2,a.add(c,l,h,f),Gt(a),a.position.set(i,He+.1,s),a.rotation.y=o,t.push(a),n.add(a)}return n.update=i=>t.forEach((s,o)=>{s.position.y=He+.1+Math.sin(i*1.3+o*1.7)*.12,s.rotation.z=Math.sin(i*1.1+o)*.05}),n}function W2(n,t){const e=new at;e.name="village";const i=R2(n,t.anisotropy,t.lowPower),s=L2(n),o=H2(n),r=z2(),a=F2(n),c=G2();e.add(i,s.group,I2(n),D2(n),N2(n),r,k2(n),a,O2(n),B2(n),o.group,V2(),c);const l=n.lanterns.map(()=>!1);let h=0;const f=d=>{const u=l[d]?.4+h*1.6:0;o.mats[d*2].emissiveIntensity=u,o.mats[d*2+1].emissiveIntensity=u*.8,o.glows[d].material.opacity=l[d]?h*.85:0,o.glows[d].visible=o.glows[d].material.opacity>.01};return{group:e,ground:i,animated:[r,a,c,o.group],setNight(d){h=d,s.windows.emissiveIntensity=d*1.2,l.forEach((u,m)=>f(m))},setLantern(d,u){l[d]=u,f(d)}}}const Cm={hanbok:{top:"#fde68a",bottom:"#f472b6",accent:"#ef4444",skin:"#ffe4cf",hair:"#2b2118"},robot:{top:"#fafafa",bottom:"#d4d4d8",accent:"#4f46e5",skin:"#fafafa",hair:"#1e1b4b"},cat:{top:"#60a5fa",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#fdba74",hair:"#fdba74"}},qn=[{kind:"hanbok",palette:{top:"#bbf7d0",bottom:"#1d4ed8",accent:"#7c3aed",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"hanbok",palette:{top:"#fbcfe8",bottom:"#7c3aed",accent:"#f59e0b",skin:"#f9d7bf",hair:"#3f2d20"}},{kind:"hanbok",palette:{top:"#ffffff",bottom:"#94a3b8",accent:"#0ea5e9",skin:"#f6d2b8",hair:"#d4d4d8"}},{kind:"cat",palette:{top:"#fca5a5",bottom:"#7f1d1d",accent:"#fef3c7",skin:"#e5e7eb",hair:"#e5e7eb"}},{kind:"cat",palette:{top:"#a7f3d0",bottom:"#065f46",accent:"#fde68a",skin:"#57534e",hair:"#57534e"}},{kind:"hanbok",palette:{top:"#fed7aa",bottom:"#15803d",accent:"#dc2626",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"robot",palette:{top:"#e0f2fe",bottom:"#bae6fd",accent:"#0d9488",skin:"#e0f2fe",hair:"#134e4a"}}],Sr={x:0,z:0,far:1/0};function Pm(n){const t=n.matrixWorld.elements;return Math.hypot(t[12]-Sr.x,t[14]-Sr.z)>Sr.far}const t0=new Map;function Lm(n,t={}){const e=n+JSON.stringify(t);let i=t0.get(e);return i||(i=new Ve({color:n,...t}),t0.set(e,i)),i}function Ie(n,t,e=0,i=0,s=0,o){const r=new ue(n,Lm(t,o));return r.position.set(e,i,s),r.castShadow=!0,r}const X2=1.72,An=.62;function e0(n,t="#1f1a17",e="#fda4af"){for(const s of[-1,1]){const o=Ie(new Jt(.09,10,8),t,s*.21,.04,An-.06);o.scale.set(1,1.25,.6);const r=Ie(new Jt(.03,6,5),"#ffffff",s*.21+.03,.08,An-.01),a=Ie(new Jt(.09,10,6),e,s*.36,-.12,An-.14);a.scale.set(1.3,.7,.4),n.add(o,r,a)}const i=Ie(new Qn(.06,.018,5,10,Math.PI),"#7c2d12",0,-.14,An-.03);i.rotation.z=Math.PI,n.add(i)}function Ln(n,t=Cm[n]){const e=new at;e.kind=n;const i=new at,s=new at;s.position.y=X2;const o=Ie(new Ao(.36,.28,6,14),t.top,0,.98,0);i.add(o);const r=[-.17,.17].map(d=>{const u=new at;u.add(Ie(new Ao(.12,.2,4,8),t.bottom,0,-.2,0));const m=Ie(new Jt(.15,10,8),n==="robot"?t.accent:"#3f3f46",0,-.4,.05);return m.scale.set(1,.6,1.35),u.add(m),u.position.set(d,.62,0),u}),a=[-1,1].map(d=>{const u=new at;return u.add(Ie(new Ao(.1,.26,4,8),t.top,0,-.2,0)),u.add(Ie(new Jt(.11,8,6),t.skin,0,-.42,0)),u.position.set(d*.44,1.18,0),u});if(n==="hanbok"){const d=Ie(new Ut(.3,.55,.62,16),t.bottom,0,.62,0);i.add(d);const u=Ie(new Rt(.08,.34,.05),t.accent,.1,.98,.37);u.rotation.z=.25,i.add(u);const m=["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7"];a.forEach(y=>{m.forEach((R,A)=>y.add(Ie(new Ut(.112,.112,.055,10),R,0,-.08-A*.055,0)))});const v=Ie(new Jt(An,22,18),t.skin),g=Ie(new Jt(An+.03,22,14,0,Math.PI*2,0,Math.PI*.55),t.hair);g.rotation.x=-.25;const p=Ie(new Jt(An+.035,18,8,-Math.PI*.42,Math.PI*.84,Math.PI*.18,Math.PI*.18),t.hair),M=Ie(new Ao(.1,.4,4,8),t.hair,0,-.35,-.55);M.rotation.x=.4;const w=Ie(new Rt(.22,.1,.04),t.accent,0,-.62,-.66);s.add(v,g,p,M,w),e0(s)}else if(n==="robot"){const d=Ie(new Ut(.38,.38,.12,16),t.accent,0,.88,0),u=Ie(new Rt(.5,.45,.24),t.accent,0,1.05,-.42);i.add(d,u);const m=Ie(new Jt(An,22,18),t.skin),v=Ie(new Jt(An-.04,22,12,-Math.PI/2.4,Math.PI/1.2,Math.PI/3.4,Math.PI/3),t.hair);v.position.z=.08;const g=Lm("#a5b4fc",{emissive:"#818cf8",emissiveIntensity:.9});for(const w of[-1,1]){const y=new ue(new Jt(.09,10,8),g);y.position.set(w*.2,.04,An-.02),y.scale.set(1,1.3,.5),s.add(y)}const p=Ie(new Ut(.03,.03,.4,6),"#71717a",0,An+.15,0),M=Ie(new Jt(.1,10,8),t.accent,0,An+.38,0,{emissive:t.accent,emissiveIntensity:.6});M.name="bulb";for(const w of[-1,1])s.add(Ie(new Ut(.12,.12,.1,12).rotateZ(Math.PI/2),t.accent,w*(An+.02),0,0));s.add(m,v,p,M)}else{const d=Ie(new Ut(.38,.4,.42,14),t.bottom,0,1,0),u=Ie(new Rt(.46,.36,.3),"#b45309",0,1.02,-.44),m=Ie(new Rt(.06,.8,.06),"#78350f",.1,1.05,.36);m.rotation.z=.6;const v=Ie(new Qn(.28,.07,6,12,Math.PI*1.2),t.skin,0,.75,-.42);v.rotation.y=Math.PI/2,v.name="tail",i.add(d,u,m,v);const g=Ie(new Jt(An,22,18),t.skin);g.scale.set(1.06,.95,1);const p=Ie(new Jt(.2,12,10),"#ffffff",0,-.16,An-.12);p.scale.set(1.3,.8,.8);const M=Ie(new Jt(.05,8,6),"#f472b6",0,-.09,An+.02);for(const R of[-1,1]){const A=Ie(new rn(.18,.32,4),t.skin,R*.36,An-.02,0);A.rotation.z=-R*.35;const D=Ie(new rn(.1,.2,4),"#fda4af",R*.36,An-.04,.07);D.rotation.z=-R*.35,s.add(A,D)}const w=Ie(new Jt(An+.03,20,10,0,Math.PI*2,0,Math.PI*.32),t.top),y=Ie(new Ut(.34,.34,.04,16,1,!1,-Math.PI/2,Math.PI),t.top,0,.44,.32);s.add(g,p,M,w,y),e0(s,"#1f1a17","#fecdd3")}const c=s.getObjectByName("bulb"),l=i.getObjectByName("tail"),h=`${n}|${Object.values(t).join()}`;Gt(i,{keep:l?[l]:[],key:`${h}|body`}),Gt(s,{keep:c?[c]:[],key:`${h}|head`}),r.forEach(d=>Gt(d,{key:`${h}|leg`})),a.forEach(d=>Gt(d,{key:`${h}|arm`})),i.add(s),e.head=s;const f=new at;return f.add(i,...r,...a),e.add(f),e.animate=(d,u)=>{if(f.visible=!Pm(e),!f.visible)return;const m=Math.min(1,u.speed/9),v=7+u.speed*.5;let g=u.grounded?Math.sin(d*v)*.75*m:.4,p=-g*.8,M=g*.8,w=0,y=0,R=u.grounded?Math.abs(Math.sin(d*v))*.1*m:0,A=0;u.riding?(g=0,r[0].rotation.x=r[1].rotation.x=-.25,p=M=-1.1,R=Math.sin(d*18)*.015*Math.min(1,u.speed/10)):(r[0].rotation.x=g,r[1].rotation.x=-g),u.emote===1&&u.speed<.5?(M=Math.PI*.95,y=.75+Math.sin(d*10)*.3):u.emote===2&&u.speed<.5?(A=d*5,p=Math.PI*.85+Math.sin(d*8)*.3,M=Math.PI*.85-Math.sin(d*8)*.3,R=Math.abs(Math.sin(d*8))*.25):u.speed<.3&&u.grounded&&!u.riding&&(s.rotation.y=Math.sin(d*.7)*.35,R=Math.sin(d*2.2)*.025),(u.speed>=.3||u.emote)&&(s.rotation.y*=.85),a[0].rotation.x=p,a[1].rotation.x=M,a[0].rotation.z=w,a[1].rotation.z=y,i.position.y=R,f.rotation.y=A,s.rotation.z=u.grounded?Math.sin(d*v*.5)*.05*m:0;const D=u.landed<.18?Math.sin(u.landed/.18*Math.PI)*.22:0,z=u.grounded?0:.08;e.scale.set(1+D*.6,1-D+z,1+D*.6),c&&c.scale.setScalar(1+Math.sin(d*5)*.15),l&&(l.rotation.z=Math.sin(d*3)*.3)},e}const ji={max:30,accel:20,brake:42,drag:1.4,turn:2.3,radius:1.05,maxSlope:.9,reach:3.2};function $2(n,t,e,i=0){return{id:n,x:t,z:e,y:kt(t,e),heading:i,speed:0,bumped:!1}}function q2(n,t,e,i){const s={...n,bumped:!1},o=Math.max(-1,Math.min(1,t.throttle));o>0?s.speed=s.speed<0?Hh(s.speed,0,ji.brake*e):Math.min(ji.max,s.speed+ji.accel*o*e):o<0?s.speed=s.speed>0?Hh(s.speed,0,ji.brake*e):Math.max(-7,s.speed+ji.accel*.6*o*e):s.speed=Hh(s.speed,0,(ji.drag+Math.abs(s.speed)*.05)*e*4);const r=Math.min(1,Math.abs(s.speed)/6)*Math.sign(s.speed);s.heading-=Math.max(-1,Math.min(1,t.steer))*ji.turn*r*e;const a=Math.sin(s.heading)*s.speed*e,c=Math.cos(s.heading)*s.speed*e,l=(h,f)=>{if(Ro(h,f,i,ji.radius))return!1;const d=Math.hypot(h-s.x,f-s.z),u=kt(h,f)-kt(s.x,s.z);return!(d>0&&u/d>ji.maxSlope)};return(a!==0||c!==0)&&(l(s.x+a,s.z+c)?(s.x+=a,s.z+=c):Math.abs(a)>Math.abs(c)*.35&&l(s.x+a,s.z)?(s.x+=a,s.speed*=.9):Math.abs(c)>Math.abs(a)*.35&&l(s.x,s.z+c)?(s.z+=c,s.speed*=.9):(s.speed*=-.25,s.bumped=!0)),s.y=kt(s.x,s.z),s}function Hh(n,t,e){return n>t?Math.max(t,n-e):Math.min(t,n+e)}function Y2(n,t,e,i=ji.reach){let s=null,o=i;for(const r of n){const a=Math.hypot(r.x-t,r.z-e);a<o&&(s=r,o=a)}return s}function j2(n,t){const e=Math.cos(n.heading),i=-Math.sin(n.heading);return[[n.x+e*1.8,n.z+i*1.8],[n.x-e*1.8,n.z-i*1.8],[n.x-Math.sin(n.heading)*2.2,n.z-Math.cos(n.heading)*2.2]].find(([o,r])=>!Ro(o,r,t))??[n.x,n.z]}const Z2=[[-7,30,0],[-64,44,Math.PI/2],[44,-26,-Math.PI/2],[-10,560,Math.PI]],Ea=30,K2=1.7;function J2(n,t,e=20261218){const i=Rl(e+101),s=[];for(let c=0;c<6;c++){const l=c/6*Math.PI*2+.3;s.push([Math.cos(l)*(ns-3),Math.sin(l)*(ns-3)])}for(const c of Ae){const[l,h]=c.door;s.push([l*.55,h*.55])}for(const c of[120,220,330])s.push([2.5,c]);for(const c of[.3,.55,.8])s.push([0,se.z0+(se.z1-se.z0)*c]);const o=Ae.find(c=>c.key==="map");s.push([o.door[0]-6,o.door[1]+6]);for(const c of n.lanes)for(const l of[.2,.5,.85])s.push([c.a[0]+(c.b[0]-c.a[0])*l+1.5,c.a[1]+(c.b[1]-c.a[1])*l+1.5]);s.push([Mn.x-6,Mn.z-2]),s.push([n.yard.x-6,n.yard.z+6]);const r=[],a=(c,l)=>r.every(h=>Math.hypot(h.x-c,h.z-l)>6);for(const[c,l]of s){if(r.length>=Ea)break;for(let h=0;h<24;h++){const f=h===0?0:1+h*.4,d=i()*Math.PI*2,u=c+Math.cos(d)*f,m=l+Math.sin(d)*f;if(t(u,m)&&a(u,m)){r.push({x:u,z:m});break}}}for(let c=0;r.length<Ea&&c<4e3;c++){const l=c%3===0,h=i()*Math.PI*2,f=l?40+i()*100:150+i()*260,d=(l?Zn.x:0)+Math.cos(h)*f,u=(l?Zn.z:0)+Math.sin(h)*f;Mm(d,u)>6&&t(d,u)&&a(d,u)&&r.push({x:d,z:u})}return r}function Q2(n,t,e,i){const s=[];return n.forEach((o,r)=>{!t.has(r)&&Math.hypot(o.x-e,o.z-i)<K2&&s.push(r)}),s}const n0=Ae.find(n=>n.key==="api"),i0=Ae.find(n=>n.key==="qa"),tS=Ae.find(n=>n.key==="map"),eS=tS.door,Im=[[-120,20],[140,110],[-40,390],[88,640],[-70,718]],xi=[{key:"delivery",emoji:"📦",title:_("타일 배달"),start:[n0.door[0]+9,n0.door[1]-2],brief:_("타일 공장에서 지도 타일 상자를 받아 언덕 위 전망대까지 배달해요. 스쿠터를 타면 빨라요!"),stars:[40,60],limit:90},{key:"errors",emoji:"🧩",title:_("꼬인 도형 찾기"),start:[i0.door[0]+9,i0.door[1]+1],brief:_("섬 곳곳에 숨은 주황색 꼬인 도형 5개를 찾아 고쳐 주세요. 미니맵에 가장 가까운 곳이 보여요."),stars:[150,260]},{key:"lanterns",emoji:"🏮",title:_("청사초롱 켜기"),start:[6,546],brief:_("해가 지면 한옥 마을에 청사초롱 8개를 켜 주세요. 등 가까이 가면 켜져요."),stars:[60,100]}],nS=3,iS=2.6;function sS(n,t){return{key:n,startedAt:t,done:new Set}}function Dm(n,t){return n==="delivery"?[eS]:n==="errors"?Im:t.lanterns.map(e=>[e.x,e.z])}function oS(n,t){return t<=n.stars[0]?3:t<=n.stars[1]?2:1}function rS(n,t,e,i,s){const o=xi.find(l=>l.key===n.key),r=s-n.startedAt;if(o.limit&&r>o.limit)return{kind:"fail",key:n.key,reason:_("시간이 다 됐어요")};const a=Dm(n.key,t);let c=!1;return a.forEach(([l,h],f)=>{!n.done.has(f)&&Math.hypot(l-e,h-i)<(n.key==="delivery"?5:iS)&&(n.done.add(f),c=!0)}),n.done.size>=a.length?{kind:"success",key:n.key,seconds:r,stars:oS(o,r)}:c?{kind:"progress",key:n.key,done:n.done.size,total:a.length}:null}function s0(n,t,e,i){let s=null,o=1/0;return Dm(n.key,t).forEach((r,a)=>{if(n.done.has(a))return;const c=Math.hypot(r[0]-e,r[1]-i);c<o&&(s=r,o=c)}),s}function aS(n,t){return xi.find(e=>Math.hypot(e.start[0]-n,e.start[1]-t)<nS)??null}const li=360;function Fc(n){const t=(n/li%1+1)%1,e=-Math.cos(t*Math.PI*2),i=Math.min(1,Math.max(0,(e+.15)/.75)),s=Math.min(1,Math.max(0,(.1-e)/.35)),o=Math.max(0,1-Math.abs(e-.05)/.3);return{phase:t,sun:i,night:s,dusk:o}}const cS=li*.36;function lS(n){const t=li*.8,i=Math.floor(n/li)*li+t;return i>n?i:i+li}function Ci(n,t={}){return new Ve({color:n,...t})}function zn(n,t,e=!0){const i=new ue(n,t);return i.castShadow=e,i.receiveShadow=!0,i}function hS(n="#4f46e5"){const t=new at,e=Ci(n),i=Ci("#5eead4"),s=Ci("#27272a"),o=zn(new Rt(.7,.18,2),e);o.position.y=.42;const r=zn(new Rt(.6,.04,1.5),s);r.position.set(0,.53,-.1);const a=zn(new Ut(.42,.42,.5,12,1,!0,-Math.PI/2,Math.PI).rotateZ(Math.PI/2),e);a.position.set(0,.36,-.85);const c=new at,l=zn(new Ut(.07,.08,1.4,8),e);l.position.y=.95,l.rotation.x=-.18;const h=zn(new Ut(.05,.05,1,8).rotateZ(Math.PI/2),s);h.position.set(0,1.62,.12);const f=Ci("#fff7d6",{emissive:"#fff2b3",emissiveIntensity:.2}),d=zn(new Jt(.14,10,8),f,!1);d.position.set(0,1.25,.2);const u=zn(new Rt(.55,.35,.4),i);u.position.set(0,1.18,.4),c.add(l,h,d,u),c.position.z=.85;const m=new Ut(.3,.3,.2,14).rotateZ(Math.PI/2),v=[.85,-.85].map(M=>{const w=new at;w.add(zn(m,s)),w.position.set(0,.3,M);const y=zn(new Ut(.12,.12,.22,8).rotateZ(Math.PI/2),i);return w.add(y),Gt(w)});Gt(c,{keep:[d]}),c.add(v[0]),v[0].position.set(0,.3,0);const g=new at;g.add(o,r,a),t.add(Gt(g),c,v[1]);const p=new bs(new rs({map:eo(),color:"#fff1b8",transparent:!0,opacity:0,depthWrite:!1,blending:jn}));return p.scale.setScalar(2.4),p.position.set(0,1.25,1.2),t.add(p),t.setSpeed=(M,w)=>{for(const y of v)y.rotation.x+=M*.05;c.rotation.y=-w*.35,t.rotation.z=-w*Math.min(1,Math.abs(M)/20)*.12},t.setHeadlight=M=>{f.emissiveIntensity=.2+M*1.5,p.material.opacity=M*.9,p.visible=M>.01},t}function fS(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(54,50,6,64,64,64);e.addColorStop(0,"#fff3b0"),e.addColorStop(.6,"#f5c242"),e.addColorStop(1,"#b8860b"),t.fillStyle=e,t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#a16207",t.lineWidth=5,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.lineWidth=4,t.strokeRect(46,46,36,36),t.clearRect(50,50,28,28);for(const[s,o]of[[64,28],[100,64],[64,100],[28,64]])t.fillStyle="#b07d10",t.fillRect(s-5,o-5,10,10);const i=new Jn(n);return i.colorSpace=Ke,i}function uS(n){const t=fS(),e=new Ve({map:t,alphaTest:.5,side:Qe,emissive:"#7a5600",emissiveIntensity:.35}),i=new un(new gn(1.1,1.1),e,n.length);i.castShadow=!0;const s=new ye,o=new ws,r=new O,a=new O,c=new O(0,1,0),l=n.map(d=>kt(d.x,d.z)),h=new Map;let f=0;return{mesh:i,update(d,u){const m=d-f;f=d,n.forEach((v,g)=>{let p=1,M=0;if(u.has(g)){const w=h.get(g);w===void 0||w<=0?p=0:(h.set(g,w-m),p=w/.35,M=(1-p)*2.2)}o.setFromAxisAngle(c,d*2.4+g),s.compose(r.set(v.x,l[g]+1.1+Math.sin(d*2+g)*.15+M,v.z),o,a.setScalar(p)),i.setMatrixAt(g,s)}),i.instanceMatrix.needsUpdate=!0},pop(d){h.set(d,.35)}}}function dS(){const n=new at,t=[];for(const e of xi){const i=kt(...e.start),s=new ue(new to(1.6,2.2,32).rotateX(-Math.PI/2),new on({color:"#facc15",transparent:!0,opacity:.85,depthWrite:!1}));s.position.set(e.start[0],i+.08,e.start[1]);const o=new bs(new rs({map:pS(e.emoji),transparent:!0,depthWrite:!1}));o.scale.set(2.2,2.2,1),o.position.set(e.start[0],i+3.2,e.start[1]);const r=new ue(new Ut(1.6,1.6,6,20,1,!0),new on({color:"#fde68a",transparent:!0,opacity:.18,side:Qe,depthWrite:!1}));r.position.set(e.start[0],i+3,e.start[1]),s.add(r),r.position.set(0,3,0),n.add(s,o),t.push({key:e.key,ring:s,badge:o,y:i})}return n.update=(e,i)=>{for(const s of t){const o=i===null;s.ring.visible=s.badge.visible=o,s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.y=s.y+3.2+Math.sin(e*2)*.25}},n}function pS(n){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#facc15",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,64);const i=new Jn(t);return i.colorSpace=Ke,i}function mS(){const n=new at,t=new ue(new rn(.7,1.4,4).rotateX(Math.PI),new on({color:"#facc15"})),e=new ue(new Ut(.5,.5,30,10,1,!0),new on({color:"#fde047",transparent:!0,opacity:.22,side:Qe,depthWrite:!1}));return e.position.y=15,n.add(t,e),n.place=(i,s,o,r)=>{if(n.visible=o,!o)return;const a=kt(i,s);n.position.set(i,a+4+Math.sin(r*3)*.3,s),t.rotation.y=r*2,e.position.y=11},n}function gS(){const n=new at,t=Ci("#f97316",{emissive:"#c2410c",emissiveIntensity:.5,flatShading:!0}),e=Ci("#4f46e5",{emissive:"#312e81",emissiveIntensity:.4}),i=new at,s=Im.map(([o,r])=>{const a=kt(o,r),c=zn(new Ut(.08,.1,1.4,6),Ci("#71717a"));c.position.set(o,a+.7,r);const l=zn(new Lu(.45,.16,60,8,2,3),t);l.position.set(o,a+2,r);const h=zn(new Rt(.8,.8,.8),e);return h.position.set(o,a+2,r),h.visible=!1,i.add(c),n.add(l,h),{knot:l,cube:h,y:a}});return n.add(Gt(i)),n.update=(o,r,a)=>{s.forEach((c,l)=>{const h=r.has(l);c.knot.visible=!h,c.cube.visible=h,c.knot.rotation.set(o*1.7+l,o*2.3,0);const f=a&&!h?1.25+Math.sin(o*6)*.12:1;c.knot.scale.setScalar(f),c.cube.rotation.y=o*.8,c.knot.position.y=c.y+2+Math.sin(o*2+l)*.15})},n}function xS(){const n=new at,t=zn(new Rt(.75,.55,.75),Ci("#d6a565")),e=zn(new Rt(.77,.08,.2),Ci("#4f46e5"));e.position.y=.24;const i=zn(new Rt(.5,.06,.5),Ci("#a5b4fc"));return i.position.y=.31,n.add(t,e,i),Gt(n)}function _S(){const n=new at,t=eo(),e=Ci("#fef3c7",{emissive:"#ffd27a",emissiveIntensity:1}),i=[];for(let s=60;s<se.z0-4;s+=34)for(const o of[-1,1]){const r=o*8.2,a=kt(r,s),c=zn(new Ut(.09,.12,4,6),Ci("#3f3f46"));c.position.set(r,a+2,s);const l=zn(new Jt(.32,10,8),e,!1);l.position.set(r,a+4.1,s);const h=new bs(new rs({map:t,color:"#ffd27a",transparent:!0,opacity:0,depthWrite:!1,blending:jn}));h.scale.setScalar(5),h.position.copy(l.position),i.push(h),n.add(c,l,h)}return Gt(n),n.setNight=s=>{e.emissiveIntensity=s*1.8;for(const o of i)o.material.opacity=s*.75,o.visible=s>.01},n}const o0=[0,-8],yS=[18,384],Ta=[[-120,320],[-80,260],[-40,360],[-20,240],[20,300],[60,340],[100,280]],vS=[-100,468],MS=[-100,447],Vh=[-60,649],wr=[0,1,2,3,4,5].map(n=>[-76+n*3,640]),bS=[-68,631.5],Qc=[-55,634],tu=[2.5,450],SS=[30,Bi+12.5],wS=[30,Bi+15.5],ES=[Nn.x,412],TS=[Nn.x,Nn.z1+5],Bs=[[-12,589],[-7,580],[8,580],[9,599],[-2,600]],eu=[-9,594.5],Um=[-22,768],mr=[62,784],AS=[se.x,470],hl=[0,586],Er=[0,545],Zs=[{key:"creation",no:0,emoji:"✨",title:_("처음 이레"),motif:_("창세기 1장"),time:"night",start:o0,intro:_("아무것도 없는 깜깜한 밤. 분수 앞에서 E를 일곱 번 눌러 하루씩 채워 보세요."),outro:_("보기에 참 좋았어요. 일곱째 날에는 모두 쉬었어요."),steps:[{targets:[0,1,2,3,4,5,6].map(()=>o0),reach:3,act:_("✨ 다음 날"),hint:_("분수 앞에서 하루씩 채워요"),each:"create",effect:"rest"}]},{key:"noah",no:1,emoji:"🌈",title:_("노아의 방주"),motif:_("창세기 6~9장"),time:"any",start:yS,intro:_("하늘이 어두워지고 비가 오기 시작해요. 섬 곳곳의 동물을 한 쌍씩 찾아 서쪽 바닷가의 큰 배로 데려가요."),outro:_("비가 그치고 하늘에 무지개가 떴어요. 다시는 물로 땅을 덮지 않겠다는 약속이에요."),steps:[{targets:Ta,reach:3.5,hint:_("동물을 한 쌍씩 찾아요"),each:"gather"},{targets:[MS],reach:4,act:_("🚪 방주에 태우기"),hint:_("서쪽 바닷가의 방주로 데려가요"),effect:"rainbow"}]},{key:"sea",no:2,emoji:"🌊",title:_("홍해를 건너다"),motif:_("출애굽기 14장"),time:"any",start:[Nn.x,394],intro:_("앞은 바다, 뒤로는 쫓아오는 사람들. 바닷가 끝에서 지팡이를 높이 들어 보세요."),outro:_("모두 마른 땅을 밟고 건넜어요. 뒤에서 바다가 다시 닫혀요."),steps:[{targets:[ES],reach:3,act:_("🪄 지팡이 들기"),hint:_("바닷가 끝에서 지팡이를 들어요"),effect:"sea-open"},{targets:[TS],reach:4,hint:_("갈라진 바닷길로 건너편 마을까지"),effect:"sea-close"}]},{key:"cana",no:3,emoji:"🫙",title:_("가나의 혼인잔치"),motif:_("요한복음 2장"),time:"any",start:[-52,645],intro:_("연못가에서 혼례 잔치가 한창인데 마실 것이 떨어졌어요. 연못에서 물을 길어 돌항아리 여섯 개를 채워요."),outro:_('잔치를 맡은 이가 놀라요. "가장 좋은 것을 이제야 내놓다니!"'),steps:[{targets:[Vh],reach:2.6,act:_("🪣 물 긷기"),hint:_("연못에서 물을 길어요"),effect:"draw"},{targets:wr.slice(0,2),reach:1.9,act:_("🫙 물 붓기"),hint:_("항아리에 물을 부어요"),each:"pour"},{targets:[Vh],reach:2.6,act:_("🪣 물 긷기"),hint:_("연못에서 물을 더 길어요"),effect:"draw"},{targets:wr.slice(2,4),reach:1.9,act:_("🫙 물 붓기"),hint:_("항아리에 물을 부어요"),each:"pour"},{targets:[Vh],reach:2.6,act:_("🪣 물 긷기"),hint:_("마지막으로 물을 길어요"),effect:"draw"},{targets:wr.slice(4,6),reach:1.9,act:_("🫙 물 붓기"),hint:_("항아리를 가득 채워요"),each:"pour",effect:"wine"},{targets:[Qc],reach:2.8,act:_("🍷 맛보게 하기"),hint:_("잔치를 맡은 이에게 한 잔 떠다 줘요"),effect:"wedding"}]},{key:"bread",no:4,emoji:"🍞",title:_("오병이어"),motif:_("요한복음 6장"),time:"any",start:[-6,584],intro:_("마당에 배고픈 이웃이 가득해요. 꼬마 별이가 도시락을 내밀어요. 떡 다섯 개와 물고기 두 마리."),outro:_("모두 배불리 먹고도 열두 바구니가 남았어요."),steps:[{targets:Bs,reach:2.6,act:_("🍞 나누기"),hint:_("돗자리마다 떡과 물고기를 나눠요"),each:"share"},{targets:[eu],reach:3,act:_("🧺 남은 것 모으기"),hint:_("별이에게 돌아가 남은 것을 모아요"),effect:"baskets"}]},{key:"samaritan",no:5,emoji:"🫏",title:_("선한 사마리아인"),motif:_("누가복음 10장"),time:"dusk",start:[-8,386],intro:_("해 질 녘 돌다리 위에 다친 나그네가 쓰러져 있어요. 먼저 지나간 두 사람은 못 본 척 건너갔어요. 나귀와 함께 가 볼까요?"),outro:_('주막 주인에게 엽전 두 닢을 맡겼어요. "모자라면 돌아올 때 더 갚을게요."'),steps:[{targets:[tu],reach:2.8,act:_("🩹 상처 싸매기"),hint:_("돌다리 위 나그네에게 가요"),effect:"bandage"},{targets:[tu],reach:2.8,act:_("🫏 나귀에 태우기"),hint:_("나그네를 나귀에 태워요"),effect:"mount"},{targets:[SS],reach:2.8,act:_("🪙 주막에 맡기기"),hint:_("천천히 걸어 대문 안 주막까지"),effect:"inn"}]},{key:"sheep",no:6,emoji:"🐑",title:_("잃은 양 한 마리"),motif:_("누가복음 15장"),time:"night",start:[-7,744],intro:_("우리에 양이 아흔아홉 마리. 한 마리가 보이지 않아요. 등불을 들고 울음소리를 따라가 보세요."),outro:_("한 마리를 찾았어요. 온 마을이 함께 기뻐해요."),steps:[{targets:[mr],reach:3,hidden:!0,hint:_("메에 소리가 커지는 쪽으로"),effect:"carry"},{targets:[Um],reach:4.5,hint:_("양을 안고 우리로 돌아가요"),effect:"fold"}]},{key:"home",no:7,emoji:"🏮",title:_("돌아온 아들"),motif:_("누가복음 15장"),time:"before-dawn",start:[-3,300],intro:_("멀리 떠났던 아들이 집으로 돌아가요. 무슨 말을 해야 할지 몰라 걸음이 무거워요."),outro:_("아버지는 아무것도 묻지 않고 잔치를 열었어요."),steps:[{targets:[AS],reach:6,hint:_("돌다리를 건너 집으로"),effect:"father-run"},{targets:["father"],reach:2.6,hint:_("아버지가 달려와요"),effect:"embrace"},{targets:[hl],reach:4,hint:_("아버지와 함께 마당으로"),effect:"feast"}]}],RS=[14.6,598],gr=[13,592.4],tl=[[15.1,1.5,590.6],[11.2,3,591.2],[13.2,4.6,593.6]],ar=[26,602.4],Co=[[12.5,602.6],[16,602.9],[19.5,602.6],[31.5,602.8]],nu=[-127.5,668],$s=[-240,668],iu=[-172,668],ga=[163,668],CS=[235,668],Vu=[[410,671.5],[420,664.5],[430,671.5]],Nm=[436,668],xa=[72,680],$n=[{key:"path",at:[-60,727],act:_("🌱 길가에 심기"),fate:_("🐦 단단한 길이라 씨가 묻히지 않아요. 새들이 와서 먹어 버렸어요")},{key:"rock",at:[-36,727],act:_("🌱 돌밭에 심기"),fate:_("🪨 싹은 금방 나지만 흙이 얕아요. 해가 뜨자 말라 버려요")},{key:"good",at:[-60,744],act:_("🌱 흙밭에 심기"),fate:_("🌱 부드럽고 깊은 흙이에요. 천천히, 튼튼하게 자라요")},{key:"thorn",at:[-36,744],act:_("🌱 덤불에 심기"),fate:_("🌿 가시덤불이 함께 자라 싹을 덮어 버려요")}],Aa=$n[2],su=4.5,ou=[[-63,742.5],[-60,746.5],[-57,742.5]],cr=[-150,402],bo=[-150,416],gs=6,Tr=[{at:[-165,411],hello:_("안녕!")},{at:[-150,422],hello:Ki==="en"?"안녕!":"Hello!"},{at:[-135,409],hello:"¡Hola!"}],lr=[[-42,764],[-49,758],[-37,772]],el=[[-26,683.2],[26,676.8],[52,683.2]],Ar=[125,612],Ei=[120.4,612],xr=[116,612],ru=[0,548],fl=[{at:[116.6,609],act:_("🪙 황금 놓기")},{at:[116,612],act:_("🌿 유향 놓기")},{at:[116.6,615],act:_("🏺 몰약 놓기")}],PS=[{x:-150,z:402,hx:4.9,hz:4.9},{x:120,z:382,hx:5.6,hz:3.2},{x:124.8,z:612,hx:3.6,hz:5},{x:120.4,z:612,hx:.8,hz:1.3}],LS=[120,382],au=[115,394],ul=[125,394],dl=[[106,400],[109,404],[113,407]],Qi=[{key:"zacchaeus",no:9,emoji:"🌳",title:_("삭개오"),motif:_("누가복음 19장"),time:"dusk",extra:!0,start:[15,578],intro:_("귀한 손님이 등불 행렬과 함께 마을을 지나간대요. 키 작은 삭개오도 꼭 보고 싶어요."),outro:_("가진 것을 나누고, 속여 받은 것은 네 배로 갚았어요. 온 집에 웃음이 돌아왔어요."),steps:[{targets:[RS],reach:2.4,hint:_("구경꾼들 뒤로 가 봐요"),effect:"blocked"},{targets:[gr,gr,gr],reach:4,act:_("🌳 가지 딛고 오르기"),hint:_("느티나무에 올라가요"),each:"climb",effect:"see"},{targets:[gr],reach:4,act:_("👇 내려가기"),hint:_("행렬이 나무 아래 멈췄어요"),effect:"down"},{targets:[ar],reach:2.8,act:_("🚪 집으로 모시기"),hint:_("손님을 집으로 모셔요"),effect:"welcome"},{targets:Co,reach:2,act:_("🪙 네 배로 갚기"),hint:_("이웃에게 엽전을 돌려줘요"),each:"repay",effect:"fourfold"}]},{key:"water",no:10,emoji:"🌊",title:_("물 위를 걷다"),motif:_("마태복음 14장"),time:"night",extra:!0,start:[-116,668],intro:_("바람 부는 밤, 배를 타고 호수로 나가요. 저 멀리 물 위에 빛이 보여요."),outro:_("바람이 멎고 물결이 잔잔해졌어요. 모두 무사히 뭍으로 돌아왔어요."),steps:[{targets:[nu],reach:3,act:_("⛵ 배에 타기"),hint:_("서쪽 바닷가의 배로 가요"),effect:"sail"},{targets:[$s],reach:4,hint:_("불빛을 바라보며 물 위를 걸어요"),effect:"calm",zone:"water"},{targets:[iu],reach:5,act:_("⛵ 배에 오르기"),hint:_("바람이 멎었어요. 함께 배로 돌아가요"),effect:"ashore",zone:"water"}]},{key:"jonah",no:11,emoji:"🐋",title:_("요나와 큰 물고기"),motif:_("요나 1~3장"),time:"any",extra:!0,start:[150,668],intro:_("가라는 곳 말고 반대쪽으로 가는 배를 탔어요. 그런데 하늘이 심상치 않아요."),outro:_("도시 사람들이 귀를 기울이고 마음을 돌이켰어요. 멀리 돌아왔지만 늦지 않았어요."),steps:[{targets:[ga],reach:3,act:_("⛵ 배에 타기"),hint:_("동쪽 바닷가의 배로 가요"),effect:"storm"},{targets:[CS],reach:2.6,act:_("🐋 물고기 입속으로"),hint:_("폭풍이 몰아쳐요! 뱃머리로 가요"),effect:"swallow",zone:"ship"},{targets:Vu,reach:2.4,act:_("🏮 등불 켜기"),hint:_("깜깜한 뱃속, 하루에 하나씩 등불을 켜요"),each:"lamp",effect:"three-days",zone:"belly"},{targets:[Nm],reach:2.8,act:_("🙏 마음 돌이키기"),hint:_("가장 안쪽 빛으로 가요"),effect:"spit",zone:"belly"},{targets:[xa],reach:4,hint:_("이번에는 가라는 도시로 걸어가요"),effect:"city"}]},{key:"sower",no:12,emoji:"🌱",title:_("씨 뿌리는 사람"),motif:_("마태복음 13장"),time:"any",extra:!0,start:[-48,718],intro:_("마을 뒤 들판에 네 가지 땅이 있어요. 씨앗을 골고루 뿌리고 어떻게 되는지 지켜보세요."),outro:_("좋은 땅에 떨어진 씨는 백 배나 되는 열매를 맺었어요. 마음도 땅과 같대요."),steps:[{targets:$n.map(n=>n.at),reach:su,act:_("🌱 심기"),acts:$n.map(n=>n.act),hint:_("네 땅에 씨를 뿌려요"),each:"sow",effect:"sown"},{targets:[Aa.at],reach:su,act:Aa.act,hidden:!0,wait:6,effect:"field",others:$n.filter(n=>n!==Aa).map(({at:n,act:t})=>({at:n,act:t})),hint:_("남은 씨앗 한 줌, 어느 땅에 심을까요?")},{targets:ou,reach:2.2,act:_("🌾 거두기"),wait:4.5,hint:_("이삭이 누렇게 익으면 거둬요"),each:"reap",effect:"harvest"}]},{key:"babel",no:13,emoji:"🧱",title:_("바벨탑"),motif:_("창세기 11장"),time:"any",extra:!0,start:[-128,412],intro:_("사람들이 모여 하늘에 닿는 탑을 쌓고 있어요. 흔들리는 벽돌이 탑 위에 올 때 E를 눌러 놓아 보세요."),outro:_("탑은 멈췄고, 사람들은 온 땅으로 흩어져 저마다의 말로 살아갔어요."),steps:[{targets:Array.from({length:gs},()=>bo),reach:3,act:_("🧱 벽돌 놓기"),hint:_("벽돌이 초록빛일 때 놓아요"),each:"brick",effect:"babble"},{targets:[Tr[0].at],reach:3.2,act:_("👋 인사하기"),hidden:!0,wait:3.5,effect:"scatter",others:Tr.slice(1).map(n=>({at:n.at,act:_("👋 인사하기")})),hint:_("말이 통하는 이웃을 찾아요")}]},{key:"joseph",no:14,emoji:"🏺",title:_("요셉의 창고"),motif:_("창세기 41~45장"),time:"any",extra:!0,start:[120,403],intro:_("일곱 해는 풍년, 그다음 일곱 해는 흉년이래요. 해마다 몇 자루를 모을지 저울에서 정하고 종을 쳐 보세요."),outro:_("창고 덕분에 모두 배고픈 해를 넘겼어요. 멀어졌던 형제들도 다시 만났어요."),steps:[{targets:[ul],reach:2.6,act:_("🔔 종 치기"),others:[{at:au,act:_("⚖️ 한 자루 더")}],hint:_("저울에서 양을 정하고 종을 쳐요"),effect:"stored"},{targets:[ul],reach:2.6,act:_("🔔 종 치기"),others:[{at:au,act:_("⚖️ 한 자루 더")}],hint:_("나눌 양을 정하고 종을 쳐요"),effect:"shared"},{targets:dl,reach:2.3,act:_("🌾 나눠 주기"),wait:3,hint:_("멀리서 온 형제들에게 곡식을 줘요"),each:"give",effect:"reunion"}]},{key:"star",no:15,emoji:"🌟",title:_("별을 따라서"),motif:_("누가복음 2장 · 마태복음 2장"),time:"night",extra:!0,start:[-32,754],intro:_("눈 내리는 밤, 마을 뒤 들판이 갑자기 환해졌어요. 양을 지키다 잠든 목자들을 깨워 주세요."),outro:_("들판에서 온 사람도, 먼 길을 온 사람도 작은 외양간에 모였어요. 가장 낮은 자리에 가장 따뜻한 빛이 있었어요."),steps:[{targets:lr,reach:2.6,act:_("👋 깨우기"),hint:_("졸고 있는 목자들을 깨워요"),each:"wake",effect:"news"},{targets:el,reach:2.6,act:_("🚪 두드리기"),hint:_("대문을 두드려 아기가 있는 곳을 물어요"),each:"knock",effect:"no-room"},{targets:[xr],reach:7,hidden:!0,hint:_("지도 없이, 하늘의 큰 별 쪽으로 걸어요"),effect:"star"},{targets:[xr],reach:3.5,act:_("🤫 조용히 인사하기"),wait:1.5,hint:_("구유 앞에서 조용히 인사해요"),effect:"days-later"},{targets:[ru],reach:5,act:_("🐪 길 안내하기"),wait:3,hint:_("마을 문에서 먼 길을 온 사람들을 맞아요"),effect:"follow-star"},{targets:fl.map(n=>n.at),reach:2.2,act:_("🎁 선물 놓기"),acts:fl.map(n=>n.act),hint:_("선물을 구유 앞에 놓아요"),each:"gift",effect:"starry"}]}],Il=[...Zs,...Qi],IS=3;function Fs(n){return n.extra?_("덧붙인 이야기"):n.no===0?_("여는 장"):$t`${n.no}장`}function gi(n){return Il.find(t=>t.key===n)}function Gu(n,t){if(Qi.some(i=>i.key===n))return!0;const e=Zs.findIndex(i=>i.key===n);return Zs.slice(0,e).every(i=>t.includes(i.key))}function cu(n){var t;return((t=Zs.find(e=>!n.includes(e.key)))==null?void 0:t.key)??null}function Oc(n){const t=s=>{const o=s.filter(r=>Gu(r.key,n)&&!n.includes(r.key));return(o.length?o:s).map(r=>r.key)},e=Qi.some(s=>!n.includes(s.key)),i=!e&&cu(n)===null;return new Set([...t(Zs),...e||i?t(Qi):[]])}function DS(n,t,e){return Il.find(i=>Gu(i.key,e)&&Math.hypot(i.start[0]-n,i.start[1]-t)<IS)??null}function US(n,t){return{key:n,startedAt:t,step:0,done:new Set,since:t}}function Ws(n){return gi(n.key).steps[n.step]}function NS(n,t,e,i,s){const o=gi(n.key),r=o.steps[n.step];if(r.act&&!s.act)return null;if(r.act&&(r.others||s.ok===!1)){const f=zm(n,t,e);if(!f||pl(n,i))return null;if(f.other!==void 0)return{kind:"other",key:n.key,step:n.step,index:f.other,at:r.others[f.other].at};if(s.ok===!1)return{kind:"miss",key:n.key,step:n.step}}if(r.act&&pl(n,i))return null;let a=!1,c;if(r.targets.forEach((f,d)=>{if(a&&r.act||n.done.has(d))return;const u=f==="father"?s.father:f;u&&Math.hypot(u[0]-t,u[1]-e)<r.reach&&(n.done.add(d),a=!0,c=f==="father"?void 0:f)}),!a)return null;const l=r.targets.length;if(n.done.size<l)return{kind:"step",key:n.key,step:n.step,effect:r.each,done:n.done.size,total:l,at:c};if(n.step===o.steps.length-1)return{kind:"done",key:n.key,seconds:i-n.startedAt,effect:r.effect??r.each,at:c};const h={kind:"step",key:n.key,step:n.step,effect:r.effect??r.each,done:l,total:l,at:c};return n.step+=1,n.done=new Set,n.since=i,h}function r0(n,t,e){const i=Ws(n);let s=null,o=1/0;return i.targets.forEach((r,a)=>{if(n.done.has(a)||r==="father")return;const c=t===void 0||e===void 0?a:Math.hypot(r[0]-t,r[1]-e);c<o&&(s=r,o=c)}),s}function pl(n,t){const{wait:e}=Ws(n);return!!e&&t-n.since<e}function zm(n,t,e){var a;const i=Ws(n);if(!i.act)return null;let s=null,o=i.reach;const r=(c,l)=>{const h=Math.hypot(c[0]-t,c[1]-e);h<o&&(o=h,s=l)};return i.targets.forEach((c,l)=>{var h;return c!=="father"&&!n.done.has(l)&&r(c,{act:((h=i.acts)==null?void 0:h[l])??i.act})}),(a=i.others)==null||a.forEach((c,l)=>r(c.at,{act:c.act,other:l})),s}function zS(n,t,e,i=1/0){var s;return pl(n,i)?null:((s=zm(n,t,e))==null?void 0:s.act)??null}function a0(n){return Math.min(1,Math.max(0,1-n/120))}const kS=11;function c0(n,t,e,i=kS){const s=t[0]-n[0],o=t[1]-n[1],r=Math.hypot(s,o),a=1.6;if(r<=a)return n;const c=Math.min(r-a,i*e);return[n[0]+s/r*c,n[1]+o/r*c]}function ml(n,t,e=2.4){const i=[];let s=t;for(const o of n){const r=o[0]-s[0],a=o[1]-s[1],c=Math.hypot(r,a),l=c>e?[s[0]+r/c*e,s[1]+a/c*e]:o;i.push(l),s=l}return i}function ha(n,t,e){const s=Math.floor(n/e)*e+t*e;return s>n?s:s+e}function _a(n,t){return Math.atan2(n[0]-t[0],n[1]-t[1])}function FS(n,t,e){const i=n-_a(t,e);return Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))}const km=.78;function OS(n,t,e,i=km){const s=t>i?n+e/3.2:n-e/1.6;return Math.min(1,Math.max(0,s))}function BS(n){const t=(n%8-4)/2.2;return t<=0||t>=1?0:(Math.floor(n/8)%2?-1:1)*.6*Math.sin(Math.PI*t)}function ct(n,t={}){return new Ve({color:n,...t})}function tt(n,t,e=!0){const i=new ue(n,t);return i.castShadow=e,i.receiveShadow=!0,i}const os=n=>n*n*(3-2*n);function HS(){const n=new at,t=Nn.z1-Nn.z0+8,e=(Nn.z0+Nn.z1)/2,i=new at;i.add(tt(new gn(Nn.half*2+1.5,t).rotateX(-Math.PI/2),ct("#cdb98f"),!1)),i.position.set(Nn.x,vm+.02,e);for(let u=0;u<18;u++){const m=tt(new gn(Nn.half*2,.5).rotateX(-Math.PI/2),ct("#b59f74"),!1);m.position.set(0,.01,-t/2+(u+.5)*(t/18)),i.add(m)}Gt(i);const s=7,o=new Nr({color:"#1f6fae",transparent:!0,opacity:.82,shininess:90,specular:"#bfe6ff"}),r=new Nr({color:"#4fa3d9",transparent:!0,opacity:.85,shininess:60}),a=[-1,1].map(u=>{const m=new at,v=tt(new Rt(3,s,t).translate(0,s/2,0),o,!1),g=tt(new Rt(3.1,.25,t).translate(0,s,0),r,!1),p=tt(new Rt(.35,.4,t).translate(-u*1.45,s+.05,0),ct("#f0f9ff"),!1);return m.add(p),m.add(v,g),Gt(m),m.position.set(Nn.x+u*(Nn.half+1.6),He,e),m}),c=ct("#f59e0b"),l=Array.from({length:12},(u,m)=>{const v=tt(new rn(.35,1.1,6).rotateX(Math.PI/2),m%3?c:ct("#f472b6"),!1);return a[m%2].add(v),{f:v,z:-t/2+m*37%100/100*t,y:1.5+m%4*1.2,speed:2+m%5}});n.add(i,...a);let h=0,f=0;const d=()=>{const u=os(f);for(const m of a)m.scale.y=Math.max(.001,u);i.scale.x=Math.max(.001,u),n.visible=f>.002};return d(),n.setOpen=u=>h=u?1:0,n.update=(u,m)=>{if(f!==h&&(f=h>f?Math.min(1,f+m/2.4):Math.max(0,f-m/1.6),d()),!!n.visible)for(const v of l)v.z+=v.speed*m,v.z>t/2&&(v.z=-t/2),v.f.position.set(Math.sin(u+v.y)*.6,v.y,v.z)},n}function Fm(){const n=new at,t=tt(new Ut(.42,.3,.4,12,1,!0),ct("#a16207",{side:Qe}));t.position.y=.2;const e=tt(new Qn(.42,.05,6,16).rotateX(Math.PI/2),ct("#854d0e"));e.position.y=.4;const i=tt(new Jt(.36,10,6,0,Math.PI*2,0,Math.PI/2),ct("#fef3c7"));return i.position.y=.3,i.scale.y=.5,n.add(t,e,i),Gt(n,{key:"basket"})}function VS(){const n=Fm();return n.scale.setScalar(.8),n}function GS(){const n=new at,t=[],e=[],i=new at;Bs.forEach(([r,a],c)=>{const l=kt(r,a),h=tt(new Rt(3.4,.06,2.4),ct("#e3cf98"));h.position.set(r,l+.03,a);const f=tt(new Rt(3.5,.05,2.5),ct("#b45309"),!1);f.position.set(r,l+.01,a),i.add(f,h);for(const p of[-1,1]){const M=qn[(c*2+(p>0?1:0))%qn.length],w=Ln(M.kind,M.palette);w.scale.setScalar(.85),w.position.set(r+p*1.05,l-.25,a),w.rotation.y=p>0?-Math.PI/2:Math.PI/2,n.add(w),e.push({c:w,i:c})}const d=new at,u=tt(new Ut(.45,.45,.06,14),ct("#fafaf9")),m=tt(new Rt(.5,.16,.3),ct("#f5f5f4"));m.position.y=.11;const v=tt(new Ut(.4,.4,.05,14),ct("#e7e5e4"));v.position.set(.7,0,.2);const g=tt(new rn(.15,.6,6).rotateZ(Math.PI/2),ct("#d97706"));g.position.set(.7,.1,.2),d.add(u,m,v,g),Gt(d,{key:"meal"}),d.position.set(r-.2,l+.08,a),d.visible=!1,n.add(d),t.push(d)}),n.add(Gt(i));const s=new at;for(let r=0;r<12;r++){const a=Math.PI*.15+r/11*Math.PI*.7,c=Fm(),l=eu[0]-3.2*Math.cos(a)-1.5,h=eu[1]-3.2*Math.sin(a)+1.5;c.position.set(l,kt(l,h),h),s.add(c)}Gt(s),s.visible=!1,n.add(s);const o=new Set;return n.setShared=(r,a)=>{t[r].visible=a,a?o.add(r):o.delete(r)},n.setBaskets=r=>s.visible=r,n.update=r=>{e.forEach(({c:a,i:c},l)=>a.animate(r+l*.9,{speed:0,grounded:!0,emote:o.has(c)&&Math.sin(r*.7+l)>.6?1:0,riding:!1,landed:9}))},n}function l0(){const n=new at,t=ct("#f5f5f4"),e=ct("#3f3f46");for(const[s,o,r,a]of[[0,.75,0,.55],[.3,.8,.3,.38],[-.3,.8,.3,.38],[.28,.78,-.32,.38],[-.28,.78,-.32,.38],[0,1.08,0,.4]]){const c=tt(new Jt(a,10,8),t);c.position.set(s,o,r),n.add(c)}const i=tt(new Jt(.26,10,8),e);i.position.set(0,.95,.62),i.scale.set(.9,1,1.2);for(const s of[-1,1]){const o=tt(new Jt(.1,6,4),e);o.position.set(s*.24,1.02,.56),o.scale.set(1.6,.6,.8),n.add(o)}for(const[s,o]of[[.25,.3],[-.25,.3],[.25,-.3],[-.25,-.3]]){const r=tt(new Ut(.07,.07,.45,6),e);r.position.set(s,.22,o),n.add(r)}return Gt(n,{key:"flock-sheep"}),n.add(i),n}function WS(){const n=new at,[t,e]=Um,i=kt(t,e),s=ct("#8b5e34"),o=6.5;for(let c=0;c<18;c++){const l=c/18*Math.PI*2;if(c===16)continue;const h=t+Math.cos(l)*o,f=e+Math.sin(l)*o,d=tt(new Ut(.12,.14,1.4,6),s);if(d.position.set(h,kt(h,f)+.7,f),n.add(d),c===15)continue;const u=(c+1)%18/18*Math.PI*2,m=t+Math.cos(u)*o,v=e+Math.sin(u)*o;for(const g of[.55,1.05]){const p=tt(new Rt(.08,.1,Math.hypot(m-h,v-f)),s);p.position.set((h+m)/2,(kt(h,f)+kt(m,v))/2+g,(f+v)/2),p.lookAt(m,p.position.y,v),n.add(p)}}Gt(n);const r=[];for(let c=0;c<14;c++){const l=l0(),h=c*2.4,f=1.2+c%4*1.1;l.position.set(t+Math.cos(h)*f,i,e+Math.sin(h)*f),l.rotation.y=h*1.7,l.scale.setScalar(.85+c%3*.08),n.add(l),r.push(l)}const a=l0();return n.add(a),n.lost=a,n.setLostAt=c=>{a.parent!==n&&n.add(a),a.scale.setScalar(1),a.rotation.set(0,c==="hill"?2.2:.4,0);const[l,h]=c==="hill"?mr:[t+2.2,e-1.5];a.position.set(l,kt(l,h),h)},n.setLostAt("hill"),n.update=c=>{r.forEach((l,h)=>{l.position.y=i+Math.max(0,Math.sin(c*2+h))*.05,l.children[l.children.length-1].position.y=.95-Math.max(0,Math.sin(c*.8+h*1.3))*.35}),a.parent===n&&(a.rotation.z=Math.sin(c*6)*.04)},n}function Dl(){const n=new at,t=tt(new Ut(.03,.03,.9,5),ct("#6b4a32"),!1);t.rotation.z=Math.PI/2.6,t.position.set(.25,.3,0);const e=tt(new Ut(.2,.2,.4,10),ct("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.2}),!1);e.position.set(.6,.05,0);const i=tt(new Ut(.205,.205,.12,10),ct("#2563eb",{emissive:"#1d4ed8",emissiveIntensity:.6}),!1);return i.position.set(.6,.18,0),n.add(t,e,i),Gt(n,{key:"hand-lantern"})}function XS(){const n=Ln("hanbok",{top:"#f8fafc",bottom:"#e2e8f0",accent:"#78716c",skin:"#f3d2b5",hair:"#a8a29e"}),t=new at,e=new Ve({color:"#18181b",transparent:!0,opacity:.88}),i=new ue(new Ut(1,1,.03,24),e);i.position.y=.36;const s=new ue(new Ut(.3,.36,.55,16),e);return s.position.y=.66,t.add(i,s),n.head.add(t),n.position.set(Er[0],kt(...Er),Er[1]),n.rotation.y=Math.PI,n}function $S(){const n=new at,[t,e]=hl,i=kt(t,e),s=tt(new Rt(7,.18,2),ct("#9a3412"));s.position.set(t,i+.55,e+4),n.add(s);for(const[a,c]of[[-3.2,-.8],[3.2,-.8],[-3.2,.8],[3.2,.8]]){const l=tt(new Rt(.2,.5,.2),ct("#7c2d12"));l.position.set(t+a,i+.25,e+4+c),n.add(l)}const o=["#fef3c7","#fecaca","#bbf7d0","#fde68a","#e0e7ff","#fed7aa"];for(let a=0;a<12;a++){const c=tt(new Jt(.28,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),ct("#fafaf9",{side:Qe}));c.position.set(t-3+a%6*1.2,i+.92,e+4+(a<6?-.45:.45));const l=tt(new Jt(.22,8,6),ct(o[a%o.length]));l.scale.y=.45,l.position.copy(c.position).add(new O(0,-.04,0)),n.add(c,l)}const r=tt(new Ut(.02,.02,9,4).rotateZ(Math.PI/2),ct("#57534e"),!1);r.position.set(t,i+3.6,e+4),n.add(r);for(let a=0;a<7;a++){const c=tt(new Jt(.25,10,8),ct("#dc2626",{emissive:"#f97316",emissiveIntensity:1}),!1);c.scale.y=1.3,c.position.set(t-3.6+a*1.2,i+3.25,e+4),n.add(c)}return Gt(n),n.visible=!1,n}function qS(n){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#7c3aed",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,64);const i=new Jn(t);return i.colorSpace=Ke,i}function YS(){const n=new at,t=Il.map(e=>{const i=kt(...e.start),s=new ue(new to(1.6,2.2,32).rotateX(-Math.PI/2),new on({color:"#a78bfa",transparent:!0,opacity:.9,depthWrite:!1}));s.position.set(e.start[0],i+.08,e.start[1]);const o=new ue(new Ut(1.6,1.6,8,20,1,!0),new on({color:"#c4b5fd",transparent:!0,opacity:.2,side:Qe,depthWrite:!1}));o.position.y=4,s.add(o);const r=new bs(new rs({map:qS(e.emoji),transparent:!0,depthWrite:!1}));return r.scale.set(2.4,2.4,1),n.add(s,r),{key:e.key,ring:s,badge:r,x:e.start[0],z:e.start[1],y:i}});return n.update=(e,i)=>{for(const s of t){const o=i.has(s.key);s.ring.visible=s.badge.visible=o,o&&(s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.set(s.x,s.y+3.4+Math.sin(e*2)*.25,s.z))}},n}const Om=["cow","sheep","deer","rabbit","dog","hen","duck"],jS={sheep:_("양"),cow:_("소"),hen:_("닭"),rabbit:_("토끼"),deer:_("사슴"),duck:_("오리"),dog:_("강아지"),donkey:_("나귀"),camel:_("낙타")},h0=new Map;function gl(n){let t=h0.get(n);return t||(t=new Ve({color:n}),h0.set(n,t)),t}function $e(n,t,e,i,s,o=1,r=1,a=1){const c=new ue(new Jt(n,12,9),gl(t));return c.position.set(e,i,s),c.scale.set(o,r,a),c.castShadow=!0,c}function fa(n,t,e,i,s,o){const r=new ue(new Ut(n,n,t,6),gl(e));return r.position.set(i,s,o),r.castShadow=!0,r}const ZS={sheep:{body:"#f5f5f4",head:"#3f3f46",leg:"#3f3f46",size:1},cow:{body:"#fafaf9",head:"#fafaf9",leg:"#57534e",size:1.25},hen:{body:"#fafaf9",head:"#fafaf9",leg:"#f59e0b",size:.6,bird:!0},rabbit:{body:"#e7e5e4",head:"#e7e5e4",leg:"#d6d3d1",size:.6},deer:{body:"#b45309",head:"#b45309",leg:"#78350f",size:1.05},duck:{body:"#fde047",head:"#fde047",leg:"#f97316",size:.6,bird:!0},dog:{body:"#d6a76c",head:"#d6a76c",leg:"#b07d45",size:.8},donkey:{body:"#a8a29e",head:"#a8a29e",leg:"#57534e",size:1.2},camel:{body:"#d6a55f",head:"#d6a55f",leg:"#b98545",size:1.55}};function Lo(n){const t=new at;t.kind=n;const e=ZS[n],i=new at,s=new at,o=[];if(e.bird){i.add($e(.42,e.body,0,.62,0,1,.9,1.15)),i.add($e(.2,e.body,0,.75,-.42,.8,1.1,1)),s.add($e(.26,e.head,0,0,0));const c=new ue(new rn(.09,.24,6).rotateX(Math.PI/2),gl(n==="duck"?"#f97316":"#f59e0b"));c.position.set(0,-.03,.27),c.castShadow=!0,n==="duck"&&c.scale.set(1.8,.6,1),s.add(c),n==="hen"&&s.add($e(.08,"#dc2626",0,.24,.02,.8,1.2,1.6)),s.position.set(0,1.08,.3);for(const l of[-.15,.15])o.push(fa(.04,.35,e.leg,l,.18,0))}else{const c=n==="camel"?.42:0;i.add($e(.55,e.body,0,.78+c,0,.95,.85,1.3)),s.add($e(.36,e.head,0,0,0,...c?[.72,.72,.95]:[])),s.position.set(0,1.12+c*1.7,.68+c);for(const[l,h]of[[.28,.38],[-.28,.38],[.28,-.38],[-.28,-.38]])o.push(fa(.08,.5+c,e.leg,l,(.5+c)/2,h));if(n==="camel"){i.add($e(.32,e.body,0,1.66,-.12,.8,1.05,1)),i.add($e(.5,"#b91c1c",0,1.27,-.1,1.12,.72,.85),$e(.5,"#facc15",0,1.22,-.1,1.14,.5,.92));for(const[l,h,f]of[[-.2,-.2,.2],[-.42,-.3,.22],[-.64,-.42,.25]])s.add($e(f,e.body,0,l,h));s.add($e(.17,"#e7c48d",0,-.07,.3,1.1,.8,1));for(const l of[-1,1])s.add($e(.08,e.leg,l*.2,.25,-.1,.7,1.3,.6))}if(n==="sheep"){for(const[l,h,f]of[[.3,.85,.3],[-.3,.85,.3],[.3,.85,-.32],[-.3,.85,-.32],[0,1.1,0]])i.add($e(.38,"#f5f5f4",l,h,f));s.add($e(.12,"#3f3f46",.27,.06,-.05,1.6,.6,.8),$e(.12,"#3f3f46",-.27,.06,-.05,1.6,.6,.8))}if(n==="cow"){i.add($e(.22,"#292524",.36,.92,.1,.5,1,1.2),$e(.2,"#292524",-.3,.8,-.3,.5,1,1)),s.add($e(.2,"#fda4af",0,-.12,.28,1.3,.8,.8));for(const l of[-1,1]){const h=new ue(new rn(.06,.22,6),gl("#fef3c7"));h.position.set(l*.22,.32,-.05),h.rotation.z=-l*.5,h.castShadow=!0,s.add(h)}}if(n==="rabbit"){for(const l of[-1,1])s.add($e(.09,"#e7e5e4",l*.12,.42,-.05,.9,3.2,.7));i.add($e(.14,"#fafaf9",0,.85,-.68))}if(n==="deer"){for(const l of[-1,1]){const h=fa(.03,.45,"#78350f",l*.18,.45,-.05);h.rotation.z=-l*.35;const f=fa(.025,.2,"#78350f",l*.3,.6,.05);f.rotation.x=.6,s.add(h,f)}for(const[l,h]of[[.25,.1],[-.2,-.2],[.1,-.4],[-.3,.25]])i.add($e(.06,"#fef3c7",l,1.18,h))}if(n==="dog"){for(const h of[-1,1])s.add($e(.12,"#92400e",h*.3,.02,-.02,.6,1.5,.9));s.add($e(.08,"#18181b",0,-.02,.36));const l=fa(.05,.4,e.body,0,1.05,-.75);l.rotation.x=-.6,i.add(l)}if(n==="donkey"){for(const l of[-1,1])s.add($e(.08,"#78716c",l*.14,.45,-.08,.9,3,.7));s.add($e(.2,"#d6d3d1",0,-.1,.3,1.1,.8,.9)),i.add($e(.12,"#44403c",0,1.25,.25,.6,.8,2.6))}if(n!=="sheep")for(const l of[-1,1])s.add($e(.05,"#18181b",l*.16,.08,n==="camel"?.24:.3))}if(e.bird)for(const c of[-1,1])s.add($e(.04,"#18181b",c*.13,.06,.2));Gt(i,{key:`${n}|body`}),Gt(s,{key:`${n}|head`}),i.add(s);const r=new at;r.add(i,...o),t.add(r),t.scale.setScalar(e.size);const a=Math.random()*6;return t.animate=(c,l)=>{if(r.visible=!Pm(t),!r.visible)return;const h=Math.min(1,l);i.position.y=Math.abs(Math.sin(c*9+a))*.08*h+Math.sin(c*1.5+a)*.015,s.rotation.x=Math.sin(c*.9+a)*.12*(1-h),o.forEach((f,d)=>f.rotation.x=Math.sin(c*9+a+(d%2?Math.PI:0)+(d>1?Math.PI:0))*.5*h)},t}function KS(n){const t=new at;return t.animals=[Lo(n),Lo(n)],t.animals[0].position.x=-.65,t.animals[1].position.set(.65,0,-.35),t.add(...t.animals),t}const _r=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function nl(n,t){const e=new bs(new rs({map:eo(),color:n,transparent:!0,depthWrite:!1,blending:jn}));return e.scale.set(t,t,1),e}function JS(n,t,e){const i=document.createElement("canvas");i.width=128,i.height=256;const s=i.getContext("2d");s.fillStyle=t,s.fillRect(0,0,128,256),s.strokeStyle="#b91c1c",s.lineWidth=12,s.strokeRect(6,6,116,244),s.fillStyle=e,s.font='bold 76px "Pretendard", "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",[...n].forEach((r,a,c)=>s.fillText(r,64,128+(a-(c.length-1)/2)*92));const o=new Jn(i);return o.colorSpace=Ke,o}function QS(){const n=new at,t=kt(0,0),e=[],i=()=>{const I=new at;return I.visible=!1,e.push(I),n.add(I),I},s=(I,C,N,B,F,J=1)=>(C.position.set(N,B,F),C.userData.s=J,C.scale.setScalar(J),I.add(C),C),o=i(),r=new at;r.add(nl("#fff7d6",9),tt(new Jt(.55,16,12),new on({color:"#fffbeb"}),!1)),s(o,r,0,t+9,0);const a=i(),c=new at;for(let I=0;I<4;I++){const C=I/4*Math.PI*2+.4,N=new at;for(const[B,F,J,H]of[[0,0,0,1.3],[1.2,-.2,.2,.95],[-1.2,-.25,-.1,.9],[.3,.5,-.4,.85]]){const nt=tt(new Jt(H,12,9),ct("#ffffff",{emissive:"#e0f2fe",emissiveIntensity:.35}),!1);nt.position.set(B,F,J),N.add(nt)}N.position.set(Math.cos(C)*9,0,Math.sin(C)*9),c.add(N)}Gt(c),s(a,c,0,t+12.5,0);const l=tt(new Ut(.25,1.3,3.6,18,1,!0),new Ve({color:"#7dd3fc",transparent:!0,opacity:.55,side:Qe,depthWrite:!1}),!1);s(a,l,0,t+2.6,0);const h=i(),f=Ae.map(I=>Math.atan2(I.door[1],I.door[0])),d=I=>f.some(C=>Math.abs(Math.atan2(Math.sin(I-C),Math.cos(I-C)))<.22)||Math.abs(Math.atan2(Math.sin(I-Math.PI/2),Math.cos(I-Math.PI/2)))<.2,u=["#f472b6","#facc15","#a78bfa","#fb7185","#ffffff","#fb923c"];for(let I=0;I<40;I++){const C=I/40*Math.PI*2;if(d(C))continue;const N=I%3===0?14.6:13.4+I%2*.9,B=Math.cos(C)*N,F=Math.sin(C)*N,J=new at;if(I%3===0){const H=tt(new Ut(.12,.16,1.2,6),ct("#8b5e34"));H.position.y=.6;const nt=tt(new Jt(.85,10,8),ct(I%2?"#4ade80":"#22c55e"));nt.position.y=1.6,J.add(H,nt)}else{const H=tt(new Ut(.03,.03,.5,4),ct("#16a34a"),!1);H.position.y=.25;const nt=tt(new Jt(.2,8,6),ct(u[I%u.length]),!1);nt.position.y=.55,J.add(H,nt)}Gt(J,{key:`day3|${I%3===0?`tree${I%2}`:`flower${I%u.length}`}`}),s(h,J,B,kt(B,F),F,I%3===0?1:1.3)}const m=i(),v=new at,g=new at;g.add(tt(new Jt(1.2,16,12),new on({color:"#fbbf24"}),!1),nl("#fde68a",6)),g.position.x=7;const p=new at;p.add(tt(new Jt(.85,16,12),new on({color:"#e0e7ff"}),!1),nl("#c7d2fe",3.5)),p.position.x=-7,v.add(g,p),s(m,v,0,t+14,0);const M=i(),w=[];for(let I=0;I<3;I++){const C=tt(new rn(.22,.8,6).rotateZ(-Math.PI/2),ct(["#f97316","#38bdf8","#facc15"][I]));s(M,C,0,t+1,0),w.push(C)}const y=[];for(let I=0;I<6;I++){const C=new at;C.add(tt(new Jt(.22,8,6),ct("#fafaf9"),!1));for(const N of[-1,1]){const B=tt(new Rt(.6,.04,.26),ct("#f5f5f4"),!1);B.position.x=N*.35,C.add(B)}s(M,C,0,t+8,0),y.push(C)}const R=i(),A=[],D=["cow","sheep","rabbit","deer","dog","hen","duck","donkey"];D.forEach((I,C)=>{const N=-Math.PI/2+.75+C/(D.length-1)*(Math.PI*2-1.5),B=Math.cos(N)*7.6,F=Math.sin(N)*7.6,J=Lo(I);J.rotation.y=Math.atan2(-B,-F)+Math.PI,s(R,J,B,kt(B,F),F,J.scale.x),A.push(J)});const z=i(),x=tt(new to(5.4,6.2,48).rotateX(-Math.PI/2),new on({color:"#fcd34d",transparent:!0,opacity:.5,depthWrite:!1}),!1);s(z,x,0,t+.06,0);const S=new Array(7).fill(-99);let P=0;return n.setDay=(I,C=!1)=>{e.forEach((N,B)=>{const F=B<I;F&&!N.visible&&(S[B]=C?-99:P),N.visible=F}),r.visible=I<4},n.update=I=>{P=I,e.forEach((C,N)=>{if(!C.visible)return;const B=os(Math.min(1,(I-S[N])/1.4));C.children.forEach((F,J)=>F.scale.setScalar(Math.max(.001,(F.userData.s??1)*os(Math.min(1,Math.max(0,B*1.6-J/Math.max(1,C.children.length)*.6))))))}),c.rotation.y=I*.05,l.scale.y=(l.userData.s??1)*(.9+Math.sin(I*5)*.08)*Math.min(1,l.scale.x),v.rotation.z=I*.25,w.forEach((C,N)=>{const B=(I*.45+N/3)%1*Math.PI,F=N*2.1+Math.floor(I*.45+N/3)*1.3;C.position.set(Math.cos(F)*(Math.cos(B)*2.4),t+.9+Math.sin(B)*1.6,Math.sin(F)*(Math.cos(B)*2.4)),C.rotation.set(0,-F,Math.cos(B)*.9)}),y.forEach((C,N)=>{const B=I*.5+N/y.length*Math.PI*2;C.position.set(Math.cos(B)*10,t+8+Math.sin(I+N)*.6,Math.sin(B)*10),C.rotation.y=-B,C.children[1].rotation.z=Math.sin(I*10+N)*.5,C.children[2].rotation.z=-Math.sin(I*10+N)*.5}),A.forEach(C=>C.animate(I,0)),x.material.opacity=.35+Math.sin(I*1.5)*.15},n.setDay(0),n}function tw(){const n=new at,[t,e]=vS,i=new at,s=ct("#7c4a26"),o=tt(new Rt(20,1.4,6.4),ct("#5b3418"));o.position.y=.4;const r=tt(new Rt(22,1.6,7.6),s);r.position.y=1.9;const a=tt(new Rt(22.2,.35,7.8),ct("#a16207"));a.position.y=2.85;const c=tt(new Rt(11,2.6,3.6),ct("#b45309"));c.position.set(0,4.1,1.6);const l=tt(Ll(6.6,2.6,1.6),ct("#57534e",{side:Qe}));l.position.set(0,5.4,1.6);const h=tt(new Rt(8,.7,.05),ct("#292524"),!1);h.position.set(0,4.4,-.22),i.add(o,r,a,c,l,h),Gt(i),i.position.set(t,He-.3,e),n.add(i);const f=He-.3+2.7,d=e-17,u=kt(t,d),m=Math.hypot(e-3.8-d,f-u),v=tt(new Rt(2.6,.2,m),ct("#a16207"));v.position.set(t,(f+u)/2,(e-3.8+d)/2),v.rotation.x=-Math.atan2(f-u,e-3.8-d),n.add(v),n.pairs=Om.map(I=>KS(I)),n.add(...n.pairs),n.deck=I=>new O(t-8.4+I*2.8,f,e-1.8),n.resetPair=(I,C)=>{const N=n.pairs[I];if(C)N.position.copy(n.deck(I)),N.rotation.y=Math.PI;else{const[B,F]=Ta[I];N.position.set(B,kt(B,F),F),N.rotation.y=I*1.3}},n.pairs.forEach((I,C)=>n.resetPair(C,!1));const g=900,p=new Float32Array(g*6),M=(I,C)=>I+Math.random()*(C-I);for(let I=0;I<g;I++){const C=M(-35,35),N=M(0,30),B=M(-35,35);p.set([C,N,B,C+.05,N-.9,B],I*6)}const w=new tn;w.setAttribute("position",new _n(p,3));const y=new K0(w,new Au({color:"#c7d2fe",transparent:!0,opacity:.55}));y.frustumCulled=!1,y.visible=!1,n.add(y);const R=new at,A=["#ef4444","#f97316","#facc15","#22c55e","#3b82f6","#6366f1","#a855f7"],D=A.map(I=>new on({color:I,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));A.forEach((I,C)=>{const N=new ue(new Qn(62-C*1.5,.75,6,96,Math.PI),D[C]);R.add(N)}),R.position.set(0,He-8,500),R.visible=!1,n.add(R);let z=-99;const x=new at;x.add(tt(new Jt(.35,10,8),ct("#ffffff"),!1));const S=tt(new Rt(.05,.05,.5),ct("#65a30d"),!1);S.position.set(0,-.05,.45),x.add(S);for(const I of[-1,1]){const C=tt(new Rt(.9,.05,.35),ct("#fafaf9"),!1);C.position.x=I*.5,x.add(C)}x.visible=!1,n.add(x);let P=0;return n.setRain=I=>y.visible=I,n.setRainbow=(I,C=!1)=>{R.visible=x.visible=I,z=C?-99:P},n.update=(I,C,N)=>{if(P=I,i.rotation.z=Math.sin(I*.6)*.012,i.position.y=He-.3+Math.sin(I*.8)*.06,y.visible){y.position.set(N.x,N.y-6,N.z);const B=w.attributes.position,F=B.array,J=26*Math.min(C,.1);for(let H=0;H<g;H++){let nt=F[H*6+1]-J;nt<0&&(nt+=30),F[H*6+1]=nt,F[H*6+4]=nt-.9}B.needsUpdate=!0}if(R.visible){const B=os(Math.min(1,(I-z)/3));D.forEach(J=>J.opacity=.42*B);const F=I*.6;x.position.set(t+Math.cos(F)*7,f+7+Math.sin(I*1.3)*.5,e+Math.sin(F)*7),x.rotation.y=-F,x.children[2].rotation.z=Math.sin(I*9)*.5,x.children[3].rotation.z=-Math.sin(I*9)*.5}},n}function ew(){const n=[[0,0],[.38,0],[.55,.25],[.62,.7],[.55,1.15],[.4,1.35],[.44,1.48],[.4,1.5]].map(([i,s])=>new Dt(i,s)),t=new at;t.add(tt(new Sl(n,16),ct("#a8a29e")));const e=tt(new Qn(.6,.04,6,18).rotateX(Math.PI/2),ct("#78716c"),!1);return e.position.y=.85,t.add(e),Gt(t,{key:"stone-jar"}),t.surface=tt(new Vi(.38,16).rotateX(-Math.PI/2),new Ve({color:"#60a5fa"}),!1),t.surface.position.y=1.4,t.surface.visible=!1,t.add(t.surface),t}function nw(){const n=new at;n.add(tt(new Ut(.28,.22,.4,10),ct("#92400e")));const t=tt(new Vi(.25,10).rotateX(-Math.PI/2),ct("#60a5fa"),!1);t.position.y=.17;const e=tt(new Qn(.27,.02,4,12,Math.PI),ct("#57534e"),!1);return e.position.y=.2,n.add(t,e),Gt(n,{key:"bucket"})}function Bm(){const n=new at;n.add(tt(new Ut(.14,.09,.2,10),ct("#f5f5f4")));const t=tt(new Vi(.12,10).rotateX(-Math.PI/2),ct("#9f1239"),!1);return t.position.y=.09,n.add(t),Gt(n,{key:"cup"})}function iw(){const n=new at,t=wr.map(([y,R])=>{const A=ew();return A.position.set(y,kt(y,R),R+1),n.add(A),A}),e=new Ve({color:"#60a5fa"}),i=new Ve({color:"#881337"});t.forEach(y=>y.surface.material=e);const[s,o]=bS,r=kt(s,o),a=new at;for(const[y,R]of[[-1.1,"#dc2626"],[1.1,"#1d4ed8"]]){const A=tt(new Rt(2.2,.7,1.4),ct(R));A.position.set(y,.35,0),a.add(A)}const c=tt(new Rt(4.6,.12,1.6),ct("#7c2d12"));c.position.y=.76,a.add(c);for(const[y,R]of[[-1.9,"#ef4444"],[1.9,"#3b82f6"]]){const A=tt(new Ut(.08,.08,.6,8),ct(R),!1);A.position.set(y,1.12,-.4);const D=nl("#fdba74",.9);D.position.set(y,1.55,-.4),a.add(A,D)}const l=new at,h=["#b91c1c","#fbbf24","#fef3c7","#16a34a","#f97316"];for(let y=0;y<5;y++){const R=tt(new Ut(.28,.2,.18,10),ct("#f5f5f4"));R.position.set(-1.4+y*.7,.92,.15);const A=tt(new rn(.22,.35,8),ct(h[y]));A.position.set(-1.4+y*.7,1.15,.15),l.add(R,A)}for(const y of[-.5,.5]){const R=Bm();R.position.set(y,.92,-.35),l.add(R)}Gt(a),Gt(l),l.visible=!1,a.add(l),a.position.set(s,r,o),n.add(a);const f={top:"#15803d",bottom:"#dc2626",accent:"#facc15",skin:"#f6d7bf",hair:"#1f2937"},d={top:"#1e40af",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#f1cfb1",hair:"#111827"},u=Ln("hanbok",f),m=Ln("hanbok",d);u.position.set(s-.9,r,o-1.6),m.position.set(s+.9,r,o-1.6),(y=>{for(const R of[-1,1]){const A=tt(new Vi(.09,10),new on({color:"#ef4444"}),!1);A.position.set(R*.2,.05,.43),y.head.add(A)}})(u);const g=[2,5,7].map((y,R)=>{const A=qn[y%qn.length],D=Ln(A.kind,A.palette);return D.position.set(s-3.4+R*3.4+0,r,o+(R===1?-3.2:1.6)),D.rotation.y=R===1?0:Math.PI,R!==1&&(D.position.x=s+(R===0?-3.2:3.2)),D}),p=qn[3%qn.length],M=Ln(p.kind,p.palette);M.position.set(Qc[0]+.8,kt(...Qc),Qc[1]),M.rotation.y=-Math.PI/2,n.add(u,m,M,...g);let w=!1;return n.setFilled=(y,R)=>t[y].surface.visible=R,n.setWine=y=>t.forEach(R=>R.surface.material=y?i:e),n.setFeast=y=>{w=y,l.visible=y},n.update=y=>{_r(u,y,w&&Math.sin(y*.6)>.4?2:0),_r(m,y+1,w&&Math.sin(y*.6+1)>.4?2:0),_r(M,y+2,w&&Math.sin(y*.8)>.7?1:0),g.forEach((R,A)=>_r(R,y+A*1.7,w&&Math.sin(y*.7+A*2)>.5?1:0))},n}function sw(){const n=new at,t=qn[1%qn.length],e=Ln("hanbok",{...t.palette,top:"#d6d3d1",bottom:"#a8a29e"}),i=tt(new Qn(.42,.07,6,18).rotateX(Math.PI/2),ct("#ffffff"),!1);i.position.y=.12,e.head.add(i),n.add(e),n.donkey=Lo("donkey");const s=tt(new Rt(.9,.18,1),ct("#b91c1c"));s.position.y=1.32,n.donkey.add(s),n.add(n.donkey);const o=[0,4].map(p=>{const M=qn[p%qn.length],w=Ln(M.kind,M.palette);return w.visible=!1,n.add(w),w});let r=-99;const[a,c]=wS,l=kt(a,c),h=tt(new Ut(.08,.1,4.6,6),ct("#6b4a32"));h.position.set(a+4.5,l+2.3,c);const f=tt(new gn(1.1,2.2),new Ve({map:JS(_("주막"),"#fafaf9","#1c1917"),side:Qe}),!1);f.position.set(a+4.5+.65,l+3.3,c),f.rotation.y=Math.PI/2;const d=tt(new Rt(3.2,.45,2),ct("#a16207"));d.position.set(a-5,l+.22,c-1.5),n.add(h,f,d);const u=qn[6%qn.length],m=Ln(u.kind==="robot"?"hanbok":u.kind,{...u.palette,top:"#fef3c7",bottom:"#78716c"});m.position.set(a,l,c),m.rotation.y=Math.PI,n.add(m);let v="lying",g=0;return n.setStage=p=>{if(v=p,i.visible=p!=="lying",e.rotation.set(0,0,0),p==="lying"||p==="bandaged"){const[M,w]=tu,y=kt(M,w);e.position.set(M,y+(p==="lying"?.35:-.25),w),p==="lying"?e.rotation.set(-Math.PI/2,0,.3):e.rotation.y=-.6}p==="inn"&&(e.position.set(d.position.x,l+.1,d.position.z),e.rotation.y=Math.PI,n.donkey.position.set(h.position.x+1.2,l,c+1.5),n.donkey.rotation.y=-Math.PI/2,g=1),n.donkey.visible=p==="riding"||p==="inn"},n.startPassers=()=>r=-1,n.setStage("lying"),n.update=(p,M,w,y)=>{r===-1&&(r=p),o.forEach((R,A)=>{const D=(p-r-A*1.2)/13;if(R.visible=D>0&&D<1,!R.visible)return;const z=444+D*86;R.position.set(-4+A*.8,kt(-4,z),z),R.rotation.y=0,_r(R,p,0,4)}),M&&v!=="inn"?(n.donkey.visible=!0,n.donkey.position.set(M[0],kt(M[0],M[1]),M[1]),n.donkey.rotation.y=w,n.donkey.animate(p,y)):n.donkey.animate(p,0),v==="riding"&&(e.position.copy(n.donkey.position).add(new O(0,1.05,0)),e.rotation.set(0,n.donkey.rotation.y,0)),e.animate(p,{speed:0,grounded:!0,emote:g&&Math.sin(p*.7)>.6?1:0,riding:v==="riding"||v==="bandaged"||v==="inn",landed:9}),_r(m,p+3,v==="inn"&&Math.sin(p*.5)>.7?1:0)},n}const ka=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function Fa(n){const t=qn[n%6];return Ln(t.kind,t.palette)}function vs(n,t,e=1){const i=new bs(new rs({map:eo(),color:n,transparent:!0,opacity:e,depthWrite:!1,blending:jn}));return i.scale.set(t,t,1),i}const ow=new Nr({color:"#3a7ba6",emissive:"#143a57",shininess:70,specular:"#9fc7e6"}),rw=new Ve({color:"#e0f2fe",emissive:"#5b7f97"});function Hm(n){const t=new at,e=tt(new Jt(1,16,10),ow,!1);e.scale.set(1.5*n,.95*n,4.6*n);const i=tt(new Jt(1,12,6),rw,!1);return i.scale.set(.34*n,.13*n,2.3*n),i.position.set(.25*n,.88*n,0),t.add(e,i),t}const f0=606.6;function aw(){const n=new at,[t,e]=[13,590],i=kt(t,e),s=ct("#8a6748");for(const[M,w,y]of tl){const R=M-t,A=y-e,D=Math.hypot(R,A)+.5,z=tt(new Ut(.3,.42,D,7).rotateX(Math.PI/2).translate(0,0,D/2),s);z.position.set(t,i+w-.42,e),z.rotation.y=Math.atan2(R,A);const x=tt(new Ut(.75,.6,.24,9),ct("#a17c56"));x.position.set(M,i+w-.12,y),n.add(z,x)}Gt(n);const o=new at,a=[...Co.slice(0,3),[14.3,601.4],[22,603.2],[Co[3][0],Co[3][1]]].map(([M,w],y)=>{const R=Fa(y);return R.scale.setScalar(1.25),R.position.set(M,kt(M,w),w),o.add(R),R}),c=Array.from({length:6},(M,w)=>{const y=Fa(w+2),R=Dl();return R.position.set(.35,.85,.2),y.add(R),o.add(y),{c:y,stop:9.5+Math.floor(w/2)*5+w%2*1.2,z:f0+(w%2?1.3:-.7)}}),l=new at,h=vs("#fff3c4",5.5);h.position.y=2;const f=vs("#fbbf24",13,.45);f.position.y=2.2,l.add(f,h),o.add(l),n.add(o);const d=new at,u=tt(new Rt(2.6,.14,1.1),ct("#9a3412"));u.position.y=.5,d.add(u);for(const M of[-1.1,1.1]){const w=tt(new Rt(.16,.45,.9),ct("#7c2d12"));w.position.set(M,.22,0),d.add(w)}for(let M=0;M<5;M++){const w=tt(new Jt(.22,10,6),ct(["#fef3c7","#fecaca","#bbf7d0","#fde68a","#fed7aa"][M]));w.scale.y=.5,w.position.set(-1+M*.5,.64,M%2?.2:-.2),d.add(w)}Gt(d),d.position.set(ar[0],kt(...ar),ar[1]-1.1),n.add(d);const m=ct("#eab308",{emissive:"#a16207",emissiveIntensity:.35}),v=Co.map(([M,w])=>{const y=new at;for(let R=0;R<4;R++){const A=tt(new Ut(.3,.3,.09,14),m);A.position.set(R%2*.12,.06+R*.1,R%3*.05),y.add(A)}return Gt(y,{key:"coin-pile"}),y.position.set(M+.7,kt(M,w),w+.5),y.visible=!1,n.add(y),y});let g="before",p=0;return n.setActive=M=>o.visible=M,n.setRepaid=(M,w)=>v[M].visible=w,n.setStage=M=>{g=M,M==="before"&&(p=0),(M==="stopped"||M==="home")&&(p=1),d.visible=M==="home"},n.setActive(!1),n.setStage("before"),n.update=(M,w)=>{if(!o.visible)return;g==="passing"&&(p=Math.min(1,p+w/9));const y=g==="passing"&&p<1;c.forEach(({c:z,stop:x,z:S},P)=>{const I=x+(1-p)*48;z.visible=g!=="before",z.position.set(I,kt(I,S),S),z.rotation.y=y?-Math.PI/2:Math.PI,ka(z,M+P*.4,!y&&Math.sin(M*.8+P)>.6?1:0,y?5:0)}),l.visible=g!=="before";const R=g==="home"?ar[0]+1.8:17+(1-p)*48,A=g==="home"?ar[1]+.4:f0,D=1-Math.exp(-w*3);y?l.position.set(R,kt(R,A),A):l.position.lerp(new O(R,kt(R,A),A),D),h.scale.setScalar(5.5+Math.sin(M*2.4)*.4),a.forEach((z,x)=>{const S=x<3?v[x].visible:x===5?v[3].visible:!1,P=g==="before"||g==="passing";z.rotation.y=P?0:Math.PI,ka(z,M+x*1.3,S||g==="passing"&&Math.sin(M*1.2+x)>.5?1:0)})},n}function lu(n,t=1){const e=new at,i=new Ha;i.moveTo(-3,1.1),i.quadraticCurveTo(.5,1.7,4.2,0),i.quadraticCurveTo(.5,-1.7,-3,-1.1),i.closePath();const s=tt(new Va(i,{depth:1.1,bevelEnabled:!1}).rotateX(-Math.PI/2),ct(n));s.position.y=-.35;const o=tt(new Tl(i).rotateX(-Math.PI/2),ct("#e7d3b0"));o.scale.set(.88,1,.8),o.position.y=.77;const r=tt(new Ut(.1,.13,6,7),ct("#6b4a32"));r.position.set(.2,3.7,0);const a=tt(new gn(2.6,3.4,6,1),ct("#fdf6e3",{side:Qe})),c=a.geometry.attributes.position;for(let l=0;l<c.count;l++)c.setZ(l,.45*Math.cos(c.getX(l)/2.6*Math.PI));return a.geometry.computeVertexNormals(),a.rotation.y=Math.PI/2,a.position.set(.35,4.3,0),e.add(s,o,r,a),Gt(e),e.scale.setScalar(t),e}function cw(){const n=new at,t=lu("#0e7490");t.position.set(nu[0]-12,He,nu[1]+2),t.rotation.y=Math.PI,n.add(t);const e=new at,i=lu("#0e7490");i.position.set(iu[0]+5,He,iu[1]),i.rotation.y=Math.PI;const s=[0,5].map((p,M)=>{const w=Fa(p);return w.position.set(-1.4+M*2.6,.77,M?.35:-.3),w.rotation.y=Math.PI/2,w.scale.setScalar(.85),i.add(w),w}),o=Dl();o.position.set(.3,.9,.2),s[1].add(o),e.add(i);const r=new at,a=vs("#ffffff",8),c=vs("#fde68a",17,.4);a.position.y=3.4,c.position.y=5;const l=new ue(new gn(22,22).rotateX(-Math.PI/2),new on({map:eo(),color:"#fff1c2",transparent:!0,opacity:.55,depthWrite:!1,blending:jn}));l.position.y=.06;const h=new ue(new Ut(.7,1.5,9,18,1,!0),new on({color:"#fff7d6",transparent:!0,opacity:.12,side:Qe,depthWrite:!1,blending:jn}));h.position.y=4.2,r.add(l,c,a,h),r.position.set($s[0]-2.5,He,$s[1]),e.add(r);const f=Array.from({length:22},(p,M)=>{const w=new ue(new gn(1.7,.5).rotateX(-Math.PI/2),new on({color:"#fde68a",transparent:!0,opacity:.5,depthWrite:!1}));return w.position.set($s[0]+3+M*2.8,He+.07,$s[1]+Math.sin(M*2.3)*.9),e.add(w),w}),d=Array.from({length:26},(p,M)=>{const w=Hm(.9+M%3*.2),y=M%2?1:-1;return w.position.set(-250+M%13*7.2+M%3,He,668+y*(8.5+M*7%5*4)),e.add(w),w}),u=[0,1].map(()=>{const p=new ue(new to(.75,.9,28).rotateX(-Math.PI/2),new on({color:"#e0f2fe",transparent:!0,depthWrite:!1}));return e.add(p),p});e.traverse(p=>{const M=p.material;M!=null&&M.transparent&&(p.renderOrder=2)}),n.add(e);let m=0,v=0,g=!1;return n.setActive=p=>{t.visible=p&&!g,e.visible=p&&g},n.setStage=p=>{g=p!=="shore",v=p==="calm"?1:0,p!=="calm"&&(m=0),n.setActive(!0)},n.setStage("shore"),n.update=(p,M,w,y)=>{if(t.position.y=He+Math.sin(p*1.2)*.1,!e.visible)return;m+=(v-m)*Math.min(1,M*1.2);const R=1-.85*m;i.position.y=He+Math.sin(p*1.6)*.28*R,i.rotation.x=Math.sin(p*1.3)*.14*R,s.forEach((A,D)=>ka(A,p+D,m>.5?1:0)),a.scale.setScalar(7.4+Math.sin(p*2)*.4),h.scale.x=h.scale.z=1+Math.sin(p*1.7)*.07,f.forEach((A,D)=>{A.material.opacity=.22+.3*(.5+.5*Math.sin(p*3-D*.7))+m*.2,A.scale.x=.7+.4*Math.sin(p*2+D)}),d.forEach((A,D)=>{const z=.5+.5*Math.sin(p*1.5+D*1.9);A.scale.y=Math.max(.02,(.25+z*1.15)*R),A.position.y=He-.35*(1-z)}),u.forEach((A,D)=>{const z=(p*.8+D*.5)%1;A.position.set(w.x,He+.09,w.z),A.scale.setScalar(.7+z*(1.6+y*1.6)),A.material.opacity=(1-z)*(.55+y*.4)})},n}function lw(){const n=new at,t=ct("#3f6f94"),e=ct("#dbe7ee"),i=tt(new Jt(1,26,18),t);i.scale.set(9.5,4.6,4.8);const s=tt(new Jt(1,22,12,0,Math.PI*2,Math.PI/2,Math.PI/2),e);s.scale.set(9.2,4.75,4.6),s.position.set(-.4,.15,0);const o=tt(new Jt(1,20,14),new on({color:"#3b0d1c"}),!1);o.scale.set(1.5,2.1,3),o.position.set(-8.3,.9,0);const r=tt(new Qn(1,.13,8,30).rotateY(Math.PI/2),e,!1);r.scale.set(1,2.3,3.2),r.position.set(-8.6,.9,0),n.add(i,s,o,r);for(const a of[-1,1]){const c=tt(new Jt(.75,14,10),ct("#ffffff"),!1);c.position.set(-6.1,2.7,a*3.15);const l=tt(new Jt(.4,12,8),new on({color:"#111827"}),!1);l.position.set(-6.55,2.8,a*3.6);const h=tt(new rn(1.5,4.4,5),t);h.scale.z=.3,h.position.set(-1.5,-.2,a*5.4),h.rotation.x=a*1.9,n.add(c,l,h)}n.tail=new at,Gt(n);for(const a of[-1,1]){const c=tt(new rn(1.6,5.4,5),t);c.scale.z=.35,c.rotation.set(a*.95,0,-.95),c.position.set(2,1.4,a*1.9),n.tail.add(c)}return Gt(n.tail),n.tail.position.set(8.6,.8,0),n.add(n.tail),n}function hw(){const n=new at,t=lu("#7c2d12",1.15);t.position.set(ga[0]+12.5,He,ga[1]+2),n.add(t);const{ship:e,belly:i}=Xs,s=new at,o=ct("#8b5a34"),r=new Ha;r.moveTo(-8.4,2.9),r.lineTo(4,3.3),r.quadraticCurveTo(8,2.6,9.6,0),r.quadraticCurveTo(8,-2.6,4,-3.3),r.lineTo(-8.4,-2.9),r.closePath();const a=tt(new Va(r,{depth:2.6,bevelEnabled:!1}).rotateX(-Math.PI/2),o);a.position.y=e.y-2.65;const c=tt(new Tl(r).rotateX(-Math.PI/2),ct("#d9b98a"));c.position.y=e.y,s.add(a,c);for(let $=0;$<9;$++){const ht=tt(new Rt(.07,.02,5.6),ct("#b48d5c"),!1);ht.position.set(-7.6+$*1.55,e.y+.01,0),s.add(ht)}for(const $ of[-1,1]){const ht=tt(new Rt(12.4,.16,.16),o);ht.position.set(-2.2,e.y+.95,$*3.05),ht.rotation.y=$*-.03,s.add(ht);for(let et=0;et<6;et++){const pt=tt(new Rt(.14,.95,.14),o);pt.position.set(-8.2+et*2.4,e.y+.47,$*(2.9+et*.07)),s.add(pt)}}const l=tt(new Ut(.16,.22,10,8),ct("#6b4a32"));l.position.set(1.4,e.y+5,-2.5);const h=tt(new Ut(.3,.3,4.6,8).rotateZ(Math.PI/2),ct("#f5ead0"));h.position.set(1.4,e.y+8.6,-2.5),s.add(l),Gt(s),s.add(h);const f=[2,1].map(($,ht)=>{const et=Fa($);return et.position.set(-5.2,e.y,ht?1.9:-1.9),et.rotation.y=Math.PI/2,s.add(et),et});s.position.set(e.x,0,e.z);const d=lw(),u=Array.from({length:22},($,ht)=>{const et=Hm(1.4+ht%3*.35),pt=ht/22*Math.PI*2,Z=15+ht*5%4*6;return et.position.set(e.x+Math.cos(pt)*Z*1.2,He,e.z+Math.sin(pt)*Z),et.rotation.y=.3*Math.sin(ht),et}),m=new at;m.add(s,...u),n.add(m,d);const v=new at,g=new Ve({color:"#8f3f58",emissive:"#4a1a2c",emissiveIntensity:.9,side:ri}),p=9,M=36,w=tt(new Ut(p,p,M,26,1,!0).rotateZ(Math.PI/2),g,!1);v.add(w);for(const $ of[-1,1]){const ht=tt(new Jt(p,26,16),g,!1);ht.position.x=$*(M/2),v.add(ht)}v.children.slice(1).forEach(($,ht)=>{const et=ht?1:-1;$.geometry.dispose(),$.geometry=new Jt(p,26,12,0,Math.PI*2,0,Math.PI/2).rotateZ(-et*(Math.PI/2))}),v.name="belly";const y=4;v.position.set(i.x,i.y+y,i.z);const R=new at,A=ct("#e7c3b4",{emissive:"#5b3a35",emissiveIntensity:.8});for(let $=0;$<7;$++){const ht=tt(new Qn(p-.25,.32,7,34,Math.PI*1.3).rotateZ(-Math.PI*.15).rotateY(Math.PI/2),A,!1);ht.position.set(-18+$*6,y,0),R.add(ht)}const D=tt(new gn(M+13,16.2).rotateX(-Math.PI/2),ct("#7a3349",{emissive:"#3b1523",emissiveIntensity:.9}),!1);D.position.y=0,R.add(D);for(let $=0;$<9;$++){const ht=tt(new Vi(.9+$%3*.5,18).rotateX(-Math.PI/2),new Nr({color:"#4a7fa0",emissive:"#16303f",shininess:90,transparent:!0,opacity:.75}),!1);ht.position.set(-17+$*4.2,.02,Math.sin($*2.1)*5.4),R.add(ht)}const z=tt(new Ut(.75,.75,1.7,12).rotateX(Math.PI/2),ct("#a16207",{emissive:"#3f2606",emissiveIntensity:.6}));z.position.set(-9.5,.75,-5.4);const x=tt(new Rt(4,.12,.3),ct("#d6b27a",{emissive:"#4a3820",emissiveIntensity:.6}));x.position.set(3.5,.12,4.9),x.rotation.y=.5,R.add(z,x),Gt(R),R.position.set(i.x,i.y,i.z);const S=Vu.map(([$,ht])=>{const et=ht>i.z?1:-1,pt=new at,Z=tt(new Ut(.09,.12,2.6,7),ct("#6b4a32",{emissive:"#2a1c12",emissiveIntensity:.8}),!1);Z.position.y=1.3;const lt=ct("#6b7280",{emissive:"#1f2937",emissiveIntensity:.6}),wt=ct("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.3}),Q=tt(new Ut(.42,.42,.85,12),lt,!1);Q.position.y=2.7;const gt=vs("#ffb347",9,.8);gt.position.y=2.7,gt.visible=!1;const Lt=new ue(new Vi(4.2,28).rotateX(-Math.PI/2),new on({map:eo(),color:"#f59e0b",transparent:!0,opacity:.55,depthWrite:!1,blending:jn}));return Lt.position.set(0,.05,-et*.9),Lt.visible=!1,pt.add(Z,Q,gt,Lt),pt.position.set($-i.x,0,ht-i.z+et*1.1),R.add(pt),{shade:Q,off:lt,on:wt,shine:gt,pool:Lt}}),P=new at,I=vs("#fff3c4",4),C=vs("#fbbf24",12,.5);P.add(C,I),P.position.set(Nm[0]-i.x+3,2.4,0),R.add(P),n.add(v,R);const N=new at,B=Array.from({length:5},($,ht)=>{const et=Fa(ht+1),pt=Math.PI*(.62+ht*.19),Z=xa[0]+Math.cos(pt)*4.6,lt=xa[1]+Math.sin(pt)*2.9*(ht%2?-1:1);return et.position.set(Z,kt(Z,lt),lt),et.rotation.y=Math.atan2(xa[0]-Z,xa[1]-lt),N.add(et),et});n.add(N);let F="pier",J=!1,H=0;const nt=()=>{t.visible=J&&F==="pier",m.visible=J&&F==="storm",d.visible=J&&(F==="storm"||F==="ashore"),v.visible=R.visible=J&&F==="belly",N.visible=J&&(F==="ashore"||F==="city")};return n.setActive=$=>{J=$,nt()},n.setStage=$=>{F=$,H=0,($==="pier"||$==="storm")&&S.forEach((ht,et)=>n.setLamp(et,!1)),nt()},n.setLamp=($,ht)=>{const et=S[$];et.shade.material=ht?et.on:et.off,et.shine.visible=et.pool.visible=ht},n.setActive(!1),n.update=($,ht)=>{if(J){if(F==="pier"&&(t.position.y=He+Math.sin($*1.2)*.12),F==="storm"&&(H=Math.min(1,H+ht/3.5),d.position.set(e.x+20,He-6*(1-os(H))+.6+Math.sin($*1.1)*.35,e.z),d.rotation.set(0,0,0),h.rotation.z=Math.sin($*2.3)*.08,f.forEach((et,pt)=>ka(et,$+pt*.7,1)),u.forEach((et,pt)=>{const Z=.5+.5*Math.sin($*1.9+pt*2.1);et.scale.y=.3+Z*1.1,et.position.y=He-.5*(1-Z)})),F==="ashore"&&(H=Math.min(1,H+ht/14),d.position.set(ga[0]+26+H*60,He+.3-H*5+Math.sin($*1.4)*.3,ga[1]-4),d.rotation.y=Math.min(1,H*5)*Math.PI),d.tail.rotation.z=Math.sin($*2)*.25,v.visible){const et=1+Math.sin($*1.3)*.015;v.scale.set(1,et,et),I.scale.setScalar(4+Math.sin($*2.6)*.6),S.forEach((pt,Z)=>pt.shine.visible&&pt.shine.scale.setScalar(9+Math.sin($*5+Z*2)*.5))}N.visible&&B.forEach((et,pt)=>ka(et,$+pt*.9,F==="city"||Math.sin($*.7+pt)>.7?1:0))}},n}const xl=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function hu(n){const t=qn[n%6],e=Ln(t.kind,t.palette);return e.scale.setScalar(1.2),e}function Vm(n,t,e,i,s=3.4){const o=t[0]-n.position.x,r=t[1]-n.position.z,a=Math.hypot(o,r);if(a<.1)return!1;const c=Math.min(a,s*i);return n.position.x+=o/a*c,n.position.z+=r/a*c,n.position.y=kt(n.position.x,n.position.z),n.rotation.y=Math.atan2(o,r),xl(n,e,0,s),!0}const Oa=(n,[t,e])=>n.position.set(t,kt(t,e),e),hi=(n,t)=>(Math.sin(n*127.1+t*311.7)*43758.5453%1+1)%1;function fw(n,t,e,i){const s=new to(.01,e,28,4).rotateX(-Math.PI/2),o=s.attributes.position;for(let a=0;a<o.count;a++)o.setY(a,kt(n+o.getX(a),t+o.getZ(a))+.07);s.computeVertexNormals();const r=tt(s,ct(i),!1);return r.position.set(n,0,t),r}function hr(n,t,e,i){const s=new Ve({color:"#4d9a45"}),o=new Ve({color:"#7cb342"}),r=new un(new rn(.09,1,5).translate(0,.5,0),s,t.length),a=new un(new Jt(.15,6,5).scale(1,2.1,1),o,t.length),c=[s.color.clone(),o.color.clone()],l=[new ne(i).multiplyScalar(.85),new ne(i)];r.castShadow=a.castShadow=!0,n.add(r,a);const h=new Set,f=new ye,d=new ws,u=new Li,m=new O,v=new O;let g="";const p={set(M,w,y=0){const R=`${M.toFixed(3)}|${w.toFixed(2)}|${y.toFixed(2)}|${h.size}`;if(R!==g){g=R,r.visible=M>.01,a.visible=M>.55,s.color.copy(c[0]).lerp(l[0],w),o.color.copy(c[1]).lerp(l[1],w),t.forEach(([A,D],z)=>{const x=h.has(z)?.12:Math.max(.001,M*e*(.8+hi(z,5)*.4));u.set(y*(.9+hi(z,6)*.5)+(hi(z,7)-.5)*.16,hi(z,8)*6,(hi(z,9)-.5)*.16),d.setFromEuler(u),m.set(A,kt(A,D)+.05,D),r.setMatrixAt(z,f.compose(m,d,v.set(1,x,1)));const S=new O(0,x,0).applyQuaternion(d).add(m),P=h.has(z)?.001:Math.max(.001,(M-.5)*2);a.setMatrixAt(z,f.compose(S,d,v.set(P,P,P)))});for(const A of[r,a])A.instanceMatrix.needsUpdate=!0,A.computeBoundingSphere()}},setCut(M,w=!1){M||h.clear(),t.forEach(([y,R],A)=>(w||M&&Math.hypot(M[0]-y,M[1]-R)<2.2)&&h.add(A)),g=""}};return p.set(0,0),p}function uw(){const n=new at,t=tt(new Jt(.2,8,6),ct("#57534e"));t.scale.set(.8,.85,1.4),t.position.y=.26;const e=tt(new Jt(.13,8,6),ct("#44403c"));e.position.set(0,.42,.24);const i=tt(new rn(.05,.16,5).rotateX(Math.PI/2),ct("#f59e0b"));i.position.set(0,.41,.42);const s=tt(new Rt(.16,.04,.3),ct("#292524"));return s.position.set(0,.3,-.36),n.add(t,e,i,s),Gt(n,{key:"field-bird"})}function dw(){const n=new at,t=new at,e={path:"#d6c3a0",rock:"#b8b0a3",thorn:"#8a7a52",good:"#6b4a2f"},i=su+.6,s=(g,p,M,w=i-1)=>Array.from({length:p},(y,R)=>{const A=R*2.39996+M,D=w*Math.sqrt((R+.6)/p);return[g[0]+Math.cos(A)*D,g[1]+Math.sin(A)*D]});for(const g of $n){const[p,M]=g.at;if(t.add(fw(p,M,i,e[g.key])),g.key==="path")for(let w=0;w<10;w++){const[y,R]=[p-4+w*.9,M+(w%2?.35:-.35)],A=tt(new Vi(.22,8).rotateX(-Math.PI/2),ct("#bfa77d"),!1);A.scale.x=1.5,A.position.set(y,kt(y,R)+.1,R),t.add(A)}if(g.key==="rock"&&s(g.at,26,1.1,i-.4).forEach(([w,y],R)=>{const A=.22+hi(R,1)*.4,D=tt(new Pu(A,0),ct(R%3?"#8d8880":"#a8a29e"));D.position.set(w,kt(w,y)+A*.45,y),D.rotation.set(R,R*2,0),t.add(D)}),g.key==="good")for(let w=-3;w<=3;w++){const y=Math.sqrt(Math.max(0,(i-.5)**2-(w*1.25)**2))*2,R=tt(new Ut(.2,.2,y,6).rotateZ(Math.PI/2),ct("#59391f"),!1);R.position.set(p,kt(p,M+w*1.25)+.02,M+w*1.25),t.add(R)}}Gt(t),n.add(t);const o=new at,[r,a]=$n.find(g=>g.key==="thorn").at;s([0,0],34,.4,i-.5).forEach(([g,p],M)=>{for(let w=0;w<3;w++){const y=tt(new rn(.09,1.2,4).translate(0,.6,0),ct(M%2?"#3f5d2a":"#55652f"));y.position.set(g,kt(r+g,a+p),p),y.rotation.set((hi(M,w)-.5)*1.8,0,(hi(w,M)-.5)*1.8),o.add(y)}}),Gt(o),o.position.set(r,0,a),n.add(o);const c={path:hr(n,s($n[0].at,14,2),.3,"#d6b25e"),rock:hr(n,s($n[1].at,18,2),.8,"#a98a4f"),good:hr(n,s(Aa.at,26,2),1.5,"#e8b93a"),thorn:hr(n,s($n[3].at,18,2),1,"#8a8a4a")},l=hr(n,s(Aa.at,80,4),1.6,"#eec04a"),h=new at;for(const[g,p]of s($n[0].at,24,3,i-1.6)){const M=tt(new Jt(.09,6,4),ct("#e9c46a"),!1);M.position.set(g,kt(g,p)+.12,p),h.add(M)}Gt(h),n.add(h);const f=Array.from({length:4},()=>uw());n.add(...f);const d=ou.map(g=>{const p=new at;for(let w=0;w<9;w++){const y=tt(new Ut(.05,.05,1.5,5).translate(0,.75,0),ct("#e3b341"));y.rotation.set((hi(w,3)-.5)*.6,0,(hi(w,4)-.5)*.6),p.add(y)}const M=tt(new Ut(.26,.26,.16,10),ct("#b45309"));return M.position.y=.72,p.add(M),Gt(p,{key:"sheaf"}),Oa(p,g),n.add(p),p}),u={path:-1,rock:-1,thorn:-1,good:-1};let m=-1;n.reset=g=>{for(const p of $n)u[p.key]=g?99:-1;m=g?99:-1,l.setCut(null),c.good.setCut(null),d.forEach(p=>p.visible=!1)},n.sow=g=>{const p=$n.find(M=>M.at===g);p&&u[p.key]<0&&(u[p.key]=0)},n.ripen=()=>m=0,n.reap=g=>{const p=ou.indexOf(g);p<0||(d[p].visible=!0,l.setCut(g),c.good.setCut(g))},n.reset(!1);const v=(g,p,M)=>os(Math.min(1,Math.max(0,(g-p)/M)));return n.update=(g,p)=>{for(const S of $n)u[S.key]>=0&&(u[S.key]+=p);m>=0&&(m+=p);const M=u.path;h.visible=M>=0&&M<3.4;const[w,y]=$n[0].at;f.forEach((S,P)=>{const I=v(M,.8+P*.15,1),C=v(M,4+P*.12,1.3);if(S.visible=M>.8&&C<1,!S.visible)return;const N=P*1.7+.4,B=(1-I)*9+C*14,F=w+Math.cos(N)*(1.7+B),J=y+Math.sin(N)*(1.7+B);S.position.set(F,kt(w,y)+.1+(1-I)*6+C*8,J),S.rotation.set(I===1&&C===0?Math.max(0,Math.sin(g*9+P))*.7:0,-N-Math.PI/2+(C?Math.PI:0),0)}),c.path.set(0,0);const R=u.rock;c.rock.set(v(R,.2,1.4),v(R,2.4,1.6),v(R,2.8,1.8)*1.1);const A=u.thorn;c.thorn.set(v(A,.4,2)*.6*(1-.35*v(A,3,2)),v(A,3,2),v(A,3,2)*.5),o.scale.y=.55+1.1*v(A,1.2,3.2);const D=v(u.good,.6,5),z=v(m,.2,3),x=v(m,1.6,2.6);c.good.set(D*(.5+.5*z),x),l.set(z,x)},n}const Po=1.35,fu=n=>6.6-n*.62;function pw(n){const t=fu(n),e=new at,i=tt(new Rt(t,Po-.08,t),ct(n%2?"#c9774a":"#b9653c"));i.position.y=Po/2,e.add(i);for(const o of[.36,.72,1.08]){const r=tt(new Rt(t+.04,.05,t+.04),ct("#8a4526"),!1);r.position.y=o,e.add(r)}for(const o of[0,1,2,3]){const r=Math.round(t/1.3);for(let a=0;a<r;a++){const c=tt(new Rt(.05,.32,.05),ct("#8a4526"),!1),l=(a+.5-r/2)*1.3,[h,f]=o<2?[l,(o?1:-1)*t*.502]:[(o===2?1:-1)*t*.502,l];c.position.set(h,[.2,.54,.9][a%3],f),e.add(c)}}const s=tt(new Rt(t+.22,.12,t+.22),ct("#e2b48b"));return s.position.y=Po-.06,e.add(s),Gt(e,{key:`babel-${n}`})}function mw(){const n=new at,t=kt(...cr),e=new at;e.position.set(cr[0],t,cr[1]),n.add(e);const i=tt(new Rt(9.5,.9,9.5),ct("#d6c6a8"));i.position.y=.05;const s=new at;s.add(i);for(let C=0;C<24;C++){const N=tt(new Rt(.8,.36,.42),ct(C%3?"#c06a3e":"#a95730"));N.position.set(7+C%4*.86,.2+Math.floor(C/8)*.38,2+Math.floor(C/4)%2*.5),s.add(N)}const o=tt(new Jt(1.5,14,8,0,Math.PI*2,0,Math.PI/2),ct("#a8623c"));o.position.set(-8,0,2);const r=tt(new Ut(.55,.55,.3,12).rotateX(Math.PI/2),ct("#3b1d10"),!1);r.position.set(-8,.45,3.35),s.add(o,r);const a=tt(new Rt(.5,17,.5),ct("#7c5a3a"));a.position.set(-5.8,8.2,-1),s.add(a),Gt(s),e.add(s);const c=Array.from({length:gs},(C,N)=>{const B=pw(N);return e.add(B),B}),l=C=>.5+C*Po;let h=0,f=[];const d=()=>c.forEach((C,N)=>{C.visible=N<h,C.position.set(f[N]??0,l(N),0),C.rotation.set(0,0,0)}),u=new at,m=tt(new Rt(12,.36,.36),ct("#8b6843"));m.position.set(-.4,0,-1);const v=tt(new Rt(.2,.2,1.4),ct("#8b6843"));v.position.set(0,0,-.4),u.add(Gt(new at().add(m))),e.add(u);const g=new at;g.add(v);const p=tt(new Ut(.05,.05,2,6),ct("#d6c6a8"),!1);p.position.y=-1,g.add(p),u.add(g);const M=new ue(new Rt(1,Po-.1,1),new Ve({color:"#c9774a"}));M.castShadow=!0,M.position.y=-2-Po/2,g.add(M);const w=new ne("#c9774a"),y=new ne("#4ade80"),R=new at;n.add(R);const A=[[-157,410.5],[-143.5,410],[-155,413],[-145,413.5],[-160,405],[-140,405]],D=A.map((C,N)=>{const B=hu(N);return Oa(B,C),R.add(B),B}),z=C=>{const{at:N}=Tr[C%3];return[N[0]+(C<3?-.9:.9),N[1]-1.6]};let x=!1,S=null,P=l(0)+4.4;n.setActive=C=>{R.visible=u.visible=C},n.reset=C=>{h=C?gs:0,f=C?[.1,-.25,.2,-.1,.35,.1]:[],x=!1,S=null,P=l(h)+4.4,D.forEach((N,B)=>{Oa(N,A[B]),N.rotation.y=Math.atan2(cr[0]-A[B][0],cr[1]-A[B][1])}),d()},n.aim=(C,N)=>{g.position.x=C,M.material.color.copy(N?y:w)},n.drop=(C,N)=>{const B=c[h];B&&(S={f:B,t:0,from:u.position.y-2-Po,x:C,landed:N,y0:l(h)},B.visible=!0,N&&(f[h]=C*.4,h+=1))},n.scatter=()=>x=!0;const I=[new O,new O,new O];return Object.defineProperty(n,"speakers",{value:I}),n.setActive(!1),n.reset(!1),n.update=(C,N)=>{if(S){const F=S;F.t+=N;const J=14*F.t*F.t;if(F.landed){const H=Math.max(F.y0,F.from-J),nt=Math.min(1,F.t/.45);F.f.position.set(F.x+((f[h-1]??0)-F.x)*nt,H,0),H===F.y0&&nt===1&&(S=null)}else{const H=Math.sign(F.x)||1;F.f.position.set(F.x+H*F.t*5,F.from-J,0),F.f.rotation.z=-H*F.t*3,F.f.position.y<-3&&(S=null)}S||d()}if(!R.visible)return;P+=(l(Math.min(h,gs-1))+4.4-P)*Math.min(1,N*2.5),u.position.y=P;const B=Math.min(h,gs-1);M.visible=h<gs&&(!S||S.t>.7),M.scale.set(fu(B),1,fu(B)),D.forEach((F,J)=>{x&&Vm(F,z(J),C,N)||(x&&(F.rotation.y=0),xl(F,C+J*.7,!x&&Math.sin(C*1.4+J*2)>.3||x&&J<3&&Math.sin(C*1.6+J)>0?1:0))}),I.forEach((F,J)=>F.set(D[J].position.x,D[J].position.y+3,D[J].position.z))},n}function Gh(){const n=new at,t=tt(new Jt(.5,10,7),ct("#d8b984"));t.scale.set(1,.82,.8),t.position.y=.4;const e=tt(new rn(.2,.28,8),ct("#c9a56b"));e.position.y=.88;const i=tt(new Qn(.15,.04,5,10).rotateX(Math.PI/2),ct("#92400e"));return i.position.y=.8,n.add(t,e,i),Gt(n,{key:"grain-sack"})}function gw(){const n=new at,[t,e]=LS,i=kt(t,e),s=new at;s.position.set(t,i,e);const o=ct("#e7d3a8"),r=(Q,gt,Lt,St,le,ft,ut=o)=>{const k=tt(new Rt(Q,gt,Lt),ut);k.position.set(St,le,ft),s.add(k)};r(11,5,6,0,2.5,0),r(11.8,.5,6.8,0,5.2,0,ct("#c79a5b")),r(2.6,3.2,.2,0,1.6,3.05,ct("#5b3a21")),r(3.2,.4,.4,0,3.4,3.1,ct("#a16207"));for(const Q of[-3.7,3.7])r(1.2,1.2,.2,Q,3.1,3.02,ct("#7c5a3a"));for(const Q of[-3.6,0,3.6]){const gt=tt(new Ut(1.6,1.7,3,16),ct("#f0dfb8"));gt.position.set(Q,6.8,0);const Lt=tt(new Jt(1.65,16,8,0,Math.PI*2,0,Math.PI/2),ct("#b7793a"));Lt.position.set(Q,8.3,0),s.add(gt,Lt)}Gt(s),n.add(s);const[a,c]=au,l=new at;l.position.set(a,kt(a,c),c-1.8);const h=new at,f=tt(new Ut(.6,.75,.22,14),ct("#7c5a3a"));f.position.y=.11;const d=tt(new Ut(.1,.13,2.9,8),ct("#8b6843"));d.position.y=1.5,h.add(f,d),Gt(h);const u=new at;u.position.y=2.9;const m=tt(new Rt(4.4,.14,.14),ct("#a16207"));u.add(m);const v=[-2.1,2.1].map(Q=>{const gt=new at;gt.position.x=Q;const Lt=tt(new Ut(.03,.03,1.5,5),ct("#d6c6a8"),!1);Lt.position.y=-.75;const St=tt(new Ut(.95,.7,.16,16),ct("#d4a24a"));return St.position.y=-1.55,gt.add(Lt,St),Gt(gt,{key:"scale-pan"}),u.add(gt),gt});l.add(h,u),n.add(l);const g=[[-.4,0,.2],[.4,0,.2],[0,0,-.4],[-.2,.6,0],[.3,.62,.05]].map(([Q,gt,Lt])=>{const St=Gh();return St.scale.setScalar(.72),St.position.set(Q,-1.5+gt,Lt),v[0].add(St),St}),[p,M]=ul,w=new at;for(const Q of[-1,1]){const gt=tt(new Rt(.24,3,.24),ct("#7c2d12"));gt.position.set(Q,1.5,0),w.add(gt)}const y=tt(new Rt(2.7,.26,.4),ct("#9a3412"));y.position.y=3,w.add(y),Gt(w),w.position.set(p,kt(p,M),M-1.8);const R=new at,A=tt(new Ut(.42,.62,1,16),ct("#ca8a04",{emissive:"#713f12",emissiveIntensity:.3}));A.position.y=-.8,R.add(A),R.position.y=2.95,w.add(R),n.add(w);const D=28,z=new at;z.position.set(t+7.2,i,e+2),n.add(z);const S=Gh().children.map(Q=>Q).map(Q=>{const gt=new un(Q.geometry,Q.material,D);return gt.castShadow=gt.receiveShadow=!0,gt.count=0,z.add(gt),gt}),P=Q=>Array.from({length:70},(gt,Lt)=>[Q+Lt%7*1.05+hi(Lt,1)*.3,378+Math.floor(Lt/7)*1.5+hi(Lt,2)*.3]),I=new at,C=[P(100),P(137)].map(Q=>{const[gt,Lt]=[Q[0][0]+3.2,385],St=new gn(8.6,16.5,4,8).rotateX(-Math.PI/2),le=St.attributes.position;for(let ut=0;ut<le.count;ut++)le.setY(ut,kt(gt+le.getX(ut),Lt+le.getZ(ut))+.06);const ft=tt(St,ct("#8a6a42"),!1);return ft.position.set(gt,0,Lt),I.add(ft),hr(n,Q,1.4,"#e8b93a")});Gt(I),n.add(I);const N=new at;n.add(N);const F=[[130,398.5],[133,399.5],[136,398.5]].map((Q,gt)=>{const Lt=hu(gt+1);return Oa(Lt,Q),Lt.rotation.y=-Math.PI/2-.5,N.add(Lt),Lt}),J=[[86,408],[84,411],[87,414]],H=dl.map((Q,gt)=>{const Lt=hu(gt+3);N.add(Lt);const St=Gh();return St.scale.setScalar(.8),St.position.set(0,1.75,-.1),St.visible=!1,Lt.add(St),{c:Lt,s:St}});let nt=!1,$=!1,ht=0,et=!1,pt=!1,Z=0,lt=0,wt=1;return n.setScale=Q=>{wt=Q,g.forEach((gt,Lt)=>gt.visible=Lt<Q)},n.setStock=(Q,gt)=>{const Lt=new ye,St=Math.min(D,Math.max(0,Q));for(const le of S){le.count=St;for(let ft=0;ft<St;ft++){const ut=Math.floor(ft/gt);le.setMatrixAt(ft,Lt.makeRotationY(hi(ft,3)*.8).setPosition(ut*1.12,ft%gt*.72,(hi(ft,2)-.5)*.16))}le.instanceMatrix.needsUpdate=!0,le.computeBoundingSphere()}},n.setLean=Q=>$=Q,n.setMood=Q=>nt=Q,n.ring=()=>Z=1,n.callBrothers=()=>et=!0,n.give=(Q,gt)=>{const Lt=dl.indexOf(Q);Lt>=0&&(H[Lt].s.visible=!0),pt=gt},n.setActive=Q=>N.visible=Q,n.reset=Q=>{nt=!1,$=!1,ht=0,et=pt=!1,n.setScale(1),n.setStock(Q?7:0,1),H.forEach(({c:gt,s:Lt},St)=>{Oa(gt,J[St]),Lt.visible=!1})},n.setActive(!1),n.reset(!1),n.update=(Q,gt)=>{ht+=(($?1:0)-ht)*Math.min(1,gt*1.6),Math.abs(ht-($?1:0))<.01&&(ht=$?1:0);for(const Lt of C)Lt.set(1-.72*ht,1-.35*ht,ht*.7);lt+=(wt*.05-lt)*Math.min(1,gt*5),u.rotation.z=lt;for(const Lt of v)Lt.rotation.z=-lt;Z=Math.max(0,Z-gt*.45),R.rotation.x=Math.sin(Q*9)*.5*Z,N.visible&&(F.forEach((Lt,St)=>{xl(Lt,Q+St,nt?0:Math.sin(Q*1.1+St*2)>.4?1:0),Lt.rotation.x=nt?.22:0}),H.forEach(({c:Lt},St)=>{Lt.visible=et,!(!et||Vm(Lt,xw[St],Q,gt,6))&&(Lt.rotation.y=Math.PI/2+.4,xl(Lt,Q+St*.8,pt?2:0))}))},n}const xw=dl.map(([n,t])=>[n-1.3,t]),_w=[[118.2,605.6],[116,603.4],[118.2,618.4]],u0=[[113.4,605.2],[120,600.2],[113.6,618.8],[120.2,623.8],[114.6,601.2],[124,596.8],[115.6,621.4],[124.4,627.2]],ya=eo(),Wh=new O(Ar[0],33,Ar[1]),d0=2.7,Bc=n=>({o:n,move:(t,e,i=0)=>n.animate(t,{speed:e,grounded:!0,emote:i,riding:!1,landed:9})}),Xh=n=>({o:n,move:(t,e)=>n.animate(t,e/4)});function p0(n,t=1.2){const e=qn[n],i=Ln(e.kind,e.palette);return i.scale.setScalar(t),i}const ts=(n,[t,e])=>n.position.set(t,kt(t,e),e),ua=(n,[t,e])=>n.rotation.y=Math.atan2(t-n.position.x,e-n.position.z);function uu(n,[t,e],i){const s=t-n.o.position.x,o=e-n.o.position.z,r=Math.hypot(s,o);return r>.001&&(n.o.rotation.y=Math.atan2(s,o)),ts(n.o,[t,e]),r/Math.max(i,.001)}function $h(n,t,e,i,s=7){const{x:o,z:r}=n.o.position,a=Math.hypot(t[0]-o,t[1]-r);if(a<.1)return!0;const c=Math.min(1,s*i/a);return uu(n,[o+(t[0]-o)*c,r+(t[1]-r)*c],i),n.move(e,s),!1}const ci=(n,t)=>(Math.sin(n*127.1+t*311.7)*43758.5453%1+1)%1,qh=(n,t)=>(n%t+t)%t;function m0(n,t,e,i){const s=new to(.01,e,32,6).rotateX(-Math.PI/2),o=s.attributes.position;for(let a=0;a<o.count;a++)o.setY(a,kt(n+o.getX(a),t+o.getZ(a))+.12);const r=new ue(s,new on({map:ya,color:i,transparent:!0,depthWrite:!1,blending:jn}));return r.position.set(n,0,t),r}function yw(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=(o,r,a,c)=>{t.save(),t.translate(128,128),t.rotate(a);const l=t.createLinearGradient(0,0,o,0);l.addColorStop(0,`rgba(255,255,255,${c})`),l.addColorStop(1,"rgba(255,240,190,0)"),t.fillStyle=l,t.beginPath(),t.moveTo(0,-r),t.lineTo(o,0),t.lineTo(0,r),t.fill(),t.restore()};for(let o=0;o<4;o++)e(o===1?126:108,9,o*Math.PI/2,1);for(let o=0;o<4;o++)e(62,7,Math.PI/4+o*Math.PI/2,.8);const i=t.createRadialGradient(128,128,0,128,128,70);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,248,215,0.75)"),i.addColorStop(1,"rgba(255,230,160,0)"),t.fillStyle=i,t.fillRect(0,0,256,256);const s=new Jn(n);return s.colorSpace=Ke,s}function vw(){const n=document.createElement("canvas");n.width=64,n.height=128;const t=n.getContext("2d");for(let e=0;e<128;e++){const i=5+e/128*27,s=t.createLinearGradient(32-i,0,32+i,0);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.5,`rgba(255,255,255,${.85-e/128*.6})`),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(32-i,e,i*2,1)}return new Jn(n)}function Mw(){const n=new at,t=ct("#8b5e34"),e=ct("#6b4423"),i=(a,c,l,h,f,d,u=t)=>{const m=tt(new Rt(a,c,l),u);m.position.set(h,f,d),n.add(m)};i(9.6,3.4,.25,0,1.7,-3);for(const a of[-1,1])i(.25,3.4,4.2,a*4.7,1.7,-.9),i(.36,3.7,.36,a*4.7,1.85,3,e);for(const a of[.9,1.9,2.9])i(9.7,.08,.32,0,a,-3,e);i(10,.35,.4,0,3.6,3,e);const s=(a,c,l,h)=>{const f=tt(new Ut(a,a,c,18,1,!1,0,Math.PI).rotateZ(Math.PI/2),ct(l));f.scale.y=.5,f.position.y=h,n.add(f)};s(4.5,11,"#c08f45",3.55),s(3.5,10.6,"#f1f5f9",4.18);const o=ct("#e2bd63"),r=tt(new Ut(4.4,4.6,.1,24),o,!1);r.scale.z=.75,r.position.set(0,.08,.4),n.add(r);for(const[a,c,l,h]of[[-1.1,.4,-1.8,1.1],[.6,.5,-2,1.3],[1.9,.3,-1.5,.8]]){const f=tt(new Jt(h,10,7),o);f.scale.y=.6,f.position.set(a,c,l),n.add(f)}return Gt(n),ts(n,Ar),n.rotation.y=-Math.PI/2,n}function bw(){const n=new at,t=ct("#7c4a26");for(const i of[-1,1]){const s=tt(new Rt(.1,.6,1.9),t);s.position.set(i*.5,.82,0),s.rotation.z=-i*.35;const o=tt(new Rt(1,.5,.1),t);o.position.set(0,.8,i*.9),n.add(s,o);for(const r of[-1,1]){const a=tt(new Rt(.1,1,.1),t);a.position.set(r*.22,.42,i*.75),a.rotation.z=r*.5,n.add(a)}}const e=tt(new Jt(.5,12,7),ct("#facc6b",{emissive:"#f59e0b",emissiveIntensity:.55}),!1);return e.scale.set(1,.42,1.75),e.position.y=.95,n.add(e),Gt(n),ts(n,Ei),n}function Sw(){const n=new at,t=tt(new Rt(.8,.42,.55),ct("#7c2d12"));t.position.y=.22,n.add(t);for(let l=0;l<7;l++){const h=tt(new Jt(.13,8,6),ct("#facc15",{emissive:"#a16207",emissiveIntensity:.6}),!1);h.position.set((ci(l,1)-.5)*.6,.47+ci(l,2)*.1,(ci(l,3)-.5)*.36),n.add(h)}const e=new at,i=tt(new Jt(.34,14,10),ct("#4d7c6f"));i.position.y=.34;const s=tt(new Ut(.2,.24,.2,12),ct("#d6b46a"));s.position.y=.68,e.add(i,s);for(let l=0;l<3;l++){const h=tt(new Jt(.07+l*.03,8,6),ct("#e2e8f0",{transparent:!0,opacity:.45-l*.1}),!1);h.position.set(Math.sin(l*2)*.08,.92+l*.22,0),e.add(h)}const o=new at,r=tt(new Ut(.16,.3,.7,14),ct("#7e22ce"));r.position.y=.36;const a=tt(new Ut(.1,.1,.26,10),ct("#d6b46a"));a.position.y=.82;const c=tt(new Jt(.11,8,6),ct("#92400e"));return c.position.y=.98,o.add(r,a,c),[n,e,o].map((l,h)=>(Gt(l),ts(l,[118.7,fl[h].at[1]+(h-1)*-1.6]),l.rotation.y=-.4,l))}const g0=620,ww={r:26,h:20};function Ew(n){const t=new at;t.add(Mw(),bw());const e=Xh(Lo("cow")),i=Xh(Lo("donkey"));ts(e.o,[123.4,608.9]),ts(i.o,[123.4,615.1]),e.o.rotation.y=-Math.PI/2+.35,i.o.rotation.y=-Math.PI/2-.35,t.add(e.o,i.o);const s=Sw();t.add(...s);const o=vs("#ffe2a0",5.5,.8);o.position.set(Ei[0],kt(...Ei)+1.35,Ei[1]);const r=m0(...Ei,9,"#ffce7a");t.add(o,r);const a=new bs(new rs({map:yw(),transparent:!0,depthWrite:!1,fog:!1,blending:jn}));a.position.copy(Wh);const c=new rs({map:vw(),color:"#fff3c4",transparent:!0,opacity:0,depthWrite:!1,fog:!1,blending:jn}),l=kt(...Ar),h=new bs(c);h.scale.x=13,h.position.copy(Wh),t.add(a,h);const f=760,d=170,u=new Float32Array(f*3),m=new Float32Array(f*3);for(let K=0;K<f;K++){const q=ci(K,1)*Math.PI*2,xt=.07+ci(K,2)*.9,Ct=Math.sqrt(1-xt*xt);u.set([Math.cos(q)*Ct*900,xt*900,Math.sin(q)*Ct*900],K*3);const Et=.45+ci(K,3)*.55;m.set([Et,Et,Et*(.8+ci(K,4)*.2)],K*3)}const v=new tn;v.setAttribute("position",new _n(u,3)),v.setAttribute("color",new _n(m,3));const g=new Kc({size:3.2,sizeAttenuation:!1,map:ya,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,blending:jn}),p=new Th(v,g);p.frustumCulled=!1,t.add(p);const M=new Float32Array(g0*3),w=new tn;w.setAttribute("position",new _n(M,3));const y=new Kc({size:.34,map:ya,color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),R=new Th(w,y);R.frustumCulled=!1,t.add(R);const[A,D]=[-42.5,764.5],z=vs("#fff2c0",44,0);z.position.set(A,kt(A,D)+17,D);const x=m0(A,D,24,"#ffe9ad"),S=new Float32Array(78);for(let K=0;K<26;K++){const q=ci(K,5)*Math.PI*2,xt=3+ci(K,6)*8;S.set([Math.cos(q)*xt,ci(K,7)*9,Math.sin(q)*xt],K*3)}const P=new tn;P.setAttribute("position",new _n(S,3));const I=new Kc({size:1.5,map:ya,color:"#fff3c4",transparent:!0,opacity:0,depthWrite:!1,blending:jn}),C=new Th(P,I);C.position.set(A,kt(A,D)+8,D),t.add(z,x,C);const N=14,B=new on({map:ya,color:"#ffdf80",transparent:!0,opacity:0,depthWrite:!1,blending:jn}),F=new un(new gn(3.4,3.4).rotateX(-Math.PI/2),B,N);F.count=0,F.frustumCulled=!1,t.add(F);for(const K of[o,r,a,h,R,z,x,C,F])K.renderOrder=2;const J=new at,H=ct("#d9b36c"),nt=lr.map((K,q)=>{const xt=p0([5,0,2][q]),Ct=tt(new rn(.78,.42,18),H);Ct.position.y=.52,xt.head.add(Ct);const Et=tt(new Ut(.035,.045,2,6),ct("#6b4a32"));return Et.position.set(.62,.95,.18),xt.add(Et),J.add(xt),{...Bc(xt),awake:!1}}),$=el.map(([K,q],xt)=>{const Ct=p0([1,4,3][xt],1.15),Et=q>680?1:-1,U=Dl();return U.position.set(.3,.8,.2),Ct.add(U),J.add(Ct),{...Bc(Ct),from:[K,q+Et*4.6],to:[K,q+Et*2.4],called:!1}}),ht=[-1,1].map(K=>{const q=K<0?Ln("hanbok",{top:"#dbeafe",bottom:"#3b82f6",accent:"#1e40af",skin:"#ffe4cf",hair:"#2b2118"}):Ln("hanbok",{top:"#e7d3a8",bottom:"#92602f",accent:"#5b3418",skin:"#f3d2b5",hair:"#3f2d20"});return q.scale.setScalar(1.15),ts(q,[Ei[0]+1.4,Ei[1]+K*2.1]),ua(q,Ei),q.rotation.order="YXZ",q.rotation.x=.16,J.add(q),Bc(q)}),et=Array.from({length:u0.length},(K,q)=>{if(q%2){const Et=Xh(Lo("camel"));return J.add(Et.o),Et}const xt=Ln("hanbok",[{top:"#fde68a",bottom:"#7c2d12",accent:"#b91c1c",skin:"#c68a5e",hair:"#1c1917"},{top:"#c4b5fd",bottom:"#312e81",accent:"#facc15",skin:"#f3d2b5",hair:"#57534e"},{top:"#99f6e4",bottom:"#134e4a",accent:"#f97316",skin:"#8d5a3a",hair:"#1c1917"},{top:"#fecdd3",bottom:"#881337",accent:"#fde68a",skin:"#e0ac84",hair:"#292524"}][q/2]);xt.scale.setScalar(1.2);const Ct=tt(new Qn(.4,.16,8,18).rotateX(Math.PI/2),ct(["#fafaf9","#fde68a","#fb923c","#a5b4fc"][q/2]));return Ct.position.y=.4,xt.head.add(Ct),J.add(xt),Bc(xt)});let pt="field",Z=!1,lt=!1,wt=0,Q=0,gt=0,Lt=0,St=0,le=1,ft=[0,0],ut=!1;const k=[0,0,0];t.setActive=K=>{lt=K,K?t.add(J):J.removeFromParent()},t.setStage=K=>{pt=K,K==="road"&&(ft=[0,462],et.forEach((q,xt)=>ts(q.o,[0,462-(xt+1)*d0])),ut=!1)},t.wake=K=>{const q=lr.indexOf(K);q>=0&&(nt[q].awake=!0)},t.knock=K=>{const q=el.indexOf(K);q>=0&&($[q].called=!0)},t.give=K=>{const q=fl.findIndex(xt=>xt.at===K);q>=0&&(k[q]=Math.max(k[q],.01))},t.setPath=K=>{if(St=K.length?1:0,!K.length)return;const q=new ye;F.count=Math.min(N,K.length),K.slice(0,N).forEach(([xt,Ct],Et)=>F.setMatrixAt(Et,q.makeTranslation(xt,kt(xt,Ct)+.16,Ct))),F.instanceMatrix.needsUpdate=!0},t.reset=K=>{Z=K,pt=K?"end":"field",gt=Lt=K?1:0,Q=St=0,ut=!1,nt.forEach((q,xt)=>{q.awake=!1,q.o.rotation.set(0,xt*2.1+.4,0),ts(q.o,lr[xt])}),$.forEach(q=>{q.called=!1,ts(q.o,q.from)}),k.fill(K?1:0)},t.setActive(!1),t.reset(!1);function qt(K,q,xt){const Ct=Math.hypot(xt[0]-Ei[0],xt[1]-Ei[1]);if(pt==="field")nt.forEach((T,W)=>{T.awake?(ua(T.o,xt),T.o.rotation.x=0,T.o.position.y=kt(...lr[W]),T.move(K+W,0,1)):(T.move(K*.5+W,0),T.o.rotation.x=.3+Math.sin(K*1.2+W)*.05,T.o.position.y=kt(...lr[W])-.32)});else if(pt==="doors"||pt==="search"){const T=ml(nt.map(W=>[W.o.position.x,W.o.position.z]),xt,2.3);nt.forEach((W,_t)=>{W.o.rotation.x=0,W.move(K+_t,uu(W,T[_t],q))})}else nt.forEach((T,W)=>{$h(T,_w[W],K+W,q)&&(ua(T.o,Ei),T.move(K+W,0,pt==="end"?1:0))});$.forEach((T,W)=>{T.o.visible=T.called&&(pt==="field"||pt==="doors"||pt==="search"),!(!T.o.visible||!$h(T,T.to,K,q,2.4))&&(ua(T.o,el[W]),T.move(K+W,0,1))}),ht.forEach((T,W)=>{T.move(K*.7+W,0)});const Et=pt==="road"||pt==="guide"||pt==="end";for(const T of et)T.o.visible=Et;if(!Et)return;if(pt==="road"){const T=Math.min(ru[1]-5,ft[1]+8*q);ft=[ru[0],T]}else ft=xt;if(pt!=="road"&&Ct<17&&(ut=!0),ut){et.forEach((T,W)=>{$h(T,u0[W],K+W,q,8)&&(ua(T.o,Ei),T.move(K+W,0,pt==="end"?1:0))});return}const U=ml(et.map(T=>[T.o.position.x,T.o.position.z]),ft,d0);et.forEach((T,W)=>T.move(K+W,uu(T,U[W],q)))}return t.update=(K,q,{me:xt,eye:Ct,night:Et})=>{const U=(dt,It,Mt)=>dt+Math.max(-Mt*q,Math.min(Mt*q,It-dt));wt+=q,e.move(K,0),i.move(K+2,0);const T=Z||lt,W=.35+.65*Et;o.visible=r.visible=T,o.material.opacity=.8*W*(.92+Math.sin(K*2.1)*.08),r.material.opacity=.75*W,gt=U(gt,Z||lt&&!["field","doors"].includes(pt)?1:0,.5);const _t=os(gt)*Et;a.visible=h.visible=_t>.01;const Tt=os(Math.min(1,Math.max(0,(Math.hypot(xt[0]-Ar[0],xt[1]-Ar[1])-22)/50)));if(le+=(Tt-le)*Math.min(1,q*1.5),a.position.y=l+9.8+(Wh.y-l-9.8)*le,h.scale.y=a.position.y-l,h.position.y=(a.position.y+l)/2,a.scale.setScalar((9+8*le)*(.4+.6*os(gt))*(1+(n?0:Math.sin(K*2.4)*.05))),a.material.opacity=_t,c.opacity=_t*.4,Lt=U(Lt,Z||pt==="end"?1:0,.35),g.opacity=Et*.95,p.visible=T&&Et>.02,p.visible&&(p.position.copy(Ct),v.setDrawRange(0,Math.round(d+(f-d)*Lt))),y.opacity=U(y.opacity,lt&&!n?.9:0,.5),R.visible=y.opacity>.01,R.visible){const{r:dt,h:It}=ww;for(let Mt=0;Mt<g0;Mt++){const G=Math.sin(wt*.9+Mt)*.5;M[Mt*3]=Ct.x+qh(ci(Mt,8)*dt*2+G+wt*.5-Ct.x,dt*2)-dt,M[Mt*3+1]=Ct.y+qh(ci(Mt,9)*It-wt*(1.3+ci(Mt,10)*.9)-Ct.y,It)-It*.55,M[Mt*3+2]=Ct.z+qh(ci(Mt,11)*dt*2-G-Ct.z,dt*2)-dt}w.attributes.position.needsUpdate=!0}Q=U(Q,lt&&pt==="field"?1:0,.55),z.visible=x.visible=C.visible=Q>.01,z.material.opacity=.75*Q,x.material.opacity=.7*Q,I.opacity=Q,n||(C.rotation.y=K*.12),B.opacity=U(B.opacity,St*(n?1:.88+Math.sin(K*4)*.12),1.2),F.visible=B.opacity>.01,s.forEach((dt,It)=>{k[It]>0&&(k[It]=Math.min(1,k[It]+q*2.5)),dt.visible=k[It]>0,dt.scale.setScalar(Math.max(.01,1.25*os(k[It])))}),lt&&qt(K,q,xt)},t}const Tw=3.6;function x0(n,t){return Tw*Math.sin(Math.PI*2*n/(4.4-.2*t))}function Aw(n,t=!1){return Math.min(2.6,(t?1.5:1.2)+.3*n)}const _0=44032,Yh="aeiou",Rw="bcdfghjklmnpqrstvwxyz";function Cw(n,t){const e=n.toLowerCase(),i=Yh.includes(e)?Yh:Rw;if(!i.includes(e))return n;const s=i[(i.indexOf(e)+(i===Yh?2:7+t%5))%i.length];return n===e?s:s.toUpperCase()}function Pw(n,t){if(t<=0)return n;const e=[...n].map((i,s)=>{const o=i.charCodeAt(0)-_0;if((s*7+3)%10/10>=t)return i;if(o<0||o>11171)return Cw(i,s);const a=(Math.floor(o/588)+5+s)%19,c=(Math.floor(o%588/28)+4+s*3)%21;return String.fromCharCode(_0+a*588+c*28+(o%28&&t>.6?0:o%28))});return t>=.8?e.join("").split(" ").reverse().join(" "):e.join("")}const Yn={good:10,lean:3,eaten:6},_l=7,Lw=5,Iw=(Yn.eaten-Yn.lean)*_l;function Dw(n){if(Yn.good-n<Yn.eaten)return{stock:[n],end:"hungry",say:$t`한 해에 ${Yn.good-n}자루만 남아 이웃이 배고파요. ${Yn.eaten}자루는 먹어야 해요`};const t=Array.from({length:_l},(i,s)=>n*(s+1)),e=n*_l;return e<Iw?{stock:t,end:"short",say:$t`${e}자루로는 모자라요. 흉년에는 해마다 ${Yn.eaten-Yn.lean}자루씩, 일곱 해가 부족해요`}:{stock:t,end:"ok",say:$t`창고에 ${e}자루가 모였어요`}}function Uw(n,t){if(Yn.lean+n<Yn.eaten)return{stock:[t-n],end:"little",say:$t`거둔 ${Yn.lean}자루에 ${n}자루를 더해도 모자라요. ${Yn.eaten}자루는 있어야 해요`};const e=[];let i=t;for(let s=1;s<=_l;s++){if(i<n)return{stock:[...e,0],end:"out",say:$t`${s}년째에 창고가 비었어요. 조금씩 아껴서 나눠야 해요`};i-=n,e.push(i)}return{stock:e,end:"ok",say:_("일곱 해를 모두 넘겼어요")}}const Nw=20,zw=8,kw=4,Fw=n=>({best:n,stuck:0,shown:0});function Ow(n,t,e){const i=Math.max(0,n.shown-e);if(t<n.best-kw)return{best:t,stuck:0,shown:i};const s=n.stuck+e;return s>=Nw?{best:t,stuck:0,shown:zw}:{best:n.best,stuck:s,shown:i}}function Bw(n,t,e){const i=Math.atan2(t[0]-e[0],t[1]-e[1])-n,s=Math.atan2(Math.sin(i),Math.cos(i));return Math.abs(s)<.45?"ahead":Math.abs(s)>2.5?"behind":s>0?"left":"right"}function Hw(n,t,e){const i=[];let s=t;for(let o=1;o<n.length;o++){const[r,a]=n[o-1],[c,l]=n[o],h=Math.hypot(c-r,l-a);let f=s;for(;f<=h&&i.length<e;f+=t)i.push([r+(c-r)*f/h,a+(l-a)*f/h]);s=f-h}return i}const Hc=605;function y0([n,t],e){if(e[0]<50)return[...n>98?[[98,Hc]]:[],...n>4?[[0,Hc]]:[],e];if(n>98)return[e];const s=t>640;return[...n<-4&&s?[[0,680]]:n<4&&!s?[[0,Hc]]:[],s?[100,680]:[98,Hc],e]}const Gm={tour:["walk","building","scooter"],story:["walk","chapter"]},Vw=6;function Gw(n,t){return{done:new Set,walked:0,last:[n,t],building:null}}function Ww(n,t,e){const i=Math.hypot(e.x-n.last[0],e.z-n.last[1]);n.last=[e.x,e.z],i<3&&(n.walked+=i),n.walked>=Vw&&n.done.add("walk"),e.nearBuilding&&n.done.add("building"),e.riding&&n.done.add("scooter"),e.inStory&&n.done.add("chapter");const s=Gm[t].find(o=>!n.done.has(o))??null;if(s==="building"&&!n.building){const o=r=>{const a=r.door[0]-e.x,c=r.door[1]-e.z,l=-a*Math.sin(e.yaw)-c*Math.cos(e.yaw),h=a*Math.cos(e.yaw)-c*Math.sin(e.yaw);return Math.hypot(a,c)-.1*h+(l>0?0:1e3)};n.building=[...Ae].sort((r,a)=>o(r)-o(a))[0]}return s}function Xw(n,t,e){return n==="walk"?_(t?"왼쪽 원을 밀어서 걸어 보세요":"W를 눌러 앞으로 걸어 보세요"):n==="building"?$t`노란 표시를 따라 ${(e==null?void 0:e.place)??_("건물")} 앞으로 가 보세요`:_(n==="scooter"?t?"스쿠터 옆에서 타기를 눌러 보세요":"스쿠터 옆에서 E를 눌러 타 보세요":t?"보라색 표시에서 시작 버튼을 눌러요":"보라색 표시로 가서 E로 시작해요")}const Hs=[{key:"qa",emoji:"🧩",place:_("검수소"),title:_("꼬인 도형 풀기"),brief:_("꼭짓점을 끌어 꼬인 선을 풀고 검수 도장을 받아 보세요."),stamp:_(`검수
통과`),real:_("실제 프로젝트는 PostGIS가 꼬인 자리를 찾아 주고(ST_IsValidDetail), 버튼 한 번으로 고쳐요(ST_MakeValid). 검사를 통과한 버전만 배포할 수 있어요.")},{key:"sql",emoji:"📚",place:_("도서관"),title:_("빨리 찾기"),brief:_("한 계정의 최근 발송 이력 20건을 두 가지 방법으로 찾아 보세요."),stamp:`281
→ 23`,real:_("PostgreSQL 16에 합성 데이터 3만 건을 넣고 잰 값이에요. 조회 조건도 함께 고쳤고, 두 방법의 결과 20건은 순서까지 같았어요.")},{key:"twin",emoji:"🔧",place:_("관제센터"),title:_("터진 관 막기"),brief:_("물이 새는 관을 보고 잠글 밸브를 골라 보세요. 단수되는 집은 적을수록 좋아요."),stamp:_(`누수
차단`),real:_("실제 데모에서는 관을 고르면 잠글 밸브와 단수되는 건물을 바로 계산해 보여줘요. 상수·가스·전력 세 가지 망이 있어요.")},{key:"api",emoji:"🔥",place:_("타일 공장"),title:_("타일 굽기"),brief:_("주문이 밀렸어요. 같은 타일은 묶어서 한 번만 구워 보세요."),stamp:`32
→ 1`,real:_("실제 저장소의 부하 시험 값이에요. 같은 그림 타일 요청 32건이 동시에 와도 한 번만 그렸고, 벡터 타일은 512×512 PNG보다 응답 크기가 96.5% 작았어요(로컬 서버에서 측정).")},{key:"map",emoji:"🏗️",place:_("언덕 위 전망대"),title:_("가장 높은 건물 찾기"),brief:_("지도를 2D와 3D로 바꿔 가며 가장 높은 건물을 찾아 보세요."),stamp:`2D
↔ 3D`,real:_("실제 뷰어도 2D(OpenLayers)와 3D(CesiumJS)를 오갈 때 보던 위치와 축척을 그대로 이어 줘요. 이 조각도 뷰어와 같은 가상 섬 데이터예요.")}],Vc=n=>Hs.some(t=>t.key===n),Zi=[640,360],v0=24,$w=6,qw=6e3,Gc=[{name:_("창고 건물"),points:[[170,90],[470,270],[470,90],[170,270]]},{name:_("길모퉁이 땅"),points:[[150,130],[330,60],[500,130],[230,300],[430,290]]}];function Yw(n,t,e,i){const s=t[0]-n[0],o=t[1]-n[1],r=i[0]-e[0],a=i[1]-e[1],c=s*a-o*r;if(Math.abs(c)<1e-9)return null;const l=((e[0]-n[0])*a-(e[1]-n[1])*r)/c,h=((e[0]-n[0])*o-(e[1]-n[1])*s)/c;return l>=0&&l<=1&&h>=0&&h<=1?[n[0]+s*l,n[1]+o*l]:null}function jw(n,t,e){const i=e[0]-t[0],s=e[1]-t[1],o=i*i+s*s,r=o?Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/o)):0;return Math.hypot(n[0]-t[0]-i*r,n[1]-t[1]-s*r)}function M0(n){const t=n.length,e=s=>n[(s+1)%t];for(let s=0;s<t;s++)for(let o=s+2;o<t;o++){if(s===0&&o===t-1)continue;const r=Yw(n[s],e(s),n[o],e(o));if(r)return{ok:!1,reason:"cross",at:r}}for(let s=0;s<t;s++)for(let o=0;o<t;o++)if(o!==s&&(o+1)%t!==s&&jw(n[s],n[o],e(o))<$w)return{ok:!1,reason:"touch",at:n[s]};const i=Math.abs(n.reduce((s,o,r)=>s+o[0]*e(r)[1]-e(r)[0]*o[1],0))/2;return i<qw?{ok:!1,reason:"flat",at:[n.reduce((s,o)=>s+o[0],0)/t,n.reduce((s,o)=>s+o[1],0)/t]}:{ok:!0,area:i}}function b0(n,t,e){const i=(s,o)=>Math.max(v0,Math.min(o-v0,s));return n.map((s,o)=>o===t?[i(e[0],Zi[0]),i(e[1],Zi[1])]:s)}const fr=281,jh=23,Zw=47,Kw=n=>Math.min(fr,n+Zw),Jw=[{title:_("상태"),columns:"status",right:!1,note:_("‘발송 완료’만 모으면 모든 계정의 이력이 섞여 있어요. 우리 계정을 또 골라내야 해요.")},{title:_("계정 → 상태 → 최신순"),columns:"account_no, status, sent_at DESC, id DESC",right:!0,note:_("우리 계정의 ‘발송 완료’ 자리로 바로 가서, 최신순으로 20건만 읽고 멈췄어요. 따로 정렬할 일도 없어요.")},{title:_("최신순"),columns:"sent_at DESC",right:!1,note:_("최신순이지만 다른 계정 이력이 사이사이 끼어 있어요. 우리 것 20건이 나올 때까지 계속 넘겨야 해요.")}],Wu=[{id:"W-SRC",label:_("배수지"),kind:"source"},{id:"V-W1",label:_("간선밸브"),kind:"valve"},{id:"W-J1",label:_("분기 맨홀"),kind:"junction"},{id:"V-W2",label:_("북측밸브"),kind:"valve"},{id:"V-W3",label:_("남측밸브"),kind:"valve"},{id:"W-B1",label:_("시청 별관"),kind:"building",homes:180},{id:"W-B2",label:_("복합문화센터"),kind:"building",homes:120},{id:"W-B3",label:_("중앙오피스텔"),kind:"building",homes:310},{id:"W-B4",label:_("남부주상복합"),kind:"building",homes:240}],Ra=[{id:"PW-1",from:"W-SRC",to:"V-W1"},{id:"PW-2",from:"V-W1",to:"W-J1"},{id:"PW-3",from:"W-J1",to:"V-W2"},{id:"PW-4",from:"W-J1",to:"V-W3"},{id:"PW-5",from:"V-W2",to:"W-B1"},{id:"PW-6",from:"V-W2",to:"W-B2"},{id:"PW-7",from:"V-W3",to:"W-B3"},{id:"PW-8",from:"V-W3",to:"W-B4"}],Zh=[{pipe:"PW-5",brief:_("시청 별관으로 가는 관이 터졌어요. 어느 밸브를 잠글까요?")},{pipe:"PW-2",brief:_("이번에는 가운데 굵은 관이 터졌어요. 물은 양쪽에서 새요.")}],S0=n=>Wu.find(t=>t.id===n).kind,Wm=n=>Ra.find(t=>t.id===n);function Xm(n,t,e){const i=new Set(n),s=new Set,o=n.filter(r=>!t(r));for(;o.length;){const r=o.shift();for(const a of Ra){if(a.id===e||a.from!==r&&a.to!==r)continue;s.add(a.id);const c=a.from===r?a.to:a.from;i.has(c)||(i.add(c),t(c)||o.push(c))}}return{nodes:i,pipes:s}}function Qw(n){const{from:t,to:e}=Wm(n),i=Xm([t,e],s=>S0(s)==="valve").nodes;return new Set([...i].filter(s=>S0(s)==="valve"))}function yl(n,t){const{from:e,to:i}=Wm(n),s=Xm(["W-SRC"],a=>t.has(a),n),o=new Set(s.pipes);[e,i].some(a=>s.nodes.has(a)&&!t.has(a))&&o.add(n);const r=Wu.filter(a=>a.kind==="building"&&!s.nodes.has(a.id));return{wet:o,dry:r.map(a=>a.id),homes:r.reduce((a,c)=>a+c.homes,0)}}function tE(n,t){const e=Qw(n),i=yl(n,t),s=yl(n,e).homes;return{verdict:i.wet.has(n)?"leak":i.homes>s?"wide":[...e].some(r=>!t.has(r))?"back":"ok",homes:i.homes,best:s}}const w0=[{name:_("광장 타일"),emoji:"⛲"},{name:_("언덕 타일"),emoji:"⛰️"},{name:_("바닷가 타일"),emoji:"🏖️"}],yr=[0,1,0,2,0,1],da=32,du=26776,$m=935,E0=Math.round(du/$m),eE=()=>({served:new Set,shelf:new Set,bakes:0});function nE(n,t){const e=[...t].filter(a=>!n.served.has(a)),i=new Set(e.map(a=>yr[a]));if(i.size!==1)return{oven:n,result:i.size?"mixed":"empty",left:0};const[s]=i,o=n.shelf.has(s),r=new Set([...n.served,...e]);return{oven:{served:r,shelf:new Set([...n.shelf,s]),bakes:n.bakes+(o?0:1)},result:o?"shelf":"baked",left:yr.filter((a,c)=>a===s&&!r.has(c)).length}}const bn=[{key:"map",hint:_("섬 지도를 살펴봐요"),why:_("전망대에서 보니 섬 지도 한 조각이 비어 있어요.")},{key:"qa",hint:_("꼬인 땅 모양을 풀어요"),why:_("조각에 넣을 땅 모양이 꼬여 있어요. 먼저 바로잡아요."),layer:{key:"shape",name:_("건물 모양")}},{key:"sql",hint:_("필요한 기록을 빨리 찾아요"),why:_("모양마다 기록을 붙여야 해요. 빨리 찾는 방법을 배워요."),layer:{key:"record",name:_("건물 기록")}},{key:"api",hint:_("지도 타일을 구워요"),why:_("이제 누구나 볼 수 있게 지도 타일로 구워요."),layer:{key:"tile",name:_("바탕 타일")}},{key:"twin",hint:_("땅속 관로를 살펴요"),why:_("땅 위는 다 됐어요. 땅속 관로도 확인해요."),layer:{key:"pipe",name:_("땅속 관로")}},{key:"map",hint:_("완성된 조각을 3D로 봐요"),why:_("이제 조각을 2D와 3D로 바꿔 봐요."),layer:{key:"height",name:_("3D 높이")}}],iE=bn.flatMap(n=>n.layer?[n.layer.key]:[]),sE=[{key:"qa",line:_("잘못된 공간데이터를 찾아 고쳤어요")},{key:"sql",line:_("느린 조회를 색인으로 줄였어요")},{key:"api",line:_("지도 타일을 한 번만 구워 가볍게 보냈어요")},{key:"twin",line:_("터진 관을 찾아 알맞은 밸브만 잠갔어요")},{key:"map",line:_("같은 자리를 2D와 3D로 바꿔 봤어요")}];function oE(n){const t=typeof n=="object"&&n!==null?n:{};return{step:Number.isInteger(t.step)&&t.step>=0&&t.step<bn.length?t.step:0,finished:t.finished===!0}}function rE(n,t){var i;if(((i=bn[n.step])==null?void 0:i.key)!==t)return n;const e=n.step+1;return{step:e,finished:n.finished||e===bn.length}}const aE=n=>bn.slice(0,n).flatMap(t=>t.layer?[t.layer.key]:[]),sn={x:100,z:-100,size:100},cE=(n,t)=>n>sn.x&&n<sn.x+sn.size&&t>sn.z&&t<sn.z+sn.size;function lE(n,t=55){const e=(i,s)=>i>sn.x-t&&i<sn.x+sn.size+t&&s>sn.z-t&&s<sn.z+sn.size+t;return{buildings:n.buildings.filter(i=>e(i.x,i.z)).map(i=>({...i,floors:Math.max(1,Math.round(i.height*oi/3.3)),inside:cE(i.x,i.z)})),roads:n.roads.filter(i=>i.horizontal?e(sn.x+1,i.at):e(i.at,sn.z+1))}}function hE(n){let t=-1;return n.buildings.forEach((e,i)=>{e.inside&&(t<0||e.height>n.buildings[t].height)&&(t=i)}),t}const fE=1.7,uE=.42;function Kh(n,t,e,i){const s=n-(sn.x+sn.size/2),o=t-(sn.z+sn.size/2),r=uE*i,a=s*Math.sin(r)+o*Math.cos(r);return[s*Math.cos(r)-o*Math.sin(r),a*(1-.42*i)-e*fE*i*.82]}const T0="http://www.w3.org/2000/svg",dE={주거:["#fcd9a5","#e3b475","#cf9d5c"],상업:["#fca5a5","#e07f7f","#c96a6a"],업무:["#a5b4fc","#7f8fe0","#6b7bcb"],공공:["#86efac","#5fcc87","#4db574"]},pE=["#e7e5e4","#d6d3d1","#c4c0bc"],Wc=3.2;function qm(n,t,e){const[i,s]=t?[364,372]:[640,372],o=document.createElementNS(T0,"svg");o.setAttribute("viewBox",`${-i/2} ${-s/2} ${i} ${s}`),o.setAttribute("class","piece"),o.setAttribute("role","group"),o.setAttribute("aria-label",e);const r=(S,P,I=o)=>{const C=document.createElementNS(T0,S);return C.setAttribute("class",P),I.append(C),C};let a=0;const c=S=>S.map(([P,I,C])=>{const[N,B]=Kh(P,I,C,a);return`${(N*Wc).toFixed(1)},${(B*Wc).toFixed(1)}`}).join(" "),l=(S,P,I,C,N=0)=>[[S,P,N],[I,P,N],[I,C,N],[S,C,N]],h=160,{x:f,z:d,size:u}=sn,m=[],v=(S,P,I="polygon")=>m.push({el:r(I,S),at:P});v("land",l(f-h,d-h,f+u+h,d+u+h));const g=(S,P,I,C)=>{const N=S.width/2;v(C,S.horizontal?l(P,S.at-N,I,S.at+N):l(S.at-N,P,S.at+N,I))};for(const S of n.roads)g(S,(S.horizontal?f:d)-h,(S.horizontal?f:d)+u+h,"way");v("blank",l(f,d,f+u,d+u)),v("land own",l(f,d,f+u,d+u));for(const S of n.roads){const P=S.horizontal?f:d;S.at>(S.horizontal?d:f)-4&&S.at<(S.horizontal?d:f)+u+4&&g(S,P,P+u,"way own")}v("pipe-line",[[f+3,d+u,0],[f+3,d+3,0],[f+u,d+3,0]],"polyline"),v("pipe-line",[[f+3,d+u*.52,0],[f+u*.98,d+u*.52,0]],"polyline");const p=r("text","hole");p.setAttribute("text-anchor","middle"),p.setAttribute("dy","22"),p.textContent="?";const M=r("g","city"),w=n.buildings.map(S=>{const P=r("g",S.inside?"b own":"b",M);for(const I of["side","front","roof"])r("polygon",I,P);return P}),y={el:r("polygon","edge"),at:l(f,d,f+u,d+u)};let R=new Set;const A=(S,P)=>{const[I,C,N]=!S.inside||R.has("record")?dE[S.use]:pE,[B,F,J]=[...P.children];J.setAttribute("fill",I),F.setAttribute("fill",C),B.setAttribute("fill",N)};function D(){for(const S of[...m,y])S.el.setAttribute("points",c(S.at));n.buildings.forEach((S,P)=>{const[I,C,N,B,F]=[S.x-S.hx,S.x+S.hx,S.z-S.hz,S.z+S.hz,S.height],[J,H,nt]=[...w[P].children];J.setAttribute("points",c([[C,N,0],[C,B,0],[C,B,F],[C,N,F]])),H.setAttribute("points",c([[I,B,0],[C,B,0],[C,B,F],[I,B,F]])),nt.setAttribute("points",c(l(I,N,C,B,F)))})}const z=S=>S.z*Math.cos(.42)+S.x*Math.sin(.42);M.append(...n.buildings.map((S,P)=>P).sort((S,P)=>z(n.buildings[S])-z(n.buildings[P])).map(S=>w[S]));const x={svg:o,shapes:w,setLayers(S){R=new Set(S);for(const P of["shape","record","tile","pipe"])o.classList.toggle(`has-${P}`,R.has(P));o.classList.toggle("whole",R.has("tile")),n.buildings.forEach((P,I)=>A(P,w[I]))},setTilt(S){a=S,D()},get tilt(){return a},mark(S,P=!1){w.forEach((I,C)=>{I.classList.toggle("picked",C===S),I.classList.toggle("good",C===S&&P)})},pick(S,P){const I=o.getScreenCTM();if(!I)return null;const C=new DOMPoint(S,P).matrixTransform(I.inverse());let N=null,B=26;return n.buildings.forEach((F,J)=>{if(!F.inside)return;const[H,nt]=Kh(F.x,F.z,0,a).map(et=>et*Wc),$=Kh(F.x,F.z,F.height,a)[1]*Wc,ht=Math.hypot(C.x-H,C.y-Math.max($,Math.min(nt,C.y)));ht<B&&(B=ht,N=J)}),N}};return x.setLayers([]),D(),x}const mE="http://www.w3.org/2000/svg";function Be(n,t,e,i){const s=document.createElementNS(mE,n);for(const[o,r]of Object.entries(t))s.setAttribute(o,String(r));return i!==void 0&&(s.textContent=i),e==null||e.append(s),s}function gE(n,t,e,i){let s=null;n.innerHTML=`
    <div class="room-head"><span class="emoji" aria-hidden="true"></span><div><span class="d-label"></span><h2 id="room-title" tabindex="-1"></h2></div>
      <button type="button" class="room-close" data-close aria-label="${_("체험 닫기")}">✕</button></div>
    <p class="room-brief"></p>
    <div class="room-stage"></div>
    <p class="room-say" role="status"></p>
    <div class="room-acts"></div>`;const o=x=>n.querySelector(x),r=o(".room-stage"),a=o(".room-acts"),c=(x,S="")=>{o(".room-say").textContent=x,o(".room-say").className=`room-say ${S}`};function l(x,S,P="btn-primary",I=a){const C=document.createElement("button");return C.type="button",C.className=P,C.textContent=x,C.addEventListener("click",S),I.append(C),C}function h(x){o(".room-brief").textContent=x,r.replaceChildren(),a.replaceChildren(),o("h2").focus()}function f(x=0){const S=Gc[x];h($t`${x+1}/${Gc.length} · ${S.name} — 꼭짓점을 끌어서 꼬인 선을 풀어 주세요.`);let P=S.points;const I=Be("svg",{viewBox:`0 0 ${Zi[0]} ${Zi[1]}`,class:"floor",role:"group","aria-label":$t`꼬인 도형: ${S.name}`}),C=Be("g",{class:"grid"},I);for(let pt=40;pt<Zi[0];pt+=40)Be("line",{x1:pt,y1:0,x2:pt,y2:Zi[1]},C);for(let pt=40;pt<Zi[1];pt+=40)Be("line",{x1:0,y1:pt,x2:Zi[0],y2:pt},C);const N=Be("polygon",{"fill-rule":"evenodd"},I),B=Be("g",{class:"mark"},I);Be("circle",{r:20},B),Be("path",{d:"M-7 -7L7 7M7 -7L-7 7"},B);const F=P.map((pt,Z)=>{const lt=Be("g",{class:"dot",tabindex:0,role:"button","aria-label":$t`꼭짓점 ${Z+1}. 방향키로 옮겨요`},I);return Be("circle",{r:15},lt),Be("text",{"text-anchor":"middle",dy:6},lt,String(Z+1)),lt.addEventListener("keydown",wt=>{const Q={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]};Q[wt.key]&&(wt.preventDefault(),P=b0(P,Z,[P[Z][0]+Q[wt.key][0],P[Z][1]+Q[wt.key][1]]),H())}),lt}),J=l(_("도장 받기"),()=>{if(M0(P).ok){if(x+1<Gc.length)return f(x+1);R(_("두 도형 모두 검수를 통과했어요!"))}});function H(){const pt=M0(P);N.setAttribute("points",P.map(Z=>Z.join(",")).join(" ")),I.classList.toggle("good",pt.ok),F.forEach((Z,lt)=>Z.setAttribute("transform",`translate(${P[lt].join(" ")})`)),B.style.display=pt.ok?"none":"",pt.ok||B.setAttribute("transform",`translate(${pt.at.map(Math.round).join(" ")})`),J.disabled=!pt.ok,J.textContent=pt.ok?x+1<Gc.length?_("통과! 다음 도형 →"):_("검수 도장 받기"):_("선을 풀면 통과"),pt.ok?c(_("선이 풀렸어요. 이제 면적을 제대로 잴 수 있어요."),"ok"):c({cross:_("빨간 표시에서 선이 서로 지나가요. 이대로는 면적도 틀리게 나와요."),touch:_("꼭짓점이 다른 선에 붙어 있어요. 조금 더 떼어 주세요."),flat:_("너무 납작해요. 조금 더 펼쳐 주세요.")}[pt.reason],"bad")}let nt=null;const $=pt=>{const Z=I.getBoundingClientRect();return[(pt.clientX-Z.left)/Z.width*Zi[0],(pt.clientY-Z.top)/Z.height*Zi[1]]},ht=(pt,Z)=>Math.hypot(P[Z][0]-pt[0],P[Z][1]-pt[1]);I.addEventListener("pointerdown",pt=>{const Z=$(pt),lt=P.map((wt,Q)=>Q).sort((wt,Q)=>ht(Z,wt)-ht(Z,Q))[0];ht(Z,lt)>60||(nt=lt,I.setPointerCapture(pt.pointerId),F[lt].classList.add("held"))}),I.addEventListener("pointermove",pt=>{nt!==null&&(P=b0(P,nt,$(pt)),H())});const et=()=>{nt=null,F.forEach(pt=>pt.classList.remove("held"))};I.addEventListener("pointerup",et),I.addEventListener("pointercancel",et),r.append(I),H()}const d=40;function u(x){const S=Math.ceil(x/d),P=Be("svg",{viewBox:`0 0 ${d*16} ${S*16}`,class:"shelf","aria-hidden":"true"}),I=Array.from({length:x},(C,N)=>Be("rect",{x:N%d*16+1.5,y:Math.floor(N/d)*16+1.5,width:13,height:13,rx:2.5},P));return{svg:P,fill:C=>I.forEach((N,B)=>N.classList.toggle("read",B<C))}}function m(x,S){const P=document.createElement("div");P.className="lane",P.innerHTML=`<div class="lane-top"><b>${x}</b><span class="n"></span></div>`;const I=u(S);return P.append(I.svg),r.append(P),{fill(C,N=$t`${C}칸 읽음`){I.fill(C),P.querySelector(".n").textContent=N}}}function v(){h(_("도서관에 이력 3만 건이 있어요. ACC-00001 계정의 ‘발송 완료’ 중 가장 최근 20건을 찾아 주세요. (한 칸 = 읽은 버퍼 1개)"));let x=0;const S=m(_("① 책장을 처음부터 넘기기"),fr);S.fill(0),c(_("먼저 색인 없이 찾아 봐요. 버튼을 눌러 책장을 넘기세요."));const P=l(_("📖 넘기기"),()=>{if(x=Kw(x),S.fill(x),x<fr){c(x>fr/2?_("20건쯤은 이미 봤지만 멈출 수 없어요. 더 최근 것이 뒤에 있을지도 몰라요."):_("아직이에요. 다른 계정 이력이 잔뜩 섞여 있어요."));return}P.remove(),c($t`${fr}칸을 다 읽고, 모은 것을 최신순으로 정렬하고서야 20건을 골랐어요. 이번엔 색인 카드를 골라 보세요.`,"bad"),I()});function I(){const C=document.createElement("div");C.className="cards",C.setAttribute("role","group"),C.setAttribute("aria-label",_("색인 카드 고르기"));for(const N of Jw){const B=l("",()=>{if(c(N.note,N.right?"ok":"bad"),!N.right)return B.classList.add("wrong");C.remove(),m(_("② 색인 카드로 찾기"),jh).fill(jh),l(_("결과 보기"),()=>R($t`같은 20건인데 읽은 양이 ${fr}칸에서 ${jh}칸으로 줄었어요!`)).focus()},"index-card",C);B.innerHTML=`<small>${_("색인")}</small><b>${N.title}</b><code>${N.columns}</code>`}r.append(C),C.firstElementChild.focus()}}const g={"W-SRC":[52,140],"V-W1":[160,140],"W-J1":[262,140],"V-W2":[370,72],"V-W3":[370,208],"W-B1":[560,36],"W-B2":[560,106],"W-B3":[560,176],"W-B4":[560,246]},p={"W-SRC":[180,30],"V-W1":[180,98],"W-J1":[180,164],"V-W2":[92,224],"V-W3":[268,224],"W-B1":[47,316],"W-B2":[136,316],"W-B3":[224,316],"W-B4":[313,316]};function M(x=0){const{pipe:S,brief:P}=Zh[x];h(`${x+1}/${Zh.length} · ${P}`);const I=innerWidth<620,C=I?p:g,N=new Set,B=Be("svg",{viewBox:I?"0 0 360 350":"0 0 640 282",class:"pipes",role:"group","aria-label":_("상수관 그림. 밸브를 누르면 잠기고 열려요")}),F=Ra.map(et=>Be("line",{x1:C[et.from][0],y1:C[et.from][1],x2:C[et.to][0],y2:C[et.to][1],class:et.id===S?"pipe broken":"pipe"},B)),J=Ra.find(et=>et.id===S),H=Be("g",{class:"burst",transform:`translate(${(C[J.from][0]+C[J.to][0])/2} ${(C[J.from][1]+C[J.to][1])/2})`},B);Be("circle",{r:15},H),Be("text",{"text-anchor":"middle",dy:6},H,"💥");const nt=[];for(const et of Wu){const[pt,Z]=C[et.id],lt=Be("g",{class:`node ${et.kind}`,transform:`translate(${pt} ${Z})`},B);if(et.kind==="building"){const wt=I?82:124;Be("rect",{x:-wt/2,y:-26,width:wt,height:52,rx:9},lt),Be("text",{"text-anchor":"middle",dy:-4,class:"name"},lt,et.label);const Q=Be("text",{"text-anchor":"middle",dy:15,class:"state"},lt);nt.push(()=>{const gt=yl(S,N).dry.includes(et.id);lt.classList.toggle("dry",gt),Q.textContent=gt?$t`단수 ${et.homes}세대`:$t`${et.homes}세대`})}else if(et.kind==="valve"){lt.setAttribute("tabindex","0"),lt.setAttribute("role","switch"),lt.setAttribute("aria-label",$t`${et.label} 잠그기`),Be("circle",{r:30,class:"hit"},lt),Be("circle",{r:19},lt);const wt=Be("path",{d:"M-9 0H9M0 -9V9",class:"wheel"},lt),Q=I&&et.id!=="V-W1"?pt<180?-26:26:0,gt=I?Be("text",{class:"name","text-anchor":Q<0?"end":"start",x:Q||26,dy:5},lt):Be("text",{class:"name","text-anchor":"middle",dy:et.id==="V-W3"?38:-28},lt),Lt=()=>{N.delete(et.id)||N.add(et.id),$()};lt.addEventListener("click",Lt),lt.addEventListener("keydown",St=>{St.key!=="Enter"&&St.key!==" "||(St.preventDefault(),Lt())}),nt.push(()=>{const St=N.has(et.id);lt.classList.toggle("shut",St),lt.setAttribute("aria-checked",String(St)),wt.setAttribute("transform",St?"rotate(45)":""),gt.textContent=St?$t`${et.label} 잠금`:et.label})}else Be("circle",{r:et.kind==="source"?22:9},lt),et.kind==="source"&&(Be("text",{"text-anchor":"middle",dy:7,class:"pic"},lt,"💧"),Be("text",{class:"name","text-anchor":I?"start":"middle",x:I?30:0,dy:I?5:-30},lt,et.label))}function $(){const{wet:et,homes:pt}=yl(S,N);Ra.forEach((Z,lt)=>F[lt].classList.toggle("wet",et.has(Z.id))),H.classList.toggle("leaking",et.has(S));for(const Z of nt)Z();c(N.size?$t`지금 ${pt?$t`${pt}세대가 단수예요`:_("단수된 집은 없어요")}. ${et.has(S)?_("물은 아직 새고 있어요."):_("새던 물은 멈췄어요.")}`:_("밸브를 눌러 잠가 보세요."))}const ht=l(_("이대로 수리 시작"),()=>{const et=tE(S,N);if(et.verdict==="leak")return c(_("아직 물이 새고 있어요. 배수지에서 터진 곳까지 오는 길을 막아야 해요."),"bad");if(et.verdict==="wide")return c($t`물은 멈췄지만 ${et.homes}세대가 단수예요. 터진 곳에 더 가까운 밸브만 잠그면 ${et.best}세대로 줄어요.`,"bad");if(et.verdict==="back")return c(_("위쪽 물은 멈췄지만, 아래쪽 관에 남은 물이 거꾸로 흘러나와요. 양쪽을 모두 막아 주세요."),"bad");if(x+1<Zh.length){c($t`딱 맞아요! 단수를 ${et.best}세대로 막았어요.`,"ok"),B.classList.add("done"),ht.remove(),l(_("다음 관 →"),()=>M(x+1)).focus();return}R(_("두 곳 모두 막았어요! 굵은 관은 네 건물이 다 단수라 우회 급수가 필요해요."))});r.append(B),$()}function w(){h($t`손님 ${yr.length}명이 타일을 주문했어요. 같은 타일 주문을 모두 고르고 구워 주세요.`);let x=eE();const S=new Set,P=document.createElement("div");P.className="orders",P.setAttribute("role","group"),P.setAttribute("aria-label",_("타일 주문표"));const I=document.createElement("p");I.className="oven-count";const C=yr.map((H,nt)=>{const $=l("",()=>{S.delete(nt)||S.add(nt),B()},"order",P);return $.innerHTML=`<small>${$t`주문 ${nt+1}`}</small><i aria-hidden="true">${w0[H].emoji}</i><b>${w0[H].name}</b>`,$}),N=l(_("🔥 굽기"),()=>{var nt;const H=nE(x,S);if(H.result==="mixed")return c(_("서로 다른 타일은 한 번에 구울 수 없어요. 같은 타일만 골라 주세요."),"bad");if(x=H.oven,S.clear(),B(),x.served.size===yr.length)return F();H.result==="shelf"?c(_("선반에 있던 타일이라 굽지 않고 바로 꺼내 줬어요."),"ok"):H.left?c($t`한 번 구웠어요. 같은 주문이 ${H.left}건 남았는데, 이제 선반에서 꺼내 줄 수 있어요.`):c(_("한 번 굽고, 기다리던 사람 모두에게 나눠 줬어요."),"ok"),(nt=C.find($=>!$.disabled))==null||nt.focus()});function B(){C.forEach((H,nt)=>{const $=x.served.has(nt);H.disabled=$,H.classList.toggle("done",$),H.setAttribute("aria-pressed",String(S.has(nt)))}),N.disabled=!S.size,I.textContent=$t`나눠 준 타일 ${x.served.size}장 · 구운 횟수 ${x.bakes}번`}r.append(P,I),c(_("같은 그림의 주문표를 눌러 모아 보세요.")),B();function F(){h($t`이번에는 같은 타일 주문이 한꺼번에 ${da}건! 아직 구워 둔 것이 없어요.`);const H=document.createElement("div");H.className="crowd",H.setAttribute("aria-hidden","true"),H.innerHTML=Array.from({length:da},()=>"<span>🙋</span>").join(""),r.append(H),c($t`${yr.length}건을 ${x.bakes}번만 구웠어요! 이번에도 묶어서 구워 볼까요?`,"ok"),l($t`🔥 ${da}건을 묶어 한 번 굽기`,()=>{H.querySelectorAll("span").forEach((nt,$)=>{nt.textContent="⛲",nt.className="fed",nt.style.animationDelay=`${$*12}ms`}),a.replaceChildren(),c($t`첫 주문을 굽는 동안 나머지 ${da-1}건은 기다렸다가 같은 타일을 받았어요.`,"ok"),l(_("이제 보내기 →"),J).focus()}).focus()}function J(){h(_("구운 타일을 어떻게 보낼까요? 더 가벼운 쪽을 골라 보세요.")),c("");const H=document.createElement("div");H.className="cards two",H.setAttribute("role","group"),H.setAttribute("aria-label",_("보내는 방법 고르기"));const nt=Math.round(du/E0),$=()=>{H.remove();for(const[et,pt]of[[_("그림 타일 (PNG 512×512)"),du],[_("벡터 타일 (MVT)"),$m]]){const Z=Math.max(1,Math.round(pt/nt));m(et,Z).fill(Z,$t`${pt.toLocaleString("en-US")}바이트`)}},ht=(et,pt,Z,lt)=>{const wt=l("",()=>{if(!lt)return wt.classList.add("wrong"),c(_("그림 타일도 많이 쓰는 방법이에요. 하지만 그림 전체를 보내서 더 무거워요."),"bad");$(),c($t`받는 쪽이 모양을 직접 그려서 보내는 양이 약 ${E0}분의 1이에요.`,"ok"),l(_("결과 보기"),()=>R($t`주문 ${da}건을 한 번 굽고, 가볍게 보냈어요!`)).focus()},"index-card",H);wt.innerHTML=`<small>${pt}</small><b>${et}</b><span>${Z}</span>`};ht(_("그림 타일"),"PNG",_("다 그린 그림을 보내요"),!1),ht(_("벡터 타일"),"MVT",_("모양과 좌표만 보내요"),!0),r.append(H),H.firstElementChild.focus()}}function y(){h(_("이 동네에서 가장 높은 건물을 찾아 눌러 주세요."));const x=hE(t),S=qm(t,innerWidth<620,_("섬 지도의 한 조각"));S.setLayers(iE);let P=!1,I=null,C=!1;const N=()=>S.shapes.forEach((H,nt)=>{const $=t.buildings[nt];$.inside&&H.setAttribute("aria-label",P?$t`건물 ${nt+1}, ${$.floors}층`:$t`건물 ${nt+1}`)}),B=H=>{if(C)return;I=H;const nt=P&&H===x;if(S.mark(H,nt),!P)return c(_("위에서 보면 모두 납작해서 높이를 알 수 없어요. 3D로 바꿔 보세요."),"bad");if(!nt)return c($t`${t.buildings[H].floors}층이에요. 더 높은 건물이 있어요.`,"bad");C=!0,c($t`찾았어요! ${t.buildings[H].floors}층이에요. 이제 2D로 돌아가 같은 자리에 있는지 보세요.`,"ok"),J.focus()};S.shapes.forEach((H,nt)=>{t.buildings[nt].inside&&(H.setAttribute("tabindex","0"),H.setAttribute("role","button"),H.addEventListener("keydown",$=>{$.key!=="Enter"&&$.key!==" "||($.preventDefault(),B(nt))}))}),S.svg.addEventListener("click",H=>{const nt=S.pick(H.clientX,H.clientY);nt!==null&&B(nt)});let F=0;const J=l(_("🏙️ 3D로 보기"),()=>{P=!P,J.textContent=_(P?"🗺️ 2D로 보기":"🏙️ 3D로 보기"),N();const H=S.tilt,nt=P?1:0,$=++F,ht=performance.now(),et=pt=>{if($!==F||!S.svg.isConnected)return;const Z=e?1:Math.min(1,Math.max(0,pt-ht)/600);S.setTilt(H+(nt-H)*Z*Z*(3-2*Z)),Z<1&&requestAnimationFrame(et)};et(ht),C&&!P?(c(_("보던 자리 그대로예요. 표시한 건물이 같은 곳에 있어요."),"ok"),J.remove(),l(_("결과 보기"),()=>R(_("3D로 높이를 보고, 2D에서 같은 자리를 확인했어요!"))).focus()):c(_(P&&I===null?"이제 높이가 보여요. 가장 높은 건물을 눌러 보세요.":P?"고른 건물은 그 자리에 있어요. 이것이 가장 높을까요? 가장 높은 건물을 눌러 보세요.":"지금은 2D예요. 건물을 누르거나 3D로 바꿔 보세요."))});N(),r.append(S.svg),c(_("지금은 2D예요. 건물을 누르거나 3D로 바꿔 보세요."))}function R(x){const S=s,P=Ae.find(B=>B.key===S.key);h("");const I=document.createElement("div");I.className="room-end",I.innerHTML='<span class="stamp" aria-hidden="true"></span><div><strong></strong><p></p></div>',I.querySelector(".stamp").textContent=S.stamp,I.querySelector("strong").textContent=x,I.querySelector("p").textContent=S.real,r.append(I),c("");const C=document.createElement("a");C.className="btn-primary",C.href=P.href,C.target="_blank",C.rel="noreferrer",C.textContent=P.href.includes("duduri97.github.io")?_("진짜 데모 열기 ↗"):_("진짜 저장소 열기 ↗"),C.addEventListener("click",()=>i.project(S.key)),a.append(C),i.solved(S.key);const N=i.after(S.key);if(N){r.append(N.body),C.className="btn-ghost";const[B]=N.acts.map(A);return a.append(C),B.focus()}l(_("다시 해 보기"),()=>z(S),"btn-ghost"),l(_("섬으로 돌아가기"),()=>n.close(),"btn-ghost"),C.focus()}const A=x=>l(x.label,x.run,x.ghost?"btn-ghost":"btn-primary");function D(x,S,P){o(".emoji").textContent=x,o(".d-label").textContent=S,o("h2").textContent=P}function z(x){({qa:f,sql:v,twin:M,api:w,map:y})[x.key]()}return o("[data-close]").addEventListener("click",()=>n.close()),n.addEventListener("close",()=>{s=null,r.replaceChildren(),a.replaceChildren(),i.closed()}),{open(x){s||(s=Hs.find(S=>S.key===x),D(s.emoji,$t`${s.place} · 30초 체험`,s.title),z(s),n.open||n.showModal(),o("h2").focus(),i.started(x))},show(x){s=null,D(x.emoji,x.label,x.title),h(x.brief),c(""),r.append(...x.body);const[S]=x.acts.map(A);n.open||n.showModal(),n.scrollTop=0,S==null||S.focus({preventScroll:!0})},close:()=>n.close(),get busy(){return n.open},get current(){return(s==null?void 0:s.key)??null}}}const Xu=n=>Ae.find(t=>t.key===n),xE=()=>innerWidth<620;function $u(n,t){const e=document.createElement("div");e.className="piece-box";const i=qm(n,xE(),_("섬 지도의 한 조각"));i.setLayers(aE(t)),t>=bn.length&&i.setTilt(1);const s=document.createElement("ul");return s.className="piece-layers",bn.forEach((o,r)=>{if(!o.layer)return;const a=document.createElement("li");a.className=r<t?r===t-1?"on new":"on":"",a.textContent=`${r<t?"✓":"·"} ${o.layer.name}`,s.append(a)}),e.append(i.svg,s),e}function Ym(n,t){const e=Xu(bn[n].key);return[{label:$t`${e.emoji} ${e.place}까지 바로 가기`,run:t.ride},{label:_("🚶 걸어가기"),run:t.walk,ghost:!0}]}function _E(n,t){return{emoji:"🧩",label:_("언덕 위 전망대 · 이야기"),title:_("지도 한 조각이 비었어요"),brief:_("전망대에서 섬 지도를 펴 보니 한 동네가 통째로 비어 있어요. 건물을 돌며 한 겹씩 채워 봐요."),body:[$u(n,1)],acts:Ym(1,t)}}function A0(n,t,e,i){const s=$u(n,t),o=document.createElement("p");return o.className="piece-line",o.textContent=$t`🧩 지도에 ‘${bn[t-1].layer.name}’ 한 겹을 채웠어요.`,s.prepend(o),{body:s,acts:t<bn.length?Ym(t,e):[{label:_("🎉 완성된 지도 보기"),run:i}]}}function yE(n,t,e){const i=Xu(n);return{emoji:i.emoji,label:`${i.place} · ${i.name}`,title:_("전에 풀어 둔 곳이에요"),brief:t,body:[],acts:e}}function vE(n,t,e){const i=document.createElement("ul");i.className="deeds";for(const o of sE){const r=Xu(o.key),a=document.createElement("li"),c=document.createElement("span");c.innerHTML=`<i aria-hidden="true">${r.emoji}</i>`,c.append(o.line);const l=document.createElement("a");l.href=r.href,l.target="_blank",l.rel="noreferrer",l.textContent=`${r.name} ↗`,l.addEventListener("click",()=>t(r.key)),a.append(c,l),i.append(a)}const s=document.createElement("p");return s.className="deeds-note",s.textContent=_("다섯 저장소는 각각 따로 실행돼요. 이 이야기는 섬에서 하나로 엮어 본 것이고, 지도 조각은 가상 데이터예요."),{emoji:"🎉",label:_("빈 지도를 채워라 · 끝"),title:_("지도가 완성됐어요"),brief:_("다섯 건물에서 한 일이에요. 실제 프로젝트는 여기서 바로 열 수 있어요."),body:[$u(n,bn.length),i,s],acts:[{label:_("섬으로 돌아가기"),run:e}]}}const ME=n=>n<.8?[1080,1350]:[1600,1e3],Xc=n=>String(n).padStart(2,"0"),bE=n=>`portfolio-world-${n.getFullYear()}${Xc(n.getMonth()+1)}${Xc(n.getDate())}-${Xc(n.getHours())}${Xc(n.getMinutes())}.png`,SE=n=>`${n.getFullYear()}. ${n.getMonth()+1}. ${n.getDate()}.`,Os=44,wE=150,va='"Pretendard Variable", Pretendard, sans-serif';function EE(n,t,e){const{width:i,height:s}=n,o=document.createElement("canvas");o.width=i+Os*2,o.height=s+Os+wE;const r=o.getContext("2d");r.fillStyle="#fffdf7",r.fillRect(0,0,o.width,o.height),r.drawImage(n,Os,Os);const a=Os+s;return r.textBaseline="middle",r.fillStyle="#18181b",r.font=`800 50px ${va}`,r.fillText(t,Os+4,a+56),r.fillStyle="#71717a",r.font=`500 27px ${va}`,r.fillText(`${SE(e)}  ·  duduri97.github.io/world`,Os+4,a+106),r.save(),r.translate(o.width-Os-104,a+32),r.rotate(-.16),r.globalAlpha=.9,r.strokeStyle=r.fillStyle="#4f46e5",r.lineWidth=6,r.beginPath(),r.arc(0,0,84,0,Math.PI*2),r.fillStyle="rgba(255, 253, 247, 0.88)",r.fill(),r.stroke(),r.lineWidth=2,r.beginPath(),r.arc(0,0,73,0,Math.PI*2),r.stroke(),r.fillStyle="#4f46e5",r.textAlign="center",r.font=`800 32px ${va}`,r.fillText("WORLD",0,-8),r.font=`700 19px ${va}`,r.fillText("duduri97",0,24),r.restore(),o}function TE(n,t){let e="",i=!1;return n.addEventListener("close",()=>{URL.revokeObjectURL(e),n.replaceChildren(),i?t.retake():t.closed(),i=!1}),n.addEventListener("click",s=>{s.target===n&&n.close()}),{get open(){return n.open},async show(s,o){var f,d;const r=new Date;await((f=document.fonts)==null?void 0:f.load(`800 50px ${va}`,o).catch(()=>{}));const a=await new Promise(u=>EE(s,o,r).toBlob(u,"image/png"));if(!a)return t.failed();e=URL.createObjectURL(a);const c=bE(r);n.innerHTML=`
        <div class="room-head"><div><span class="d-label">duduri97 · Portfolio World</span><h2 id="photo-title" tabindex="-1">${_("📷 기념사진")}</h2></div>
          <button type="button" class="room-close" data-close aria-label="${_("사진 닫기")}">✕</button></div>
        <img class="photo" src="${e}" alt="">
        <p class="photo-note">${_("사진은 이 브라우저 안에서만 만들어지고, 어디에도 보내지 않아요.")}</p>
        <div class="room-acts"><a class="btn-primary" download="${c}" href="${e}">${_("사진 저장")}</a><button type="button" class="btn-ghost" data-share hidden>${_("공유하기")}</button><button type="button" class="btn-ghost" data-again>${_("다시 찍기")}</button></div>`,n.querySelector("img").alt=$t`포트폴리오 월드에서 찍은 기념사진. 장소는 ${o}`,n.querySelector("[data-close]").addEventListener("click",()=>n.close()),n.querySelector("[data-again]").addEventListener("click",()=>{i=!0,n.close()}),n.querySelector("[download]").addEventListener("click",()=>t.kept("save"));const l=n.querySelector("[data-share]"),h={files:[new File([a],c,{type:"image/png"})],title:"Portfolio World",url:`https://duduri97.github.io/world/${Ki==="en"?"?lang=en":""}`};l.hidden=!((d=navigator.canShare)!=null&&d.call(navigator,h)),l.addEventListener("click",()=>{navigator.share(h).then(()=>t.kept("share"),()=>{})}),n.showModal(),n.querySelector("h2").focus()}}}const pi=(n,t)=>{var e,i;return(i=(e=window.portalBeacon)==null?void 0:e.trackWorld)==null?void 0:i.call(e,n,t)},Pt=n=>document.getElementById(n),$i=matchMedia("(prefers-reduced-motion: reduce)").matches,Oi=matchMedia("(pointer: coarse)").matches,_o=Oi||Math.min(innerWidth,innerHeight)<600,il=Pt("d-menu");document.addEventListener("click",n=>{il.open&&!il.contains(n.target)&&(il.open=!1)});function AE(){try{const n=document.createElement("canvas");return!!(n.getContext("webgl2")||n.getContext("webgl"))}catch{return!1}}kg(document.body);document.documentElement.dataset.ready="";AE()?RE():(Pt("intro").hidden=!0,Pt("nogl").hidden=!1);function qi(n,t){try{const e=localStorage.getItem(n);return e?JSON.parse(e):t}catch{return t}}function Yi(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}function RE(){const n=Pt("world"),t=new Pb({canvas:n,antialias:!_o,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,_o?1.25:1.75)),t.shadowMap.enabled=!_o,t.shadowMap.type=P0,t.outputColorSpace=Ke;const e=Xb(),i=w2(),s=Math.min(8,t.capabilities.getMaxAnisotropy()),o=M2(e,{anisotropy:s,lowPower:_o}),{scene:r,ground:a,sun:c,hemi:l,sea:h}=o,f=W2(i,{anisotropy:s,lowPower:_o});r.add(f.group);const d=_S();r.add(d);const u=[a,f.ground,f.group.getObjectByName("bridge-deck")],m=new Zp(Jp(e,i)),v=new Zp([...Jp(e,i),...PS]);let g=m;function p(){g=It==="story"?v:m,Ro(x.x,x.z,g)&&!Ro(x.x,x.z,m)&&(x=rr(...x.x<0?bo:ul))}const M=new Ti(55,1,.3,2e3),w="duduri97-world-visited",y="duduri97-world-char",R="duduri97-world-coins",A="duduri97-world-missions",D=new URLSearchParams(location.hash.slice(1)).get("at"),z=Ae.find(b=>b.key===D);let x=rr(...z?z.door:Bb),S=0,P=.36,I=Oi?17:15,C=null,N=[],B=null,F=!1,J=0,H=!1,nt=!1,$=null,ht=qi(y,"hanbok");ht in Cm||(ht="hanbok");let et=0,pt=0,Z=-1,lt=!0;const wt=new Set,Q={x:0,y:0},gt=new Set(qi(w,[])),Lt="duduri97-world-trials",St=new Set(qi(Lt,[]).filter(Vc)),le="duduri97-world-journey";let ft=oE(qi(le,null)),ut=!1,k=gt.size>=Ae.length;const qt=new Set(qi(R,[])),K=qi(A,{});let q=null;const xt=Pt("btn-lang");xt.textContent=Ki==="ko"?"EN":"한국어",xt.setAttribute("aria-label",Ki==="ko"?"English":"한국어"),xt.lang=Ki==="ko"?"en":"ko",xt.addEventListener("click",()=>{Ug(Ki==="ko"?"en":"ko");const b=new URL(location.href);b.searchParams.delete("lang"),location.replace(b)});let Ct=0,Et=0,U=cS,T=null,W=kc(x.x,x.z),_t=-10;const Tt="duduri97-world-mode",dt="duduri97-world-story";let It=qi(Tt,"tour")==="story"?"story":"tour";const Mt=qi(dt,[]).filter(b=>Il.some(E=>E.key===b));let G=null,te=[...Er],At="wait",jt=0,ie=null,ee=0,Zt=0,we=!1,me=0,ke=0,X=0,Bt=0,mt=!1,yt=1,Ht=0,Wt=1,re=null;const en="duduri97-world-guide";let an=!z&&!gt.size&&!Mt.length&&!qi(en,0)?Gw(x.x,x.z):null,Le=null,cn=null,ln=Ln(ht);r.add(ln);const cs=xS();cs.visible=!1;function Or(b){ht=b,Yi(y,b),r.remove(ln),ln=Ln(b),r.add(ln),ln.add(cs,yn),document.querySelectorAll(".pick-item").forEach(E=>E.setAttribute("aria-checked",String(E.dataset.char===b)))}ln.add(cs),cs.position.set(0,1.25,-.62);const yn=new at;ln.add(yn);const Ts=VS();Ts.position.set(.55,.55,.25);const no=Dl();no.position.set(.35,.85,.2);const io=nw();io.position.set(.55,.45,.25);const ls=Bm();ls.position.set(.45,.9,.35);const As=HS(),kn=GS(),Fn=WS(),Gi=XS(),Rs=$S(),Xa=YS(),so=QS(),En=tw(),Ii=iw(),Di=sw(),L=aw(),Y=cw(),it=hw(),st=dw(),j=mw(),bt=gw(),Nt=Ew($i);let Ft=null;r.add(As,kn,Fn,Gi,Rs,Xa,so,En,Ii,Di,L,Y,it,st,j,bt,Nt);const Kt=[];f.group.traverse(b=>{const E=b.material;(E==null?void 0:E.name)==="big-tree-leaf"&&!Kt.includes(E)&&Kt.push(E)});let oe=[],he=[],Qt=null,Re=0;function be(b,E){b==="creation"&&so.setDay(E?7:0,!0),b==="noah"&&(oe=[],he=[],En.pairs.forEach((V,ot)=>En.resetPair(ot,E)),En.setRain(!1),En.setRainbow(E,!0)),b==="cana"&&(wr.forEach((V,ot)=>Ii.setFilled(ot,E)),Ii.setWine(E),Ii.setFeast(E)),b==="samaritan"&&(Di.setStage(E?"inn":"lying"),Qt=null),b==="zacchaeus"&&(L.setActive(!1),L.setStage(E?"home":"before"),Co.forEach((V,ot)=>L.setRepaid(ot,E)),ie=null),b==="water"&&(Y.setStage("shore"),ee=0),b==="jonah"&&(it.setActive(!1),it.setStage("pier"),En.setRain(!1)),b==="sower"&&st.reset(E),b==="babel"&&(j.setActive(!1),j.reset(E),ke=Ct,X=Bt=0,mt=!1),b==="joseph"&&(bt.setActive(!1),bt.reset(E),yt=1,Ht=0,re=null),b==="star"&&(Nt.setActive(!1),Nt.reset(E),Nt.setPath([]),Ft=null)}for(const b of["creation","noah","cana","samaritan",...Qi.map(E=>E.key)])be(b,Mt.includes(b));Mt.includes("bread")&&(Bs.forEach((b,E)=>kn.setShared(E,!0)),kn.setBaskets(!0)),Mt.includes("sheep")&&Fn.setLostAt("fold"),Mt.includes("home")&&(Rs.visible=!0,At="feast");const hn=mi.map(b=>{const E=qn[b.look],V=Ln(E.kind,E.palette);return V.position.set(b.x,kt(b.x,b.z),b.z),V.rotation.y=b.heading,r.add(V),V}),fn=mi.map(b=>{const E=document.createElement("div");return E.className="lm-label npc",E.innerHTML=`<b>💬</b>${b.name}`,Pt("labels").appendChild(E),E}),Ue=Tr.map(()=>{const b=document.createElement("div");return b.className="lm-label npc say",b.style.display="none",Pt("labels").appendChild(b),b});let Xt=null;const je=mi.findIndex(b=>b.id==="guide");let xe=Z2.map(([b,E,V],ot)=>$2(ot,b,E,V));const ai=xe.map((b,E)=>{const V=hS(["#4f46e5","#0d9488","#e11d48","#d97706"][E%4]);return r.add(V),V});let ve=null,In=0;const vi=J2(i,(b,E)=>!Ro(b,E,m));p();const Ge=uS(vi);r.add(Ge.mesh);const On=dS();r.add(On);const ti=gS();r.add(ti);const Tn=mS();r.add(Tn),K.lanterns&&i.lanterns.forEach((b,E)=>f.setLantern(E,!0));const Dn=Ae.map(b=>{const E=document.createElement("div");return E.className="lm-label",E.innerHTML=`<b>${b.no}</b>${b.place} <small>${b.name}</small>`,Pt("labels").appendChild(E),E});function ei(){Pt("quest-count").textContent=`${gt.size}/${Ae.length}`,Pt("quest-list").innerHTML=Ae.map(E=>`<li class="${gt.has(E.key)?"done":""}"><button type="button" data-go="${E.key}"><span class="n">${gt.has(E.key)?"✓":E.no}</span>${E.emoji} ${E.place}<span class="go">${St.has(E.key)?_("🏅 체험"):gt.has(E.key)?_("봤어요"):_("가기 →")}</span></button></li>`).join(""),Dn.forEach((E,V)=>E.classList.toggle("done",gt.has(Ae[V].key)));const b=Pt("journey-btn");if(b.hidden=It==="story"||ut||!!q,Pt("journey-go").textContent=ft.step>0?$t`이어서 ${ft.step+1}/${bn.length}`:ft.finished?_("✓ 다시 하기"):_("시작 →"),Pt("mode-switch").textContent=_(It==="story"?"🗺️ 미니 미션":"📖 이야기 여정"),It==="story"){Pt("side-title").textContent=_("📖 이야기 여정"),Pt("side-count").textContent=`${Zs.filter(rt=>Mt.includes(rt.key)).length}/${Zs.length}`;const E=rt=>{const fe=(G==null?void 0:G.key)===rt.key,Yt=Mt.includes(rt.key),Ee=Gu(rt.key,Mt),Je=fe?_("진행 중"):Yt?rt.motif:Ee?_("시작점 →"):"🔒";return`<li class="story ${fe?"now":""} ${Yt?"done":""} ${Ee?"":"locked"}"><button type="button" data-chapter="${rt.key}" ${Ee?"":"disabled"}>${Yt?"✓":rt.emoji} ${rt.extra?"":`${Fs(rt)} `}${rt.title}<span class="stars">${Je}</span></button></li>`},V=Qi.filter(rt=>Mt.includes(rt.key)).length;Pt("side-list").innerHTML=`${Zs.map(E).join("")}<li class="story-more"><span>${_("덧붙인 이야기")}</span><small>${V}/${Qi.length} · ${_("순서 없이")}</small></li>${Qi.map(E).join("")}`;const ot=Pt("side-list").querySelector(".now"),vt=Pt("quest");ot&&(vt.scrollTop+=Math.max(0,ot.getBoundingClientRect().bottom-vt.getBoundingClientRect().bottom+12))}else{const E=xi.filter(V=>K[V.key]).length;Pt("side-title").textContent=_("미니 미션"),Pt("side-count").textContent=`${E}/${xi.length}`,Pt("side-list").innerHTML=xi.map(V=>{const ot=(q==null?void 0:q.key)===V.key,vt=K[V.key]?"★".repeat(K[V.key])+"☆".repeat(3-K[V.key]):"";return`<li class="${ot?"now":""}"><button type="button" data-mission="${V.key}">${V.emoji} ${V.title}<span class="stars">${ot?_("진행 중"):vt||_("시작점 →")}</span></button></li>`}).join("")}Pt("coin-count").textContent=`🪙 ${qt.size}/${Ea}`}Pt("quest-list").addEventListener("click",b=>{const E=b.target.closest("button[data-go]");E&&$a(E.dataset.go)}),Pt("side-list").addEventListener("click",b=>{const E=b.target.closest("button[data-chapter]");if(E&&!G){const vt=gi(E.dataset.chapter);Hr(vt.start[0],vt.start[1],`${vt.emoji} ${Fs(vt)} ${vt.title}`);return}const V=b.target.closest("button[data-mission]");if(!V||q)return;const ot=xi.find(vt=>vt.key===V.dataset.mission);Hr(ot.start[0],ot.start[1],`${ot.emoji} ${ot.title}`)});function Ui(b){b!==It&&(q&&Ka(),G&&Vl(!1),ut&&ja(),It=b,p(),Yi(Tt,b),document.querySelectorAll(".mode-item").forEach(E=>E.setAttribute("aria-checked",String(E.dataset.mode===b))),B=null,b==="story"&&Ul(),ei())}function Ul(){var V;const b=cu(Mt)??((V=Qi.find(ot=>!Mt.includes(ot.key)))==null?void 0:V.key);if(!b)return;const E=gi(b);B={x:E.start[0],z:E.start[1],label:`${E.emoji} ${Fs(E)} ${E.title}`}}Pt("mode-switch").addEventListener("click",()=>{Ui(It==="story"?"tour":"story"),Pt("intro").hidden&&(It==="story"?Ne("story",_("이야기 여정"),_("📖 여덟 장면을 걸어요"),_("보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요.")):ae(_("🗺️ 미니 미션으로 바꿨어요"),1500),n.focus())}),Pt("quest").addEventListener("click",b=>{innerWidth<=760&&!b.target.closest("button")&&Pt("quest").classList.toggle("open")});function Br(b,E){return Qp(x.x,x.z,b,E)}function jm(b,E){return Ss(b,E)>0||E>60}function $a(b){const E=Ae.find(V=>V.key===b);E&&(ve!==null&&Fo(),N=jm(x.x,x.z)?[...Qp(x.x,x.z,0,24),...qp(0,24,b)]:qp(x.x,x.z,b),C=N.shift()??null,B={x:E.door[0],z:E.door[1],label:`${E.emoji} ${E.place}`},F=!0,J=0,n.focus())}function Hr(b,E,V){ve!==null&&Fo(),N=Br(b,E),C=N.shift()??null,B={x:b,z:E,label:V},F=!0,J=0,n.focus()}const qa=()=>Pt("toast").hidden=!0;function ae(b,E=3500){const V=Pt("toast");V.textContent=b,V.hidden=!1,clearTimeout(V._h),V._h=window.setTimeout(()=>V.hidden=!0,E)}let qu=0;function Ne(b,E,V,ot="",vt=2900){const rt=Pt("banner");rt.className=`banner ${b}`,Pt("banner-kicker").textContent=E,Pt("banner-title").textContent=V,Pt("banner-sub").textContent=ot,rt.hidden=!0,rt.offsetWidth,rt.hidden=!1,clearTimeout(qu),qu=window.setTimeout(()=>rt.hidden=!0,vt)}function Ya(b){var Yt,Ee;const E=Pt("card");if(!b){E.hidden=!0,E.innerHTML="";return}const V=b.href.includes("duduri97.github.io"),ot=Hs.find(Je=>Je.key===b.key),vt=((Yt=Cs())==null?void 0:Yt.key)===b.key,rt=ot&&(vt||!St.has(b.key)),fe=ot?`<button type="button" class="${rt?"btn-primary":"btn-ghost"}" data-try>${vt?Yu():`${ot.emoji} ${_(rt?"30초 체험":"30초 체험 다시")}`}</button>`:"";E.innerHTML=`
      <div class="card-top"><span class="emoji" aria-hidden="true">${b.emoji}</span><div><span class="d-label">${b.no} · ${b.place}</span><h2>${b.name}</h2></div></div>
      <p>${vt?Cs().why:b.line}</p>
      <span class="stat">${b.stat}</span>
      <div class="actions">
        ${rt?fe:""}
        <a class="${rt?"btn-ghost":"btn-primary"}" href="${b.href}" target="_blank" rel="noreferrer" data-open>${_(V?"데모 열기 ↗":"저장소 열기 ↗")}</a>
        ${V?`<a class="btn-ghost" href="https://github.com/duduri97/${b.repo}" target="_blank" rel="noreferrer">GitHub</a>`:""}
        ${rt?"":fe}
      </div>
      ${Oi?"":`<span class="hint">${ot?"<kbd>E</kbd> "+_("체험")+" · ":""}<kbd>Enter</kbd> ${_(V?"데모 열기 · 계속 걸으면 닫혀요":"저장소 열기 · 계속 걸으면 닫혀요")}</span>`}`,E.hidden=!1,pi("world_card_opened",b.key),B&&Math.hypot(B.x-b.door[0],B.z-b.door[1])<2&&(B=null),gt.has(b.key)||(gt.add(b.key),Yi(w,[...gt]),ei(),(Ee=window.portalBeacon)==null||Ee.trackAction(),!k&&gt.size>=Ae.length?(k=!0,ae(_("🎉 프로젝트 5곳을 모두 둘러봤어요! 고마워요."),5e3)):ae($t`${b.emoji} ${b.place} 발견! (${gt.size}/${Ae.length})`,2200))}Pt("card").addEventListener("click",b=>{$&&b.target.closest("[data-open]")&&pi("world_project_opened",$.key),$&&b.target.closest("[data-try]")&&Nl($.key)});const Vr=lE(e),Bn=gE(Pt("room"),Vr,$i,{started:b=>pi("world_try_started",b),solved:b=>{var E;pi("world_try_completed",b),St.add(b),Yi(Lt,[...St]),zl=((E=Cs())==null?void 0:E.key)===b,zl&&Fl(b),ei()},after:()=>zl?A0(Vr,ft.step,kl,Ju):null,project:b=>pi("world_project_opened",b),closed:()=>{ut&&ft.step>=bn.length&&Km(),$&&Ya($),n.focus(),St.size===Hs.length&&qi(Lt+"-all",0)!==Hs.length&&(Yi(Lt+"-all",Hs.length),ae(_("🏅 체험 다섯 곳을 모두 풀었어요! 고마워요."),5e3))}});function Nl(b){var E;if(!(!Vc(b)||Bn.busy)){if(wt.clear(),Q.x=Q.y=0,C=null,N=[],((E=Cs())==null?void 0:E.key)!==b)return Bn.open(b);if(ft.step===0)return Fl(b),Bn.show(_E(Vr,kl));if(!St.has(b))return Bn.open(b);Bn.show(yE(b,Cs().why,[{label:_("🧩 조각 받고 계속하기"),run:()=>{const{emoji:V,title:ot,place:vt}=Hs.find(fe=>fe.key===b);Fl(b);const rt=A0(Vr,ft.step,kl,Ju);Bn.show({emoji:V,label:vt,title:ot,brief:"",body:[rt.body],acts:rt.acts})}},{label:_("다시 해 보기"),run:()=>Bn.open(b),ghost:!0}]))}}let zl=!1;const Cs=()=>ut&&!q&&!G?bn[ft.step]??null:null,Yu=()=>ft.step===0?_("🧩 지도 펴 보기"):$t`🧩 ${ft.step+1}/${bn.length} 이어 하기`;function ju(){const b=Cs();return b&&($==null?void 0:$.key)!==b.key?Ae.find(E=>E.key===b.key).door:null}const kl={ride:()=>{Bn.close(),Zu(bn[ft.step].key)},walk:()=>{Bn.close(),$a(bn[ft.step].key)}};function Zu(b){if(!$i){const ot=Pt("flash");ot.hidden=!1,window.setTimeout(()=>ot.hidden=!0,350)}Ku(b),B=null;const[E,V]=[x.x+Math.cos(S)*2.2,x.z-Math.sin(S)*2.2];hn[je].position.set(E,kt(E,V),V),n.focus()}function Ku(b){const E=Ae.find(V=>V.key===b);ve!==null&&Fo(),x=rr(E.door[0],E.door[1]),C=null,N=[],S=Math.atan2(E.door[0]-E.x,E.door[1]-E.z)}function Zm(){ut||q||G||It!=="tour"||(Bl(!1),Xt&&Za(),ft.step===0&&pi("world_story_started","atlas"),ut=!0,Pt("quest").classList.remove("open"),Zu(bn[ft.step].key),$&&Ya($),Ne("story",_("프로젝트 이야기"),_("🧩 빈 지도를 채워라"),_("또롱이와 함께 다섯 건물을 돌며 지도 한 조각을 완성해요.")),ei(),ro())}function ja(){ut=!1,hn[je].position.set(mi[je].x,kt(mi[je].x,mi[je].z),mi[je].z),ei(),ro(),$&&Ya($)}function Fl(b){ft=rE(ft,b),Yi(le,{...ft,step:ft.step%bn.length}),ft.step===bn.length&&pi("world_story_completed","atlas"),ro()}function Ju(){Bn.show(vE(Vr,b=>pi("world_project_opened",b),()=>Bn.close()))}function Km(){ft={step:0,finished:!0},ja(),ae(_("🧩 지도를 완성했어요! 이제 자유롭게 둘러보세요."),4e3)}Pt("journey-btn").addEventListener("click",Zm);let Mi=null;const Gr=TE(Pt("photo-room"),{kept:b=>{pi("world_photo_saved",b),b==="save"&&ae(_("📷 사진을 저장했어요"),1800)},retake:()=>Ol(),closed:()=>n.focus(),failed:()=>ae(_("사진을 만들지 못했어요. 다시 찍어 주세요."),2600)});function Ol(){!Pt("intro").hidden||Bn.busy||Gr.open||Mi!==null||(wt.clear(),Q.x=Q.y=0,C=null,N=[],Pt("bigmap").hidden||lo(!1),ve!==null?(xe[ve]={...xe[ve],speed:0},S=xe[ve].heading+.5):(et=1,pt=Ct+3),Mi=Et+1.4,ae(_("📷 하나, 둘, 셋!"),1200))}function Jm(){Mi=null;const[b,E]=ME(n.clientWidth/Math.max(1,n.clientHeight)),V=document.createElement("canvas");V.width=b,V.height=E;const ot=t.getPixelRatio();if(t.setPixelRatio(1),t.setSize(b,E,!1),M.aspect=b/E,M.updateProjectionMatrix(),Tn.visible=!1,t.render(r,M),V.getContext("2d").drawImage(n,0,0,b,E),t.setPixelRatio(ot),Yl(),t.render(r,M),!$i){const vt=Pt("flash");vt.hidden=!1,window.setTimeout(()=>vt.hidden=!0,350)}Gr.show(V,_(kc(x.x,x.z)))}Pt("btn-photo").addEventListener("click",Ol);function Bl(b){an&&(an=null,Le=null,Yi(en,1),Pt("guide").hidden=!0,b&&(pi("world_guide_completed",It),It==="tour"&&ae(_("👍 이제 자유롭게 다녀요. 남쪽 돌다리를 건너면 한옥 마을이에요 🏯"),4500)))}function Qm(){if(!an||Pt("intro").hidden===!1)return;const b=Ww(an,It,{x:x.x,z:x.z,yaw:S,nearBuilding:!!$,riding:ve!==null,inStory:!!G});if(!b)return Bl(!0);const E=!q&&!G&&!ut;if(b!==Le||Pt("guide").hidden===E){Le=b;const V=Gm[It];Pt("guide-n").textContent=`${V.indexOf(b)+1}/${V.length}`,Pt("guide-text").textContent=Xw(b,Oi,an.building),Pt("guide").hidden=!E}}function Qu(){var E;if(!an||q||G||ut)return null;if(Le==="building")return((E=an.building)==null?void 0:E.door)??null;if(Le!=="scooter")return null;const b=[...xe].sort((V,ot)=>Math.hypot(V.x-x.x,V.z-x.z)-Math.hypot(ot.x-x.x,ot.z-x.z))[0];return[b.x,b.z]}Pt("guide-skip").addEventListener("click",()=>{Bl(!1),n.focus()});function tg(b){Xt={npc:b,line:0},Pt("talk-name").textContent=b.name,Pt("talk-line").textContent=b.lines[0],Pt("talk").hidden=!1,Pt("card").hidden=!0}function eg(){if(Xt){if(Xt.line+=1,Xt.line>=Xt.npc.lines.length)return Za();Pt("talk-line").textContent=Xt.npc.lines[Xt.line]}}function Za(){Xt=null,Pt("talk").hidden=!0,$&&(Pt("card").hidden=!1)}function ng(b){ve=b.id,C=null,N=[],et=0,x={...x,x:b.x,z:b.z,y:b.y,vy:0,grounded:!0,heading:b.heading},S=b.heading+Math.PI,ae(_("🛴 스쿠터 탑승! W 가속 · S 브레이크 · A/D 방향 · H 경적"),2600)}function Fo(){if(ve===null)return;const b=xe[ve];xe[ve]={...b,speed:0};const[E,V]=j2(b,g);x=rr(E,V),x.heading=b.heading,ve=null}function td(){var b;if(Xt)return{label:_("다음"),run:eg};if(G){const E=ve===null&&!re&&Ct>=X?zS(G,x.x,x.z,Et):null;if(E)return{label:E,run:()=>hd(!0)}}else if(It==="story"&&!q&&ve===null){const E=DS(x.x,x.z,Mt);if(E)return{label:$t`${E.emoji} ${E.extra?E.title:Fs(E)} 시작`,run:()=>rg(E.key),start:!0}}if(!q&&!G&&It==="tour"){const E=aS(x.x,x.z);if(E)return{label:$t`${E.emoji} ${E.title} 시작`,run:()=>ig(E.key),start:!0}}if(ve===null){const E=E2(x.x,x.z);if(E&&!(ut&&E===mi[je]))return{label:`💬 ${E.name}`,run:()=>tg(E)};if($&&!G&&!q&&Vc($.key)){const{key:ot}=$;return((b=Cs())==null?void 0:b.key)===ot?{label:Yu(),run:()=>Nl(ot)}:{label:$t`${Hs.find(vt=>vt.key===ot).emoji} 체험`,run:()=>Nl(ot)}}const V=Y2(xe,x.x,x.z);return V?{label:_("🛴 타기"),run:()=>ng(V)}:null}return{label:_("내리기"),run:Fo}}function Hl(){var b;(b=td())==null||b.run()}let bi=null;function ed(){try{bi??=new AudioContext;const b=bi.currentTime;for(const[E,V]of[[660,0],[880,.14]]){const ot=bi.createOscillator(),vt=bi.createGain();ot.type="square",ot.frequency.value=E,vt.gain.setValueAtTime(1e-4,b+V),vt.gain.exponentialRampToValueAtTime(.05,b+V+.02),vt.gain.exponentialRampToValueAtTime(1e-4,b+V+.12),ot.connect(vt).connect(bi.destination),ot.start(b+V),ot.stop(b+V+.13)}}catch{}ae(_("빵빵! 🛴"),900)}function oo(b){ve===null&&(et=b,pt=Ct+(b===2?3.2:2))}function ig(b){const E=xi.find(V=>V.key===b);ut&&ja(),q=sS(b,Ct),B=null,C=null,N=[],b==="delivery"&&(cs.visible=!0),b==="lanterns"&&(i.lanterns.forEach((V,ot)=>f.setLantern(ot,!1)),Fc(U).night<.6&&(T=lS(U)+li*.06,ae(_("🌇 해가 지는 중이에요…"),2200))),Ne("start","MISSION",`${E.emoji} ${E.title}`,E.brief),ei(),ro()}function Ka(){(q==null?void 0:q.key)==="delivery"&&(cs.visible=!1),(q==null?void 0:q.key)==="lanterns"&&!K.lanterns&&i.lanterns.forEach((b,E)=>f.setLantern(E,!1)),(q==null?void 0:q.key)==="lanterns"&&K.lanterns&&i.lanterns.forEach((b,E)=>f.setLantern(E,!0)),q=null,ei(),ro()}function ro(){const b=Pt("run"),E=Cs();if(b.classList.toggle("story",!!G||!!E),b.classList.toggle("journey",!!E),G){const ot=gi(G.key);b.hidden=!1,b.innerHTML=`<span>${ot.emoji} ${ot.extra?"":`${Fs(ot)} `}${ot.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">${_("그만두기")}</button>`,Pt("run-p").textContent=rd(),Pt("run-stop").addEventListener("click",()=>{ae(_("이야기를 멈췄어요. 보라색 표시에서 다시 시작할 수 있어요."),2200),Vl(!1),n.focus()});return}if(E){const ot=Ae.find(vt=>vt.key===E.key);b.hidden=!1,b.innerHTML=`<span>${_("🧩 빈 지도를 채워라")}</span><span class="p">${ot.emoji} ${ot.place} · ${E.hint}</span><span class="t">${ft.step+1}/${bn.length}</span><button type="button" id="run-stop">${_("그만두기")}</button>`,Pt("run-stop").addEventListener("click",()=>{ae(_("이야기를 멈췄어요. 왼쪽 위 단추로 이어서 할 수 있어요."),2200),ja(),n.focus()});return}if(!q){b.hidden=!0,b.innerHTML="";return}const V=xi.find(ot=>ot.key===q.key);b.hidden=!1,b.innerHTML=`<span>${V.emoji} ${V.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">${_("그만두기")}</button>`,Pt("run-stop").addEventListener("click",()=>{ae(_("미션을 멈췄어요."),1500),Ka(),n.focus()})}function sg(){var fe;if(!q)return;const b=xi.find(Yt=>Yt.key===q.key),E=new Set(q.done),V=rS(q,i,x.x,x.z,Ct),ot=Ct-q.startedAt,vt=Pt("run-t");if(vt){const Yt=b.limit?Math.max(0,b.limit-ot):ot;vt.textContent=`${Math.floor(Yt/60)}:${String(Math.floor(Yt%60)).padStart(2,"0")}`,vt.classList.toggle("low",!!b.limit&&Yt<15)}const rt=Pt("run-p");if(rt&&(rt.textContent=q.key==="delivery"?_("→ 전망대"):`${q.done.size}/${q.key==="errors"?5:i.lanterns.length}`),q.key==="lanterns")for(const Yt of q.done)E.has(Yt)||f.setLantern(Yt,!0);if(V)if(V.kind==="progress")ae(q.key==="errors"?$t`🧩 꼬인 도형을 고쳤어요 (${V.done}/${V.total})`:$t`🏮 청사초롱을 켰어요 (${V.done}/${V.total})`,1600);else if(V.kind==="success"){const Yt=K[V.key]??0;K[V.key]=Math.max(Yt,V.stars),Yi(A,K),Ne("ok","MISSION CLEAR",`${"★".repeat(V.stars)}${"☆".repeat(3-V.stars)}`,$t`${b.title} 성공! ${Math.round(V.seconds)}초`),(fe=window.portalBeacon)==null||fe.trackAction(),Ka()}else Ne("fail","MISSION FAILED",_("아쉬워요!"),$t`${V.reason}. 시작점에서 다시 도전해요.`),Ka()}function og(){yn.remove(Ts,no,io,ls),Fn.lost.parent===yn&&Fn.setLostAt(Mt.includes("sheep")?"fold":"hill")}function Ja(b,E,V){x=rr(b,E),C=null,N=[],wt.clear(),V&&(S=_a([b,E],V),x.heading=S+Math.PI),nc=!0}function nd(b,E){Fh()!==E&&(Ob(E),ee=0,E?Ja(...Xs[E].spawn,E==="water"?$s:[Xs[E].x+200,Xs[E].z]):Ja(...b.start,[0,b.start[1]]))}function id(b){if(b==="sea")kh(!1),As.setOpen(!1);else if(b==="bread"){const E=Mt.includes("bread");Bs.forEach((V,ot)=>kn.setShared(ot,E)),kn.setBaskets(E)}else if(b==="sheep")Fn.setLostAt(Mt.includes("sheep")?"fold":"hill");else if(b!=="home")be(b,Mt.includes(b));else{const E=Mt.includes("home");Rs.visible=E,At=E?"feast":"wait",te=[...Er]}}function rg(b){var ot;const E=gi(b);ve!==null&&Fo(),cn&&be(cn.key,!0),cn=null,G=US(b,Et),B=null,C=null,N=[],id(b),b==="bread"&&(Bs.forEach((vt,rt)=>kn.setShared(rt,!1)),kn.setBaskets(!1),yn.add(Ts)),b==="sheep"&&(Fn.setLostAt("hill"),yn.add(no)),(b==="creation"||b==="cana")&&be(b,!1),E.extra&&be(b,!1),b==="zacchaeus"&&L.setActive(!0),b==="jonah"&&it.setActive(!0),b==="babel"&&j.setActive(!0),b==="joseph"&&bt.setActive(!0),b==="star"&&Nt.setActive(!0),b==="noah"&&(be("noah",!1),En.setRain(!0)),b==="samaritan"&&(be("samaritan",!1),Qt=[x.x-1.6,x.z-1.6],Di.startPassers()),b==="home"&&(Rs.visible=!1,At="wait",te=[...Er]);const V=Fc(U);E.time==="night"&&V.night<(b==="star"?.96:.6)?(T=ha(U,.86,li),ae(_("🌙 밤이 되는 중이에요…"),2200)):E.time==="dusk"&&!(V.dusk>.4&&V.phase>.5)?(T=ha(U,.73,li),ae(_("🌇 해가 지는 중이에요…"),2200)):E.time==="before-dawn"&&!(V.phase>.05&&V.phase<.18)&&(T=ha(U,.1,li),ae(_("🌌 새벽이 오기 전, 어두운 밤이에요…"),2200)),jt=Ct+1.5,Ne("story",$t`${Fs(E)} · 이야기 여정`,`${E.emoji} ${E.title}`,E.intro,4200),(ot=window.portalBeacon)==null||ot.trackAction(),pi("world_story_started",b),ei(),ro()}function Vl(b){if(!G)return;const E=G.key;G=null,b&&pi("world_story_completed",E),og(),nd(gi(E),null),!b||E==="water"?id(E):gi(E).extra&&(cn={key:E,until:Ct+(E==="star"?60:9)}),ei(),ro()}function sd(b){try{bi??=new AudioContext;const E=bi.currentTime,V=bi.createOscillator(),ot=bi.createGain();V.type="sawtooth",V.frequency.setValueAtTime(520,E),V.frequency.linearRampToValueAtTime(430,E+.45);const vt=bi.createOscillator(),rt=bi.createGain();vt.frequency.value=22,rt.gain.value=30,vt.connect(rt).connect(V.frequency),ot.gain.setValueAtTime(1e-4,E),ot.gain.exponentialRampToValueAtTime(Math.max(2e-4,.05*b),E+.05),ot.gain.exponentialRampToValueAtTime(1e-4,E+.5),V.connect(ot).connect(bi.destination),V.start(E),vt.start(E),V.stop(E+.52),vt.stop(E+.52)}catch{}}function od(){if(!G||ie!==null)return null;const b=Ws(G);return b.hidden||Gl()?null:b.targets.includes("father")?te:r0(G,x.x,x.z)}const Wr=()=>(G==null?void 0:G.key)==="star"&&!!Ws(G).hidden,ag=()=>{var b;return((b=G??cn)==null?void 0:b.key)==="star"&&Fc(U).night>.95};function cg(b){if(!Wr()){Ft&&Nt.setPath([]),Ft=null;return}const E=Math.hypot(xr[0]-x.x,xr[1]-x.z),V=Ft??Fw(E);Ft=Ow(V,E,b),Ft.shown>0&&!V.shown&&ae(_("✨ 별빛이 길을 비춰 줘요"),2400),Ft.shown>0?Nt.setPath(Hw([[x.x,x.z],...y0([x.x,x.z],xr)],2.6,14)):V.shown>0&&Nt.setPath([])}const Gl=()=>(G==null?void 0:G.key)==="babel"&&G.step===0&&Math.hypot(x.x-bo[0],x.z-bo[1])<4;let Qa=0,Oo=0;function rd(){if(!G)return"";const b=Ws(G);if(G.key==="sheep"&&G.step===0){const E=a0(Math.hypot(mr[0]-x.x,mr[1]-x.z));return E>.88?_("바로 옆이에요!"):E>.7?_("메에— 아주 가까워요"):E>.45?_("메에— 소리가 커져요"):E>.2?_("메에… 멀리서 들려요"):_("소리가 안 들려요")}if(G.key==="creation")return $t`${b.hint} (${G.done.size}/7일)`;if(G.key==="noah"&&G.step===0)return $t`${b.hint} (${G.done.size}/7쌍)`;if(G.key==="cana"&&G.step<6){const E=Math.floor(G.step/2)*2+(G.step%2===1?G.done.size:0);return $t`${b.hint} · 항아리 ${E}/6`}if(G.key==="bread"&&G.step===0)return $t`${b.hint} (${G.done.size}/${b.targets.length}) · 떡 5 · 물고기 2`;if(G.key==="water"&&G.step===1)return ee>.05?_("가라앉고 있어요! 불빛 쪽으로 눈을 돌려요"):b.hint;if(G.key==="sower"&&pl(G,Et))return G.step===1?_("🌱 씨앗마다 어떻게 되는지 지켜봐요"):_("🌾 이삭이 익어 가요…");if(G.key==="babel"&&G.step===0)return $t`${b.hint} (${G.done.size}/${gs}층)`;if(Ft&&Ft.stuck>6){const E=Bw(S,[x.x,x.z],xr);return{ahead:_("🌟 별이 앞에 있어요. 그대로 걸어요"),left:_("🌟 별은 왼쪽에 있어요. 고개를 돌려요"),right:_("🌟 별은 오른쪽에 있어요. 고개를 돌려요"),behind:_("🌟 별은 뒤쪽에 있어요. 돌아서요")}[E]}if(G.key==="joseph"&&G.step<2){if(re){const E=Math.min(re.run.stock.length,Math.floor((Et-re.from)/Xl)+1);return $t`${re.lean?_("🍂 흉년"):_("🌾 풍년")} ${E}년째 · 창고 ${Math.max(0,re.run.stock[E-1])}자루`}return G.step===0?$t`거둔 ${Yn.good}자루 중 ${yt}자루 모으기 · 한 해에 ${Yn.eaten}자루는 먹어요`:$t`거둔 ${Yn.lean}자루에 ${yt}자루 보태기 · 한 해에 ${Yn.eaten}자루 필요 · 창고 ${Ht}`}return b.targets.length>1?`${b.hint} (${G.done.size}/${b.targets.length})`:b.hint}function lg(b){if(b.kind==="other"){if(b.key==="sower"&&ae($n.find(E=>E.at===b.at).fate,3400),b.key==="babel"){const{hello:E}=Tr.find(V=>V.at===b.at);oo(1),ae($t`${E} 👋 말은 달라도 반갑게 손을 흔들어요. 말이 통하는 이웃은 어디 있을까요?`,3200)}b.key==="joseph"&&(yt=yt%Lw+1,bt.setScale(yt));return}b.key==="babel"&&(j.drop(tc(),!1),Bt+=1,X=Ct+.9,ae(_("🧱 앗, 비껴갔어요. 초록빛일 때 다시 놓아 봐요"),1800)),b.key==="joseph"&&ld(b.step===1)}const Bo=b=>Nt.setStage(b),ad=()=>(G==null?void 0:G.key)==="babel"&&G.step===0?G.done.size:0,tc=()=>x0(Ct-ke,ad()),Wl=()=>Math.abs(tc())<Aw(Bt,Oi),Xl=.55,cd=b=>b?Uw(yt,Ht):Dw(yt);function ld(b){re={run:cd(b),lean:b,from:Et},qa(),b||(Wt=yt),bt.ring(),bt.setMood(re.run.end==="hungry"||re.run.end==="little")}function hg(){if(!re)return;const{run:b,lean:E,from:V}=re,ot=Math.floor((Et-V)/Xl);bt.setStock(b.stock[Math.min(ot,b.stock.length-1)],Wt),!(Et-V<Math.max(3,b.stock.length)*Xl+.4)&&(re=null,b.end!=="ok"?(ae($t`🏺 ${b.say}. 저울을 바꾸고 다시 종을 쳐 봐요`,4600),bt.setMood(!1),bt.setStock(E?Ht:0,Wt)):E?(bt.callBrothers(),Ne("story",_("요셉의 창고"),_("👣 먼 길을 온 사람들"),_("흉년을 피해 곡식을 구하러 왔어요. 그런데… 낯익은 얼굴이에요."))):(Ht=b.stock[b.stock.length-1],yt=1,bt.setScale(1),bt.setLean(!0),Ne("story",_("요셉의 창고"),_("🍂 흉년이 왔어요"),$t`창고에 ${Ht}자루가 있어요. 이제 해마다 얼마씩 나눌까요?`)))}function fg(b){var V,ot;if(b.kind==="other"||b.kind==="miss")return lg(b);const E=gi(b.key);switch(b.effect){case"create":case"rest":{const vt=b.kind==="step"?b.done:7;so.setDay(vt),vt===1&&(T=ha(U,.3,li));const rt=[[_("💡 빛이 생겼어요"),_("깜깜한 어둠 속에 첫 빛이 비쳐요")],[_("☁️ 하늘과 물"),_("위로는 구름, 아래로는 물이 나뉘어요")],[_("🌱 땅과 풀과 나무"),_("분수 둘레에 풀꽃과 나무가 자라요")],[_("☀️ 해와 달"),_("낮과 밤을 비출 빛이 걸렸어요")],[_("🐟 물고기와 새"),_("물에는 물고기, 하늘에는 새가 날아요")],[_("🐄 들짐승과 사람"),_("동물들이 모이고, 사람도 함께 있어요")]];vt<7?Ne("story",$t`${[_("첫"),_("둘"),_("셋"),_("넷"),_("다섯"),_("여섯")][vt-1]}째 날`,rt[vt-1][0],rt[vt-1][1],2400):oo(1);break}case"gather":{const vt=Ta.findIndex(rt=>rt===b.at);if(vt>=0&&!oe.includes(vt)){oe.push(vt);const rt=En.pairs[vt].position;he.push([rt.x,rt.z]),ae($t`🐾 ${jS[Om[vt]]} 한 쌍이 따라와요 (${oe.length}/${Ta.length})`,2e3)}oe.length===Ta.length&&Ne("story",_("노아의 방주"),_("🐾 일곱 쌍이 다 모였어요"),_("서쪽 바닷가의 방주로 데려가요."),2800);break}case"rainbow":oe.forEach(vt=>En.resetPair(vt,!0)),oe=[],he=[],En.setRain(!1),En.setRainbow(!0);break;case"draw":yn.add(io),ae(_("🪣 물을 길었어요"),1400);break;case"pour":case"wine":{const vt=wr.findIndex(rt=>rt===b.at);vt>=0&&Ii.setFilled(vt,!0),(b.effect==="wine"||b.kind==="step"&&b.done===b.total)&&yn.remove(io),b.effect==="wine"&&(Ii.setWine(!0),yn.add(ls),Ne("story",_("가나의 혼인잔치"),_("🍷 물이 포도주가 되었어요"),_("한 잔 떠서 잔치를 맡은 이에게 가져가요.")));break}case"wedding":yn.remove(ls),Ii.setFeast(!0);break;case"bandage":Di.setStage("bandaged"),ae(_("🩹 상처를 씻고 싸맸어요"),1800);break;case"mount":Di.setStage("riding"),ae(_("🫏 나그네를 나귀에 태웠어요. 천천히 걸어요"),2400);break;case"inn":Di.setStage("inn"),Qt=null;break;case"sea-open":kh(!0),As.setOpen(!0),Ne("story",_("홍해를 건너다"),_("🌊 바다가 갈라졌어요!"),_("양옆에 물이 벽처럼 섰어요. 마른 땅을 밟고 건너요."));break;case"sea-close":kh(!1),As.setOpen(!1);break;case"share":{let vt=0;Bs.forEach(([rt,fe],Yt)=>{Math.hypot(rt-x.x,fe-x.z)<Math.hypot(Bs[vt][0]-x.x,Bs[vt][1]-x.z)&&(vt=Yt)}),kn.setShared(vt,!0),b.kind==="step"&&ae($t`🍞 나눴어요 (${b.done}/${b.total}) · 바구니는 그대로 떡 5개, 물고기 2마리`,2200);break}case"baskets":kn.setBaskets(!0),yn.remove(Ts);break;case"carry":yn.add(Fn.lost),Fn.lost.position.set(0,1.55,-.35),Fn.lost.rotation.set(0,Math.PI/2,0),Fn.lost.scale.setScalar(.62),sd(1),Ne("story",_("잃은 양 한 마리"),_("🐑 찾았다!"),_("어깨에 메고 우리로 돌아가요."));break;case"fold":yn.remove(no),Fn.setLostAt("fold");break;case"father-run":At="run",ae(_("🏮 저 멀리 대문에서 누군가 달려와요"),2600);break;case"embrace":At="walk",oo(1),Ne("story",_("돌아온 아들"),_("🤗 아버지가 꼭 안아 줘요"),_('"어서 오너라. 잔치를 열자꾸나."'));break;case"feast":At="feast",Rs.visible=!0,i.lanterns.forEach((vt,rt)=>f.setLantern(rt,!0));break;case"blocked":ae(_("👀 키 큰 이웃들에 가려 하나도 안 보여요. 저 느티나무라면…"),3200);break;case"climb":case"see":ie=b.kind==="step"?b.done-1:null,C=null,N=[],b.effect==="climb"?ae($t`🌳 영차! (${(ie??0)+1}/3)`,1e3):(L.setStage("passing"),S=_a([tl[2][0],tl[2][2]],[22,606]),P=.42,Ne("story",_("삭개오"),_("🏮 등불 행렬이 보여요!"),_("환한 빛이 마을 길을 따라 다가와요.")));break;case"down":ie=null,Ja(16.8,596.3,[40,597.5]),L.setStage("stopped"),Ne("story",_("삭개오"),_('"어서 내려오너라"'),_('"오늘은 네 집에 머물고 싶구나."'));break;case"welcome":L.setStage("home"),ae(_("🍚 손님을 맞아 밥상을 차렸어요. 이제 이웃에게 갚을 차례예요"),2800);break;case"repay":case"fourfold":{const vt=Co.findIndex(rt=>rt===b.at);vt>=0&&L.setRepaid(vt,!0),b.kind==="step"&&ae($t`🪙 한 닢은 네 닢으로 (${b.done}/${b.total})`,1600);break}case"sail":Y.setStage("sea"),Zt=Ct,we=!1,Ne("story",_("물 위를 걷다"),_("✨ 물 위에 빛이 있어요"),_("불빛을 화면 가운데 두고 걸어요. 눈을 돌리면 가라앉아요."),4200);break;case"calm":ee=0,Y.setStage("calm"),Ne("story",_("물 위를 걷다"),_("🤝 두려워하지 않아도 돼요"),_("바람이 멎었어요. 함께 배로 돌아가요."));break;case"ashore":break;case"storm":it.setStage("storm"),En.setRain(!0),Ne("story",_("요나와 큰 물고기"),_("⛈️ 폭풍이 몰아쳐요!"),_("뱃머리 앞으로 커다란 물고기가 떠올라요."));break;case"swallow":it.setStage("belly"),En.setRain(!1),Ne("story",_("요나와 큰 물고기"),_("🐋 물고기 뱃속"),_("깜깜하지만 다친 데는 없어요. 등불을 켜 볼까요?"));break;case"lamp":case"three-days":{const vt=Vu.findIndex(rt=>rt===b.at);vt>=0&&it.setLamp(vt,!0),ae(b.effect==="three-days"?_("🏮 셋째 날. 안쪽에서 따뜻한 빛이 비쳐요"):$t`🏮 ${b.kind==="step"&&b.done===2?_("둘째"):_("첫째")} 날이 지나요`,2e3);break}case"spit":it.setStage("ashore"),Ne("story",_("요나와 큰 물고기"),_("🏖️ 다시 땅을 밟았어요"),_("물고기가 바닷가에 내려 주고 돌아가요."));break;case"city":it.setStage("city");break;case"sow":case"sown":b.at&&st.sow(b.at),b.kind==="step"&&ae(((V=$n.find(vt=>vt.at===b.at))==null?void 0:V.fate)??"",3400);break;case"field":st.ripen(),Ne("story",_("씨 뿌리는 사람"),_("🌱 부드럽고 깊은 흙이에요"),_("뿌리가 깊이 내리고, 이삭이 자라요."),3e3);break;case"reap":case"harvest":b.at&&st.reap(b.at),b.kind==="step"&&ae($t`🌾 ${[_("서른"),_("예순")][b.done-1]} 배! (${b.done}/${b.total})`,1500);break;case"brick":case"babble":j.drop(x0(Ct-ke,b.kind==="step"&&b.effect==="brick"?b.done-1:gs-1),!0),ke=Ct,X=Ct+.9,Bt=0,b.effect==="babble"?(j.scatter(),Ne("story",_("바벨탑"),_("🗣️ 서로 말이 안 통해요!"),_("벽돌을 달라는 말도 못 알아들어 일이 멈췄어요. 말이 통하는 이웃을 찾아봐요."),3400)):b.kind==="step"&&b.done===3&&ae(_("👂 어? 이웃들 말이 조금 이상하게 들려요"),2600);break;case"scatter":oo(1);break;case"stored":case"shared":ld(b.effect==="shared");break;case"give":case"reunion":b.at&&bt.give(b.at,b.effect==="reunion"),b.kind==="step"&&ae($t`🌾 곡식을 나눠 줬어요 (${b.done}/${b.total})`,1500);break;case"wake":case"news":b.at&&Nt.wake(b.at),b.effect==="wake"?ae([_("😴 으음… 벌써 아침인가요?"),_("😲 아니, 하늘이 왜 이렇게 환하죠?")][(b.kind==="step"?b.done:1)-1],2200):(qa(),window.setTimeout(()=>(G==null?void 0:G.key)==="star"&&G.step===1&&Bo("doors"),2600),Ne("story",_("별을 따라서"),_("✨ 오늘 밤 아기가 태어났대요"),_('"구유에 누운 아기를 찾아가 봐요!" 목자들이 함께 가요.'),3600));break;case"knock":case"no-room":b.at&&Nt.knock(b.at),b.effect==="knock"?ae([_('🚪 "우리 집은 손님으로 가득 차서 빈방이 없어요."'),_('🚪 "아기를 가진 부부가 왔었는데, 여기도 방이 없었어요."')][(b.kind==="step"?b.done:1)-1],3400):(Bo("search"),qa(),Ne("story",_("별을 따라서"),_('🌟 "저 큰 별 아래로 가 봐요"'),_("마을 끝 외양간이래요. 오늘 밤은 지도 없이 별을 보고 걸어요."),4200));break;case"star":Bo("stable"),Ne("story",_("별을 따라서"),_("🐄 작은 외양간이에요"),_("소와 나귀 곁, 구유에 따뜻한 빛이 있어요."),3200);break;case"days-later":Bo("road"),T=ha(U+li/2,.86,li),Ne("story",_("별을 따라서"),_("🐪 며칠 뒤"),_("별을 보고 먼 길을 온 사람들이 돌다리를 건너와요. 마을 문에서 맞아 주세요."),4200);break;case"follow-star":Bo("guide"),ae(_("🐪 낙타들이 따라와요. 별 아래 외양간으로 가요"),2600);break;case"gift":case"starry":b.at&&Nt.give(b.at),b.effect==="starry"?(Bo("end"),qa(),i.lanterns.forEach((vt,rt)=>f.setLantern(rt,!0)),window.setTimeout(()=>ae(_(Oi?"📷 별이 가득해요. 카메라 버튼으로 기념사진을 남겨 보세요":"📷 별이 가득해요. P를 눌러 기념사진을 남겨 보세요"),4600),5400)):b.kind==="step"&&ae($t`🎁 선물을 놓았어요 (${b.done}/${b.total})`,1500);break}if(b.kind==="step"&&G&&E.extra&&nd(E,Ws(G).zone??null),b.kind==="done"){Mt.includes(b.key)||Mt.push(b.key),Yi(dt,Mt),Vl(!0);const vt=!E.extra&&cu(Mt)===null;Ne("ok",$t`${Fs(E)} 끝 · 모티브: ${E.motif}`,`${E.emoji} ${E.title}`,E.outro,5200),(ot=window.portalBeacon)==null||ot.trackAction(),vt?window.setTimeout(()=>ae(_("📖 처음 이레부터 잔치까지, 이야기 여정을 모두 마쳤어요. 함께 걸어 줘서 고마워요!"),6e3),5400):Qi.every(rt=>Mt.includes(rt.key))&&E.extra?window.setTimeout(()=>ae(_("📖 덧붙인 이야기 일곱 편도 모두 만났어요. 고마워요!"),5e3),b.key==="star"?10400:5400):Ul()}}function hd(b=!1){if(!G)return;const E=G.key==="babel"&&G.step===0?Wl():G.key==="joseph"&&G.step<2?cd(G.step===1).end==="ok":void 0,V=NS(G,x.x,x.z,Et,{act:b,father:te,ok:E});if(V&&fg(V),!G)return;const ot=Pt("run-p");ot&&(ot.textContent=rd());const vt=Pt("run-t");if(vt){const rt=Et-G.startedAt;vt.textContent=`${Math.floor(rt/60)}:${String(Math.floor(rt%60)).padStart(2,"0")}`}if(G.key==="sheep"&&G.step===0&&Ct>jt){const rt=a0(Math.hypot(mr[0]-x.x,mr[1]-x.z));jt=Ct+2.6-rt*1.4,rt>.15&&sd(rt*rt)}}function ug(){hg(),!((G==null?void 0:G.key)!=="babel"||G.step>0)&&(j.aim(tc(),Wl()),!mt&&Math.hypot(x.x-bo[0],x.z-bo[1])<3&&(mt=!0,S=_a(bo,cr)))}const dg=[_("벽돌 좀 주세요!"),_("더 높이 올려요!"),_("여기로 가져와요!")];function pg(){const b=(G==null?void 0:G.key)??(cn==null?void 0:cn.key);Ue.forEach((E,V)=>{const ot=j.speakers[V],vt=It==="story"&&b==="babel"?Jl(ot.x,ot.y,ot.z,60):null;if(E.style.display=vt?"":"none",!vt)return;const rt=(G==null?void 0:G.key)==="babel"&&G.step===0,fe=rt?Pw(dg[V],G.done.size/gs):Tr[V].hello;E.textContent!==fe&&(E.textContent=fe),E.style.transform=`translate(${vt[0]}px, ${vt[1]-(rt&&V===2?34:0)}px) translate(-50%, -100%)`})}function mg(b){if((G==null?void 0:G.key)!=="water"||G.step!==1)return;const E=[x.x,x.z],V=Ct-Zt,ot=$i?0:BS(V);S+=ot*b,ot&&!we&&(we=!0,ae(_(Oi?"💨 바람이 불어요! 화면을 끌어 불빛을 다시 봐요":"💨 바람이 불어요! 마우스로 끌어 불빛을 다시 봐요"),3e3)),ee=OS(ee,FS(S,E,$s),b,Oi?1.05:km),ee>=1&&(ee=0,Zt=Ct,Ja(...Xs.water.spawn,$s),ae(_("🤝 손을 내밀어 건져 주었어요. 불빛을 보며 다시 걸어 봐요"),3400))}const fd={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyQ:"q",KeyZ:"q",KeyC:"c"};addEventListener("keydown",b=>{var V;if(Pt("intro").hidden===!1||Bn.busy||Gr.open||Mi!==null||b.target.closest("input, textarea, summary, a, button")&&b.code!=="Escape"&&(b.code==="Space"||b.code==="Enter")||!Pt("bigmap").hidden&&b.code!=="KeyM"&&b.code!=="Escape")return;const E=fd[b.code];E?(wt.add(E),E!=="q"&&E!=="c"&&(C=null,N=[],et&&(et=0)),b.preventDefault()):b.code==="Space"?(nt=!0,b.preventDefault()):b.code==="KeyE"&&!b.repeat?Hl():b.code==="KeyH"&&!b.repeat?ed():b.code==="Digit1"&&!b.repeat?oo(1):b.code==="Digit2"&&!b.repeat?oo(2):b.code==="KeyP"&&!b.repeat?Ol():b.code==="KeyM"&&!b.repeat?lo():b.code==="KeyR"&&!b.repeat?(H=!H,Pt("btn-run").setAttribute("aria-pressed",String(H)),ae(_(H?"🏃 달리기 켜짐":"🚶 걷기"),1200)):b.code==="Enter"&&$?(V=Pt("card").querySelector("[data-open]"))==null||V.click():b.code==="Escape"&&(il.open=!1,Pt("bigmap").hidden||lo(!1),Xt&&Za()),b.shiftKey&&wt.add("shift")}),addEventListener("keyup",b=>{const E=fd[b.code];E&&wt.delete(E),b.shiftKey||wt.delete("shift")}),addEventListener("blur",()=>wt.clear());const ud=new mp;let fi=null,$l=!1;if(n.addEventListener("pointerdown",b=>{n.setPointerCapture(b.pointerId),fi={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!1}}),n.addEventListener("pointermove",b=>{if(!fi||fi.id!==b.pointerId)return;const E=b.clientX-fi.x,V=b.clientY-fi.y;!fi.moved&&Math.hypot(E,V)<5||(fi.moved=!0,$l=!0,n.classList.add("dragging"),S-=E*.006,P=Math.min(1.25,Math.max(.08,P+V*.004)),fi.x=b.clientX,fi.y=b.clientY)}),n.addEventListener("pointerup",b=>{if(!fi||fi.id!==b.pointerId)return;const E=!fi.moved;if(fi=null,$l=!1,n.classList.remove("dragging"),!E||ve!==null)return;const V=n.getBoundingClientRect();ud.setFromCamera(new Dt((b.clientX-V.left)/V.width*2-1,-((b.clientY-V.top)/V.height)*2+1),M);const ot=ud.intersectObjects(u,!1)[0];ot&&(N=[],C=[ot.point.x,ot.point.z],F=!1,J=0)}),n.addEventListener("wheel",b=>{b.preventDefault(),I=Math.min(40,Math.max(5,I*(1+Math.sign(b.deltaY)*.1)))},{passive:!1}),Oi){document.querySelector(".intro-keys").innerHTML=[_("왼쪽 원으로 이동"),_("노란 버튼: 타기·대화"),_("끌어서 시점"),_("지도 눌러 크게")].map(rt=>`<li>${rt}</li>`).join("");const b=Pt("joy"),E=Pt("joy-knob");let V=null;const ot=rt=>{const fe=b.getBoundingClientRect();let Yt=(rt.clientX-(fe.left+fe.width/2))/(fe.width/2),Ee=(rt.clientY-(fe.top+fe.height/2))/(fe.height/2);const Je=Math.hypot(Yt,Ee);Je>1&&(Yt/=Je,Ee/=Je),Q.x=Yt,Q.y=-Ee,E.style.transform=`translate(${Yt*34}px, ${Ee*34}px)`,C=null,et=0};b.addEventListener("pointerdown",rt=>{V=rt.pointerId,b.setPointerCapture(rt.pointerId),ot(rt)}),b.addEventListener("pointermove",rt=>rt.pointerId===V&&ot(rt));const vt=()=>{V=null,Q.x=Q.y=0,E.style.transform=""};b.addEventListener("pointerup",vt),b.addEventListener("pointercancel",vt),Pt("btn-jump").addEventListener("click",()=>ve!==null?ed():nt=!0),Pt("btn-run").addEventListener("click",()=>{H=!H,Pt("btn-run").setAttribute("aria-pressed",String(H))}),Pt("btn-act").addEventListener("click",Hl),Pt("btn-emote").addEventListener("click",()=>oo(et===1?2:1))}const Xr=-580,$r=-580,dd=1160,gg=1450,We=_o?1:1.4,ao=document.createElement("canvas");ao.width=Math.round(dd*We),ao.height=Math.round(gg*We),(function(){const E=ao.getContext("2d"),V=rt=>(rt-Xr)*We,ot=rt=>(rt-$r)*We;E.fillStyle="#9ed8e6",E.fillRect(0,0,ao.width,ao.height);const vt=(rt,fe,Yt,Ee)=>{E.beginPath();for(let Je=0;Je<=160;Je++){const ni=Je/160*Math.PI*2,Hn=Yt(ni)-Ee,Vn=rt+Hn*Math.cos(ni),Xi=fe-Hn*Math.sin(ni);Je?E.lineTo(V(Vn),ot(Xi)):E.moveTo(V(Vn),ot(Xi))}E.closePath()};for(const[rt,fe]of[[0,"#efe0bd"],[8,"#cfe7b5"]])vt(0,0,Yt=>Ga(Yt)/oi,rt),E.fillStyle=fe,E.fill(),vt(Zn.x,Zn.z,Uu,rt),E.fillStyle=fe,E.fill();E.fillStyle="#bfe0a2";for(const rt of e.parks)E.fillRect(V(rt.x-rt.hx),ot(rt.z-rt.hz),rt.hx*2*We,rt.hz*2*We);E.strokeStyle="#ffffff";for(const rt of e.roads)E.lineWidth=Math.max(2,rt.width*We),E.beginPath(),rt.horizontal?(E.moveTo(V(rt.from),ot(rt.at)),E.lineTo(V(rt.to),ot(rt.at))):(E.moveTo(V(rt.at),ot(rt.from)),E.lineTo(V(rt.at),ot(rt.to))),E.stroke();E.fillStyle="rgba(113, 113, 122, 0.4)";for(const rt of e.buildings)E.fillRect(V(rt.x-rt.hx),ot(rt.z-rt.hz),rt.hx*2*We,rt.hz*2*We);E.strokeStyle="#f8f5ee",E.lineCap="round",E.lineWidth=4*We;for(const rt of Ae)E.beginPath(),E.moveTo(V(0),ot(0)),E.lineTo(V(rt.door[0]),ot(rt.door[1])),E.stroke();E.lineWidth=6*We,E.beginPath(),E.moveTo(V(0),ot(0)),E.lineTo(V(0),ot(se.z0)),E.stroke(),E.fillStyle="#d6cdbb",E.fillRect(V(se.x-se.half),ot(se.z0),se.half*2*We,(se.z1-se.z0)*We),E.beginPath(),E.arc(V(0),ot(0),ns*We,0,Math.PI*2),E.fillStyle="#f8f5ee",E.fill(),E.strokeStyle="#e2cfa8";for(const rt of i.lanes)E.lineWidth=rt.width*We,E.beginPath(),E.moveTo(V(rt.a[0]),ot(rt.a[1])),E.lineTo(V(rt.b[0]),ot(rt.b[1])),E.stroke();E.fillStyle="#4b5563";for(const rt of i.houses)E.fillRect(V(rt.x-rt.hx),ot(rt.z-rt.hz),rt.hx*2*We,rt.hz*2*We);E.fillStyle="#6fb7c4",E.beginPath(),E.ellipse(V(Oe.x),ot(Oe.z),Oe.rx*We,Oe.rz*We,0,0,Math.PI*2),E.fill(),E.fillStyle="#b4432f",E.fillRect(V(i.pavilion.x-4),ot(i.pavilion.z-4),8*We,8*We)})();const ec=Pt("minimap"),Ot=ec.getContext("2d"),co=120;function xg(){if(q){const E=s0(q,i,x.x,x.z);if(E)return{pts:Br(E[0],E[1]),label:""}}if(G){const E=od();return E?{pts:G.key==="sea"?[E]:G.key==="star"&&G.step>3?y0([x.x,x.z],E):Br(E[0],E[1]),label:""}:null}if(B)return C?{pts:[C,...N],label:B.label}:{pts:Br(B.x,B.z),label:B.label};const b=ju()??Qu();return b&&{pts:Br(b[0],b[1]),label:""}}function _g(){const b=ec.width;Ot.setTransform(1,0,0,1,0,0),Ot.fillStyle="#1b2140",Ot.fillRect(0,0,b,b),Ot.fillStyle="rgba(255, 255, 255, 0.75)";for(let E=0;E<34;E++)Ot.fillRect(E*73%97/97*b,E*41%89/89*b,E%5?2:4,E%5?2:4);Ot.textAlign="center",Ot.textBaseline="middle",Ot.fillStyle="#ffffff",Ot.font=`${Math.round(b*.28)}px sans-serif`,Ot.fillText("🌟",b/2,b*.44),Ot.font=`bold ${Math.round(b*.075)}px sans-serif`,Ot.fillText(_("별을 보고 걸어요"),b/2,b*.7)}function pd(b,E,V,ot){b.fillStyle="#fafaf9",b.fillRect(E,V,ot,ot),b.lineWidth=ot*.05,b.strokeStyle="#ea580c",b.setLineDash([ot*.12,ot*.08]),b.strokeRect(E,V,ot,ot),b.setLineDash([])}function yg(){if(Pt("map-n").hidden=Wr(),Wr())return _g();const b=ec.width,E=b/2/co,V=Math.cos(S),ot=Math.sin(S),vt=(de,Xe)=>{const Fe=(de-x.x)*E,Ze=(Xe-x.z)*E;return[b/2+Fe*V-Ze*ot,b/2+Fe*ot+Ze*V]},rt=([de,Xe],Fe)=>{const Ze=de-b/2,Ls=Xe-b/2,zt=Math.hypot(Ze,Ls),pe=b/2-Fe;return zt>pe?[b/2+Ze/zt*pe,b/2+Ls/zt*pe]:[de,Xe]};Ot.setTransform(1,0,0,1,0,0),Ot.fillStyle="#9ed8e6",Ot.fillRect(0,0,b,b),Ot.save(),Ot.translate(b/2,b/2),Ot.rotate(S),Ot.scale(E/We,E/We),Ot.translate(-(x.x-Xr)*We,-(x.z-$r)*We),Ot.drawImage(ao,0,0),ut&&pd(Ot,(sn.x-Xr)*We,(sn.z-$r)*We,sn.size*We),Ot.restore();const fe=xg();if(fe){const de=[vt(x.x,x.z),...fe.pts.map(([Fe,Ze])=>vt(Fe,Ze))];for(const[Fe,Ze]of[[9,"rgba(66, 32, 6, 0.55)"],[5,"#facc15"]])Ot.lineWidth=Fe,Ot.strokeStyle=Ze,Ot.lineJoin="round",Ot.lineCap="round",Ot.beginPath(),de.forEach(([Ls,zt],pe)=>pe?Ot.lineTo(Ls,zt):Ot.moveTo(Ls,zt)),Ot.stroke();const Xe=rt(de[de.length-1],14);Ot.beginPath(),Ot.arc(Xe[0],Xe[1],9,0,Math.PI*2),Ot.fillStyle="#facc15",Ot.fill(),Ot.lineWidth=3,Ot.strokeStyle="#422006",Ot.stroke()}Ot.fillStyle="#eab308",vi.forEach((de,Xe)=>{if(qt.has(Xe)||Math.hypot(de.x-x.x,de.z-x.z)>co)return;const[Fe,Ze]=vt(de.x,de.z);Ot.beginPath(),Ot.arc(Fe,Ze,4.5,0,Math.PI*2),Ot.fill()});for(const de of xe){if(de.id===ve||Math.hypot(de.x-x.x,de.z-x.z)>co)continue;const[Xe,Fe]=vt(de.x,de.z);Ot.fillStyle="#0d9488",Ot.fillRect(Xe-5,Fe-5,10,10)}for(const de of mi){if(Math.hypot(de.x-x.x,de.z-x.z)>co)continue;const[Xe,Fe]=vt(de.x,de.z);Ot.beginPath(),Ot.arc(Xe,Fe,5,0,Math.PI*2),Ot.fillStyle="#ffffff",Ot.fill(),Ot.lineWidth=2.5,Ot.strokeStyle="#7c3aed",Ot.stroke()}const Yt=(de,Xe,Fe,Ze=16)=>{Ot.beginPath(),Ot.arc(de[0],de[1],Ze,0,Math.PI*2),Ot.fillStyle=Xe,Ot.fill(),Ot.lineWidth=3,Ot.strokeStyle="#ffffff",Ot.stroke(),Ot.fillStyle="#ffffff",Ot.font=`bold ${Ze+1}px sans-serif`,Ot.textAlign="center",Ot.textBaseline="middle",Ot.fillText(Fe,de[0],de[1]+1)};if(!q&&It==="tour")for(const de of xi)Math.hypot(de.start[0]-x.x,de.start[1]-x.z)<co*1.6&&Yt(rt(vt(...de.start),18),"#eab308",de.emoji,13);if(!G&&It==="story")for(const de of Oc(Mt)){const Xe=gi(de);Math.hypot(Xe.start[0]-x.x,Xe.start[1]-x.z)<co*(Xe.extra?1:2.5)&&Yt(rt(vt(...Xe.start),18),"#7c3aed",Xe.emoji,13)}(G==null?void 0:G.key)==="home"&&At!=="wait"&&Yt(rt(vt(...te),14),"#78716c","🏠",10);for(const de of Ae)Yt(rt(vt(de.x,de.z),20),gt.has(de.key)?"#059669":"#4f46e5",String(de.no));const Ee=rt(vt(x.x,x.z-co*3),13),Je=Pt("map-n");Je.style.left=`${Ee[0]/b*100}%`,Je.style.top=`${Ee[1]/b*100}%`;const ni=Math.sin(x.heading),Hn=Math.cos(x.heading),Vn=ni*V-Hn*ot,Xi=ni*ot+Hn*V;Ot.save(),Ot.translate(b/2,b/2),Ot.rotate(Math.atan2(Vn,-Xi)),Ot.beginPath(),Ot.moveTo(0,-17),Ot.lineTo(12,12),Ot.lineTo(0,6),Ot.lineTo(-12,12),Ot.closePath(),Ot.fillStyle=ve!==null?"#0d9488":"#18181b",Ot.fill(),Ot.strokeStyle="#ffffff",Ot.lineWidth=3,Ot.stroke(),Ot.restore()}ec.addEventListener("click",()=>lo(!0));const Ps=Pt("bigmap-canvas"),nn=Ps.getContext("2d"),qr=Ps.width/dd,Wi=(b,E)=>[(b-Xr)*qr,(E-$r)*qr];function vg(){nn.drawImage(ao,0,0,Ps.width,Ps.height),ut&&pd(nn,...Wi(sn.x,sn.z),sn.size*qr),nn.font="700 16px Pretendard, sans-serif",nn.textAlign="center",nn.fillStyle="rgba(24, 24, 27, 0.75)";const[b,E]=Wi(Zn.x+95,Zn.z-150);nn.fillText(_("🏯 한옥 마을"),b,E);const[V,ot]=Wi(se.x+30,(se.z0+se.z1)/2);nn.fillText(_("돌다리"),V,ot);const vt=(Yt,Ee,Je,ni)=>{nn.beginPath(),nn.arc(Yt[0],Yt[1],ni,0,Math.PI*2),nn.fillStyle=Ee,nn.fill(),nn.lineWidth=3,nn.strokeStyle="#fff",nn.stroke(),nn.fillStyle="#fff",nn.font=`bold ${ni}px sans-serif`,nn.textBaseline="middle",nn.fillText(Je,Yt[0],Yt[1]+1)};if(It==="tour")for(const Yt of xi)vt(Wi(...Yt.start),"#eab308",Yt.emoji,15);else for(const Yt of Oc(Mt))vt(Wi(...gi(Yt).start),"#7c3aed",gi(Yt).emoji,15);for(const Yt of Ae)vt(Wi(Yt.x,Yt.z),gt.has(Yt.key)?"#059669":"#4f46e5",String(Yt.no),15);const[rt,fe]=Wi(x.x,x.z);nn.beginPath(),nn.arc(rt,fe,8,0,Math.PI*2),nn.fillStyle="#18181b",nn.fill(),nn.lineWidth=3,nn.strokeStyle="#facc15",nn.stroke()}function lo(b=Pt("bigmap").hidden){if(b&&Wr())return ae(_("🌟 오늘 밤은 지도 없이 별을 보고 걸어요"),2200);Pt("bigmap").hidden=!b,b?vg():n.focus()}Pt("bigmap-close").addEventListener("click",()=>lo(!1)),Pt("bigmap").addEventListener("click",b=>{b.target===Pt("bigmap")&&lo(!1)}),Ps.addEventListener("click",b=>{const E=Ps.getBoundingClientRect(),V=(b.clientX-E.left)/E.width*Ps.width,ot=(b.clientY-E.top)/E.height*Ps.height;lo(!1);for(const fe of Ae){const[Yt,Ee]=Wi(fe.x,fe.z);if(Math.hypot(V-Yt,ot-Ee)<22)return $a(fe.key)}if(It==="story")for(const fe of Oc(Mt)){const Yt=gi(fe),[Ee,Je]=Wi(...Yt.start);if(Math.hypot(V-Ee,ot-Je)<22&&!G)return Hr(Yt.start[0],Yt.start[1],`${Yt.emoji} ${Fs(Yt)} ${Yt.title}`)}for(const fe of xi){const[Yt,Ee]=Wi(...fe.start);if(It==="tour"&&Math.hypot(V-Yt,ot-Ee)<22&&!q)return Hr(fe.start[0],fe.start[1],`${fe.emoji} ${fe.title}`)}const vt=V/qr+Xr,rt=ot/qr+$r;Ro(vt,rt,g)||Hr(vt,rt,_("📍 고른 곳"))});const Mg=new ne("#d4eaf7"),bg=new ne("#f7c59f"),Sg=new ne("#1b2140"),ql=new ne,wg=h.material,Eg=new ne("#7cc6e2"),Tg=new ne("#1e3a5f"),Ag=new ne("#4b5563");let md="";function Rg(){const b=Fc(U);ql.copy(Mg).lerp(bg,b.dusk*.85).lerp(Sg,b.night).lerp(Ag,me*.8*(1-b.night)),r.background.copy(ql),r.fog.color.copy(ql),c.intensity=.15+2.3*b.sun*(1-.65*me),c.color.set("#fff6e8").lerp(new ne("#ffb070"),b.dusk),l.intensity=.5+1.4*b.sun*(1-.35*me),l.color.set("#ffffff").lerp(new ne("#7d8ad6"),b.night),l.groundColor.set("#a9c99a").lerp(new ne("#2b3350"),b.night),wg.color.copy(Eg).lerp(Tg,b.night),f.setNight(b.night),d.setNight(b.night);for(const V of ai)V.setHeadlight(b.night);const E=b.night>.5?_("🌙 밤"):b.dusk>.4?b.phase<.5?_("🌅 새벽"):_("🌇 노을"):_("☀️ 낮");return E!==md&&(md=E,Pt("clock").textContent=E),b.night}function Yl(){const b=n.getBoundingClientRect();t.setSize(b.width,b.height,!1),M.aspect=b.width/Math.max(1,b.height),M.fov=M.aspect<.8?70:55,M.updateProjectionMatrix()}addEventListener("resize",()=>{Yl(),(Bn.busy||Gr.open)&&t.render(r,M)}),Yl();const gd=new O,xd=new O,Si=new O;let nc=!0,jl=0,Zl=0;const _d=new q_;Sr.far=_o?95:150;const Kl=new mp,yd=[];r.traverse(b=>{["buildings","landmark","houses","gate","pavilion","belly"].includes(b.name)&&yd.push(b)});function Cg(b){const E=Mi===null?0:M.aspect<.8?1.7:.7;Oo+=((Gl()?1:0)-Oo)*($i?1:Math.min(1,b*2.5));const V=Mi!==null?7.5:Oo>.01?I+(Math.max(I,21)-I)*Oo:ve!==null?Math.max(I,16):ie!==null?Math.min(I,9):Fh()==="belly"?Math.min(I,11):I,ot=P+(Math.min(P,.05)-P)*Qa,vt=Mi!==null?.14:ve!==null?Math.min(ot,.32):ot+(Math.min(P,.12)-ot)*Oo;Qa+=((Wr()&&Mi===null?1:0)-Qa)*($i?1:Math.min(1,b*2));const rt=Oo*(2.4+ad()*.75)+Qa*2.6,fe=x.x+Math.sin(S)*Math.cos(vt)*V,Yt=x.z+Math.cos(S)*Math.cos(vt)*V;let Ee=x.y+1.7+Math.sin(vt)*V;const Je=new O(x.x,x.y+1.6,x.z),ni=new O(fe,Ee,Yt),Hn=ni.distanceTo(Je);Kl.set(Je,ni.sub(Je).normalize()),Kl.far=Hn;const Vn=Kl.intersectObjects(yd,!0)[0],Xi=Vn?Math.max(2.2,Vn.distance-.7)/Hn:1,de=x.x+(fe-x.x)*Xi,Xe=x.z+(Yt-x.z)*Xi;Ee=x.y+1.7+(Ee-x.y-1.7)*Xi,Ee=Math.max(Ee,kt(de,Xe)+1.2),Si.set(de,Ee,Xe);const Fe=nc||$i?1:1-Math.exp(-b*10);gd.lerp(Si,Fe),xd.lerp(Si.set(x.x,x.y+1.6+rt+E,x.z),nc?1:1-Math.exp(-b*14)),M.position.copy(gd),M.lookAt(xd),nc=!1}function Jl(b,E,V,ot){Si.set(b,E,V);const vt=Si.distanceTo(M.position);return Si.project(M),Si.z<1&&vt<ot&&Math.abs(Si.x)<1.1&&Math.abs(Si.y)<1.1?[(Si.x+1)/2*n.clientWidth,(1-Si.y)/2*n.clientHeight]:null}let vd="";function Ql(){const b=_d.getDelta();if(Bn.busy||Gr.open){requestAnimationFrame(Ql);return}const E=Math.min(.05,b),V=_d.elapsedTime;Ct+=E;const ot=Math.min(.5,b);Et+=ot,T!==null?(U=Math.min(T,U+Math.min(1,b)*li*.12),U>=T&&(T=null)):!$i&&!ag()&&(U+=E),me+=(((G==null?void 0:G.key)==="jonah"&&Fh()==="ship"?1:0)-me)*Math.min(1,E*1.5),Zl=Rg(),wt.has("q")&&(S+=E*1.8),wt.has("c")&&(S-=E*1.8);const vt=Mi!==null?0:1,rt=vt*((wt.has("f")?1:0)-(wt.has("b")?1:0)+Q.y),fe=vt*((wt.has("r")?1:0)-(wt.has("l")?1:0)+Q.x);let Yt=0;if(ve!==null){const zt=q2(xe[ve],{throttle:Math.max(-1,Math.min(1,rt)),steer:Math.max(-1,Math.min(1,fe))},E,g);if(xe[ve]=zt,zt.bumped&&Math.abs(zt.speed)>2&&ae(_("쿵! 💥"),700),x={...x,x:zt.x,z:zt.z,y:zt.y,heading:zt.heading,moving:Math.abs(zt.speed)>.2,grounded:!0,vy:0},Yt=Math.abs(zt.speed),In+=(fe-In)*Math.min(1,E*8),!$l&&!wt.has("q")&&!wt.has("c")&&Math.abs(zt.speed)>1){const pe=zt.heading+Math.PI,ge=Math.atan2(Math.sin(pe-S),Math.cos(pe-S));S+=ge*Math.min(1,E*2.5)}}else if(ie!==null){const[zt,pe,ge]=tl[ie],dn=1-Math.exp(-E*9),Un=kt(gr[0],gr[1])+pe;x={...x,x:x.x+(zt-x.x)*dn,z:x.z+(ge-x.z)*dn,y:x.y+(Un-x.y)*dn,vy:0,grounded:!0,moving:!1},ie===2&&(x.heading=.35),nt=!1,C=null}else{const zt=H||wt.has("shift")||Math.hypot(Q.x,Q.y)>.95;let[pe,ge]=t2({forward:rt,right:fe,run:zt,yaw:S});if(pe===0&&ge===0&&C){const Un=n2(x,C,zt||F);Un?[pe,ge]=Un:C=N.shift()??null}ee>0&&(pe*=1-.7*ee,ge*=1-.7*ee);const dn=[x.x,x.z];x=e2(x,pe,ge,nt&&!et,E,g),nt=!1,C&&Math.hypot(x.x-dn[0],x.z-dn[1])<.01?(J+=E,J>.6&&(C=null,N=[])):J=0,Yt=Math.hypot(pe,ge)*(x.moving?1:0),Yt>.5&&et&&(et=0)}Mi!==null&&ve===null&&(x.heading=S),et&&Ct>pt&&(et=0),x.grounded&&!lt&&(Z=V),lt=x.grounded;const Ee=ve!==null?xe[ve]:null;ln.position.set(x.x,x.y+(Ee?.55:0)-ee*1.5,x.z);const Je=x.heading-ln.rotation.y;ln.rotation.y+=Math.atan2(Math.sin(Je),Math.cos(Je))*Math.min(1,E*(Ee?20:12)),Ee&&ln.position.add(Si.set(-Math.sin(Ee.heading)*.25,0,-Math.cos(Ee.heading)*.25)),ln.animate(V,{speed:Yt,grounded:x.grounded,emote:et,riding:!!Ee,landed:V-Z}),xe.forEach((zt,pe)=>{const ge=ai[pe];ge.position.set(zt.x,zt.y,zt.z),ge.rotation.y=zt.heading,ge.setSpeed(zt.speed*E*20,pe===ve?In:0)}),Sr.x=x.x,Sr.z=x.z,mi.forEach((zt,pe)=>{const ge=hn[pe];if(ut&&pe===je){const[ho,jr]=[ge.position.x,ge.position.z],[Md,bd]=[x.x+Math.cos(S)*2.2,x.z-Math.sin(S)*2.2],Sd=Math.hypot(Md-ho,bd-jr),wd=Sd>15?1:Sd<.4?0:1-Math.exp(-E*5),[Zr,Kr]=[ho+(Md-ho)*wd,jr+(bd-jr)*wd],Jr=Math.hypot(Zr-ho,Kr-jr);ge.position.set(Zr,kt(Zr,Kr),Kr);const Ed=Jr>.001&&Jr<5?Math.atan2(Zr-ho,Kr-jr):Math.atan2(x.x-Zr,x.z-Kr);ge.rotation.y+=Math.atan2(Math.sin(Ed-ge.rotation.y),Math.cos(Ed-ge.rotation.y))*Math.min(1,E*8),ge.animate(V,{speed:Jr>.001&&Jr<5?Jr/Math.max(E,.001):0,grounded:!0,emote:0,riding:!1,landed:9});return}const Un=Math.hypot(x.x-zt.x,x.z-zt.z)<6?Math.atan2(x.x-zt.x,x.z-zt.z):zt.heading,ic=Math.atan2(Math.sin(Un-ge.rotation.y),Math.cos(Un-ge.rotation.y));ge.rotation.y+=ic*Math.min(1,E*4),ge.animate(V+pe*1.7,{speed:0,grounded:!0,emote:(Xt==null?void 0:Xt.npc)===zt?1:0,riding:!1,landed:9})}),Xt&&Math.hypot(x.x-Xt.npc.x,x.z-Xt.npc.z)>Am+2&&Za();const ni=Q2(vi,qt,x.x,x.z);if(ni.length){for(const pe of ni)qt.add(pe),Ge.pop(pe);Yi(R,[...qt]),ei();const zt=Pt("coin-count");zt.classList.remove("bump"),zt.offsetWidth,zt.classList.add("bump"),qt.size>=Ea?Ne("ok","COLLECTION",_("🪙 엽전 30개 완성!"),_("섬 구석구석을 다 돌아봤네요. 고마워요!")):ae($t`🪙 엽전 ${qt.size}/${Ea}`,900)}sg(),hd(),mg(E),ug(),cg(ot),Ge.update(V,qt),On.visible=It==="tour",On.update(V,(q==null?void 0:q.key)??(G?"delivery":null)),ti.update(V,(q==null?void 0:q.key)==="errors"?q.done:K.errors?new Set([0,1,2,3,4]):new Set,(q==null?void 0:q.key)==="errors");const Hn=q?s0(q,i,x.x,x.z):od()??ju()??Qu();Tn.place((Hn==null?void 0:Hn[0])??0,(Hn==null?void 0:Hn[1])??0,!!Hn&&(q==null?void 0:q.key)!=="errors",V);const Vn=It==="story";if(kn.visible=Fn.visible=Vn,Rs.visible=Vn&&(At==="feast"||Mt.includes("home")),Xa.update(V,G||!Vn?new Set:Oc(Mt)),As.update(V,E),so.visible=En.visible=Ii.visible=Di.visible=Vn,Vn)if(so.update(V),Ii.update(V),En.update(V,E,ln.position),oe.length&&(he=ml(he,[x.x,x.z],2.6),oe.forEach((zt,pe)=>{const ge=En.pairs[zt],[dn,Un]=he[pe],ic=Math.hypot(dn-ge.position.x,Un-ge.position.z);ic>.001&&(ge.rotation.y=Math.atan2(dn-ge.position.x,Un-ge.position.z)),ge.position.set(dn,kt(dn,Un),Un),ge.animals.forEach(ho=>ho.animate(V,ic/Math.max(E,.001)/4))})),En.pairs.forEach((zt,pe)=>{oe.includes(pe)||zt.animals.forEach(ge=>ge.animate(V,0))}),(G==null?void 0:G.key)==="samaritan"&&Qt){const zt=Qt;Qt=ml([Qt],[x.x,x.z],2.2)[0];const pe=Math.hypot(Qt[0]-zt[0],Qt[1]-zt[1]);pe>.001&&(Re=Math.atan2(Qt[0]-zt[0],Qt[1]-zt[1])),Di.update(V,Qt,Re,pe/Math.max(E,.001)/4)}else Di.update(V,null,0,0);L.visible=Y.visible=it.visible=st.visible=j.visible=bt.visible=Nt.visible=Vn,cn&&Ct>cn.until&&(be(cn.key,!0),cn=null);const Xi=ie!==null?.12:(G==null?void 0:G.key)==="zacchaeus"&&G.step>=3?.3:1;for(const zt of Kt){zt.opacity+=(Xi-zt.opacity)*Math.min(1,E*6);const pe=zt.opacity<.98;zt.transparent!==pe&&(zt.transparent=pe,zt.depthWrite=!pe,zt.needsUpdate=!0)}Vn&&(L.update(V,E),Y.update(V,E,ln.position,ee),it.update(V,E),st.update(V,ot),j.update(V,ot),bt.update(V,ot),Nt.update(V,ot,{me:[x.x,x.z],eye:M.position,night:Zl}),kn.update(V),Fn.update(V));const de=Vn&&((G==null?void 0:G.key)==="home"||At==="feast");if(Gi.visible=de,de){const zt=te;let pe=0;const ge=Math.min(.5,b);At==="run"?te=c0(te,[x.x,x.z],ge):At==="walk"&&Math.hypot(te[0]-x.x,te[1]-x.z)>2.4?te=c0(te,[x.x,x.z],ge,8):At==="feast"&&(te=[hl[0]-2.5,hl[1]+2]),pe=Math.hypot(te[0]-zt[0],te[1]-zt[1])/Math.max(ge,.001),Gi.position.set(te[0],kt(te[0],te[1]),te[1]);const dn=pe>.3?Math.atan2(te[0]-zt[0],te[1]-zt[1]):At==="wait"?Math.PI:Math.atan2(x.x-te[0],x.z-te[1]),Un=Math.atan2(Math.sin(dn-Gi.rotation.y),Math.cos(dn-Gi.rotation.y));Gi.rotation.y+=Un*Math.min(1,E*8),Gi.animate(V,{speed:pe,grounded:!0,emote:(G==null?void 0:G.key)==="home"&&G.step===2&&pe<.3?1:0,riding:!1,landed:9})}if(c.position.set(x.x+60,x.y+110,x.z+40),c.target.position.set(x.x,x.y,x.z),!$i){for(const zt of o.animated)zt.update(V,E);for(const zt of f.animated)zt.update(V,E)}Cg(E);const Xe=Xt?null:$b(x.x,x.z);Xe!==$&&($=Xe,Ya(Xe)),Qm();const Fe=kc(x.x,x.z);Fe!==W&&Fe!=="바다"&&(W=Fe,Pt("region").textContent=_(Fe),Ct-_t>6&&(Fe==="한옥 마을"||Fe==="돌다리"||Fe==="전망 언덕"||Fe==="프로젝트 캠퍼스"||Fe==="바닷길")&&(_t=Ct,!q&&!G&&!ut?Ne("region","AREA",_(Fe),Fe==="한옥 마을"?_("기와지붕 사이로 청사초롱이 걸린 마을"):""):Fe==="바닷길"&&Ne("region","AREA",_("🌊 바닷길"),_("양옆으로 바닷물이 벽처럼 섰어요"))));const Ze=td(),Ls=Ze?Ze.label:"";if(Ls!==vd){vd=Ls,Pt("prompt").hidden=!Ze||Oi,Pt("prompt").innerHTML=Ze?`<kbd>E</kbd>${Ze.label}`:"";const zt=Pt("btn-act");zt.hidden=!Ze,zt.textContent=Ze!=null&&Ze.start?_("시작"):Ze?Ze.label.replace(/^\S+\s/,"").slice(0,Ki==="ko"?6:16)||Ze.label:""}Mi!==null&&Et>Mi?Jm():t.render(r,M),Ae.forEach((zt,pe)=>{const ge=Gl()?null:Jl(zt.x,kt(zt.x,zt.z)+(zt.key==="map"?23:13),zt.z,460),dn=Dn[pe];dn.style.display=ge?"":"none",ge&&(dn.style.transform=`translate(${ge[0]}px, ${ge[1]}px) translate(-50%, -100%)`)}),mi.forEach((zt,pe)=>{const dn=Math.hypot(x.x-zt.x,x.z-zt.z)<16&&!(ut&&pe===je)?Jl(zt.x,kt(zt.x,zt.z)+3,zt.z,60):null,Un=fn[pe];Un.style.display=dn&&(Xt==null?void 0:Xt.npc)!==zt?"":"none",dn&&(Un.style.transform=`translate(${dn[0]}px, ${dn[1]}px) translate(-50%, -100%)`)}),pg(),jl+=E,jl>.06&&(jl=0,yg()),requestAnimationFrame(Ql)}window.__world={ready:!1,player:()=>({x:x.x,z:x.z,y:x.y}),nearby:()=>($==null?void 0:$.key)??null,visited:()=>[...gt],go:$a,warp:Ku,warpTo:(b,E)=>{ve!==null&&Fo(),x=rr(b,E),C=null,N=[]},character:()=>ht,riding:()=>ve!==null,act:Hl,coins:()=>qt.size,mission:()=>(q==null?void 0:q.key)??null,region:()=>kc(x.x,x.z),night:()=>Zl,camera:()=>({x:M.position.x,y:M.position.y,z:M.position.z}),nextCoin:()=>{const b=vi.findIndex((E,V)=>!qt.has(V));return b<0?null:[vi[b].x,vi[b].z]},mode:()=>It,setMode:Ui,story:()=>G?{key:G.key,step:G.step}:null,storyDone:()=>[...Mt],storyTarget:()=>G?Ws(G).targets.includes("father")?te:r0(G,x.x,x.z):null,father:()=>te,lookAt:(b,E)=>{S=_a([x.x,x.z],[b,E])},sunk:()=>ee,crane:()=>({off:tc(),good:Ct>=X&&Wl()}),sacks:()=>yt,starlight:()=>((Ft==null?void 0:Ft.shown)??0)>0,journey:()=>ut?ft.step:null,trial:()=>Bn.current,trialsDone:()=>[...St].filter(Vc)},document.querySelectorAll(".mode-item").forEach(b=>{b.setAttribute("aria-checked",String(b.dataset.mode===It)),b.addEventListener("click",()=>Ui(b.dataset.mode))}),document.querySelectorAll(".pick-item").forEach(b=>{b.addEventListener("click",()=>Or(b.dataset.char))}),Or(ht),ei(),requestAnimationFrame(Ql);const Yr=Pt("enter");Yr.disabled=!1,Yr.textContent=_("들어가기"),Yr.focus(),Yr.addEventListener("click",()=>{var b;Pt("intro").hidden=!0;for(const E of["quest","minimap-wrap"])Pt(E).hidden=!1;Oi?Pt("touch").hidden=!1:Pt("help").hidden=!1,n.focus(),window.__world.ready=!0,pi("world_language_used",Ki),(b=window.portalBeacon)==null||b.trackAction(),It==="story"?(Ul(),Ne("story",_("이야기 여정"),_("📖 여덟 장면을 걸어요"),_("보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요."),4e3)):z||Ne("region","WELCOME",_("프로젝트 캠퍼스"),_("스쿠터를 타고 섬을 둘러보세요 🛴"))}),z&&Yr.click()}
