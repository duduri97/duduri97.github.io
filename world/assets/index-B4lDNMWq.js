(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Hm="modulepreload",Vm=function(n,t){return new URL(n,t).href},$u={},Gm=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(f=>Promise.resolve(f).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));s=r(e.map(h=>{if(h=Vm(h,i),h in $u)return;$u[h]=!0;const f=h.endsWith(".css"),p=f?'[rel="stylesheet"]':"";if(!!i)for(let v=a.length-1;v>=0;v--){const g=a[v];if(g.href===h&&(!f||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${p}`))return;const m=document.createElement("link");if(m.rel=f?"stylesheet":Hm,f||(m.as="script"),m.crossOrigin="",m.href=h,l&&m.setAttribute("nonce",l),document.head.appendChild(m),f)return new Promise((v,g)=>{m.addEventListener("load",v),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},Wp="duduri97-world-lang";function Wm(n,t,e){const i=new URLSearchParams(n).get("lang");return i==="ko"||i==="en"?i:t==="ko"||t==="en"?t:!e.length||e.some(s=>s.toLowerCase().startsWith("ko"))?"ko":"en"}function Xm(n){try{localStorage.setItem(Wp,n)}catch{}}function $m(){if(typeof document>"u")return"ko";let n=null;try{n=localStorage.getItem(Wp)}catch{}return Wm(location.search,n,navigator.languages??[navigator.language])}const Wi=$m(),ks=Wi==="en"?(await Gm(async()=>{const{EN:n}=await import("./en-CF9EaIuB.js");return{EN:n}},[],import.meta.url)).EN:null,qm=(n,t)=>n.replace(/\{(\d+)\}/g,(e,i)=>String(t[Number(i)])),b=n=>(ks==null?void 0:ks[n])??n;function ee(n,...t){const e=n.reduce((i,s,o)=>o?`${i}{${o-1}}${s}`:s,"");return qm(b(e),t)}function Ym(n){if(document.documentElement.lang=Wi,!ks)return;document.title=`${b("포트폴리오 월드")} — duduri97`;const t=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);for(;t.nextNode();){const e=t.currentNode,i=e.nodeValue.trim();i&&ks[i]&&(e.nodeValue=e.nodeValue.replace(i,ks[i]))}for(const e of n.querySelectorAll("[aria-label], [title]"))for(const i of["aria-label","title"]){const s=e.getAttribute(i);s&&ks[s]&&e.setAttribute(i,ks[s])}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wf="174",jm=0,qu=1,Zm=2,Xp=1,$p=2,hs=3,$s=0,Jn=1,Qe=2,Vs=0,dr=1,Gn=2,Yu=3,ju=4,Km=5,go=100,Jm=101,Qm=102,tg=103,eg=104,ng=200,ig=201,sg=202,og=203,Ch=204,Ph=205,rg=206,ag=207,cg=208,lg=209,hg=210,fg=211,ug=212,dg=213,pg=214,Ih=0,Lh=1,Dh=2,Mr=3,Uh=4,Nh=5,zh=6,kh=7,il=0,mg=1,gg=2,Gs=0,xg=1,_g=2,vg=3,yg=4,Mg=5,Sg=6,bg=7,qp=300,Sr=301,br=302,Fh=303,Oh=304,sl=306,pa=1e3,vo=1001,Bh=1002,ui=1003,wg=1004,Va=1005,Zi=1006,Ll=1007,yo=1008,gs=1009,Yp=1010,jp=1011,ma=1012,Xf=1013,To=1014,Ki=1015,Ea=1016,$f=1017,qf=1018,wr=1020,Zp=35902,Kp=1021,Jp=1022,zi=1023,Qp=1024,t0=1025,pr=1026,Er=1027,Yf=1028,jf=1029,e0=1030,Zf=1031,Kf=1033,Cc=33776,Pc=33777,Ic=33778,Lc=33779,Hh=35840,Vh=35841,Gh=35842,Wh=35843,Xh=36196,$h=37492,qh=37496,Yh=37808,jh=37809,Zh=37810,Kh=37811,Jh=37812,Qh=37813,tf=37814,ef=37815,nf=37816,sf=37817,of=37818,rf=37819,af=37820,cf=37821,Dc=36492,lf=36494,hf=36495,n0=36283,ff=36284,uf=36285,df=36286,Eg=3200,Tg=3201,Jf=0,Ag=1,Fs="",Je="srgb",Tr="srgb-linear",Hc="linear",Ye="srgb",No=7680,Zu=519,Rg=512,Cg=513,Pg=514,i0=515,Ig=516,Lg=517,Dg=518,Ug=519,pf=35044,Ku="300 es",us=2e3,Vc=2001;class Pr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dl=Math.PI/180,mf=180/Math.PI;function ds(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function be(n,t,e){return Math.max(t,Math.min(e,n))}function Ng(n,t){return(n%t+t)%t}function Ul(n,t,e){return(1-e)*n+e*t}function Yi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ge{constructor(t,e,i,s,o,r,a,c,l){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l)}set(t,e,i,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],u=i[5],m=i[8],v=s[0],g=s[3],d=s[6],y=s[1],M=s[4],x=s[7],T=s[2],w=s[5],C=s[8];return o[0]=r*v+a*y+c*T,o[3]=r*g+a*M+c*w,o[6]=r*d+a*x+c*C,o[1]=l*v+h*y+f*T,o[4]=l*g+h*M+f*w,o[7]=l*d+h*x+f*C,o[2]=p*v+u*y+m*T,o[5]=p*g+u*M+m*w,o[8]=p*d+u*x+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-i*o*h+i*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*r-a*l,p=a*c-h*o,u=l*o-r*c,m=e*f+i*p+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=f*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*r)*v,t[3]=p*v,t[4]=(h*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=u*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Nl.makeScale(t,e)),this}rotate(t){return this.premultiply(Nl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Nl=new ge;function s0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Gc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zg(){const n=Gc("canvas");return n.style.display="block",n}const Ju={};function fo(n){n in Ju||(Ju[n]=!0,console.warn(n))}function kg(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Fg(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Og(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Qu=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bg(){const n={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ye&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ye&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fs?Hc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Tr]:{primaries:t,whitePoint:i,transfer:Hc,toXYZ:Qu,fromXYZ:td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:Ye,toXYZ:Qu,fromXYZ:td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}const Fe=Bg();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let zo;class Hg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zo===void 0&&(zo=Gc("canvas")),zo.width=t.width,zo.height=t.height;const i=zo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=zo}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ps(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ps(e[i]/255)*255):e[i]=ps(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vg=0;class Qf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(zl(s[r].image)):o.push(zl(s[r]))}else o=zl(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gg=0;class Xn extends Pr{constructor(t=Xn.DEFAULT_IMAGE,e=Xn.DEFAULT_MAPPING,i=vo,s=vo,o=Zi,r=yo,a=zi,c=gs,l=Xn.DEFAULT_ANISOTROPY,h=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=ds(),this.name="",this.source=new Qf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case vo:t.x=t.x<0?0:1;break;case Bh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case vo:t.y=t.y<0?0:1;break;case Bh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=qp;Xn.DEFAULT_ANISOTROPY=1;class pn{constructor(t=0,e=0,i=0,s=1){pn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],u=c[5],m=c[9],v=c[2],g=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(u+1)/2,T=(d+1)/2,w=(h+p)/4,C=(f+v)/4,L=(m+g)/4;return M>x&&M>T?M<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(M),s=w/i,o=C/i):x>T?x<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),i=w/s,o=L/s):T<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),i=C/o,s=L/o),this.set(i,s,o,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(p-h)/y,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wg extends Pr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pn(0,0,t,e),this.scissorTest=!1,this.viewport=new pn(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qf(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ao extends Wg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class o0 extends Xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=vo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xg extends Xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=vo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const p=o[r+0],u=o[r+1],m=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(f!==v||c!==p||l!==u||h!==m){let g=1-a;const d=c*p+l*u+h*m+f*v,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const T=Math.sqrt(M),w=Math.atan2(T,d*y);g=Math.sin(g*w)/T,a=Math.sin(a*w)/T}const x=a*y;if(c=c*g+p*x,l=l*g+u*x,h=h*g+m*x,f=f*g+v*x,g===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=o[r],p=o[r+1],u=o[r+2],m=o[r+3];return t[e]=a*m+h*f+c*u-l*p,t[e+1]=c*m+h*p+l*f-a*u,t[e+2]=l*m+h*u+a*p-c*f,t[e+3]=h*m-a*f-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(o/2),p=c(i/2),u=c(s/2),m=c(o/2);switch(r){case"XYZ":this._x=p*h*f+l*u*m,this._y=l*u*f-p*h*m,this._z=l*h*m+p*u*f,this._w=l*h*f-p*u*m;break;case"YXZ":this._x=p*h*f+l*u*m,this._y=l*u*f-p*h*m,this._z=l*h*m-p*u*f,this._w=l*h*f+p*u*m;break;case"ZXY":this._x=p*h*f-l*u*m,this._y=l*u*f+p*h*m,this._z=l*h*m+p*u*f,this._w=l*h*f-p*u*m;break;case"ZYX":this._x=p*h*f-l*u*m,this._y=l*u*f+p*h*m,this._z=l*h*m-p*u*f,this._w=l*h*f+p*u*m;break;case"YZX":this._x=p*h*f+l*u*m,this._y=l*u*f+p*h*m,this._z=l*h*m-p*u*f,this._w=l*h*f-p*u*m;break;case"XZY":this._x=p*h*f-l*u*m,this._y=l*u*f-p*h*m,this._z=l*h*m+p*u*f,this._w=l*h*f+p*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-i*l,this._z=o*h+r*l+i*c-s*a,this._w=r*h-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=r*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=o*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ed.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*i),h=2*(a*e-o*s),f=2*(o*i-r*e);return this.x=e+c*l+r*f-a*h,this.y=i+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kl.copy(this).projectOnVector(t),this.sub(kl)}reflect(t){return this.sub(kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kl=new B,ed=new vs;class Co{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Pi):Pi.fromBufferAttribute(o,r),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),Wa.subVectors(this.max,Fr),ko.subVectors(t.a,Fr),Fo.subVectors(t.b,Fr),Oo.subVectors(t.c,Fr),As.subVectors(Fo,ko),Rs.subVectors(Oo,Fo),so.subVectors(ko,Oo);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-so.z,so.y,As.z,0,-As.x,Rs.z,0,-Rs.x,so.z,0,-so.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-so.y,so.x,0];return!Fl(e,ko,Fo,Oo,Wa)||(e=[1,0,0,0,1,0,0,0,1],!Fl(e,ko,Fo,Oo,Wa))?!1:(Xa.crossVectors(As,Rs),e=[Xa.x,Xa.y,Xa.z],Fl(e,ko,Fo,Oo,Wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const is=[new B,new B,new B,new B,new B,new B,new B,new B],Pi=new B,Ga=new Co,ko=new B,Fo=new B,Oo=new B,As=new B,Rs=new B,so=new B,Fr=new B,Wa=new B,Xa=new B,oo=new B;function Fl(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){oo.fromArray(n,o);const a=s.x*Math.abs(oo.x)+s.y*Math.abs(oo.y)+s.z*Math.abs(oo.z),c=t.dot(oo),l=e.dot(oo),h=i.dot(oo);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const $g=new Co,Or=new B,Ol=new B;class Po{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):$g.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);const e=Or.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Ol)),this.expandByPoint(Or.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ss=new B,Bl=new B,$a=new B,Cs=new B,Hl=new B,qa=new B,Vl=new B;class ol{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bl.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Cs.copy(this.origin).sub(Bl);const o=t.distanceTo(e)*.5,r=-this.direction.dot($a),a=Cs.dot(this.direction),c=-Cs.dot($a),l=Cs.lengthSq(),h=Math.abs(1-r*r);let f,p,u,m;if(h>0)if(f=r*c-a,p=r*a-c,m=o*h,f>=0)if(p>=-m)if(p<=m){const v=1/h;f*=v,p*=v,u=f*(f+r*p+2*a)+p*(r*f+p+2*c)+l}else p=o,f=Math.max(0,-(r*p+a)),u=-f*f+p*(p+2*c)+l;else p=-o,f=Math.max(0,-(r*p+a)),u=-f*f+p*(p+2*c)+l;else p<=-m?(f=Math.max(0,-(-r*o+a)),p=f>0?-o:Math.min(Math.max(-o,-c),o),u=-f*f+p*(p+2*c)+l):p<=m?(f=0,p=Math.min(Math.max(-o,-c),o),u=p*(p+2*c)+l):(f=Math.max(0,-(r*o+a)),p=f>0?o:Math.min(Math.max(-o,-c),o),u=-f*f+p*(p+2*c)+l);else p=r>0?-o:o,f=Math.max(0,-(r*p+a)),u=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bl).addScaledVector($a,p),u}intersectSphere(t,e){ss.subVectors(t.center,this.origin);const i=ss.dot(this.direction),s=ss.dot(ss)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(o=(t.min.y-p.y)*h,r=(t.max.y-p.y)*h):(o=(t.max.y-p.y)*h,r=(t.min.y-p.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,i,s,o){Hl.subVectors(e,t),qa.subVectors(i,t),Vl.crossVectors(Hl,qa);let r=this.direction.dot(Vl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Cs.subVectors(this.origin,t);const c=a*this.direction.dot(qa.crossVectors(Cs,qa));if(c<0)return null;const l=a*this.direction.dot(Hl.cross(Cs));if(l<0||c+l>r)return null;const h=-a*Cs.dot(Vl);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,i,s,o,r,a,c,l,h,f,p,u,m,v,g){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l,h,f,p,u,m,v,g)}set(t,e,i,s,o,r,a,c,l,h,f,p,u,m,v,g){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=o,d[5]=r,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Bo.setFromMatrixColumn(t,0).length(),o=1/Bo.setFromMatrixColumn(t,1).length(),r=1/Bo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const p=r*h,u=r*f,m=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+m*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=m+u*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*h,u=c*f,m=l*h,v=l*f;e[0]=p+v*a,e[4]=m*a-u,e[8]=r*l,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=u*a-m,e[6]=v+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*h,u=c*f,m=l*h,v=l*f;e[0]=p-v*a,e[4]=-r*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=r*h,e[9]=v-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*h,u=r*f,m=a*h,v=a*f;e[0]=c*h,e[4]=m*l-u,e[8]=p*l+v,e[1]=c*f,e[5]=v*l+p,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,u=r*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-p*f,e[8]=m*f+u,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+m,e[10]=p-v*f}else if(t.order==="XZY"){const p=r*c,u=r*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+v,e[5]=r*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qg,t,Yg)}lookAt(t,e,i){const s=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Ps.crossVectors(i,ci),Ps.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Ps.crossVectors(i,ci)),Ps.normalize(),Ya.crossVectors(ci,Ps),s[0]=Ps.x,s[4]=Ya.x,s[8]=ci.x,s[1]=Ps.y,s[5]=Ya.y,s[9]=ci.y,s[2]=Ps.z,s[6]=Ya.z,s[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],u=i[13],m=i[2],v=i[6],g=i[10],d=i[14],y=i[3],M=i[7],x=i[11],T=i[15],w=s[0],C=s[4],L=s[8],_=s[12],E=s[1],N=s[5],z=s[9],D=s[13],O=s[2],G=s[6],k=s[10],X=s[14],V=s[3],nt=s[7],K=s[11],ct=s[15];return o[0]=r*w+a*E+c*O+l*V,o[4]=r*C+a*N+c*G+l*nt,o[8]=r*L+a*z+c*k+l*K,o[12]=r*_+a*D+c*X+l*ct,o[1]=h*w+f*E+p*O+u*V,o[5]=h*C+f*N+p*G+u*nt,o[9]=h*L+f*z+p*k+u*K,o[13]=h*_+f*D+p*X+u*ct,o[2]=m*w+v*E+g*O+d*V,o[6]=m*C+v*N+g*G+d*nt,o[10]=m*L+v*z+g*k+d*K,o[14]=m*_+v*D+g*X+d*ct,o[3]=y*w+M*E+x*O+T*V,o[7]=y*C+M*N+x*G+T*nt,o[11]=y*L+M*z+x*k+T*K,o[15]=y*_+M*D+x*X+T*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],m=t[3],v=t[7],g=t[11],d=t[15];return m*(+o*c*f-s*l*f-o*a*p+i*l*p+s*a*u-i*c*u)+v*(+e*c*u-e*l*p+o*r*p-s*r*u+s*l*h-o*c*h)+g*(+e*l*f-e*a*u-o*r*f+i*r*u+o*a*h-i*l*h)+d*(-s*a*h-e*c*f+e*a*p+s*r*f-i*r*p+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],m=t[12],v=t[13],g=t[14],d=t[15],y=f*g*l-v*p*l+v*c*u-a*g*u-f*c*d+a*p*d,M=m*p*l-h*g*l-m*c*u+r*g*u+h*c*d-r*p*d,x=h*v*l-m*f*l+m*a*u-r*v*u-h*a*d+r*f*d,T=m*f*c-h*v*c-m*a*p+r*v*p+h*a*g-r*f*g,w=e*y+i*M+s*x+o*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=y*C,t[1]=(v*p*o-f*g*o-v*s*u+i*g*u+f*s*d-i*p*d)*C,t[2]=(a*g*o-v*c*o+v*s*l-i*g*l-a*s*d+i*c*d)*C,t[3]=(f*c*o-a*p*o-f*s*l+i*p*l+a*s*u-i*c*u)*C,t[4]=M*C,t[5]=(h*g*o-m*p*o+m*s*u-e*g*u-h*s*d+e*p*d)*C,t[6]=(m*c*o-r*g*o-m*s*l+e*g*l+r*s*d-e*c*d)*C,t[7]=(r*p*o-h*c*o+h*s*l-e*p*l-r*s*u+e*c*u)*C,t[8]=x*C,t[9]=(m*f*o-h*v*o-m*i*u+e*v*u+h*i*d-e*f*d)*C,t[10]=(r*v*o-m*a*o+m*i*l-e*v*l-r*i*d+e*a*d)*C,t[11]=(h*a*o-r*f*o-h*i*l+e*f*l+r*i*u-e*a*u)*C,t[12]=T*C,t[13]=(h*v*s-m*f*s+m*i*p-e*v*p-h*i*g+e*f*g)*C,t[14]=(m*a*s-r*v*s-m*i*c+e*v*c+r*i*g-e*a*g)*C,t[15]=(r*f*s-h*a*s+h*i*c-e*f*c-r*i*p+e*a*p)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,f=a+a,p=o*l,u=o*h,m=o*f,v=r*h,g=r*f,d=a*f,y=c*l,M=c*h,x=c*f,T=i.x,w=i.y,C=i.z;return s[0]=(1-(v+d))*T,s[1]=(u+x)*T,s[2]=(m-M)*T,s[3]=0,s[4]=(u-x)*w,s[5]=(1-(p+d))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+M)*C,s[9]=(g-y)*C,s[10]=(1-(p+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=Bo.set(s[0],s[1],s[2]).length();const r=Bo.set(s[4],s[5],s[6]).length(),a=Bo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ii.copy(this);const l=1/o,h=1/r,f=1/a;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,e.setFromRotationMatrix(Ii),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=us){const c=this.elements,l=2*o/(e-t),h=2*o/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s);let u,m;if(a===us)u=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===Vc)u=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=us){const c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(r-o),p=(e+t)*l,u=(i+s)*h;let m,v;if(a===us)m=(r+o)*f,v=-2*f;else if(a===Vc)m=o*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Bo=new B,Ii=new _e,qg=new B(0,0,0),Yg=new B(1,1,1),Ps=new B,Ya=new B,ci=new B,nd=new _e,id=new vs;class Ei{constructor(t=0,e=0,i=0,s=Ei.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return id.setFromEuler(this),this.setFromQuaternion(id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ei.DEFAULT_ORDER="XYZ";class tu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let jg=0;const sd=new B,Ho=new vs,os=new _e,ja=new B,Br=new B,Zg=new B,Kg=new vs,od=new B(1,0,0),rd=new B(0,1,0),ad=new B(0,0,1),cd={type:"added"},Jg={type:"removed"},Vo={type:"childadded",child:null},Gl={type:"childremoved",child:null};class vn extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const t=new B,e=new Ei,i=new vs,s=new B(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new ge}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ho.setFromAxisAngle(t,e),this.quaternion.multiply(Ho),this}rotateOnWorldAxis(t,e){return Ho.setFromAxisAngle(t,e),this.quaternion.premultiply(Ho),this}rotateX(t){return this.rotateOnAxis(od,t)}rotateY(t){return this.rotateOnAxis(rd,t)}rotateZ(t){return this.rotateOnAxis(ad,t)}translateOnAxis(t,e){return sd.copy(t).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(od,t)}translateY(t){return this.translateOnAxis(rd,t)}translateZ(t){return this.translateOnAxis(ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ja.copy(t):ja.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Br,ja,this.up):os.lookAt(ja,Br,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Ho.setFromRotationMatrix(os),this.quaternion.premultiply(Ho.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cd),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jg),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cd),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Zg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Kg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),f=r(t.shapes),p=r(t.skeletons),u=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}vn.DEFAULT_UP=new B(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new B,rs=new B,Wl=new B,as=new B,Go=new B,Wo=new B,ld=new B,Xl=new B,$l=new B,ql=new B,Yl=new pn,jl=new pn,Zl=new pn;class Mi{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Li.subVectors(s,e),rs.subVectors(i,e),Wl.subVectors(t,e);const r=Li.dot(Li),a=Li.dot(rs),c=Li.dot(Wl),l=rs.dot(rs),h=rs.dot(Wl),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;const p=1/f,u=(l*c-a*h)*p,m=(r*h-a*c)*p;return o.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,i,s,o,r,a,c){return this.getBarycoord(t,e,i,s,as)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,as.x),c.addScaledVector(r,as.y),c.addScaledVector(a,as.z),c)}static getInterpolatedAttribute(t,e,i,s,o,r){return Yl.setScalar(0),jl.setScalar(0),Zl.setScalar(0),Yl.fromBufferAttribute(t,e),jl.fromBufferAttribute(t,i),Zl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Yl,o.x),r.addScaledVector(jl,o.y),r.addScaledVector(Zl,o.z),r}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),rs.subVectors(t,e),Li.cross(rs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Li.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Mi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;Go.subVectors(s,i),Wo.subVectors(o,i),Xl.subVectors(t,i);const c=Go.dot(Xl),l=Wo.dot(Xl);if(c<=0&&l<=0)return e.copy(i);$l.subVectors(t,s);const h=Go.dot($l),f=Wo.dot($l);if(h>=0&&f<=h)return e.copy(s);const p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(i).addScaledVector(Go,r);ql.subVectors(t,o);const u=Go.dot(ql),m=Wo.dot(ql);if(m>=0&&u<=m)return e.copy(o);const v=u*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Wo,a);const g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return ld.subVectors(o,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(ld,a);const d=1/(g+v+p);return r=v*d,a=p*d,e.copy(i).addScaledVector(Go,r).addScaledVector(Wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const r0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},Za={h:0,s:0,l:0};function Kl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Fe.workingColorSpace){if(t=Ng(t,1),e=be(e,0,1),i=be(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Kl(r,o,t+1/3),this.g=Kl(r,o,t),this.b=Kl(r,o,t-1/3)}return Fe.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const i=r0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Fe.fromWorkingColorSpace(Fn.copy(this),t),Math.round(be(Fn.r*255,0,255))*65536+Math.round(be(Fn.g*255,0,255))*256+Math.round(be(Fn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.fromWorkingColorSpace(Fn.copy(this),e);const i=Fn.r,s=Fn.g,o=Fn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case i:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-i)/f+2;break;case o:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.fromWorkingColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Je){Fe.fromWorkingColorSpace(Fn.copy(this),t);const e=Fn.r,i=Fn.g,s=Fn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Is),this.setHSL(Is.h+t,Is.s+e,Is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Is),t.getHSL(Za);const i=Ul(Is.h,Za.h,e),s=Ul(Is.s,Za.s,e),o=Ul(Is.l,Za.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new Jt;Jt.NAMES=r0;let Qg=0;class ys extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=dr,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ph,this.blendEquation=go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(i.blending=this.blending),this.side!==$s&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ch&&(i.blendSrc=this.blendSrc),this.blendDst!==Ph&&(i.blendDst=this.blendDst),this.blendEquation!==go&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==No&&(i.stencilFail=this.stencilFail),this.stencilZFail!==No&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==No&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nn extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Mn=new B,Ka=new Et;let tx=0;class mn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pf,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ka.fromBufferAttribute(this,e),Ka.applyMatrix3(t),this.setXY(e,Ka.x,Ka.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array),o=je(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pf&&(t.usage=this.usage),t}}class a0 extends mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class c0 extends mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Me extends mn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let ex=0;const _i=new _e,Jl=new vn,Xo=new B,li=new Co,Hr=new Co,Rn=new B;class tn extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(s0(t)?c0:a0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ge().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,i){return _i.makeTranslation(t,e,i),this.applyMatrix4(_i),this}scale(t,e,i){return _i.makeScale(t,e,i),this.applyMatrix4(_i),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xo).negate(),this.translate(Xo.x,Xo.y,Xo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Me(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Co);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];li.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(li.min,Hr.min),li.expandByPoint(Rn),Rn.addVectors(li.max,Hr.max),li.expandByPoint(Rn)):(li.expandByPoint(Hr.min),li.expandByPoint(Hr.max))}li.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Rn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Rn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Rn.fromBufferAttribute(a,l),c&&(Xo.fromBufferAttribute(t,l),Rn.add(Xo)),s=Math.max(s,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new B,c[L]=new B;const l=new B,h=new B,f=new B,p=new Et,u=new Et,m=new Et,v=new B,g=new B;function d(L,_,E){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,_),f.fromBufferAttribute(i,E),p.fromBufferAttribute(o,L),u.fromBufferAttribute(o,_),m.fromBufferAttribute(o,E),h.sub(l),f.sub(l),u.sub(p),m.sub(p);const N=1/(u.x*m.y-m.x*u.y);isFinite(N)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(N),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(N),a[L].add(v),a[_].add(v),a[E].add(v),c[L].add(g),c[_].add(g),c[E].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,_=y.length;L<_;++L){const E=y[L],N=E.start,z=E.count;for(let D=N,O=N+z;D<O;D+=3)d(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new B,x=new B,T=new B,w=new B;function C(L){T.fromBufferAttribute(s,L),w.copy(T);const _=a[L];M.copy(_),M.sub(T.multiplyScalar(T.dot(_))).normalize(),x.crossVectors(w,_);const N=x.dot(c[L])<0?-1:1;r.setXYZW(L,M.x,M.y,M.z,N)}for(let L=0,_=y.length;L<_;++L){const E=y[L],N=E.start,z=E.count;for(let D=N,O=N+z;D<O;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);const s=new B,o=new B,r=new B,a=new B,c=new B,l=new B,h=new B,f=new B;if(t)for(let p=0,u=t.count;p<u;p+=3){const m=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h);let u=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let d=0;d<h;d++)p[m++]=l[u++]}return new mn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new tn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){const p=l[h],u=t(p,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],f=o[l];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hd=new _e,ro=new ol,Ja=new Po,fd=new B,Qa=new B,tc=new B,ec=new B,Ql=new B,nc=new B,ud=new B,ic=new B;class ae extends vn{constructor(t=new tn,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){nc.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],f=o[c];h!==0&&(Ql.fromBufferAttribute(f,t),r?nc.addScaledVector(Ql,h):nc.addScaledVector(Ql.sub(e),h))}e.add(nc)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(o),ro.copy(t.ray).recast(t.near),!(Ja.containsPoint(ro.origin)===!1&&(ro.intersectSphere(Ja,fd)===null||ro.origin.distanceToSquared(fd)>(t.far-t.near)**2))&&(hd.copy(o).invert(),ro.copy(t.ray).applyMatrix4(hd),!(i.boundingBox!==null&&ro.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ro)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,p=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=p.length;m<v;m++){const g=p[m],d=r[g.materialIndex],y=Math.max(g.start,u.start),M=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=y,T=M;x<T;x+=3){const w=a.getX(x),C=a.getX(x+1),L=a.getX(x+2);s=sc(this,d,t,i,l,h,f,w,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let g=m,d=v;g<d;g+=3){const y=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=sc(this,r,t,i,l,h,f,y,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,v=p.length;m<v;m++){const g=p[m],d=r[g.materialIndex],y=Math.max(g.start,u.start),M=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=y,T=M;x<T;x+=3){const w=x,C=x+1,L=x+2;s=sc(this,d,t,i,l,h,f,w,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let g=m,d=v;g<d;g+=3){const y=g,M=g+1,x=g+2;s=sc(this,r,t,i,l,h,f,y,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function nx(n,t,e,i,s,o,r,a){let c;if(t.side===Jn?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,t.side===$s,a),c===null)return null;ic.copy(a),ic.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ic);return l<e.near||l>e.far?null:{distance:l,point:ic.clone(),object:n}}function sc(n,t,e,i,s,o,r,a,c,l){n.getVertexPosition(a,Qa),n.getVertexPosition(c,tc),n.getVertexPosition(l,ec);const h=nx(n,t,e,i,Qa,tc,ec,ud);if(h){const f=new B;Mi.getBarycoord(ud,Qa,tc,ec,f),s&&(h.uv=Mi.getInterpolatedAttribute(s,a,c,l,f,new Et)),o&&(h.uv1=Mi.getInterpolatedAttribute(o,a,c,l,f,new Et)),r&&(h.normal=Mi.getInterpolatedAttribute(r,a,c,l,f,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new B,materialIndex:0};Mi.getNormal(Qa,tc,ec,p.normal),h.face=p,h.barycoord=f}return h}class Mt extends tn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],f=[];let p=0,u=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(f,2));function m(v,g,d,y,M,x,T,w,C,L,_){const E=x/C,N=T/L,z=x/2,D=T/2,O=w/2,G=C+1,k=L+1;let X=0,V=0;const nt=new B;for(let K=0;K<k;K++){const ct=K*N-D;for(let _t=0;_t<G;_t++){const Lt=_t*E-z;nt[v]=Lt*y,nt[g]=ct*M,nt[d]=O,l.push(nt.x,nt.y,nt.z),nt[v]=0,nt[g]=0,nt[d]=w>0?1:-1,h.push(nt.x,nt.y,nt.z),f.push(_t/C),f.push(1-K/L),X+=1}}for(let K=0;K<L;K++)for(let ct=0;ct<C;ct++){const _t=p+ct+G*K,Lt=p+ct+G*(K+1),et=p+(ct+1)+G*(K+1),yt=p+(ct+1)+G*K;c.push(_t,Lt,yt),c.push(Lt,et,yt),V+=6}a.addGroup(u,V,_),u+=V,p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ar(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Kn(n){const t={};for(let e=0;e<n.length;e++){const i=Ar(n[e]);for(const s in i)t[s]=i[s]}return t}function ix(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function l0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}const sx={clone:Ar,merge:Kn};var ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qs extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ox,this.fragmentShader=rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=ix(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class h0 extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=us}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ls=new B,dd=new Et,pd=new Et;class yi extends h0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=mf*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mf*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,dd,pd),e.subVectors(pd,dd)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Dl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $o=-90,qo=1;class ax extends vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yi($o,qo,t,e);s.layers=this.layers,this.add(s);const o=new yi($o,qo,t,e);o.layers=this.layers,this.add(o);const r=new yi($o,qo,t,e);r.layers=this.layers,this.add(r);const a=new yi($o,qo,t,e);a.layers=this.layers,this.add(a);const c=new yi($o,qo,t,e);c.layers=this.layers,this.add(c);const l=new yi($o,qo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===us)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class f0 extends Xn{constructor(t,e,i,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Sr,super(t,e,i,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cx extends Ao{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new f0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Zi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),o=new qs({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Vs});o.uniforms.tEquirect.value=e;const r=new ae(s,o),a=e.minFilter;return e.minFilter===yo&&(e.minFilter=Zi),new ax(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class st extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lx={type:"move"};class th{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),d=this._getHandJoint(l,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&p>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new st;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class eu{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=i}clone(){return new eu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hx extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class fx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pf,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Zn=new B;class Wc{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array),o=je(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Wc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qi extends ys{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Yo;const Vr=new B,jo=new B,Zo=new B,Ko=new Et,Gr=new Et,u0=new _e,oc=new B,Wr=new B,rc=new B,md=new Et,eh=new Et,gd=new Et;class xs extends vn{constructor(t=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",Yo===void 0){Yo=new tn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fx(e,5);Yo.setIndex([0,1,2,0,2,3]),Yo.setAttribute("position",new Wc(i,3,0,!1)),Yo.setAttribute("uv",new Wc(i,2,3,!1))}this.geometry=Yo,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jo.setFromMatrixScale(this.matrixWorld),u0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jo.multiplyScalar(-Zo.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;ac(oc.set(-.5,-.5,0),Zo,r,jo,s,o),ac(Wr.set(.5,-.5,0),Zo,r,jo,s,o),ac(rc.set(.5,.5,0),Zo,r,jo,s,o),md.set(0,0),eh.set(1,0),gd.set(1,1);let a=t.ray.intersectTriangle(oc,Wr,rc,!1,Vr);if(a===null&&(ac(Wr.set(-.5,.5,0),Zo,r,jo,s,o),eh.set(0,1),a=t.ray.intersectTriangle(oc,rc,Wr,!1,Vr),a===null))return;const c=t.ray.origin.distanceTo(Vr);c<t.near||c>t.far||e.push({distance:c,point:Vr.clone(),uv:Mi.getInterpolation(Vr,oc,Wr,rc,md,eh,gd,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ac(n,t,e,i,s,o){Ko.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Gr.x=o*Ko.x-s*Ko.y,Gr.y=s*Ko.x+o*Ko.y):Gr.copy(Ko),n.copy(t),n.x+=Gr.x,n.y+=Gr.y,n.applyMatrix4(u0)}class ux extends Xn{constructor(t=null,e=1,i=1,s,o,r,a,c,l=ui,h=ui,f,p){super(null,r,a,c,l,h,s,o,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xd extends mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Jo=new _e,_d=new _e,cc=[],vd=new Co,dx=new _e,Xr=new ae,$r=new Po;class rn extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Co),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jo),vd.copy(t.boundingBox).applyMatrix4(Jo),this.boundingBox.union(vd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Po),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jo),$r.copy(t.boundingSphere).applyMatrix4(Jo),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(i),t.ray.intersectsSphere($r)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Jo),_d.multiplyMatrices(i,Jo),Xr.matrixWorld=_d,Xr.raycast(t,cc);for(let r=0,a=cc.length;r<a;r++){const c=cc[r];c.instanceId=o,c.object=this,e.push(c)}cc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ux(new Float32Array(s*this.count),s,this.count,Yf,Ki));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const nh=new B,px=new B,mx=new ge;class uo{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=nh.subVectors(i,e).cross(px.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(nh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||mx.getNormalMatrix(t),s=this.coplanarPoint(nh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ao=new Po,lc=new B;class nu{constructor(t=new uo,e=new uo,i=new uo,s=new uo,o=new uo,r=new uo){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=us){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],p=s[7],u=s[8],m=s[9],v=s[10],g=s[11],d=s[12],y=s[13],M=s[14],x=s[15];if(i[0].setComponents(c-o,p-l,g-u,x-d).normalize(),i[1].setComponents(c+o,p+l,g+u,x+d).normalize(),i[2].setComponents(c+r,p+h,g+m,x+y).normalize(),i[3].setComponents(c-r,p-h,g-m,x-y).normalize(),i[4].setComponents(c-a,p-f,g-v,x-M).normalize(),e===us)i[5].setComponents(c+a,p+f,g+v,x+M).normalize();else if(e===Vc)i[5].setComponents(a,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(t){return ao.center.set(0,0,0),ao.radius=.7071067811865476,ao.applyMatrix4(t.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(lc.x=s.normal.x>0?t.max.x:t.min.x,lc.y=s.normal.y>0?t.max.y:t.min.y,lc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class iu extends ys{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Xc=new B,$c=new B,yd=new _e,qr=new ol,hc=new Po,ih=new B,Md=new B;class gx extends vn{constructor(t=new tn,e=new iu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)Xc.fromBufferAttribute(e,s-1),$c.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Xc.distanceTo($c);t.setAttribute("lineDistance",new Me(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(s),hc.radius+=o,t.ray.intersectsSphere(hc)===!1)return;yd.copy(s).invert(),qr.copy(t.ray).applyMatrix4(yd);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){const u=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=u,g=m-1;v<g;v+=l){const d=h.getX(v),y=h.getX(v+1),M=fc(this,t,qr,c,d,y,v);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(u),d=fc(this,t,qr,c,v,g,m-1);d&&e.push(d)}}else{const u=Math.max(0,r.start),m=Math.min(p.count,r.start+r.count);for(let v=u,g=m-1;v<g;v+=l){const d=fc(this,t,qr,c,v,v+1,v);d&&e.push(d)}if(this.isLineLoop){const v=fc(this,t,qr,c,m-1,u,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function fc(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(Xc.fromBufferAttribute(a,s),$c.fromBufferAttribute(a,o),e.distanceSqToSegment(Xc,$c,ih,Md)>i)return;ih.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ih);if(!(l<t.near||l>t.far))return{distance:l,point:Md.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Sd=new B,bd=new B;class d0 extends gx{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)Sd.fromBufferAttribute(e,s),bd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Sd.distanceTo(bd);t.setAttribute("lineDistance",new Me(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Uc extends ys{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const wd=new _e,gf=new ol,uc=new Po,dc=new B;class sh extends vn{constructor(t=new tn,e=new Uc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(s),uc.radius+=o,t.ray.intersectsSphere(uc)===!1)return;wd.copy(s).invert(),gf.copy(t.ray).applyMatrix4(wd);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const p=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let m=p,v=u;m<v;m++){const g=l.getX(m);dc.fromBufferAttribute(f,g),Ed(dc,g,c,s,t,e,this)}}else{const p=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let m=p,v=u;m<v;m++)dc.fromBufferAttribute(f,m),Ed(dc,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ed(n,t,e,i,s,o,r){const a=gf.distanceSqToPoint(n);if(a<e){const c=new B;gf.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class $n extends Xn{constructor(t,e,i,s,o,r,a,c,l){super(t,e,i,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class p0 extends Xn{constructor(t,e,i,s,o,r,a,c,l,h=pr){if(h!==pr&&h!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===pr&&(i=To),i===void 0&&h===Er&&(i=wr),super(null,s,o,r,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ui,this.minFilter=c!==void 0?c:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ts{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);const h=i[s],p=i[s+1]-h,u=(r-h)/p;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Et:new B);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new B,s=[],o=[],r=[],a=new B,c=new _e;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new B)}o[0]=new B,r[0]=new B;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(be(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,m))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(be(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let m=1;m<=t;m++)o[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class su extends ts{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Et){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*f+this.aX,l=p*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xx extends su{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ou(){let n=0,t=0,e=0,i=0;function s(o,r,a,c){n=o,t=a,e=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let p=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+f)+(c-a)/f;p*=h,u*=h,s(r,a,p,u)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const pc=new B,oh=new ou,rh=new ou,ah=new ou;class _x extends ts{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(pc.subVectors(s[0],s[1]).add(s[0]),l=pc);const f=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(pc.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=pc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),oh.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,m,v,g),rh.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,m,v,g),ah.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),rh.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),ah.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return i.set(oh.calc(c),rh.calc(c),ah.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Td(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+o+r)*c+(-3*e+3*i-2*o-r)*a+o*n+e}function vx(n,t){const e=1-n;return e*e*t}function yx(n,t){return 2*(1-n)*n*t}function Mx(n,t){return n*n*t}function oa(n,t,e,i){return vx(n,t)+yx(n,e)+Mx(n,i)}function Sx(n,t){const e=1-n;return e*e*e*t}function bx(n,t){const e=1-n;return 3*e*e*n*t}function wx(n,t){return 3*(1-n)*n*n*t}function Ex(n,t){return n*n*n*t}function ra(n,t,e,i,s){return Sx(n,t)+bx(n,e)+wx(n,i)+Ex(n,s)}class m0 extends ts{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(ra(t,s.x,o.x,r.x,a.x),ra(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tx extends ts{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(ra(t,s.x,o.x,r.x,a.x),ra(t,s.y,o.y,r.y,a.y),ra(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class g0 extends ts{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ax extends ts{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class x0 extends ts{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(oa(t,s.x,o.x,r.x),oa(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rx extends ts{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(oa(t,s.x,o.x,r.x),oa(t,s.y,o.y,r.y),oa(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _0 extends ts{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(Td(a,c.x,l.x,h.x,f.x),Td(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Et().fromArray(s))}return this}}var xf=Object.freeze({__proto__:null,ArcCurve:xx,CatmullRomCurve3:_x,CubicBezierCurve:m0,CubicBezierCurve3:Tx,EllipseCurve:su,LineCurve:g0,LineCurve3:Ax,QuadraticBezierCurve:x0,QuadraticBezierCurve3:Rx,SplineCurve:_0});class Cx extends ts{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xf[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new xf[s.type]().fromJSON(s))}return this}}class _f extends Cx{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new g0(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new x0(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new m0(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new _0(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,o,r,a,c),this}absellipse(t,e,i,s,o,r,a,c){const l=new su(t,e,i,s,o,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class rl extends tn{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=be(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,f=new B,p=new Et,u=new B,m=new B,v=new B;let g=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,u.x=d*1,u.y=-g,u.z=d*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,u.x=d*1,u.y=-g,u.z=d*0,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(m)}for(let y=0;y<=e;y++){const M=i+y*h*s,x=Math.sin(M),T=Math.cos(M);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*x,f.y=t[w].y,f.z=t[w].x*T,r.push(f.x,f.y,f.z),p.x=y/e,p.y=w/(t.length-1),a.push(p.x,p.y);const C=c[3*w+0]*x,L=c[3*w+1],_=c[3*w+0]*T;l.push(C,L,_)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const x=M+y*t.length,T=x,w=x+t.length,C=x+t.length+1,L=x+1;o.push(T,w,L),o.push(C,L,w)}this.setIndex(o),this.setAttribute("position",new Me(r,3)),this.setAttribute("uv",new Me(a,2)),this.setAttribute("normal",new Me(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.points,t.segments,t.phiStart,t.phiLength)}}class Mo extends rl{constructor(t=1,e=1,i=4,s=8){const o=new _f;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new Mo(t.radius,t.length,t.capSegments,t.radialSegments)}}class ki extends tn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new B,h=new Et;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[p]/t+1)/2,h.y=(r[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(a,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ct extends tn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],f=[],p=[],u=[];let m=0;const v=[],g=i/2;let d=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(p,3)),this.setAttribute("uv",new Me(u,2));function y(){const x=new B,T=new B;let w=0;const C=(e-t)/i;for(let L=0;L<=o;L++){const _=[],E=L/o,N=E*(e-t)+t;for(let z=0;z<=s;z++){const D=z/s,O=D*c+a,G=Math.sin(O),k=Math.cos(O);T.x=N*G,T.y=-E*i+g,T.z=N*k,f.push(T.x,T.y,T.z),x.set(G,C,k).normalize(),p.push(x.x,x.y,x.z),u.push(D,1-E),_.push(m++)}v.push(_)}for(let L=0;L<s;L++)for(let _=0;_<o;_++){const E=v[_][L],N=v[_+1][L],z=v[_+1][L+1],D=v[_][L+1];(t>0||_!==0)&&(h.push(E,N,D),w+=3),(e>0||_!==o-1)&&(h.push(N,z,D),w+=3)}l.addGroup(d,w,0),d+=w}function M(x){const T=m,w=new Et,C=new B;let L=0;const _=x===!0?t:e,E=x===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,g*E,0),p.push(0,E,0),u.push(.5,.5),m++;const N=m;for(let z=0;z<=s;z++){const O=z/s*c+a,G=Math.cos(O),k=Math.sin(O);C.x=_*k,C.y=g*E,C.z=_*G,f.push(C.x,C.y,C.z),p.push(0,E,0),w.x=G*.5+.5,w.y=k*.5*E+.5,u.push(w.x,w.y),m++}for(let z=0;z<s;z++){const D=T+z,O=N+z;x===!0?h.push(O,O+1,D):h.push(O+1,O,D),L+=3}l.addGroup(d,L,x===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ct(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sn extends Ct{constructor(t=1,e=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new sn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class al extends tn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),l(i),h(),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(o.slice(),3)),this.setAttribute("uv",new Me(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new B,x=new B,T=new B;for(let w=0;w<e.length;w+=3)u(e[w+0],M),u(e[w+1],x),u(e[w+2],T),c(M,x,T,y)}function c(y,M,x,T){const w=T+1,C=[];for(let L=0;L<=w;L++){C[L]=[];const _=y.clone().lerp(x,L/w),E=M.clone().lerp(x,L/w),N=w-L;for(let z=0;z<=N;z++)z===0&&L===w?C[L][z]=_:C[L][z]=_.clone().lerp(E,z/N)}for(let L=0;L<w;L++)for(let _=0;_<2*(w-L)-1;_++){const E=Math.floor(_/2);_%2===0?(p(C[L][E+1]),p(C[L+1][E]),p(C[L][E])):(p(C[L][E+1]),p(C[L+1][E+1]),p(C[L+1][E]))}}function l(y){const M=new B;for(let x=0;x<o.length;x+=3)M.x=o[x+0],M.y=o[x+1],M.z=o[x+2],M.normalize().multiplyScalar(y),o[x+0]=M.x,o[x+1]=M.y,o[x+2]=M.z}function h(){const y=new B;for(let M=0;M<o.length;M+=3){y.x=o[M+0],y.y=o[M+1],y.z=o[M+2];const x=g(y)/2/Math.PI+.5,T=d(y)/Math.PI+.5;r.push(x,1-T)}m(),f()}function f(){for(let y=0;y<r.length;y+=6){const M=r[y+0],x=r[y+2],T=r[y+4],w=Math.max(M,x,T),C=Math.min(M,x,T);w>.9&&C<.1&&(M<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),T<.2&&(r[y+4]+=1))}}function p(y){o.push(y.x,y.y,y.z)}function u(y,M){const x=y*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function m(){const y=new B,M=new B,x=new B,T=new B,w=new Et,C=new Et,L=new Et;for(let _=0,E=0;_<o.length;_+=9,E+=6){y.set(o[_+0],o[_+1],o[_+2]),M.set(o[_+3],o[_+4],o[_+5]),x.set(o[_+6],o[_+7],o[_+8]),w.set(r[E+0],r[E+1]),C.set(r[E+2],r[E+3]),L.set(r[E+4],r[E+5]),T.copy(y).add(M).add(x).divideScalar(3);const N=g(T);v(w,E+0,y,N),v(C,E+2,M,N),v(L,E+4,x,N)}}function v(y,M,x,T){T<0&&y.x===1&&(r[M]=y.x-1),x.x===0&&x.z===0&&(r[M]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new al(t.vertices,t.indices,t.radius,t.details)}}class ru extends al{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ru(t.radius,t.detail)}}class Ta extends _f{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new _f().fromJSON(s))}return this}}class Px{static triangulate(t,e,i=2){const s=e&&e.length,o=s?e[0]*i:t.length;let r=v0(t,0,o,i,!0);const a=[];if(!r||r.next===r.prev)return a;let c,l,h,f,p,u,m;if(s&&(r=Nx(t,e,r,i)),t.length>80*i){c=h=t[0],l=f=t[1];for(let v=i;v<o;v+=i)p=t[v],u=t[v+1],p<c&&(c=p),u<l&&(l=u),p>h&&(h=p),u>f&&(f=u);m=Math.max(h-c,f-l),m=m!==0?32767/m:0}return ga(r,a,i,c,l,m,0),a}}function v0(n,t,e,i,s){let o,r;if(s===$x(n,t,e,i)>0)for(o=t;o<e;o+=i)r=Ad(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=Ad(o,n[o],n[o+1],r);return r&&cl(r,r.next)&&(_a(r),r=r.next),r}function Ro(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(cl(e,e.next)||hn(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ga(n,t,e,i,s,o,r){if(!n)return;!r&&o&&Bx(n,i,s,o);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,o?Lx(n,i,s,o):Ix(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),_a(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=Dx(Ro(n),t,e),ga(n,t,e,i,s,o,2)):r===2&&Ux(n,t,e,i,s,o):ga(Ro(n),t,e,i,s,o,1);break}}}function Ix(n){const t=n.prev,e=n,i=n.next;if(hn(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,c=e.y,l=i.y,h=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,p=s>o?s>r?s:r:o>r?o:r,u=a>c?a>l?a:l:c>l?c:l;let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=f&&m.y<=u&&rr(s,a,o,c,r,l,m.x,m.y)&&hn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Lx(n,t,e,i){const s=n.prev,o=n,r=n.next;if(hn(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,p=r.y,u=a<c?a<l?a:l:c<l?c:l,m=h<f?h<p?h:p:f<p?f:p,v=a>c?a>l?a:l:c>l?c:l,g=h>f?h>p?h:p:f>p?f:p,d=vf(u,m,t,e,i),y=vf(v,g,t,e,i);let M=n.prevZ,x=n.nextZ;for(;M&&M.z>=d&&x&&x.z<=y;){if(M.x>=u&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==r&&rr(a,h,c,f,l,p,M.x,M.y)&&hn(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==r&&rr(a,h,c,f,l,p,x.x,x.y)&&hn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=d;){if(M.x>=u&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==r&&rr(a,h,c,f,l,p,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==r&&rr(a,h,c,f,l,p,x.x,x.y)&&hn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Dx(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!cl(s,o)&&y0(s,i,i.next,o)&&xa(s,o)&&xa(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),_a(i),_a(i.next),i=n=o),i=i.next}while(i!==n);return Ro(i)}function Ux(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Gx(r,a)){let c=M0(r,a);r=Ro(r,r.next),c=Ro(c,c.next),ga(r,t,e,i,s,o,0),ga(c,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Nx(n,t,e,i){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*i,c=o<r-1?t[o+1]*i:n.length,l=v0(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Vx(l));for(s.sort(zx),o=0;o<s.length;o++)e=kx(s[o],e);return e}function zx(n,t){return n.x-t.x}function kx(n,t){const e=Fx(n,t);if(!e)return t;const i=M0(e,n);return Ro(i,i.next),Ro(e,e.next)}function Fx(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=o&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,f;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&rr(r<l?o:i,r,c,l,r<l?i:o,r,e.x,e.y)&&(f=Math.abs(r-e.y)/(o-e.x),xa(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Ox(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Ox(n,t){return hn(n.prev,n,t.prev)<0&&hn(t.next,n,n.next)<0}function Bx(n,t,e,i){let s=n;do s.z===0&&(s.z=vf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Hx(s)}function Hx(n){let t,e,i,s,o,r,a,c,l=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,l*=2}while(r>1);return n}function vf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Vx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function rr(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function Gx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Wx(n,t)&&(xa(n,t)&&xa(t,n)&&Xx(n,t)&&(hn(n.prev,n,t.prev)||hn(n,t.prev,t))||cl(n,t)&&hn(n.prev,n,n.next)>0&&hn(t.prev,t,t.next)>0)}function hn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function cl(n,t){return n.x===t.x&&n.y===t.y}function y0(n,t,e,i){const s=gc(hn(n,t,e)),o=gc(hn(n,t,i)),r=gc(hn(e,i,n)),a=gc(hn(e,i,t));return!!(s!==o&&r!==a||s===0&&mc(n,e,t)||o===0&&mc(n,i,t)||r===0&&mc(e,n,i)||a===0&&mc(e,t,i))}function mc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function gc(n){return n>0?1:n<0?-1:0}function Wx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&y0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xa(n,t){return hn(n.prev,n,n.next)<0?hn(n,t,n.next)>=0&&hn(n,n.prev,t)>=0:hn(n,t,n.prev)<0||hn(n,n.next,t)<0}function Xx(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function M0(n,t){const e=new yf(n.i,n.x,n.y),i=new yf(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Ad(n,t,e,i){const s=new yf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yf(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $x(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class Ws{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Ws.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];Rd(t),Cd(i,t);let r=t.length;e.forEach(Rd);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Cd(i,e[c]);const a=Px.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Rd(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Cd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Aa extends tn{constructor(t=new Ta([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:qx;let M,x=!1,T,w,C,L;d&&(M=d.getSpacedPoints(h),x=!0,p=!1,T=d.computeFrenetFrames(h,!1),w=new B,C=new B,L=new B),p||(g=0,u=0,m=0,v=0);const _=a.extractPoints(l);let E=_.shape;const N=_.holes;if(!Ws.isClockWise(E)){E=E.reverse();for(let pt=0,ut=N.length;pt<ut;pt++){const P=N[pt];Ws.isClockWise(P)&&(N[pt]=P.reverse())}}const D=Ws.triangulateShape(E,N),O=E;for(let pt=0,ut=N.length;pt<ut;pt++){const P=N[pt];E=E.concat(P)}function G(pt,ut,P){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(ut,P)}const k=E.length,X=D.length;function V(pt,ut,P){let Kt,Y,rt;const at=pt.x-ut.x,Dt=pt.y-ut.y,At=P.x-pt.x,U=P.y-pt.y,A=at*at+Dt*Dt,q=at*U-Dt*At;if(Math.abs(q)>Number.EPSILON){const it=Math.sqrt(A),lt=Math.sqrt(At*At+U*U),F=ut.x-Dt/it,wt=ut.y+at/it,St=P.x-U/lt,Wt=P.y+At/lt,fe=((St-F)*U-(Wt-wt)*At)/(at*U-Dt*At);Kt=F+at*fe-pt.x,Y=wt+Dt*fe-pt.y;const vt=Kt*Kt+Y*Y;if(vt<=2)return new Et(Kt,Y);rt=Math.sqrt(vt/2)}else{let it=!1;at>Number.EPSILON?At>Number.EPSILON&&(it=!0):at<-Number.EPSILON?At<-Number.EPSILON&&(it=!0):Math.sign(Dt)===Math.sign(U)&&(it=!0),it?(Kt=-Dt,Y=at,rt=Math.sqrt(A)):(Kt=at,Y=Dt,rt=Math.sqrt(A/2))}return new Et(Kt/rt,Y/rt)}const nt=[];for(let pt=0,ut=O.length,P=ut-1,Kt=pt+1;pt<ut;pt++,P++,Kt++)P===ut&&(P=0),Kt===ut&&(Kt=0),nt[pt]=V(O[pt],O[P],O[Kt]);const K=[];let ct,_t=nt.concat();for(let pt=0,ut=N.length;pt<ut;pt++){const P=N[pt];ct=[];for(let Kt=0,Y=P.length,rt=Y-1,at=Kt+1;Kt<Y;Kt++,rt++,at++)rt===Y&&(rt=0),at===Y&&(at=0),ct[Kt]=V(P[Kt],P[rt],P[at]);K.push(ct),_t=_t.concat(ct)}for(let pt=0;pt<g;pt++){const ut=pt/g,P=u*Math.cos(ut*Math.PI/2),Kt=m*Math.sin(ut*Math.PI/2)+v;for(let Y=0,rt=O.length;Y<rt;Y++){const at=G(O[Y],nt[Y],Kt);tt(at.x,at.y,-P)}for(let Y=0,rt=N.length;Y<rt;Y++){const at=N[Y];ct=K[Y];for(let Dt=0,At=at.length;Dt<At;Dt++){const U=G(at[Dt],ct[Dt],Kt);tt(U.x,U.y,-P)}}}const Lt=m+v;for(let pt=0;pt<k;pt++){const ut=p?G(E[pt],_t[pt],Lt):E[pt];x?(C.copy(T.normals[0]).multiplyScalar(ut.x),w.copy(T.binormals[0]).multiplyScalar(ut.y),L.copy(M[0]).add(C).add(w),tt(L.x,L.y,L.z)):tt(ut.x,ut.y,0)}for(let pt=1;pt<=h;pt++)for(let ut=0;ut<k;ut++){const P=p?G(E[ut],_t[ut],Lt):E[ut];x?(C.copy(T.normals[pt]).multiplyScalar(P.x),w.copy(T.binormals[pt]).multiplyScalar(P.y),L.copy(M[pt]).add(C).add(w),tt(L.x,L.y,L.z)):tt(P.x,P.y,f/h*pt)}for(let pt=g-1;pt>=0;pt--){const ut=pt/g,P=u*Math.cos(ut*Math.PI/2),Kt=m*Math.sin(ut*Math.PI/2)+v;for(let Y=0,rt=O.length;Y<rt;Y++){const at=G(O[Y],nt[Y],Kt);tt(at.x,at.y,f+P)}for(let Y=0,rt=N.length;Y<rt;Y++){const at=N[Y];ct=K[Y];for(let Dt=0,At=at.length;Dt<At;Dt++){const U=G(at[Dt],ct[Dt],Kt);x?tt(U.x,U.y+M[h-1].y,M[h-1].x+P):tt(U.x,U.y,f+P)}}}et(),yt();function et(){const pt=s.length/3;if(p){let ut=0,P=k*ut;for(let Kt=0;Kt<X;Kt++){const Y=D[Kt];dt(Y[2]+P,Y[1]+P,Y[0]+P)}ut=h+g*2,P=k*ut;for(let Kt=0;Kt<X;Kt++){const Y=D[Kt];dt(Y[0]+P,Y[1]+P,Y[2]+P)}}else{for(let ut=0;ut<X;ut++){const P=D[ut];dt(P[2],P[1],P[0])}for(let ut=0;ut<X;ut++){const P=D[ut];dt(P[0]+k*h,P[1]+k*h,P[2]+k*h)}}i.addGroup(pt,s.length/3-pt,0)}function yt(){const pt=s.length/3;let ut=0;It(O,ut),ut+=O.length;for(let P=0,Kt=N.length;P<Kt;P++){const Y=N[P];It(Y,ut),ut+=Y.length}i.addGroup(pt,s.length/3-pt,1)}function It(pt,ut){let P=pt.length;for(;--P>=0;){const Kt=P;let Y=P-1;Y<0&&(Y=pt.length-1);for(let rt=0,at=h+g*2;rt<at;rt++){const Dt=k*rt,At=k*(rt+1),U=ut+Kt+Dt,A=ut+Y+Dt,q=ut+Y+At,it=ut+Kt+At;Tt(U,A,q,it)}}}function tt(pt,ut,P){c.push(pt),c.push(ut),c.push(P)}function dt(pt,ut,P){bt(pt),bt(ut),bt(P);const Kt=s.length/3,Y=y.generateTopUV(i,s,Kt-3,Kt-2,Kt-1);se(Y[0]),se(Y[1]),se(Y[2])}function Tt(pt,ut,P,Kt){bt(pt),bt(ut),bt(Kt),bt(ut),bt(P),bt(Kt);const Y=s.length/3,rt=y.generateSideWallUV(i,s,Y-6,Y-3,Y-2,Y-1);se(rt[0]),se(rt[1]),se(rt[3]),se(rt[1]),se(rt[2]),se(rt[3])}function bt(pt){s.push(c[pt*3+0]),s.push(c[pt*3+1]),s.push(c[pt*3+2])}function se(pt){o.push(pt.x),o.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Yx(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xf[s.type]().fromJSON(s)),new Aa(i,t.options)}}const qx={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new Et(o,r),new Et(a,c),new Et(l,h)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],u=t[s*3+1],m=t[s*3+2],v=t[o*3],g=t[o*3+1],d=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new Et(r,1-c),new Et(l,1-f),new Et(p,1-m),new Et(v,1-d)]:[new Et(a,1-c),new Et(h,1-f),new Et(u,1-m),new Et(g,1-d)]}};function Yx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Io extends al{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Io(t.radius,t.detail)}}class fn extends tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,u=[],m=[],v=[],g=[];for(let d=0;d<h;d++){const y=d*p-r;for(let M=0;M<l;M++){const x=M*f-o;m.push(x,-y,0),v.push(0,0,1),g.push(M/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){const M=y+l*d,x=y+l*(d+1),T=y+1+l*(d+1),w=y+1+l*d;u.push(M,x,w),u.push(x,T,w)}this.setIndex(u),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class js extends tn{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const p=(e-t)/s,u=new B,m=new Et;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){const d=o+g/i*r;u.x=f*Math.cos(d),u.y=f*Math.sin(d),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=p}for(let v=0;v<s;v++){const g=v*(i+1);for(let d=0;d<i;d++){const y=d+g,M=y,x=y+i+1,T=y+i+2,w=y+1;a.push(M,x,w),a.push(x,T,w)}}this.setIndex(a),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ll extends tn{constructor(t=new Ta([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(r,2));function l(h){const f=s.length/3,p=h.extractPoints(e);let u=p.shape;const m=p.holes;Ws.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,d=m.length;g<d;g++){const y=m[g];Ws.isClockWise(y)===!0&&(m[g]=y.reverse())}const v=Ws.triangulateShape(u,m);for(let g=0,d=m.length;g<d;g++){const y=m[g];u=u.concat(y)}for(let g=0,d=u.length;g<d;g++){const y=u[g];s.push(y.x,y.y,0),o.push(0,0,1),r.push(y.x,y.y)}for(let g=0,d=v.length;g<d;g++){const y=v[g],M=y[0]+f,x=y[1]+f,T=y[2]+f;i.push(M,x,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return jx(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new ll(i,t.curveSegments)}}function jx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Zt extends tn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const h=[],f=new B,p=new B,u=[],m=[],v=[],g=[];for(let d=0;d<=i;d++){const y=[],M=d/i;let x=0;d===0&&r===0?x=.5/e:d===i&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const w=T/e;f.x=-t*Math.cos(s+w*o)*Math.sin(r+M*a),f.y=t*Math.cos(r+M*a),f.z=t*Math.sin(s+w*o)*Math.sin(r+M*a),m.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),g.push(w+x,1-M),y.push(l++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){const M=h[d][y+1],x=h[d][y],T=h[d+1][y],w=h[d+1][y+1];(d!==0||r>0)&&u.push(M,x,w),(d!==i-1||c<Math.PI)&&u.push(x,T,w)}this.setIndex(u),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qn extends tn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new B,f=new B,p=new B;for(let u=0;u<=i;u++)for(let m=0;m<=s;m++){const v=m/s*o,g=u/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(m/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=s;m++){const v=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,d=(s+1)*(u-1)+m,y=(s+1)*u+m;r.push(v,g,y),r.push(g,d,y)}this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class au extends tn{constructor(t=1,e=.4,i=64,s=8,o=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:s,p:o,q:r},i=Math.floor(i),s=Math.floor(s);const a=[],c=[],l=[],h=[],f=new B,p=new B,u=new B,m=new B,v=new B,g=new B,d=new B;for(let M=0;M<=i;++M){const x=M/i*o*Math.PI*2;y(x,o,r,t,u),y(x+.01,o,r,t,m),g.subVectors(m,u),d.addVectors(m,u),v.crossVectors(g,d),d.crossVectors(v,g),v.normalize(),d.normalize();for(let T=0;T<=s;++T){const w=T/s*Math.PI*2,C=-e*Math.cos(w),L=e*Math.sin(w);f.x=u.x+(C*d.x+L*v.x),f.y=u.y+(C*d.y+L*v.y),f.z=u.z+(C*d.z+L*v.z),c.push(f.x,f.y,f.z),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),h.push(M/i),h.push(T/s)}}for(let M=1;M<=i;M++)for(let x=1;x<=s;x++){const T=(s+1)*(M-1)+(x-1),w=(s+1)*M+(x-1),C=(s+1)*M+x,L=(s+1)*(M-1)+x;a.push(T,w,L),a.push(w,C,L)}this.setIndex(a),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(h,2));function y(M,x,T,w,C){const L=Math.cos(M),_=Math.sin(M),E=T/x*M,N=Math.cos(E);C.x=w*(2+N)*.5*L,C.y=w*(2+N)*_*.5,C.z=w*Math.sin(E)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new au(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Zx extends tn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new B,o=new B;if(t.index!==null){const r=t.attributes.position,a=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){const f=c[l],p=f.start,u=f.count;for(let m=p,v=p+u;m<v;m+=3)for(let g=0;g<3;g++){const d=a.getX(m+g),y=a.getX(m+(g+1)%3);s.fromBufferAttribute(r,d),o.fromBufferAttribute(r,y),Pd(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,c=r.count/3;a<c;a++)for(let l=0;l<3;l++){const h=3*a+l,f=3*a+(l+1)%3;s.fromBufferAttribute(r,h),o.fromBufferAttribute(r,f),Pd(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new Me(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Pd(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}class Rr extends ys{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Jt(16777215),this.specular=new Jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jf,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xe extends ys{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jf,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kx extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jx extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class S0 extends vn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qx extends S0{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ch=new _e,Id=new B,Ld=new B;class t_{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nu,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ld),e.updateMatrixWorld(),ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class b0 extends h0{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class e_ extends t_{constructor(){super(new b0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class n_ extends S0{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new e_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class i_ extends yi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class s_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Dd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Dd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Dd(){return performance.now()}const Ud=new _e;class Nd{constructor(t,e,i=0,s=1/0){this.ray=new ol(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new tu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ud.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ud),this}intersectObject(t,e=!0,i=[]){return Mf(t,this,i,e),i.sort(zd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Mf(t[s],this,i,e);return i.sort(zd),i}}function zd(n,t){return n.distance-t.distance}function Mf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Mf(o[r],t,e,!0)}}function kd(n,t,e,i){const s=o_(i);switch(e){case Kp:return n*t;case Qp:return n*t;case t0:return n*t*2;case Yf:return n*t/s.components*s.byteLength;case jf:return n*t/s.components*s.byteLength;case e0:return n*t*2/s.components*s.byteLength;case Zf:return n*t*2/s.components*s.byteLength;case Jp:return n*t*3/s.components*s.byteLength;case zi:return n*t*4/s.components*s.byteLength;case Kf:return n*t*4/s.components*s.byteLength;case Cc:case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ic:case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vh:case Wh:return Math.max(n,16)*Math.max(t,8)/4;case Hh:case Gh:return Math.max(n,8)*Math.max(t,8)/2;case Xh:case $h:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ef:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case sf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case of:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case af:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Dc:case lf:case hf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case n0:case ff:return Math.ceil(n/4)*Math.ceil(t/4)*8;case uf:case df:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o_(n){switch(n){case gs:case Yp:return{byteLength:1,components:1};case ma:case jp:case Ea:return{byteLength:2,components:1};case $f:case qf:return{byteLength:2,components:4};case To:case Xf:case Ki:return{byteLength:4,components:1};case Zp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wf);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function w0(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function r_(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let p=0;for(let u=1;u<f.length;u++){const m=f[p],v=f[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++p,f[p]=v)}f.length=p+1;for(let u=0,m=f.length;u<m;u++){const v=f[u];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var a_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c_=`#ifdef USE_ALPHAHASH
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
#endif`,l_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d_=`#ifdef USE_AOMAP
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
#endif`,p_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m_=`#ifdef USE_BATCHING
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
#endif`,g_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,__=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y_=`#ifdef USE_IRIDESCENCE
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
#endif`,M_=`#ifdef USE_BUMPMAP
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P_=`#define PI 3.141592653589793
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
} // validated`,I_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L_=`vec3 transformedNormal = objectNormal;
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
#endif`,D_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k_="gl_FragColor = linearToOutputTexel( gl_FragColor );",F_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,V_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y_=`#ifdef USE_GRADIENTMAP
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
}`,j_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J_=`uniform bool receiveShadow;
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
#endif`,Q_=`#ifdef USE_ENVMAP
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
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s1=`PhysicalMaterial material;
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
#endif`,o1=`struct PhysicalMaterial {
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
}`,r1=`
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,Y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,av=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,dv=`#if DEPTH_PACKING == 3200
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
}`,pv=`#define DISTANCE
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
}`,mv=`#define DISTANCE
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`uniform float scale;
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
}`,vv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#define LAMBERT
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
}`,bv=`#define LAMBERT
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
}`,wv=`#define MATCAP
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
}`,Ev=`#define MATCAP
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define PHONG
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define STANDARD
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
}`,Iv=`#define STANDARD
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
}`,Lv=`#define TOON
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
}`,Dv=`#define TOON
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
}`,Uv=`uniform float size;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,kv=`uniform vec3 color;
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
}`,Fv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:a_,alphahash_pars_fragment:c_,alphamap_fragment:l_,alphamap_pars_fragment:h_,alphatest_fragment:f_,alphatest_pars_fragment:u_,aomap_fragment:d_,aomap_pars_fragment:p_,batching_pars_vertex:m_,batching_vertex:g_,begin_vertex:x_,beginnormal_vertex:__,bsdfs:v_,iridescence_fragment:y_,bumpmap_pars_fragment:M_,clipping_planes_fragment:S_,clipping_planes_pars_fragment:b_,clipping_planes_pars_vertex:w_,clipping_planes_vertex:E_,color_fragment:T_,color_pars_fragment:A_,color_pars_vertex:R_,color_vertex:C_,common:P_,cube_uv_reflection_fragment:I_,defaultnormal_vertex:L_,displacementmap_pars_vertex:D_,displacementmap_vertex:U_,emissivemap_fragment:N_,emissivemap_pars_fragment:z_,colorspace_fragment:k_,colorspace_pars_fragment:F_,envmap_fragment:O_,envmap_common_pars_fragment:B_,envmap_pars_fragment:H_,envmap_pars_vertex:V_,envmap_physical_pars_fragment:Q_,envmap_vertex:G_,fog_vertex:W_,fog_pars_vertex:X_,fog_fragment:$_,fog_pars_fragment:q_,gradientmap_pars_fragment:Y_,lightmap_pars_fragment:j_,lights_lambert_fragment:Z_,lights_lambert_pars_fragment:K_,lights_pars_begin:J_,lights_toon_fragment:t1,lights_toon_pars_fragment:e1,lights_phong_fragment:n1,lights_phong_pars_fragment:i1,lights_physical_fragment:s1,lights_physical_pars_fragment:o1,lights_fragment_begin:r1,lights_fragment_maps:a1,lights_fragment_end:c1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:h1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:u1,map_fragment:d1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:_1,morphinstance_vertex:v1,morphcolor_vertex:y1,morphnormal_vertex:M1,morphtarget_pars_vertex:S1,morphtarget_vertex:b1,normal_fragment_begin:w1,normal_fragment_maps:E1,normal_pars_fragment:T1,normal_pars_vertex:A1,normal_vertex:R1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:D1,opaque_fragment:U1,packing:N1,premultiplied_alpha_fragment:z1,project_vertex:k1,dithering_fragment:F1,dithering_pars_fragment:O1,roughnessmap_fragment:B1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:G1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:$1,skinning_pars_vertex:q1,skinning_vertex:Y1,skinnormal_vertex:j1,specularmap_fragment:Z1,specularmap_pars_fragment:K1,tonemapping_fragment:J1,tonemapping_pars_fragment:Q1,transmission_fragment:tv,transmission_pars_fragment:ev,uv_pars_fragment:nv,uv_pars_vertex:iv,uv_vertex:sv,worldpos_vertex:ov,background_vert:rv,background_frag:av,backgroundCube_vert:cv,backgroundCube_frag:lv,cube_vert:hv,cube_frag:fv,depth_vert:uv,depth_frag:dv,distanceRGBA_vert:pv,distanceRGBA_frag:mv,equirect_vert:gv,equirect_frag:xv,linedashed_vert:_v,linedashed_frag:vv,meshbasic_vert:yv,meshbasic_frag:Mv,meshlambert_vert:Sv,meshlambert_frag:bv,meshmatcap_vert:wv,meshmatcap_frag:Ev,meshnormal_vert:Tv,meshnormal_frag:Av,meshphong_vert:Rv,meshphong_frag:Cv,meshphysical_vert:Pv,meshphysical_frag:Iv,meshtoon_vert:Lv,meshtoon_frag:Dv,points_vert:Uv,points_frag:Nv,shadow_vert:zv,shadow_frag:kv,sprite_vert:Fv,sprite_frag:Ov},Vt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Xi={basic:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Kn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Kn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Kn([Vt.points,Vt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Kn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Kn([Vt.common,Vt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Kn([Vt.sprite,Vt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Kn([Vt.common,Vt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Kn([Vt.lights,Vt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Xi.physical={uniforms:Kn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const xc={r:0,b:0,g:0},co=new Ei,Bv=new _e;function Hv(n,t,e,i,s,o,r){const a=new Jt(0);let c=o===!0?0:1,l,h,f=null,p=0,u=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const T=m(M);T===null?d(a,c):T&&T.isColor&&(d(T,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,x){const T=m(x);T&&(T.isCubeTexture||T.mapping===sl)?(h===void 0&&(h=new ae(new Mt(1,1,1),new qs({name:"BackgroundCubeMaterial",uniforms:Ar(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),co.copy(x.backgroundRotation),co.x*=-1,co.y*=-1,co.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(co.y*=-1,co.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(co)),h.material.toneMapped=Fe.getTransfer(T.colorSpace)!==Ye,(f!==T||p!==T.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=T,p=T.version,u=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ae(new fn(2,2),new qs({name:"BackgroundMaterial",uniforms:Ar(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(T.colorSpace)!==Ye,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||p!==T.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=T,p=T.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,x){M.getRGB(xc,l0(n)),i.buffers.color.setClear(xc.r,xc.g,xc.b,x,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:v,addToRenderList:g,dispose:y}}function Vv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let o=s,r=!1;function a(E,N,z,D,O){let G=!1;const k=f(D,z,N);o!==k&&(o=k,l(o.object)),G=u(E,D,z,O),G&&m(E,D,z,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,x(E,N,z,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function f(E,N,z){const D=z.wireframe===!0;let O=i[E.id];O===void 0&&(O={},i[E.id]=O);let G=O[N.id];G===void 0&&(G={},O[N.id]=G);let k=G[D];return k===void 0&&(k=p(c()),G[D]=k),k}function p(E){const N=[],z=[],D=[];for(let O=0;O<e;O++)N[O]=0,z[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:D,object:E,attributes:{},index:null}}function u(E,N,z,D){const O=o.attributes,G=N.attributes;let k=0;const X=z.getAttributes();for(const V in X)if(X[V].location>=0){const K=O[V];let ct=G[V];if(ct===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(ct=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(ct=E.instanceColor)),K===void 0||K.attribute!==ct||ct&&K.data!==ct.data)return!0;k++}return o.attributesNum!==k||o.index!==D}function m(E,N,z,D){const O={},G=N.attributes;let k=0;const X=z.getAttributes();for(const V in X)if(X[V].location>=0){let K=G[V];K===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(K=E.instanceColor));const ct={};ct.attribute=K,K&&K.data&&(ct.data=K.data),O[V]=ct,k++}o.attributes=O,o.attributesNum=k,o.index=D}function v(){const E=o.newAttributes;for(let N=0,z=E.length;N<z;N++)E[N]=0}function g(E){d(E,0)}function d(E,N){const z=o.newAttributes,D=o.enabledAttributes,O=o.attributeDivisors;z[E]=1,D[E]===0&&(n.enableVertexAttribArray(E),D[E]=1),O[E]!==N&&(n.vertexAttribDivisor(E,N),O[E]=N)}function y(){const E=o.newAttributes,N=o.enabledAttributes;for(let z=0,D=N.length;z<D;z++)N[z]!==E[z]&&(n.disableVertexAttribArray(z),N[z]=0)}function M(E,N,z,D,O,G,k){k===!0?n.vertexAttribIPointer(E,N,z,O,G):n.vertexAttribPointer(E,N,z,D,O,G)}function x(E,N,z,D){v();const O=D.attributes,G=z.getAttributes(),k=N.defaultAttributeValues;for(const X in G){const V=G[X];if(V.location>=0){let nt=O[X];if(nt===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(nt=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(nt=E.instanceColor)),nt!==void 0){const K=nt.normalized,ct=nt.itemSize,_t=t.get(nt);if(_t===void 0)continue;const Lt=_t.buffer,et=_t.type,yt=_t.bytesPerElement,It=et===n.INT||et===n.UNSIGNED_INT||nt.gpuType===Xf;if(nt.isInterleavedBufferAttribute){const tt=nt.data,dt=tt.stride,Tt=nt.offset;if(tt.isInstancedInterleavedBuffer){for(let bt=0;bt<V.locationSize;bt++)d(V.location+bt,tt.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let bt=0;bt<V.locationSize;bt++)g(V.location+bt);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let bt=0;bt<V.locationSize;bt++)M(V.location+bt,ct/V.locationSize,et,K,dt*yt,(Tt+ct/V.locationSize*bt)*yt,It)}else{if(nt.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)d(V.location+tt,nt.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let tt=0;tt<V.locationSize;tt++)g(V.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let tt=0;tt<V.locationSize;tt++)M(V.location+tt,ct/V.locationSize,et,K,ct*yt,ct/V.locationSize*tt*yt,It)}}else if(k!==void 0){const K=k[X];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(V.location,K);break;case 3:n.vertexAttrib3fv(V.location,K);break;case 4:n.vertexAttrib4fv(V.location,K);break;default:n.vertexAttrib1fv(V.location,K)}}}}y()}function T(){L();for(const E in i){const N=i[E];for(const z in N){const D=N[z];for(const O in D)h(D[O].object),delete D[O];delete N[z]}delete i[E]}}function w(E){if(i[E.id]===void 0)return;const N=i[E.id];for(const z in N){const D=N[z];for(const O in D)h(D[O].object),delete D[O];delete N[z]}delete i[E.id]}function C(E){for(const N in i){const z=i[N];if(z[E.id]===void 0)continue;const D=z[E.id];for(const O in D)h(D[O].object),delete D[O];delete z[E.id]}}function L(){_(),r=!0,o!==s&&(o=s,l(o.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Gv(n,t,e){let i;function s(l){i=l}function o(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,i,1)}function c(l,h,f,p){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)r(l[m],h[m],p[m]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*p[v];e.update(m,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Wv(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==zi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===Ea&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==gs&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ki&&!L)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function Xv(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new uo,a=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,d=n.get(f);if(!s||m===null||m.length===0||o&&!g)o?h(null):l();else{const y=o?0:i,M=y*4;let x=d.clippingState||null;c.value=x,x=h(m,p,M,u);for(let T=0;T!==M;++T)x[T]=e[T];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const d=u+v*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<d)&&(g=new Float32Array(d));for(let M=0,x=u;M!==v;++M,x+=4)r.copy(f[M]).applyMatrix4(y,a),r.normal.toArray(g,x),g[x+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function $v(n){let t=new WeakMap;function e(r,a){return a===Fh?r.mapping=Sr:a===Oh&&(r.mapping=br),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===Fh||a===Oh)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new cx(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const ar=4,Fd=[.125,.215,.35,.446,.526,.582],xo=20,lh=new b0,Od=new Jt;let hh=null,fh=0,uh=0,dh=!1;const po=(1+Math.sqrt(5))/2,Qo=1/po,Bd=[new B(-po,Qo,0),new B(po,Qo,0),new B(-Qo,0,po),new B(Qo,0,po),new B(0,po,-Qo),new B(0,po,Qo),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],qv=new B;class Hd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=qv}=o;hh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hh,fh,uh),this._renderer.xr.enabled=dh,t.scissorTest=!1,_c(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:Ea,format:zi,colorSpace:Tr,depthBuffer:!1},s=Vd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yv(o)),this._blurMaterial=jv(o,t,e)}return s}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,lh)}_sceneToCubeUV(t,e,i,s,o){const c=new yi(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(Od),f.toneMapping=Gs,f.autoClear=!1;const m=new nn({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),v=new ae(new Mt,m);let g=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,g=!0):(m.color.copy(Od),g=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[y],o.y,o.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[y],o.z)):(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[y]));const x=this._cubeSize;_c(s,M*x,y>2?x:0,x,x),f.setRenderTarget(s),g&&f.render(v,c),f.render(t,c)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=u,f.autoClear=p,t.background=d}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Sr||t.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new ae(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;_c(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,lh)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Bd[(s-o-1)%Bd.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ae(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*xo-1),v=o/m,g=isFinite(o)?1+Math.floor(h*v):xo;g>xo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xo}`);const d=[];let y=0;for(let C=0;C<xo;++C){const L=C/v,_=Math.exp(-L*L/2);d.push(_),C===0?y+=_:C<g&&(y+=2*_)}for(let C=0;C<d.length;C++)d[C]=d[C]/y;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=m,p.mipInt.value=M-i;const x=this._sizeLods[s],T=3*x*(s>M-ar?s-M+ar:0),w=4*(this._cubeSize-x);_c(e,T,w,3*x,2*x),c.setRenderTarget(e),c.render(f,lh)}}function Yv(n){const t=[],e=[],i=[];let s=n;const o=n-ar+1+Fd.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>n-ar?c=Fd[r-n+ar-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,v=3,g=2,d=1,y=new Float32Array(v*m*u),M=new Float32Array(g*m*u),x=new Float32Array(d*m*u);for(let w=0;w<u;w++){const C=w%3*2/3-1,L=w>2?0:-1,_=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];y.set(_,v*m*w),M.set(p,g*m*w);const E=[w,w,w,w,w,w];x.set(E,d*m*w)}const T=new tn;T.setAttribute("position",new mn(y,v)),T.setAttribute("uv",new mn(M,g)),T.setAttribute("faceIndex",new mn(x,d)),t.push(T),s>ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vd(n,t,e){const i=new Ao(n,t,e);return i.texture.mapping=sl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _c(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function jv(n,t,e){const i=new Float32Array(xo),s=new B(0,1,0);return new qs({name:"SphericalGaussianBlur",defines:{n:xo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cu(),fragmentShader:`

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
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function Gd(){return new qs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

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
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function Wd(){return new qs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function cu(){return`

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
	`}function Zv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Fh||c===Oh,h=c===Sr||c===br;if(l||h){let f=t.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Hd(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Hd(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Kv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&fo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jv(n,t,e,i){const s={},o=new WeakMap;function r(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",r),delete s[p.id];const u=o.get(p);u&&(t.remove(u),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(f){const p=f.attributes;for(const u in p)t.update(p[u],n.ARRAY_BUFFER)}function l(f){const p=[],u=f.index,m=f.attributes.position;let v=0;if(u!==null){const y=u.array;v=u.version;for(let M=0,x=y.length;M<x;M+=3){const T=y[M+0],w=y[M+1],C=y[M+2];p.push(T,w,w,C,C,T)}}else if(m!==void 0){const y=m.array;v=m.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const T=M+0,w=M+1,C=M+2;p.push(T,w,w,C,C,T)}}else return;const g=new(s0(p)?c0:a0)(p,1);g.version=v;const d=o.get(f);d&&t.remove(d),o.set(f,g)}function h(f){const p=o.get(f);if(p){const u=f.index;u!==null&&p.version<u.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Qv(n,t,e){let i;function s(p){i=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,u){n.drawElements(i,u,o,p*r),e.update(u,i,1)}function l(p,u,m){m!==0&&(n.drawElementsInstanced(i,u,o,p*r,m),e.update(u,i,m))}function h(p,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,p,0,m);let g=0;for(let d=0;d<m;d++)g+=u[d];e.update(g,i,1)}function f(p,u,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)l(p[d]/r,u[d],v[d]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,o,p,0,v,0,m);let d=0;for(let y=0;y<m;y++)d+=u[y]*v[y];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ty(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ey(n,t,e){const i=new WeakMap,s=new pn;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let p=i.get(a);if(p===void 0||p.count!==f){let _=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();const u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;u===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const w=new Float32Array(x*T*4*f),C=new o0(w,x,T,f);C.type=Ki,C.needsUpdate=!0;const L=M*4;for(let E=0;E<f;E++){const N=g[E],z=d[E],D=y[E],O=x*T*4*E;for(let G=0;G<N.count;G++){const k=G*L;u===!0&&(s.fromBufferAttribute(N,G),w[O+k+0]=s.x,w[O+k+1]=s.y,w[O+k+2]=s.z,w[O+k+3]=0),m===!0&&(s.fromBufferAttribute(z,G),w[O+k+4]=s.x,w[O+k+5]=s.y,w[O+k+6]=s.z,w[O+k+7]=0),v===!0&&(s.fromBufferAttribute(D,G),w[O+k+8]=s.x,w[O+k+9]=s.y,w[O+k+10]=s.z,w[O+k+11]=D.itemSize===4?s.w:1)}}p={count:f,texture:C,size:new Et(x,T)},i.set(a,p),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];const m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function ny(n,t,e,i){let s=new WeakMap;function o(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const E0=new Xn,Xd=new p0(1,1),T0=new o0,A0=new Xg,R0=new f0,$d=[],qd=[],Yd=new Float32Array(16),jd=new Float32Array(9),Zd=new Float32Array(4);function Ir(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=$d[s];if(o===void 0&&(o=new Float32Array(s),$d[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function En(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function hl(n,t){let e=qd[t];e===void 0&&(e=new Int32Array(t),qd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function iy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function sy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2fv(this.addr,t),Tn(e,t)}}function oy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;n.uniform3fv(this.addr,t),Tn(e,t)}}function ry(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4fv(this.addr,t),Tn(e,t)}}function ay(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;Zd.set(i),n.uniformMatrix2fv(this.addr,!1,Zd),Tn(e,i)}}function cy(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;jd.set(i),n.uniformMatrix3fv(this.addr,!1,jd),Tn(e,i)}}function ly(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;Yd.set(i),n.uniformMatrix4fv(this.addr,!1,Yd),Tn(e,i)}}function hy(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2iv(this.addr,t),Tn(e,t)}}function uy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3iv(this.addr,t),Tn(e,t)}}function dy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4iv(this.addr,t),Tn(e,t)}}function py(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function my(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2uiv(this.addr,t),Tn(e,t)}}function gy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3uiv(this.addr,t),Tn(e,t)}}function xy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4uiv(this.addr,t),Tn(e,t)}}function _y(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Xd.compareFunction=i0,o=Xd):o=E0,e.setTexture2D(t||o,s)}function vy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||A0,s)}function yy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||R0,s)}function My(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||T0,s)}function Sy(n){switch(n){case 5126:return iy;case 35664:return sy;case 35665:return oy;case 35666:return ry;case 35674:return ay;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return hy;case 35667:case 35671:return fy;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return My}}function by(n,t){n.uniform1fv(this.addr,t)}function wy(n,t){const e=Ir(t,this.size,2);n.uniform2fv(this.addr,e)}function Ey(n,t){const e=Ir(t,this.size,3);n.uniform3fv(this.addr,e)}function Ty(n,t){const e=Ir(t,this.size,4);n.uniform4fv(this.addr,e)}function Ay(n,t){const e=Ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ry(n,t){const e=Ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Cy(n,t){const e=Ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Py(n,t){n.uniform1iv(this.addr,t)}function Iy(n,t){n.uniform2iv(this.addr,t)}function Ly(n,t){n.uniform3iv(this.addr,t)}function Dy(n,t){n.uniform4iv(this.addr,t)}function Uy(n,t){n.uniform1uiv(this.addr,t)}function Ny(n,t){n.uniform2uiv(this.addr,t)}function zy(n,t){n.uniform3uiv(this.addr,t)}function ky(n,t){n.uniform4uiv(this.addr,t)}function Fy(n,t,e){const i=this.cache,s=t.length,o=hl(e,s);En(i,o)||(n.uniform1iv(this.addr,o),Tn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||E0,o[r])}function Oy(n,t,e){const i=this.cache,s=t.length,o=hl(e,s);En(i,o)||(n.uniform1iv(this.addr,o),Tn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||A0,o[r])}function By(n,t,e){const i=this.cache,s=t.length,o=hl(e,s);En(i,o)||(n.uniform1iv(this.addr,o),Tn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||R0,o[r])}function Hy(n,t,e){const i=this.cache,s=t.length,o=hl(e,s);En(i,o)||(n.uniform1iv(this.addr,o),Tn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||T0,o[r])}function Vy(n){switch(n){case 5126:return by;case 35664:return wy;case 35665:return Ey;case 35666:return Ty;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Py;case 35667:case 35671:return Iy;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Uy;case 36294:return Ny;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return Hy}}class Gy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sy(e.type)}}class Wy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vy(e.type)}}class Xy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const ph=/(\w+)(\])?(\[|\.)?/g;function Kd(n,t){n.seq.push(t),n.map[t.id]=t}function $y(n,t,e){const i=n.name,s=i.length;for(ph.lastIndex=0;;){const o=ph.exec(i),r=ph.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Kd(e,l===void 0?new Gy(a,n,t):new Wy(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Xy(a),Kd(e,f)),e=f}}}class Nc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);$y(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Jd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const qy=37297;let Yy=0;function jy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Qd=new ge;function Zy(n){Fe._getMatrix(Qd,Fe.workingColorSpace,n);const t=`mat3( ${Qd.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(n)){case Hc:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function tp(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+jy(n.getShaderSource(t),r)}else return s}function Ky(n,t){const e=Zy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jy(n,t){let e;switch(t){case xg:e="Linear";break;case _g:e="Reinhard";break;case vg:e="Cineon";break;case yg:e="ACESFilmic";break;case Sg:e="AgX";break;case bg:e="Neutral";break;case Mg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vc=new B;function Qy(){Fe.getLuminanceCoefficients(vc);const n=vc.x.toFixed(4),t=vc.y.toFixed(4),e=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function eM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function nM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Jr(n){return n!==""}function ep(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function np(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const iM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sf(n){return n.replace(iM,oM)}const sM=new Map;function oM(n,t){let e=ye[t];if(e===void 0){const i=sM.get(t);if(i!==void 0)e=ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Sf(e)}const rM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(n){return n.replace(rM,aM)}function aM(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function sp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function cM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===$p?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hs&&(t="SHADOWMAP_TYPE_VSM"),t}function lM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Sr:case br:t="ENVMAP_TYPE_CUBE";break;case sl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case br:t="ENVMAP_MODE_REFRACTION";break}return t}function fM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case il:t="ENVMAP_BLENDING_MULTIPLY";break;case mg:t="ENVMAP_BLENDING_MIX";break;case gg:t="ENVMAP_BLENDING_ADD";break}return t}function uM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function dM(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=cM(e),l=lM(e),h=hM(e),f=fM(e),p=uM(e),u=tM(e),m=eM(o),v=s.createProgram();let g,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Jr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Jr).join(`
`),d.length>0&&(d+=`
`)):(g=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),d=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gs?"#define TONE_MAPPING":"",e.toneMapping!==Gs?ye.tonemapping_pars_fragment:"",e.toneMapping!==Gs?Jy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Ky("linearToOutputTexel",e.outputColorSpace),Qy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),r=Sf(r),r=ep(r,e),r=np(r,e),a=Sf(a),a=ep(a,e),a=np(a,e),r=ip(r),a=ip(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=y+g+r,x=y+d+a,T=Jd(s,s.VERTEX_SHADER,M),w=Jd(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(N){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(T).trim(),O=s.getShaderInfoLog(w).trim();let G=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,w);else{const X=tp(s,T,"vertex"),V=tp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+X+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||O==="")&&(k=!1);k&&(N.diagnostics={runnable:G,programLog:z,vertexShader:{log:D,prefix:g},fragmentShader:{log:O,prefix:d}})}s.deleteShader(T),s.deleteShader(w),L=new Nc(s,v),_=nM(s,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,qy)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}let pM=0;class mM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new gM(t),e.set(t,i)),i}}class gM{constructor(t){this.id=pM++,this.code=t,this.usedTimes=0}}function xM(n,t,e,i,s,o,r){const a=new tu,c=new mM,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,E,N,z,D){const O=z.fog,G=D.geometry,k=_.isMeshStandardMaterial?z.environment:null,X=(_.isMeshStandardMaterial?e:t).get(_.envMap||k),V=X&&X.mapping===sl?X.image.height:null,nt=m[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const K=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ct=K!==void 0?K.length:0;let _t=0;G.morphAttributes.position!==void 0&&(_t=1),G.morphAttributes.normal!==void 0&&(_t=2),G.morphAttributes.color!==void 0&&(_t=3);let Lt,et,yt,It;if(nt){const Ee=Xi[nt];Lt=Ee.vertexShader,et=Ee.fragmentShader}else Lt=_.vertexShader,et=_.fragmentShader,c.update(_),yt=c.getVertexShaderID(_),It=c.getFragmentShaderID(_);const tt=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Tt=D.isInstancedMesh===!0,bt=D.isBatchedMesh===!0,se=!!_.map,pt=!!_.matcap,ut=!!X,P=!!_.aoMap,Kt=!!_.lightMap,Y=!!_.bumpMap,rt=!!_.normalMap,at=!!_.displacementMap,Dt=!!_.emissiveMap,At=!!_.metalnessMap,U=!!_.roughnessMap,A=_.anisotropy>0,q=_.clearcoat>0,it=_.dispersion>0,lt=_.iridescence>0,F=_.sheen>0,wt=_.transmission>0,St=A&&!!_.anisotropyMap,Wt=q&&!!_.clearcoatMap,fe=q&&!!_.clearcoatNormalMap,vt=q&&!!_.clearcoatRoughnessMap,Yt=lt&&!!_.iridescenceMap,oe=lt&&!!_.iridescenceThicknessMap,re=F&&!!_.sheenColorMap,qt=F&&!!_.sheenRoughnessMap,ve=!!_.specularMap,pe=!!_.specularColorMap,Ve=!!_.specularIntensityMap,W=wt&&!!_.transmissionMap,Ft=wt&&!!_.thicknessMap,ft=!!_.gradientMap,xt=!!_.alphaMap,Xt=_.alphaTest>0,Ot=!!_.alphaHash,ue=!!_.extensions;let Ce=Gs;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ce=n.toneMapping);const Oe={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:Lt,fragmentShader:et,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:It,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:bt,batchingColor:bt&&D._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&D.instanceColor!==null,instancingMorph:Tt&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Tr,alphaToCoverage:!!_.alphaToCoverage,map:se,matcap:pt,envMap:ut,envMapMode:ut&&X.mapping,envMapCubeUVHeight:V,aoMap:P,lightMap:Kt,bumpMap:Y,normalMap:rt,displacementMap:p&&at,emissiveMap:Dt,normalMapObjectSpace:rt&&_.normalMapType===Ag,normalMapTangentSpace:rt&&_.normalMapType===Jf,metalnessMap:At,roughnessMap:U,anisotropy:A,anisotropyMap:St,clearcoat:q,clearcoatMap:Wt,clearcoatNormalMap:fe,clearcoatRoughnessMap:vt,dispersion:it,iridescence:lt,iridescenceMap:Yt,iridescenceThicknessMap:oe,sheen:F,sheenColorMap:re,sheenRoughnessMap:qt,specularMap:ve,specularColorMap:pe,specularIntensityMap:Ve,transmission:wt,transmissionMap:W,thicknessMap:Ft,gradientMap:ft,opaque:_.transparent===!1&&_.blending===dr&&_.alphaToCoverage===!1,alphaMap:xt,alphaTest:Xt,alphaHash:Ot,combine:_.combine,mapUv:se&&v(_.map.channel),aoMapUv:P&&v(_.aoMap.channel),lightMapUv:Kt&&v(_.lightMap.channel),bumpMapUv:Y&&v(_.bumpMap.channel),normalMapUv:rt&&v(_.normalMap.channel),displacementMapUv:at&&v(_.displacementMap.channel),emissiveMapUv:Dt&&v(_.emissiveMap.channel),metalnessMapUv:At&&v(_.metalnessMap.channel),roughnessMapUv:U&&v(_.roughnessMap.channel),anisotropyMapUv:St&&v(_.anisotropyMap.channel),clearcoatMapUv:Wt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:re&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:qt&&v(_.sheenRoughnessMap.channel),specularMapUv:ve&&v(_.specularMap.channel),specularColorMapUv:pe&&v(_.specularColorMap.channel),specularIntensityMapUv:Ve&&v(_.specularIntensityMap.channel),transmissionMapUv:W&&v(_.transmissionMap.channel),thicknessMapUv:Ft&&v(_.thicknessMap.channel),alphaMapUv:xt&&v(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(rt||A),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(se||xt),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:dt,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:_t,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ce,decodeVideoTexture:se&&_.map.isVideoTexture===!0&&Fe.getTransfer(_.map.colorSpace)===Ye,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(_.emissiveMap.colorSpace)===Ye,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qe,flipSided:_.side===Jn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ue&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&_.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function d(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)E.push(N),E.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(y(E,_),M(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function y(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function M(_,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){const E=m[_.type];let N;if(E){const z=Xi[E];N=sx.clone(z.uniforms)}else N=_.uniforms;return N}function T(_,E){let N;for(let z=0,D=h.length;z<D;z++){const O=h[z];if(O.cacheKey===E){N=O,++N.usedTimes;break}}return N===void 0&&(N=new dM(n,E,_,o),h.push(N)),N}function w(_){if(--_.usedTimes===0){const E=h.indexOf(_);h[E]=h[h.length-1],h.pop(),_.destroy()}}function C(_){c.remove(_)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:L}}function _M(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function vM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function op(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rp(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(f,p,u,m,v,g){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},n[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=v,d.group=g),t++,d}function a(f,p,u,m,v,g){const d=r(f,p,u,m,v,g);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):e.push(d)}function c(f,p,u,m,v,g){const d=r(f,p,u,m,v,g);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,p){e.length>1&&e.sort(f||vM),i.length>1&&i.sort(p||op),s.length>1&&s.sort(p||op)}function h(){for(let f=t,p=n.length;f<p;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function yM(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new rp,n.set(i,[r])):s>=o.length?(r=new rp,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function MM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Jt};break;case"SpotLight":e={position:new B,direction:new B,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function SM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let bM=0;function wM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function EM(n){const t=new MM,e=SM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);const s=new B,o=new _e,r=new _e;function a(l){let h=0,f=0,p=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let u=0,m=0,v=0,g=0,d=0,y=0,M=0,x=0,T=0,w=0,C=0;l.sort(wM);for(let _=0,E=l.length;_<E;_++){const N=l[_],z=N.color,D=N.intensity,O=N.distance,G=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=z.r*D,f+=z.g*D,p+=z.b*D;else if(N.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(N.sh.coefficients[k],D);C++}else if(N.isDirectionalLight){const k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const X=N.shadow,V=e.get(N);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,i.directionalShadow[u]=V,i.directionalShadowMap[u]=G,i.directionalShadowMatrix[u]=N.shadow.matrix,y++}i.directional[u]=k,u++}else if(N.isSpotLight){const k=t.get(N);k.position.setFromMatrixPosition(N.matrixWorld),k.color.copy(z).multiplyScalar(D),k.distance=O,k.coneCos=Math.cos(N.angle),k.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),k.decay=N.decay,i.spot[v]=k;const X=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,X.updateMatrices(N),N.castShadow&&w++),i.spotLightMatrix[v]=X.matrix,N.castShadow){const V=e.get(N);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=G,x++}v++}else if(N.isRectAreaLight){const k=t.get(N);k.color.copy(z).multiplyScalar(D),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),i.rectArea[g]=k,g++}else if(N.isPointLight){const k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),k.distance=N.distance,k.decay=N.decay,N.castShadow){const X=N.shadow,V=e.get(N);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=N.shadow.matrix,M++}i.point[m]=k,m++}else if(N.isHemisphereLight){const k=t.get(N);k.skyColor.copy(N.color).multiplyScalar(D),k.groundColor.copy(N.groundColor).multiplyScalar(D),i.hemi[d]=k,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;const L=i.hash;(L.directionalLength!==u||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==d||L.numDirectionalShadows!==y||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==C)&&(i.directional.length=u,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,L.directionalLength=u,L.pointLength=m,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=d,L.numDirectionalShadows=y,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=C,i.version=bM++)}function c(l,h){let f=0,p=0,u=0,m=0,v=0;const g=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){const M=l[d];if(M.isDirectionalLight){const x=i.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(M.isSpotLight){const x=i.spot[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(M.isRectAreaLight){const x=i.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),r.identity(),o.copy(M.matrixWorld),o.premultiply(g),r.extractRotation(o),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:i}}function ap(n){const t=new EM(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function o(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function TM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new ap(n),t.set(s,[a])):o>=r.length?(a=new ap(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const AM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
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
}`;function CM(n,t,e){let i=new nu;const s=new Et,o=new Et,r=new pn,a=new Kx({depthPacking:Tg}),c=new Jx,l={},h=e.maxTextureSize,f={[$s]:Jn,[Jn]:$s,[Qe]:Qe},p=new qs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:AM,fragmentShader:RM}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const m=new tn;m.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ae(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xp;let d=this.type;this.render=function(w,C,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const _=n.getRenderTarget(),E=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Vs),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const D=d!==hs&&this.type===hs,O=d===hs&&this.type!==hs;for(let G=0,k=w.length;G<k;G++){const X=w[G],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const nt=V.getFrameExtents();if(s.multiply(nt),o.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/nt.x),s.x=o.x*nt.x,V.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/nt.y),s.y=o.y*nt.y,V.mapSize.y=o.y)),V.map===null||D===!0||O===!0){const ct=this.type!==hs?{minFilter:ui,magFilter:ui}:{};V.map!==null&&V.map.dispose(),V.map=new Ao(s.x,s.y,ct),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const K=V.getViewportCount();for(let ct=0;ct<K;ct++){const _t=V.getViewport(ct);r.set(o.x*_t.x,o.y*_t.y,o.x*_t.z,o.y*_t.w),z.viewport(r),V.updateMatrices(X,ct),i=V.getFrustum(),x(C,L,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===hs&&y(V,L),V.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(_,E,N)};function y(w,C){const L=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ao(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,L,p,v,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,L,u,v,null)}function M(w,C,L,_){let E=null;const N=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)E=N;else if(E=L.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=E.uuid,D=C.uuid;let O=l[z];O===void 0&&(O={},l[z]=O);let G=O[D];G===void 0&&(G=E.clone(),O[D]=G,C.addEventListener("dispose",T)),E=G}if(E.visible=C.visible,E.wireframe=C.wireframe,_===hs?E.side=C.shadowSide!==null?C.shadowSide:C.side:E.side=C.shadowSide!==null?C.shadowSide:f[C.side],E.alphaMap=C.alphaMap,E.alphaTest=C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,L.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const z=n.properties.get(E);z.light=L}return E}function x(w,C,L,_,E){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===hs)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const D=t.update(w),O=w.material;if(Array.isArray(O)){const G=D.groups;for(let k=0,X=G.length;k<X;k++){const V=G[k],nt=O[V.materialIndex];if(nt&&nt.visible){const K=M(w,nt,_,E);w.onBeforeShadow(n,w,C,L,D,K,V),n.renderBufferDirect(L,null,D,K,w,V),w.onAfterShadow(n,w,C,L,D,K,V)}}}else if(O.visible){const G=M(w,O,_,E);w.onBeforeShadow(n,w,C,L,D,G,null),n.renderBufferDirect(L,null,D,G,w,null),w.onAfterShadow(n,w,C,L,D,G,null)}}const z=w.children;for(let D=0,O=z.length;D<O;D++)x(z[D],C,L,_,E)}function T(w){w.target.removeEventListener("dispose",T);for(const L in l){const _=l[L],E=w.target.uuid;E in _&&(_[E].dispose(),delete _[E])}}}const PM={[Ih]:Lh,[Dh]:zh,[Uh]:kh,[Mr]:Nh,[Lh]:Ih,[zh]:Dh,[kh]:Uh,[Nh]:Mr};function IM(n,t){function e(){let W=!1;const Ft=new pn;let ft=null;const xt=new pn(0,0,0,0);return{setMask:function(Xt){ft!==Xt&&!W&&(n.colorMask(Xt,Xt,Xt,Xt),ft=Xt)},setLocked:function(Xt){W=Xt},setClear:function(Xt,Ot,ue,Ce,Oe){Oe===!0&&(Xt*=Ce,Ot*=Ce,ue*=Ce),Ft.set(Xt,Ot,ue,Ce),xt.equals(Ft)===!1&&(n.clearColor(Xt,Ot,ue,Ce),xt.copy(Ft))},reset:function(){W=!1,ft=null,xt.set(-1,0,0,0)}}}function i(){let W=!1,Ft=!1,ft=null,xt=null,Xt=null;return{setReversed:function(Ot){if(Ft!==Ot){const ue=t.get("EXT_clip_control");Ft?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const Ce=Xt;Xt=null,this.setClear(Ce)}Ft=Ot},getReversed:function(){return Ft},setTest:function(Ot){Ot?tt(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(Ot){ft!==Ot&&!W&&(n.depthMask(Ot),ft=Ot)},setFunc:function(Ot){if(Ft&&(Ot=PM[Ot]),xt!==Ot){switch(Ot){case Ih:n.depthFunc(n.NEVER);break;case Lh:n.depthFunc(n.ALWAYS);break;case Dh:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case Uh:n.depthFunc(n.EQUAL);break;case Nh:n.depthFunc(n.GEQUAL);break;case zh:n.depthFunc(n.GREATER);break;case kh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=Ot}},setLocked:function(Ot){W=Ot},setClear:function(Ot){Xt!==Ot&&(Ft&&(Ot=1-Ot),n.clearDepth(Ot),Xt=Ot)},reset:function(){W=!1,ft=null,xt=null,Xt=null,Ft=!1}}}function s(){let W=!1,Ft=null,ft=null,xt=null,Xt=null,Ot=null,ue=null,Ce=null,Oe=null;return{setTest:function(Ee){W||(Ee?tt(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(Ee){Ft!==Ee&&!W&&(n.stencilMask(Ee),Ft=Ee)},setFunc:function(Ee,Qn,an){(ft!==Ee||xt!==Qn||Xt!==an)&&(n.stencilFunc(Ee,Qn,an),ft=Ee,xt=Qn,Xt=an)},setOp:function(Ee,Qn,an){(Ot!==Ee||ue!==Qn||Ce!==an)&&(n.stencilOp(Ee,Qn,an),Ot=Ee,ue=Qn,Ce=an)},setLocked:function(Ee){W=Ee},setClear:function(Ee){Oe!==Ee&&(n.clearStencil(Ee),Oe=Ee)},reset:function(){W=!1,Ft=null,ft=null,xt=null,Xt=null,Ot=null,ue=null,Ce=null,Oe=null}}}const o=new e,r=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},p=new WeakMap,u=[],m=null,v=!1,g=null,d=null,y=null,M=null,x=null,T=null,w=null,C=new Jt(0,0,0),L=0,_=!1,E=null,N=null,z=null,D=null,O=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,X=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=X>=2);let nt=null,K={};const ct=n.getParameter(n.SCISSOR_BOX),_t=n.getParameter(n.VIEWPORT),Lt=new pn().fromArray(ct),et=new pn().fromArray(_t);function yt(W,Ft,ft,xt){const Xt=new Uint8Array(4),Ot=n.createTexture();n.bindTexture(W,Ot),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<ft;ue++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Ft,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,Xt):n.texImage2D(Ft+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xt);return Ot}const It={};It[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),r.setFunc(Mr),Y(!1),rt(qu),tt(n.CULL_FACE),P(Vs);function tt(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function dt(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function Tt(W,Ft){return f[W]!==Ft?(n.bindFramebuffer(W,Ft),f[W]=Ft,W===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ft),W===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ft),!0):!1}function bt(W,Ft){let ft=u,xt=!1;if(W){ft=p.get(Ft),ft===void 0&&(ft=[],p.set(Ft,ft));const Xt=W.textures;if(ft.length!==Xt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let Ot=0,ue=Xt.length;Ot<ue;Ot++)ft[Ot]=n.COLOR_ATTACHMENT0+Ot;ft.length=Xt.length,xt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,xt=!0);xt&&n.drawBuffers(ft)}function se(W){return m!==W?(n.useProgram(W),m=W,!0):!1}const pt={[go]:n.FUNC_ADD,[Jm]:n.FUNC_SUBTRACT,[Qm]:n.FUNC_REVERSE_SUBTRACT};pt[tg]=n.MIN,pt[eg]=n.MAX;const ut={[ng]:n.ZERO,[ig]:n.ONE,[sg]:n.SRC_COLOR,[Ch]:n.SRC_ALPHA,[hg]:n.SRC_ALPHA_SATURATE,[cg]:n.DST_COLOR,[rg]:n.DST_ALPHA,[og]:n.ONE_MINUS_SRC_COLOR,[Ph]:n.ONE_MINUS_SRC_ALPHA,[lg]:n.ONE_MINUS_DST_COLOR,[ag]:n.ONE_MINUS_DST_ALPHA,[fg]:n.CONSTANT_COLOR,[ug]:n.ONE_MINUS_CONSTANT_COLOR,[dg]:n.CONSTANT_ALPHA,[pg]:n.ONE_MINUS_CONSTANT_ALPHA};function P(W,Ft,ft,xt,Xt,Ot,ue,Ce,Oe,Ee){if(W===Vs){v===!0&&(dt(n.BLEND),v=!1);return}if(v===!1&&(tt(n.BLEND),v=!0),W!==Km){if(W!==g||Ee!==_){if((d!==go||x!==go)&&(n.blendEquation(n.FUNC_ADD),d=go,x=go),Ee)switch(W){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFunc(n.ONE,n.ONE);break;case Yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ju:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,M=null,T=null,w=null,C.set(0,0,0),L=0,g=W,_=Ee}return}Xt=Xt||Ft,Ot=Ot||ft,ue=ue||xt,(Ft!==d||Xt!==x)&&(n.blendEquationSeparate(pt[Ft],pt[Xt]),d=Ft,x=Xt),(ft!==y||xt!==M||Ot!==T||ue!==w)&&(n.blendFuncSeparate(ut[ft],ut[xt],ut[Ot],ut[ue]),y=ft,M=xt,T=Ot,w=ue),(Ce.equals(C)===!1||Oe!==L)&&(n.blendColor(Ce.r,Ce.g,Ce.b,Oe),C.copy(Ce),L=Oe),g=W,_=!1}function Kt(W,Ft){W.side===Qe?dt(n.CULL_FACE):tt(n.CULL_FACE);let ft=W.side===Jn;Ft&&(ft=!ft),Y(ft),W.blending===dr&&W.transparent===!1?P(Vs):P(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),o.setMask(W.colorWrite);const xt=W.stencilWrite;a.setTest(xt),xt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Dt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(W){E!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),E=W)}function rt(W){W!==jm?(tt(n.CULL_FACE),W!==N&&(W===qu?n.cullFace(n.BACK):W===Zm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),N=W}function at(W){W!==z&&(k&&n.lineWidth(W),z=W)}function Dt(W,Ft,ft){W?(tt(n.POLYGON_OFFSET_FILL),(D!==Ft||O!==ft)&&(n.polygonOffset(Ft,ft),D=Ft,O=ft)):dt(n.POLYGON_OFFSET_FILL)}function At(W){W?tt(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function U(W){W===void 0&&(W=n.TEXTURE0+G-1),nt!==W&&(n.activeTexture(W),nt=W)}function A(W,Ft,ft){ft===void 0&&(nt===null?ft=n.TEXTURE0+G-1:ft=nt);let xt=K[ft];xt===void 0&&(xt={type:void 0,texture:void 0},K[ft]=xt),(xt.type!==W||xt.texture!==Ft)&&(nt!==ft&&(n.activeTexture(ft),nt=ft),n.bindTexture(W,Ft||It[W]),xt.type=W,xt.texture=Ft)}function q(){const W=K[nt];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function it(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function F(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function wt(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function St(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Yt(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function oe(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function re(W){Lt.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Lt.copy(W))}function qt(W){et.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),et.copy(W))}function ve(W,Ft){let ft=l.get(Ft);ft===void 0&&(ft=new WeakMap,l.set(Ft,ft));let xt=ft.get(W);xt===void 0&&(xt=n.getUniformBlockIndex(Ft,W.name),ft.set(W,xt))}function pe(W,Ft){const xt=l.get(Ft).get(W);c.get(Ft)!==xt&&(n.uniformBlockBinding(Ft,xt,W.__bindingPointIndex),c.set(Ft,xt))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,K={},f={},p=new WeakMap,u=[],m=null,v=!1,g=null,d=null,y=null,M=null,x=null,T=null,w=null,C=new Jt(0,0,0),L=0,_=!1,E=null,N=null,z=null,D=null,O=null,Lt.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:tt,disable:dt,bindFramebuffer:Tt,drawBuffers:bt,useProgram:se,setBlending:P,setMaterial:Kt,setFlipSided:Y,setCullFace:rt,setLineWidth:at,setPolygonOffset:Dt,setScissorTest:At,activeTexture:U,bindTexture:A,unbindTexture:q,compressedTexImage2D:it,compressedTexImage3D:lt,texImage2D:Yt,texImage3D:oe,updateUBOMapping:ve,uniformBlockBinding:pe,texStorage2D:fe,texStorage3D:vt,texSubImage2D:F,texSubImage3D:wt,compressedTexSubImage2D:St,compressedTexSubImage3D:Wt,scissor:re,viewport:qt,reset:Ve}}function LM(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap;let f;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,A){return u?new OffscreenCanvas(U,A):Gc("canvas")}function v(U,A,q){let it=1;const lt=At(U);if((lt.width>q||lt.height>q)&&(it=q/Math.max(lt.width,lt.height)),it<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const F=Math.floor(it*lt.width),wt=Math.floor(it*lt.height);f===void 0&&(f=m(F,wt));const St=A?m(F,wt):f;return St.width=F,St.height=wt,St.getContext("2d").drawImage(U,0,0,F,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+F+"x"+wt+")."),St}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),U;return U}function g(U){return U.generateMipmaps}function d(U){n.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(U,A,q,it,lt=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let F=A;if(A===n.RED&&(q===n.FLOAT&&(F=n.R32F),q===n.HALF_FLOAT&&(F=n.R16F),q===n.UNSIGNED_BYTE&&(F=n.R8)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(F=n.R8UI),q===n.UNSIGNED_SHORT&&(F=n.R16UI),q===n.UNSIGNED_INT&&(F=n.R32UI),q===n.BYTE&&(F=n.R8I),q===n.SHORT&&(F=n.R16I),q===n.INT&&(F=n.R32I)),A===n.RG&&(q===n.FLOAT&&(F=n.RG32F),q===n.HALF_FLOAT&&(F=n.RG16F),q===n.UNSIGNED_BYTE&&(F=n.RG8)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(F=n.RG8UI),q===n.UNSIGNED_SHORT&&(F=n.RG16UI),q===n.UNSIGNED_INT&&(F=n.RG32UI),q===n.BYTE&&(F=n.RG8I),q===n.SHORT&&(F=n.RG16I),q===n.INT&&(F=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(F=n.RGB8UI),q===n.UNSIGNED_SHORT&&(F=n.RGB16UI),q===n.UNSIGNED_INT&&(F=n.RGB32UI),q===n.BYTE&&(F=n.RGB8I),q===n.SHORT&&(F=n.RGB16I),q===n.INT&&(F=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(F=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(F=n.RGBA16UI),q===n.UNSIGNED_INT&&(F=n.RGBA32UI),q===n.BYTE&&(F=n.RGBA8I),q===n.SHORT&&(F=n.RGBA16I),q===n.INT&&(F=n.RGBA32I)),A===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(F=n.RGB9_E5),A===n.RGBA){const wt=lt?Hc:Fe.getTransfer(it);q===n.FLOAT&&(F=n.RGBA32F),q===n.HALF_FLOAT&&(F=n.RGBA16F),q===n.UNSIGNED_BYTE&&(F=wt===Ye?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(F=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(F=n.RGB5_A1)}return(F===n.R16F||F===n.R32F||F===n.RG16F||F===n.RG32F||F===n.RGBA16F||F===n.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function x(U,A){let q;return U?A===null||A===To||A===wr?q=n.DEPTH24_STENCIL8:A===Ki?q=n.DEPTH32F_STENCIL8:A===ma&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===To||A===wr?q=n.DEPTH_COMPONENT24:A===Ki?q=n.DEPTH_COMPONENT32F:A===ma&&(q=n.DEPTH_COMPONENT16),q}function T(U,A){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==ui&&U.minFilter!==Zi?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function w(U){const A=U.target;A.removeEventListener("dispose",w),L(A),A.isVideoTexture&&h.delete(A)}function C(U){const A=U.target;A.removeEventListener("dispose",C),E(A)}function L(U){const A=i.get(U);if(A.__webglInit===void 0)return;const q=U.source,it=p.get(q);if(it){const lt=it[A.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&_(U),Object.keys(it).length===0&&p.delete(q)}i.remove(U)}function _(U){const A=i.get(U);n.deleteTexture(A.__webglTexture);const q=U.source,it=p.get(q);delete it[A.__cacheKey],r.memory.textures--}function E(U){const A=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let lt=0;lt<A.__webglFramebuffer[it].length;lt++)n.deleteFramebuffer(A.__webglFramebuffer[it][lt]);else n.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)n.deleteFramebuffer(A.__webglFramebuffer[it]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const q=U.textures;for(let it=0,lt=q.length;it<lt;it++){const F=i.get(q[it]);F.__webglTexture&&(n.deleteTexture(F.__webglTexture),r.memory.textures--),i.remove(q[it])}i.remove(U)}let N=0;function z(){N=0}function D(){const U=N;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),N+=1,U}function O(U){const A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function G(U,A){const q=i.get(U);if(U.isVideoTexture&&at(U),U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){const it=U.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(q,U,A);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function k(U,A){const q=i.get(U);if(U.version>0&&q.__version!==U.version){et(q,U,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function X(U,A){const q=i.get(U);if(U.version>0&&q.__version!==U.version){et(q,U,A);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function V(U,A){const q=i.get(U);if(U.version>0&&q.__version!==U.version){yt(q,U,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}const nt={[pa]:n.REPEAT,[vo]:n.CLAMP_TO_EDGE,[Bh]:n.MIRRORED_REPEAT},K={[ui]:n.NEAREST,[wg]:n.NEAREST_MIPMAP_NEAREST,[Va]:n.NEAREST_MIPMAP_LINEAR,[Zi]:n.LINEAR,[Ll]:n.LINEAR_MIPMAP_NEAREST,[yo]:n.LINEAR_MIPMAP_LINEAR},ct={[Rg]:n.NEVER,[Ug]:n.ALWAYS,[Cg]:n.LESS,[i0]:n.LEQUAL,[Pg]:n.EQUAL,[Dg]:n.GEQUAL,[Ig]:n.GREATER,[Lg]:n.NOTEQUAL};function _t(U,A){if(A.type===Ki&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Zi||A.magFilter===Ll||A.magFilter===Va||A.magFilter===yo||A.minFilter===Zi||A.minFilter===Ll||A.minFilter===Va||A.minFilter===yo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,nt[A.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,nt[A.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,nt[A.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,K[A.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,K[A.minFilter]),A.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,ct[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ui||A.minFilter!==Va&&A.minFilter!==yo||A.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Lt(U,A){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",w));const it=A.source;let lt=p.get(it);lt===void 0&&(lt={},p.set(it,lt));const F=O(A);if(F!==U.__cacheKey){lt[F]===void 0&&(lt[F]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,q=!0),lt[F].usedTimes++;const wt=lt[U.__cacheKey];wt!==void 0&&(lt[U.__cacheKey].usedTimes--,wt.usedTimes===0&&_(A)),U.__cacheKey=F,U.__webglTexture=lt[F].texture}return q}function et(U,A,q){let it=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(it=n.TEXTURE_3D);const lt=Lt(U,A),F=A.source;e.bindTexture(it,U.__webglTexture,n.TEXTURE0+q);const wt=i.get(F);if(F.version!==wt.__version||lt===!0){e.activeTexture(n.TEXTURE0+q);const St=Fe.getPrimaries(Fe.workingColorSpace),Wt=A.colorSpace===Fs?null:Fe.getPrimaries(A.colorSpace),fe=A.colorSpace===Fs||St===Wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let vt=v(A.image,!1,s.maxTextureSize);vt=Dt(A,vt);const Yt=o.convert(A.format,A.colorSpace),oe=o.convert(A.type);let re=M(A.internalFormat,Yt,oe,A.colorSpace,A.isVideoTexture);_t(it,A);let qt;const ve=A.mipmaps,pe=A.isVideoTexture!==!0,Ve=wt.__version===void 0||lt===!0,W=F.dataReady,Ft=T(A,vt);if(A.isDepthTexture)re=x(A.format===Er,A.type),Ve&&(pe?e.texStorage2D(n.TEXTURE_2D,1,re,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,re,vt.width,vt.height,0,Yt,oe,null));else if(A.isDataTexture)if(ve.length>0){pe&&Ve&&e.texStorage2D(n.TEXTURE_2D,Ft,re,ve[0].width,ve[0].height);for(let ft=0,xt=ve.length;ft<xt;ft++)qt=ve[ft],pe?W&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,qt.width,qt.height,Yt,oe,qt.data):e.texImage2D(n.TEXTURE_2D,ft,re,qt.width,qt.height,0,Yt,oe,qt.data);A.generateMipmaps=!1}else pe?(Ve&&e.texStorage2D(n.TEXTURE_2D,Ft,re,vt.width,vt.height),W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt.width,vt.height,Yt,oe,vt.data)):e.texImage2D(n.TEXTURE_2D,0,re,vt.width,vt.height,0,Yt,oe,vt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pe&&Ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,re,ve[0].width,ve[0].height,vt.depth);for(let ft=0,xt=ve.length;ft<xt;ft++)if(qt=ve[ft],A.format!==zi)if(Yt!==null)if(pe){if(W)if(A.layerUpdates.size>0){const Xt=kd(qt.width,qt.height,A.format,A.type);for(const Ot of A.layerUpdates){const ue=qt.data.subarray(Ot*Xt/qt.data.BYTES_PER_ELEMENT,(Ot+1)*Xt/qt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Ot,qt.width,qt.height,1,Yt,ue)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,qt.width,qt.height,vt.depth,Yt,qt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,re,qt.width,qt.height,vt.depth,0,qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,qt.width,qt.height,vt.depth,Yt,oe,qt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,re,qt.width,qt.height,vt.depth,0,Yt,oe,qt.data)}else{pe&&Ve&&e.texStorage2D(n.TEXTURE_2D,Ft,re,ve[0].width,ve[0].height);for(let ft=0,xt=ve.length;ft<xt;ft++)qt=ve[ft],A.format!==zi?Yt!==null?pe?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,qt.width,qt.height,Yt,qt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,re,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?W&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,qt.width,qt.height,Yt,oe,qt.data):e.texImage2D(n.TEXTURE_2D,ft,re,qt.width,qt.height,0,Yt,oe,qt.data)}else if(A.isDataArrayTexture)if(pe){if(Ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,re,vt.width,vt.height,vt.depth),W)if(A.layerUpdates.size>0){const ft=kd(vt.width,vt.height,A.format,A.type);for(const xt of A.layerUpdates){const Xt=vt.data.subarray(xt*ft/vt.data.BYTES_PER_ELEMENT,(xt+1)*ft/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xt,vt.width,vt.height,1,Yt,oe,Xt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Yt,oe,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,re,vt.width,vt.height,vt.depth,0,Yt,oe,vt.data);else if(A.isData3DTexture)pe?(Ve&&e.texStorage3D(n.TEXTURE_3D,Ft,re,vt.width,vt.height,vt.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Yt,oe,vt.data)):e.texImage3D(n.TEXTURE_3D,0,re,vt.width,vt.height,vt.depth,0,Yt,oe,vt.data);else if(A.isFramebufferTexture){if(Ve)if(pe)e.texStorage2D(n.TEXTURE_2D,Ft,re,vt.width,vt.height);else{let ft=vt.width,xt=vt.height;for(let Xt=0;Xt<Ft;Xt++)e.texImage2D(n.TEXTURE_2D,Xt,re,ft,xt,0,Yt,oe,null),ft>>=1,xt>>=1}}else if(ve.length>0){if(pe&&Ve){const ft=At(ve[0]);e.texStorage2D(n.TEXTURE_2D,Ft,re,ft.width,ft.height)}for(let ft=0,xt=ve.length;ft<xt;ft++)qt=ve[ft],pe?W&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Yt,oe,qt):e.texImage2D(n.TEXTURE_2D,ft,re,Yt,oe,qt);A.generateMipmaps=!1}else if(pe){if(Ve){const ft=At(vt);e.texStorage2D(n.TEXTURE_2D,Ft,re,ft.width,ft.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Yt,oe,vt)}else e.texImage2D(n.TEXTURE_2D,0,re,Yt,oe,vt);g(A)&&d(it),wt.__version=F.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function yt(U,A,q){if(A.image.length!==6)return;const it=Lt(U,A),lt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+q);const F=i.get(lt);if(lt.version!==F.__version||it===!0){e.activeTexture(n.TEXTURE0+q);const wt=Fe.getPrimaries(Fe.workingColorSpace),St=A.colorSpace===Fs?null:Fe.getPrimaries(A.colorSpace),Wt=A.colorSpace===Fs||wt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const fe=A.isCompressedTexture||A.image[0].isCompressedTexture,vt=A.image[0]&&A.image[0].isDataTexture,Yt=[];for(let xt=0;xt<6;xt++)!fe&&!vt?Yt[xt]=v(A.image[xt],!0,s.maxCubemapSize):Yt[xt]=vt?A.image[xt].image:A.image[xt],Yt[xt]=Dt(A,Yt[xt]);const oe=Yt[0],re=o.convert(A.format,A.colorSpace),qt=o.convert(A.type),ve=M(A.internalFormat,re,qt,A.colorSpace),pe=A.isVideoTexture!==!0,Ve=F.__version===void 0||it===!0,W=lt.dataReady;let Ft=T(A,oe);_t(n.TEXTURE_CUBE_MAP,A);let ft;if(fe){pe&&Ve&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ve,oe.width,oe.height);for(let xt=0;xt<6;xt++){ft=Yt[xt].mipmaps;for(let Xt=0;Xt<ft.length;Xt++){const Ot=ft[Xt];A.format!==zi?re!==null?pe?W&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,0,0,Ot.width,Ot.height,re,Ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,ve,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,0,0,Ot.width,Ot.height,re,qt,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,ve,Ot.width,Ot.height,0,re,qt,Ot.data)}}}else{if(ft=A.mipmaps,pe&&Ve){ft.length>0&&Ft++;const xt=At(Yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ve,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(vt){pe?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Yt[xt].width,Yt[xt].height,re,qt,Yt[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ve,Yt[xt].width,Yt[xt].height,0,re,qt,Yt[xt].data);for(let Xt=0;Xt<ft.length;Xt++){const ue=ft[Xt].image[xt].image;pe?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,0,0,ue.width,ue.height,re,qt,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,ve,ue.width,ue.height,0,re,qt,ue.data)}}else{pe?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,re,qt,Yt[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ve,re,qt,Yt[xt]);for(let Xt=0;Xt<ft.length;Xt++){const Ot=ft[Xt];pe?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,0,0,re,qt,Ot.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,ve,re,qt,Ot.image[xt])}}}g(A)&&d(n.TEXTURE_CUBE_MAP),F.__version=lt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function It(U,A,q,it,lt,F){const wt=o.convert(q.format,q.colorSpace),St=o.convert(q.type),Wt=M(q.internalFormat,wt,St,q.colorSpace),fe=i.get(A),vt=i.get(q);if(vt.__renderTarget=A,!fe.__hasExternalTextures){const Yt=Math.max(1,A.width>>F),oe=Math.max(1,A.height>>F);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,F,Wt,Yt,oe,A.depth,0,wt,St,null):e.texImage2D(lt,F,Wt,Yt,oe,0,wt,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),rt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,lt,vt.__webglTexture,0,Y(A)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,lt,vt.__webglTexture,F),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(U,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,U),A.depthBuffer){const it=A.depthTexture,lt=it&&it.isDepthTexture?it.type:null,F=x(A.stencilBuffer,lt),wt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=Y(A);rt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,F,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,F,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,F,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,U)}else{const it=A.textures;for(let lt=0;lt<it.length;lt++){const F=it[lt],wt=o.convert(F.format,F.colorSpace),St=o.convert(F.type),Wt=M(F.internalFormat,wt,St,F.colorSpace),fe=Y(A);q&&rt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Wt,A.width,A.height):rt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Wt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Wt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=i.get(A.depthTexture);it.__renderTarget=A,(!it.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),G(A.depthTexture,0);const lt=it.__webglTexture,F=Y(A);if(A.depthTexture.format===pr)rt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,F):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(A.depthTexture.format===Er)rt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,F):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Tt(U){const A=i.get(U),q=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){const it=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),it){const lt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,it.removeEventListener("dispose",lt)};it.addEventListener("dispose",lt),A.__depthDisposeCallback=lt}A.__boundDepthTexture=it}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");dt(A.__webglFramebuffer,U)}else if(q){A.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[it]),A.__webglDepthbuffer[it]===void 0)A.__webglDepthbuffer[it]=n.createRenderbuffer(),tt(A.__webglDepthbuffer[it],U,!1);else{const lt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=A.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,F),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,F)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),tt(A.__webglDepthbuffer,U,!1);else{const it=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(U,A,q){const it=i.get(U);A!==void 0&&It(it.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Tt(U)}function se(U){const A=U.texture,q=i.get(U),it=i.get(A);U.addEventListener("dispose",C);const lt=U.textures,F=U.isWebGLCubeRenderTarget===!0,wt=lt.length>1;if(wt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=A.version,r.memory.textures++),F){q.__webglFramebuffer=[];for(let St=0;St<6;St++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[St]=[];for(let Wt=0;Wt<A.mipmaps.length;Wt++)q.__webglFramebuffer[St][Wt]=n.createFramebuffer()}else q.__webglFramebuffer[St]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let St=0;St<A.mipmaps.length;St++)q.__webglFramebuffer[St]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(wt)for(let St=0,Wt=lt.length;St<Wt;St++){const fe=i.get(lt[St]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),r.memory.textures++)}if(U.samples>0&&rt(U)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let St=0;St<lt.length;St++){const Wt=lt[St];q.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[St]);const fe=o.convert(Wt.format,Wt.colorSpace),vt=o.convert(Wt.type),Yt=M(Wt.internalFormat,fe,vt,Wt.colorSpace,U.isXRRenderTarget===!0),oe=Y(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Yt,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,q.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(F){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),_t(n.TEXTURE_CUBE_MAP,A);for(let St=0;St<6;St++)if(A.mipmaps&&A.mipmaps.length>0)for(let Wt=0;Wt<A.mipmaps.length;Wt++)It(q.__webglFramebuffer[St][Wt],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Wt);else It(q.__webglFramebuffer[St],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(A)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let St=0,Wt=lt.length;St<Wt;St++){const fe=lt[St],vt=i.get(fe);e.bindTexture(n.TEXTURE_2D,vt.__webglTexture),_t(n.TEXTURE_2D,fe),It(q.__webglFramebuffer,U,fe,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),g(fe)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(St=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,it.__webglTexture),_t(St,A),A.mipmaps&&A.mipmaps.length>0)for(let Wt=0;Wt<A.mipmaps.length;Wt++)It(q.__webglFramebuffer[Wt],U,A,n.COLOR_ATTACHMENT0,St,Wt);else It(q.__webglFramebuffer,U,A,n.COLOR_ATTACHMENT0,St,0);g(A)&&d(St),e.unbindTexture()}U.depthBuffer&&Tt(U)}function pt(U){const A=U.textures;for(let q=0,it=A.length;q<it;q++){const lt=A[q];if(g(lt)){const F=y(U),wt=i.get(lt).__webglTexture;e.bindTexture(F,wt),d(F),e.unbindTexture()}}}const ut=[],P=[];function Kt(U){if(U.samples>0){if(rt(U)===!1){const A=U.textures,q=U.width,it=U.height;let lt=n.COLOR_BUFFER_BIT;const F=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(U),St=A.length>1;if(St)for(let Wt=0;Wt<A.length;Wt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Wt=0;Wt<A.length;Wt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Wt]);const fe=i.get(A[Wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,q,it,0,0,q,it,lt,n.NEAREST),c===!0&&(ut.length=0,P.length=0,ut.push(n.COLOR_ATTACHMENT0+Wt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ut.push(F),P.push(F),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Wt=0;Wt<A.length;Wt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Wt]);const fe=i.get(A[Wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Wt,n.TEXTURE_2D,fe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const A=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Y(U){return Math.min(s.maxSamples,U.samples)}function rt(U){const A=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function at(U){const A=r.render.frame;h.get(U)!==A&&(h.set(U,A),U.update())}function Dt(U,A){const q=U.colorSpace,it=U.format,lt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==Tr&&q!==Fs&&(Fe.getTransfer(q)===Ye?(it!==zi||lt!==gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function At(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=z,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=X,this.setTextureCube=V,this.rebindTextures=bt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=rt}function DM(n,t){function e(i,s=Fs){let o;const r=Fe.getTransfer(s);if(i===gs)return n.UNSIGNED_BYTE;if(i===$f)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yp)return n.BYTE;if(i===jp)return n.SHORT;if(i===ma)return n.UNSIGNED_SHORT;if(i===Xf)return n.INT;if(i===To)return n.UNSIGNED_INT;if(i===Ki)return n.FLOAT;if(i===Ea)return n.HALF_FLOAT;if(i===Kp)return n.ALPHA;if(i===Jp)return n.RGB;if(i===zi)return n.RGBA;if(i===Qp)return n.LUMINANCE;if(i===t0)return n.LUMINANCE_ALPHA;if(i===pr)return n.DEPTH_COMPONENT;if(i===Er)return n.DEPTH_STENCIL;if(i===Yf)return n.RED;if(i===jf)return n.RED_INTEGER;if(i===e0)return n.RG;if(i===Zf)return n.RG_INTEGER;if(i===Kf)return n.RGBA_INTEGER;if(i===Cc||i===Pc||i===Ic||i===Lc)if(r===Ye)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Cc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ic)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Cc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ic)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hh||i===Vh||i===Gh||i===Wh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Hh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xh||i===$h||i===qh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Xh||i===$h)return r===Ye?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===qh)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yh||i===jh||i===Zh||i===Kh||i===Jh||i===Qh||i===tf||i===ef||i===nf||i===sf||i===of||i===rf||i===af||i===cf)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Yh)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jh)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zh)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kh)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jh)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qh)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tf)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ef)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nf)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sf)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===of)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rf)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===af)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cf)return r===Ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dc||i===lf||i===hf)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Dc)return r===Ye?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lf)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===n0||i===ff||i===uf||i===df)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Dc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ff)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===df)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const UM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NM=`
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

}`;class zM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Xn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new qs({vertexShader:UM,fragmentShader:NM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kM extends Pr{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,u=null,m=null;const v=new zM,g=e.getContextAttributes();let d=null,y=null;const M=[],x=[],T=new Et;let w=null;const C=new yi;C.viewport=new pn;const L=new yi;L.viewport=new pn;const _=[C,L],E=new i_;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let yt=M[et];return yt===void 0&&(yt=new th,M[et]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(et){let yt=M[et];return yt===void 0&&(yt=new th,M[et]=yt),yt.getGripSpace()},this.getHand=function(et){let yt=M[et];return yt===void 0&&(yt=new th,M[et]=yt),yt.getHandSpace()};function D(et){const yt=x.indexOf(et.inputSource);if(yt===-1)return;const It=M[yt];It!==void 0&&(It.update(et.inputSource,et.frame,l||r),It.dispatchEvent({type:et.type,data:et.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",G);for(let et=0;et<M.length;et++){const yt=x[et];yt!==null&&(x[et]=null,M[et].disconnect(yt))}N=null,z=null,v.reset(),t.setRenderTarget(d),u=null,p=null,f=null,s=null,y=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,tt=null,dt=null;g.depth&&(dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=g.stencil?Er:pr,tt=g.stencil?wr:To);const Tt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:o};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(Tt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Ao(p.textureWidth,p.textureHeight,{format:zi,type:gs,depthTexture:new p0(p.textureWidth,p.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const It={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Ao(u.framebufferWidth,u.framebufferHeight,{format:zi,type:gs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(et){for(let yt=0;yt<et.removed.length;yt++){const It=et.removed[yt],tt=x.indexOf(It);tt>=0&&(x[tt]=null,M[tt].disconnect(It))}for(let yt=0;yt<et.added.length;yt++){const It=et.added[yt];let tt=x.indexOf(It);if(tt===-1){for(let Tt=0;Tt<M.length;Tt++)if(Tt>=x.length){x.push(It),tt=Tt;break}else if(x[Tt]===null){x[Tt]=It,tt=Tt;break}if(tt===-1)break}const dt=M[tt];dt&&dt.connect(It)}}const k=new B,X=new B;function V(et,yt,It){k.setFromMatrixPosition(yt.matrixWorld),X.setFromMatrixPosition(It.matrixWorld);const tt=k.distanceTo(X),dt=yt.projectionMatrix.elements,Tt=It.projectionMatrix.elements,bt=dt[14]/(dt[10]-1),se=dt[14]/(dt[10]+1),pt=(dt[9]+1)/dt[5],ut=(dt[9]-1)/dt[5],P=(dt[8]-1)/dt[0],Kt=(Tt[8]+1)/Tt[0],Y=bt*P,rt=bt*Kt,at=tt/(-P+Kt),Dt=at*-P;if(yt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Dt),et.translateZ(at),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),dt[10]===-1)et.projectionMatrix.copy(yt.projectionMatrix),et.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{const At=bt+at,U=se+at,A=Y-Dt,q=rt+(tt-Dt),it=pt*se/U*At,lt=ut*se/U*At;et.projectionMatrix.makePerspective(A,q,it,lt,At,U),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function nt(et,yt){yt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(yt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let yt=et.near,It=et.far;v.texture!==null&&(v.depthNear>0&&(yt=v.depthNear),v.depthFar>0&&(It=v.depthFar)),E.near=L.near=C.near=yt,E.far=L.far=C.far=It,(N!==E.near||z!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),N=E.near,z=E.far),C.layers.mask=et.layers.mask|2,L.layers.mask=et.layers.mask|4,E.layers.mask=C.layers.mask|L.layers.mask;const tt=et.parent,dt=E.cameras;nt(E,tt);for(let Tt=0;Tt<dt.length;Tt++)nt(dt[Tt],tt);dt.length===2?V(E,C,L):E.projectionMatrix.copy(C.projectionMatrix),K(et,E,tt)};function K(et,yt,It){It===null?et.matrix.copy(yt.matrixWorld):(et.matrix.copy(It.matrixWorld),et.matrix.invert(),et.matrix.multiply(yt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(yt.projectionMatrix),et.projectionMatrixInverse.copy(yt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=mf*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(et){c=et,p!==null&&(p.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)};let ct=null;function _t(et,yt){if(h=yt.getViewerPose(l||r),m=yt,h!==null){const It=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let tt=!1;It.length!==E.cameras.length&&(E.cameras.length=0,tt=!0);for(let bt=0;bt<It.length;bt++){const se=It[bt];let pt=null;if(u!==null)pt=u.getViewport(se);else{const P=f.getViewSubImage(p,se);pt=P.viewport,bt===0&&(t.setRenderTargetTextures(y,P.colorTexture,p.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(y))}let ut=_[bt];ut===void 0&&(ut=new yi,ut.layers.enable(bt),ut.viewport=new pn,_[bt]=ut),ut.matrix.fromArray(se.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(se.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(pt.x,pt.y,pt.width,pt.height),bt===0&&(E.matrix.copy(ut.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),tt===!0&&E.cameras.push(ut)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){const bt=f.getDepthInformation(It[0]);bt&&bt.isValid&&bt.texture&&v.init(t,bt,s.renderState)}}for(let It=0;It<M.length;It++){const tt=x[It],dt=M[It];tt!==null&&dt!==void 0&&dt.update(tt,yt,l||r)}ct&&ct(et,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),m=null}const Lt=new w0;Lt.setAnimationLoop(_t),this.setAnimationLoop=function(et){ct=et},this.dispose=function(){}}}const lo=new Ei,FM=new _e;function OM(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,l0(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,y,M,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(g,d):d.isMeshToonMaterial?(o(g,d),f(g,d)):d.isMeshPhongMaterial?(o(g,d),h(g,d)):d.isMeshStandardMaterial?(o(g,d),p(g,d),d.isMeshPhysicalMaterial&&u(g,d,x)):d.isMeshMatcapMaterial?(o(g,d),m(g,d)):d.isMeshDepthMaterial?o(g,d):d.isMeshDistanceMaterial?(o(g,d),v(g,d)):d.isMeshNormalMaterial?o(g,d):d.isLineBasicMaterial?(r(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,y,M):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Jn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Jn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const y=t.get(d),M=y.envMap,x=y.envMapRotation;M&&(g.envMap.value=M,lo.copy(x),lo.x*=-1,lo.y*=-1,lo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(lo.y*=-1,lo.z*=-1),g.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(lo)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function r(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,y,M){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*y,g.scale.value=M*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function u(g,d,y){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Jn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){const y=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function BM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const x=M.program;i.uniformBlockBinding(y,x)}function l(y,M){let x=s[y.id];x===void 0&&(m(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));const T=M.program;i.updateUBOMapping(y,T);const w=t.render.frame;o[y.id]!==w&&(p(y),o[y.id]=w)}function h(y){const M=f();y.__bindingPointIndex=M;const x=n.createBuffer(),T=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function f(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const M=s[y.id],x=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,C=x.length;w<C;w++){const L=Array.isArray(x[w])?x[w]:[x[w]];for(let _=0,E=L.length;_<E;_++){const N=L[_];if(u(N,w,_,T)===!0){const z=N.__offset,D=Array.isArray(N.value)?N.value:[N.value];let O=0;for(let G=0;G<D.length;G++){const k=D[G],X=v(k);typeof k=="number"||typeof k=="boolean"?(N.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,z+O,N.__data)):k.isMatrix3?(N.__data[0]=k.elements[0],N.__data[1]=k.elements[1],N.__data[2]=k.elements[2],N.__data[3]=0,N.__data[4]=k.elements[3],N.__data[5]=k.elements[4],N.__data[6]=k.elements[5],N.__data[7]=0,N.__data[8]=k.elements[6],N.__data[9]=k.elements[7],N.__data[10]=k.elements[8],N.__data[11]=0):(k.toArray(N.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,M,x,T){const w=y.value,C=M+"_"+x;if(T[C]===void 0)return typeof w=="number"||typeof w=="boolean"?T[C]=w:T[C]=w.clone(),!0;{const L=T[C];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return T[C]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function m(y){const M=y.uniforms;let x=0;const T=16;for(let C=0,L=M.length;C<L;C++){const _=Array.isArray(M[C])?M[C]:[M[C]];for(let E=0,N=_.length;E<N;E++){const z=_[E],D=Array.isArray(z.value)?z.value:[z.value];for(let O=0,G=D.length;O<G;O++){const k=D[O],X=v(k),V=x%T,nt=V%X.boundary,K=V+nt;x+=nt,K!==0&&T-K<X.storage&&(x+=T-K),z.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=X.storage}}}const w=x%T;return w>0&&(x+=T-w),y.__size=x,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function d(){for(const y in s)n.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:d}}class HM{constructor(t={}){const{canvas:e=zg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,d=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=Gs,this.toneMappingExposure=1;const x=this;let T=!1,w=0,C=0,L=null,_=-1,E=null;const N=new pn,z=new pn;let D=null;const O=new Jt(0);let G=0,k=e.width,X=e.height,V=1,nt=null,K=null;const ct=new pn(0,0,k,X),_t=new pn(0,0,k,X);let Lt=!1;const et=new nu;let yt=!1,It=!1;this.transmissionResolutionScale=1;const tt=new _e,dt=new _e,Tt=new B,bt=new pn,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function ut(){return L===null?V:1}let P=i;function Kt(I,$){return e.getContext(I,$)}try{const I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wf}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),P===null){const $="webgl2";if(P=Kt($,I),P===null)throw Kt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Y,rt,at,Dt,At,U,A,q,it,lt,F,wt,St,Wt,fe,vt,Yt,oe,re,qt,ve,pe,Ve,W;function Ft(){Y=new Kv(P),Y.init(),pe=new DM(P,Y),rt=new Wv(P,Y,t,pe),at=new IM(P,Y),rt.reverseDepthBuffer&&p&&at.buffers.depth.setReversed(!0),Dt=new ty(P),At=new _M,U=new LM(P,Y,at,At,rt,pe,Dt),A=new $v(x),q=new Zv(x),it=new r_(P),Ve=new Vv(P,it),lt=new Jv(P,it,Dt,Ve),F=new ny(P,lt,it,Dt),re=new ey(P,rt,U),vt=new Xv(At),wt=new xM(x,A,q,Y,rt,Ve,vt),St=new OM(x,At),Wt=new yM,fe=new TM(Y),oe=new Hv(x,A,q,at,F,u,c),Yt=new CM(x,F,rt),W=new BM(P,Dt,rt,at),qt=new Gv(P,Y,Dt),ve=new Qv(P,Y,Dt),Dt.programs=wt.programs,x.capabilities=rt,x.extensions=Y,x.properties=At,x.renderLists=Wt,x.shadowMap=Yt,x.state=at,x.info=Dt}Ft();const ft=new kM(x,P);this.xr=ft,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const I=Y.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Y.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(I){I!==void 0&&(V=I,this.setSize(k,X,!1))},this.getSize=function(I){return I.set(k,X)},this.setSize=function(I,$,J=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,X=$,e.width=Math.floor(I*V),e.height=Math.floor($*V),J===!0&&(e.style.width=I+"px",e.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(k*V,X*V).floor()},this.setDrawingBufferSize=function(I,$,J){k=I,X=$,V=J,e.width=Math.floor(I*J),e.height=Math.floor($*J),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(N)},this.getViewport=function(I){return I.copy(ct)},this.setViewport=function(I,$,J,Q){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,$,J,Q),at.viewport(N.copy(ct).multiplyScalar(V).round())},this.getScissor=function(I){return I.copy(_t)},this.setScissor=function(I,$,J,Q){I.isVector4?_t.set(I.x,I.y,I.z,I.w):_t.set(I,$,J,Q),at.scissor(z.copy(_t).multiplyScalar(V).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(I){at.setScissorTest(Lt=I)},this.setOpaqueSort=function(I){nt=I},this.setTransparentSort=function(I){K=I},this.getClearColor=function(I){return I.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,J=!0){let Q=0;if(I){let j=!1;if(L!==null){const Rt=L.texture.format;j=Rt===Kf||Rt===Zf||Rt===jf}if(j){const Rt=L.texture.type,Nt=Rt===gs||Rt===To||Rt===ma||Rt===wr||Rt===$f||Rt===qf,$t=oe.getClearColor(),Ht=oe.getClearAlpha(),he=$t.r,ne=$t.g,te=$t.b;Nt?(m[0]=he,m[1]=ne,m[2]=te,m[3]=Ht,P.clearBufferuiv(P.COLOR,0,m)):(v[0]=he,v[1]=ne,v[2]=te,v[3]=Ht,P.clearBufferiv(P.COLOR,0,v))}else Q|=P.COLOR_BUFFER_BIT}$&&(Q|=P.DEPTH_BUFFER_BIT),J&&(Q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),oe.dispose(),Wt.dispose(),fe.dispose(),At.dispose(),A.dispose(),q.dispose(),F.dispose(),Ve.dispose(),W.dispose(),wt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ks),ft.removeEventListener("sessionend",Js),pi.stop()};function xt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const I=Dt.autoReset,$=Yt.enabled,J=Yt.autoUpdate,Q=Yt.needsUpdate,j=Yt.type;Ft(),Dt.autoReset=I,Yt.enabled=$,Yt.autoUpdate=J,Yt.needsUpdate=Q,Yt.type=j}function Ot(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ue(I){const $=I.target;$.removeEventListener("dispose",ue),Ce($)}function Ce(I){Oe(I),At.remove(I)}function Oe(I){const $=At.get(I).programs;$!==void 0&&($.forEach(function(J){wt.releaseProgram(J)}),I.isShaderMaterial&&wt.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,J,Q,j,Rt){$===null&&($=se);const Nt=j.isMesh&&j.matrixWorld.determinant()<0,$t=Sn(I,$,J,Q,j);at.setMaterial(Q,Nt);let Ht=J.index,he=1;if(Q.wireframe===!0){if(Ht=lt.getWireframeAttribute(J),Ht===void 0)return;he=2}const ne=J.drawRange,te=J.attributes.position;let Pe=ne.start*he,ze=(ne.start+ne.count)*he;Rt!==null&&(Pe=Math.max(Pe,Rt.start*he),ze=Math.min(ze,(Rt.start+Rt.count)*he)),Ht!==null?(Pe=Math.max(Pe,0),ze=Math.min(ze,Ht.count)):te!=null&&(Pe=Math.max(Pe,0),ze=Math.min(ze,te.count));const xe=ze-Pe;if(xe<0||xe===1/0)return;Ve.setup(j,Q,$t,J,Ht);let Te,Ie=qt;if(Ht!==null&&(Te=it.get(Ht),Ie=ve,Ie.setIndex(Te)),j.isMesh)Q.wireframe===!0?(at.setLineWidth(Q.wireframeLinewidth*ut()),Ie.setMode(P.LINES)):Ie.setMode(P.TRIANGLES);else if(j.isLine){let Ut=Q.linewidth;Ut===void 0&&(Ut=1),at.setLineWidth(Ut*ut()),j.isLineSegments?Ie.setMode(P.LINES):j.isLineLoop?Ie.setMode(P.LINE_LOOP):Ie.setMode(P.LINE_STRIP)}else j.isPoints?Ie.setMode(P.POINTS):j.isSprite&&Ie.setMode(P.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)fo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ie.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))Ie.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Ut=j._multiDrawStarts,gn=j._multiDrawCounts,we=j._multiDrawCount,Yn=Ht?it.get(Ht).bytesPerElement:1,Oi=At.get(Q).currentProgram.getUniforms();for(let Dn=0;Dn<we;Dn++)Oi.setValue(P,"_gl_DrawID",Dn),Ie.render(Ut[Dn]/Yn,gn[Dn])}else if(j.isInstancedMesh)Ie.renderInstances(Pe,xe,j.count);else if(J.isInstancedBufferGeometry){const Ut=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,gn=Math.min(J.instanceCount,Ut);Ie.renderInstances(Pe,xe,gn)}else Ie.render(Pe,xe)};function Ee(I,$,J){I.transparent===!0&&I.side===Qe&&I.forceSinglePass===!1?(I.side=Jn,I.needsUpdate=!0,Ti(I,$,J),I.side=$s,I.needsUpdate=!0,Ti(I,$,J),I.side=Qe):Ti(I,$,J)}this.compile=function(I,$,J=null){J===null&&(J=I),d=fe.get(J),d.init($),M.push(d),J.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),I!==J&&I.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();const Q=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Rt=j.material;if(Rt)if(Array.isArray(Rt))for(let Nt=0;Nt<Rt.length;Nt++){const $t=Rt[Nt];Ee($t,J,j),Q.add($t)}else Ee(Rt,J,j),Q.add(Rt)}),d=M.pop(),Q},this.compileAsync=function(I,$,J=null){const Q=this.compile(I,$,J);return new Promise(j=>{function Rt(){if(Q.forEach(function(Nt){At.get(Nt).currentProgram.isReady()&&Q.delete(Nt)}),Q.size===0){j(I);return}setTimeout(Rt,10)}Y.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Qn=null;function an(I){Qn&&Qn(I)}function Ks(){pi.stop()}function Js(){pi.start()}const pi=new w0;pi.setAnimationLoop(an),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(I){Qn=I,ft.setAnimationLoop(I),I===null?pi.stop():pi.start()},ft.addEventListener("sessionstart",Ks),ft.addEventListener("sessionend",Js),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera($),$=ft.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,$,L),d=fe.get(I,M.length),d.init($),M.push(d),dt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),et.setFromProjectionMatrix(dt),It=this.localClippingEnabled,yt=vt.init(this.clippingPlanes,It),g=Wt.get(I,y.length),g.init(),y.push(g),ft.enabled===!0&&ft.isPresenting===!0){const Rt=x.xr.getDepthSensingMesh();Rt!==null&&Ms(Rt,$,-1/0,x.sortObjects)}Ms(I,$,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(nt,K),pt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,pt&&oe.addToRenderList(g,I),this.info.render.frame++,yt===!0&&vt.beginShadows();const J=d.state.shadowsArray;Yt.render(J,I,$),yt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=g.opaque,j=g.transmissive;if(d.setupLights(),$.isArrayCamera){const Rt=$.cameras;if(j.length>0)for(let Nt=0,$t=Rt.length;Nt<$t;Nt++){const Ht=Rt[Nt];ti(Q,j,I,Ht)}pt&&oe.render(I);for(let Nt=0,$t=Rt.length;Nt<$t;Nt++){const Ht=Rt[Nt];Ss(g,I,Ht,Ht.viewport)}}else j.length>0&&ti(Q,j,I,$),pt&&oe.render(I),Ss(g,I,$);L!==null&&C===0&&(U.updateMultisampleRenderTarget(L),U.updateRenderTargetMipmap(L)),I.isScene===!0&&I.onAfterRender(x,I,$),Ve.resetDefaultState(),_=-1,E=null,M.pop(),M.length>0?(d=M[M.length-1],yt===!0&&vt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ms(I,$,J,Q){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||et.intersectsSprite(I)){Q&&bt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(dt);const Nt=F.update(I),$t=I.material;$t.visible&&g.push(I,Nt,$t,J,bt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||et.intersectsObject(I))){const Nt=F.update(I),$t=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),bt.copy(I.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),bt.copy(Nt.boundingSphere.center)),bt.applyMatrix4(I.matrixWorld).applyMatrix4(dt)),Array.isArray($t)){const Ht=Nt.groups;for(let he=0,ne=Ht.length;he<ne;he++){const te=Ht[he],Pe=$t[te.materialIndex];Pe&&Pe.visible&&g.push(I,Nt,Pe,J,bt.z,te)}}else $t.visible&&g.push(I,Nt,$t,J,bt.z,null)}}const Rt=I.children;for(let Nt=0,$t=Rt.length;Nt<$t;Nt++)Ms(Rt[Nt],$,J,Q)}function Ss(I,$,J,Q){const j=I.opaque,Rt=I.transmissive,Nt=I.transparent;d.setupLightsView(J),yt===!0&&vt.setGlobalState(x.clippingPlanes,J),Q&&at.viewport(N.copy(Q)),j.length>0&&An(j,$,J),Rt.length>0&&An(Rt,$,J),Nt.length>0&&An(Nt,$,J),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function ti(I,$,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Q.id]===void 0&&(d.state.transmissionRenderTarget[Q.id]=new Ao(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Ea:gs,minFilter:yo,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));const Rt=d.state.transmissionRenderTarget[Q.id],Nt=Q.viewport||N;Rt.setSize(Nt.z*x.transmissionResolutionScale,Nt.w*x.transmissionResolutionScale);const $t=x.getRenderTarget();x.setRenderTarget(Rt),x.getClearColor(O),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),pt&&oe.render(J);const Ht=x.toneMapping;x.toneMapping=Gs;const he=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),d.setupLightsView(Q),yt===!0&&vt.setGlobalState(x.clippingPlanes,Q),An(I,J,Q),U.updateMultisampleRenderTarget(Rt),U.updateRenderTargetMipmap(Rt),Y.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let te=0,Pe=$.length;te<Pe;te++){const ze=$[te],xe=ze.object,Te=ze.geometry,Ie=ze.material,Ut=ze.group;if(Ie.side===Qe&&xe.layers.test(Q.layers)){const gn=Ie.side;Ie.side=Jn,Ie.needsUpdate=!0,Fi(xe,J,Q,Te,Ie,Ut),Ie.side=gn,Ie.needsUpdate=!0,ne=!0}}ne===!0&&(U.updateMultisampleRenderTarget(Rt),U.updateRenderTargetMipmap(Rt))}x.setRenderTarget($t),x.setClearColor(O,G),he!==void 0&&(Q.viewport=he),x.toneMapping=Ht}function An(I,$,J){const Q=$.isScene===!0?$.overrideMaterial:null;for(let j=0,Rt=I.length;j<Rt;j++){const Nt=I[j],$t=Nt.object,Ht=Nt.geometry,he=Q===null?Nt.material:Q,ne=Nt.group;$t.layers.test(J.layers)&&Fi($t,$,J,Ht,he,ne)}}function Fi(I,$,J,Q,j,Rt){I.onBeforeRender(x,$,J,Q,j,Rt),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(x,$,J,Q,I,Rt),j.transparent===!0&&j.side===Qe&&j.forceSinglePass===!1?(j.side=Jn,j.needsUpdate=!0,x.renderBufferDirect(J,$,Q,j,I,Rt),j.side=$s,j.needsUpdate=!0,x.renderBufferDirect(J,$,Q,j,I,Rt),j.side=Qe):x.renderBufferDirect(J,$,Q,j,I,Rt),I.onAfterRender(x,$,J,Q,j,Rt)}function Ti(I,$,J){$.isScene!==!0&&($=se);const Q=At.get(I),j=d.state.lights,Rt=d.state.shadowsArray,Nt=j.state.version,$t=wt.getParameters(I,j.state,Rt,$,J),Ht=wt.getProgramCacheKey($t);let he=Q.programs;Q.environment=I.isMeshStandardMaterial?$.environment:null,Q.fog=$.fog,Q.envMap=(I.isMeshStandardMaterial?q:A).get(I.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,he===void 0&&(I.addEventListener("dispose",ue),he=new Map,Q.programs=he);let ne=he.get(Ht);if(ne!==void 0){if(Q.currentProgram===ne&&Q.lightsStateVersion===Nt)return bs(I,$t),ne}else $t.uniforms=wt.getUniforms(I),I.onBeforeCompile($t,x),ne=wt.acquireProgram($t,Ht),he.set(Ht,ne),Q.uniforms=$t.uniforms;const te=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(te.clippingPlanes=vt.uniform),bs(I,$t),Q.needsLights=Ri(I),Q.lightsStateVersion=Nt,Q.needsLights&&(te.ambientLightColor.value=j.state.ambient,te.lightProbe.value=j.state.probe,te.directionalLights.value=j.state.directional,te.directionalLightShadows.value=j.state.directionalShadow,te.spotLights.value=j.state.spot,te.spotLightShadows.value=j.state.spotShadow,te.rectAreaLights.value=j.state.rectArea,te.ltc_1.value=j.state.rectAreaLTC1,te.ltc_2.value=j.state.rectAreaLTC2,te.pointLights.value=j.state.point,te.pointLightShadows.value=j.state.pointShadow,te.hemisphereLights.value=j.state.hemi,te.directionalShadowMap.value=j.state.directionalShadowMap,te.directionalShadowMatrix.value=j.state.directionalShadowMatrix,te.spotShadowMap.value=j.state.spotShadowMap,te.spotLightMatrix.value=j.state.spotLightMatrix,te.spotLightMap.value=j.state.spotLightMap,te.pointShadowMap.value=j.state.pointShadowMap,te.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.currentProgram=ne,Q.uniformsList=null,ne}function Lr(I){if(I.uniformsList===null){const $=I.currentProgram.getUniforms();I.uniformsList=Nc.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function bs(I,$){const J=At.get(I);J.outputColorSpace=$.outputColorSpace,J.batching=$.batching,J.batchingColor=$.batchingColor,J.instancing=$.instancing,J.instancingColor=$.instancingColor,J.instancingMorph=$.instancingMorph,J.skinning=$.skinning,J.morphTargets=$.morphTargets,J.morphNormals=$.morphNormals,J.morphColors=$.morphColors,J.morphTargetsCount=$.morphTargetsCount,J.numClippingPlanes=$.numClippingPlanes,J.numIntersection=$.numClipIntersection,J.vertexAlphas=$.vertexAlphas,J.vertexTangents=$.vertexTangents,J.toneMapping=$.toneMapping}function Sn(I,$,J,Q,j){$.isScene!==!0&&($=se),U.resetTextureUnits();const Rt=$.fog,Nt=Q.isMeshStandardMaterial?$.environment:null,$t=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Tr,Ht=(Q.isMeshStandardMaterial?q:A).get(Q.envMap||Nt),he=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ne=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),te=!!J.morphAttributes.position,Pe=!!J.morphAttributes.normal,ze=!!J.morphAttributes.color;let xe=Gs;Q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(xe=x.toneMapping);const Te=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ie=Te!==void 0?Te.length:0,Ut=At.get(Q),gn=d.state.lights;if(yt===!0&&(It===!0||I!==E)){const bn=I===E&&Q.id===_;vt.setState(Q,I,bn)}let we=!1;Q.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==gn.state.version||Ut.outputColorSpace!==$t||j.isBatchedMesh&&Ut.batching===!1||!j.isBatchedMesh&&Ut.batching===!0||j.isBatchedMesh&&Ut.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ut.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ut.instancing===!1||!j.isInstancedMesh&&Ut.instancing===!0||j.isSkinnedMesh&&Ut.skinning===!1||!j.isSkinnedMesh&&Ut.skinning===!0||j.isInstancedMesh&&Ut.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ut.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ut.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ut.instancingMorph===!1&&j.morphTexture!==null||Ut.envMap!==Ht||Q.fog===!0&&Ut.fog!==Rt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==vt.numPlanes||Ut.numIntersection!==vt.numIntersection)||Ut.vertexAlphas!==he||Ut.vertexTangents!==ne||Ut.morphTargets!==te||Ut.morphNormals!==Pe||Ut.morphColors!==ze||Ut.toneMapping!==xe||Ut.morphTargetsCount!==Ie)&&(we=!0):(we=!0,Ut.__version=Q.version);let Yn=Ut.currentProgram;we===!0&&(Yn=Ti(Q,$,j));let Oi=!1,Dn=!1,es=!1;const Ze=Yn.getUniforms(),un=Ut.uniforms;if(at.useProgram(Yn.program)&&(Oi=!0,Dn=!0,es=!0),Q.id!==_&&(_=Q.id,Dn=!0),Oi||E!==I){at.buffers.depth.getReversed()?(tt.copy(I.projectionMatrix),Fg(tt),Og(tt),Ze.setValue(P,"projectionMatrix",tt)):Ze.setValue(P,"projectionMatrix",I.projectionMatrix),Ze.setValue(P,"viewMatrix",I.matrixWorldInverse);const yn=Ze.map.cameraPosition;yn!==void 0&&yn.setValue(P,Tt.setFromMatrixPosition(I.matrixWorld)),rt.logarithmicDepthBuffer&&Ze.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ze.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),E!==I&&(E=I,Dn=!0,es=!0)}if(j.isSkinnedMesh){Ze.setOptional(P,j,"bindMatrix"),Ze.setOptional(P,j,"bindMatrixInverse");const bn=j.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ze.setValue(P,"boneTexture",bn.boneTexture,U))}j.isBatchedMesh&&(Ze.setOptional(P,j,"batchingTexture"),Ze.setValue(P,"batchingTexture",j._matricesTexture,U),Ze.setOptional(P,j,"batchingIdTexture"),Ze.setValue(P,"batchingIdTexture",j._indirectTexture,U),Ze.setOptional(P,j,"batchingColorTexture"),j._colorsTexture!==null&&Ze.setValue(P,"batchingColorTexture",j._colorsTexture,U));const Un=J.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&re.update(j,J,Yn),(Dn||Ut.receiveShadow!==j.receiveShadow)&&(Ut.receiveShadow=j.receiveShadow,Ze.setValue(P,"receiveShadow",j.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(un.envMap.value=Ht,un.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&$.environment!==null&&(un.envMapIntensity.value=$.environmentIntensity),Dn&&(Ze.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ut.needsLights&&Ai(un,es),Rt&&Q.fog===!0&&St.refreshFogUniforms(un,Rt),St.refreshMaterialUniforms(un,Q,V,X,d.state.transmissionRenderTarget[I.id]),Nc.upload(P,Lr(Ut),un,U)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Nc.upload(P,Lr(Ut),un,U),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ze.setValue(P,"center",j.center),Ze.setValue(P,"modelViewMatrix",j.modelViewMatrix),Ze.setValue(P,"normalMatrix",j.normalMatrix),Ze.setValue(P,"modelMatrix",j.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const bn=Q.uniformsGroups;for(let yn=0,Dr=bn.length;yn<Dr;yn++){const Ci=bn[yn];W.update(Ci,Yn),W.bind(Ci,Yn)}}return Yn}function Ai(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function Ri(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(I,$,J){At.get(I.texture).__webglTexture=$,At.get(I.depthTexture).__webglTexture=J;const Q=At.get(I);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,$){const J=At.get(I);J.__webglFramebuffer=$,J.__useDefaultFramebuffer=$===void 0};const oi=P.createFramebuffer();this.setRenderTarget=function(I,$=0,J=0){L=I,w=$,C=J;let Q=!0,j=null,Rt=!1,Nt=!1;if(I){const Ht=At.get(I);if(Ht.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(P.FRAMEBUFFER,null),Q=!1;else if(Ht.__webglFramebuffer===void 0)U.setupRenderTarget(I);else if(Ht.__hasExternalTextures)U.rebindTextures(I,At.get(I.texture).__webglTexture,At.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const te=I.depthTexture;if(Ht.__boundDepthTexture!==te){if(te!==null&&At.has(te)&&(I.width!==te.image.width||I.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(I)}}const he=I.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(Nt=!0);const ne=At.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ne[$])?j=ne[$][J]:j=ne[$],Rt=!0):I.samples>0&&U.useMultisampledRTT(I)===!1?j=At.get(I).__webglMultisampledFramebuffer:Array.isArray(ne)?j=ne[J]:j=ne,N.copy(I.viewport),z.copy(I.scissor),D=I.scissorTest}else N.copy(ct).multiplyScalar(V).floor(),z.copy(_t).multiplyScalar(V).floor(),D=Lt;if(J!==0&&(j=oi),at.bindFramebuffer(P.FRAMEBUFFER,j)&&Q&&at.drawBuffers(I,j),at.viewport(N),at.scissor(z),at.setScissorTest(D),Rt){const Ht=At.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ht.__webglTexture,J)}else if(Nt){const Ht=At.get(I.texture),he=$;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ht.__webglTexture,J,he)}else if(I!==null&&J!==0){const Ht=At.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ht.__webglTexture,J)}_=-1},this.readRenderTargetPixels=function(I,$,J,Q,j,Rt,Nt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=At.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&($t=$t[Nt]),$t){at.bindFramebuffer(P.FRAMEBUFFER,$t);try{const Ht=I.texture,he=Ht.format,ne=Ht.type;if(!rt.textureFormatReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-Q&&J>=0&&J<=I.height-j&&P.readPixels($,J,Q,j,pe.convert(he),pe.convert(ne),Rt)}finally{const Ht=L!==null?At.get(L).__webglFramebuffer:null;at.bindFramebuffer(P.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(I,$,J,Q,j,Rt,Nt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=At.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&($t=$t[Nt]),$t){const Ht=I.texture,he=Ht.format,ne=Ht.type;if(!rt.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=I.width-Q&&J>=0&&J<=I.height-j){at.bindFramebuffer(P.FRAMEBUFFER,$t);const te=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,te),P.bufferData(P.PIXEL_PACK_BUFFER,Rt.byteLength,P.STREAM_READ),P.readPixels($,J,Q,j,pe.convert(he),pe.convert(ne),0);const Pe=L!==null?At.get(L).__webglFramebuffer:null;at.bindFramebuffer(P.FRAMEBUFFER,Pe);const ze=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await kg(P,ze,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,te),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Rt),P.deleteBuffer(te),P.deleteSync(ze),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,$=null,J=0){I.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,I=arguments[1]);const Q=Math.pow(2,-J),j=Math.floor(I.image.width*Q),Rt=Math.floor(I.image.height*Q),Nt=$!==null?$.x:0,$t=$!==null?$.y:0;U.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,J,0,0,Nt,$t,j,Rt),at.unbindTexture()};const ws=P.createFramebuffer(),ri=P.createFramebuffer();this.copyTextureToTexture=function(I,$,J=null,Q=null,j=0,Rt=null){I.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,I=arguments[1],$=arguments[2],Rt=arguments[3]||0,J=null),Rt===null&&(j!==0?(fo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=j,j=0):Rt=0);let Nt,$t,Ht,he,ne,te,Pe,ze,xe;const Te=I.isCompressedTexture?I.mipmaps[Rt]:I.image;if(J!==null)Nt=J.max.x-J.min.x,$t=J.max.y-J.min.y,Ht=J.isBox3?J.max.z-J.min.z:1,he=J.min.x,ne=J.min.y,te=J.isBox3?J.min.z:0;else{const Un=Math.pow(2,-j);Nt=Math.floor(Te.width*Un),$t=Math.floor(Te.height*Un),I.isDataArrayTexture?Ht=Te.depth:I.isData3DTexture?Ht=Math.floor(Te.depth*Un):Ht=1,he=0,ne=0,te=0}Q!==null?(Pe=Q.x,ze=Q.y,xe=Q.z):(Pe=0,ze=0,xe=0);const Ie=pe.convert($.format),Ut=pe.convert($.type);let gn;$.isData3DTexture?(U.setTexture3D($,0),gn=P.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(U.setTexture2DArray($,0),gn=P.TEXTURE_2D_ARRAY):(U.setTexture2D($,0),gn=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,$.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,$.unpackAlignment);const we=P.getParameter(P.UNPACK_ROW_LENGTH),Yn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Oi=P.getParameter(P.UNPACK_SKIP_PIXELS),Dn=P.getParameter(P.UNPACK_SKIP_ROWS),es=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Te.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Te.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,he),P.pixelStorei(P.UNPACK_SKIP_ROWS,ne),P.pixelStorei(P.UNPACK_SKIP_IMAGES,te);const Ze=I.isDataArrayTexture||I.isData3DTexture,un=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){const Un=At.get(I),bn=At.get($),yn=At.get(Un.__renderTarget),Dr=At.get(bn.__renderTarget);at.bindFramebuffer(P.READ_FRAMEBUFFER,yn.__webglFramebuffer),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,Dr.__webglFramebuffer);for(let Ci=0;Ci<Ht;Ci++)Ze&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,At.get(I).__webglTexture,j,te+Ci),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,At.get($).__webglTexture,Rt,xe+Ci)),P.blitFramebuffer(he,ne,Nt,$t,Pe,ze,Nt,$t,P.DEPTH_BUFFER_BIT,P.NEAREST);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(j!==0||I.isRenderTargetTexture||At.has(I)){const Un=At.get(I),bn=At.get($);at.bindFramebuffer(P.READ_FRAMEBUFFER,ws),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,ri);for(let yn=0;yn<Ht;yn++)Ze?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Un.__webglTexture,j,te+yn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Un.__webglTexture,j),un?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bn.__webglTexture,Rt,xe+yn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bn.__webglTexture,Rt),j!==0?P.blitFramebuffer(he,ne,Nt,$t,Pe,ze,Nt,$t,P.COLOR_BUFFER_BIT,P.NEAREST):un?P.copyTexSubImage3D(gn,Rt,Pe,ze,xe+yn,he,ne,Nt,$t):P.copyTexSubImage2D(gn,Rt,Pe,ze,he,ne,Nt,$t);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else un?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(gn,Rt,Pe,ze,xe,Nt,$t,Ht,Ie,Ut,Te.data):$.isCompressedArrayTexture?P.compressedTexSubImage3D(gn,Rt,Pe,ze,xe,Nt,$t,Ht,Ie,Te.data):P.texSubImage3D(gn,Rt,Pe,ze,xe,Nt,$t,Ht,Ie,Ut,Te):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Rt,Pe,ze,Nt,$t,Ie,Ut,Te.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Rt,Pe,ze,Te.width,Te.height,Ie,Te.data):P.texSubImage2D(P.TEXTURE_2D,Rt,Pe,ze,Nt,$t,Ie,Ut,Te);P.pixelStorei(P.UNPACK_ROW_LENGTH,we),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Yn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Dn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,es),Rt===0&&$.generateMipmaps&&P.generateMipmap(gn),at.unbindTexture()},this.copyTextureToTexture3D=function(I,$,J=null,Q=null,j=0){return I.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,I=arguments[2],$=arguments[3],j=arguments[4]||0),fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,$,J,Q,j)},this.initRenderTarget=function(I){At.get(I).__webglFramebuffer===void 0&&U.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?U.setTextureCube(I,0):I.isData3DTexture?U.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?U.setTexture2DArray(I,0):U.setTexture2D(I,0),at.unbindTexture()},this.resetState=function(){w=0,C=0,L=null,at.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}}const va=[125.6,36.2],ln=1200,Di=600,On=3,Si=ln*On,bf="샘플시",C0=["가람구","나래구","다온구","라온구","마루구","바름구","새솔구","아라구","자람구"],aa=8,cp=2019,VM=2025,P0=110574,I0=111320*Math.cos(va[1]*Math.PI/180);function xn(n,t){return[Number((va[0]+n/I0).toFixed(7)),Number((va[1]+t/P0).toFixed(7))]}function L0(n,t){return[(n-va[0])*I0,(t-va[1])*P0]}function fl(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Yr(n,t,e,i){return[[xn(n,t),xn(e,t),xn(e,i),xn(n,i),xn(n,t)]]}function yc(n){return C0[n]}function GM(n,t){return`${C0[n].slice(0,2)}${t+1}동`}const lp=400,WM=760;function XM(n,t){const[e,i]=L0(n,t),s=[{e:3e3,n:3e3,h:140,r:380},{e:2650,n:2700,h:85,r:260}];let o=6+.0022*(e+i);for(const c of s){const l=(e-c.e)**2+(i-c.n)**2;o+=c.h*Math.exp(-l/(2*c.r*c.r))}const r=Math.max(0,-e,e-Si,-i,i-Si),a=r>=lp?0:.5+.5*Math.cos(Math.PI*r/lp);return Math.max(0,o*a)}const hp=["주거","주거","주거","상업","업무","공공"];function $M(n=20261218){const t=fl(n),e=[],i=[],s=[],o=[],r=[];for(let g=0;g<On;g++)for(let d=0;d<On;d++){const y=g*On+d,M=d*ln,x=g*ln;e.push({type:"Feature",id:`GU-${y+1}`,geometry:{type:"Polygon",coordinates:Yr(M,x,M+ln,x+ln)},properties:{kind:"gu",name:yc(y),city:bf,areaKm2:(ln/1e3)**2}});const T=xn(M+ln/2,x+ln/2);r.push({name:`${yc(y)} 중심`,kind:"행정구역",lon:T[0],lat:T[1]});for(let w=0;w<2;w++)for(let C=0;C<2;C++){const L=w*2+C,_=M+C*Di,E=x+w*Di,N=GM(y,L);i.push({type:"Feature",id:`DONG-${y+1}-${L+1}`,geometry:{type:"Polygon",coordinates:Yr(_,E,_+Di,E+Di)},properties:{kind:"dong",name:N,gu:yc(y),city:bf}});const z=xn(_+Di/2,E+Di/2);if(r.push({name:N,kind:"행정구역",lon:z[0],lat:z[1]}),y!==aa)for(let D=0;D<5;D++)for(let O=0;O<5;O++){if(t()<.42)continue;const G=104,k=_+40+O*G,X=E+40+D*G,V=22+t()*52,nt=18+t()*48,K=hp[Math.floor(t()*hp.length)],ct=K==="업무"?8+Math.floor(t()*22):K==="상업"?3+Math.floor(t()*10):2+Math.floor(t()*18),_t=t()<.72?1985+Math.floor(t()*34):cp+Math.floor(t()*(VM-cp+1)),Lt=String(o.length+1).padStart(4,"0");o.push({type:"Feature",id:`BLD-${Lt}`,geometry:{type:"Polygon",coordinates:Yr(k,X,k+V,X+nt)},properties:{kind:"building",name:`샘플 건물 ${Lt}`,use:K,floors:ct,heightM:Number((ct*3.3).toFixed(1)),builtYear:_t,gu:yc(y),dong:N}})}}}const a=aa%On*ln,c=Math.floor(aa/On)*ln;s.push({type:"Feature",id:"PARK-1",geometry:{type:"Polygon",coordinates:Yr(a+30,c+30,a+ln-30,c+ln-30)},properties:{kind:"park",name:"샘플산 근린공원",areaM2:(ln-60)**2}});for(const[g,d,y]of[[2,1500,300],[3,300,1500]])s.push({type:"Feature",id:`PARK-${g}`,geometry:{type:"Polygon",coordinates:Yr(d,y,d+160,y+120)},properties:{kind:"park",name:`샘플 소공원 ${g-1}`,areaM2:19200}});const l=xn(3e3,3e3);r.push({name:"샘플산 정상",kind:"지형",lon:l[0],lat:l[1]});const h=[],f=[];for(let g=0;g<=On*2;g++){const d=g*Di,y=g%2===0,M=y?h:f,x=T=>({kind:"road",name:`${y?"샘플대로":"샘플로"} ${T}${g+1}`,roadClass:y?"대로":"중로",widthM:y?30:15});M.push({type:"Feature",id:`ROAD-EW-${g+1}`,geometry:{type:"LineString",coordinates:[xn(0,d),xn(Si,d)]},properties:x("동서")}),M.push({type:"Feature",id:`ROAD-NS-${g+1}`,geometry:{type:"LineString",coordinates:[xn(d,0),xn(d,Si)]},properties:x("남북")})}const p=[],u=[],m=[];for(let g=0;g<=On*2;g++)for(let d=0;d<=On*2;d++){if(t()<.45)continue;const y=String(p.length+1).padStart(3,"0");p.push({type:"Feature",id:`CCTV-${y}`,geometry:{type:"Point",coordinates:xn(g*Di+8,d*Di+8)},properties:{kind:"cctv",name:`샘플 CCTV ${y}`,purpose:t()<.5?"방범":"교통",installedYear:2012+Math.floor(t()*13)}})}for(let g=0;g<70;g++){const d=t()<.5,y=Math.floor(t()*(On*2+1))*Di,M=30+t()*(Si-60),x=String(g+1).padStart(3,"0");u.push({type:"Feature",id:`HYD-${x}`,geometry:{type:"Point",coordinates:d?xn(y+12,M):xn(M,y+12)},properties:{kind:"hydrant",name:`샘플 소화전 ${x}`,type:t()<.7?"지상식":"지하식"}})}for(let g=0;g<=On;g++)for(let d=300;d<Si;d+=600){const y=g*ln;for(const[M,x,T]of[[y+18,d,"남북"],[d,y+18,"동서"]]){const w=String(m.length+1).padStart(3,"0");m.push({type:"Feature",id:`BUS-${w}`,geometry:{type:"Point",coordinates:xn(M,x)},properties:{kind:"busStop",name:`샘플 정류장 ${w}`,road:`샘플대로 ${T}${g*2+1}`}}),m.length%6===1&&r.push({name:`샘플 정류장 ${w}`,kind:"정류장",lon:xn(M,x)[0],lat:xn(M,x)[1]})}}const v=g=>({type:"FeatureCollection",features:g});return{gu:v(e),dong:v(i),roadMajor:v(h),roadMinor:v(f),building:v(o),cctv:v(p),hydrant:v(u),busStop:v(m),park:v(s),land:v([qM()]),places:r}}function Ra(n){return(Si/2+WM)/(Math.abs(Math.cos(n))**6+Math.abs(Math.sin(n))**6)**.16666666666666666+90*Math.sin(3*n+1)+60*Math.sin(7*n+2)+30*Math.sin(13*n)}function qM(){const n=Si/2,t=[],e=144;for(let i=0;i<e;i++){const s=i/e*Math.PI*2,o=Ra(s);t.push(xn(n+o*Math.cos(s),n+o*Math.sin(s)))}return t.push(t[0]),{type:"Feature",id:"LAND-1",geometry:{type:"Polygon",coordinates:[t]},properties:{kind:"land",name:`${bf} 본섬`}}}xn(Si/2,Si/2);const ii=6,ya=Si/2,fp=4,We=-.35;function ul(n,t){return[(n-ya)/ii,-(t-ya)/ii]}function D0(n,t){return[n*ii+ya,-t*ii+ya]}function YM(n,t){const e=Math.atan2(-t,n);return Ra(e)/ii}function Cr(n,t){return YM(n,t)-Math.hypot(n,t)}function U0(n,t){const e=Math.min(1,Math.max(0,t/14)),i=.25+e*.35,s=Math.max(n,i)*e+(1-e)*i;return t>=0?s:Math.max(-4,We-.1+t*.35)}function lu(n,t){const[e,i]=D0(n,t),[s,o]=xn(e,i);return U0(XM(s,o)/ii,Cr(n,t))}const Wn={x:0,z:668};function hu(n){return 152+16*Math.sin(3*n+1.1)+9*Math.sin(5*n+.4)}function _s(n,t){const e=n-Wn.x,i=t-Wn.z;return hu(Math.atan2(-i,e))-Math.hypot(e,i)}const _n={x:30,z:770,h:13,r:38},He={x:-60,z:665,rx:17,rz:12};function dl(n,t){return(1-Math.hypot((n-He.x)/He.rx,(t-He.z)/He.rz))*Math.min(He.rx,He.rz)}function Ma(n,t){const e=(n-_n.x)**2+(t-_n.z)**2,i=1+_n.h*Math.exp(-e/(2*_n.r*_n.r)),s=dl(n,t),o=s>-1?Math.min(1,(s+1)/3)*.9:0;return U0(i,_s(n,t))-o}const Qt={x:0,z0:398,z1:532,half:6.5};function fu(n,t){return t<Qt.z0||t>Qt.z1?-1/0:Qt.half-Math.abs(n-Qt.x)}const up=lu(Qt.x,Qt.z0),jM=Ma(Qt.x,Qt.z1);function Qr(n){const t=Math.min(1,Math.max(0,(n-Qt.z0)/(Qt.z1-Qt.z0)));return up+(jM-up)*t+2.4*Math.sin(Math.PI*t)}const In={x:72,z0:404,z1:570,half:4.5};let N0=!1;function mh(n){N0=n}function uu(n,t){return!N0||t<In.z0||t>In.z1?-1/0:In.half-Math.abs(n-In.x)}const z0=We+.3,Bs={water:{name:"물 위",x:-206,z:668,hx:42,hz:26,y:We+.05,spawn:[-171,668]},ship:{name:"배 위",x:230,z:668,hx:8.5,hz:4.6,y:We+2,spawn:[226,668]},belly:{name:"물고기 뱃속",x:420,z:668,hx:21,hz:7.5,y:We+.6,spawn:[404,668]}};let Ys=null;function ZM(n){Ys=n}function gh(){return Ys}function du(n,t){if(!Ys)return-1/0;const e=Bs[Ys];return Math.min(e.hx-Math.abs(n-e.x),e.hz-Math.abs(t-e.z))}function k0(n,t){return Math.max(Cr(n,t),_s(n,t),fu(n,t),uu(n,t),du(n,t))}function kt(n,t){if(fu(n,t)>-1.5)return Qr(t);const e=_s(n,t)>Cr(n,t)?Ma(n,t):lu(n,t);return uu(n,t)>-1.5?Math.max(e,z0):Ys&&du(n,t)>0?Bs[Ys].y:e}function Mc(n,t){if(fu(n,t)>0)return"돌다리";if(uu(n,t)>0&&Cr(n,t)<=0&&_s(n,t)<=0)return"바닷길";if(_s(n,t)>0)return"한옥 마을";if(Ys&&du(n,t)>0)return Bs[Ys].name;if(Cr(n,t)<=0)return"바다";if(Math.abs(n)<100&&Math.abs(t)<100)return"프로젝트 캠퍼스";const e=ul(3e3,3e3);return Math.hypot(n-e[0],t-e[1])<85?"전망 언덕":Math.abs(n)<300&&Math.abs(t)<300?"샘플시 도심":"바닷가"}const xh="https://duduri97.github.io/",cr=ul(3e3,3e3),Ue=[{key:"twin",no:1,emoji:"🏙️",name:b("3D 디지털 트윈"),place:b("관제센터"),line:b("설비 1만 대와 땅속 관로를 2D 지도와 3D로 함께 봐요."),stat:b("설비 10,000대 · Draw Call 1회"),href:`${xh}realtime-3d-twin/?from=world#preset=subsurface`,repo:"realtime-3d-twin",x:-52,z:-50,hx:11,hz:8,door:[-52,-36]},{key:"qa",no:2,emoji:"✅",name:b("공간데이터 QA"),place:b("검수소"),line:b("꼬인 도형을 찾아 고치고, 검사를 통과한 버전만 배포해요."),stat:b("면적 왜곡 +59.1% 보정"),href:`${xh}spatial-data-qa/?from=world`,repo:"spatial-data-qa",x:52,z:-50,hx:9,hz:7,door:[52,-37]},{key:"api",no:3,emoji:"⚡",name:b("공간 OpenAPI"),place:b("타일 공장"),line:b("지도 타일과 공간분석을 API로 내주는 게이트웨이예요."),stat:b("벡터 타일 11,182 TPS"),href:"https://github.com/duduri97/spatial-openapi-sdk",repo:"spatial-openapi-sdk",x:-52,z:52,hx:10,hz:8,door:[-52,38]},{key:"sql",no:4,emoji:"🐘",name:b("SQL 튜닝 실험실"),place:b("도서관"),line:b("느린 조회를 실행계획으로 찾아 인덱스로 줄여요."),stat:b("읽은 버퍼 281 → 23"),href:"https://github.com/duduri97/sql-tuning-lab",repo:"sql-tuning-lab",x:52,z:52,hx:10,hz:7,door:[52,39]},{key:"map",no:5,emoji:"🗺️",name:b("2D·3D 지도 뷰어"),place:b("언덕 위 전망대"),line:b("이 섬을 2D 지도와 3D 지형으로 오가며 봐요. 같은 섬이에요!"),stat:b("2D ↔ 3D 전환 · 위치 그대로"),href:`${xh}spatial-map-viewer/?from=world`,repo:"spatial-map-viewer",x:cr[0],z:cr[1],hx:3.2,hz:3.2,door:[cr[0]-7,cr[1]+7]}],KM=[0,26],ji=16,JM=4.5;function wf(n,t,e,i){const s=i[0]-e[0],o=i[1]-e[1],r=Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*o)/(s*s+o*o)));return Math.hypot(n-(e[0]+r*s),t-(e[1]+r*o))}function QM(n,t){return Math.min(...Ue.map(e=>wf(n,t,[0,0],e.door)))}function dp(n,t,e){const i=Ue.find(r=>r.key===e);if(!i)return[];if(wf(n,t,[0,0],i.door)<3||Math.hypot(n-i.door[0],t-i.door[1])<12)return[i.door];const s=Ue.find(r=>wf(n,t,[0,0],r.door)<3),o=[];return!s&&Math.hypot(n,t)>ji&&o.push(t2(n,t)),o.push([0,0],i.door),o}function t2(n,t){let e=[0,0],i=1/0;for(const s of Ue){const[o,r]=s.door,a=Math.max(0,Math.min(1,(n*o+t*r)/(o*o+r*r))),c=[a*o,a*r],l=Math.hypot(n-c[0],t-c[1]);l<i&&(i=l,e=c)}return e}function e2(n,t,e=0){const[i,s]=D0(n,t),o=fp%On,r=Math.floor(fp/On);return i>o*ln-e&&i<(o+1)*ln+e&&s>r*ln-e&&s<(r+1)*ln+e}function pp(n){const t=n.map(([c,l])=>ul(...L0(c,l))),e=t.map(c=>c[0]),i=t.map(c=>c[1]),s=Math.min(...e),o=Math.max(...e),r=Math.min(...i),a=Math.max(...i);return{x:(s+o)/2,z:(r+a)/2,hx:(o-s)/2,hz:(a-r)/2}}function mp(n,t,e,i=0){return e.some(s=>{const o=s.horizontal?t:n,r=s.horizontal?n:t;return Math.abs(o-s.at)<s.width/2+i&&r>s.from-i&&r<s.to+i})}function n2(n=20261218){const t=$M(n),e=[];for(const u of t.building.features){if(u.geometry.type!=="Polygon")continue;const m=pp(u.geometry.coordinates[0]);if(e2(m.x,m.z,0))continue;const v=Math.max(1.2,u.properties.heightM/ii);e.push({...m,height:v,base:kt(m.x,m.z)-.2,use:u.properties.use})}const i=[],s=Si/ii/2;for(let u=0;u<=On*2;u++){const m=(u*Di-ya)/ii,v=u%2===0,g=(v?30:15)/ii,d=ln/2/ii,y=Math.abs(m)<1?[[-s,-d],[d,s]]:[[-s,s]];for(const[M,x]of y)i.push({horizontal:!0,at:-m,from:M,to:x,width:g,major:v}),i.push({horizontal:!1,at:m,from:M,to:x,width:g,major:v})}const o=t.park.features.filter(u=>u.geometry.type==="Polygon").map(u=>pp(u.geometry.coordinates[0])),r=[],a=fl(n+7),c=(u,m)=>mp(u,m,i,1.2)||Math.hypot(u,m)<ji+3||Math.abs(u)<7&&m>0&&m<48||QM(u,m)<JM||Ue.some(v=>Math.abs(u-v.x)<v.hx+4&&Math.abs(m-v.z)<v.hz+4)||e.some(v=>Math.abs(u-v.x)<v.hx+1.2&&Math.abs(m-v.z)<v.hz+1.2),l=(u,m,v)=>{Cr(u,m)<3||c(u,m)||r.push({x:u,z:m,y:kt(u,m),scale:v,kind:a()<.6?0:1})},h=aa%On*ln,f=Math.floor(aa/On)*ln;for(let u=0;u<900;u++){const[m,v]=ul(h+40+a()*(ln-80),f+40+a()*(ln-80));Math.hypot(m-cr[0],v-cr[1])<12||l(m,v,.8+a()*.9)}for(let u=0;u<260;u++){const m=(a()-.5)*190,v=(a()-.5)*190;l(m,v,.7+a()*.6)}for(let u=0;u<900;u++){const m=a()*Math.PI*2,v=Ra(m)/ii*(.62+a()*.33),g=v*Math.cos(m),d=-v*Math.sin(m);Math.abs(g)<s+4&&Math.abs(d)<s+4||l(g,d,.8+a()*.8)}for(const u of i.filter(m=>m.major))for(let m=u.from+6;m<u.to-6;m+=9){const v=u.width/2+1.6;for(const g of[-1,1]){const d=u.horizontal?m:u.at+g*v,y=u.horizontal?u.at+g*v:m;mp(d,y,i,.4)||l(d,y,.55+a()*.25)}}const p=(u,m,v)=>Math.abs(u-Qt.x)<7+v&&m>40&&m<Qt.z0+6;return{buildings:e.filter(u=>!p(u.x,u.z,u.hx+1)),trees:r.filter(u=>!p(u.x,u.z,1)),roads:i,parks:o}}function i2(n,t,e=9){let i=null,s=1/0;for(const o of Ue){const r=Math.max(0,Math.abs(n-o.x)-o.hx),a=Math.max(0,Math.abs(t-o.z)-o.hz),c=Math.hypot(r,a);c<e&&c<s&&(i=o,s=c)}return i}const F0=9,O0=19,s2=9.5,o2=26,r2=.65,a2=2.5,c2=1.6;class gp{constructor(t,e=20){this.boxes=t,this.cell=e;for(const i of t)for(const s of this.keysFor(i.x-i.hx,i.z-i.hz,i.x+i.hx,i.z+i.hz)){const o=this.cells.get(s);o?o.push(i):this.cells.set(s,[i])}}cells=new Map;keysFor(t,e,i,s){const o=[];for(let r=Math.floor(t/this.cell);r<=Math.floor(i/this.cell);r++)for(let a=Math.floor(e/this.cell);a<=Math.floor(s/this.cell);a++)o.push(`${r},${a}`);return o}near(t,e,i){const s=new Set;for(const o of this.keysFor(t-i,e-i,t+i,e+i))for(const r of this.cells.get(o)??[])s.add(r);return[...s]}get size(){return this.boxes.length}}function l2(n,t,e,i){const s=Math.max(0,Math.abs(n-i.x)-i.hx),o=Math.max(0,Math.abs(t-i.z)-i.hz);return s*s+o*o<e*e}function h2(n,t){return k0(n,t)<a2||dl(n,t)>-.8}function So(n,t,e,i=r2){return h2(n,t)?!0:e.near(n,t,i+1).some(s=>l2(n,t,i,s))}function tr(n,t){return{x:n,z:t,y:kt(n,t),vy:0,heading:Math.PI,grounded:!0,moving:!1,running:!1}}function f2(n){let t=n.forward,e=n.right;const i=Math.hypot(t,e);if(i<.05)return[0,0];i>1&&(t/=i,e/=i);const s=n.run?O0:F0,o=-Math.sin(n.yaw),r=-Math.cos(n.yaw),a=Math.cos(n.yaw),c=-Math.sin(n.yaw);return[(o*t+a*e)*s,(r*t+c*e)*s]}function u2(n,t,e,i,s,o){const r={...n},a=(f,p)=>{if(So(f,p,o))return!1;const u=Math.hypot(f-r.x,p-r.z),m=kt(f,p)-kt(r.x,r.z);return r.grounded&&u>0&&m/u>c2?!1:(r.x=f,r.z=p,!0)},c=t!==0&&a(r.x+t*s,r.z),l=e!==0&&a(r.x,r.z+e*s);r.moving=c||l,Math.hypot(t,e)>.1&&(r.heading=Math.atan2(t,e));const h=kt(r.x,r.z);return i&&r.grounded&&(r.vy=s2,r.grounded=!1),r.grounded?r.y-h>.6?r.grounded=!1:r.y=h:(r.vy-=o2*s,r.y+=r.vy*s,r.y<=h&&(r.y=h,r.vy=0,r.grounded=!0)),r}function d2(n,t,e){const i=t[0]-n.x,s=t[1]-n.z,o=Math.hypot(i,s);if(o<.8)return null;const r=Math.min(e?O0:F0,o*4);return[i/o*r,s/o*r]}const Ef=new Map;function p2(n){const t=String(n);let e=Ef.get(t);return e||Ef.set(t,e=new Xe({vertexColors:!0,side:n})),e}const B0=n=>Ef.get(String(n.side))===n;function Tf(n){return B0(n)?!0:n.type==="MeshLambertMaterial"&&!n.name&&!n.map&&!n.transparent&&!n.flatShading&&!n.vertexColors&&n.alphaTest===0&&!n.emissiveMap&&(n.emissive.getHex()===0||n.emissiveIntensity===0)}function m2(n){return Tf(n)?`plain|${n.side}`:n.type!=="MeshLambertMaterial"||n.name||n.map||n.emissiveMap||n.vertexColors?n.uuid:[n.color.getHex(),n.emissive.getHex(),n.emissiveIntensity,n.side,n.transparent,n.opacity,n.depthWrite,n.flatShading].join("|")}function g2(n){var m,v;let t=0,e=0;for(const{mesh:g}of n.parts){const{position:d}=g.geometry.attributes;t+=d.count,e+=((m=g.geometry.index)==null?void 0:m.count)??d.count}const i=!n.plain&&!!n.material.map,s=new Float32Array(t*3),o=new Float32Array(t*3),r=n.plain?new Float32Array(t*3):null,a=i?new Float32Array(t*2):null,c=t>65535?new Uint32Array(e):new Uint16Array(e),l=new B,h=new ge;let f=0,p=0;for(const{mesh:g,matrix:d}of n.parts){const y=g.geometry,M=y.attributes.position,x=y.attributes.normal;h.getNormalMatrix(d);const T=g.material.color,w=B0(g.material)?y.attributes.color:null;for(let _=0;_<M.count;_++)l.fromBufferAttribute(M,_).applyMatrix4(d).toArray(s,(f+_)*3),l.fromBufferAttribute(x,_).applyMatrix3(h).normalize().toArray(o,(f+_)*3),r&&w?r.set([w.getX(_),w.getY(_),w.getZ(_)],(f+_)*3):r&&T.toArray(r,(f+_)*3),a&&a.set([y.attributes.uv.getX(_),y.attributes.uv.getY(_)],(f+_)*2);const C=d.determinant()<0,L=((v=y.index)==null?void 0:v.count)??M.count;for(let _=0;_<L;_++){const E=C?_-_%3+(2-_%3):_;c[p+_]=f+(y.index?y.index.getX(E):E)}f+=M.count,p+=L}const u=new tn;return u.setAttribute("position",new mn(s,3)),u.setAttribute("normal",new mn(o,3)),r&&u.setAttribute("color",new mn(r,3)),a&&u.setAttribute("uv",new mn(a,2)),u.setIndex(new mn(c,1)),u}const xp=new Map;function Gt(n,{keep:t=[],key:e}={}){const i=new Set(t),s=new Map,o=[],r=(c,l)=>{for(const h of c.children){if(i.has(h))continue;if(!h.visible)throw new Error("bake: a hidden part would be shown for good, keep it instead");h.updateMatrix();const f=l.clone().multiply(h.matrix);r(h,f);const p=h;if(!p.isMesh||h.isInstancedMesh)continue;const u=p.material,m=`${m2(u)}|${p.castShadow}|${p.receiveShadow}|${p.renderOrder}`;let v=s.get(m);v||s.set(m,v={plain:Tf(u),material:Tf(u)?p2(u.side):u,parts:[]}),v.parts.push({mesh:p,matrix:f}),o.push(h)}};r(n,new _e);let a=e?xp.get(e):void 0;a||(a=[...s.values()].map(g2),e&&xp.set(e,a));for(const c of o){if(x2(c,i))throw new Error("bake: a kept part hangs below a merged one");c.removeFromParent()}return[...s.values()].forEach((c,l)=>{const h=c.parts[0].mesh,f=new ae(a[l],c.material);f.castShadow=h.castShadow,f.receiveShadow=h.receiveShadow,f.renderOrder=h.renderOrder,n.add(f)}),H0(n,i),n}function x2(n,t){let e=!1;return n.traverse(i=>e||=t.has(i)),e}function H0(n,t){for(const e of[...n.children])t.has(e)||(H0(e,t),e.type==="Group"&&!e.children.length&&e.removeFromParent())}const Af=540,Rf="#4f46e5",_2={주거:"#f6efe4",상업:"#fde3cc",업무:"#dfe5ff",공공:"#d6f3e4"};function Re(n,t={}){return new Xe({color:n,flatShading:!0,...t})}function Ae(n,t,e=!0){const i=new ae(n,t);return i.castShadow=e,i.receiveShadow=!0,i}function di(n,t,e,i){return n.position.set(t,e,i),n}function V0(n,t,e=0,i=0,s=Af){const o=document.createElement("canvas");o.width=o.height=t;const r=o.getContext("2d"),a=t/(s*2),c=m=>(m-e+s)*a,l=m=>(m-i+s)*a,h=m=>{r.beginPath();for(let v=0;v<=180;v++){const g=v/180*Math.PI*2,d=Ra(g)/ii-m,y=d*Math.cos(g),M=-d*Math.sin(g);v===0?r.moveTo(c(y),l(M)):r.lineTo(c(y),l(M))}r.closePath()};r.fillStyle="#9ed8e6",r.fillRect(0,0,t,t),h(-10),r.fillStyle="#bfe6e6",r.fill(),h(0),r.fillStyle="#f1e3c2",r.fill(),h(9),r.fillStyle="#bfe0a2",r.fill();const f=Ue.find(m=>m.key==="map"),p=r.createRadialGradient(c(f.x),l(f.z),0,c(f.x),l(f.z),110*a);p.addColorStop(0,"#9cc98a"),p.addColorStop(1,"rgba(156, 201, 138, 0)"),r.fillStyle=p,r.fillRect(0,0,t,t),r.fillStyle="#cdeab0";for(const m of n.parks)r.fillRect(c(m.x-m.hx),l(m.z-m.hz),m.hx*2*a,m.hz*2*a);for(const m of n.roads){const v=m.width*a,g=(m.to-m.from)*a,d=m.horizontal?c(m.from):c(m.at)-v/2,y=m.horizontal?l(m.at)-v/2:l(m.from);r.fillStyle="#e7e2d8",m.horizontal?r.fillRect(d,y-2,g,v+4):r.fillRect(d-2,y,v+4,g),r.fillStyle=m.major?"#8d8f99":"#a3a5ad",m.horizontal?r.fillRect(d,y,g,v):r.fillRect(d,y,v,g),m.major&&(r.strokeStyle="#f5f5f4",r.lineWidth=Math.max(1,a*.25),r.setLineDash([a*3,a*3]),r.beginPath(),m.horizontal?(r.moveTo(c(m.from),l(m.at)),r.lineTo(c(m.to),l(m.at))):(r.moveTo(c(m.at),l(m.from)),r.lineTo(c(m.at),l(m.to))),r.stroke(),r.setLineDash([]))}const u="#f1eee8";r.lineCap="round";for(const[m,v]of[[5.2,"#ddd7cc"],[4,u]]){r.strokeStyle=v,r.lineWidth=a*m;for(const g of[...Ue.map(d=>d.door),[Qt.x,Qt.z0+2]])r.beginPath(),r.moveTo(c(0),l(0)),r.lineTo(c(g[0]),l(g[1])),r.stroke()}for(const m of Ue)r.fillStyle="#ddd7cc",r.fillRect(c(m.x-m.hx-3.6),l(m.z-m.hz-3.6),(m.hx+3.6)*2*a,(m.hz+3.6)*2*a),r.fillStyle=u,r.fillRect(c(m.x-m.hx-3),l(m.z-m.hz-3),(m.hx+3)*2*a,(m.hz+3)*2*a);r.fillStyle="#ddd7cc",r.beginPath(),r.arc(c(0),l(0),(ji+.6)*a,0,Math.PI*2),r.fill(),r.fillStyle=u,r.beginPath(),r.arc(c(0),l(0),ji*a,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(79, 70, 229, 0.35)",r.lineWidth=a*.35;for(const m of[ji*.62,ji-1.4])r.beginPath(),r.arc(c(0),l(0),m*a,0,Math.PI*2),r.stroke();r.fillStyle="rgba(79, 70, 229, 0.22)";for(let m=0;m<4;m++){const v=m*Math.PI/2,g=ji-1.4;r.beginPath(),r.moveTo(c(Math.cos(v)*g),l(Math.sin(v)*g)),r.lineTo(c(Math.cos(v+.5)*5.5),l(Math.sin(v+.5)*5.5)),r.lineTo(c(Math.cos(v-.5)*5.5),l(Math.sin(v-.5)*5.5)),r.closePath(),r.fill()}return o}function v2(n,t){const i=new fn(Af*2,Af*2,360,360);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,lu(s.getX(a),s.getZ(a)));i.computeVertexNormals();const o=new $n(V0(n,2048));o.colorSpace=Je,o.anisotropy=t;const r=new ae(i,new Xe({map:o}));return r.receiveShadow=!0,r.name="ground",r}const _h=115;function y2(n,t,e){const i=new fn(_h*2,_h*2,92,92);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,kt(s.getX(a),s.getZ(a))+.05);i.computeVertexNormals();const o=new $n(V0(n,e,0,0,_h));o.colorSpace=Je,o.anisotropy=t;const r=new ae(i,new Xe({map:o,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return r.receiveShadow=!0,r.name="campus",r}function M2(n){const t=new st;t.name="buildings";const e=n.buildings.length,i=new rn(new Mt(1,1,1).translate(0,.5,0),Re("#ffffff"),e),s=new rn(new Mt(1,1,1).translate(0,.5,0),Re("#ffffff"),e),o=new _e,r=new Jt;n.buildings.forEach((a,c)=>{o.makeScale(a.hx*2,a.height,a.hz*2).setPosition(a.x,a.base,a.z),i.setMatrixAt(c,o),r.set(_2[a.use]??"#f4f4f5"),i.setColorAt(c,r),o.makeScale(a.hx*2+.35,.35,a.hz*2+.35).setPosition(a.x,a.base+a.height,a.z),s.setMatrixAt(c,o),s.setColorAt(c,r.multiplyScalar(.86))});for(const a of[i,s])a.castShadow=!0,a.receiveShadow=!0,t.add(a);return t}function S2(n){const t=new st,e=n.trees,i=e.filter(m=>m.kind===0),s=e.filter(m=>m.kind===1),o=new rn(new Ct(.18,.26,1.4,5).translate(0,.7,0),Re("#9a7458"),e.length),r=new rn(new sn(1.25,3,7).translate(0,2.7,0),Re("#ffffff"),i.length),a=new rn(new Io(1.25,0).translate(0,2.3,0),Re("#ffffff"),s.length),c=new _e,l=new vs,h=new B,f=new B,p=new Jt,u=["#6fb36a","#5ea860","#86c27a","#4f9a5c","#9ccc7e"];e.forEach((m,v)=>{l.setFromAxisAngle(new B(0,1,0),(m.x*13+m.z*7)%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),o.setMatrixAt(v,c)}),i.forEach((m,v)=>{l.setFromAxisAngle(new B(0,1,0),m.x*5%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),r.setMatrixAt(v,c),r.setColorAt(v,p.set(u[v%u.length]))}),s.forEach((m,v)=>{l.setFromAxisAngle(new B(0,1,0),m.z*5%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.set(m.scale,m.scale*.9,m.scale)),a.setMatrixAt(v,c),a.setColorAt(v,p.set(u[(v+2)%u.length]))});for(const m of[o,r,a])m.castShadow=!0,m.receiveShadow=!0,t.add(m);return t}function b2(){const n=new st,t=new Xe({color:"#ffffff",flatShading:!0,transparent:!0,opacity:.94}),e=new Io(1,1);for(let i=0;i<16;i++){const s=new st,o=4+i%3;for(let c=0;c<o;c++){const l=new ae(e,t),h=5+(i*7+c*3)%5;l.scale.set(h*1.3,h*.75,h),l.position.set(c*6-o*3,c*5%3*1.5,c*7%5-2),s.add(l)}const r=i/16*Math.PI*2,a=140+i*53%260;s.position.set(Math.cos(r)*a,70+i*17%35,Math.sin(r)*a),n.add(s)}for(const i of[...n.children])Gt(i);return n.update=(i,s)=>{for(const o of n.children)o.position.x+=s*2.2,o.position.x>520&&(o.position.x=-520)},n}function w2(n){var s;const t=document.createElement("canvas");t.width=640,t.height=144;const e=new $n(t);e.colorSpace=Je,e.anisotropy=4;const i=()=>{const o=t.getContext("2d");o.clearRect(0,0,t.width,t.height),o.fillStyle="#ffffff",o.beginPath(),o.roundRect(4,4,t.width-8,t.height-8,30),o.fill(),o.lineWidth=6,o.strokeStyle="#e4e4e7",o.stroke(),o.fillStyle=Rf,o.beginPath(),o.arc(78,72,42,0,Math.PI*2),o.fill(),o.fillStyle="#ffffff",o.font="700 50px 'Pretendard Variable', Pretendard, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(String(n.no),78,75),o.fillStyle="#18181b",o.textAlign="left",o.font="800 60px 'Pretendard Variable', Pretendard, sans-serif",o.fillText(n.place.replace(b("언덕 위 "),""),140,76),e.needsUpdate=!0};return i(),(s=document.fonts)==null||s.ready.then(i).catch(()=>{}),e}function Ca(n,t,e,i={}){const s=new ae(new fn(7,1.575),new nn({map:w2(t),transparent:!0}));s.position.set(0,i.signY??4,(i.signZ??e)+.08),n.add(s),i.door&&(n.add(di(Ae(new Mt(2.4,2.8,.3),Re(i.door),!1),0,1.4,e)),n.add(di(Ae(new Mt(3.2,.25,1.4),Re("#d4d4d8"),!1),0,3,e+.6)));const o=new Xe({color:"#c7d2fe",emissive:"#818cf8",emissiveIntensity:.25});for(const r of i.windows??[])for(let a=-t.hx+1.8;a<=t.hx-1.8+.01;a+=2.6)Math.abs(a)<2.2&&r<5||n.add(di(Ae(new Mt(1.5,1.1,.2),o,!1),a,r,e))}function pu(n,t,e="#f4f2fb"){return Ae(new Mt(n.hx*2,t,n.hz*2).translate(0,t/2,0),Re(e))}function E2(n){const t=new st;t.add(pu(n,9,"#383d52")),Ca(t,n,n.hz,{door:"#a5b4fc",signY:3.9});const e=Ae(new Mt(n.hx*2+.1,1.6,n.hz*2+.1).translate(0,6.2,0),new Xe({color:"#6366f1",emissive:"#4f46e5",emissiveIntensity:.9}),!1);t.add(e);const i=Ae(new Zt(2,12,8,0,Math.PI*2,0,Math.PI/2.4),Re("#e4e4e7"));i.rotation.x=Math.PI*.75,i.position.set(n.hx-4,10.5,-n.hz+3),t.add(i),t.add(di(Ae(new Ct(.2,.2,2),Re("#a1a1aa")),n.hx-4,9.8,-n.hz+3));const s=new st;s.position.set(-n.hx-7,0,6);const o=Re("#e9d8b4");for(const[a,c,l,h]of[[12,.6,0,-4],[12,.6,0,4],[.6,8,-6,0],[.6,8,6,0]])s.add(di(Ae(new Mt(a,.9,c),o),l,.45,h));return s.add(di(Ae(new Mt(11.4,.1,7.4),Re("#5b4636"),!1),0,.12,0)),["#ef4444","#f59e0b","#3b82f6","#10b981","#a855f7","#64748b"].forEach((a,c)=>{const l=Ae(new Ct(.32,.32,13,10),Re(a));l.rotation.z=Math.PI/2,l.position.set(0,.45+c%2*.2,-3+c*1.2),s.add(l)}),t.add(s),Gt(t,{keep:[e,i]}),t.update=a=>{e.material.emissiveIntensity=.75+Math.sin(a*2.4)*.2,i.rotation.y=a*.4},t}function T2(n){const t=new st;t.add(pu(n,6.5,"#f0fdf4")),Ca(t,n,n.hz,{door:"#10b981",windows:[1.6,5.4]}),t.add(di(Ae(new Mt(n.hx*2+.6,.6,n.hz*2+.6),Re("#d9d5ee")),0,6.8,0));const e=new st,i=new Xe({color:"#10b981",emissive:"#059669",emissiveIntensity:.35}),s=Ae(new Mt(1.2,3.2,.8),i);s.position.set(-1.1,1.4,0),s.rotation.z=Math.PI/4;const o=Ae(new Mt(1.2,6,.8),i);o.position.set(1.4,2.5,0),o.rotation.z=-Math.PI/6,e.add(s,o),e.position.set(0,7.2,0),t.add(e);const r=Ae(new Mt(2.6,.7,16),Re("#3f3f46"));r.position.set(n.hx+3.4,.35,0),t.add(r);const a=[],c=new Ct(.9,.9,.9,6);for(let l=0;l<5;l++){const h=Ae(c,Re("#f97316"));h.position.set(n.hx+3.4,1.2,-7+l*3.5),t.add(h),a.push(h)}return Gt(e),Gt(t,{keep:[e,...a]}),t.update=l=>{e.rotation.y=Math.sin(l*.8)*.4,a.forEach((h,f)=>{const p=((l*2.2+f*3.5)%17.5+17.5)%17.5-8.75;h.position.z=p;const u=p>0;h.rotation.z=u?0:.6,h.material.color.set(u?"#10b981":"#f97316")})},t}function A2(n){const t=new st;t.add(pu(n,6,"#eef0f7")),Ca(t,n,n.hz,{door:"#4f46e5",windows:[1.6]});const e=new Ta([new Et(0,0),new Et(5,0),new Et(5,2.6)]),i=new Aa(e,{depth:n.hz*2,bevelEnabled:!1}).translate(0,0,-n.hz);for(let l=0;l<4;l++)t.add(di(Ae(i,Re("#c7cbe0")),-n.hx+l*5,6,0));const s=Ae(new Ct(1.1,1.4,9,10),Re("#4f46e5"));s.position.set(n.hx-3,10,-n.hz+3),t.add(s),Gt(t);const o=["#818cf8","#a5b4fc","#6366f1","#c7d2fe"],r=14,a=new rn(new Mt(1.5,.18,1.5),Re("#ffffff"),r);a.receiveShadow=!0,a.frustumCulled=!1;for(let l=0;l<r;l++)a.setColorAt(l,new Jt(o[l%o.length]));t.add(a);const c=new vn;return t.update=l=>{for(let h=0;h<r;h++){const f=((l*.35+h/r)%1+1)%1;c.position.set(n.hx-3+Math.sin(h*2.1+f*3)*f*3,15+f*16,-n.hz+3+Math.cos(h*1.3)*f*3),c.rotation.set(f*2+h,f*3,0),c.scale.setScalar(1-f*.6),c.updateMatrix(),a.setMatrixAt(h,c.matrix)}a.instanceMatrix.needsUpdate=!0},t}function R2(n){const t=new st;t.add(di(Ae(new Mt(n.hx*2+2,.8,n.hz*2+2),Re("#e7e2d8")),0,.4,0)),t.add(di(Ae(new Mt(n.hx*2-3,6.5,n.hz*2-3),Re("#faf7f0")),0,4,-.8)),Ca(t,n,n.hz-2.3,{door:"#7c6a58",signY:4.6,signZ:n.hz});for(let c=0;c<6;c++){if(c===2||c===3)continue;const l=Ae(new Ct(.45,.5,6.2,10),Re("#ffffff"));l.position.set(-n.hx+2+c*((n.hx*2-4)/5),3.9,n.hz-.6),t.add(l)}const e=Ae(new Ct(.01,n.hx+1.6,3,4,1).rotateY(Math.PI/4).scale(1,1,(n.hz+1.6)/(n.hx+1.6)),Re("#d9d5ee"));e.position.set(0,8.5,0),t.add(e);const i=new st,s=new Xe({color:"#4f46e5",emissive:"#4338ca",emissiveIntensity:.25}),o=Re("#a5b4fc"),r=Re("#d4d4d8"),a=[[0,6,!0],[-2.6,3.6,!0],[2.6,3.6,!0],[-3.6,1.2,!1],[-1.6,1.2,!1],[1.6,1.2,!1],[3.6,1.2,!1]];for(const[c,l,h]of a)i.add(di(Ae(new Mt(h?1.6:1.1,.7,.7),h?s:o),c,l,0));for(const[c,l]of[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]){const h=new B(a[c][0],a[c][1],0),f=new B(a[l][0],a[l][1],0),p=h.distanceTo(f),u=Ae(new Ct(.08,.08,p,5),r,!1);u.position.copy(h.clone().add(f).multiplyScalar(.5)),u.quaternion.setFromUnitVectors(new B(0,1,0),f.clone().sub(h).normalize()),i.add(u)}return Gt(i),i.position.set(n.hx+5,.8,n.hz-1),t.add(i),Gt(t,{keep:[i]}),t.update=c=>{i.rotation.y=Math.sin(c*.5)*.6},t}function C2(n){const t=new st,e=Ae(new Ct(.7,1.3,16,10),Re("#f4f2fb"));e.position.y=8,t.add(e);const i=Ae(new Ct(3.2,2.6,1.2,16),Re("#4f46e5"));i.position.y=16.2,t.add(i);const s=Ae(new qn(3.1,.12,6,24),Re("#e4e4e7"));s.rotation.x=Math.PI/2,s.position.y=17.4,t.add(s);const o=Ae(new Zt(1.7,16,12),new Xe({color:"#a5b4fc",wireframe:!1}));o.position.y=19;const r=new d0(new Zx(new Zt(1.75,10,8)),new iu({color:"#4338ca"}));o.add(r),t.add(o);const a=Ae(new Ct(.25,.35,2.2,8),Re("#3f3f46"));a.rotation.z=Math.PI/2.6,a.position.set(-5,1.4,4);const c=new st;Ca(c,n,0,{signY:2.6});for(const l of[-2.6,2.6])c.add(di(Ae(new Ct(.12,.12,2.2,6),Re("#a1a1aa")),l,1.1,-.05));return c.position.set(-1.5,0,8.5),c.rotation.y=-Math.PI/4,t.add(c),t.add(a,di(Ae(new Ct(.08,.08,1.4,5),Re("#71717a")),-5,.7,4)),Gt(t,{keep:[o]}),t.update=l=>{o.rotation.y=l*.5},t}function P2(){const n={twin:E2,qa:T2,api:A2,sql:R2,map:C2};return Ue.map(t=>{const e=n[t.key](t);return e.position.set(t.x,kt(t.x,t.z)-.15,t.z),t.key!=="map"&&t.z>0&&(e.rotation.y=Math.PI),e.name=`landmark-${t.key}`,e})}function I2(){const n=new st,t=kt(0,0),e=Ae(new Ct(4.2,4.6,.8,24),Re("#e7e2d8"));e.position.set(0,t+.4,0);const i=Ae(new Ct(3.7,3.7,.2,24),new Xe({color:"#8fd0ea"}),!1);i.position.set(0,t+.75,0);const s=new st,o=Ae(new Zt(1.1,16,12),Re(Rf));o.position.y=2.6;const r=Ae(new sn(.8,1.8,16).rotateX(Math.PI),Re(Rf));r.position.y=1.4;const a=Ae(new Zt(.42,12,8),Re("#ffffff"),!1);a.position.set(0,2.6,.85),s.add(o,r,a),s.position.set(0,t+.6,0),n.add(e,i,s);for(let c=0;c<6;c++){const l=c/6*Math.PI*2,h=Ae(new Mt(2.6,.5,.9),Re("#b08a6a"));h.position.set(Math.cos(l)*11,kt(Math.cos(l)*11,Math.sin(l)*11)+.45,Math.sin(l)*11),h.rotation.y=-l+Math.PI/2,n.add(h)}return Gt(s),Gt(n,{keep:[s]}),n.update=c=>{s.position.y=t+.8+Math.sin(c*1.6)*.25,s.rotation.y=c*.6},n}function L2(n,t){const e=new hx;e.background=new Jt("#d4eaf7"),e.fog=new eu("#d4eaf7",280,1e3);const i=new Qx("#ffffff","#a9c99a",1.9);e.add(i);const s=new n_("#fff6e8",2.4);s.position.set(60,110,40),s.castShadow=!t.lowPower,s.shadow.mapSize.set(2048,2048);const o=s.shadow.camera;o.left=-70,o.right=70,o.top=70,o.bottom=-70,o.near=10,o.far=320,s.shadow.bias=-6e-4,s.shadow.normalBias=.04,e.add(s,s.target);const r=v2(n,t.anisotropy);e.add(r,y2(n,t.anisotropy,t.lowPower?1024:2048));const a=new ae(new fn(6e3,6e3).rotateX(-Math.PI/2),new Rr({color:"#7cc6e2",shininess:80,specular:"#ffffff",transparent:!0,opacity:.82}));a.position.y=We,e.add(a),e.add(M2(n)),e.add(S2(n));const c=[],l=b2();e.add(l),c.push(l);const h=I2();e.add(h),c.push(h);for(const f of P2())f.name="landmark",e.add(f),c.push(f);return{scene:e,ground:r,sun:s,hemi:i,sea:a,animated:c}}const Cf=8,Pf=5.5,D2=.35,Ni=535;function U2(n,t,e,i){const s=i[0]-e[0],o=i[1]-e[1],r=Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*o)/(s*s+o*o)));return Math.hypot(n-(e[0]+r*s),t-(e[1]+r*o))}function N2(n=20261218){const t=[],e=(x,T,w)=>t.push({x,z:T,hx:Cf,hz:Pf,facing:w,tint:t.length%3});for(const x of[-78,-52,-26,26,52,78])e(x,592,1);for(const x of[-78,-52,-26,26,52,78])e(x,618,-1);for(const x of[26,52,78])e(x,667,1);for(const x of[-52,-26,26,52,78])e(x,693,-1);e(-30,560,-1),e(30,560,-1);const i=[],s=(x,T,w)=>i.push({x:(x+T)/2,z:w,hx:(T-x)/2,hz:D2});for(const x of t){const T=x.z+x.facing*(x.hz+2.2);s(x.x-x.hx-1,x.x-2,T),s(x.x+2,x.x+x.hx+1,T),s(x.x-x.hx-1,x.x+x.hx+1,x.z-x.facing*(x.hz+1.5))}const o={x:0,z:Ni,opening:3.2,width:9};s(o.width,50,Ni),s(-50,-o.width,Ni);const r=[{x:(o.opening+o.width)/2,z:Ni,hx:(o.width-o.opening)/2,hz:1.2},{x:-(o.opening+o.width)/2,z:Ni,hx:(o.width-o.opening)/2,hz:1.2}],a={x:-36,z:664,hx:4.5,hz:4.5},c=[{x:4.8,z:552},{x:-4.8,z:578},{x:39,z:608.5},{x:-39,z:601.5},{x:4.8,z:640},{x:-4.8,z:700},{x:39,z:676.5},{x:-4.8,z:735}],l=[{x:65,z:620,hx:2,hz:1.5},{x:-65,z:620,hx:2,hz:1.5},{x:65,z:594,hx:2,hz:1.5}],h=[{x:-13,z:526},{x:13,z:526},{x:_n.x-3,z:_n.z+2},{x:_n.x+3,z:_n.z-1},{x:_n.x,z:_n.z+4}],f={x:13,z:590},p={x:0,z:590,r:14},u=[{a:[0,528],b:[0,748],width:7},{a:[-96,605],b:[96,605],width:7},{a:[-40,680],b:[100,680],width:7},{a:[0,748],b:[_n.x,_n.z],width:4}],m=[...t.map(x=>({x:x.x,z:x.z,hx:x.hx+.5,hz:x.hz+.5})),...i,...r,a,...l,...c.map(x=>({x:x.x,z:x.z,hx:.25,hz:.25})),...h.map(x=>({x:x.x,z:x.z,hx:.2,hz:.2})),{x:f.x,z:f.z,hx:1,hz:1}],v=fl(n+31),g=(x,T,w)=>_s(x,T)<4||dl(x,T)>-3||u.some(C=>U2(x,T,C.a,C.b)<C.width/2+w)||Math.hypot(x-p.x,T-p.z)<p.r+w||m.some(C=>Math.abs(x-C.x)<C.hx+w+1&&Math.abs(T-C.z)<C.hz+w+1)||Math.abs(x)<12&&T<Ni+4,d=[],y=[];for(let x=0;x<700&&d.length<150;x++){const T=x%2===0,w=v()*Math.PI*2,C=T?Math.sqrt(v())*52:95+v()*55,L=T?_n.x+Math.cos(w)*C:Wn.x+Math.cos(w)*C,_=T?_n.z+Math.sin(w)*C:Wn.z+Math.sin(w)*C;g(L,_,1.5)||d.push({x:L,z:_,y:Ma(L,_),scale:.8+v()*.6,kind:0})}const M=[[-80,645],[-45,648],[-82,684],[-62,686],[-30,648],[92,600],[-92,612],[96,686],[18,742],[-18,742],[44,640],[-44,632]];for(const[x,T]of M)g(x,T,.8)||y.push({x,z:T,y:Ma(x,T),scale:.9+v()*.3,kind:1});return m.push(...[...d,...y].map(x=>({x:x.x,z:x.z,hx:.35*x.scale,hz:.35*x.scale}))),{houses:t,walls:i,gate:o,pavilion:a,lanterns:c,jars:l,sotdae:h,bigTree:f,yard:p,lanes:u,pines:d,cherries:y,colliders:m}}const _o=[{id:"guide",name:b("안내 로봇 또롱"),x:9,z:22,heading:Math.PI,look:6,lines:[b("어서 와요! 이 섬에는 프로젝트 건물 5곳이 있어요."),b("길바닥에 반짝이는 엽전 30개가 숨어 있어요. 🪙"),b("스쿠터 옆에서 E 를 누르면 탈 수 있어요. 🛴"),b("남쪽 산책로 끝 돌다리를 건너면 한옥 마을이에요.")]},{id:"tile",name:b("타일 공장 반장"),x:-36,z:31,heading:Math.PI/2,look:5,lines:[b("타일 상자가 잔뜩 쌓였어요. 📦"),b("옆의 노란 표시에서 E 를 누르면 배달 미션이 시작돼요."),b("언덕 위 전망대까지 90초! 스쿠터를 타면 금방이에요.")]},{id:"qa",name:b("검수 고양이 냥검"),x:67,z:-31,heading:-Math.PI/2,look:3,lines:[b("큰일이에요, 도형이 꼬였어요! 🧩"),b("주황색으로 빙글빙글 도는 도형 5개를 찾아 주세요."),b("미니맵의 노란 길을 따라가면 가장 가까운 곳이 보여요.")]},{id:"fisher",name:b("낚시 할아버지"),x:11,z:388,heading:Math.PI/2,look:2,lines:[b("허허, 이 돌다리를 건너면 한옥 마을이라네."),b("마을 뒷산에는 솟대가 있지. 새가 마을을 지켜 준다네.")]},{id:"gate",name:b("문지기 달이"),x:-8,z:550,heading:Math.PI,look:0,lines:[b("한옥 마을에 온 걸 환영해요! 🏯"),b("해가 지면 청사초롱을 켜 줄래요? 옆의 표시에서 E 를 눌러요."),b("밤에는 등불 덕분에 길이 환하답니다. 🏮")]},{id:"poet",name:b("정자 선비"),x:-36,z:674,heading:0,look:1,lines:[b("연못에 연꽃이 피었구려. 🪷"),b("정자에 앉아 바람을 맞으면 시가 절로 나온다오.")]},{id:"kid",name:b("마을 꼬마 별이"),x:-9,z:597,heading:Math.PI/2,look:4,lines:[b("느티나무 아래에서 춤춰 볼래? 2번 키를 눌러 봐! 💃"),b("1번 키를 누르면 손을 흔들 수 있어. 👋")]}],G0=3.4;function z2(n,t){let e=null,i=G0;for(const s of _o){const o=Math.hypot(s.x-n,s.z-t);o<i&&(e=s,i=o)}return e}function _p(n,t,e=!0){const i=n.trees.map(o=>({x:o.x,z:o.z,hx:.3*o.scale,hz:.3*o.scale})),s=e?_o.map(o=>({x:o.x,z:o.z,hx:.55,hz:.55})):[];return[...n.buildings,...Ue,...i,...t.colliders,...s]}function vp(n,t,e,i){const s=_s(n,t)>0||t>Qt.z1,o=_s(e,i)>0||i>Qt.z1;if(Math.abs(n-Qt.x)<Qt.half&&t>=Qt.z0&&t<=Qt.z1)return[[Qt.x,o?Ni+8:Qt.z0-8],[e,i]];if(s===o)return[[e,i]];const a=s?[Qt.x,Ni+8]:[Qt.x,Qt.z0-8],c=s?[Qt.x,Qt.z0-8]:[Qt.x,Ni+8];return[a,c,[e,i]]}const ca=205,k2="#3f4650",mu="#8a5a35",W0="#f6f0e2",gu="#cbbfa8";function ie(n,t={}){return new Xe({color:n,...t})}function De(n,t,e=!0){const i=new ae(n,t);return i.castShadow=e,i.receiveShadow=!0,i}const wi=(n,t)=>Ma(n,t);function F2(n,t){const e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d"),s=t/(ca*2),o=l=>(l-Wn.x+ca)*s,r=l=>(l-Wn.z+ca)*s,a=l=>{i.beginPath();for(let h=0;h<=120;h++){const f=h/120*Math.PI*2,p=hu(f)-l,u=Wn.x+p*Math.cos(f),m=Wn.z-p*Math.sin(f);h===0?i.moveTo(o(u),r(m)):i.lineTo(o(u),r(m))}i.closePath()};i.fillStyle="#9ed8e6",i.fillRect(0,0,t,t),a(-10),i.fillStyle="#bfe6e6",i.fill(),a(0),i.fillStyle="#f1e3c2",i.fill(),a(9),i.fillStyle="#b9dc9c",i.fill();const c=i.createRadialGradient(o(_n.x),r(_n.z),0,o(_n.x),r(_n.z),70*s);c.addColorStop(0,"#86b978"),c.addColorStop(1,"rgba(134, 185, 120, 0)"),i.fillStyle=c,i.fillRect(0,0,t,t),i.lineCap="round";for(const[l,h]of[[1.4,"#cdb68e"],[0,"#e2cfa8"]]){i.strokeStyle=h;for(const f of n.lanes)i.lineWidth=(f.width+l)*s,i.beginPath(),i.moveTo(o(f.a[0]),r(f.a[1])),i.lineTo(o(f.b[0]),r(f.b[1])),i.stroke()}i.fillStyle="#e8d9b8";for(const l of n.houses)i.fillRect(o(l.x-l.hx-1),r(l.z-l.hz-1.5),(l.hx+1)*2*s,(l.hz+3.7)*s*2-4.4*s);i.fillStyle="#dcc79f",i.beginPath(),i.arc(o(n.yard.x),r(n.yard.z),n.yard.r*s,0,Math.PI*2),i.fill(),i.fillStyle="#a89c86",i.beginPath(),i.ellipse(o(He.x),r(He.z),(He.rx+1.2)*s,(He.rz+1.2)*s,0,0,Math.PI*2),i.fill(),i.fillStyle="#6fb7c4",i.beginPath(),i.ellipse(o(He.x),r(He.z),He.rx*s,He.rz*s,0,0,Math.PI*2),i.fill(),i.fillStyle="#d6cdbb";for(let l=520;l<534;l+=3)i.fillRect(o(-2.5),r(l),5*s,1.6*s);return e}function O2(n,t,e){const i=e?150:220,s=new fn(ca*2,ca*2,i,i);s.rotateX(-Math.PI/2),s.translate(Wn.x,0,Wn.z);const o=s.attributes.position;for(let c=0;c<o.count;c++){const l=wi(o.getX(c),o.getZ(c));o.setY(c,l<We?l-.3:l)}s.computeVertexNormals();const r=new $n(F2(n,e?1024:2048));r.colorSpace=Je,r.anisotropy=t;const a=new ae(s,new Xe({map:r}));return a.receiveShadow=!0,a.name="village-ground",a}function pl(n,t,e){const o=new fn(2,2,24,12),r=o.attributes.position;for(let a=0;a<r.count;a++){const c=r.getX(a),l=r.getY(a),h=1-Math.abs(l),f=1-.06*(1-c*c);let p=e*Math.pow(h,1.6)*f;const u=Math.max(0,Math.abs(c)-.72)/.28;p*=1-u*u*.55*h;const m=Math.pow(Math.abs(c),6)*.55+Math.pow(Math.abs(l),6)*.12*Math.pow(Math.abs(c),2);p+=m*e*.32,r.setXYZ(a,c*n,p,-l*t)}return o.computeVertexNormals(),o}function xu(){const n=document.createElement("canvas");n.width=128,n.height=128;const t=n.getContext("2d");t.fillStyle="#555c66",t.fillRect(0,0,128,128);for(let i=0;i<128;i+=16){const s=t.createLinearGradient(i,0,i+16,0);s.addColorStop(0,"#3a4048"),s.addColorStop(.5,"#6b737e"),s.addColorStop(1,"#3a4048"),t.fillStyle=s,t.fillRect(i+1,0,14,128)}const e=new $n(n);return e.colorSpace=Je,e.wrapS=e.wrapT=pa,e.repeat.set(6,3),e}function B2(){const n=document.createElement("canvas");n.width=256,n.height=96;const t=n.getContext("2d");t.fillStyle=W0,t.fillRect(0,0,256,96),t.fillStyle=mu,t.fillRect(0,0,256,7),t.fillRect(0,89,256,7);for(const i of[0,62,125,188,250])t.fillRect(i,0,7,96);for(const i of[72,135,198]){t.fillStyle="#fbf4dc",t.fillRect(i,14,44,70),t.strokeStyle="#9a6a42",t.lineWidth=2,t.strokeRect(i,14,44,70),t.lineWidth=1.2;for(let s=i+7;s<i+44;s+=7.3)t.beginPath(),t.moveTo(s,14),t.lineTo(s,84),t.stroke();for(let s=22;s<84;s+=9)t.beginPath(),t.moveTo(i,s),t.lineTo(i+44,s),t.stroke()}const e=new $n(n);return e.colorSpace=Je,e}function H2(){const n=document.createElement("canvas");n.width=256,n.height=96;const t=n.getContext("2d");t.fillStyle="#000000",t.fillRect(0,0,256,96),t.fillStyle="#ffffff";for(const i of[72,135,198])t.fillRect(i+2,16,40,66);const e=new $n(n);return e.colorSpace=Je,e}function V2(n){const t=new st;t.name="houses";const e=n.houses.length,i=Cf*2-3,s=Pf*2-3,o=ie("#ffffff",{map:B2(),emissiveMap:H2(),emissive:"#ffb347",emissiveIntensity:0}),r=new rn(new Mt(i+1.4,.9,s+1.4).translate(0,.45,0),ie(gu),e),a=new rn(new Mt(i,2.6,s).translate(0,.9+1.3,0),o,e),c=ie("#ffffff",{map:xu(),side:Qe}),l=new rn(pl(Cf+.6,Pf+.8,3.1).translate(0,3.35,0),c,e),h=new rn(new Mt(i-1,.45,.6).translate(0,3.35+3,0),ie("#2f343b"),e),f=new rn(new Ct(.2,.22,2.6,8).translate(0,.9+1.3,0),ie(mu),e*4),p=new _e,u=new _e,m=new Jt,v=["#ffffff","#f4efe6","#ece6da"];n.houses.forEach((g,d)=>{const y=wi(g.x,g.z)-.1;p.makeRotationY(g.facing===1?0:Math.PI).setPosition(g.x,y,g.z),r.setMatrixAt(d,p),a.setMatrixAt(d,p),a.setColorAt(d,m.set(v[g.tint])),l.setMatrixAt(d,p),l.setColorAt(d,m.set(g.tint===1?"#e2e6ea":"#ffffff")),h.setMatrixAt(d,p),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([M,x],T)=>{u.makeTranslation(M*(i/2+.5),0,x*(s/2+.5)),f.setMatrixAt(d*4+T,p.clone().multiply(u))})});for(const g of[r,a,l,h,f])g.castShadow=!0,g.receiveShadow=!0,t.add(g);return{group:t,windows:o}}function G2(n){const t=new st,e=n.walls.length,i=new rn(new Mt(1,1.25,1).translate(0,.62,0),ie("#d9cfbc"),e),s=new rn(new Mt(1,.3,1).translate(0,1.38,0),ie(k2),e),o=new _e;n.walls.forEach((r,a)=>{const c=Math.min(wi(r.x-r.hx,r.z),wi(r.x+r.hx,r.z),wi(r.x,r.z))-.15;o.makeScale(r.hx*2,1,Math.max(.5,r.hz*2)).setPosition(r.x,c,r.z),i.setMatrixAt(a,o),o.makeScale(r.hx*2+.3,1,Math.max(.5,r.hz*2)+.5).setPosition(r.x,c,r.z),s.setMatrixAt(a,o)});for(const r of[i,s])r.castShadow=!0,r.receiveShadow=!0,t.add(r);return t}function W2(n){const t=new st,e=wi(n.gate.x,n.gate.z),i=ie(mu);for(const c of[-1,1]){const l=De(new Mt(.6,4.4,.6),i);l.position.set(c*(n.gate.opening+.3),2.2,0);const h=De(new Mt(n.gate.width-n.gate.opening-.6,2.8,2),ie(W0));h.position.set(c*((n.gate.width+n.gate.opening)/2+.3),1.4,0);const f=De(new Mt(n.gate.opening-.3,3.2,.15),ie("#9b6b43"));f.position.set(c*(n.gate.opening+.25),1.6,1.2),f.rotation.y=c*1.4,f.position.x=c*(n.gate.opening+.05)-c*.1,t.add(l,h,f)}const s=De(new Mt(n.gate.opening*2+1.6,.5,.7),i);s.position.y=4.2;const o=De(pl(n.gate.width+1.2,2.4,1.9),ie("#ffffff",{map:xu(),side:Qe}));o.position.y=4.45;const r=De(new Mt(2.4,.8,.12),ie("#1f2a44"));r.position.set(0,3.55,.42);const a=new ae(new fn(2.2,.7),new nn({map:X2("한옥 마을","#fcd34d","#1f2a44"),transparent:!0}));return a.position.set(0,3.55,.49),t.add(s,o,r,a),Gt(t),t.name="gate",t.position.set(n.gate.x,e-.05,n.gate.z),t}function X2(n,t,e){const i=document.createElement("canvas");i.width=256,i.height=80;const s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,80),s.fillStyle=t,s.font='700 44px Pretendard, "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,42);const o=new $n(i);return o.colorSpace=Je,o}function $2(n){const t=new st,e=n.pavilion,i=wi(e.x,e.z),s=De(new Mt(e.hx*2,.4,e.hz*2),ie("#a87b52"));s.position.y=1;const o=De(new Mt(e.hx*2+.6,.8,e.hz*2+.6),ie(gu));o.position.y=.4,t.add(s,o);for(const l of[-1,1]){for(const f of[-1,1]){const p=De(new Ct(.25,.28,3.4,10),ie("#b4432f"));p.position.set(l*(e.hx-.5),2.9,f*(e.hz-.5)),t.add(p)}const h=De(new Mt(.15,.6,e.hz*2-1),ie("#b4432f"));h.position.set(l*(e.hx-.5),1.5,0),t.add(h)}const r=De(new Mt(e.hx*2,.4,e.hz*2),ie("#2f6b5e"));r.position.y=4.6;const a=De(pl(e.hx+1.8,e.hz+1.8,2.8),ie("#ffffff",{map:xu(),side:Qe}));a.position.y=4.8;const c=De(new Zt(.4,10,8),ie("#2f343b"));return c.position.y=7.6,t.add(r,a,c),Gt(t),t.name="pavilion",t.position.set(e.x,i-.05,e.z),t}function q2(){const n=new st,t=new ae(new ki(1,40).rotateX(-Math.PI/2),new Rr({color:"#5fb2c2",shininess:90,specular:"#ffffff",transparent:!0,opacity:.88}));t.scale.set(He.rx+.2,1,He.rz+.2),t.position.set(He.x,wi(He.x+He.rx+2,He.z)-.35,He.z),t.receiveShadow=!0,n.add(t);const e=new ki(.8,10).rotateX(-Math.PI/2),i=ie("#3f9b4f",{side:Qe}),s=ie("#f9a8d4"),o=[];for(let a=0;a<16;a++){const c=a*2.4,l=.35+a*37%10/16,h=He.x+Math.cos(c)*He.rx*l*.85,f=He.z+Math.sin(c)*He.rz*l*.85;if(dl(h,f)<1.2)continue;const p=new ae(e,i);if(p.position.set(h,t.position.y+.03,f),p.scale.setScalar(.7+a%3*.25),n.add(p),a%3===0){const u=new ae(new Io(.32,0),s);u.position.set(h,t.position.y+.3,f),o.push(u),n.add(u)}}const r=new ae(new qn(3.2,.5,6,18,Math.PI),ie("#d6cdbb"));return r.scale.set(1,.55,2.6),r.position.set(He.x,t.position.y-.1,He.z),r.castShadow=!0,n.add(r),Gt(n,{keep:o}),n.update=a=>o.forEach((c,l)=>c.position.y=t.position.y+.3+Math.sin(a*1.5+l)*.04),n}function Y2(n){const t=new st,e=new Zt(.55,12,10),i=new Ct(.32,.4,.14,12),s=ie("#6b3f22"),o=ie("#4a2a16");for(const r of n.jars){const a=wi(r.x,r.z),c=De(new Mt(r.hx*2,.35,r.hz*2),ie(gu));c.position.set(r.x,a+.1,r.z),t.add(c);for(let l=0;l<5;l++){const h=[1,.8,1.15,.7,.9][l],f=r.x-r.hx+.6+l%3*((r.hx*2-1.2)/2),p=r.z+(l<3?-.5:.55),u=De(e,s);u.scale.set(h,h*1.1,h),u.position.set(f,a+.3+.55*h,p);const m=De(i,o);m.scale.setScalar(h),m.position.set(f,a+.3+1.15*h,p),t.add(u,m)}}return Gt(t)}function j2(n){const t=new st,e=[];for(const i of n.sotdae){const s=wi(i.x,i.z),o=6+(i.x*7+i.z)%3,r=De(new Ct(.1,.14,o,6),ie("#9a7b5c"));r.position.set(i.x,s+o/2,i.z);const a=new st,c=De(new Mo(.18,.5,4,8).rotateX(Math.PI/2),ie("#c9a77c")),l=De(new Zt(.17,8,6),ie("#c9a77c"));l.position.set(0,.12,.42);const h=De(new sn(.06,.2,5).rotateX(Math.PI/2),ie("#e9b949"));h.position.set(0,.1,.6),a.add(c,l,h),a.position.set(i.x,s+o+.15,i.z),a.rotation.y=i.x*3%6.28,e.push(Gt(a)),t.add(r,a)}return Gt(t,{keep:e}),t.update=i=>e.forEach((s,o)=>s.rotation.z=Math.sin(i*.8+o)*.05),t}function Z2(n){const t=new st,e=wi(n.bigTree.x,n.bigTree.z),i=De(new Ct(.7,1.1,5,8),ie("#7a5a3f"));i.position.y=2.5,t.add(i);const s=ie("#5f9f55",{flatShading:!0});s.name="big-tree-leaf";for(const[r,a,c,l]of[[0,7,0,4.2],[2.6,6,1.2,2.8],[-2.4,6.3,-1,3],[.6,8.6,-1.4,2.6],[-1,6,2.4,2.4]]){const h=De(new Io(l,1),s);h.position.set(r,a,c),t.add(h)}const o=De(new qn(1.15,.08,5,18).rotateX(Math.PI/2),ie("#f5e7c6"));return o.position.y=2.2,t.add(o),Gt(t),t.position.set(n.bigTree.x,e-.1,n.bigTree.z),t}function K2(n){const t=new st,e=new _e,i=new vs,s=new B,o=new B,r=new B(0,1,0),a=new rn(new Ct(.18,.3,3.4,6).translate(0,1.7,0),ie("#a4573a"),n.pines.length),c=[new rn(new sn(1.9,1.3,7).translate(.4,3.1,0),ie("#3d7a4a",{flatShading:!0}),n.pines.length),new rn(new sn(1.5,1.2,7).translate(-.3,4,.2),ie("#468a52",{flatShading:!0}),n.pines.length),new rn(new sn(1,1.1,7).translate(.1,4.8,0),ie("#52985c",{flatShading:!0}),n.pines.length)];n.pines.forEach((u,m)=>{i.setFromAxisAngle(r,(u.x*11+u.z*5)%6.28),e.compose(o.set(u.x,u.y-.1,u.z),i,s.setScalar(u.scale)),a.setMatrixAt(m,e);for(const v of c)v.setMatrixAt(m,e)});const l=n.cherries,h=new rn(new Ct(.16,.24,2,6).translate(0,1,0),ie("#6e4b3a"),l.length),f=new rn(new Io(1.6,1).translate(0,2.9,0),ie("#ffffff",{flatShading:!0}),l.length*2),p=new Jt;l.forEach((u,m)=>{i.setFromAxisAngle(r,u.z*3%6.28),e.compose(o.set(u.x,u.y-.1,u.z),i,s.setScalar(u.scale)),h.setMatrixAt(m,e),f.setMatrixAt(m*2,e),f.setColorAt(m*2,p.set("#f9c5d8")),e.compose(o.set(u.x+.9*u.scale,u.y+.5,u.z+.4),i,s.setScalar(u.scale*.65)),f.setMatrixAt(m*2+1,e),f.setColorAt(m*2+1,p.set("#fbd7e4"))});for(const u of[a,...c,h,f])u.castShadow=!0,u.receiveShadow=!0,t.add(u);return t}function J2(n){const t=new st,e=[],i=[],s=Zs(),o=new Ct(.1,.13,3.2,6),r=new Mt(.9,.1,.1),a=new Ct(.36,.36,.42,10),c=new Ct(.36,.3,.4,10),l=[],h=new st;for(const f of n.lanterns){const p=new st,u=wi(f.x,f.z),m=De(o,ie("#6b4a32"));m.position.y=1.6;const v=De(r,ie("#6b4a32"));v.position.set(.4,3.1,0);const g=new st,d=ie("#d33a2c",{emissive:"#ff5a3c",emissiveIntensity:0}),y=ie("#2f5bb7",{emissive:"#5b8cff",emissiveIntensity:0});e.push(d,y);const M=De(a,d,!1);M.position.y=.2;const x=De(c,y,!1);x.position.y=-.2;const T=De(new sn(.08,.35,5),ie("#f59e0b"),!1);T.position.y=-.58,T.rotation.x=Math.PI,g.add(M,x,T),g.position.set(.8,2.6,0);const w=new xs(new Qi({map:s,color:"#ffb36b",transparent:!0,opacity:0,depthWrite:!1,blending:Gn}));w.scale.setScalar(4.5),w.position.set(.8,2.6,0),w.visible=!1,i.push(w),p.add(g,w),p.position.set(f.x,u-.05,f.z),p.rotation.y=f.x>0?0:Math.PI,l.push(g);const C=new st;C.add(m,v),C.position.copy(p.position),C.rotation.copy(p.rotation),h.add(C),t.add(p)}return t.add(Gt(h)),t.update=f=>l.forEach((p,u)=>p.rotation.z=Math.sin(f*1.2+u)*.06),{group:t,mats:e,glows:i}}function Zs(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new $n(n)}function Q2(){const n=new st,t=Qt.z1-Qt.z0,e=40,i=new fn(Qt.half*2,t,2,e);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let h=0;h<s.count;h++){const f=s.getZ(h)+Qt.z0+t/2;s.setXYZ(h,s.getX(h)+Qt.x,Qr(f)+.02,f)}i.computeVertexNormals();const o=(()=>{const h=document.createElement("canvas");h.width=64,h.height=64;const f=h.getContext("2d");f.fillStyle="#d8cfbf",f.fillRect(0,0,64,64),f.strokeStyle="#b9ae99",f.lineWidth=2;for(let u=0;u<=64;u+=16)f.beginPath(),f.moveTo(0,u),f.lineTo(64,u),f.stroke();f.beginPath(),f.moveTo(32,0),f.lineTo(32,64),f.stroke();const p=new $n(f.canvas);return p.colorSpace=Je,p.wrapS=p.wrapT=pa,p.repeat.set(3,40),p})(),r=new ae(i,ie("#ffffff",{map:o}));r.receiveShadow=!0,r.name="bridge-deck",n.add(r);const a=i.clone();a.translate(0,-.9,0),n.add(new ae(a,ie("#a99f8d",{side:Qe})));const c=ie("#cfc5b2"),l=ie("#8c8170");for(const h of[-1,1])for(let f=0;f<e;f++){const p=Qt.z0+f/e*t,u=Qt.z0+(f+1)/e*t,m=Qr(p),v=Qr(u),g=De(new Mt(.5,.9,u-p+.05),c);if(g.position.set(Qt.x+h*(Qt.half-.25),(m+v)/2+.45,(p+u)/2),g.rotation.x=-Math.atan2(v-m,u-p),n.add(g),f%4===0){const d=De(new Mt(.75,1.5,.75),l);d.position.set(Qt.x+h*(Qt.half-.25),m+.75,p),n.add(d)}}for(let h=1;h<8;h++){const f=Qt.z0+h/8*t,p=Qr(f)-.9,u=p+4,m=De(new Mt(Qt.half*1.6,u,2.2),ie("#b7ad9a"));m.position.set(Qt.x,p-u/2,f),n.add(m)}return Gt(n,{keep:[r]})}function tS(){const n=new st,t=[],e=[[-28,455,.4,"#c2410c"],[-36,480,-.3,"#0e7490"],[30,470,2.6,"#a16207"],[44,448,2.9,"#be123c"],[-52,500,.9,"#4d7c0f"]];for(const[i,s,o,r]of e){const a=new st,c=De(new Ct(1.2,.8,5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),ie(r));c.rotation.z=Math.PI,c.scale.set(1,.7,1);const l=De(new Mt(2,.15,.6),ie("#e7d3b0"));l.position.y=.05;const h=De(new Ct(.06,.06,3,5),ie("#6b4a32"));h.position.y=1.5;const f=De(new fn(1.4,2),ie("#fdf6e3",{side:Qe}));f.position.set(0,1.8,.7),f.rotation.y=Math.PI/2,a.add(c,l,h,f),Gt(a),a.position.set(i,We+.1,s),a.rotation.y=o,t.push(a),n.add(a)}return n.update=i=>t.forEach((s,o)=>{s.position.y=We+.1+Math.sin(i*1.3+o*1.7)*.12,s.rotation.z=Math.sin(i*1.1+o)*.05}),n}function eS(n,t){const e=new st;e.name="village";const i=O2(n,t.anisotropy,t.lowPower),s=V2(n),o=J2(n),r=q2(),a=j2(n),c=tS();e.add(i,s.group,G2(n),W2(n),$2(n),r,Y2(n),a,Z2(n),K2(n),o.group,Q2(),c);const l=n.lanterns.map(()=>!1);let h=0;const f=p=>{const u=l[p]?.4+h*1.6:0;o.mats[p*2].emissiveIntensity=u,o.mats[p*2+1].emissiveIntensity=u*.8,o.glows[p].material.opacity=l[p]?h*.85:0,o.glows[p].visible=o.glows[p].material.opacity>.01};return{group:e,ground:i,animated:[r,a,c,o.group],setNight(p){h=p,s.windows.emissiveIntensity=p*1.2,l.forEach((u,m)=>f(m))},setLantern(p,u){l[p]=u,f(p)}}}const X0={hanbok:{top:"#fde68a",bottom:"#f472b6",accent:"#ef4444",skin:"#ffe4cf",hair:"#2b2118"},robot:{top:"#fafafa",bottom:"#d4d4d8",accent:"#4f46e5",skin:"#fafafa",hair:"#1e1b4b"},cat:{top:"#60a5fa",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#fdba74",hair:"#fdba74"}},Hn=[{kind:"hanbok",palette:{top:"#bbf7d0",bottom:"#1d4ed8",accent:"#7c3aed",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"hanbok",palette:{top:"#fbcfe8",bottom:"#7c3aed",accent:"#f59e0b",skin:"#f9d7bf",hair:"#3f2d20"}},{kind:"hanbok",palette:{top:"#ffffff",bottom:"#94a3b8",accent:"#0ea5e9",skin:"#f6d2b8",hair:"#d4d4d8"}},{kind:"cat",palette:{top:"#fca5a5",bottom:"#7f1d1d",accent:"#fef3c7",skin:"#e5e7eb",hair:"#e5e7eb"}},{kind:"cat",palette:{top:"#a7f3d0",bottom:"#065f46",accent:"#fde68a",skin:"#57534e",hair:"#57534e"}},{kind:"hanbok",palette:{top:"#fed7aa",bottom:"#15803d",accent:"#dc2626",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"robot",palette:{top:"#e0f2fe",bottom:"#bae6fd",accent:"#0d9488",skin:"#e0f2fe",hair:"#134e4a"}}],gr={x:0,z:0,far:1/0};function $0(n){const t=n.matrixWorld.elements;return Math.hypot(t[12]-gr.x,t[14]-gr.z)>gr.far}const yp=new Map;function q0(n,t={}){const e=n+JSON.stringify(t);let i=yp.get(e);return i||(i=new Xe({color:n,...t}),yp.set(e,i)),i}function Le(n,t,e=0,i=0,s=0,o){const r=new ae(n,q0(t,o));return r.position.set(e,i,s),r.castShadow=!0,r}const nS=1.72,wn=.62;function Mp(n,t="#1f1a17",e="#fda4af"){for(const s of[-1,1]){const o=Le(new Zt(.09,10,8),t,s*.21,.04,wn-.06);o.scale.set(1,1.25,.6);const r=Le(new Zt(.03,6,5),"#ffffff",s*.21+.03,.08,wn-.01),a=Le(new Zt(.09,10,6),e,s*.36,-.12,wn-.14);a.scale.set(1.3,.7,.4),n.add(o,r,a)}const i=Le(new qn(.06,.018,5,10,Math.PI),"#7c2d12",0,-.14,wn-.03);i.rotation.z=Math.PI,n.add(i)}function Cn(n,t=X0[n]){const e=new st;e.kind=n;const i=new st,s=new st;s.position.y=nS;const o=Le(new Mo(.36,.28,6,14),t.top,0,.98,0);i.add(o);const r=[-.17,.17].map(p=>{const u=new st;u.add(Le(new Mo(.12,.2,4,8),t.bottom,0,-.2,0));const m=Le(new Zt(.15,10,8),n==="robot"?t.accent:"#3f3f46",0,-.4,.05);return m.scale.set(1,.6,1.35),u.add(m),u.position.set(p,.62,0),u}),a=[-1,1].map(p=>{const u=new st;return u.add(Le(new Mo(.1,.26,4,8),t.top,0,-.2,0)),u.add(Le(new Zt(.11,8,6),t.skin,0,-.42,0)),u.position.set(p*.44,1.18,0),u});if(n==="hanbok"){const p=Le(new Ct(.3,.55,.62,16),t.bottom,0,.62,0);i.add(p);const u=Le(new Mt(.08,.34,.05),t.accent,.1,.98,.37);u.rotation.z=.25,i.add(u);const m=["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7"];a.forEach(x=>{m.forEach((T,w)=>x.add(Le(new Ct(.112,.112,.055,10),T,0,-.08-w*.055,0)))});const v=Le(new Zt(wn,22,18),t.skin),g=Le(new Zt(wn+.03,22,14,0,Math.PI*2,0,Math.PI*.55),t.hair);g.rotation.x=-.25;const d=Le(new Zt(wn+.035,18,8,-Math.PI*.42,Math.PI*.84,Math.PI*.18,Math.PI*.18),t.hair),y=Le(new Mo(.1,.4,4,8),t.hair,0,-.35,-.55);y.rotation.x=.4;const M=Le(new Mt(.22,.1,.04),t.accent,0,-.62,-.66);s.add(v,g,d,y,M),Mp(s)}else if(n==="robot"){const p=Le(new Ct(.38,.38,.12,16),t.accent,0,.88,0),u=Le(new Mt(.5,.45,.24),t.accent,0,1.05,-.42);i.add(p,u);const m=Le(new Zt(wn,22,18),t.skin),v=Le(new Zt(wn-.04,22,12,-Math.PI/2.4,Math.PI/1.2,Math.PI/3.4,Math.PI/3),t.hair);v.position.z=.08;const g=q0("#a5b4fc",{emissive:"#818cf8",emissiveIntensity:.9});for(const M of[-1,1]){const x=new ae(new Zt(.09,10,8),g);x.position.set(M*.2,.04,wn-.02),x.scale.set(1,1.3,.5),s.add(x)}const d=Le(new Ct(.03,.03,.4,6),"#71717a",0,wn+.15,0),y=Le(new Zt(.1,10,8),t.accent,0,wn+.38,0,{emissive:t.accent,emissiveIntensity:.6});y.name="bulb";for(const M of[-1,1])s.add(Le(new Ct(.12,.12,.1,12).rotateZ(Math.PI/2),t.accent,M*(wn+.02),0,0));s.add(m,v,d,y)}else{const p=Le(new Ct(.38,.4,.42,14),t.bottom,0,1,0),u=Le(new Mt(.46,.36,.3),"#b45309",0,1.02,-.44),m=Le(new Mt(.06,.8,.06),"#78350f",.1,1.05,.36);m.rotation.z=.6;const v=Le(new qn(.28,.07,6,12,Math.PI*1.2),t.skin,0,.75,-.42);v.rotation.y=Math.PI/2,v.name="tail",i.add(p,u,m,v);const g=Le(new Zt(wn,22,18),t.skin);g.scale.set(1.06,.95,1);const d=Le(new Zt(.2,12,10),"#ffffff",0,-.16,wn-.12);d.scale.set(1.3,.8,.8);const y=Le(new Zt(.05,8,6),"#f472b6",0,-.09,wn+.02);for(const T of[-1,1]){const w=Le(new sn(.18,.32,4),t.skin,T*.36,wn-.02,0);w.rotation.z=-T*.35;const C=Le(new sn(.1,.2,4),"#fda4af",T*.36,wn-.04,.07);C.rotation.z=-T*.35,s.add(w,C)}const M=Le(new Zt(wn+.03,20,10,0,Math.PI*2,0,Math.PI*.32),t.top),x=Le(new Ct(.34,.34,.04,16,1,!1,-Math.PI/2,Math.PI),t.top,0,.44,.32);s.add(g,d,y,M,x),Mp(s,"#1f1a17","#fecdd3")}const c=s.getObjectByName("bulb"),l=i.getObjectByName("tail"),h=`${n}|${Object.values(t).join()}`;Gt(i,{keep:l?[l]:[],key:`${h}|body`}),Gt(s,{keep:c?[c]:[],key:`${h}|head`}),r.forEach(p=>Gt(p,{key:`${h}|leg`})),a.forEach(p=>Gt(p,{key:`${h}|arm`})),i.add(s),e.head=s;const f=new st;return f.add(i,...r,...a),e.add(f),e.animate=(p,u)=>{if(f.visible=!$0(e),!f.visible)return;const m=Math.min(1,u.speed/9),v=7+u.speed*.5;let g=u.grounded?Math.sin(p*v)*.75*m:.4,d=-g*.8,y=g*.8,M=0,x=0,T=u.grounded?Math.abs(Math.sin(p*v))*.1*m:0,w=0;u.riding?(g=0,r[0].rotation.x=r[1].rotation.x=-.25,d=y=-1.1,T=Math.sin(p*18)*.015*Math.min(1,u.speed/10)):(r[0].rotation.x=g,r[1].rotation.x=-g),u.emote===1&&u.speed<.5?(y=Math.PI*.95,x=.75+Math.sin(p*10)*.3):u.emote===2&&u.speed<.5?(w=p*5,d=Math.PI*.85+Math.sin(p*8)*.3,y=Math.PI*.85-Math.sin(p*8)*.3,T=Math.abs(Math.sin(p*8))*.25):u.speed<.3&&u.grounded&&!u.riding&&(s.rotation.y=Math.sin(p*.7)*.35,T=Math.sin(p*2.2)*.025),(u.speed>=.3||u.emote)&&(s.rotation.y*=.85),a[0].rotation.x=d,a[1].rotation.x=y,a[0].rotation.z=M,a[1].rotation.z=x,i.position.y=T,f.rotation.y=w,s.rotation.z=u.grounded?Math.sin(p*v*.5)*.05*m:0;const C=u.landed<.18?Math.sin(u.landed/.18*Math.PI)*.22:0,L=u.grounded?0:.08;e.scale.set(1+C*.6,1-C+L,1+C*.6),c&&c.scale.setScalar(1+Math.sin(p*5)*.15),l&&(l.rotation.z=Math.sin(p*3)*.3)},e}const Vi={max:30,accel:20,brake:42,drag:1.4,turn:2.3,radius:1.05,maxSlope:.9,reach:3.2};function iS(n,t,e,i=0){return{id:n,x:t,z:e,y:kt(t,e),heading:i,speed:0,bumped:!1}}function sS(n,t,e,i){const s={...n,bumped:!1},o=Math.max(-1,Math.min(1,t.throttle));o>0?s.speed=s.speed<0?vh(s.speed,0,Vi.brake*e):Math.min(Vi.max,s.speed+Vi.accel*o*e):o<0?s.speed=s.speed>0?vh(s.speed,0,Vi.brake*e):Math.max(-7,s.speed+Vi.accel*.6*o*e):s.speed=vh(s.speed,0,(Vi.drag+Math.abs(s.speed)*.05)*e*4);const r=Math.min(1,Math.abs(s.speed)/6)*Math.sign(s.speed);s.heading-=Math.max(-1,Math.min(1,t.steer))*Vi.turn*r*e;const a=Math.sin(s.heading)*s.speed*e,c=Math.cos(s.heading)*s.speed*e,l=(h,f)=>{if(So(h,f,i,Vi.radius))return!1;const p=Math.hypot(h-s.x,f-s.z),u=kt(h,f)-kt(s.x,s.z);return!(p>0&&u/p>Vi.maxSlope)};return(a!==0||c!==0)&&(l(s.x+a,s.z+c)?(s.x+=a,s.z+=c):Math.abs(a)>Math.abs(c)*.35&&l(s.x+a,s.z)?(s.x+=a,s.speed*=.9):Math.abs(c)>Math.abs(a)*.35&&l(s.x,s.z+c)?(s.z+=c,s.speed*=.9):(s.speed*=-.25,s.bumped=!0)),s.y=kt(s.x,s.z),s}function vh(n,t,e){return n>t?Math.max(t,n-e):Math.min(t,n+e)}function oS(n,t,e,i=Vi.reach){let s=null,o=i;for(const r of n){const a=Math.hypot(r.x-t,r.z-e);a<o&&(s=r,o=a)}return s}function rS(n,t){const e=Math.cos(n.heading),i=-Math.sin(n.heading);return[[n.x+e*1.8,n.z+i*1.8],[n.x-e*1.8,n.z-i*1.8],[n.x-Math.sin(n.heading)*2.2,n.z-Math.cos(n.heading)*2.2]].find(([o,r])=>!So(o,r,t))??[n.x,n.z]}const aS=[[-7,30,0],[-64,44,Math.PI/2],[44,-26,-Math.PI/2],[-10,560,Math.PI]],la=30,cS=1.7;function lS(n,t,e=20261218){const i=fl(e+101),s=[];for(let c=0;c<6;c++){const l=c/6*Math.PI*2+.3;s.push([Math.cos(l)*(ji-3),Math.sin(l)*(ji-3)])}for(const c of Ue){const[l,h]=c.door;s.push([l*.55,h*.55])}for(const c of[120,220,330])s.push([2.5,c]);for(const c of[.3,.55,.8])s.push([0,Qt.z0+(Qt.z1-Qt.z0)*c]);const o=Ue.find(c=>c.key==="map");s.push([o.door[0]-6,o.door[1]+6]);for(const c of n.lanes)for(const l of[.2,.5,.85])s.push([c.a[0]+(c.b[0]-c.a[0])*l+1.5,c.a[1]+(c.b[1]-c.a[1])*l+1.5]);s.push([_n.x-6,_n.z-2]),s.push([n.yard.x-6,n.yard.z+6]);const r=[],a=(c,l)=>r.every(h=>Math.hypot(h.x-c,h.z-l)>6);for(const[c,l]of s){if(r.length>=la)break;for(let h=0;h<24;h++){const f=h===0?0:1+h*.4,p=i()*Math.PI*2,u=c+Math.cos(p)*f,m=l+Math.sin(p)*f;if(t(u,m)&&a(u,m)){r.push({x:u,z:m});break}}}for(let c=0;r.length<la&&c<4e3;c++){const l=c%3===0,h=i()*Math.PI*2,f=l?40+i()*100:150+i()*260,p=(l?Wn.x:0)+Math.cos(h)*f,u=(l?Wn.z:0)+Math.sin(h)*f;k0(p,u)>6&&t(p,u)&&a(p,u)&&r.push({x:p,z:u})}return r}function hS(n,t,e,i){const s=[];return n.forEach((o,r)=>{!t.has(r)&&Math.hypot(o.x-e,o.z-i)<cS&&s.push(r)}),s}const Sp=Ue.find(n=>n.key==="api"),bp=Ue.find(n=>n.key==="qa"),fS=Ue.find(n=>n.key==="map"),uS=fS.door,Y0=[[-120,20],[140,110],[-40,390],[88,640],[-70,718]],fi=[{key:"delivery",emoji:"📦",title:b("타일 배달"),start:[Sp.door[0]+9,Sp.door[1]-2],brief:b("타일 공장에서 지도 타일 상자를 받아 언덕 위 전망대까지 배달해요. 스쿠터를 타면 빨라요!"),stars:[40,60],limit:90},{key:"errors",emoji:"🧩",title:b("꼬인 도형 찾기"),start:[bp.door[0]+9,bp.door[1]+1],brief:b("섬 곳곳에 숨은 주황색 꼬인 도형 5개를 찾아 고쳐 주세요. 미니맵에 가장 가까운 곳이 보여요."),stars:[150,260]},{key:"lanterns",emoji:"🏮",title:b("청사초롱 켜기"),start:[6,546],brief:b("해가 지면 한옥 마을에 청사초롱 8개를 켜 주세요. 등 가까이 가면 켜져요."),stars:[60,100]}],dS=3,pS=2.6;function mS(n,t){return{key:n,startedAt:t,done:new Set}}function j0(n,t){return n==="delivery"?[uS]:n==="errors"?Y0:t.lanterns.map(e=>[e.x,e.z])}function gS(n,t){return t<=n.stars[0]?3:t<=n.stars[1]?2:1}function xS(n,t,e,i,s){const o=fi.find(l=>l.key===n.key),r=s-n.startedAt;if(o.limit&&r>o.limit)return{kind:"fail",key:n.key,reason:b("시간이 다 됐어요")};const a=j0(n.key,t);let c=!1;return a.forEach(([l,h],f)=>{!n.done.has(f)&&Math.hypot(l-e,h-i)<(n.key==="delivery"?5:pS)&&(n.done.add(f),c=!0)}),n.done.size>=a.length?{kind:"success",key:n.key,seconds:r,stars:gS(o,r)}:c?{kind:"progress",key:n.key,done:n.done.size,total:a.length}:null}function wp(n,t,e,i){let s=null,o=1/0;return j0(n.key,t).forEach((r,a)=>{if(n.done.has(a))return;const c=Math.hypot(r[0]-e,r[1]-i);c<o&&(s=r,o=c)}),s}function _S(n,t){return fi.find(e=>Math.hypot(e.start[0]-n,e.start[1]-t)<dS)??null}const ni=360;function Sc(n){const t=(n/ni%1+1)%1,e=-Math.cos(t*Math.PI*2),i=Math.min(1,Math.max(0,(e+.15)/.75)),s=Math.min(1,Math.max(0,(.1-e)/.35)),o=Math.max(0,1-Math.abs(e-.05)/.3);return{phase:t,sun:i,night:s,dusk:o}}const vS=ni*.36;function yS(n){const t=ni*.8,i=Math.floor(n/ni)*ni+t;return i>n?i:i+ni}function bi(n,t={}){return new Xe({color:n,...t})}function Ln(n,t,e=!0){const i=new ae(n,t);return i.castShadow=e,i.receiveShadow=!0,i}function MS(n="#4f46e5"){const t=new st,e=bi(n),i=bi("#5eead4"),s=bi("#27272a"),o=Ln(new Mt(.7,.18,2),e);o.position.y=.42;const r=Ln(new Mt(.6,.04,1.5),s);r.position.set(0,.53,-.1);const a=Ln(new Ct(.42,.42,.5,12,1,!0,-Math.PI/2,Math.PI).rotateZ(Math.PI/2),e);a.position.set(0,.36,-.85);const c=new st,l=Ln(new Ct(.07,.08,1.4,8),e);l.position.y=.95,l.rotation.x=-.18;const h=Ln(new Ct(.05,.05,1,8).rotateZ(Math.PI/2),s);h.position.set(0,1.62,.12);const f=bi("#fff7d6",{emissive:"#fff2b3",emissiveIntensity:.2}),p=Ln(new Zt(.14,10,8),f,!1);p.position.set(0,1.25,.2);const u=Ln(new Mt(.55,.35,.4),i);u.position.set(0,1.18,.4),c.add(l,h,p,u),c.position.z=.85;const m=new Ct(.3,.3,.2,14).rotateZ(Math.PI/2),v=[.85,-.85].map(y=>{const M=new st;M.add(Ln(m,s)),M.position.set(0,.3,y);const x=Ln(new Ct(.12,.12,.22,8).rotateZ(Math.PI/2),i);return M.add(x),Gt(M)});Gt(c,{keep:[p]}),c.add(v[0]),v[0].position.set(0,.3,0);const g=new st;g.add(o,r,a),t.add(Gt(g),c,v[1]);const d=new xs(new Qi({map:Zs(),color:"#fff1b8",transparent:!0,opacity:0,depthWrite:!1,blending:Gn}));return d.scale.setScalar(2.4),d.position.set(0,1.25,1.2),t.add(d),t.setSpeed=(y,M)=>{for(const x of v)x.rotation.x+=y*.05;c.rotation.y=-M*.35,t.rotation.z=-M*Math.min(1,Math.abs(y)/20)*.12},t.setHeadlight=y=>{f.emissiveIntensity=.2+y*1.5,d.material.opacity=y*.9,d.visible=y>.01},t}function SS(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(54,50,6,64,64,64);e.addColorStop(0,"#fff3b0"),e.addColorStop(.6,"#f5c242"),e.addColorStop(1,"#b8860b"),t.fillStyle=e,t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#a16207",t.lineWidth=5,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.lineWidth=4,t.strokeRect(46,46,36,36),t.clearRect(50,50,28,28);for(const[s,o]of[[64,28],[100,64],[64,100],[28,64]])t.fillStyle="#b07d10",t.fillRect(s-5,o-5,10,10);const i=new $n(n);return i.colorSpace=Je,i}function bS(n){const t=SS(),e=new Xe({map:t,alphaTest:.5,side:Qe,emissive:"#7a5600",emissiveIntensity:.35}),i=new rn(new fn(1.1,1.1),e,n.length);i.castShadow=!0;const s=new _e,o=new vs,r=new B,a=new B,c=new B(0,1,0),l=n.map(p=>kt(p.x,p.z)),h=new Map;let f=0;return{mesh:i,update(p,u){const m=p-f;f=p,n.forEach((v,g)=>{let d=1,y=0;if(u.has(g)){const M=h.get(g);M===void 0||M<=0?d=0:(h.set(g,M-m),d=M/.35,y=(1-d)*2.2)}o.setFromAxisAngle(c,p*2.4+g),s.compose(r.set(v.x,l[g]+1.1+Math.sin(p*2+g)*.15+y,v.z),o,a.setScalar(d)),i.setMatrixAt(g,s)}),i.instanceMatrix.needsUpdate=!0},pop(p){h.set(p,.35)}}}function wS(){const n=new st,t=[];for(const e of fi){const i=kt(...e.start),s=new ae(new js(1.6,2.2,32).rotateX(-Math.PI/2),new nn({color:"#facc15",transparent:!0,opacity:.85,depthWrite:!1}));s.position.set(e.start[0],i+.08,e.start[1]);const o=new xs(new Qi({map:ES(e.emoji),transparent:!0,depthWrite:!1}));o.scale.set(2.2,2.2,1),o.position.set(e.start[0],i+3.2,e.start[1]);const r=new ae(new Ct(1.6,1.6,6,20,1,!0),new nn({color:"#fde68a",transparent:!0,opacity:.18,side:Qe,depthWrite:!1}));r.position.set(e.start[0],i+3,e.start[1]),s.add(r),r.position.set(0,3,0),n.add(s,o),t.push({key:e.key,ring:s,badge:o,y:i})}return n.update=(e,i)=>{for(const s of t){const o=i===null;s.ring.visible=s.badge.visible=o,s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.y=s.y+3.2+Math.sin(e*2)*.25}},n}function ES(n){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#facc15",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,64);const i=new $n(t);return i.colorSpace=Je,i}function TS(){const n=new st,t=new ae(new sn(.7,1.4,4).rotateX(Math.PI),new nn({color:"#facc15"})),e=new ae(new Ct(.5,.5,30,10,1,!0),new nn({color:"#fde047",transparent:!0,opacity:.22,side:Qe,depthWrite:!1}));return e.position.y=15,n.add(t,e),n.place=(i,s,o,r)=>{if(n.visible=o,!o)return;const a=kt(i,s);n.position.set(i,a+4+Math.sin(r*3)*.3,s),t.rotation.y=r*2,e.position.y=11},n}function AS(){const n=new st,t=bi("#f97316",{emissive:"#c2410c",emissiveIntensity:.5,flatShading:!0}),e=bi("#4f46e5",{emissive:"#312e81",emissiveIntensity:.4}),i=new st,s=Y0.map(([o,r])=>{const a=kt(o,r),c=Ln(new Ct(.08,.1,1.4,6),bi("#71717a"));c.position.set(o,a+.7,r);const l=Ln(new au(.45,.16,60,8,2,3),t);l.position.set(o,a+2,r);const h=Ln(new Mt(.8,.8,.8),e);return h.position.set(o,a+2,r),h.visible=!1,i.add(c),n.add(l,h),{knot:l,cube:h,y:a}});return n.add(Gt(i)),n.update=(o,r,a)=>{s.forEach((c,l)=>{const h=r.has(l);c.knot.visible=!h,c.cube.visible=h,c.knot.rotation.set(o*1.7+l,o*2.3,0);const f=a&&!h?1.25+Math.sin(o*6)*.12:1;c.knot.scale.setScalar(f),c.cube.rotation.y=o*.8,c.knot.position.y=c.y+2+Math.sin(o*2+l)*.15})},n}function RS(){const n=new st,t=Ln(new Mt(.75,.55,.75),bi("#d6a565")),e=Ln(new Mt(.77,.08,.2),bi("#4f46e5"));e.position.y=.24;const i=Ln(new Mt(.5,.06,.5),bi("#a5b4fc"));return i.position.y=.31,n.add(t,e,i),Gt(n)}function CS(){const n=new st,t=Zs(),e=bi("#fef3c7",{emissive:"#ffd27a",emissiveIntensity:1}),i=[];for(let s=60;s<Qt.z0-4;s+=34)for(const o of[-1,1]){const r=o*8.2,a=kt(r,s),c=Ln(new Ct(.09,.12,4,6),bi("#3f3f46"));c.position.set(r,a+2,s);const l=Ln(new Zt(.32,10,8),e,!1);l.position.set(r,a+4.1,s);const h=new xs(new Qi({map:t,color:"#ffd27a",transparent:!0,opacity:0,depthWrite:!1,blending:Gn}));h.scale.setScalar(5),h.position.copy(l.position),i.push(h),n.add(c,l,h)}return Gt(n),n.setNight=s=>{e.emissiveIntensity=s*1.8;for(const o of i)o.material.opacity=s*.75,o.visible=s>.01},n}const Ep=[0,-8],PS=[18,384],ha=[[-120,320],[-80,260],[-40,360],[-20,240],[20,300],[60,340],[100,280]],IS=[-100,468],LS=[-100,447],yh=[-60,649],xr=[0,1,2,3,4,5].map(n=>[-76+n*3,640]),DS=[-68,631.5],zc=[-55,634],If=[2.5,450],US=[30,Ni+12.5],NS=[30,Ni+15.5],zS=[In.x,412],kS=[In.x,In.z1+5],zs=[[-12,589],[-7,580],[8,580],[9,599],[-2,600]],Lf=[-9,594.5],Z0=[-22,768],lr=[62,784],FS=[Qt.x,470],qc=[0,586],_r=[0,545],Xs=[{key:"creation",no:0,emoji:"✨",title:b("처음 이레"),motif:b("창세기 1장"),time:"night",start:Ep,intro:b("아무것도 없는 깜깜한 밤. 분수 앞에서 E를 일곱 번 눌러 하루씩 채워 보세요."),outro:b("보기에 참 좋았어요. 일곱째 날에는 모두 쉬었어요."),steps:[{targets:[0,1,2,3,4,5,6].map(()=>Ep),reach:3,act:b("✨ 다음 날"),hint:b("분수 앞에서 하루씩 채워요"),each:"create",effect:"rest"}]},{key:"noah",no:1,emoji:"🌈",title:b("노아의 방주"),motif:b("창세기 6~9장"),time:"any",start:PS,intro:b("하늘이 어두워지고 비가 오기 시작해요. 섬 곳곳의 동물을 한 쌍씩 찾아 서쪽 바닷가의 큰 배로 데려가요."),outro:b("비가 그치고 하늘에 무지개가 떴어요. 다시는 물로 땅을 덮지 않겠다는 약속이에요."),steps:[{targets:ha,reach:3.5,hint:b("동물을 한 쌍씩 찾아요"),each:"gather"},{targets:[LS],reach:4,act:b("🚪 방주에 태우기"),hint:b("서쪽 바닷가의 방주로 데려가요"),effect:"rainbow"}]},{key:"sea",no:2,emoji:"🌊",title:b("홍해를 건너다"),motif:b("출애굽기 14장"),time:"any",start:[In.x,394],intro:b("앞은 바다, 뒤로는 쫓아오는 사람들. 바닷가 끝에서 지팡이를 높이 들어 보세요."),outro:b("모두 마른 땅을 밟고 건넜어요. 뒤에서 바다가 다시 닫혀요."),steps:[{targets:[zS],reach:3,act:b("🪄 지팡이 들기"),hint:b("바닷가 끝에서 지팡이를 들어요"),effect:"sea-open"},{targets:[kS],reach:4,hint:b("갈라진 바닷길로 건너편 마을까지"),effect:"sea-close"}]},{key:"cana",no:3,emoji:"🫙",title:b("가나의 혼인잔치"),motif:b("요한복음 2장"),time:"any",start:[-52,645],intro:b("연못가에서 혼례 잔치가 한창인데 마실 것이 떨어졌어요. 연못에서 물을 길어 돌항아리 여섯 개를 채워요."),outro:b('잔치를 맡은 이가 놀라요. "가장 좋은 것을 이제야 내놓다니!"'),steps:[{targets:[yh],reach:2.6,act:b("🪣 물 긷기"),hint:b("연못에서 물을 길어요"),effect:"draw"},{targets:xr.slice(0,2),reach:1.9,act:b("🫙 물 붓기"),hint:b("항아리에 물을 부어요"),each:"pour"},{targets:[yh],reach:2.6,act:b("🪣 물 긷기"),hint:b("연못에서 물을 더 길어요"),effect:"draw"},{targets:xr.slice(2,4),reach:1.9,act:b("🫙 물 붓기"),hint:b("항아리에 물을 부어요"),each:"pour"},{targets:[yh],reach:2.6,act:b("🪣 물 긷기"),hint:b("마지막으로 물을 길어요"),effect:"draw"},{targets:xr.slice(4,6),reach:1.9,act:b("🫙 물 붓기"),hint:b("항아리를 가득 채워요"),each:"pour",effect:"wine"},{targets:[zc],reach:2.8,act:b("🍷 맛보게 하기"),hint:b("잔치를 맡은 이에게 한 잔 떠다 줘요"),effect:"wedding"}]},{key:"bread",no:4,emoji:"🍞",title:b("오병이어"),motif:b("요한복음 6장"),time:"any",start:[-6,584],intro:b("마당에 배고픈 이웃이 가득해요. 꼬마 별이가 도시락을 내밀어요. 떡 다섯 개와 물고기 두 마리."),outro:b("모두 배불리 먹고도 열두 바구니가 남았어요."),steps:[{targets:zs,reach:2.6,act:b("🍞 나누기"),hint:b("돗자리마다 떡과 물고기를 나눠요"),each:"share"},{targets:[Lf],reach:3,act:b("🧺 남은 것 모으기"),hint:b("별이에게 돌아가 남은 것을 모아요"),effect:"baskets"}]},{key:"samaritan",no:5,emoji:"🫏",title:b("선한 사마리아인"),motif:b("누가복음 10장"),time:"dusk",start:[-8,386],intro:b("해 질 녘 돌다리 위에 다친 나그네가 쓰러져 있어요. 먼저 지나간 두 사람은 못 본 척 건너갔어요. 나귀와 함께 가 볼까요?"),outro:b('주막 주인에게 엽전 두 닢을 맡겼어요. "모자라면 돌아올 때 더 갚을게요."'),steps:[{targets:[If],reach:2.8,act:b("🩹 상처 싸매기"),hint:b("돌다리 위 나그네에게 가요"),effect:"bandage"},{targets:[If],reach:2.8,act:b("🫏 나귀에 태우기"),hint:b("나그네를 나귀에 태워요"),effect:"mount"},{targets:[US],reach:2.8,act:b("🪙 주막에 맡기기"),hint:b("천천히 걸어 대문 안 주막까지"),effect:"inn"}]},{key:"sheep",no:6,emoji:"🐑",title:b("잃은 양 한 마리"),motif:b("누가복음 15장"),time:"night",start:[-7,744],intro:b("우리에 양이 아흔아홉 마리. 한 마리가 보이지 않아요. 등불을 들고 울음소리를 따라가 보세요."),outro:b("한 마리를 찾았어요. 온 마을이 함께 기뻐해요."),steps:[{targets:[lr],reach:3,hidden:!0,hint:b("메에 소리가 커지는 쪽으로"),effect:"carry"},{targets:[Z0],reach:4.5,hint:b("양을 안고 우리로 돌아가요"),effect:"fold"}]},{key:"home",no:7,emoji:"🏮",title:b("돌아온 아들"),motif:b("누가복음 15장"),time:"before-dawn",start:[-3,300],intro:b("멀리 떠났던 아들이 집으로 돌아가요. 무슨 말을 해야 할지 몰라 걸음이 무거워요."),outro:b("아버지는 아무것도 묻지 않고 잔치를 열었어요."),steps:[{targets:[FS],reach:6,hint:b("돌다리를 건너 집으로"),effect:"father-run"},{targets:["father"],reach:2.6,hint:b("아버지가 달려와요"),effect:"embrace"},{targets:[qc],reach:4,hint:b("아버지와 함께 마당으로"),effect:"feast"}]}],OS=[14.6,598],hr=[13,592.4],kc=[[15.1,1.5,590.6],[11.2,3,591.2],[13.2,4.6,593.6]],er=[26,602.4],bo=[[12.5,602.6],[16,602.9],[19.5,602.6],[31.5,602.8]],Df=[-127.5,668],Hs=[-240,668],Uf=[-172,668],ta=[163,668],BS=[235,668],_u=[[410,671.5],[420,664.5],[430,671.5]],K0=[436,668],ea=[72,680],Bn=[{key:"path",at:[-60,727],act:b("🌱 길가에 심기"),fate:b("🐦 단단한 길이라 씨가 묻히지 않아요. 새들이 와서 먹어 버렸어요")},{key:"rock",at:[-36,727],act:b("🌱 돌밭에 심기"),fate:b("🪨 싹은 금방 나지만 흙이 얕아요. 해가 뜨자 말라 버려요")},{key:"good",at:[-60,744],act:b("🌱 흙밭에 심기"),fate:b("🌱 부드럽고 깊은 흙이에요. 천천히, 튼튼하게 자라요")},{key:"thorn",at:[-36,744],act:b("🌱 덤불에 심기"),fate:b("🌿 가시덤불이 함께 자라 싹을 덮어 버려요")}],fa=Bn[2],Nf=4.5,zf=[[-63,742.5],[-60,746.5],[-57,742.5]],nr=[-150,402],mo=[-150,416],fs=6,vr=[{at:[-165,411],hello:b("안녕!")},{at:[-150,422],hello:Wi==="en"?"안녕!":"Hello!"},{at:[-135,409],hello:"¡Hola!"}],ir=[[-42,764],[-49,758],[-37,772]],Fc=[[-26,683.2],[26,676.8],[52,683.2]],yr=[125,612],vi=[120.4,612],fr=[116,612],kf=[0,548],Yc=[{at:[116.6,609],act:b("🪙 황금 놓기")},{at:[116,612],act:b("🌿 유향 놓기")},{at:[116.6,615],act:b("🏺 몰약 놓기")}],HS=[{x:-150,z:402,hx:4.9,hz:4.9},{x:120,z:382,hx:5.6,hz:3.2},{x:124.8,z:612,hx:3.6,hz:5},{x:120.4,z:612,hx:.8,hz:1.3}],VS=[120,382],Ff=[115,394],jc=[125,394],Zc=[[106,400],[109,404],[113,407]],$i=[{key:"zacchaeus",no:9,emoji:"🌳",title:b("삭개오"),motif:b("누가복음 19장"),time:"dusk",extra:!0,start:[15,578],intro:b("귀한 손님이 등불 행렬과 함께 마을을 지나간대요. 키 작은 삭개오도 꼭 보고 싶어요."),outro:b("가진 것을 나누고, 속여 받은 것은 네 배로 갚았어요. 온 집에 웃음이 돌아왔어요."),steps:[{targets:[OS],reach:2.4,hint:b("구경꾼들 뒤로 가 봐요"),effect:"blocked"},{targets:[hr,hr,hr],reach:4,act:b("🌳 가지 딛고 오르기"),hint:b("느티나무에 올라가요"),each:"climb",effect:"see"},{targets:[hr],reach:4,act:b("👇 내려가기"),hint:b("행렬이 나무 아래 멈췄어요"),effect:"down"},{targets:[er],reach:2.8,act:b("🚪 집으로 모시기"),hint:b("손님을 집으로 모셔요"),effect:"welcome"},{targets:bo,reach:2,act:b("🪙 네 배로 갚기"),hint:b("이웃에게 엽전을 돌려줘요"),each:"repay",effect:"fourfold"}]},{key:"water",no:10,emoji:"🌊",title:b("물 위를 걷다"),motif:b("마태복음 14장"),time:"night",extra:!0,start:[-116,668],intro:b("바람 부는 밤, 배를 타고 호수로 나가요. 저 멀리 물 위에 빛이 보여요."),outro:b("바람이 멎고 물결이 잔잔해졌어요. 모두 무사히 뭍으로 돌아왔어요."),steps:[{targets:[Df],reach:3,act:b("⛵ 배에 타기"),hint:b("서쪽 바닷가의 배로 가요"),effect:"sail"},{targets:[Hs],reach:4,hint:b("불빛을 바라보며 물 위를 걸어요"),effect:"calm",zone:"water"},{targets:[Uf],reach:5,act:b("⛵ 배에 오르기"),hint:b("바람이 멎었어요. 함께 배로 돌아가요"),effect:"ashore",zone:"water"}]},{key:"jonah",no:11,emoji:"🐋",title:b("요나와 큰 물고기"),motif:b("요나 1~3장"),time:"any",extra:!0,start:[150,668],intro:b("가라는 곳 말고 반대쪽으로 가는 배를 탔어요. 그런데 하늘이 심상치 않아요."),outro:b("도시 사람들이 귀를 기울이고 마음을 돌이켰어요. 멀리 돌아왔지만 늦지 않았어요."),steps:[{targets:[ta],reach:3,act:b("⛵ 배에 타기"),hint:b("동쪽 바닷가의 배로 가요"),effect:"storm"},{targets:[BS],reach:2.6,act:b("🐋 물고기 입속으로"),hint:b("폭풍이 몰아쳐요! 뱃머리로 가요"),effect:"swallow",zone:"ship"},{targets:_u,reach:2.4,act:b("🏮 등불 켜기"),hint:b("깜깜한 뱃속, 하루에 하나씩 등불을 켜요"),each:"lamp",effect:"three-days",zone:"belly"},{targets:[K0],reach:2.8,act:b("🙏 마음 돌이키기"),hint:b("가장 안쪽 빛으로 가요"),effect:"spit",zone:"belly"},{targets:[ea],reach:4,hint:b("이번에는 가라는 도시로 걸어가요"),effect:"city"}]},{key:"sower",no:12,emoji:"🌱",title:b("씨 뿌리는 사람"),motif:b("마태복음 13장"),time:"any",extra:!0,start:[-48,718],intro:b("마을 뒤 들판에 네 가지 땅이 있어요. 씨앗을 골고루 뿌리고 어떻게 되는지 지켜보세요."),outro:b("좋은 땅에 떨어진 씨는 백 배나 되는 열매를 맺었어요. 마음도 땅과 같대요."),steps:[{targets:Bn.map(n=>n.at),reach:Nf,act:b("🌱 심기"),acts:Bn.map(n=>n.act),hint:b("네 땅에 씨를 뿌려요"),each:"sow",effect:"sown"},{targets:[fa.at],reach:Nf,act:fa.act,hidden:!0,wait:6,effect:"field",others:Bn.filter(n=>n!==fa).map(({at:n,act:t})=>({at:n,act:t})),hint:b("남은 씨앗 한 줌, 어느 땅에 심을까요?")},{targets:zf,reach:2.2,act:b("🌾 거두기"),wait:4.5,hint:b("이삭이 누렇게 익으면 거둬요"),each:"reap",effect:"harvest"}]},{key:"babel",no:13,emoji:"🧱",title:b("바벨탑"),motif:b("창세기 11장"),time:"any",extra:!0,start:[-128,412],intro:b("사람들이 모여 하늘에 닿는 탑을 쌓고 있어요. 흔들리는 벽돌이 탑 위에 올 때 E를 눌러 놓아 보세요."),outro:b("탑은 멈췄고, 사람들은 온 땅으로 흩어져 저마다의 말로 살아갔어요."),steps:[{targets:Array.from({length:fs},()=>mo),reach:3,act:b("🧱 벽돌 놓기"),hint:b("벽돌이 초록빛일 때 놓아요"),each:"brick",effect:"babble"},{targets:[vr[0].at],reach:3.2,act:b("👋 인사하기"),hidden:!0,wait:3.5,effect:"scatter",others:vr.slice(1).map(n=>({at:n.at,act:b("👋 인사하기")})),hint:b("말이 통하는 이웃을 찾아요")}]},{key:"joseph",no:14,emoji:"🏺",title:b("요셉의 창고"),motif:b("창세기 41~45장"),time:"any",extra:!0,start:[120,403],intro:b("일곱 해는 풍년, 그다음 일곱 해는 흉년이래요. 해마다 몇 자루를 모을지 저울에서 정하고 종을 쳐 보세요."),outro:b("창고 덕분에 모두 배고픈 해를 넘겼어요. 멀어졌던 형제들도 다시 만났어요."),steps:[{targets:[jc],reach:2.6,act:b("🔔 종 치기"),others:[{at:Ff,act:b("⚖️ 한 자루 더")}],hint:b("저울에서 양을 정하고 종을 쳐요"),effect:"stored"},{targets:[jc],reach:2.6,act:b("🔔 종 치기"),others:[{at:Ff,act:b("⚖️ 한 자루 더")}],hint:b("나눌 양을 정하고 종을 쳐요"),effect:"shared"},{targets:Zc,reach:2.3,act:b("🌾 나눠 주기"),wait:3,hint:b("멀리서 온 형제들에게 곡식을 줘요"),each:"give",effect:"reunion"}]},{key:"star",no:15,emoji:"🌟",title:b("별을 따라서"),motif:b("누가복음 2장 · 마태복음 2장"),time:"night",extra:!0,start:[-32,754],intro:b("눈 내리는 밤, 마을 뒤 들판이 갑자기 환해졌어요. 양을 지키다 잠든 목자들을 깨워 주세요."),outro:b("들판에서 온 사람도, 먼 길을 온 사람도 작은 외양간에 모였어요. 가장 낮은 자리에 가장 따뜻한 빛이 있었어요."),steps:[{targets:ir,reach:2.6,act:b("👋 깨우기"),hint:b("졸고 있는 목자들을 깨워요"),each:"wake",effect:"news"},{targets:Fc,reach:2.6,act:b("🚪 두드리기"),hint:b("대문을 두드려 아기가 있는 곳을 물어요"),each:"knock",effect:"no-room"},{targets:[fr],reach:7,hidden:!0,hint:b("지도 없이, 하늘의 큰 별 쪽으로 걸어요"),effect:"star"},{targets:[fr],reach:3.5,act:b("🤫 조용히 인사하기"),wait:1.5,hint:b("구유 앞에서 조용히 인사해요"),effect:"days-later"},{targets:[kf],reach:5,act:b("🐪 길 안내하기"),wait:3,hint:b("마을 문에서 먼 길을 온 사람들을 맞아요"),effect:"follow-star"},{targets:Yc.map(n=>n.at),reach:2.2,act:b("🎁 선물 놓기"),acts:Yc.map(n=>n.act),hint:b("선물을 구유 앞에 놓아요"),each:"gift",effect:"starry"}]}],ml=[...Xs,...$i],GS=3;function Ds(n){return n.extra?b("덧붙인 이야기"):n.no===0?b("여는 장"):ee`${n.no}장`}function hi(n){return ml.find(t=>t.key===n)}function vu(n,t){if($i.some(i=>i.key===n))return!0;const e=Xs.findIndex(i=>i.key===n);return Xs.slice(0,e).every(i=>t.includes(i.key))}function Of(n){var t;return((t=Xs.find(e=>!n.includes(e.key)))==null?void 0:t.key)??null}function bc(n){const t=s=>{const o=s.filter(r=>vu(r.key,n)&&!n.includes(r.key));return(o.length?o:s).map(r=>r.key)},e=$i.some(s=>!n.includes(s.key)),i=!e&&Of(n)===null;return new Set([...t(Xs),...e||i?t($i):[]])}function WS(n,t,e){return ml.find(i=>vu(i.key,e)&&Math.hypot(i.start[0]-n,i.start[1]-t)<GS)??null}function XS(n,t){return{key:n,startedAt:t,step:0,done:new Set,since:t}}function Os(n){return hi(n.key).steps[n.step]}function $S(n,t,e,i,s){const o=hi(n.key),r=o.steps[n.step];if(r.act&&!s.act)return null;if(r.act&&(r.others||s.ok===!1)){const f=J0(n,t,e);if(!f||Kc(n,i))return null;if(f.other!==void 0)return{kind:"other",key:n.key,step:n.step,index:f.other,at:r.others[f.other].at};if(s.ok===!1)return{kind:"miss",key:n.key,step:n.step}}if(r.act&&Kc(n,i))return null;let a=!1,c;if(r.targets.forEach((f,p)=>{if(a&&r.act||n.done.has(p))return;const u=f==="father"?s.father:f;u&&Math.hypot(u[0]-t,u[1]-e)<r.reach&&(n.done.add(p),a=!0,c=f==="father"?void 0:f)}),!a)return null;const l=r.targets.length;if(n.done.size<l)return{kind:"step",key:n.key,step:n.step,effect:r.each,done:n.done.size,total:l,at:c};if(n.step===o.steps.length-1)return{kind:"done",key:n.key,seconds:i-n.startedAt,effect:r.effect??r.each,at:c};const h={kind:"step",key:n.key,step:n.step,effect:r.effect??r.each,done:l,total:l,at:c};return n.step+=1,n.done=new Set,n.since=i,h}function Tp(n,t,e){const i=Os(n);let s=null,o=1/0;return i.targets.forEach((r,a)=>{if(n.done.has(a)||r==="father")return;const c=t===void 0||e===void 0?a:Math.hypot(r[0]-t,r[1]-e);c<o&&(s=r,o=c)}),s}function Kc(n,t){const{wait:e}=Os(n);return!!e&&t-n.since<e}function J0(n,t,e){var a;const i=Os(n);if(!i.act)return null;let s=null,o=i.reach;const r=(c,l)=>{const h=Math.hypot(c[0]-t,c[1]-e);h<o&&(o=h,s=l)};return i.targets.forEach((c,l)=>{var h;return c!=="father"&&!n.done.has(l)&&r(c,{act:((h=i.acts)==null?void 0:h[l])??i.act})}),(a=i.others)==null||a.forEach((c,l)=>r(c.at,{act:c.act,other:l})),s}function qS(n,t,e,i=1/0){var s;return Kc(n,i)?null:((s=J0(n,t,e))==null?void 0:s.act)??null}function Ap(n){return Math.min(1,Math.max(0,1-n/120))}const YS=11;function Rp(n,t,e,i=YS){const s=t[0]-n[0],o=t[1]-n[1],r=Math.hypot(s,o),a=1.6;if(r<=a)return n;const c=Math.min(r-a,i*e);return[n[0]+s/r*c,n[1]+o/r*c]}function Jc(n,t,e=2.4){const i=[];let s=t;for(const o of n){const r=o[0]-s[0],a=o[1]-s[1],c=Math.hypot(r,a),l=c>e?[s[0]+r/c*e,s[1]+a/c*e]:o;i.push(l),s=l}return i}function jr(n,t,e){const s=Math.floor(n/e)*e+t*e;return s>n?s:s+e}function na(n,t){return Math.atan2(n[0]-t[0],n[1]-t[1])}function jS(n,t,e){const i=n-na(t,e);return Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))}const Q0=.78;function ZS(n,t,e,i=Q0){const s=t>i?n+e/3.2:n-e/1.6;return Math.min(1,Math.max(0,s))}function KS(n){const t=(n%8-4)/2.2;return t<=0||t>=1?0:(Math.floor(n/8)%2?-1:1)*.6*Math.sin(Math.PI*t)}function ot(n,t={}){return new Xe({color:n,...t})}function Z(n,t,e=!0){const i=new ae(n,t);return i.castShadow=e,i.receiveShadow=!0,i}const Ji=n=>n*n*(3-2*n);function JS(){const n=new st,t=In.z1-In.z0+8,e=(In.z0+In.z1)/2,i=new st;i.add(Z(new fn(In.half*2+1.5,t).rotateX(-Math.PI/2),ot("#cdb98f"),!1)),i.position.set(In.x,z0+.02,e);for(let u=0;u<18;u++){const m=Z(new fn(In.half*2,.5).rotateX(-Math.PI/2),ot("#b59f74"),!1);m.position.set(0,.01,-t/2+(u+.5)*(t/18)),i.add(m)}Gt(i);const s=7,o=new Rr({color:"#1f6fae",transparent:!0,opacity:.82,shininess:90,specular:"#bfe6ff"}),r=new Rr({color:"#4fa3d9",transparent:!0,opacity:.85,shininess:60}),a=[-1,1].map(u=>{const m=new st,v=Z(new Mt(3,s,t).translate(0,s/2,0),o,!1),g=Z(new Mt(3.1,.25,t).translate(0,s,0),r,!1),d=Z(new Mt(.35,.4,t).translate(-u*1.45,s+.05,0),ot("#f0f9ff"),!1);return m.add(d),m.add(v,g),Gt(m),m.position.set(In.x+u*(In.half+1.6),We,e),m}),c=ot("#f59e0b"),l=Array.from({length:12},(u,m)=>{const v=Z(new sn(.35,1.1,6).rotateX(Math.PI/2),m%3?c:ot("#f472b6"),!1);return a[m%2].add(v),{f:v,z:-t/2+m*37%100/100*t,y:1.5+m%4*1.2,speed:2+m%5}});n.add(i,...a);let h=0,f=0;const p=()=>{const u=Ji(f);for(const m of a)m.scale.y=Math.max(.001,u);i.scale.x=Math.max(.001,u),n.visible=f>.002};return p(),n.setOpen=u=>h=u?1:0,n.update=(u,m)=>{if(f!==h&&(f=h>f?Math.min(1,f+m/2.4):Math.max(0,f-m/1.6),p()),!!n.visible)for(const v of l)v.z+=v.speed*m,v.z>t/2&&(v.z=-t/2),v.f.position.set(Math.sin(u+v.y)*.6,v.y,v.z)},n}function tm(){const n=new st,t=Z(new Ct(.42,.3,.4,12,1,!0),ot("#a16207",{side:Qe}));t.position.y=.2;const e=Z(new qn(.42,.05,6,16).rotateX(Math.PI/2),ot("#854d0e"));e.position.y=.4;const i=Z(new Zt(.36,10,6,0,Math.PI*2,0,Math.PI/2),ot("#fef3c7"));return i.position.y=.3,i.scale.y=.5,n.add(t,e,i),Gt(n,{key:"basket"})}function QS(){const n=tm();return n.scale.setScalar(.8),n}function tb(){const n=new st,t=[],e=[],i=new st;zs.forEach(([r,a],c)=>{const l=kt(r,a),h=Z(new Mt(3.4,.06,2.4),ot("#e3cf98"));h.position.set(r,l+.03,a);const f=Z(new Mt(3.5,.05,2.5),ot("#b45309"),!1);f.position.set(r,l+.01,a),i.add(f,h);for(const d of[-1,1]){const y=Hn[(c*2+(d>0?1:0))%Hn.length],M=Cn(y.kind,y.palette);M.scale.setScalar(.85),M.position.set(r+d*1.05,l-.25,a),M.rotation.y=d>0?-Math.PI/2:Math.PI/2,n.add(M),e.push({c:M,i:c})}const p=new st,u=Z(new Ct(.45,.45,.06,14),ot("#fafaf9")),m=Z(new Mt(.5,.16,.3),ot("#f5f5f4"));m.position.y=.11;const v=Z(new Ct(.4,.4,.05,14),ot("#e7e5e4"));v.position.set(.7,0,.2);const g=Z(new sn(.15,.6,6).rotateZ(Math.PI/2),ot("#d97706"));g.position.set(.7,.1,.2),p.add(u,m,v,g),Gt(p,{key:"meal"}),p.position.set(r-.2,l+.08,a),p.visible=!1,n.add(p),t.push(p)}),n.add(Gt(i));const s=new st;for(let r=0;r<12;r++){const a=Math.PI*.15+r/11*Math.PI*.7,c=tm(),l=Lf[0]-3.2*Math.cos(a)-1.5,h=Lf[1]-3.2*Math.sin(a)+1.5;c.position.set(l,kt(l,h),h),s.add(c)}Gt(s),s.visible=!1,n.add(s);const o=new Set;return n.setShared=(r,a)=>{t[r].visible=a,a?o.add(r):o.delete(r)},n.setBaskets=r=>s.visible=r,n.update=r=>{e.forEach(({c:a,i:c},l)=>a.animate(r+l*.9,{speed:0,grounded:!0,emote:o.has(c)&&Math.sin(r*.7+l)>.6?1:0,riding:!1,landed:9}))},n}function Cp(){const n=new st,t=ot("#f5f5f4"),e=ot("#3f3f46");for(const[s,o,r,a]of[[0,.75,0,.55],[.3,.8,.3,.38],[-.3,.8,.3,.38],[.28,.78,-.32,.38],[-.28,.78,-.32,.38],[0,1.08,0,.4]]){const c=Z(new Zt(a,10,8),t);c.position.set(s,o,r),n.add(c)}const i=Z(new Zt(.26,10,8),e);i.position.set(0,.95,.62),i.scale.set(.9,1,1.2);for(const s of[-1,1]){const o=Z(new Zt(.1,6,4),e);o.position.set(s*.24,1.02,.56),o.scale.set(1.6,.6,.8),n.add(o)}for(const[s,o]of[[.25,.3],[-.25,.3],[.25,-.3],[-.25,-.3]]){const r=Z(new Ct(.07,.07,.45,6),e);r.position.set(s,.22,o),n.add(r)}return Gt(n,{key:"flock-sheep"}),n.add(i),n}function eb(){const n=new st,[t,e]=Z0,i=kt(t,e),s=ot("#8b5e34"),o=6.5;for(let c=0;c<18;c++){const l=c/18*Math.PI*2;if(c===16)continue;const h=t+Math.cos(l)*o,f=e+Math.sin(l)*o,p=Z(new Ct(.12,.14,1.4,6),s);if(p.position.set(h,kt(h,f)+.7,f),n.add(p),c===15)continue;const u=(c+1)%18/18*Math.PI*2,m=t+Math.cos(u)*o,v=e+Math.sin(u)*o;for(const g of[.55,1.05]){const d=Z(new Mt(.08,.1,Math.hypot(m-h,v-f)),s);d.position.set((h+m)/2,(kt(h,f)+kt(m,v))/2+g,(f+v)/2),d.lookAt(m,d.position.y,v),n.add(d)}}Gt(n);const r=[];for(let c=0;c<14;c++){const l=Cp(),h=c*2.4,f=1.2+c%4*1.1;l.position.set(t+Math.cos(h)*f,i,e+Math.sin(h)*f),l.rotation.y=h*1.7,l.scale.setScalar(.85+c%3*.08),n.add(l),r.push(l)}const a=Cp();return n.add(a),n.lost=a,n.setLostAt=c=>{a.parent!==n&&n.add(a),a.scale.setScalar(1),a.rotation.set(0,c==="hill"?2.2:.4,0);const[l,h]=c==="hill"?lr:[t+2.2,e-1.5];a.position.set(l,kt(l,h),h)},n.setLostAt("hill"),n.update=c=>{r.forEach((l,h)=>{l.position.y=i+Math.max(0,Math.sin(c*2+h))*.05,l.children[l.children.length-1].position.y=.95-Math.max(0,Math.sin(c*.8+h*1.3))*.35}),a.parent===n&&(a.rotation.z=Math.sin(c*6)*.04)},n}function gl(){const n=new st,t=Z(new Ct(.03,.03,.9,5),ot("#6b4a32"),!1);t.rotation.z=Math.PI/2.6,t.position.set(.25,.3,0);const e=Z(new Ct(.2,.2,.4,10),ot("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.2}),!1);e.position.set(.6,.05,0);const i=Z(new Ct(.205,.205,.12,10),ot("#2563eb",{emissive:"#1d4ed8",emissiveIntensity:.6}),!1);return i.position.set(.6,.18,0),n.add(t,e,i),Gt(n,{key:"hand-lantern"})}function nb(){const n=Cn("hanbok",{top:"#f8fafc",bottom:"#e2e8f0",accent:"#78716c",skin:"#f3d2b5",hair:"#a8a29e"}),t=new st,e=new Xe({color:"#18181b",transparent:!0,opacity:.88}),i=new ae(new Ct(1,1,.03,24),e);i.position.y=.36;const s=new ae(new Ct(.3,.36,.55,16),e);return s.position.y=.66,t.add(i,s),n.head.add(t),n.position.set(_r[0],kt(..._r),_r[1]),n.rotation.y=Math.PI,n}function ib(){const n=new st,[t,e]=qc,i=kt(t,e),s=Z(new Mt(7,.18,2),ot("#9a3412"));s.position.set(t,i+.55,e+4),n.add(s);for(const[a,c]of[[-3.2,-.8],[3.2,-.8],[-3.2,.8],[3.2,.8]]){const l=Z(new Mt(.2,.5,.2),ot("#7c2d12"));l.position.set(t+a,i+.25,e+4+c),n.add(l)}const o=["#fef3c7","#fecaca","#bbf7d0","#fde68a","#e0e7ff","#fed7aa"];for(let a=0;a<12;a++){const c=Z(new Zt(.28,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),ot("#fafaf9",{side:Qe}));c.position.set(t-3+a%6*1.2,i+.92,e+4+(a<6?-.45:.45));const l=Z(new Zt(.22,8,6),ot(o[a%o.length]));l.scale.y=.45,l.position.copy(c.position).add(new B(0,-.04,0)),n.add(c,l)}const r=Z(new Ct(.02,.02,9,4).rotateZ(Math.PI/2),ot("#57534e"),!1);r.position.set(t,i+3.6,e+4),n.add(r);for(let a=0;a<7;a++){const c=Z(new Zt(.25,10,8),ot("#dc2626",{emissive:"#f97316",emissiveIntensity:1}),!1);c.scale.y=1.3,c.position.set(t-3.6+a*1.2,i+3.25,e+4),n.add(c)}return Gt(n),n.visible=!1,n}function sb(n){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#7c3aed",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,64);const i=new $n(t);return i.colorSpace=Je,i}function ob(){const n=new st,t=ml.map(e=>{const i=kt(...e.start),s=new ae(new js(1.6,2.2,32).rotateX(-Math.PI/2),new nn({color:"#a78bfa",transparent:!0,opacity:.9,depthWrite:!1}));s.position.set(e.start[0],i+.08,e.start[1]);const o=new ae(new Ct(1.6,1.6,8,20,1,!0),new nn({color:"#c4b5fd",transparent:!0,opacity:.2,side:Qe,depthWrite:!1}));o.position.y=4,s.add(o);const r=new xs(new Qi({map:sb(e.emoji),transparent:!0,depthWrite:!1}));return r.scale.set(2.4,2.4,1),n.add(s,r),{key:e.key,ring:s,badge:r,x:e.start[0],z:e.start[1],y:i}});return n.update=(e,i)=>{for(const s of t){const o=i.has(s.key);s.ring.visible=s.badge.visible=o,o&&(s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.set(s.x,s.y+3.4+Math.sin(e*2)*.25,s.z))}},n}const em=["cow","sheep","deer","rabbit","dog","hen","duck"],rb={sheep:b("양"),cow:b("소"),hen:b("닭"),rabbit:b("토끼"),deer:b("사슴"),duck:b("오리"),dog:b("강아지"),donkey:b("나귀"),camel:b("낙타")},Pp=new Map;function Qc(n){let t=Pp.get(n);return t||(t=new Xe({color:n}),Pp.set(n,t)),t}function qe(n,t,e,i,s,o=1,r=1,a=1){const c=new ae(new Zt(n,12,9),Qc(t));return c.position.set(e,i,s),c.scale.set(o,r,a),c.castShadow=!0,c}function Zr(n,t,e,i,s,o){const r=new ae(new Ct(n,n,t,6),Qc(e));return r.position.set(i,s,o),r.castShadow=!0,r}const ab={sheep:{body:"#f5f5f4",head:"#3f3f46",leg:"#3f3f46",size:1},cow:{body:"#fafaf9",head:"#fafaf9",leg:"#57534e",size:1.25},hen:{body:"#fafaf9",head:"#fafaf9",leg:"#f59e0b",size:.6,bird:!0},rabbit:{body:"#e7e5e4",head:"#e7e5e4",leg:"#d6d3d1",size:.6},deer:{body:"#b45309",head:"#b45309",leg:"#78350f",size:1.05},duck:{body:"#fde047",head:"#fde047",leg:"#f97316",size:.6,bird:!0},dog:{body:"#d6a76c",head:"#d6a76c",leg:"#b07d45",size:.8},donkey:{body:"#a8a29e",head:"#a8a29e",leg:"#57534e",size:1.2},camel:{body:"#d6a55f",head:"#d6a55f",leg:"#b98545",size:1.55}};function Eo(n){const t=new st;t.kind=n;const e=ab[n],i=new st,s=new st,o=[];if(e.bird){i.add(qe(.42,e.body,0,.62,0,1,.9,1.15)),i.add(qe(.2,e.body,0,.75,-.42,.8,1.1,1)),s.add(qe(.26,e.head,0,0,0));const c=new ae(new sn(.09,.24,6).rotateX(Math.PI/2),Qc(n==="duck"?"#f97316":"#f59e0b"));c.position.set(0,-.03,.27),c.castShadow=!0,n==="duck"&&c.scale.set(1.8,.6,1),s.add(c),n==="hen"&&s.add(qe(.08,"#dc2626",0,.24,.02,.8,1.2,1.6)),s.position.set(0,1.08,.3);for(const l of[-.15,.15])o.push(Zr(.04,.35,e.leg,l,.18,0))}else{const c=n==="camel"?.42:0;i.add(qe(.55,e.body,0,.78+c,0,.95,.85,1.3)),s.add(qe(.36,e.head,0,0,0,...c?[.72,.72,.95]:[])),s.position.set(0,1.12+c*1.7,.68+c);for(const[l,h]of[[.28,.38],[-.28,.38],[.28,-.38],[-.28,-.38]])o.push(Zr(.08,.5+c,e.leg,l,(.5+c)/2,h));if(n==="camel"){i.add(qe(.32,e.body,0,1.66,-.12,.8,1.05,1)),i.add(qe(.5,"#b91c1c",0,1.27,-.1,1.12,.72,.85),qe(.5,"#facc15",0,1.22,-.1,1.14,.5,.92));for(const[l,h,f]of[[-.2,-.2,.2],[-.42,-.3,.22],[-.64,-.42,.25]])s.add(qe(f,e.body,0,l,h));s.add(qe(.17,"#e7c48d",0,-.07,.3,1.1,.8,1));for(const l of[-1,1])s.add(qe(.08,e.leg,l*.2,.25,-.1,.7,1.3,.6))}if(n==="sheep"){for(const[l,h,f]of[[.3,.85,.3],[-.3,.85,.3],[.3,.85,-.32],[-.3,.85,-.32],[0,1.1,0]])i.add(qe(.38,"#f5f5f4",l,h,f));s.add(qe(.12,"#3f3f46",.27,.06,-.05,1.6,.6,.8),qe(.12,"#3f3f46",-.27,.06,-.05,1.6,.6,.8))}if(n==="cow"){i.add(qe(.22,"#292524",.36,.92,.1,.5,1,1.2),qe(.2,"#292524",-.3,.8,-.3,.5,1,1)),s.add(qe(.2,"#fda4af",0,-.12,.28,1.3,.8,.8));for(const l of[-1,1]){const h=new ae(new sn(.06,.22,6),Qc("#fef3c7"));h.position.set(l*.22,.32,-.05),h.rotation.z=-l*.5,h.castShadow=!0,s.add(h)}}if(n==="rabbit"){for(const l of[-1,1])s.add(qe(.09,"#e7e5e4",l*.12,.42,-.05,.9,3.2,.7));i.add(qe(.14,"#fafaf9",0,.85,-.68))}if(n==="deer"){for(const l of[-1,1]){const h=Zr(.03,.45,"#78350f",l*.18,.45,-.05);h.rotation.z=-l*.35;const f=Zr(.025,.2,"#78350f",l*.3,.6,.05);f.rotation.x=.6,s.add(h,f)}for(const[l,h]of[[.25,.1],[-.2,-.2],[.1,-.4],[-.3,.25]])i.add(qe(.06,"#fef3c7",l,1.18,h))}if(n==="dog"){for(const h of[-1,1])s.add(qe(.12,"#92400e",h*.3,.02,-.02,.6,1.5,.9));s.add(qe(.08,"#18181b",0,-.02,.36));const l=Zr(.05,.4,e.body,0,1.05,-.75);l.rotation.x=-.6,i.add(l)}if(n==="donkey"){for(const l of[-1,1])s.add(qe(.08,"#78716c",l*.14,.45,-.08,.9,3,.7));s.add(qe(.2,"#d6d3d1",0,-.1,.3,1.1,.8,.9)),i.add(qe(.12,"#44403c",0,1.25,.25,.6,.8,2.6))}if(n!=="sheep")for(const l of[-1,1])s.add(qe(.05,"#18181b",l*.16,.08,n==="camel"?.24:.3))}if(e.bird)for(const c of[-1,1])s.add(qe(.04,"#18181b",c*.13,.06,.2));Gt(i,{key:`${n}|body`}),Gt(s,{key:`${n}|head`}),i.add(s);const r=new st;r.add(i,...o),t.add(r),t.scale.setScalar(e.size);const a=Math.random()*6;return t.animate=(c,l)=>{if(r.visible=!$0(t),!r.visible)return;const h=Math.min(1,l);i.position.y=Math.abs(Math.sin(c*9+a))*.08*h+Math.sin(c*1.5+a)*.015,s.rotation.x=Math.sin(c*.9+a)*.12*(1-h),o.forEach((f,p)=>f.rotation.x=Math.sin(c*9+a+(p%2?Math.PI:0)+(p>1?Math.PI:0))*.5*h)},t}function cb(n){const t=new st;return t.animals=[Eo(n),Eo(n)],t.animals[0].position.x=-.65,t.animals[1].position.set(.65,0,-.35),t.add(...t.animals),t}const ur=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function Oc(n,t){const e=new xs(new Qi({map:Zs(),color:n,transparent:!0,depthWrite:!1,blending:Gn}));return e.scale.set(t,t,1),e}function lb(n,t,e){const i=document.createElement("canvas");i.width=128,i.height=256;const s=i.getContext("2d");s.fillStyle=t,s.fillRect(0,0,128,256),s.strokeStyle="#b91c1c",s.lineWidth=12,s.strokeRect(6,6,116,244),s.fillStyle=e,s.font='bold 76px "Pretendard", "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",[...n].forEach((r,a,c)=>s.fillText(r,64,128+(a-(c.length-1)/2)*92));const o=new $n(i);return o.colorSpace=Je,o}function hb(){const n=new st,t=kt(0,0),e=[],i=()=>{const z=new st;return z.visible=!1,e.push(z),n.add(z),z},s=(z,D,O,G,k,X=1)=>(D.position.set(O,G,k),D.userData.s=X,D.scale.setScalar(X),z.add(D),D),o=i(),r=new st;r.add(Oc("#fff7d6",9),Z(new Zt(.55,16,12),new nn({color:"#fffbeb"}),!1)),s(o,r,0,t+9,0);const a=i(),c=new st;for(let z=0;z<4;z++){const D=z/4*Math.PI*2+.4,O=new st;for(const[G,k,X,V]of[[0,0,0,1.3],[1.2,-.2,.2,.95],[-1.2,-.25,-.1,.9],[.3,.5,-.4,.85]]){const nt=Z(new Zt(V,12,9),ot("#ffffff",{emissive:"#e0f2fe",emissiveIntensity:.35}),!1);nt.position.set(G,k,X),O.add(nt)}O.position.set(Math.cos(D)*9,0,Math.sin(D)*9),c.add(O)}Gt(c),s(a,c,0,t+12.5,0);const l=Z(new Ct(.25,1.3,3.6,18,1,!0),new Xe({color:"#7dd3fc",transparent:!0,opacity:.55,side:Qe,depthWrite:!1}),!1);s(a,l,0,t+2.6,0);const h=i(),f=Ue.map(z=>Math.atan2(z.door[1],z.door[0])),p=z=>f.some(D=>Math.abs(Math.atan2(Math.sin(z-D),Math.cos(z-D)))<.22)||Math.abs(Math.atan2(Math.sin(z-Math.PI/2),Math.cos(z-Math.PI/2)))<.2,u=["#f472b6","#facc15","#a78bfa","#fb7185","#ffffff","#fb923c"];for(let z=0;z<40;z++){const D=z/40*Math.PI*2;if(p(D))continue;const O=z%3===0?14.6:13.4+z%2*.9,G=Math.cos(D)*O,k=Math.sin(D)*O,X=new st;if(z%3===0){const V=Z(new Ct(.12,.16,1.2,6),ot("#8b5e34"));V.position.y=.6;const nt=Z(new Zt(.85,10,8),ot(z%2?"#4ade80":"#22c55e"));nt.position.y=1.6,X.add(V,nt)}else{const V=Z(new Ct(.03,.03,.5,4),ot("#16a34a"),!1);V.position.y=.25;const nt=Z(new Zt(.2,8,6),ot(u[z%u.length]),!1);nt.position.y=.55,X.add(V,nt)}Gt(X,{key:`day3|${z%3===0?`tree${z%2}`:`flower${z%u.length}`}`}),s(h,X,G,kt(G,k),k,z%3===0?1:1.3)}const m=i(),v=new st,g=new st;g.add(Z(new Zt(1.2,16,12),new nn({color:"#fbbf24"}),!1),Oc("#fde68a",6)),g.position.x=7;const d=new st;d.add(Z(new Zt(.85,16,12),new nn({color:"#e0e7ff"}),!1),Oc("#c7d2fe",3.5)),d.position.x=-7,v.add(g,d),s(m,v,0,t+14,0);const y=i(),M=[];for(let z=0;z<3;z++){const D=Z(new sn(.22,.8,6).rotateZ(-Math.PI/2),ot(["#f97316","#38bdf8","#facc15"][z]));s(y,D,0,t+1,0),M.push(D)}const x=[];for(let z=0;z<6;z++){const D=new st;D.add(Z(new Zt(.22,8,6),ot("#fafaf9"),!1));for(const O of[-1,1]){const G=Z(new Mt(.6,.04,.26),ot("#f5f5f4"),!1);G.position.x=O*.35,D.add(G)}s(y,D,0,t+8,0),x.push(D)}const T=i(),w=[],C=["cow","sheep","rabbit","deer","dog","hen","duck","donkey"];C.forEach((z,D)=>{const O=-Math.PI/2+.75+D/(C.length-1)*(Math.PI*2-1.5),G=Math.cos(O)*7.6,k=Math.sin(O)*7.6,X=Eo(z);X.rotation.y=Math.atan2(-G,-k)+Math.PI,s(T,X,G,kt(G,k),k,X.scale.x),w.push(X)});const L=i(),_=Z(new js(5.4,6.2,48).rotateX(-Math.PI/2),new nn({color:"#fcd34d",transparent:!0,opacity:.5,depthWrite:!1}),!1);s(L,_,0,t+.06,0);const E=new Array(7).fill(-99);let N=0;return n.setDay=(z,D=!1)=>{e.forEach((O,G)=>{const k=G<z;k&&!O.visible&&(E[G]=D?-99:N),O.visible=k}),r.visible=z<4},n.update=z=>{N=z,e.forEach((D,O)=>{if(!D.visible)return;const G=Ji(Math.min(1,(z-E[O])/1.4));D.children.forEach((k,X)=>k.scale.setScalar(Math.max(.001,(k.userData.s??1)*Ji(Math.min(1,Math.max(0,G*1.6-X/Math.max(1,D.children.length)*.6))))))}),c.rotation.y=z*.05,l.scale.y=(l.userData.s??1)*(.9+Math.sin(z*5)*.08)*Math.min(1,l.scale.x),v.rotation.z=z*.25,M.forEach((D,O)=>{const G=(z*.45+O/3)%1*Math.PI,k=O*2.1+Math.floor(z*.45+O/3)*1.3;D.position.set(Math.cos(k)*(Math.cos(G)*2.4),t+.9+Math.sin(G)*1.6,Math.sin(k)*(Math.cos(G)*2.4)),D.rotation.set(0,-k,Math.cos(G)*.9)}),x.forEach((D,O)=>{const G=z*.5+O/x.length*Math.PI*2;D.position.set(Math.cos(G)*10,t+8+Math.sin(z+O)*.6,Math.sin(G)*10),D.rotation.y=-G,D.children[1].rotation.z=Math.sin(z*10+O)*.5,D.children[2].rotation.z=-Math.sin(z*10+O)*.5}),w.forEach(D=>D.animate(z,0)),_.material.opacity=.35+Math.sin(z*1.5)*.15},n.setDay(0),n}function fb(){const n=new st,[t,e]=IS,i=new st,s=ot("#7c4a26"),o=Z(new Mt(20,1.4,6.4),ot("#5b3418"));o.position.y=.4;const r=Z(new Mt(22,1.6,7.6),s);r.position.y=1.9;const a=Z(new Mt(22.2,.35,7.8),ot("#a16207"));a.position.y=2.85;const c=Z(new Mt(11,2.6,3.6),ot("#b45309"));c.position.set(0,4.1,1.6);const l=Z(pl(6.6,2.6,1.6),ot("#57534e",{side:Qe}));l.position.set(0,5.4,1.6);const h=Z(new Mt(8,.7,.05),ot("#292524"),!1);h.position.set(0,4.4,-.22),i.add(o,r,a,c,l,h),Gt(i),i.position.set(t,We-.3,e),n.add(i);const f=We-.3+2.7,p=e-17,u=kt(t,p),m=Math.hypot(e-3.8-p,f-u),v=Z(new Mt(2.6,.2,m),ot("#a16207"));v.position.set(t,(f+u)/2,(e-3.8+p)/2),v.rotation.x=-Math.atan2(f-u,e-3.8-p),n.add(v),n.pairs=em.map(z=>cb(z)),n.add(...n.pairs),n.deck=z=>new B(t-8.4+z*2.8,f,e-1.8),n.resetPair=(z,D)=>{const O=n.pairs[z];if(D)O.position.copy(n.deck(z)),O.rotation.y=Math.PI;else{const[G,k]=ha[z];O.position.set(G,kt(G,k),k),O.rotation.y=z*1.3}},n.pairs.forEach((z,D)=>n.resetPair(D,!1));const g=900,d=new Float32Array(g*6),y=(z,D)=>z+Math.random()*(D-z);for(let z=0;z<g;z++){const D=y(-35,35),O=y(0,30),G=y(-35,35);d.set([D,O,G,D+.05,O-.9,G],z*6)}const M=new tn;M.setAttribute("position",new mn(d,3));const x=new d0(M,new iu({color:"#c7d2fe",transparent:!0,opacity:.55}));x.frustumCulled=!1,x.visible=!1,n.add(x);const T=new st,w=["#ef4444","#f97316","#facc15","#22c55e","#3b82f6","#6366f1","#a855f7"],C=w.map(z=>new nn({color:z,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));w.forEach((z,D)=>{const O=new ae(new qn(62-D*1.5,.75,6,96,Math.PI),C[D]);T.add(O)}),T.position.set(0,We-8,500),T.visible=!1,n.add(T);let L=-99;const _=new st;_.add(Z(new Zt(.35,10,8),ot("#ffffff"),!1));const E=Z(new Mt(.05,.05,.5),ot("#65a30d"),!1);E.position.set(0,-.05,.45),_.add(E);for(const z of[-1,1]){const D=Z(new Mt(.9,.05,.35),ot("#fafaf9"),!1);D.position.x=z*.5,_.add(D)}_.visible=!1,n.add(_);let N=0;return n.setRain=z=>x.visible=z,n.setRainbow=(z,D=!1)=>{T.visible=_.visible=z,L=D?-99:N},n.update=(z,D,O)=>{if(N=z,i.rotation.z=Math.sin(z*.6)*.012,i.position.y=We-.3+Math.sin(z*.8)*.06,x.visible){x.position.set(O.x,O.y-6,O.z);const G=M.attributes.position,k=G.array,X=26*Math.min(D,.1);for(let V=0;V<g;V++){let nt=k[V*6+1]-X;nt<0&&(nt+=30),k[V*6+1]=nt,k[V*6+4]=nt-.9}G.needsUpdate=!0}if(T.visible){const G=Ji(Math.min(1,(z-L)/3));C.forEach(X=>X.opacity=.42*G);const k=z*.6;_.position.set(t+Math.cos(k)*7,f+7+Math.sin(z*1.3)*.5,e+Math.sin(k)*7),_.rotation.y=-k,_.children[2].rotation.z=Math.sin(z*9)*.5,_.children[3].rotation.z=-Math.sin(z*9)*.5}},n}function ub(){const n=[[0,0],[.38,0],[.55,.25],[.62,.7],[.55,1.15],[.4,1.35],[.44,1.48],[.4,1.5]].map(([i,s])=>new Et(i,s)),t=new st;t.add(Z(new rl(n,16),ot("#a8a29e")));const e=Z(new qn(.6,.04,6,18).rotateX(Math.PI/2),ot("#78716c"),!1);return e.position.y=.85,t.add(e),Gt(t,{key:"stone-jar"}),t.surface=Z(new ki(.38,16).rotateX(-Math.PI/2),new Xe({color:"#60a5fa"}),!1),t.surface.position.y=1.4,t.surface.visible=!1,t.add(t.surface),t}function db(){const n=new st;n.add(Z(new Ct(.28,.22,.4,10),ot("#92400e")));const t=Z(new ki(.25,10).rotateX(-Math.PI/2),ot("#60a5fa"),!1);t.position.y=.17;const e=Z(new qn(.27,.02,4,12,Math.PI),ot("#57534e"),!1);return e.position.y=.2,n.add(t,e),Gt(n,{key:"bucket"})}function nm(){const n=new st;n.add(Z(new Ct(.14,.09,.2,10),ot("#f5f5f4")));const t=Z(new ki(.12,10).rotateX(-Math.PI/2),ot("#9f1239"),!1);return t.position.y=.09,n.add(t),Gt(n,{key:"cup"})}function pb(){const n=new st,t=xr.map(([x,T])=>{const w=ub();return w.position.set(x,kt(x,T),T+1),n.add(w),w}),e=new Xe({color:"#60a5fa"}),i=new Xe({color:"#881337"});t.forEach(x=>x.surface.material=e);const[s,o]=DS,r=kt(s,o),a=new st;for(const[x,T]of[[-1.1,"#dc2626"],[1.1,"#1d4ed8"]]){const w=Z(new Mt(2.2,.7,1.4),ot(T));w.position.set(x,.35,0),a.add(w)}const c=Z(new Mt(4.6,.12,1.6),ot("#7c2d12"));c.position.y=.76,a.add(c);for(const[x,T]of[[-1.9,"#ef4444"],[1.9,"#3b82f6"]]){const w=Z(new Ct(.08,.08,.6,8),ot(T),!1);w.position.set(x,1.12,-.4);const C=Oc("#fdba74",.9);C.position.set(x,1.55,-.4),a.add(w,C)}const l=new st,h=["#b91c1c","#fbbf24","#fef3c7","#16a34a","#f97316"];for(let x=0;x<5;x++){const T=Z(new Ct(.28,.2,.18,10),ot("#f5f5f4"));T.position.set(-1.4+x*.7,.92,.15);const w=Z(new sn(.22,.35,8),ot(h[x]));w.position.set(-1.4+x*.7,1.15,.15),l.add(T,w)}for(const x of[-.5,.5]){const T=nm();T.position.set(x,.92,-.35),l.add(T)}Gt(a),Gt(l),l.visible=!1,a.add(l),a.position.set(s,r,o),n.add(a);const f={top:"#15803d",bottom:"#dc2626",accent:"#facc15",skin:"#f6d7bf",hair:"#1f2937"},p={top:"#1e40af",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#f1cfb1",hair:"#111827"},u=Cn("hanbok",f),m=Cn("hanbok",p);u.position.set(s-.9,r,o-1.6),m.position.set(s+.9,r,o-1.6),(x=>{for(const T of[-1,1]){const w=Z(new ki(.09,10),new nn({color:"#ef4444"}),!1);w.position.set(T*.2,.05,.43),x.head.add(w)}})(u);const g=[2,5,7].map((x,T)=>{const w=Hn[x%Hn.length],C=Cn(w.kind,w.palette);return C.position.set(s-3.4+T*3.4+0,r,o+(T===1?-3.2:1.6)),C.rotation.y=T===1?0:Math.PI,T!==1&&(C.position.x=s+(T===0?-3.2:3.2)),C}),d=Hn[3%Hn.length],y=Cn(d.kind,d.palette);y.position.set(zc[0]+.8,kt(...zc),zc[1]),y.rotation.y=-Math.PI/2,n.add(u,m,y,...g);let M=!1;return n.setFilled=(x,T)=>t[x].surface.visible=T,n.setWine=x=>t.forEach(T=>T.surface.material=x?i:e),n.setFeast=x=>{M=x,l.visible=x},n.update=x=>{ur(u,x,M&&Math.sin(x*.6)>.4?2:0),ur(m,x+1,M&&Math.sin(x*.6+1)>.4?2:0),ur(y,x+2,M&&Math.sin(x*.8)>.7?1:0),g.forEach((T,w)=>ur(T,x+w*1.7,M&&Math.sin(x*.7+w*2)>.5?1:0))},n}function mb(){const n=new st,t=Hn[1%Hn.length],e=Cn("hanbok",{...t.palette,top:"#d6d3d1",bottom:"#a8a29e"}),i=Z(new qn(.42,.07,6,18).rotateX(Math.PI/2),ot("#ffffff"),!1);i.position.y=.12,e.head.add(i),n.add(e),n.donkey=Eo("donkey");const s=Z(new Mt(.9,.18,1),ot("#b91c1c"));s.position.y=1.32,n.donkey.add(s),n.add(n.donkey);const o=[0,4].map(d=>{const y=Hn[d%Hn.length],M=Cn(y.kind,y.palette);return M.visible=!1,n.add(M),M});let r=-99;const[a,c]=NS,l=kt(a,c),h=Z(new Ct(.08,.1,4.6,6),ot("#6b4a32"));h.position.set(a+4.5,l+2.3,c);const f=Z(new fn(1.1,2.2),new Xe({map:lb(b("주막"),"#fafaf9","#1c1917"),side:Qe}),!1);f.position.set(a+4.5+.65,l+3.3,c),f.rotation.y=Math.PI/2;const p=Z(new Mt(3.2,.45,2),ot("#a16207"));p.position.set(a-5,l+.22,c-1.5),n.add(h,f,p);const u=Hn[6%Hn.length],m=Cn(u.kind==="robot"?"hanbok":u.kind,{...u.palette,top:"#fef3c7",bottom:"#78716c"});m.position.set(a,l,c),m.rotation.y=Math.PI,n.add(m);let v="lying",g=0;return n.setStage=d=>{if(v=d,i.visible=d!=="lying",e.rotation.set(0,0,0),d==="lying"||d==="bandaged"){const[y,M]=If,x=kt(y,M);e.position.set(y,x+(d==="lying"?.35:-.25),M),d==="lying"?e.rotation.set(-Math.PI/2,0,.3):e.rotation.y=-.6}d==="inn"&&(e.position.set(p.position.x,l+.1,p.position.z),e.rotation.y=Math.PI,n.donkey.position.set(h.position.x+1.2,l,c+1.5),n.donkey.rotation.y=-Math.PI/2,g=1),n.donkey.visible=d==="riding"||d==="inn"},n.startPassers=()=>r=-1,n.setStage("lying"),n.update=(d,y,M,x)=>{r===-1&&(r=d),o.forEach((T,w)=>{const C=(d-r-w*1.2)/13;if(T.visible=C>0&&C<1,!T.visible)return;const L=444+C*86;T.position.set(-4+w*.8,kt(-4,L),L),T.rotation.y=0,ur(T,d,0,4)}),y&&v!=="inn"?(n.donkey.visible=!0,n.donkey.position.set(y[0],kt(y[0],y[1]),y[1]),n.donkey.rotation.y=M,n.donkey.animate(d,x)):n.donkey.animate(d,0),v==="riding"&&(e.position.copy(n.donkey.position).add(new B(0,1.05,0)),e.rotation.set(0,n.donkey.rotation.y,0)),e.animate(d,{speed:0,grounded:!0,emote:g&&Math.sin(d*.7)>.6?1:0,riding:v==="riding"||v==="bandaged"||v==="inn",landed:9}),ur(m,d+3,v==="inn"&&Math.sin(d*.5)>.7?1:0)},n}const Sa=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function ba(n){const t=Hn[n%6];return Cn(t.kind,t.palette)}function ms(n,t,e=1){const i=new xs(new Qi({map:Zs(),color:n,transparent:!0,opacity:e,depthWrite:!1,blending:Gn}));return i.scale.set(t,t,1),i}const gb=new Rr({color:"#3a7ba6",emissive:"#143a57",shininess:70,specular:"#9fc7e6"}),xb=new Xe({color:"#e0f2fe",emissive:"#5b7f97"});function im(n){const t=new st,e=Z(new Zt(1,16,10),gb,!1);e.scale.set(1.5*n,.95*n,4.6*n);const i=Z(new Zt(1,12,6),xb,!1);return i.scale.set(.34*n,.13*n,2.3*n),i.position.set(.25*n,.88*n,0),t.add(e,i),t}const Ip=606.6;function _b(){const n=new st,[t,e]=[13,590],i=kt(t,e),s=ot("#8a6748");for(const[y,M,x]of kc){const T=y-t,w=x-e,C=Math.hypot(T,w)+.5,L=Z(new Ct(.3,.42,C,7).rotateX(Math.PI/2).translate(0,0,C/2),s);L.position.set(t,i+M-.42,e),L.rotation.y=Math.atan2(T,w);const _=Z(new Ct(.75,.6,.24,9),ot("#a17c56"));_.position.set(y,i+M-.12,x),n.add(L,_)}Gt(n);const o=new st,a=[...bo.slice(0,3),[14.3,601.4],[22,603.2],[bo[3][0],bo[3][1]]].map(([y,M],x)=>{const T=ba(x);return T.scale.setScalar(1.25),T.position.set(y,kt(y,M),M),o.add(T),T}),c=Array.from({length:6},(y,M)=>{const x=ba(M+2),T=gl();return T.position.set(.35,.85,.2),x.add(T),o.add(x),{c:x,stop:9.5+Math.floor(M/2)*5+M%2*1.2,z:Ip+(M%2?1.3:-.7)}}),l=new st,h=ms("#fff3c4",5.5);h.position.y=2;const f=ms("#fbbf24",13,.45);f.position.y=2.2,l.add(f,h),o.add(l),n.add(o);const p=new st,u=Z(new Mt(2.6,.14,1.1),ot("#9a3412"));u.position.y=.5,p.add(u);for(const y of[-1.1,1.1]){const M=Z(new Mt(.16,.45,.9),ot("#7c2d12"));M.position.set(y,.22,0),p.add(M)}for(let y=0;y<5;y++){const M=Z(new Zt(.22,10,6),ot(["#fef3c7","#fecaca","#bbf7d0","#fde68a","#fed7aa"][y]));M.scale.y=.5,M.position.set(-1+y*.5,.64,y%2?.2:-.2),p.add(M)}Gt(p),p.position.set(er[0],kt(...er),er[1]-1.1),n.add(p);const m=ot("#eab308",{emissive:"#a16207",emissiveIntensity:.35}),v=bo.map(([y,M])=>{const x=new st;for(let T=0;T<4;T++){const w=Z(new Ct(.3,.3,.09,14),m);w.position.set(T%2*.12,.06+T*.1,T%3*.05),x.add(w)}return Gt(x,{key:"coin-pile"}),x.position.set(y+.7,kt(y,M),M+.5),x.visible=!1,n.add(x),x});let g="before",d=0;return n.setActive=y=>o.visible=y,n.setRepaid=(y,M)=>v[y].visible=M,n.setStage=y=>{g=y,y==="before"&&(d=0),(y==="stopped"||y==="home")&&(d=1),p.visible=y==="home"},n.setActive(!1),n.setStage("before"),n.update=(y,M)=>{if(!o.visible)return;g==="passing"&&(d=Math.min(1,d+M/9));const x=g==="passing"&&d<1;c.forEach(({c:L,stop:_,z:E},N)=>{const z=_+(1-d)*48;L.visible=g!=="before",L.position.set(z,kt(z,E),E),L.rotation.y=x?-Math.PI/2:Math.PI,Sa(L,y+N*.4,!x&&Math.sin(y*.8+N)>.6?1:0,x?5:0)}),l.visible=g!=="before";const T=g==="home"?er[0]+1.8:17+(1-d)*48,w=g==="home"?er[1]+.4:Ip,C=1-Math.exp(-M*3);x?l.position.set(T,kt(T,w),w):l.position.lerp(new B(T,kt(T,w),w),C),h.scale.setScalar(5.5+Math.sin(y*2.4)*.4),a.forEach((L,_)=>{const E=_<3?v[_].visible:_===5?v[3].visible:!1,N=g==="before"||g==="passing";L.rotation.y=N?0:Math.PI,Sa(L,y+_*1.3,E||g==="passing"&&Math.sin(y*1.2+_)>.5?1:0)})},n}function Bf(n,t=1){const e=new st,i=new Ta;i.moveTo(-3,1.1),i.quadraticCurveTo(.5,1.7,4.2,0),i.quadraticCurveTo(.5,-1.7,-3,-1.1),i.closePath();const s=Z(new Aa(i,{depth:1.1,bevelEnabled:!1}).rotateX(-Math.PI/2),ot(n));s.position.y=-.35;const o=Z(new ll(i).rotateX(-Math.PI/2),ot("#e7d3b0"));o.scale.set(.88,1,.8),o.position.y=.77;const r=Z(new Ct(.1,.13,6,7),ot("#6b4a32"));r.position.set(.2,3.7,0);const a=Z(new fn(2.6,3.4,6,1),ot("#fdf6e3",{side:Qe})),c=a.geometry.attributes.position;for(let l=0;l<c.count;l++)c.setZ(l,.45*Math.cos(c.getX(l)/2.6*Math.PI));return a.geometry.computeVertexNormals(),a.rotation.y=Math.PI/2,a.position.set(.35,4.3,0),e.add(s,o,r,a),Gt(e),e.scale.setScalar(t),e}function vb(){const n=new st,t=Bf("#0e7490");t.position.set(Df[0]-12,We,Df[1]+2),t.rotation.y=Math.PI,n.add(t);const e=new st,i=Bf("#0e7490");i.position.set(Uf[0]+5,We,Uf[1]),i.rotation.y=Math.PI;const s=[0,5].map((d,y)=>{const M=ba(d);return M.position.set(-1.4+y*2.6,.77,y?.35:-.3),M.rotation.y=Math.PI/2,M.scale.setScalar(.85),i.add(M),M}),o=gl();o.position.set(.3,.9,.2),s[1].add(o),e.add(i);const r=new st,a=ms("#ffffff",8),c=ms("#fde68a",17,.4);a.position.y=3.4,c.position.y=5;const l=new ae(new fn(22,22).rotateX(-Math.PI/2),new nn({map:Zs(),color:"#fff1c2",transparent:!0,opacity:.55,depthWrite:!1,blending:Gn}));l.position.y=.06;const h=new ae(new Ct(.7,1.5,9,18,1,!0),new nn({color:"#fff7d6",transparent:!0,opacity:.12,side:Qe,depthWrite:!1,blending:Gn}));h.position.y=4.2,r.add(l,c,a,h),r.position.set(Hs[0]-2.5,We,Hs[1]),e.add(r);const f=Array.from({length:22},(d,y)=>{const M=new ae(new fn(1.7,.5).rotateX(-Math.PI/2),new nn({color:"#fde68a",transparent:!0,opacity:.5,depthWrite:!1}));return M.position.set(Hs[0]+3+y*2.8,We+.07,Hs[1]+Math.sin(y*2.3)*.9),e.add(M),M}),p=Array.from({length:26},(d,y)=>{const M=im(.9+y%3*.2),x=y%2?1:-1;return M.position.set(-250+y%13*7.2+y%3,We,668+x*(8.5+y*7%5*4)),e.add(M),M}),u=[0,1].map(()=>{const d=new ae(new js(.75,.9,28).rotateX(-Math.PI/2),new nn({color:"#e0f2fe",transparent:!0,depthWrite:!1}));return e.add(d),d});e.traverse(d=>{const y=d.material;y!=null&&y.transparent&&(d.renderOrder=2)}),n.add(e);let m=0,v=0,g=!1;return n.setActive=d=>{t.visible=d&&!g,e.visible=d&&g},n.setStage=d=>{g=d!=="shore",v=d==="calm"?1:0,d!=="calm"&&(m=0),n.setActive(!0)},n.setStage("shore"),n.update=(d,y,M,x)=>{if(t.position.y=We+Math.sin(d*1.2)*.1,!e.visible)return;m+=(v-m)*Math.min(1,y*1.2);const T=1-.85*m;i.position.y=We+Math.sin(d*1.6)*.28*T,i.rotation.x=Math.sin(d*1.3)*.14*T,s.forEach((w,C)=>Sa(w,d+C,m>.5?1:0)),a.scale.setScalar(7.4+Math.sin(d*2)*.4),h.scale.x=h.scale.z=1+Math.sin(d*1.7)*.07,f.forEach((w,C)=>{w.material.opacity=.22+.3*(.5+.5*Math.sin(d*3-C*.7))+m*.2,w.scale.x=.7+.4*Math.sin(d*2+C)}),p.forEach((w,C)=>{const L=.5+.5*Math.sin(d*1.5+C*1.9);w.scale.y=Math.max(.02,(.25+L*1.15)*T),w.position.y=We-.35*(1-L)}),u.forEach((w,C)=>{const L=(d*.8+C*.5)%1;w.position.set(M.x,We+.09,M.z),w.scale.setScalar(.7+L*(1.6+x*1.6)),w.material.opacity=(1-L)*(.55+x*.4)})},n}function yb(){const n=new st,t=ot("#3f6f94"),e=ot("#dbe7ee"),i=Z(new Zt(1,26,18),t);i.scale.set(9.5,4.6,4.8);const s=Z(new Zt(1,22,12,0,Math.PI*2,Math.PI/2,Math.PI/2),e);s.scale.set(9.2,4.75,4.6),s.position.set(-.4,.15,0);const o=Z(new Zt(1,20,14),new nn({color:"#3b0d1c"}),!1);o.scale.set(1.5,2.1,3),o.position.set(-8.3,.9,0);const r=Z(new qn(1,.13,8,30).rotateY(Math.PI/2),e,!1);r.scale.set(1,2.3,3.2),r.position.set(-8.6,.9,0),n.add(i,s,o,r);for(const a of[-1,1]){const c=Z(new Zt(.75,14,10),ot("#ffffff"),!1);c.position.set(-6.1,2.7,a*3.15);const l=Z(new Zt(.4,12,8),new nn({color:"#111827"}),!1);l.position.set(-6.55,2.8,a*3.6);const h=Z(new sn(1.5,4.4,5),t);h.scale.z=.3,h.position.set(-1.5,-.2,a*5.4),h.rotation.x=a*1.9,n.add(c,l,h)}n.tail=new st,Gt(n);for(const a of[-1,1]){const c=Z(new sn(1.6,5.4,5),t);c.scale.z=.35,c.rotation.set(a*.95,0,-.95),c.position.set(2,1.4,a*1.9),n.tail.add(c)}return Gt(n.tail),n.tail.position.set(8.6,.8,0),n.add(n.tail),n}function Mb(){const n=new st,t=Bf("#7c2d12",1.15);t.position.set(ta[0]+12.5,We,ta[1]+2),n.add(t);const{ship:e,belly:i}=Bs,s=new st,o=ot("#8b5a34"),r=new Ta;r.moveTo(-8.4,2.9),r.lineTo(4,3.3),r.quadraticCurveTo(8,2.6,9.6,0),r.quadraticCurveTo(8,-2.6,4,-3.3),r.lineTo(-8.4,-2.9),r.closePath();const a=Z(new Aa(r,{depth:2.6,bevelEnabled:!1}).rotateX(-Math.PI/2),o);a.position.y=e.y-2.65;const c=Z(new ll(r).rotateX(-Math.PI/2),ot("#d9b98a"));c.position.y=e.y,s.add(a,c);for(let K=0;K<9;K++){const ct=Z(new Mt(.07,.02,5.6),ot("#b48d5c"),!1);ct.position.set(-7.6+K*1.55,e.y+.01,0),s.add(ct)}for(const K of[-1,1]){const ct=Z(new Mt(12.4,.16,.16),o);ct.position.set(-2.2,e.y+.95,K*3.05),ct.rotation.y=K*-.03,s.add(ct);for(let _t=0;_t<6;_t++){const Lt=Z(new Mt(.14,.95,.14),o);Lt.position.set(-8.2+_t*2.4,e.y+.47,K*(2.9+_t*.07)),s.add(Lt)}}const l=Z(new Ct(.16,.22,10,8),ot("#6b4a32"));l.position.set(1.4,e.y+5,-2.5);const h=Z(new Ct(.3,.3,4.6,8).rotateZ(Math.PI/2),ot("#f5ead0"));h.position.set(1.4,e.y+8.6,-2.5),s.add(l),Gt(s),s.add(h);const f=[2,1].map((K,ct)=>{const _t=ba(K);return _t.position.set(-5.2,e.y,ct?1.9:-1.9),_t.rotation.y=Math.PI/2,s.add(_t),_t});s.position.set(e.x,0,e.z);const p=yb(),u=Array.from({length:22},(K,ct)=>{const _t=im(1.4+ct%3*.35),Lt=ct/22*Math.PI*2,et=15+ct*5%4*6;return _t.position.set(e.x+Math.cos(Lt)*et*1.2,We,e.z+Math.sin(Lt)*et),_t.rotation.y=.3*Math.sin(ct),_t}),m=new st;m.add(s,...u),n.add(m,p);const v=new st,g=new Xe({color:"#8f3f58",emissive:"#4a1a2c",emissiveIntensity:.9,side:Jn}),d=9,y=36,M=Z(new Ct(d,d,y,26,1,!0).rotateZ(Math.PI/2),g,!1);v.add(M);for(const K of[-1,1]){const ct=Z(new Zt(d,26,16),g,!1);ct.position.x=K*(y/2),v.add(ct)}v.children.slice(1).forEach((K,ct)=>{const _t=ct?1:-1;K.geometry.dispose(),K.geometry=new Zt(d,26,12,0,Math.PI*2,0,Math.PI/2).rotateZ(-_t*(Math.PI/2))}),v.name="belly";const x=4;v.position.set(i.x,i.y+x,i.z);const T=new st,w=ot("#e7c3b4",{emissive:"#5b3a35",emissiveIntensity:.8});for(let K=0;K<7;K++){const ct=Z(new qn(d-.25,.32,7,34,Math.PI*1.3).rotateZ(-Math.PI*.15).rotateY(Math.PI/2),w,!1);ct.position.set(-18+K*6,x,0),T.add(ct)}const C=Z(new fn(y+13,16.2).rotateX(-Math.PI/2),ot("#7a3349",{emissive:"#3b1523",emissiveIntensity:.9}),!1);C.position.y=0,T.add(C);for(let K=0;K<9;K++){const ct=Z(new ki(.9+K%3*.5,18).rotateX(-Math.PI/2),new Rr({color:"#4a7fa0",emissive:"#16303f",shininess:90,transparent:!0,opacity:.75}),!1);ct.position.set(-17+K*4.2,.02,Math.sin(K*2.1)*5.4),T.add(ct)}const L=Z(new Ct(.75,.75,1.7,12).rotateX(Math.PI/2),ot("#a16207",{emissive:"#3f2606",emissiveIntensity:.6}));L.position.set(-9.5,.75,-5.4);const _=Z(new Mt(4,.12,.3),ot("#d6b27a",{emissive:"#4a3820",emissiveIntensity:.6}));_.position.set(3.5,.12,4.9),_.rotation.y=.5,T.add(L,_),Gt(T),T.position.set(i.x,i.y,i.z);const E=_u.map(([K,ct])=>{const _t=ct>i.z?1:-1,Lt=new st,et=Z(new Ct(.09,.12,2.6,7),ot("#6b4a32",{emissive:"#2a1c12",emissiveIntensity:.8}),!1);et.position.y=1.3;const yt=ot("#6b7280",{emissive:"#1f2937",emissiveIntensity:.6}),It=ot("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.3}),tt=Z(new Ct(.42,.42,.85,12),yt,!1);tt.position.y=2.7;const dt=ms("#ffb347",9,.8);dt.position.y=2.7,dt.visible=!1;const Tt=new ae(new ki(4.2,28).rotateX(-Math.PI/2),new nn({map:Zs(),color:"#f59e0b",transparent:!0,opacity:.55,depthWrite:!1,blending:Gn}));return Tt.position.set(0,.05,-_t*.9),Tt.visible=!1,Lt.add(et,tt,dt,Tt),Lt.position.set(K-i.x,0,ct-i.z+_t*1.1),T.add(Lt),{shade:tt,off:yt,on:It,shine:dt,pool:Tt}}),N=new st,z=ms("#fff3c4",4),D=ms("#fbbf24",12,.5);N.add(D,z),N.position.set(K0[0]-i.x+3,2.4,0),T.add(N),n.add(v,T);const O=new st,G=Array.from({length:5},(K,ct)=>{const _t=ba(ct+1),Lt=Math.PI*(.62+ct*.19),et=ea[0]+Math.cos(Lt)*4.6,yt=ea[1]+Math.sin(Lt)*2.9*(ct%2?-1:1);return _t.position.set(et,kt(et,yt),yt),_t.rotation.y=Math.atan2(ea[0]-et,ea[1]-yt),O.add(_t),_t});n.add(O);let k="pier",X=!1,V=0;const nt=()=>{t.visible=X&&k==="pier",m.visible=X&&k==="storm",p.visible=X&&(k==="storm"||k==="ashore"),v.visible=T.visible=X&&k==="belly",O.visible=X&&(k==="ashore"||k==="city")};return n.setActive=K=>{X=K,nt()},n.setStage=K=>{k=K,V=0,(K==="pier"||K==="storm")&&E.forEach((ct,_t)=>n.setLamp(_t,!1)),nt()},n.setLamp=(K,ct)=>{const _t=E[K];_t.shade.material=ct?_t.on:_t.off,_t.shine.visible=_t.pool.visible=ct},n.setActive(!1),n.update=(K,ct)=>{if(X){if(k==="pier"&&(t.position.y=We+Math.sin(K*1.2)*.12),k==="storm"&&(V=Math.min(1,V+ct/3.5),p.position.set(e.x+20,We-6*(1-Ji(V))+.6+Math.sin(K*1.1)*.35,e.z),p.rotation.set(0,0,0),h.rotation.z=Math.sin(K*2.3)*.08,f.forEach((_t,Lt)=>Sa(_t,K+Lt*.7,1)),u.forEach((_t,Lt)=>{const et=.5+.5*Math.sin(K*1.9+Lt*2.1);_t.scale.y=.3+et*1.1,_t.position.y=We-.5*(1-et)})),k==="ashore"&&(V=Math.min(1,V+ct/14),p.position.set(ta[0]+26+V*60,We+.3-V*5+Math.sin(K*1.4)*.3,ta[1]-4),p.rotation.y=Math.min(1,V*5)*Math.PI),p.tail.rotation.z=Math.sin(K*2)*.25,v.visible){const _t=1+Math.sin(K*1.3)*.015;v.scale.set(1,_t,_t),z.scale.setScalar(4+Math.sin(K*2.6)*.6),E.forEach((Lt,et)=>Lt.shine.visible&&Lt.shine.scale.setScalar(9+Math.sin(K*5+et*2)*.5))}O.visible&&G.forEach((_t,Lt)=>Sa(_t,K+Lt*.9,k==="city"||Math.sin(K*.7+Lt)>.7?1:0))}},n}const tl=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function Hf(n){const t=Hn[n%6],e=Cn(t.kind,t.palette);return e.scale.setScalar(1.2),e}function sm(n,t,e,i,s=3.4){const o=t[0]-n.position.x,r=t[1]-n.position.z,a=Math.hypot(o,r);if(a<.1)return!1;const c=Math.min(a,s*i);return n.position.x+=o/a*c,n.position.z+=r/a*c,n.position.y=kt(n.position.x,n.position.z),n.rotation.y=Math.atan2(o,r),tl(n,e,0,s),!0}const wa=(n,[t,e])=>n.position.set(t,kt(t,e),e),si=(n,t)=>(Math.sin(n*127.1+t*311.7)*43758.5453%1+1)%1;function Sb(n,t,e,i){const s=new js(.01,e,28,4).rotateX(-Math.PI/2),o=s.attributes.position;for(let a=0;a<o.count;a++)o.setY(a,kt(n+o.getX(a),t+o.getZ(a))+.07);s.computeVertexNormals();const r=Z(s,ot(i),!1);return r.position.set(n,0,t),r}function sr(n,t,e,i){const s=new Xe({color:"#4d9a45"}),o=new Xe({color:"#7cb342"}),r=new rn(new sn(.09,1,5).translate(0,.5,0),s,t.length),a=new rn(new Zt(.15,6,5).scale(1,2.1,1),o,t.length),c=[s.color.clone(),o.color.clone()],l=[new Jt(i).multiplyScalar(.85),new Jt(i)];r.castShadow=a.castShadow=!0,n.add(r,a);const h=new Set,f=new _e,p=new vs,u=new Ei,m=new B,v=new B;let g="";const d={set(y,M,x=0){const T=`${y.toFixed(3)}|${M.toFixed(2)}|${x.toFixed(2)}|${h.size}`;if(T!==g){g=T,r.visible=y>.01,a.visible=y>.55,s.color.copy(c[0]).lerp(l[0],M),o.color.copy(c[1]).lerp(l[1],M),t.forEach(([w,C],L)=>{const _=h.has(L)?.12:Math.max(.001,y*e*(.8+si(L,5)*.4));u.set(x*(.9+si(L,6)*.5)+(si(L,7)-.5)*.16,si(L,8)*6,(si(L,9)-.5)*.16),p.setFromEuler(u),m.set(w,kt(w,C)+.05,C),r.setMatrixAt(L,f.compose(m,p,v.set(1,_,1)));const E=new B(0,_,0).applyQuaternion(p).add(m),N=h.has(L)?.001:Math.max(.001,(y-.5)*2);a.setMatrixAt(L,f.compose(E,p,v.set(N,N,N)))});for(const w of[r,a])w.instanceMatrix.needsUpdate=!0,w.computeBoundingSphere()}},setCut(y,M=!1){y||h.clear(),t.forEach(([x,T],w)=>(M||y&&Math.hypot(y[0]-x,y[1]-T)<2.2)&&h.add(w)),g=""}};return d.set(0,0),d}function bb(){const n=new st,t=Z(new Zt(.2,8,6),ot("#57534e"));t.scale.set(.8,.85,1.4),t.position.y=.26;const e=Z(new Zt(.13,8,6),ot("#44403c"));e.position.set(0,.42,.24);const i=Z(new sn(.05,.16,5).rotateX(Math.PI/2),ot("#f59e0b"));i.position.set(0,.41,.42);const s=Z(new Mt(.16,.04,.3),ot("#292524"));return s.position.set(0,.3,-.36),n.add(t,e,i,s),Gt(n,{key:"field-bird"})}function wb(){const n=new st,t=new st,e={path:"#d6c3a0",rock:"#b8b0a3",thorn:"#8a7a52",good:"#6b4a2f"},i=Nf+.6,s=(g,d,y,M=i-1)=>Array.from({length:d},(x,T)=>{const w=T*2.39996+y,C=M*Math.sqrt((T+.6)/d);return[g[0]+Math.cos(w)*C,g[1]+Math.sin(w)*C]});for(const g of Bn){const[d,y]=g.at;if(t.add(Sb(d,y,i,e[g.key])),g.key==="path")for(let M=0;M<10;M++){const[x,T]=[d-4+M*.9,y+(M%2?.35:-.35)],w=Z(new ki(.22,8).rotateX(-Math.PI/2),ot("#bfa77d"),!1);w.scale.x=1.5,w.position.set(x,kt(x,T)+.1,T),t.add(w)}if(g.key==="rock"&&s(g.at,26,1.1,i-.4).forEach(([M,x],T)=>{const w=.22+si(T,1)*.4,C=Z(new ru(w,0),ot(T%3?"#8d8880":"#a8a29e"));C.position.set(M,kt(M,x)+w*.45,x),C.rotation.set(T,T*2,0),t.add(C)}),g.key==="good")for(let M=-3;M<=3;M++){const x=Math.sqrt(Math.max(0,(i-.5)**2-(M*1.25)**2))*2,T=Z(new Ct(.2,.2,x,6).rotateZ(Math.PI/2),ot("#59391f"),!1);T.position.set(d,kt(d,y+M*1.25)+.02,y+M*1.25),t.add(T)}}Gt(t),n.add(t);const o=new st,[r,a]=Bn.find(g=>g.key==="thorn").at;s([0,0],34,.4,i-.5).forEach(([g,d],y)=>{for(let M=0;M<3;M++){const x=Z(new sn(.09,1.2,4).translate(0,.6,0),ot(y%2?"#3f5d2a":"#55652f"));x.position.set(g,kt(r+g,a+d),d),x.rotation.set((si(y,M)-.5)*1.8,0,(si(M,y)-.5)*1.8),o.add(x)}}),Gt(o),o.position.set(r,0,a),n.add(o);const c={path:sr(n,s(Bn[0].at,14,2),.3,"#d6b25e"),rock:sr(n,s(Bn[1].at,18,2),.8,"#a98a4f"),good:sr(n,s(fa.at,26,2),1.5,"#e8b93a"),thorn:sr(n,s(Bn[3].at,18,2),1,"#8a8a4a")},l=sr(n,s(fa.at,80,4),1.6,"#eec04a"),h=new st;for(const[g,d]of s(Bn[0].at,24,3,i-1.6)){const y=Z(new Zt(.09,6,4),ot("#e9c46a"),!1);y.position.set(g,kt(g,d)+.12,d),h.add(y)}Gt(h),n.add(h);const f=Array.from({length:4},()=>bb());n.add(...f);const p=zf.map(g=>{const d=new st;for(let M=0;M<9;M++){const x=Z(new Ct(.05,.05,1.5,5).translate(0,.75,0),ot("#e3b341"));x.rotation.set((si(M,3)-.5)*.6,0,(si(M,4)-.5)*.6),d.add(x)}const y=Z(new Ct(.26,.26,.16,10),ot("#b45309"));return y.position.y=.72,d.add(y),Gt(d,{key:"sheaf"}),wa(d,g),n.add(d),d}),u={path:-1,rock:-1,thorn:-1,good:-1};let m=-1;n.reset=g=>{for(const d of Bn)u[d.key]=g?99:-1;m=g?99:-1,l.setCut(null),c.good.setCut(null),p.forEach(d=>d.visible=!1)},n.sow=g=>{const d=Bn.find(y=>y.at===g);d&&u[d.key]<0&&(u[d.key]=0)},n.ripen=()=>m=0,n.reap=g=>{const d=zf.indexOf(g);d<0||(p[d].visible=!0,l.setCut(g),c.good.setCut(g))},n.reset(!1);const v=(g,d,y)=>Ji(Math.min(1,Math.max(0,(g-d)/y)));return n.update=(g,d)=>{for(const E of Bn)u[E.key]>=0&&(u[E.key]+=d);m>=0&&(m+=d);const y=u.path;h.visible=y>=0&&y<3.4;const[M,x]=Bn[0].at;f.forEach((E,N)=>{const z=v(y,.8+N*.15,1),D=v(y,4+N*.12,1.3);if(E.visible=y>.8&&D<1,!E.visible)return;const O=N*1.7+.4,G=(1-z)*9+D*14,k=M+Math.cos(O)*(1.7+G),X=x+Math.sin(O)*(1.7+G);E.position.set(k,kt(M,x)+.1+(1-z)*6+D*8,X),E.rotation.set(z===1&&D===0?Math.max(0,Math.sin(g*9+N))*.7:0,-O-Math.PI/2+(D?Math.PI:0),0)}),c.path.set(0,0);const T=u.rock;c.rock.set(v(T,.2,1.4),v(T,2.4,1.6),v(T,2.8,1.8)*1.1);const w=u.thorn;c.thorn.set(v(w,.4,2)*.6*(1-.35*v(w,3,2)),v(w,3,2),v(w,3,2)*.5),o.scale.y=.55+1.1*v(w,1.2,3.2);const C=v(u.good,.6,5),L=v(m,.2,3),_=v(m,1.6,2.6);c.good.set(C*(.5+.5*L),_),l.set(L,_)},n}const wo=1.35,Vf=n=>6.6-n*.62;function Eb(n){const t=Vf(n),e=new st,i=Z(new Mt(t,wo-.08,t),ot(n%2?"#c9774a":"#b9653c"));i.position.y=wo/2,e.add(i);for(const o of[.36,.72,1.08]){const r=Z(new Mt(t+.04,.05,t+.04),ot("#8a4526"),!1);r.position.y=o,e.add(r)}for(const o of[0,1,2,3]){const r=Math.round(t/1.3);for(let a=0;a<r;a++){const c=Z(new Mt(.05,.32,.05),ot("#8a4526"),!1),l=(a+.5-r/2)*1.3,[h,f]=o<2?[l,(o?1:-1)*t*.502]:[(o===2?1:-1)*t*.502,l];c.position.set(h,[.2,.54,.9][a%3],f),e.add(c)}}const s=Z(new Mt(t+.22,.12,t+.22),ot("#e2b48b"));return s.position.y=wo-.06,e.add(s),Gt(e,{key:`babel-${n}`})}function Tb(){const n=new st,t=kt(...nr),e=new st;e.position.set(nr[0],t,nr[1]),n.add(e);const i=Z(new Mt(9.5,.9,9.5),ot("#d6c6a8"));i.position.y=.05;const s=new st;s.add(i);for(let D=0;D<24;D++){const O=Z(new Mt(.8,.36,.42),ot(D%3?"#c06a3e":"#a95730"));O.position.set(7+D%4*.86,.2+Math.floor(D/8)*.38,2+Math.floor(D/4)%2*.5),s.add(O)}const o=Z(new Zt(1.5,14,8,0,Math.PI*2,0,Math.PI/2),ot("#a8623c"));o.position.set(-8,0,2);const r=Z(new Ct(.55,.55,.3,12).rotateX(Math.PI/2),ot("#3b1d10"),!1);r.position.set(-8,.45,3.35),s.add(o,r);const a=Z(new Mt(.5,17,.5),ot("#7c5a3a"));a.position.set(-5.8,8.2,-1),s.add(a),Gt(s),e.add(s);const c=Array.from({length:fs},(D,O)=>{const G=Eb(O);return e.add(G),G}),l=D=>.5+D*wo;let h=0,f=[];const p=()=>c.forEach((D,O)=>{D.visible=O<h,D.position.set(f[O]??0,l(O),0),D.rotation.set(0,0,0)}),u=new st,m=Z(new Mt(12,.36,.36),ot("#8b6843"));m.position.set(-.4,0,-1);const v=Z(new Mt(.2,.2,1.4),ot("#8b6843"));v.position.set(0,0,-.4),u.add(Gt(new st().add(m))),e.add(u);const g=new st;g.add(v);const d=Z(new Ct(.05,.05,2,6),ot("#d6c6a8"),!1);d.position.y=-1,g.add(d),u.add(g);const y=new ae(new Mt(1,wo-.1,1),new Xe({color:"#c9774a"}));y.castShadow=!0,y.position.y=-2-wo/2,g.add(y);const M=new Jt("#c9774a"),x=new Jt("#4ade80"),T=new st;n.add(T);const w=[[-157,410.5],[-143.5,410],[-155,413],[-145,413.5],[-160,405],[-140,405]],C=w.map((D,O)=>{const G=Hf(O);return wa(G,D),T.add(G),G}),L=D=>{const{at:O}=vr[D%3];return[O[0]+(D<3?-.9:.9),O[1]-1.6]};let _=!1,E=null,N=l(0)+4.4;n.setActive=D=>{T.visible=u.visible=D},n.reset=D=>{h=D?fs:0,f=D?[.1,-.25,.2,-.1,.35,.1]:[],_=!1,E=null,N=l(h)+4.4,C.forEach((O,G)=>{wa(O,w[G]),O.rotation.y=Math.atan2(nr[0]-w[G][0],nr[1]-w[G][1])}),p()},n.aim=(D,O)=>{g.position.x=D,y.material.color.copy(O?x:M)},n.drop=(D,O)=>{const G=c[h];G&&(E={f:G,t:0,from:u.position.y-2-wo,x:D,landed:O,y0:l(h)},G.visible=!0,O&&(f[h]=D*.4,h+=1))},n.scatter=()=>_=!0;const z=[new B,new B,new B];return Object.defineProperty(n,"speakers",{value:z}),n.setActive(!1),n.reset(!1),n.update=(D,O)=>{if(E){const k=E;k.t+=O;const X=14*k.t*k.t;if(k.landed){const V=Math.max(k.y0,k.from-X),nt=Math.min(1,k.t/.45);k.f.position.set(k.x+((f[h-1]??0)-k.x)*nt,V,0),V===k.y0&&nt===1&&(E=null)}else{const V=Math.sign(k.x)||1;k.f.position.set(k.x+V*k.t*5,k.from-X,0),k.f.rotation.z=-V*k.t*3,k.f.position.y<-3&&(E=null)}E||p()}if(!T.visible)return;N+=(l(Math.min(h,fs-1))+4.4-N)*Math.min(1,O*2.5),u.position.y=N;const G=Math.min(h,fs-1);y.visible=h<fs&&(!E||E.t>.7),y.scale.set(Vf(G),1,Vf(G)),C.forEach((k,X)=>{_&&sm(k,L(X),D,O)||(_&&(k.rotation.y=0),tl(k,D+X*.7,!_&&Math.sin(D*1.4+X*2)>.3||_&&X<3&&Math.sin(D*1.6+X)>0?1:0))}),z.forEach((k,X)=>k.set(C[X].position.x,C[X].position.y+3,C[X].position.z))},n}function Mh(){const n=new st,t=Z(new Zt(.5,10,7),ot("#d8b984"));t.scale.set(1,.82,.8),t.position.y=.4;const e=Z(new sn(.2,.28,8),ot("#c9a56b"));e.position.y=.88;const i=Z(new qn(.15,.04,5,10).rotateX(Math.PI/2),ot("#92400e"));return i.position.y=.8,n.add(t,e,i),Gt(n,{key:"grain-sack"})}function Ab(){const n=new st,[t,e]=VS,i=kt(t,e),s=new st;s.position.set(t,i,e);const o=ot("#e7d3a8"),r=(tt,dt,Tt,bt,se,pt,ut=o)=>{const P=Z(new Mt(tt,dt,Tt),ut);P.position.set(bt,se,pt),s.add(P)};r(11,5,6,0,2.5,0),r(11.8,.5,6.8,0,5.2,0,ot("#c79a5b")),r(2.6,3.2,.2,0,1.6,3.05,ot("#5b3a21")),r(3.2,.4,.4,0,3.4,3.1,ot("#a16207"));for(const tt of[-3.7,3.7])r(1.2,1.2,.2,tt,3.1,3.02,ot("#7c5a3a"));for(const tt of[-3.6,0,3.6]){const dt=Z(new Ct(1.6,1.7,3,16),ot("#f0dfb8"));dt.position.set(tt,6.8,0);const Tt=Z(new Zt(1.65,16,8,0,Math.PI*2,0,Math.PI/2),ot("#b7793a"));Tt.position.set(tt,8.3,0),s.add(dt,Tt)}Gt(s),n.add(s);const[a,c]=Ff,l=new st;l.position.set(a,kt(a,c),c-1.8);const h=new st,f=Z(new Ct(.6,.75,.22,14),ot("#7c5a3a"));f.position.y=.11;const p=Z(new Ct(.1,.13,2.9,8),ot("#8b6843"));p.position.y=1.5,h.add(f,p),Gt(h);const u=new st;u.position.y=2.9;const m=Z(new Mt(4.4,.14,.14),ot("#a16207"));u.add(m);const v=[-2.1,2.1].map(tt=>{const dt=new st;dt.position.x=tt;const Tt=Z(new Ct(.03,.03,1.5,5),ot("#d6c6a8"),!1);Tt.position.y=-.75;const bt=Z(new Ct(.95,.7,.16,16),ot("#d4a24a"));return bt.position.y=-1.55,dt.add(Tt,bt),Gt(dt,{key:"scale-pan"}),u.add(dt),dt});l.add(h,u),n.add(l);const g=[[-.4,0,.2],[.4,0,.2],[0,0,-.4],[-.2,.6,0],[.3,.62,.05]].map(([tt,dt,Tt])=>{const bt=Mh();return bt.scale.setScalar(.72),bt.position.set(tt,-1.5+dt,Tt),v[0].add(bt),bt}),[d,y]=jc,M=new st;for(const tt of[-1,1]){const dt=Z(new Mt(.24,3,.24),ot("#7c2d12"));dt.position.set(tt,1.5,0),M.add(dt)}const x=Z(new Mt(2.7,.26,.4),ot("#9a3412"));x.position.y=3,M.add(x),Gt(M),M.position.set(d,kt(d,y),y-1.8);const T=new st,w=Z(new Ct(.42,.62,1,16),ot("#ca8a04",{emissive:"#713f12",emissiveIntensity:.3}));w.position.y=-.8,T.add(w),T.position.y=2.95,M.add(T),n.add(M);const C=28,L=new st;L.position.set(t+7.2,i,e+2),n.add(L);const E=Mh().children.map(tt=>tt).map(tt=>{const dt=new rn(tt.geometry,tt.material,C);return dt.castShadow=dt.receiveShadow=!0,dt.count=0,L.add(dt),dt}),N=tt=>Array.from({length:70},(dt,Tt)=>[tt+Tt%7*1.05+si(Tt,1)*.3,378+Math.floor(Tt/7)*1.5+si(Tt,2)*.3]),z=new st,D=[N(100),N(137)].map(tt=>{const[dt,Tt]=[tt[0][0]+3.2,385],bt=new fn(8.6,16.5,4,8).rotateX(-Math.PI/2),se=bt.attributes.position;for(let ut=0;ut<se.count;ut++)se.setY(ut,kt(dt+se.getX(ut),Tt+se.getZ(ut))+.06);const pt=Z(bt,ot("#8a6a42"),!1);return pt.position.set(dt,0,Tt),z.add(pt),sr(n,tt,1.4,"#e8b93a")});Gt(z),n.add(z);const O=new st;n.add(O);const k=[[130,398.5],[133,399.5],[136,398.5]].map((tt,dt)=>{const Tt=Hf(dt+1);return wa(Tt,tt),Tt.rotation.y=-Math.PI/2-.5,O.add(Tt),Tt}),X=[[86,408],[84,411],[87,414]],V=Zc.map((tt,dt)=>{const Tt=Hf(dt+3);O.add(Tt);const bt=Mh();return bt.scale.setScalar(.8),bt.position.set(0,1.75,-.1),bt.visible=!1,Tt.add(bt),{c:Tt,s:bt}});let nt=!1,K=!1,ct=0,_t=!1,Lt=!1,et=0,yt=0,It=1;return n.setScale=tt=>{It=tt,g.forEach((dt,Tt)=>dt.visible=Tt<tt)},n.setStock=(tt,dt)=>{const Tt=new _e,bt=Math.min(C,Math.max(0,tt));for(const se of E){se.count=bt;for(let pt=0;pt<bt;pt++){const ut=Math.floor(pt/dt);se.setMatrixAt(pt,Tt.makeRotationY(si(pt,3)*.8).setPosition(ut*1.12,pt%dt*.72,(si(pt,2)-.5)*.16))}se.instanceMatrix.needsUpdate=!0,se.computeBoundingSphere()}},n.setLean=tt=>K=tt,n.setMood=tt=>nt=tt,n.ring=()=>et=1,n.callBrothers=()=>_t=!0,n.give=(tt,dt)=>{const Tt=Zc.indexOf(tt);Tt>=0&&(V[Tt].s.visible=!0),Lt=dt},n.setActive=tt=>O.visible=tt,n.reset=tt=>{nt=!1,K=!1,ct=0,_t=Lt=!1,n.setScale(1),n.setStock(tt?7:0,1),V.forEach(({c:dt,s:Tt},bt)=>{wa(dt,X[bt]),Tt.visible=!1})},n.setActive(!1),n.reset(!1),n.update=(tt,dt)=>{ct+=((K?1:0)-ct)*Math.min(1,dt*1.6),Math.abs(ct-(K?1:0))<.01&&(ct=K?1:0);for(const Tt of D)Tt.set(1-.72*ct,1-.35*ct,ct*.7);yt+=(It*.05-yt)*Math.min(1,dt*5),u.rotation.z=yt;for(const Tt of v)Tt.rotation.z=-yt;et=Math.max(0,et-dt*.45),T.rotation.x=Math.sin(tt*9)*.5*et,O.visible&&(k.forEach((Tt,bt)=>{tl(Tt,tt+bt,nt?0:Math.sin(tt*1.1+bt*2)>.4?1:0),Tt.rotation.x=nt?.22:0}),V.forEach(({c:Tt},bt)=>{Tt.visible=_t,!(!_t||sm(Tt,Rb[bt],tt,dt,6))&&(Tt.rotation.y=Math.PI/2+.4,tl(Tt,tt+bt*.8,Lt?2:0))}))},n}const Rb=Zc.map(([n,t])=>[n-1.3,t]),Cb=[[118.2,605.6],[116,603.4],[118.2,618.4]],Lp=[[113.4,605.2],[120,600.2],[113.6,618.8],[120.2,623.8],[114.6,601.2],[124,596.8],[115.6,621.4],[124.4,627.2]],ia=Zs(),Sh=new B(yr[0],33,yr[1]),Dp=2.7,wc=n=>({o:n,move:(t,e,i=0)=>n.animate(t,{speed:e,grounded:!0,emote:i,riding:!1,landed:9})}),bh=n=>({o:n,move:(t,e)=>n.animate(t,e/4)});function Up(n,t=1.2){const e=Hn[n],i=Cn(e.kind,e.palette);return i.scale.setScalar(t),i}const qi=(n,[t,e])=>n.position.set(t,kt(t,e),e),Kr=(n,[t,e])=>n.rotation.y=Math.atan2(t-n.position.x,e-n.position.z);function Gf(n,[t,e],i){const s=t-n.o.position.x,o=e-n.o.position.z,r=Math.hypot(s,o);return r>.001&&(n.o.rotation.y=Math.atan2(s,o)),qi(n.o,[t,e]),r/Math.max(i,.001)}function wh(n,t,e,i,s=7){const{x:o,z:r}=n.o.position,a=Math.hypot(t[0]-o,t[1]-r);if(a<.1)return!0;const c=Math.min(1,s*i/a);return Gf(n,[o+(t[0]-o)*c,r+(t[1]-r)*c],i),n.move(e,s),!1}const ei=(n,t)=>(Math.sin(n*127.1+t*311.7)*43758.5453%1+1)%1,Eh=(n,t)=>(n%t+t)%t;function Np(n,t,e,i){const s=new js(.01,e,32,6).rotateX(-Math.PI/2),o=s.attributes.position;for(let a=0;a<o.count;a++)o.setY(a,kt(n+o.getX(a),t+o.getZ(a))+.12);const r=new ae(s,new nn({map:ia,color:i,transparent:!0,depthWrite:!1,blending:Gn}));return r.position.set(n,0,t),r}function Pb(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=(o,r,a,c)=>{t.save(),t.translate(128,128),t.rotate(a);const l=t.createLinearGradient(0,0,o,0);l.addColorStop(0,`rgba(255,255,255,${c})`),l.addColorStop(1,"rgba(255,240,190,0)"),t.fillStyle=l,t.beginPath(),t.moveTo(0,-r),t.lineTo(o,0),t.lineTo(0,r),t.fill(),t.restore()};for(let o=0;o<4;o++)e(o===1?126:108,9,o*Math.PI/2,1);for(let o=0;o<4;o++)e(62,7,Math.PI/4+o*Math.PI/2,.8);const i=t.createRadialGradient(128,128,0,128,128,70);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,248,215,0.75)"),i.addColorStop(1,"rgba(255,230,160,0)"),t.fillStyle=i,t.fillRect(0,0,256,256);const s=new $n(n);return s.colorSpace=Je,s}function Ib(){const n=document.createElement("canvas");n.width=64,n.height=128;const t=n.getContext("2d");for(let e=0;e<128;e++){const i=5+e/128*27,s=t.createLinearGradient(32-i,0,32+i,0);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.5,`rgba(255,255,255,${.85-e/128*.6})`),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(32-i,e,i*2,1)}return new $n(n)}function Lb(){const n=new st,t=ot("#8b5e34"),e=ot("#6b4423"),i=(a,c,l,h,f,p,u=t)=>{const m=Z(new Mt(a,c,l),u);m.position.set(h,f,p),n.add(m)};i(9.6,3.4,.25,0,1.7,-3);for(const a of[-1,1])i(.25,3.4,4.2,a*4.7,1.7,-.9),i(.36,3.7,.36,a*4.7,1.85,3,e);for(const a of[.9,1.9,2.9])i(9.7,.08,.32,0,a,-3,e);i(10,.35,.4,0,3.6,3,e);const s=(a,c,l,h)=>{const f=Z(new Ct(a,a,c,18,1,!1,0,Math.PI).rotateZ(Math.PI/2),ot(l));f.scale.y=.5,f.position.y=h,n.add(f)};s(4.5,11,"#c08f45",3.55),s(3.5,10.6,"#f1f5f9",4.18);const o=ot("#e2bd63"),r=Z(new Ct(4.4,4.6,.1,24),o,!1);r.scale.z=.75,r.position.set(0,.08,.4),n.add(r);for(const[a,c,l,h]of[[-1.1,.4,-1.8,1.1],[.6,.5,-2,1.3],[1.9,.3,-1.5,.8]]){const f=Z(new Zt(h,10,7),o);f.scale.y=.6,f.position.set(a,c,l),n.add(f)}return Gt(n),qi(n,yr),n.rotation.y=-Math.PI/2,n}function Db(){const n=new st,t=ot("#7c4a26");for(const i of[-1,1]){const s=Z(new Mt(.1,.6,1.9),t);s.position.set(i*.5,.82,0),s.rotation.z=-i*.35;const o=Z(new Mt(1,.5,.1),t);o.position.set(0,.8,i*.9),n.add(s,o);for(const r of[-1,1]){const a=Z(new Mt(.1,1,.1),t);a.position.set(r*.22,.42,i*.75),a.rotation.z=r*.5,n.add(a)}}const e=Z(new Zt(.5,12,7),ot("#facc6b",{emissive:"#f59e0b",emissiveIntensity:.55}),!1);return e.scale.set(1,.42,1.75),e.position.y=.95,n.add(e),Gt(n),qi(n,vi),n}function Ub(){const n=new st,t=Z(new Mt(.8,.42,.55),ot("#7c2d12"));t.position.y=.22,n.add(t);for(let l=0;l<7;l++){const h=Z(new Zt(.13,8,6),ot("#facc15",{emissive:"#a16207",emissiveIntensity:.6}),!1);h.position.set((ei(l,1)-.5)*.6,.47+ei(l,2)*.1,(ei(l,3)-.5)*.36),n.add(h)}const e=new st,i=Z(new Zt(.34,14,10),ot("#4d7c6f"));i.position.y=.34;const s=Z(new Ct(.2,.24,.2,12),ot("#d6b46a"));s.position.y=.68,e.add(i,s);for(let l=0;l<3;l++){const h=Z(new Zt(.07+l*.03,8,6),ot("#e2e8f0",{transparent:!0,opacity:.45-l*.1}),!1);h.position.set(Math.sin(l*2)*.08,.92+l*.22,0),e.add(h)}const o=new st,r=Z(new Ct(.16,.3,.7,14),ot("#7e22ce"));r.position.y=.36;const a=Z(new Ct(.1,.1,.26,10),ot("#d6b46a"));a.position.y=.82;const c=Z(new Zt(.11,8,6),ot("#92400e"));return c.position.y=.98,o.add(r,a,c),[n,e,o].map((l,h)=>(Gt(l),qi(l,[118.7,Yc[h].at[1]+(h-1)*-1.6]),l.rotation.y=-.4,l))}const zp=620,Nb={r:26,h:20};function zb(n){const t=new st;t.add(Lb(),Db());const e=bh(Eo("cow")),i=bh(Eo("donkey"));qi(e.o,[123.4,608.9]),qi(i.o,[123.4,615.1]),e.o.rotation.y=-Math.PI/2+.35,i.o.rotation.y=-Math.PI/2-.35,t.add(e.o,i.o);const s=Ub();t.add(...s);const o=ms("#ffe2a0",5.5,.8);o.position.set(vi[0],kt(...vi)+1.35,vi[1]);const r=Np(...vi,9,"#ffce7a");t.add(o,r);const a=new xs(new Qi({map:Pb(),transparent:!0,depthWrite:!1,fog:!1,blending:Gn}));a.position.copy(Sh);const c=new Qi({map:Ib(),color:"#fff3c4",transparent:!0,opacity:0,depthWrite:!1,fog:!1,blending:Gn}),l=kt(...yr),h=new xs(c);h.scale.x=13,h.position.copy(Sh),t.add(a,h);const f=760,p=170,u=new Float32Array(f*3),m=new Float32Array(f*3);for(let Y=0;Y<f;Y++){const rt=ei(Y,1)*Math.PI*2,at=.07+ei(Y,2)*.9,Dt=Math.sqrt(1-at*at);u.set([Math.cos(rt)*Dt*900,at*900,Math.sin(rt)*Dt*900],Y*3);const At=.45+ei(Y,3)*.55;m.set([At,At,At*(.8+ei(Y,4)*.2)],Y*3)}const v=new tn;v.setAttribute("position",new mn(u,3)),v.setAttribute("color",new mn(m,3));const g=new Uc({size:3.2,sizeAttenuation:!1,map:ia,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,blending:Gn}),d=new sh(v,g);d.frustumCulled=!1,t.add(d);const y=new Float32Array(zp*3),M=new tn;M.setAttribute("position",new mn(y,3));const x=new Uc({size:.34,map:ia,color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),T=new sh(M,x);T.frustumCulled=!1,t.add(T);const[w,C]=[-42.5,764.5],L=ms("#fff2c0",44,0);L.position.set(w,kt(w,C)+17,C);const _=Np(w,C,24,"#ffe9ad"),E=new Float32Array(78);for(let Y=0;Y<26;Y++){const rt=ei(Y,5)*Math.PI*2,at=3+ei(Y,6)*8;E.set([Math.cos(rt)*at,ei(Y,7)*9,Math.sin(rt)*at],Y*3)}const N=new tn;N.setAttribute("position",new mn(E,3));const z=new Uc({size:1.5,map:ia,color:"#fff3c4",transparent:!0,opacity:0,depthWrite:!1,blending:Gn}),D=new sh(N,z);D.position.set(w,kt(w,C)+8,C),t.add(L,_,D);const O=14,G=new nn({map:ia,color:"#ffdf80",transparent:!0,opacity:0,depthWrite:!1,blending:Gn}),k=new rn(new fn(3.4,3.4).rotateX(-Math.PI/2),G,O);k.count=0,k.frustumCulled=!1,t.add(k);for(const Y of[o,r,a,h,T,L,_,D,k])Y.renderOrder=2;const X=new st,V=ot("#d9b36c"),nt=ir.map((Y,rt)=>{const at=Up([5,0,2][rt]),Dt=Z(new sn(.78,.42,18),V);Dt.position.y=.52,at.head.add(Dt);const At=Z(new Ct(.035,.045,2,6),ot("#6b4a32"));return At.position.set(.62,.95,.18),at.add(At),X.add(at),{...wc(at),awake:!1}}),K=Fc.map(([Y,rt],at)=>{const Dt=Up([1,4,3][at],1.15),At=rt>680?1:-1,U=gl();return U.position.set(.3,.8,.2),Dt.add(U),X.add(Dt),{...wc(Dt),from:[Y,rt+At*4.6],to:[Y,rt+At*2.4],called:!1}}),ct=[-1,1].map(Y=>{const rt=Y<0?Cn("hanbok",{top:"#dbeafe",bottom:"#3b82f6",accent:"#1e40af",skin:"#ffe4cf",hair:"#2b2118"}):Cn("hanbok",{top:"#e7d3a8",bottom:"#92602f",accent:"#5b3418",skin:"#f3d2b5",hair:"#3f2d20"});return rt.scale.setScalar(1.15),qi(rt,[vi[0]+1.4,vi[1]+Y*2.1]),Kr(rt,vi),rt.rotation.order="YXZ",rt.rotation.x=.16,X.add(rt),wc(rt)}),_t=Array.from({length:Lp.length},(Y,rt)=>{if(rt%2){const At=bh(Eo("camel"));return X.add(At.o),At}const at=Cn("hanbok",[{top:"#fde68a",bottom:"#7c2d12",accent:"#b91c1c",skin:"#c68a5e",hair:"#1c1917"},{top:"#c4b5fd",bottom:"#312e81",accent:"#facc15",skin:"#f3d2b5",hair:"#57534e"},{top:"#99f6e4",bottom:"#134e4a",accent:"#f97316",skin:"#8d5a3a",hair:"#1c1917"},{top:"#fecdd3",bottom:"#881337",accent:"#fde68a",skin:"#e0ac84",hair:"#292524"}][rt/2]);at.scale.setScalar(1.2);const Dt=Z(new qn(.4,.16,8,18).rotateX(Math.PI/2),ot(["#fafaf9","#fde68a","#fb923c","#a5b4fc"][rt/2]));return Dt.position.y=.4,at.head.add(Dt),X.add(at),wc(at)});let Lt="field",et=!1,yt=!1,It=0,tt=0,dt=0,Tt=0,bt=0,se=1,pt=[0,0],ut=!1;const P=[0,0,0];t.setActive=Y=>{yt=Y,Y?t.add(X):X.removeFromParent()},t.setStage=Y=>{Lt=Y,Y==="road"&&(pt=[0,462],_t.forEach((rt,at)=>qi(rt.o,[0,462-(at+1)*Dp])),ut=!1)},t.wake=Y=>{const rt=ir.indexOf(Y);rt>=0&&(nt[rt].awake=!0)},t.knock=Y=>{const rt=Fc.indexOf(Y);rt>=0&&(K[rt].called=!0)},t.give=Y=>{const rt=Yc.findIndex(at=>at.at===Y);rt>=0&&(P[rt]=Math.max(P[rt],.01))},t.setPath=Y=>{if(bt=Y.length?1:0,!Y.length)return;const rt=new _e;k.count=Math.min(O,Y.length),Y.slice(0,O).forEach(([at,Dt],At)=>k.setMatrixAt(At,rt.makeTranslation(at,kt(at,Dt)+.16,Dt))),k.instanceMatrix.needsUpdate=!0},t.reset=Y=>{et=Y,Lt=Y?"end":"field",dt=Tt=Y?1:0,tt=bt=0,ut=!1,nt.forEach((rt,at)=>{rt.awake=!1,rt.o.rotation.set(0,at*2.1+.4,0),qi(rt.o,ir[at])}),K.forEach(rt=>{rt.called=!1,qi(rt.o,rt.from)}),P.fill(Y?1:0)},t.setActive(!1),t.reset(!1);function Kt(Y,rt,at){const Dt=Math.hypot(at[0]-vi[0],at[1]-vi[1]);if(Lt==="field")nt.forEach((A,q)=>{A.awake?(Kr(A.o,at),A.o.rotation.x=0,A.o.position.y=kt(...ir[q]),A.move(Y+q,0,1)):(A.move(Y*.5+q,0),A.o.rotation.x=.3+Math.sin(Y*1.2+q)*.05,A.o.position.y=kt(...ir[q])-.32)});else if(Lt==="doors"||Lt==="search"){const A=Jc(nt.map(q=>[q.o.position.x,q.o.position.z]),at,2.3);nt.forEach((q,it)=>{q.o.rotation.x=0,q.move(Y+it,Gf(q,A[it],rt))})}else nt.forEach((A,q)=>{wh(A,Cb[q],Y+q,rt)&&(Kr(A.o,vi),A.move(Y+q,0,Lt==="end"?1:0))});K.forEach((A,q)=>{A.o.visible=A.called&&(Lt==="field"||Lt==="doors"||Lt==="search"),!(!A.o.visible||!wh(A,A.to,Y,rt,2.4))&&(Kr(A.o,Fc[q]),A.move(Y+q,0,1))}),ct.forEach((A,q)=>{A.move(Y*.7+q,0)});const At=Lt==="road"||Lt==="guide"||Lt==="end";for(const A of _t)A.o.visible=At;if(!At)return;if(Lt==="road"){const A=Math.min(kf[1]-5,pt[1]+8*rt);pt=[kf[0],A]}else pt=at;if(Lt!=="road"&&Dt<17&&(ut=!0),ut){_t.forEach((A,q)=>{wh(A,Lp[q],Y+q,rt,8)&&(Kr(A.o,vi),A.move(Y+q,0,Lt==="end"?1:0))});return}const U=Jc(_t.map(A=>[A.o.position.x,A.o.position.z]),pt,Dp);_t.forEach((A,q)=>A.move(Y+q,Gf(A,U[q],rt)))}return t.update=(Y,rt,{me:at,eye:Dt,night:At})=>{const U=(F,wt,St)=>F+Math.max(-St*rt,Math.min(St*rt,wt-F));It+=rt,e.move(Y,0),i.move(Y+2,0);const A=et||yt,q=.35+.65*At;o.visible=r.visible=A,o.material.opacity=.8*q*(.92+Math.sin(Y*2.1)*.08),r.material.opacity=.75*q,dt=U(dt,et||yt&&!["field","doors"].includes(Lt)?1:0,.5);const it=Ji(dt)*At;a.visible=h.visible=it>.01;const lt=Ji(Math.min(1,Math.max(0,(Math.hypot(at[0]-yr[0],at[1]-yr[1])-22)/50)));if(se+=(lt-se)*Math.min(1,rt*1.5),a.position.y=l+9.8+(Sh.y-l-9.8)*se,h.scale.y=a.position.y-l,h.position.y=(a.position.y+l)/2,a.scale.setScalar((9+8*se)*(.4+.6*Ji(dt))*(1+(n?0:Math.sin(Y*2.4)*.05))),a.material.opacity=it,c.opacity=it*.4,Tt=U(Tt,et||Lt==="end"?1:0,.35),g.opacity=At*.95,d.visible=A&&At>.02,d.visible&&(d.position.copy(Dt),v.setDrawRange(0,Math.round(p+(f-p)*Tt))),x.opacity=U(x.opacity,yt&&!n?.9:0,.5),T.visible=x.opacity>.01,T.visible){const{r:F,h:wt}=Nb;for(let St=0;St<zp;St++){const Wt=Math.sin(It*.9+St)*.5;y[St*3]=Dt.x+Eh(ei(St,8)*F*2+Wt+It*.5-Dt.x,F*2)-F,y[St*3+1]=Dt.y+Eh(ei(St,9)*wt-It*(1.3+ei(St,10)*.9)-Dt.y,wt)-wt*.55,y[St*3+2]=Dt.z+Eh(ei(St,11)*F*2-Wt-Dt.z,F*2)-F}M.attributes.position.needsUpdate=!0}tt=U(tt,yt&&Lt==="field"?1:0,.55),L.visible=_.visible=D.visible=tt>.01,L.material.opacity=.75*tt,_.material.opacity=.7*tt,z.opacity=tt,n||(D.rotation.y=Y*.12),G.opacity=U(G.opacity,bt*(n?1:.88+Math.sin(Y*4)*.12),1.2),k.visible=G.opacity>.01,s.forEach((F,wt)=>{P[wt]>0&&(P[wt]=Math.min(1,P[wt]+rt*2.5)),F.visible=P[wt]>0,F.scale.setScalar(Math.max(.01,1.25*Ji(P[wt])))}),yt&&Kt(Y,rt,at)},t}const kb=3.6;function kp(n,t){return kb*Math.sin(Math.PI*2*n/(4.4-.2*t))}function Fb(n,t=!1){return Math.min(2.6,(t?1.5:1.2)+.3*n)}const Fp=44032,Th="aeiou",Ob="bcdfghjklmnpqrstvwxyz";function Bb(n,t){const e=n.toLowerCase(),i=Th.includes(e)?Th:Ob;if(!i.includes(e))return n;const s=i[(i.indexOf(e)+(i===Th?2:7+t%5))%i.length];return n===e?s:s.toUpperCase()}function Hb(n,t){if(t<=0)return n;const e=[...n].map((i,s)=>{const o=i.charCodeAt(0)-Fp;if((s*7+3)%10/10>=t)return i;if(o<0||o>11171)return Bb(i,s);const a=(Math.floor(o/588)+5+s)%19,c=(Math.floor(o%588/28)+4+s*3)%21;return String.fromCharCode(Fp+a*588+c*28+(o%28&&t>.6?0:o%28))});return t>=.8?e.join("").split(" ").reverse().join(" "):e.join("")}const Vn={good:10,lean:3,eaten:6},el=7,Vb=5,Gb=(Vn.eaten-Vn.lean)*el;function Wb(n){if(Vn.good-n<Vn.eaten)return{stock:[n],end:"hungry",say:ee`한 해에 ${Vn.good-n}자루만 남아 이웃이 배고파요. ${Vn.eaten}자루는 먹어야 해요`};const t=Array.from({length:el},(i,s)=>n*(s+1)),e=n*el;return e<Gb?{stock:t,end:"short",say:ee`${e}자루로는 모자라요. 흉년에는 해마다 ${Vn.eaten-Vn.lean}자루씩, 일곱 해가 부족해요`}:{stock:t,end:"ok",say:ee`창고에 ${e}자루가 모였어요`}}function Xb(n,t){if(Vn.lean+n<Vn.eaten)return{stock:[t-n],end:"little",say:ee`거둔 ${Vn.lean}자루에 ${n}자루를 더해도 모자라요. ${Vn.eaten}자루는 있어야 해요`};const e=[];let i=t;for(let s=1;s<=el;s++){if(i<n)return{stock:[...e,0],end:"out",say:ee`${s}년째에 창고가 비었어요. 조금씩 아껴서 나눠야 해요`};i-=n,e.push(i)}return{stock:e,end:"ok",say:b("일곱 해를 모두 넘겼어요")}}const $b=20,qb=8,Yb=4,jb=n=>({best:n,stuck:0,shown:0});function Zb(n,t,e){const i=Math.max(0,n.shown-e);if(t<n.best-Yb)return{best:t,stuck:0,shown:i};const s=n.stuck+e;return s>=$b?{best:t,stuck:0,shown:qb}:{best:n.best,stuck:s,shown:i}}function Kb(n,t,e){const i=Math.atan2(t[0]-e[0],t[1]-e[1])-n,s=Math.atan2(Math.sin(i),Math.cos(i));return Math.abs(s)<.45?"ahead":Math.abs(s)>2.5?"behind":s>0?"left":"right"}function Jb(n,t,e){const i=[];let s=t;for(let o=1;o<n.length;o++){const[r,a]=n[o-1],[c,l]=n[o],h=Math.hypot(c-r,l-a);let f=s;for(;f<=h&&i.length<e;f+=t)i.push([r+(c-r)*f/h,a+(l-a)*f/h]);s=f-h}return i}const Ec=605;function Op([n,t],e){if(e[0]<50)return[...n>98?[[98,Ec]]:[],...n>4?[[0,Ec]]:[],e];if(n>98)return[e];const s=t>640;return[...n<-4&&s?[[0,680]]:n<4&&!s?[[0,Ec]]:[],s?[100,680]:[98,Ec],e]}const om={tour:["walk","building","scooter"],story:["walk","chapter"]},Qb=6;function tw(n,t){return{done:new Set,walked:0,last:[n,t],building:null}}function ew(n,t,e){const i=Math.hypot(e.x-n.last[0],e.z-n.last[1]);n.last=[e.x,e.z],i<3&&(n.walked+=i),n.walked>=Qb&&n.done.add("walk"),e.nearBuilding&&n.done.add("building"),e.riding&&n.done.add("scooter"),e.inStory&&n.done.add("chapter");const s=om[t].find(o=>!n.done.has(o))??null;if(s==="building"&&!n.building){const o=r=>{const a=r.door[0]-e.x,c=r.door[1]-e.z,l=-a*Math.sin(e.yaw)-c*Math.cos(e.yaw),h=a*Math.cos(e.yaw)-c*Math.sin(e.yaw);return Math.hypot(a,c)-.1*h+(l>0?0:1e3)};n.building=[...Ue].sort((r,a)=>o(r)-o(a))[0]}return s}function nw(n,t,e){return n==="walk"?b(t?"왼쪽 원을 밀어서 걸어 보세요":"W를 눌러 앞으로 걸어 보세요"):n==="building"?ee`노란 표시를 따라 ${(e==null?void 0:e.place)??b("건물")} 앞으로 가 보세요`:b(n==="scooter"?t?"스쿠터 옆에서 타기를 눌러 보세요":"스쿠터 옆에서 E를 눌러 타 보세요":t?"보라색 표시에서 시작 버튼을 눌러요":"보라색 표시로 가서 E로 시작해요")}const ua=[{key:"qa",emoji:"🧩",place:b("검수소"),title:b("꼬인 도형 풀기"),brief:b("꼭짓점을 끌어 꼬인 선을 풀고 검수 도장을 받아 보세요."),stamp:b(`검수
통과`),real:b("실제 프로젝트는 PostGIS가 꼬인 자리를 찾아 주고(ST_IsValidDetail), 버튼 한 번으로 고쳐요(ST_MakeValid). 검사를 통과한 버전만 배포할 수 있어요.")},{key:"sql",emoji:"📚",place:b("도서관"),title:b("빨리 찾기"),brief:b("한 계정의 최근 발송 이력 20건을 두 가지 방법으로 찾아 보세요."),stamp:`281
→ 23`,real:b("PostgreSQL 16에 합성 데이터 3만 건을 넣고 잰 값이에요. 조회 조건도 함께 고쳤고, 두 방법의 결과 20건은 순서까지 같았어요.")},{key:"twin",emoji:"🔧",place:b("관제센터"),title:b("터진 관 막기"),brief:b("물이 새는 관을 보고 잠글 밸브를 골라 보세요. 단수되는 집은 적을수록 좋아요."),stamp:b(`누수
차단`),real:b("실제 데모에서는 관을 고르면 잠글 밸브와 단수되는 건물을 바로 계산해 보여줘요. 상수·가스·전력 세 가지 망이 있어요.")}],Tc=n=>ua.some(t=>t.key===n),Gi=[640,360],Bp=24,iw=6,sw=6e3,Ac=[{name:b("창고 건물"),points:[[170,90],[470,270],[470,90],[170,270]]},{name:b("길모퉁이 땅"),points:[[150,130],[330,60],[500,130],[230,300],[430,290]]}];function ow(n,t,e,i){const s=t[0]-n[0],o=t[1]-n[1],r=i[0]-e[0],a=i[1]-e[1],c=s*a-o*r;if(Math.abs(c)<1e-9)return null;const l=((e[0]-n[0])*a-(e[1]-n[1])*r)/c,h=((e[0]-n[0])*o-(e[1]-n[1])*s)/c;return l>=0&&l<=1&&h>=0&&h<=1?[n[0]+s*l,n[1]+o*l]:null}function rw(n,t,e){const i=e[0]-t[0],s=e[1]-t[1],o=i*i+s*s,r=o?Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/o)):0;return Math.hypot(n[0]-t[0]-i*r,n[1]-t[1]-s*r)}function Hp(n){const t=n.length,e=s=>n[(s+1)%t];for(let s=0;s<t;s++)for(let o=s+2;o<t;o++){if(s===0&&o===t-1)continue;const r=ow(n[s],e(s),n[o],e(o));if(r)return{ok:!1,reason:"cross",at:r}}for(let s=0;s<t;s++)for(let o=0;o<t;o++)if(o!==s&&(o+1)%t!==s&&rw(n[s],n[o],e(o))<iw)return{ok:!1,reason:"touch",at:n[s]};const i=Math.abs(n.reduce((s,o,r)=>s+o[0]*e(r)[1]-e(r)[0]*o[1],0))/2;return i<sw?{ok:!1,reason:"flat",at:[n.reduce((s,o)=>s+o[0],0)/t,n.reduce((s,o)=>s+o[1],0)/t]}:{ok:!0,area:i}}function Vp(n,t,e){const i=(s,o)=>Math.max(Bp,Math.min(o-Bp,s));return n.map((s,o)=>o===t?[i(e[0],Gi[0]),i(e[1],Gi[1])]:s)}const or=281,Ah=23,aw=47,cw=n=>Math.min(or,n+aw),lw=[{title:b("상태"),columns:"status",right:!1,note:b("‘발송 완료’만 모으면 모든 계정의 이력이 섞여 있어요. 우리 계정을 또 골라내야 해요.")},{title:b("계정 → 상태 → 최신순"),columns:"account_no, status, sent_at DESC, id DESC",right:!0,note:b("우리 계정의 ‘발송 완료’ 자리로 바로 가서, 최신순으로 20건만 읽고 멈췄어요. 따로 정렬할 일도 없어요.")},{title:b("최신순"),columns:"sent_at DESC",right:!1,note:b("최신순이지만 다른 계정 이력이 사이사이 끼어 있어요. 우리 것 20건이 나올 때까지 계속 넘겨야 해요.")}],yu=[{id:"W-SRC",label:b("배수지"),kind:"source"},{id:"V-W1",label:b("간선밸브"),kind:"valve"},{id:"W-J1",label:b("분기 맨홀"),kind:"junction"},{id:"V-W2",label:b("북측밸브"),kind:"valve"},{id:"V-W3",label:b("남측밸브"),kind:"valve"},{id:"W-B1",label:b("시청 별관"),kind:"building",homes:180},{id:"W-B2",label:b("복합문화센터"),kind:"building",homes:120},{id:"W-B3",label:b("중앙오피스텔"),kind:"building",homes:310},{id:"W-B4",label:b("남부주상복합"),kind:"building",homes:240}],da=[{id:"PW-1",from:"W-SRC",to:"V-W1"},{id:"PW-2",from:"V-W1",to:"W-J1"},{id:"PW-3",from:"W-J1",to:"V-W2"},{id:"PW-4",from:"W-J1",to:"V-W3"},{id:"PW-5",from:"V-W2",to:"W-B1"},{id:"PW-6",from:"V-W2",to:"W-B2"},{id:"PW-7",from:"V-W3",to:"W-B3"},{id:"PW-8",from:"V-W3",to:"W-B4"}],Rh=[{pipe:"PW-5",brief:b("시청 별관으로 가는 관이 터졌어요. 어느 밸브를 잠글까요?")},{pipe:"PW-2",brief:b("이번에는 가운데 굵은 관이 터졌어요. 물은 양쪽에서 새요.")}],Gp=n=>yu.find(t=>t.id===n).kind,rm=n=>da.find(t=>t.id===n);function am(n,t,e){const i=new Set(n),s=new Set,o=n.filter(r=>!t(r));for(;o.length;){const r=o.shift();for(const a of da){if(a.id===e||a.from!==r&&a.to!==r)continue;s.add(a.id);const c=a.from===r?a.to:a.from;i.has(c)||(i.add(c),t(c)||o.push(c))}}return{nodes:i,pipes:s}}function hw(n){const{from:t,to:e}=rm(n),i=am([t,e],s=>Gp(s)==="valve").nodes;return new Set([...i].filter(s=>Gp(s)==="valve"))}function nl(n,t){const{from:e,to:i}=rm(n),s=am(["W-SRC"],a=>t.has(a),n),o=new Set(s.pipes);[e,i].some(a=>s.nodes.has(a)&&!t.has(a))&&o.add(n);const r=yu.filter(a=>a.kind==="building"&&!s.nodes.has(a.id));return{wet:o,dry:r.map(a=>a.id),homes:r.reduce((a,c)=>a+c.homes,0)}}function fw(n,t){const e=hw(n),i=nl(n,t),s=nl(n,e).homes;return{verdict:i.wet.has(n)?"leak":i.homes>s?"wide":[...e].some(r=>!t.has(r))?"back":"ok",homes:i.homes,best:s}}const uw="http://www.w3.org/2000/svg";function Ge(n,t,e,i){const s=document.createElementNS(uw,n);for(const[o,r]of Object.entries(t))s.setAttribute(o,String(r));return i!==void 0&&(s.textContent=i),e==null||e.append(s),s}function dw(n,t){let e=null;n.innerHTML=`
    <div class="room-head"><span class="emoji" aria-hidden="true"></span><div><span class="d-label"></span><h2 id="room-title" tabindex="-1"></h2></div>
      <button type="button" class="room-close" data-close aria-label="${b("체험 닫기")}">✕</button></div>
    <p class="room-brief"></p>
    <div class="room-stage"></div>
    <p class="room-say" role="status"></p>
    <div class="room-acts"></div>`;const i=M=>n.querySelector(M),s=i(".room-stage"),o=i(".room-acts"),r=(M,x="")=>{i(".room-say").textContent=M,i(".room-say").className=`room-say ${x}`};function a(M,x,T="btn-primary",w=o){const C=document.createElement("button");return C.type="button",C.className=T,C.textContent=M,C.addEventListener("click",x),w.append(C),C}function c(M){i(".room-brief").textContent=M,s.replaceChildren(),o.replaceChildren(),i("h2").focus()}function l(M=0){const x=Ac[M];c(ee`${M+1}/${Ac.length} · ${x.name} — 꼭짓점을 끌어서 꼬인 선을 풀어 주세요.`);let T=x.points;const w=Ge("svg",{viewBox:`0 0 ${Gi[0]} ${Gi[1]}`,class:"floor",role:"group","aria-label":ee`꼬인 도형: ${x.name}`}),C=Ge("g",{class:"grid"},w);for(let X=40;X<Gi[0];X+=40)Ge("line",{x1:X,y1:0,x2:X,y2:Gi[1]},C);for(let X=40;X<Gi[1];X+=40)Ge("line",{x1:0,y1:X,x2:Gi[0],y2:X},C);const L=Ge("polygon",{"fill-rule":"evenodd"},w),_=Ge("g",{class:"mark"},w);Ge("circle",{r:20},_),Ge("path",{d:"M-7 -7L7 7M7 -7L-7 7"},_);const E=T.map((X,V)=>{const nt=Ge("g",{class:"dot",tabindex:0,role:"button","aria-label":ee`꼭짓점 ${V+1}. 방향키로 옮겨요`},w);return Ge("circle",{r:15},nt),Ge("text",{"text-anchor":"middle",dy:6},nt,String(V+1)),nt.addEventListener("keydown",K=>{const ct={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]};ct[K.key]&&(K.preventDefault(),T=Vp(T,V,[T[V][0]+ct[K.key][0],T[V][1]+ct[K.key][1]]),z())}),nt}),N=a(b("도장 받기"),()=>{if(Hp(T).ok){if(M+1<Ac.length)return l(M+1);d(b("두 도형 모두 검수를 통과했어요!"))}});function z(){const X=Hp(T);L.setAttribute("points",T.map(V=>V.join(",")).join(" ")),w.classList.toggle("good",X.ok),E.forEach((V,nt)=>V.setAttribute("transform",`translate(${T[nt].join(" ")})`)),_.style.display=X.ok?"none":"",X.ok||_.setAttribute("transform",`translate(${X.at.map(Math.round).join(" ")})`),N.disabled=!X.ok,N.textContent=X.ok?M+1<Ac.length?b("통과! 다음 도형 →"):b("검수 도장 받기"):b("선을 풀면 통과"),X.ok?r(b("선이 풀렸어요. 이제 면적을 제대로 잴 수 있어요."),"ok"):r({cross:b("빨간 표시에서 선이 서로 지나가요. 이대로는 면적도 틀리게 나와요."),touch:b("꼭짓점이 다른 선에 붙어 있어요. 조금 더 떼어 주세요."),flat:b("너무 납작해요. 조금 더 펼쳐 주세요.")}[X.reason],"bad")}let D=null;const O=X=>{const V=w.getBoundingClientRect();return[(X.clientX-V.left)/V.width*Gi[0],(X.clientY-V.top)/V.height*Gi[1]]},G=(X,V)=>Math.hypot(T[V][0]-X[0],T[V][1]-X[1]);w.addEventListener("pointerdown",X=>{const V=O(X),nt=T.map((K,ct)=>ct).sort((K,ct)=>G(V,K)-G(V,ct))[0];G(V,nt)>60||(D=nt,w.setPointerCapture(X.pointerId),E[nt].classList.add("held"))}),w.addEventListener("pointermove",X=>{D!==null&&(T=Vp(T,D,O(X)),z())});const k=()=>{D=null,E.forEach(X=>X.classList.remove("held"))};w.addEventListener("pointerup",k),w.addEventListener("pointercancel",k),s.append(w),z()}const h=40;function f(M){const x=Math.ceil(M/h),T=Ge("svg",{viewBox:`0 0 ${h*16} ${x*16}`,class:"shelf","aria-hidden":"true"}),w=Array.from({length:M},(C,L)=>Ge("rect",{x:L%h*16+1.5,y:Math.floor(L/h)*16+1.5,width:13,height:13,rx:2.5},T));return{svg:T,fill:C=>w.forEach((L,_)=>L.classList.toggle("read",_<C))}}function p(M,x){const T=document.createElement("div");T.className="lane",T.innerHTML=`<div class="lane-top"><b>${M}</b><span class="n"></span></div>`;const w=f(x);return T.append(w.svg),s.append(T),{fill(C){w.fill(C),T.querySelector(".n").textContent=ee`${C}칸 읽음`}}}function u(){c(b("도서관에 이력 3만 건이 있어요. ACC-00001 계정의 ‘발송 완료’ 중 가장 최근 20건을 찾아 주세요. (한 칸 = 읽은 버퍼 1개)"));let M=0;const x=p(b("① 책장을 처음부터 넘기기"),or);x.fill(0),r(b("먼저 색인 없이 찾아 봐요. 버튼을 눌러 책장을 넘기세요."));const T=a(b("📖 넘기기"),()=>{if(M=cw(M),x.fill(M),M<or){r(M>or/2?b("20건쯤은 이미 봤지만 멈출 수 없어요. 더 최근 것이 뒤에 있을지도 몰라요."):b("아직이에요. 다른 계정 이력이 잔뜩 섞여 있어요."));return}T.remove(),r(ee`${or}칸을 다 읽고, 모은 것을 최신순으로 정렬하고서야 20건을 골랐어요. 이번엔 색인 카드를 골라 보세요.`,"bad"),w()});function w(){const C=document.createElement("div");C.className="cards",C.setAttribute("role","group"),C.setAttribute("aria-label",b("색인 카드 고르기"));for(const L of lw){const _=a("",()=>{if(r(L.note,L.right?"ok":"bad"),!L.right)return _.classList.add("wrong");C.remove(),p(b("② 색인 카드로 찾기"),Ah).fill(Ah),a(b("결과 보기"),()=>d(ee`같은 20건인데 읽은 양이 ${or}칸에서 ${Ah}칸으로 줄었어요!`)).focus()},"index-card",C);_.innerHTML=`<small>${b("색인")}</small><b>${L.title}</b><code>${L.columns}</code>`}s.append(C),C.firstElementChild.focus()}}const m={"W-SRC":[52,140],"V-W1":[160,140],"W-J1":[262,140],"V-W2":[370,72],"V-W3":[370,208],"W-B1":[560,36],"W-B2":[560,106],"W-B3":[560,176],"W-B4":[560,246]},v={"W-SRC":[180,30],"V-W1":[180,98],"W-J1":[180,164],"V-W2":[92,224],"V-W3":[268,224],"W-B1":[47,316],"W-B2":[136,316],"W-B3":[224,316],"W-B4":[313,316]};function g(M=0){const{pipe:x,brief:T}=Rh[M];c(`${M+1}/${Rh.length} · ${T}`);const w=innerWidth<620,C=w?v:m,L=new Set,_=Ge("svg",{viewBox:w?"0 0 360 350":"0 0 640 282",class:"pipes",role:"group","aria-label":b("상수관 그림. 밸브를 누르면 잠기고 열려요")}),E=da.map(k=>Ge("line",{x1:C[k.from][0],y1:C[k.from][1],x2:C[k.to][0],y2:C[k.to][1],class:k.id===x?"pipe broken":"pipe"},_)),N=da.find(k=>k.id===x),z=Ge("g",{class:"burst",transform:`translate(${(C[N.from][0]+C[N.to][0])/2} ${(C[N.from][1]+C[N.to][1])/2})`},_);Ge("circle",{r:15},z),Ge("text",{"text-anchor":"middle",dy:6},z,"💥");const D=[];for(const k of yu){const[X,V]=C[k.id],nt=Ge("g",{class:`node ${k.kind}`,transform:`translate(${X} ${V})`},_);if(k.kind==="building"){const K=w?82:124;Ge("rect",{x:-K/2,y:-26,width:K,height:52,rx:9},nt),Ge("text",{"text-anchor":"middle",dy:-4,class:"name"},nt,k.label);const ct=Ge("text",{"text-anchor":"middle",dy:15,class:"state"},nt);D.push(()=>{const _t=nl(x,L).dry.includes(k.id);nt.classList.toggle("dry",_t),ct.textContent=_t?ee`단수 ${k.homes}세대`:ee`${k.homes}세대`})}else if(k.kind==="valve"){nt.setAttribute("tabindex","0"),nt.setAttribute("role","switch"),nt.setAttribute("aria-label",ee`${k.label} 잠그기`),Ge("circle",{r:30,class:"hit"},nt),Ge("circle",{r:19},nt);const K=Ge("path",{d:"M-9 0H9M0 -9V9",class:"wheel"},nt),ct=w&&k.id!=="V-W1"?X<180?-26:26:0,_t=w?Ge("text",{class:"name","text-anchor":ct<0?"end":"start",x:ct||26,dy:5},nt):Ge("text",{class:"name","text-anchor":"middle",dy:k.id==="V-W3"?38:-28},nt),Lt=()=>{L.delete(k.id)||L.add(k.id),O()};nt.addEventListener("click",Lt),nt.addEventListener("keydown",et=>{et.key!=="Enter"&&et.key!==" "||(et.preventDefault(),Lt())}),D.push(()=>{const et=L.has(k.id);nt.classList.toggle("shut",et),nt.setAttribute("aria-checked",String(et)),K.setAttribute("transform",et?"rotate(45)":""),_t.textContent=et?ee`${k.label} 잠금`:k.label})}else Ge("circle",{r:k.kind==="source"?22:9},nt),k.kind==="source"&&(Ge("text",{"text-anchor":"middle",dy:7,class:"pic"},nt,"💧"),Ge("text",{class:"name","text-anchor":w?"start":"middle",x:w?30:0,dy:w?5:-30},nt,k.label))}function O(){const{wet:k,homes:X}=nl(x,L);da.forEach((V,nt)=>E[nt].classList.toggle("wet",k.has(V.id))),z.classList.toggle("leaking",k.has(x));for(const V of D)V();r(L.size?ee`지금 ${X?ee`${X}세대가 단수예요`:b("단수된 집은 없어요")}. ${k.has(x)?b("물은 아직 새고 있어요."):b("새던 물은 멈췄어요.")}`:b("밸브를 눌러 잠가 보세요."))}const G=a(b("이대로 수리 시작"),()=>{const k=fw(x,L);if(k.verdict==="leak")return r(b("아직 물이 새고 있어요. 배수지에서 터진 곳까지 오는 길을 막아야 해요."),"bad");if(k.verdict==="wide")return r(ee`물은 멈췄지만 ${k.homes}세대가 단수예요. 터진 곳에 더 가까운 밸브만 잠그면 ${k.best}세대로 줄어요.`,"bad");if(k.verdict==="back")return r(b("위쪽 물은 멈췄지만, 아래쪽 관에 남은 물이 거꾸로 흘러나와요. 양쪽을 모두 막아 주세요."),"bad");if(M+1<Rh.length){r(ee`딱 맞아요! 단수를 ${k.best}세대로 막았어요.`,"ok"),_.classList.add("done"),G.remove(),a(b("다음 관 →"),()=>g(M+1)).focus();return}d(b("두 곳 모두 막았어요! 굵은 관은 네 건물이 다 단수라 우회 급수가 필요해요."))});s.append(_),O()}function d(M){const x=e,T=Ue.find(L=>L.key===x.key);c("");const w=document.createElement("div");w.className="room-end",w.innerHTML='<span class="stamp" aria-hidden="true"></span><div><strong></strong><p></p></div>',w.querySelector(".stamp").textContent=x.stamp,w.querySelector("strong").textContent=M,w.querySelector("p").textContent=x.real,s.append(w),r("");const C=document.createElement("a");C.className="btn-primary",C.href=T.href,C.target="_blank",C.rel="noreferrer",C.textContent=T.href.includes("duduri97.github.io")?b("진짜 데모 열기 ↗"):b("진짜 저장소 열기 ↗"),C.addEventListener("click",()=>t.project(x.key)),o.append(C),a(b("다시 해 보기"),()=>y(x),"btn-ghost"),a(b("섬으로 돌아가기"),()=>n.close(),"btn-ghost"),C.focus(),t.solved(x.key)}function y(M){({qa:l,sql:u,twin:g})[M.key]()}return i("[data-close]").addEventListener("click",()=>n.close()),n.addEventListener("close",()=>{e=null,s.replaceChildren(),o.replaceChildren(),t.closed()}),{open(M){e||(e=ua.find(x=>x.key===M),i(".emoji").textContent=e.emoji,i(".d-label").textContent=ee`${e.place} · 30초 체험`,i("h2").textContent=e.title,y(e),n.showModal(),i("h2").focus(),t.started(M))},get current(){return(e==null?void 0:e.key)??null}}}const pw=n=>n<.8?[1080,1350]:[1600,1e3],Rc=n=>String(n).padStart(2,"0"),mw=n=>`portfolio-world-${n.getFullYear()}${Rc(n.getMonth()+1)}${Rc(n.getDate())}-${Rc(n.getHours())}${Rc(n.getMinutes())}.png`,gw=n=>`${n.getFullYear()}. ${n.getMonth()+1}. ${n.getDate()}.`,Us=44,xw=150,sa='"Pretendard Variable", Pretendard, sans-serif';function _w(n,t,e){const{width:i,height:s}=n,o=document.createElement("canvas");o.width=i+Us*2,o.height=s+Us+xw;const r=o.getContext("2d");r.fillStyle="#fffdf7",r.fillRect(0,0,o.width,o.height),r.drawImage(n,Us,Us);const a=Us+s;return r.textBaseline="middle",r.fillStyle="#18181b",r.font=`800 50px ${sa}`,r.fillText(t,Us+4,a+56),r.fillStyle="#71717a",r.font=`500 27px ${sa}`,r.fillText(`${gw(e)}  ·  duduri97.github.io/world`,Us+4,a+106),r.save(),r.translate(o.width-Us-104,a+32),r.rotate(-.16),r.globalAlpha=.9,r.strokeStyle=r.fillStyle="#4f46e5",r.lineWidth=6,r.beginPath(),r.arc(0,0,84,0,Math.PI*2),r.fillStyle="rgba(255, 253, 247, 0.88)",r.fill(),r.stroke(),r.lineWidth=2,r.beginPath(),r.arc(0,0,73,0,Math.PI*2),r.stroke(),r.fillStyle="#4f46e5",r.textAlign="center",r.font=`800 32px ${sa}`,r.fillText("WORLD",0,-8),r.font=`700 19px ${sa}`,r.fillText("duduri97",0,24),r.restore(),o}function vw(n,t){let e="",i=!1;return n.addEventListener("close",()=>{URL.revokeObjectURL(e),n.replaceChildren(),i?t.retake():t.closed(),i=!1}),n.addEventListener("click",s=>{s.target===n&&n.close()}),{get open(){return n.open},async show(s,o){var f,p;const r=new Date;await((f=document.fonts)==null?void 0:f.load(`800 50px ${sa}`,o).catch(()=>{}));const a=await new Promise(u=>_w(s,o,r).toBlob(u,"image/png"));if(!a)return t.failed();e=URL.createObjectURL(a);const c=mw(r);n.innerHTML=`
        <div class="room-head"><div><span class="d-label">duduri97 · Portfolio World</span><h2 id="photo-title" tabindex="-1">${b("📷 기념사진")}</h2></div>
          <button type="button" class="room-close" data-close aria-label="${b("사진 닫기")}">✕</button></div>
        <img class="photo" src="${e}" alt="">
        <p class="photo-note">${b("사진은 이 브라우저 안에서만 만들어지고, 어디에도 보내지 않아요.")}</p>
        <div class="room-acts"><a class="btn-primary" download="${c}" href="${e}">${b("사진 저장")}</a><button type="button" class="btn-ghost" data-share hidden>${b("공유하기")}</button><button type="button" class="btn-ghost" data-again>${b("다시 찍기")}</button></div>`,n.querySelector("img").alt=ee`포트폴리오 월드에서 찍은 기념사진. 장소는 ${o}`,n.querySelector("[data-close]").addEventListener("click",()=>n.close()),n.querySelector("[data-again]").addEventListener("click",()=>{i=!0,n.close()}),n.querySelector("[download]").addEventListener("click",()=>t.kept("save"));const l=n.querySelector("[data-share]"),h={files:[new File([a],c,{type:"image/png"})],title:"Portfolio World",url:`https://duduri97.github.io/world/${Wi==="en"?"?lang=en":""}`};l.hidden=!((p=navigator.canShare)!=null&&p.call(navigator,h)),l.addEventListener("click",()=>{navigator.share(h).then(()=>t.kept("share"),()=>{})}),n.showModal(),n.querySelector("h2").focus()}}}const Hi=(n,t)=>{var e,i;return(i=(e=window.portalBeacon)==null?void 0:e.trackWorld)==null?void 0:i.call(e,n,t)},Pt=n=>document.getElementById(n),Ns=matchMedia("(prefers-reduced-motion: reduce)").matches,Ui=matchMedia("(pointer: coarse)").matches,ho=Ui||Math.min(innerWidth,innerHeight)<600,Bc=Pt("d-menu");document.addEventListener("click",n=>{Bc.open&&!Bc.contains(n.target)&&(Bc.open=!1)});function yw(){try{const n=document.createElement("canvas");return!!(n.getContext("webgl2")||n.getContext("webgl"))}catch{return!1}}Ym(document.body);document.documentElement.dataset.ready="";yw()?Mw():(Pt("intro").hidden=!0,Pt("nogl").hidden=!1);function cs(n,t){try{const e=localStorage.getItem(n);return e?JSON.parse(e):t}catch{return t}}function ls(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}function Mw(){const n=Pt("world"),t=new HM({canvas:n,antialias:!ho,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,ho?1.25:1.75)),t.shadowMap.enabled=!ho,t.shadowMap.type=$p,t.outputColorSpace=Je;const e=n2(),i=N2(),s=Math.min(8,t.capabilities.getMaxAnisotropy()),o=L2(e,{anisotropy:s,lowPower:ho}),{scene:r,ground:a,sun:c,hemi:l,sea:h}=o,f=eS(i,{anisotropy:s,lowPower:ho});r.add(f.group);const p=CS();r.add(p);const u=[a,f.ground,f.group.getObjectByName("bridge-deck")],m=new gp(_p(e,i)),v=new gp([..._p(e,i),...HS]);let g=m;function d(){g=it==="story"?v:m,So(_.x,_.z,g)&&!So(_.x,_.z,m)&&(_=tr(..._.x<0?mo:jc))}const y=new yi(55,1,.3,2e3),M="duduri97-world-visited",x="duduri97-world-char",T="duduri97-world-coins",w="duduri97-world-missions",C=new URLSearchParams(location.hash.slice(1)).get("at"),L=Ue.find(S=>S.key===C);let _=tr(...L?L.door:KM),E=0,N=.36,z=Ui?17:15,D=null,O=[],G=null,k=!1,X=0,V=!1,nt=!1,K=null,ct=cs(x,"hanbok");ct in X0||(ct="hanbok");let _t=0,Lt=0,et=-1,yt=!0;const It=new Set,tt={x:0,y:0},dt=new Set(cs(M,[])),Tt="duduri97-world-trials",bt=new Set(cs(Tt,[]).filter(Tc));let se=dt.size>=Ue.length;const pt=new Set(cs(T,[])),ut=cs(w,{});let P=null;const Kt=Pt("btn-lang");Kt.textContent=Wi==="ko"?"EN":"한국어",Kt.setAttribute("aria-label",Wi==="ko"?"English":"한국어"),Kt.lang=Wi==="ko"?"en":"ko",Kt.addEventListener("click",()=>{Xm(Wi==="ko"?"en":"ko");const S=new URL(location.href);S.searchParams.delete("lang"),location.replace(S)});let Y=0,rt=0,at=vS,Dt=null,At=Mc(_.x,_.z),U=-10;const A="duduri97-world-mode",q="duduri97-world-story";let it=cs(A,"tour")==="story"?"story":"tour";const lt=cs(q,[]).filter(S=>ml.some(R=>R.key===S));let F=null,wt=[..._r],St="wait",Wt=0,fe=null,vt=0,Yt=0,oe=!1,re=0,qt=0,ve=0,pe=0,Ve=!1,W=1,Ft=0,ft=1,xt=null;const Xt="duduri97-world-guide";let Ot=!L&&!dt.size&&!lt.length&&!cs(Xt,0)?tw(_.x,_.z):null,ue=null,Ce=null,Oe=Cn(ct);r.add(Oe);const Ee=RS();Ee.visible=!1;function Qn(S){ct=S,ls(x,S),r.remove(Oe),Oe=Cn(S),r.add(Oe),Oe.add(Ee,an),document.querySelectorAll(".pick-item").forEach(R=>R.setAttribute("aria-checked",String(R.dataset.char===S)))}Oe.add(Ee),Ee.position.set(0,1.25,-.62);const an=new st;Oe.add(an);const Ks=QS();Ks.position.set(.55,.55,.25);const Js=gl();Js.position.set(.35,.85,.2);const pi=db();pi.position.set(.55,.45,.25);const Ms=nm();Ms.position.set(.45,.9,.35);const Ss=JS(),ti=tb(),An=eb(),Fi=nb(),Ti=ib(),Lr=ob(),bs=hb(),Sn=fb(),Ai=pb(),Ri=mb(),oi=_b(),ws=vb(),ri=Mb(),I=wb(),$=Tb(),J=Ab(),Q=zb(Ns);let j=null;r.add(Ss,ti,An,Fi,Ti,Lr,bs,Sn,Ai,Ri,oi,ws,ri,I,$,J,Q);const Rt=[];f.group.traverse(S=>{const R=S.material;(R==null?void 0:R.name)==="big-tree-leaf"&&!Rt.includes(R)&&Rt.push(R)});let Nt=[],$t=[],Ht=null,he=0;function ne(S,R){S==="creation"&&bs.setDay(R?7:0,!0),S==="noah"&&(Nt=[],$t=[],Sn.pairs.forEach((H,gt)=>Sn.resetPair(gt,R)),Sn.setRain(!1),Sn.setRainbow(R,!0)),S==="cana"&&(xr.forEach((H,gt)=>Ai.setFilled(gt,R)),Ai.setWine(R),Ai.setFeast(R)),S==="samaritan"&&(Ri.setStage(R?"inn":"lying"),Ht=null),S==="zacchaeus"&&(oi.setActive(!1),oi.setStage(R?"home":"before"),bo.forEach((H,gt)=>oi.setRepaid(gt,R)),fe=null),S==="water"&&(ws.setStage("shore"),vt=0),S==="jonah"&&(ri.setActive(!1),ri.setStage("pier"),Sn.setRain(!1)),S==="sower"&&I.reset(R),S==="babel"&&($.setActive(!1),$.reset(R),qt=Y,ve=pe=0,Ve=!1),S==="joseph"&&(J.setActive(!1),J.reset(R),W=1,Ft=0,xt=null),S==="star"&&(Q.setActive(!1),Q.reset(R),Q.setPath([]),j=null)}for(const S of["creation","noah","cana","samaritan",...$i.map(R=>R.key)])ne(S,lt.includes(S));lt.includes("bread")&&(zs.forEach((S,R)=>ti.setShared(R,!0)),ti.setBaskets(!0)),lt.includes("sheep")&&An.setLostAt("fold"),lt.includes("home")&&(Ti.visible=!0,St="feast");const te=_o.map(S=>{const R=Hn[S.look],H=Cn(R.kind,R.palette);return H.position.set(S.x,kt(S.x,S.z),S.z),H.rotation.y=S.heading,r.add(H),H}),Pe=_o.map(S=>{const R=document.createElement("div");return R.className="lm-label npc",R.innerHTML=`<b>💬</b>${S.name}`,Pt("labels").appendChild(R),R}),ze=vr.map(()=>{const S=document.createElement("div");return S.className="lm-label npc say",S.style.display="none",Pt("labels").appendChild(S),S});let xe=null,Te=aS.map(([S,R,H],gt)=>iS(gt,S,R,H));const Ie=Te.map((S,R)=>{const H=MS(["#4f46e5","#0d9488","#e11d48","#d97706"][R%4]);return r.add(H),H});let Ut=null,gn=0;const we=lS(i,(S,R)=>!So(S,R,m));d();const Yn=bS(we);r.add(Yn.mesh);const Oi=wS();r.add(Oi);const Dn=AS();r.add(Dn);const es=TS();r.add(es),ut.lanterns&&i.lanterns.forEach((S,R)=>f.setLantern(R,!0));const Ze=Ue.map(S=>{const R=document.createElement("div");return R.className="lm-label",R.innerHTML=`<b>${S.no}</b>${S.place} <small>${S.name}</small>`,Pt("labels").appendChild(R),R});function un(){if(Pt("quest-count").textContent=`${dt.size}/${Ue.length}`,Pt("quest-list").innerHTML=Ue.map(S=>`<li class="${dt.has(S.key)?"done":""}"><button type="button" data-go="${S.key}"><span class="n">${dt.has(S.key)?"✓":S.no}</span>${S.emoji} ${S.place}<span class="go">${bt.has(S.key)?b("🏅 체험"):dt.has(S.key)?b("봤어요"):b("가기 →")}</span></button></li>`).join(""),Ze.forEach((S,R)=>S.classList.toggle("done",dt.has(Ue[R].key))),Pt("mode-switch").textContent=b(it==="story"?"🗺️ 미니 미션":"📖 이야기 여정"),it==="story"){Pt("side-title").textContent=b("📖 이야기 여정"),Pt("side-count").textContent=`${Xs.filter(mt=>lt.includes(mt.key)).length}/${Xs.length}`;const S=mt=>{const ht=(F==null?void 0:F.key)===mt.key,le=lt.includes(mt.key),jt=vu(mt.key,lt),Ne=ht?b("진행 중"):le?mt.motif:jt?b("시작점 →"):"🔒";return`<li class="story ${ht?"now":""} ${le?"done":""} ${jt?"":"locked"}"><button type="button" data-chapter="${mt.key}" ${jt?"":"disabled"}>${le?"✓":mt.emoji} ${mt.extra?"":`${Ds(mt)} `}${mt.title}<span class="stars">${Ne}</span></button></li>`},R=$i.filter(mt=>lt.includes(mt.key)).length;Pt("side-list").innerHTML=`${Xs.map(S).join("")}<li class="story-more"><span>${b("덧붙인 이야기")}</span><small>${R}/${$i.length} · ${b("순서 없이")}</small></li>${$i.map(S).join("")}`;const H=Pt("side-list").querySelector(".now"),gt=Pt("quest");H&&(gt.scrollTop+=Math.max(0,H.getBoundingClientRect().bottom-gt.getBoundingClientRect().bottom+12))}else{const S=fi.filter(R=>ut[R.key]).length;Pt("side-title").textContent=b("미니 미션"),Pt("side-count").textContent=`${S}/${fi.length}`,Pt("side-list").innerHTML=fi.map(R=>{const H=(P==null?void 0:P.key)===R.key,gt=ut[R.key]?"★".repeat(ut[R.key])+"☆".repeat(3-ut[R.key]):"";return`<li class="${H?"now":""}"><button type="button" data-mission="${R.key}">${R.emoji} ${R.title}<span class="stars">${H?b("진행 중"):gt||b("시작점 →")}</span></button></li>`}).join("")}Pt("coin-count").textContent=`🪙 ${pt.size}/${la}`}Pt("quest-list").addEventListener("click",S=>{const R=S.target.closest("button[data-go]");R&&Ci(R.dataset.go)}),Pt("side-list").addEventListener("click",S=>{const R=S.target.closest("button[data-chapter]");if(R&&!F){const mt=hi(R.dataset.chapter);Ur(mt.start[0],mt.start[1],`${mt.emoji} ${Ds(mt)} ${mt.title}`);return}const H=S.target.closest("button[data-mission]");if(!H||P)return;const gt=fi.find(mt=>mt.key===H.dataset.mission);Ur(gt.start[0],gt.start[1],`${gt.emoji} ${gt.title}`)});function Un(S){S!==it&&(P&&Ia(),F&&yl(!1),it=S,d(),ls(A,S),document.querySelectorAll(".mode-item").forEach(R=>R.setAttribute("aria-checked",String(R.dataset.mode===S))),G=null,S==="story"&&bn(),un())}function bn(){var H;const S=Of(lt)??((H=$i.find(gt=>!lt.includes(gt.key)))==null?void 0:H.key);if(!S)return;const R=hi(S);G={x:R.start[0],z:R.start[1],label:`${R.emoji} ${Ds(R)} ${R.title}`}}Pt("mode-switch").addEventListener("click",()=>{Un(it==="story"?"tour":"story"),Pt("intro").hidden&&(it==="story"?ke("story",b("이야기 여정"),b("📖 여덟 장면을 걸어요"),b("보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요.")):ce(b("🗺️ 미니 미션으로 바꿨어요"),1500),n.focus())}),Pt("quest").addEventListener("click",S=>{innerWidth<=760&&!S.target.closest("button")&&Pt("quest").classList.toggle("open")});function yn(S,R){return vp(_.x,_.z,S,R)}function Dr(S,R){return _s(S,R)>0||R>60}function Ci(S){const R=Ue.find(H=>H.key===S);R&&(Ut!==null&&Lo(),O=Dr(_.x,_.z)?[...vp(_.x,_.z,0,24),...dp(0,24,S)]:dp(_.x,_.z,S),D=O.shift()??null,G={x:R.door[0],z:R.door[1],label:`${R.emoji} ${R.place}`},k=!0,X=0,n.focus())}function Ur(S,R,H){Ut!==null&&Lo(),O=yn(S,R),D=O.shift()??null,G={x:S,z:R,label:H},k=!0,X=0,n.focus()}const Pa=()=>Pt("toast").hidden=!0;function ce(S,R=3500){const H=Pt("toast");H.textContent=S,H.hidden=!1,clearTimeout(H._h),H._h=window.setTimeout(()=>H.hidden=!0,R)}let Mu=0;function ke(S,R,H,gt="",mt=2900){const ht=Pt("banner");ht.className=`banner ${S}`,Pt("banner-kicker").textContent=R,Pt("banner-title").textContent=H,Pt("banner-sub").textContent=gt,ht.hidden=!0,ht.offsetWidth,ht.hidden=!1,clearTimeout(Mu),Mu=window.setTimeout(()=>ht.hidden=!0,mt)}function Su(S){var le;const R=Pt("card");if(!S){R.hidden=!0,R.innerHTML="";return}const H=S.href.includes("duduri97.github.io"),gt=ua.find(jt=>jt.key===S.key),mt=gt&&!bt.has(S.key),ht=gt?`<button type="button" class="${mt?"btn-primary":"btn-ghost"}" data-try>${gt.emoji} ${b(mt?"30초 체험":"30초 체험 다시")}</button>`:"";R.innerHTML=`
      <div class="card-top"><span class="emoji" aria-hidden="true">${S.emoji}</span><div><span class="d-label">${S.no} · ${S.place}</span><h2>${S.name}</h2></div></div>
      <p>${S.line}</p>
      <span class="stat">${S.stat}</span>
      <div class="actions">
        ${mt?ht:""}
        <a class="${mt?"btn-ghost":"btn-primary"}" href="${S.href}" target="_blank" rel="noreferrer" data-open>${b(H?"데모 열기 ↗":"저장소 열기 ↗")}</a>
        ${H?`<a class="btn-ghost" href="https://github.com/duduri97/${S.repo}" target="_blank" rel="noreferrer">GitHub</a>`:""}
        ${mt?"":ht}
      </div>
      ${Ui?"":`<span class="hint">${gt?"<kbd>E</kbd> "+b("체험")+" · ":""}<kbd>Enter</kbd> ${b(H?"데모 열기 · 계속 걸으면 닫혀요":"저장소 열기 · 계속 걸으면 닫혀요")}</span>`}`,R.hidden=!1,Hi("world_card_opened",S.key),G&&Math.hypot(G.x-S.door[0],G.z-S.door[1])<2&&(G=null),dt.has(S.key)||(dt.add(S.key),ls(M,[...dt]),un(),(le=window.portalBeacon)==null||le.trackAction(),!se&&dt.size>=Ue.length?(se=!0,ce(b("🎉 프로젝트 5곳을 모두 둘러봤어요! 고마워요."),5e3)):ce(ee`${S.emoji} ${S.place} 발견! (${dt.size}/${Ue.length})`,2200))}Pt("card").addEventListener("click",S=>{K&&S.target.closest("[data-open]")&&Hi("world_project_opened",K.key),K&&S.target.closest("[data-try]")&&bu(K.key)});const Qs=dw(Pt("room"),{started:S=>Hi("world_try_started",S),solved:S=>{Hi("world_try_completed",S),bt.add(S),ls(Tt,[...bt]),un()},project:S=>Hi("world_project_opened",S),closed:()=>{K&&Su(K),n.focus(),bt.size===ua.length&&!cs(Tt+"-all",0)&&(ls(Tt+"-all",1),ce(b("🏅 체험 세 곳을 모두 풀었어요! 고마워요."),5e3))}});function bu(S){!Tc(S)||Qs.current||(It.clear(),tt.x=tt.y=0,D=null,O=[],Qs.open(S))}let mi=null;const Nr=vw(Pt("photo-room"),{kept:S=>{Hi("world_photo_saved",S),S==="save"&&ce(b("📷 사진을 저장했어요"),1800)},retake:()=>xl(),closed:()=>n.focus(),failed:()=>ce(b("사진을 만들지 못했어요. 다시 찍어 주세요."),2600)});function xl(){!Pt("intro").hidden||Qs.current||Nr.open||mi!==null||(It.clear(),tt.x=tt.y=0,D=null,O=[],Pt("bigmap").hidden||io(!1),Ut!==null?(Te[Ut]={...Te[Ut],speed:0},E=Te[Ut].heading+.5):(_t=1,Lt=Y+3),mi=rt+1.4,ce(b("📷 하나, 둘, 셋!"),1200))}function cm(){mi=null;const[S,R]=pw(n.clientWidth/Math.max(1,n.clientHeight)),H=document.createElement("canvas");H.width=S,H.height=R;const gt=t.getPixelRatio();if(t.setPixelRatio(1),t.setSize(S,R,!1),y.aspect=S/R,y.updateProjectionMatrix(),es.visible=!1,t.render(r,y),H.getContext("2d").drawImage(n,0,0,S,R),t.setPixelRatio(gt),Tl(),t.render(r,y),!Ns){const mt=Pt("flash");mt.hidden=!1,window.setTimeout(()=>mt.hidden=!0,350)}Nr.show(H,b(Mc(_.x,_.z)))}Pt("btn-photo").addEventListener("click",xl);function wu(S){Ot&&(Ot=null,ue=null,ls(Xt,1),Pt("guide").hidden=!0,S&&(Hi("world_guide_completed",it),it==="tour"&&ce(b("👍 이제 자유롭게 다녀요. 남쪽 돌다리를 건너면 한옥 마을이에요 🏯"),4500)))}function lm(){if(!Ot||Pt("intro").hidden===!1)return;const S=ew(Ot,it,{x:_.x,z:_.z,yaw:E,nearBuilding:!!K,riding:Ut!==null,inStory:!!F});if(!S)return wu(!0);const R=!P&&!F;if(S!==ue||Pt("guide").hidden===R){ue=S;const H=om[it];Pt("guide-n").textContent=`${H.indexOf(S)+1}/${H.length}`,Pt("guide-text").textContent=nw(S,Ui,Ot.building),Pt("guide").hidden=!R}}function Eu(){var R;if(!Ot||P||F)return null;if(ue==="building")return((R=Ot.building)==null?void 0:R.door)??null;if(ue!=="scooter")return null;const S=[...Te].sort((H,gt)=>Math.hypot(H.x-_.x,H.z-_.z)-Math.hypot(gt.x-_.x,gt.z-_.z))[0];return[S.x,S.z]}Pt("guide-skip").addEventListener("click",()=>{wu(!1),n.focus()});function hm(S){xe={npc:S,line:0},Pt("talk-name").textContent=S.name,Pt("talk-line").textContent=S.lines[0],Pt("talk").hidden=!1,Pt("card").hidden=!0}function fm(){if(xe){if(xe.line+=1,xe.line>=xe.npc.lines.length)return _l();Pt("talk-line").textContent=xe.npc.lines[xe.line]}}function _l(){xe=null,Pt("talk").hidden=!0,K&&(Pt("card").hidden=!1)}function um(S){Ut=S.id,D=null,O=[],_t=0,_={..._,x:S.x,z:S.z,y:S.y,vy:0,grounded:!0,heading:S.heading},E=S.heading+Math.PI,ce(b("🛴 스쿠터 탑승! W 가속 · S 브레이크 · A/D 방향 · H 경적"),2600)}function Lo(){if(Ut===null)return;const S=Te[Ut];Te[Ut]={...S,speed:0};const[R,H]=rS(S,g);_=tr(R,H),_.heading=S.heading,Ut=null}function Tu(){if(xe)return{label:b("다음"),run:fm};if(F){const S=Ut===null&&!xt&&Y>=ve?qS(F,_.x,_.z,rt):null;if(S)return{label:S,run:()=>zu(!0)}}else if(it==="story"&&!P&&Ut===null){const S=WS(_.x,_.z,lt);if(S)return{label:ee`${S.emoji} ${S.extra?S.title:Ds(S)} 시작`,run:()=>gm(S.key),start:!0}}if(!P&&!F&&it==="tour"){const S=_S(_.x,_.z);if(S)return{label:ee`${S.emoji} ${S.title} 시작`,run:()=>dm(S.key),start:!0}}if(Ut===null){const S=z2(_.x,_.z);if(S)return{label:`💬 ${S.name}`,run:()=>hm(S)};if(K&&!F&&!P&&Tc(K.key)){const{key:H}=K;return{label:ee`${ua.find(gt=>gt.key===H).emoji} 체험`,run:()=>bu(H)}}const R=oS(Te,_.x,_.z);return R?{label:b("🛴 타기"),run:()=>um(R)}:null}return{label:b("내리기"),run:Lo}}function vl(){var S;(S=Tu())==null||S.run()}let gi=null;function Au(){try{gi??=new AudioContext;const S=gi.currentTime;for(const[R,H]of[[660,0],[880,.14]]){const gt=gi.createOscillator(),mt=gi.createGain();gt.type="square",gt.frequency.value=R,mt.gain.setValueAtTime(1e-4,S+H),mt.gain.exponentialRampToValueAtTime(.05,S+H+.02),mt.gain.exponentialRampToValueAtTime(1e-4,S+H+.12),gt.connect(mt).connect(gi.destination),gt.start(S+H),gt.stop(S+H+.13)}}catch{}ce(b("빵빵! 🛴"),900)}function to(S){Ut===null&&(_t=S,Lt=Y+(S===2?3.2:2))}function dm(S){const R=fi.find(H=>H.key===S);P=mS(S,Y),G=null,D=null,O=[],S==="delivery"&&(Ee.visible=!0),S==="lanterns"&&(i.lanterns.forEach((H,gt)=>f.setLantern(gt,!1)),Sc(at).night<.6&&(Dt=yS(at)+ni*.06,ce(b("🌇 해가 지는 중이에요…"),2200))),ke("start","MISSION",`${R.emoji} ${R.title}`,R.brief),un(),La()}function Ia(){(P==null?void 0:P.key)==="delivery"&&(Ee.visible=!1),(P==null?void 0:P.key)==="lanterns"&&!ut.lanterns&&i.lanterns.forEach((S,R)=>f.setLantern(R,!1)),(P==null?void 0:P.key)==="lanterns"&&ut.lanterns&&i.lanterns.forEach((S,R)=>f.setLantern(R,!0)),P=null,un(),La()}function La(){const S=Pt("run");if(S.classList.toggle("story",!!F),F){const H=hi(F.key);S.hidden=!1,S.innerHTML=`<span>${H.emoji} ${H.extra?"":`${Ds(H)} `}${H.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">${b("그만두기")}</button>`,Pt("run-p").textContent=Lu(),Pt("run-stop").addEventListener("click",()=>{ce(b("이야기를 멈췄어요. 보라색 표시에서 다시 시작할 수 있어요."),2200),yl(!1),n.focus()});return}if(!P){S.hidden=!0,S.innerHTML="";return}const R=fi.find(H=>H.key===P.key);S.hidden=!1,S.innerHTML=`<span>${R.emoji} ${R.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">${b("그만두기")}</button>`,Pt("run-stop").addEventListener("click",()=>{ce(b("미션을 멈췄어요."),1500),Ia(),n.focus()})}function pm(){var le;if(!P)return;const S=fi.find(jt=>jt.key===P.key),R=new Set(P.done),H=xS(P,i,_.x,_.z,Y),gt=Y-P.startedAt,mt=Pt("run-t");if(mt){const jt=S.limit?Math.max(0,S.limit-gt):gt;mt.textContent=`${Math.floor(jt/60)}:${String(Math.floor(jt%60)).padStart(2,"0")}`,mt.classList.toggle("low",!!S.limit&&jt<15)}const ht=Pt("run-p");if(ht&&(ht.textContent=P.key==="delivery"?b("→ 전망대"):`${P.done.size}/${P.key==="errors"?5:i.lanterns.length}`),P.key==="lanterns")for(const jt of P.done)R.has(jt)||f.setLantern(jt,!0);if(H)if(H.kind==="progress")ce(P.key==="errors"?ee`🧩 꼬인 도형을 고쳤어요 (${H.done}/${H.total})`:ee`🏮 청사초롱을 켰어요 (${H.done}/${H.total})`,1600);else if(H.kind==="success"){const jt=ut[H.key]??0;ut[H.key]=Math.max(jt,H.stars),ls(w,ut),ke("ok","MISSION CLEAR",`${"★".repeat(H.stars)}${"☆".repeat(3-H.stars)}`,ee`${S.title} 성공! ${Math.round(H.seconds)}초`),(le=window.portalBeacon)==null||le.trackAction(),Ia()}else ke("fail","MISSION FAILED",b("아쉬워요!"),ee`${H.reason}. 시작점에서 다시 도전해요.`),Ia()}function mm(){an.remove(Ks,Js,pi,Ms),An.lost.parent===an&&An.setLostAt(lt.includes("sheep")?"fold":"hill")}function Da(S,R,H){_=tr(S,R),D=null,O=[],It.clear(),H&&(E=na([S,R],H),_.heading=E+Math.PI),Ba=!0}function Ru(S,R){gh()!==R&&(ZM(R),vt=0,R?Da(...Bs[R].spawn,R==="water"?Hs:[Bs[R].x+200,Bs[R].z]):Da(...S.start,[0,S.start[1]]))}function Cu(S){if(S==="sea")mh(!1),Ss.setOpen(!1);else if(S==="bread"){const R=lt.includes("bread");zs.forEach((H,gt)=>ti.setShared(gt,R)),ti.setBaskets(R)}else if(S==="sheep")An.setLostAt(lt.includes("sheep")?"fold":"hill");else if(S!=="home")ne(S,lt.includes(S));else{const R=lt.includes("home");Ti.visible=R,St=R?"feast":"wait",wt=[..._r]}}function gm(S){var gt;const R=hi(S);Ut!==null&&Lo(),Ce&&ne(Ce.key,!0),Ce=null,F=XS(S,rt),G=null,D=null,O=[],Cu(S),S==="bread"&&(zs.forEach((mt,ht)=>ti.setShared(ht,!1)),ti.setBaskets(!1),an.add(Ks)),S==="sheep"&&(An.setLostAt("hill"),an.add(Js)),(S==="creation"||S==="cana")&&ne(S,!1),R.extra&&ne(S,!1),S==="zacchaeus"&&oi.setActive(!0),S==="jonah"&&ri.setActive(!0),S==="babel"&&$.setActive(!0),S==="joseph"&&J.setActive(!0),S==="star"&&Q.setActive(!0),S==="noah"&&(ne("noah",!1),Sn.setRain(!0)),S==="samaritan"&&(ne("samaritan",!1),Ht=[_.x-1.6,_.z-1.6],Ri.startPassers()),S==="home"&&(Ti.visible=!1,St="wait",wt=[..._r]);const H=Sc(at);R.time==="night"&&H.night<(S==="star"?.96:.6)?(Dt=jr(at,.86,ni),ce(b("🌙 밤이 되는 중이에요…"),2200)):R.time==="dusk"&&!(H.dusk>.4&&H.phase>.5)?(Dt=jr(at,.73,ni),ce(b("🌇 해가 지는 중이에요…"),2200)):R.time==="before-dawn"&&!(H.phase>.05&&H.phase<.18)&&(Dt=jr(at,.1,ni),ce(b("🌌 새벽이 오기 전, 어두운 밤이에요…"),2200)),Wt=Y+1.5,ke("story",ee`${Ds(R)} · 이야기 여정`,`${R.emoji} ${R.title}`,R.intro,4200),(gt=window.portalBeacon)==null||gt.trackAction(),Hi("world_story_started",S),un(),La()}function yl(S){if(!F)return;const R=F.key;F=null,S&&Hi("world_story_completed",R),mm(),Ru(hi(R),null),!S||R==="water"?Cu(R):hi(R).extra&&(Ce={key:R,until:Y+(R==="star"?60:9)}),un(),La()}function Pu(S){try{gi??=new AudioContext;const R=gi.currentTime,H=gi.createOscillator(),gt=gi.createGain();H.type="sawtooth",H.frequency.setValueAtTime(520,R),H.frequency.linearRampToValueAtTime(430,R+.45);const mt=gi.createOscillator(),ht=gi.createGain();mt.frequency.value=22,ht.gain.value=30,mt.connect(ht).connect(H.frequency),gt.gain.setValueAtTime(1e-4,R),gt.gain.exponentialRampToValueAtTime(Math.max(2e-4,.05*S),R+.05),gt.gain.exponentialRampToValueAtTime(1e-4,R+.5),H.connect(gt).connect(gi.destination),H.start(R),mt.start(R),H.stop(R+.52),mt.stop(R+.52)}catch{}}function Iu(){if(!F||fe!==null)return null;const S=Os(F);return S.hidden||Ml()?null:S.targets.includes("father")?wt:Tp(F,_.x,_.z)}const zr=()=>(F==null?void 0:F.key)==="star"&&!!Os(F).hidden,xm=()=>{var S;return((S=F??Ce)==null?void 0:S.key)==="star"&&Sc(at).night>.95};function _m(S){if(!zr()){j&&Q.setPath([]),j=null;return}const R=Math.hypot(fr[0]-_.x,fr[1]-_.z),H=j??jb(R);j=Zb(H,R,S),j.shown>0&&!H.shown&&ce(b("✨ 별빛이 길을 비춰 줘요"),2400),j.shown>0?Q.setPath(Jb([[_.x,_.z],...Op([_.x,_.z],fr)],2.6,14)):H.shown>0&&Q.setPath([])}const Ml=()=>(F==null?void 0:F.key)==="babel"&&F.step===0&&Math.hypot(_.x-mo[0],_.z-mo[1])<4;let Ua=0,Do=0;function Lu(){if(!F)return"";const S=Os(F);if(F.key==="sheep"&&F.step===0){const R=Ap(Math.hypot(lr[0]-_.x,lr[1]-_.z));return R>.88?b("바로 옆이에요!"):R>.7?b("메에— 아주 가까워요"):R>.45?b("메에— 소리가 커져요"):R>.2?b("메에… 멀리서 들려요"):b("소리가 안 들려요")}if(F.key==="creation")return ee`${S.hint} (${F.done.size}/7일)`;if(F.key==="noah"&&F.step===0)return ee`${S.hint} (${F.done.size}/7쌍)`;if(F.key==="cana"&&F.step<6){const R=Math.floor(F.step/2)*2+(F.step%2===1?F.done.size:0);return ee`${S.hint} · 항아리 ${R}/6`}if(F.key==="bread"&&F.step===0)return ee`${S.hint} (${F.done.size}/${S.targets.length}) · 떡 5 · 물고기 2`;if(F.key==="water"&&F.step===1)return vt>.05?b("가라앉고 있어요! 불빛 쪽으로 눈을 돌려요"):S.hint;if(F.key==="sower"&&Kc(F,rt))return F.step===1?b("🌱 씨앗마다 어떻게 되는지 지켜봐요"):b("🌾 이삭이 익어 가요…");if(F.key==="babel"&&F.step===0)return ee`${S.hint} (${F.done.size}/${fs}층)`;if(j&&j.stuck>6){const R=Kb(E,[_.x,_.z],fr);return{ahead:b("🌟 별이 앞에 있어요. 그대로 걸어요"),left:b("🌟 별은 왼쪽에 있어요. 고개를 돌려요"),right:b("🌟 별은 오른쪽에 있어요. 고개를 돌려요"),behind:b("🌟 별은 뒤쪽에 있어요. 돌아서요")}[R]}if(F.key==="joseph"&&F.step<2){if(xt){const R=Math.min(xt.run.stock.length,Math.floor((rt-xt.from)/bl)+1);return ee`${xt.lean?b("🍂 흉년"):b("🌾 풍년")} ${R}년째 · 창고 ${Math.max(0,xt.run.stock[R-1])}자루`}return F.step===0?ee`거둔 ${Vn.good}자루 중 ${W}자루 모으기 · 한 해에 ${Vn.eaten}자루는 먹어요`:ee`거둔 ${Vn.lean}자루에 ${W}자루 보태기 · 한 해에 ${Vn.eaten}자루 필요 · 창고 ${Ft}`}return S.targets.length>1?`${S.hint} (${F.done.size}/${S.targets.length})`:S.hint}function vm(S){if(S.kind==="other"){if(S.key==="sower"&&ce(Bn.find(R=>R.at===S.at).fate,3400),S.key==="babel"){const{hello:R}=vr.find(H=>H.at===S.at);to(1),ce(ee`${R} 👋 말은 달라도 반갑게 손을 흔들어요. 말이 통하는 이웃은 어디 있을까요?`,3200)}S.key==="joseph"&&(W=W%Vb+1,J.setScale(W));return}S.key==="babel"&&($.drop(Na(),!1),pe+=1,ve=Y+.9,ce(b("🧱 앗, 비껴갔어요. 초록빛일 때 다시 놓아 봐요"),1800)),S.key==="joseph"&&Nu(S.step===1)}const Uo=S=>Q.setStage(S),Du=()=>(F==null?void 0:F.key)==="babel"&&F.step===0?F.done.size:0,Na=()=>kp(Y-qt,Du()),Sl=()=>Math.abs(Na())<Fb(pe,Ui),bl=.55,Uu=S=>S?Xb(W,Ft):Wb(W);function Nu(S){xt={run:Uu(S),lean:S,from:rt},Pa(),S||(ft=W),J.ring(),J.setMood(xt.run.end==="hungry"||xt.run.end==="little")}function ym(){if(!xt)return;const{run:S,lean:R,from:H}=xt,gt=Math.floor((rt-H)/bl);J.setStock(S.stock[Math.min(gt,S.stock.length-1)],ft),!(rt-H<Math.max(3,S.stock.length)*bl+.4)&&(xt=null,S.end!=="ok"?(ce(ee`🏺 ${S.say}. 저울을 바꾸고 다시 종을 쳐 봐요`,4600),J.setMood(!1),J.setStock(R?Ft:0,ft)):R?(J.callBrothers(),ke("story",b("요셉의 창고"),b("👣 먼 길을 온 사람들"),b("흉년을 피해 곡식을 구하러 왔어요. 그런데… 낯익은 얼굴이에요."))):(Ft=S.stock[S.stock.length-1],W=1,J.setScale(1),J.setLean(!0),ke("story",b("요셉의 창고"),b("🍂 흉년이 왔어요"),ee`창고에 ${Ft}자루가 있어요. 이제 해마다 얼마씩 나눌까요?`)))}function Mm(S){var H,gt;if(S.kind==="other"||S.kind==="miss")return vm(S);const R=hi(S.key);switch(S.effect){case"create":case"rest":{const mt=S.kind==="step"?S.done:7;bs.setDay(mt),mt===1&&(Dt=jr(at,.3,ni));const ht=[[b("💡 빛이 생겼어요"),b("깜깜한 어둠 속에 첫 빛이 비쳐요")],[b("☁️ 하늘과 물"),b("위로는 구름, 아래로는 물이 나뉘어요")],[b("🌱 땅과 풀과 나무"),b("분수 둘레에 풀꽃과 나무가 자라요")],[b("☀️ 해와 달"),b("낮과 밤을 비출 빛이 걸렸어요")],[b("🐟 물고기와 새"),b("물에는 물고기, 하늘에는 새가 날아요")],[b("🐄 들짐승과 사람"),b("동물들이 모이고, 사람도 함께 있어요")]];mt<7?ke("story",ee`${[b("첫"),b("둘"),b("셋"),b("넷"),b("다섯"),b("여섯")][mt-1]}째 날`,ht[mt-1][0],ht[mt-1][1],2400):to(1);break}case"gather":{const mt=ha.findIndex(ht=>ht===S.at);if(mt>=0&&!Nt.includes(mt)){Nt.push(mt);const ht=Sn.pairs[mt].position;$t.push([ht.x,ht.z]),ce(ee`🐾 ${rb[em[mt]]} 한 쌍이 따라와요 (${Nt.length}/${ha.length})`,2e3)}Nt.length===ha.length&&ke("story",b("노아의 방주"),b("🐾 일곱 쌍이 다 모였어요"),b("서쪽 바닷가의 방주로 데려가요."),2800);break}case"rainbow":Nt.forEach(mt=>Sn.resetPair(mt,!0)),Nt=[],$t=[],Sn.setRain(!1),Sn.setRainbow(!0);break;case"draw":an.add(pi),ce(b("🪣 물을 길었어요"),1400);break;case"pour":case"wine":{const mt=xr.findIndex(ht=>ht===S.at);mt>=0&&Ai.setFilled(mt,!0),(S.effect==="wine"||S.kind==="step"&&S.done===S.total)&&an.remove(pi),S.effect==="wine"&&(Ai.setWine(!0),an.add(Ms),ke("story",b("가나의 혼인잔치"),b("🍷 물이 포도주가 되었어요"),b("한 잔 떠서 잔치를 맡은 이에게 가져가요.")));break}case"wedding":an.remove(Ms),Ai.setFeast(!0);break;case"bandage":Ri.setStage("bandaged"),ce(b("🩹 상처를 씻고 싸맸어요"),1800);break;case"mount":Ri.setStage("riding"),ce(b("🫏 나그네를 나귀에 태웠어요. 천천히 걸어요"),2400);break;case"inn":Ri.setStage("inn"),Ht=null;break;case"sea-open":mh(!0),Ss.setOpen(!0),ke("story",b("홍해를 건너다"),b("🌊 바다가 갈라졌어요!"),b("양옆에 물이 벽처럼 섰어요. 마른 땅을 밟고 건너요."));break;case"sea-close":mh(!1),Ss.setOpen(!1);break;case"share":{let mt=0;zs.forEach(([ht,le],jt)=>{Math.hypot(ht-_.x,le-_.z)<Math.hypot(zs[mt][0]-_.x,zs[mt][1]-_.z)&&(mt=jt)}),ti.setShared(mt,!0),S.kind==="step"&&ce(ee`🍞 나눴어요 (${S.done}/${S.total}) · 바구니는 그대로 떡 5개, 물고기 2마리`,2200);break}case"baskets":ti.setBaskets(!0),an.remove(Ks);break;case"carry":an.add(An.lost),An.lost.position.set(0,1.55,-.35),An.lost.rotation.set(0,Math.PI/2,0),An.lost.scale.setScalar(.62),Pu(1),ke("story",b("잃은 양 한 마리"),b("🐑 찾았다!"),b("어깨에 메고 우리로 돌아가요."));break;case"fold":an.remove(Js),An.setLostAt("fold");break;case"father-run":St="run",ce(b("🏮 저 멀리 대문에서 누군가 달려와요"),2600);break;case"embrace":St="walk",to(1),ke("story",b("돌아온 아들"),b("🤗 아버지가 꼭 안아 줘요"),b('"어서 오너라. 잔치를 열자꾸나."'));break;case"feast":St="feast",Ti.visible=!0,i.lanterns.forEach((mt,ht)=>f.setLantern(ht,!0));break;case"blocked":ce(b("👀 키 큰 이웃들에 가려 하나도 안 보여요. 저 느티나무라면…"),3200);break;case"climb":case"see":fe=S.kind==="step"?S.done-1:null,D=null,O=[],S.effect==="climb"?ce(ee`🌳 영차! (${(fe??0)+1}/3)`,1e3):(oi.setStage("passing"),E=na([kc[2][0],kc[2][2]],[22,606]),N=.42,ke("story",b("삭개오"),b("🏮 등불 행렬이 보여요!"),b("환한 빛이 마을 길을 따라 다가와요.")));break;case"down":fe=null,Da(16.8,596.3,[40,597.5]),oi.setStage("stopped"),ke("story",b("삭개오"),b('"어서 내려오너라"'),b('"오늘은 네 집에 머물고 싶구나."'));break;case"welcome":oi.setStage("home"),ce(b("🍚 손님을 맞아 밥상을 차렸어요. 이제 이웃에게 갚을 차례예요"),2800);break;case"repay":case"fourfold":{const mt=bo.findIndex(ht=>ht===S.at);mt>=0&&oi.setRepaid(mt,!0),S.kind==="step"&&ce(ee`🪙 한 닢은 네 닢으로 (${S.done}/${S.total})`,1600);break}case"sail":ws.setStage("sea"),Yt=Y,oe=!1,ke("story",b("물 위를 걷다"),b("✨ 물 위에 빛이 있어요"),b("불빛을 화면 가운데 두고 걸어요. 눈을 돌리면 가라앉아요."),4200);break;case"calm":vt=0,ws.setStage("calm"),ke("story",b("물 위를 걷다"),b("🤝 두려워하지 않아도 돼요"),b("바람이 멎었어요. 함께 배로 돌아가요."));break;case"ashore":break;case"storm":ri.setStage("storm"),Sn.setRain(!0),ke("story",b("요나와 큰 물고기"),b("⛈️ 폭풍이 몰아쳐요!"),b("뱃머리 앞으로 커다란 물고기가 떠올라요."));break;case"swallow":ri.setStage("belly"),Sn.setRain(!1),ke("story",b("요나와 큰 물고기"),b("🐋 물고기 뱃속"),b("깜깜하지만 다친 데는 없어요. 등불을 켜 볼까요?"));break;case"lamp":case"three-days":{const mt=_u.findIndex(ht=>ht===S.at);mt>=0&&ri.setLamp(mt,!0),ce(S.effect==="three-days"?b("🏮 셋째 날. 안쪽에서 따뜻한 빛이 비쳐요"):ee`🏮 ${S.kind==="step"&&S.done===2?b("둘째"):b("첫째")} 날이 지나요`,2e3);break}case"spit":ri.setStage("ashore"),ke("story",b("요나와 큰 물고기"),b("🏖️ 다시 땅을 밟았어요"),b("물고기가 바닷가에 내려 주고 돌아가요."));break;case"city":ri.setStage("city");break;case"sow":case"sown":S.at&&I.sow(S.at),S.kind==="step"&&ce(((H=Bn.find(mt=>mt.at===S.at))==null?void 0:H.fate)??"",3400);break;case"field":I.ripen(),ke("story",b("씨 뿌리는 사람"),b("🌱 부드럽고 깊은 흙이에요"),b("뿌리가 깊이 내리고, 이삭이 자라요."),3e3);break;case"reap":case"harvest":S.at&&I.reap(S.at),S.kind==="step"&&ce(ee`🌾 ${[b("서른"),b("예순")][S.done-1]} 배! (${S.done}/${S.total})`,1500);break;case"brick":case"babble":$.drop(kp(Y-qt,S.kind==="step"&&S.effect==="brick"?S.done-1:fs-1),!0),qt=Y,ve=Y+.9,pe=0,S.effect==="babble"?($.scatter(),ke("story",b("바벨탑"),b("🗣️ 서로 말이 안 통해요!"),b("벽돌을 달라는 말도 못 알아들어 일이 멈췄어요. 말이 통하는 이웃을 찾아봐요."),3400)):S.kind==="step"&&S.done===3&&ce(b("👂 어? 이웃들 말이 조금 이상하게 들려요"),2600);break;case"scatter":to(1);break;case"stored":case"shared":Nu(S.effect==="shared");break;case"give":case"reunion":S.at&&J.give(S.at,S.effect==="reunion"),S.kind==="step"&&ce(ee`🌾 곡식을 나눠 줬어요 (${S.done}/${S.total})`,1500);break;case"wake":case"news":S.at&&Q.wake(S.at),S.effect==="wake"?ce([b("😴 으음… 벌써 아침인가요?"),b("😲 아니, 하늘이 왜 이렇게 환하죠?")][(S.kind==="step"?S.done:1)-1],2200):(Pa(),window.setTimeout(()=>(F==null?void 0:F.key)==="star"&&F.step===1&&Uo("doors"),2600),ke("story",b("별을 따라서"),b("✨ 오늘 밤 아기가 태어났대요"),b('"구유에 누운 아기를 찾아가 봐요!" 목자들이 함께 가요.'),3600));break;case"knock":case"no-room":S.at&&Q.knock(S.at),S.effect==="knock"?ce([b('🚪 "우리 집은 손님으로 가득 차서 빈방이 없어요."'),b('🚪 "아기를 가진 부부가 왔었는데, 여기도 방이 없었어요."')][(S.kind==="step"?S.done:1)-1],3400):(Uo("search"),Pa(),ke("story",b("별을 따라서"),b('🌟 "저 큰 별 아래로 가 봐요"'),b("마을 끝 외양간이래요. 오늘 밤은 지도 없이 별을 보고 걸어요."),4200));break;case"star":Uo("stable"),ke("story",b("별을 따라서"),b("🐄 작은 외양간이에요"),b("소와 나귀 곁, 구유에 따뜻한 빛이 있어요."),3200);break;case"days-later":Uo("road"),Dt=jr(at+ni/2,.86,ni),ke("story",b("별을 따라서"),b("🐪 며칠 뒤"),b("별을 보고 먼 길을 온 사람들이 돌다리를 건너와요. 마을 문에서 맞아 주세요."),4200);break;case"follow-star":Uo("guide"),ce(b("🐪 낙타들이 따라와요. 별 아래 외양간으로 가요"),2600);break;case"gift":case"starry":S.at&&Q.give(S.at),S.effect==="starry"?(Uo("end"),Pa(),i.lanterns.forEach((mt,ht)=>f.setLantern(ht,!0)),window.setTimeout(()=>ce(b(Ui?"📷 별이 가득해요. 카메라 버튼으로 기념사진을 남겨 보세요":"📷 별이 가득해요. P를 눌러 기념사진을 남겨 보세요"),4600),5400)):S.kind==="step"&&ce(ee`🎁 선물을 놓았어요 (${S.done}/${S.total})`,1500);break}if(S.kind==="step"&&F&&R.extra&&Ru(R,Os(F).zone??null),S.kind==="done"){lt.includes(S.key)||lt.push(S.key),ls(q,lt),yl(!0);const mt=!R.extra&&Of(lt)===null;ke("ok",ee`${Ds(R)} 끝 · 모티브: ${R.motif}`,`${R.emoji} ${R.title}`,R.outro,5200),(gt=window.portalBeacon)==null||gt.trackAction(),mt?window.setTimeout(()=>ce(b("📖 처음 이레부터 잔치까지, 이야기 여정을 모두 마쳤어요. 함께 걸어 줘서 고마워요!"),6e3),5400):$i.every(ht=>lt.includes(ht.key))&&R.extra?window.setTimeout(()=>ce(b("📖 덧붙인 이야기 일곱 편도 모두 만났어요. 고마워요!"),5e3),S.key==="star"?10400:5400):bn()}}function zu(S=!1){if(!F)return;const R=F.key==="babel"&&F.step===0?Sl():F.key==="joseph"&&F.step<2?Uu(F.step===1).end==="ok":void 0,H=$S(F,_.x,_.z,rt,{act:S,father:wt,ok:R});if(H&&Mm(H),!F)return;const gt=Pt("run-p");gt&&(gt.textContent=Lu());const mt=Pt("run-t");if(mt){const ht=rt-F.startedAt;mt.textContent=`${Math.floor(ht/60)}:${String(Math.floor(ht%60)).padStart(2,"0")}`}if(F.key==="sheep"&&F.step===0&&Y>Wt){const ht=Ap(Math.hypot(lr[0]-_.x,lr[1]-_.z));Wt=Y+2.6-ht*1.4,ht>.15&&Pu(ht*ht)}}function Sm(){ym(),!((F==null?void 0:F.key)!=="babel"||F.step>0)&&($.aim(Na(),Sl()),!Ve&&Math.hypot(_.x-mo[0],_.z-mo[1])<3&&(Ve=!0,E=na(mo,nr)))}const bm=[b("벽돌 좀 주세요!"),b("더 높이 올려요!"),b("여기로 가져와요!")];function wm(){const S=(F==null?void 0:F.key)??(Ce==null?void 0:Ce.key);ze.forEach((R,H)=>{const gt=$.speakers[H],mt=it==="story"&&S==="babel"?Pl(gt.x,gt.y,gt.z,60):null;if(R.style.display=mt?"":"none",!mt)return;const ht=(F==null?void 0:F.key)==="babel"&&F.step===0,le=ht?Hb(bm[H],F.done.size/fs):vr[H].hello;R.textContent!==le&&(R.textContent=le),R.style.transform=`translate(${mt[0]}px, ${mt[1]-(ht&&H===2?34:0)}px) translate(-50%, -100%)`})}function Em(S){if((F==null?void 0:F.key)!=="water"||F.step!==1)return;const R=[_.x,_.z],H=Y-Yt,gt=Ns?0:KS(H);E+=gt*S,gt&&!oe&&(oe=!0,ce(b(Ui?"💨 바람이 불어요! 화면을 끌어 불빛을 다시 봐요":"💨 바람이 불어요! 마우스로 끌어 불빛을 다시 봐요"),3e3)),vt=ZS(vt,jS(E,R,Hs),S,Ui?1.05:Q0),vt>=1&&(vt=0,Yt=Y,Da(...Bs.water.spawn,Hs),ce(b("🤝 손을 내밀어 건져 주었어요. 불빛을 보며 다시 걸어 봐요"),3400))}const ku={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyQ:"q",KeyZ:"q",KeyC:"c"};addEventListener("keydown",S=>{var H;if(Pt("intro").hidden===!1||Qs.current||Nr.open||mi!==null||S.target.closest("input, textarea, summary, a, button")&&S.code!=="Escape"&&(S.code==="Space"||S.code==="Enter")||!Pt("bigmap").hidden&&S.code!=="KeyM"&&S.code!=="Escape")return;const R=ku[S.code];R?(It.add(R),R!=="q"&&R!=="c"&&(D=null,O=[],_t&&(_t=0)),S.preventDefault()):S.code==="Space"?(nt=!0,S.preventDefault()):S.code==="KeyE"&&!S.repeat?vl():S.code==="KeyH"&&!S.repeat?Au():S.code==="Digit1"&&!S.repeat?to(1):S.code==="Digit2"&&!S.repeat?to(2):S.code==="KeyP"&&!S.repeat?xl():S.code==="KeyM"&&!S.repeat?io():S.code==="KeyR"&&!S.repeat?(V=!V,Pt("btn-run").setAttribute("aria-pressed",String(V)),ce(b(V?"🏃 달리기 켜짐":"🚶 걷기"),1200)):S.code==="Enter"&&K?(H=Pt("card").querySelector("[data-open]"))==null||H.click():S.code==="Escape"&&(Bc.open=!1,Pt("bigmap").hidden||io(!1),xe&&_l()),S.shiftKey&&It.add("shift")}),addEventListener("keyup",S=>{const R=ku[S.code];R&&It.delete(R),S.shiftKey||It.delete("shift")}),addEventListener("blur",()=>It.clear());const Fu=new Nd;let ai=null,wl=!1;if(n.addEventListener("pointerdown",S=>{n.setPointerCapture(S.pointerId),ai={id:S.pointerId,x:S.clientX,y:S.clientY,moved:!1}}),n.addEventListener("pointermove",S=>{if(!ai||ai.id!==S.pointerId)return;const R=S.clientX-ai.x,H=S.clientY-ai.y;!ai.moved&&Math.hypot(R,H)<5||(ai.moved=!0,wl=!0,n.classList.add("dragging"),E-=R*.006,N=Math.min(1.25,Math.max(.08,N+H*.004)),ai.x=S.clientX,ai.y=S.clientY)}),n.addEventListener("pointerup",S=>{if(!ai||ai.id!==S.pointerId)return;const R=!ai.moved;if(ai=null,wl=!1,n.classList.remove("dragging"),!R||Ut!==null)return;const H=n.getBoundingClientRect();Fu.setFromCamera(new Et((S.clientX-H.left)/H.width*2-1,-((S.clientY-H.top)/H.height)*2+1),y);const gt=Fu.intersectObjects(u,!1)[0];gt&&(O=[],D=[gt.point.x,gt.point.z],k=!1,X=0)}),n.addEventListener("wheel",S=>{S.preventDefault(),z=Math.min(40,Math.max(5,z*(1+Math.sign(S.deltaY)*.1)))},{passive:!1}),Ui){document.querySelector(".intro-keys").innerHTML=[b("왼쪽 원으로 이동"),b("노란 버튼: 타기·대화"),b("끌어서 시점"),b("지도 눌러 크게")].map(ht=>`<li>${ht}</li>`).join("");const S=Pt("joy"),R=Pt("joy-knob");let H=null;const gt=ht=>{const le=S.getBoundingClientRect();let jt=(ht.clientX-(le.left+le.width/2))/(le.width/2),Ne=(ht.clientY-(le.top+le.height/2))/(le.height/2);const dn=Math.hypot(jt,Ne);dn>1&&(jt/=dn,Ne/=dn),tt.x=jt,tt.y=-Ne,R.style.transform=`translate(${jt*34}px, ${Ne*34}px)`,D=null,_t=0};S.addEventListener("pointerdown",ht=>{H=ht.pointerId,S.setPointerCapture(ht.pointerId),gt(ht)}),S.addEventListener("pointermove",ht=>ht.pointerId===H&&gt(ht));const mt=()=>{H=null,tt.x=tt.y=0,R.style.transform=""};S.addEventListener("pointerup",mt),S.addEventListener("pointercancel",mt),Pt("btn-jump").addEventListener("click",()=>Ut!==null?Au():nt=!0),Pt("btn-run").addEventListener("click",()=>{V=!V,Pt("btn-run").setAttribute("aria-pressed",String(V))}),Pt("btn-act").addEventListener("click",vl),Pt("btn-emote").addEventListener("click",()=>to(_t===1?2:1))}const za=-580,ka=-580,Ou=1160,Tm=1450,en=ho?1:1.4,eo=document.createElement("canvas");eo.width=Math.round(Ou*en),eo.height=Math.round(Tm*en),(function(){const R=eo.getContext("2d"),H=ht=>(ht-za)*en,gt=ht=>(ht-ka)*en;R.fillStyle="#9ed8e6",R.fillRect(0,0,eo.width,eo.height);const mt=(ht,le,jt,Ne)=>{R.beginPath();for(let dn=0;dn<=160;dn++){const jn=dn/160*Math.PI*2,Nn=jt(jn)-Ne,zn=ht+Nn*Math.cos(jn),Bi=le-Nn*Math.sin(jn);dn?R.lineTo(H(zn),gt(Bi)):R.moveTo(H(zn),gt(Bi))}R.closePath()};for(const[ht,le]of[[0,"#efe0bd"],[8,"#cfe7b5"]])mt(0,0,jt=>Ra(jt)/ii,ht),R.fillStyle=le,R.fill(),mt(Wn.x,Wn.z,hu,ht),R.fillStyle=le,R.fill();R.fillStyle="#bfe0a2";for(const ht of e.parks)R.fillRect(H(ht.x-ht.hx),gt(ht.z-ht.hz),ht.hx*2*en,ht.hz*2*en);R.strokeStyle="#ffffff";for(const ht of e.roads)R.lineWidth=Math.max(2,ht.width*en),R.beginPath(),ht.horizontal?(R.moveTo(H(ht.from),gt(ht.at)),R.lineTo(H(ht.to),gt(ht.at))):(R.moveTo(H(ht.at),gt(ht.from)),R.lineTo(H(ht.at),gt(ht.to))),R.stroke();R.fillStyle="rgba(113, 113, 122, 0.4)";for(const ht of e.buildings)R.fillRect(H(ht.x-ht.hx),gt(ht.z-ht.hz),ht.hx*2*en,ht.hz*2*en);R.strokeStyle="#f8f5ee",R.lineCap="round",R.lineWidth=4*en;for(const ht of Ue)R.beginPath(),R.moveTo(H(0),gt(0)),R.lineTo(H(ht.door[0]),gt(ht.door[1])),R.stroke();R.lineWidth=6*en,R.beginPath(),R.moveTo(H(0),gt(0)),R.lineTo(H(0),gt(Qt.z0)),R.stroke(),R.fillStyle="#d6cdbb",R.fillRect(H(Qt.x-Qt.half),gt(Qt.z0),Qt.half*2*en,(Qt.z1-Qt.z0)*en),R.beginPath(),R.arc(H(0),gt(0),ji*en,0,Math.PI*2),R.fillStyle="#f8f5ee",R.fill(),R.strokeStyle="#e2cfa8";for(const ht of i.lanes)R.lineWidth=ht.width*en,R.beginPath(),R.moveTo(H(ht.a[0]),gt(ht.a[1])),R.lineTo(H(ht.b[0]),gt(ht.b[1])),R.stroke();R.fillStyle="#4b5563";for(const ht of i.houses)R.fillRect(H(ht.x-ht.hx),gt(ht.z-ht.hz),ht.hx*2*en,ht.hz*2*en);R.fillStyle="#6fb7c4",R.beginPath(),R.ellipse(H(He.x),gt(He.z),He.rx*en,He.rz*en,0,0,Math.PI*2),R.fill(),R.fillStyle="#b4432f",R.fillRect(H(i.pavilion.x-4),gt(i.pavilion.z-4),8*en,8*en)})();const Fa=Pt("minimap"),Bt=Fa.getContext("2d"),no=120;function Am(){if(P){const R=wp(P,i,_.x,_.z);if(R)return{pts:yn(R[0],R[1]),label:""}}if(F){const R=Iu();return R?{pts:F.key==="sea"?[R]:F.key==="star"&&F.step>3?Op([_.x,_.z],R):yn(R[0],R[1]),label:""}:null}if(G)return D?{pts:[D,...O],label:G.label}:{pts:yn(G.x,G.z),label:G.label};const S=Eu();return S&&{pts:yn(S[0],S[1]),label:""}}function Rm(){const S=Fa.width;Bt.setTransform(1,0,0,1,0,0),Bt.fillStyle="#1b2140",Bt.fillRect(0,0,S,S),Bt.fillStyle="rgba(255, 255, 255, 0.75)";for(let R=0;R<34;R++)Bt.fillRect(R*73%97/97*S,R*41%89/89*S,R%5?2:4,R%5?2:4);Bt.textAlign="center",Bt.textBaseline="middle",Bt.fillStyle="#ffffff",Bt.font=`${Math.round(S*.28)}px sans-serif`,Bt.fillText("🌟",S/2,S*.44),Bt.font=`bold ${Math.round(S*.075)}px sans-serif`,Bt.fillText(b("별을 보고 걸어요"),S/2,S*.7)}function Cm(){if(Pt("map-n").hidden=zr(),zr())return Rm();const S=Fa.width,R=S/2/no,H=Math.cos(E),gt=Math.sin(E),mt=(de,$e)=>{const Be=(de-_.x)*R,Ke=($e-_.z)*R;return[S/2+Be*H-Ke*gt,S/2+Be*gt+Ke*H]},ht=([de,$e],Be)=>{const Ke=de-S/2,Ts=$e-S/2,zt=Math.hypot(Ke,Ts),me=S/2-Be;return zt>me?[S/2+Ke/zt*me,S/2+Ts/zt*me]:[de,$e]};Bt.setTransform(1,0,0,1,0,0),Bt.fillStyle="#9ed8e6",Bt.fillRect(0,0,S,S),Bt.save(),Bt.translate(S/2,S/2),Bt.rotate(E),Bt.scale(R/en,R/en),Bt.translate(-(_.x-za)*en,-(_.z-ka)*en),Bt.drawImage(eo,0,0),Bt.restore();const le=Am();if(le){const de=[mt(_.x,_.z),...le.pts.map(([Be,Ke])=>mt(Be,Ke))];for(const[Be,Ke]of[[9,"rgba(66, 32, 6, 0.55)"],[5,"#facc15"]])Bt.lineWidth=Be,Bt.strokeStyle=Ke,Bt.lineJoin="round",Bt.lineCap="round",Bt.beginPath(),de.forEach(([Ts,zt],me)=>me?Bt.lineTo(Ts,zt):Bt.moveTo(Ts,zt)),Bt.stroke();const $e=ht(de[de.length-1],14);Bt.beginPath(),Bt.arc($e[0],$e[1],9,0,Math.PI*2),Bt.fillStyle="#facc15",Bt.fill(),Bt.lineWidth=3,Bt.strokeStyle="#422006",Bt.stroke()}Bt.fillStyle="#eab308",we.forEach((de,$e)=>{if(pt.has($e)||Math.hypot(de.x-_.x,de.z-_.z)>no)return;const[Be,Ke]=mt(de.x,de.z);Bt.beginPath(),Bt.arc(Be,Ke,4.5,0,Math.PI*2),Bt.fill()});for(const de of Te){if(de.id===Ut||Math.hypot(de.x-_.x,de.z-_.z)>no)continue;const[$e,Be]=mt(de.x,de.z);Bt.fillStyle="#0d9488",Bt.fillRect($e-5,Be-5,10,10)}for(const de of _o){if(Math.hypot(de.x-_.x,de.z-_.z)>no)continue;const[$e,Be]=mt(de.x,de.z);Bt.beginPath(),Bt.arc($e,Be,5,0,Math.PI*2),Bt.fillStyle="#ffffff",Bt.fill(),Bt.lineWidth=2.5,Bt.strokeStyle="#7c3aed",Bt.stroke()}const jt=(de,$e,Be,Ke=16)=>{Bt.beginPath(),Bt.arc(de[0],de[1],Ke,0,Math.PI*2),Bt.fillStyle=$e,Bt.fill(),Bt.lineWidth=3,Bt.strokeStyle="#ffffff",Bt.stroke(),Bt.fillStyle="#ffffff",Bt.font=`bold ${Ke+1}px sans-serif`,Bt.textAlign="center",Bt.textBaseline="middle",Bt.fillText(Be,de[0],de[1]+1)};if(!P&&it==="tour")for(const de of fi)Math.hypot(de.start[0]-_.x,de.start[1]-_.z)<no*1.6&&jt(ht(mt(...de.start),18),"#eab308",de.emoji,13);if(!F&&it==="story")for(const de of bc(lt)){const $e=hi(de);Math.hypot($e.start[0]-_.x,$e.start[1]-_.z)<no*($e.extra?1:2.5)&&jt(ht(mt(...$e.start),18),"#7c3aed",$e.emoji,13)}(F==null?void 0:F.key)==="home"&&St!=="wait"&&jt(ht(mt(...wt),14),"#78716c","🏠",10);for(const de of Ue)jt(ht(mt(de.x,de.z),20),dt.has(de.key)?"#059669":"#4f46e5",String(de.no));const Ne=ht(mt(_.x,_.z-no*3),13),dn=Pt("map-n");dn.style.left=`${Ne[0]/S*100}%`,dn.style.top=`${Ne[1]/S*100}%`;const jn=Math.sin(_.heading),Nn=Math.cos(_.heading),zn=jn*H-Nn*gt,Bi=jn*gt+Nn*H;Bt.save(),Bt.translate(S/2,S/2),Bt.rotate(Math.atan2(zn,-Bi)),Bt.beginPath(),Bt.moveTo(0,-17),Bt.lineTo(12,12),Bt.lineTo(0,6),Bt.lineTo(-12,12),Bt.closePath(),Bt.fillStyle=Ut!==null?"#0d9488":"#18181b",Bt.fill(),Bt.strokeStyle="#ffffff",Bt.lineWidth=3,Bt.stroke(),Bt.restore()}Fa.addEventListener("click",()=>io(!0));const Es=Pt("bigmap-canvas"),on=Es.getContext("2d"),Oa=Es.width/Ou,ns=(S,R)=>[(S-za)*Oa,(R-ka)*Oa];function Pm(){on.drawImage(eo,0,0,Es.width,Es.height),on.font="700 16px Pretendard, sans-serif",on.textAlign="center",on.fillStyle="rgba(24, 24, 27, 0.75)";const[S,R]=ns(Wn.x+95,Wn.z-150);on.fillText(b("🏯 한옥 마을"),S,R);const[H,gt]=ns(Qt.x+30,(Qt.z0+Qt.z1)/2);on.fillText(b("돌다리"),H,gt);const mt=(jt,Ne,dn,jn)=>{on.beginPath(),on.arc(jt[0],jt[1],jn,0,Math.PI*2),on.fillStyle=Ne,on.fill(),on.lineWidth=3,on.strokeStyle="#fff",on.stroke(),on.fillStyle="#fff",on.font=`bold ${jn}px sans-serif`,on.textBaseline="middle",on.fillText(dn,jt[0],jt[1]+1)};if(it==="tour")for(const jt of fi)mt(ns(...jt.start),"#eab308",jt.emoji,15);else for(const jt of bc(lt))mt(ns(...hi(jt).start),"#7c3aed",hi(jt).emoji,15);for(const jt of Ue)mt(ns(jt.x,jt.z),dt.has(jt.key)?"#059669":"#4f46e5",String(jt.no),15);const[ht,le]=ns(_.x,_.z);on.beginPath(),on.arc(ht,le,8,0,Math.PI*2),on.fillStyle="#18181b",on.fill(),on.lineWidth=3,on.strokeStyle="#facc15",on.stroke()}function io(S=Pt("bigmap").hidden){if(S&&zr())return ce(b("🌟 오늘 밤은 지도 없이 별을 보고 걸어요"),2200);Pt("bigmap").hidden=!S,S?Pm():n.focus()}Pt("bigmap-close").addEventListener("click",()=>io(!1)),Pt("bigmap").addEventListener("click",S=>{S.target===Pt("bigmap")&&io(!1)}),Es.addEventListener("click",S=>{const R=Es.getBoundingClientRect(),H=(S.clientX-R.left)/R.width*Es.width,gt=(S.clientY-R.top)/R.height*Es.height;io(!1);for(const le of Ue){const[jt,Ne]=ns(le.x,le.z);if(Math.hypot(H-jt,gt-Ne)<22)return Ci(le.key)}if(it==="story")for(const le of bc(lt)){const jt=hi(le),[Ne,dn]=ns(...jt.start);if(Math.hypot(H-Ne,gt-dn)<22&&!F)return Ur(jt.start[0],jt.start[1],`${jt.emoji} ${Ds(jt)} ${jt.title}`)}for(const le of fi){const[jt,Ne]=ns(...le.start);if(it==="tour"&&Math.hypot(H-jt,gt-Ne)<22&&!P)return Ur(le.start[0],le.start[1],`${le.emoji} ${le.title}`)}const mt=H/Oa+za,ht=gt/Oa+ka;So(mt,ht,g)||Ur(mt,ht,b("📍 고른 곳"))});const Im=new Jt("#d4eaf7"),Lm=new Jt("#f7c59f"),Dm=new Jt("#1b2140"),El=new Jt,Um=h.material,Nm=new Jt("#7cc6e2"),zm=new Jt("#1e3a5f"),km=new Jt("#4b5563");let Bu="";function Fm(){const S=Sc(at);El.copy(Im).lerp(Lm,S.dusk*.85).lerp(Dm,S.night).lerp(km,re*.8*(1-S.night)),r.background.copy(El),r.fog.color.copy(El),c.intensity=.15+2.3*S.sun*(1-.65*re),c.color.set("#fff6e8").lerp(new Jt("#ffb070"),S.dusk),l.intensity=.5+1.4*S.sun*(1-.35*re),l.color.set("#ffffff").lerp(new Jt("#7d8ad6"),S.night),l.groundColor.set("#a9c99a").lerp(new Jt("#2b3350"),S.night),Um.color.copy(Nm).lerp(zm,S.night),f.setNight(S.night),p.setNight(S.night);for(const H of Ie)H.setHeadlight(S.night);const R=S.night>.5?b("🌙 밤"):S.dusk>.4?S.phase<.5?b("🌅 새벽"):b("🌇 노을"):b("☀️ 낮");return R!==Bu&&(Bu=R,Pt("clock").textContent=R),S.night}function Tl(){const S=n.getBoundingClientRect();t.setSize(S.width,S.height,!1),y.aspect=S.width/Math.max(1,S.height),y.fov=y.aspect<.8?70:55,y.updateProjectionMatrix()}addEventListener("resize",()=>{Tl(),(Qs.current||Nr.open)&&t.render(r,y)}),Tl();const Hu=new B,Vu=new B,xi=new B;let Ba=!0,Al=0,Rl=0;const Gu=new s_;gr.far=ho?95:150;const Cl=new Nd,Wu=[];r.traverse(S=>{["buildings","landmark","houses","gate","pavilion","belly"].includes(S.name)&&Wu.push(S)});function Om(S){const R=mi===null?0:y.aspect<.8?1.7:.7;Do+=((Ml()?1:0)-Do)*(Ns?1:Math.min(1,S*2.5));const H=mi!==null?7.5:Do>.01?z+(Math.max(z,21)-z)*Do:Ut!==null?Math.max(z,16):fe!==null?Math.min(z,9):gh()==="belly"?Math.min(z,11):z,gt=N+(Math.min(N,.05)-N)*Ua,mt=mi!==null?.14:Ut!==null?Math.min(gt,.32):gt+(Math.min(N,.12)-gt)*Do;Ua+=((zr()&&mi===null?1:0)-Ua)*(Ns?1:Math.min(1,S*2));const ht=Do*(2.4+Du()*.75)+Ua*2.6,le=_.x+Math.sin(E)*Math.cos(mt)*H,jt=_.z+Math.cos(E)*Math.cos(mt)*H;let Ne=_.y+1.7+Math.sin(mt)*H;const dn=new B(_.x,_.y+1.6,_.z),jn=new B(le,Ne,jt),Nn=jn.distanceTo(dn);Cl.set(dn,jn.sub(dn).normalize()),Cl.far=Nn;const zn=Cl.intersectObjects(Wu,!0)[0],Bi=zn?Math.max(2.2,zn.distance-.7)/Nn:1,de=_.x+(le-_.x)*Bi,$e=_.z+(jt-_.z)*Bi;Ne=_.y+1.7+(Ne-_.y-1.7)*Bi,Ne=Math.max(Ne,kt(de,$e)+1.2),xi.set(de,Ne,$e);const Be=Ba||Ns?1:1-Math.exp(-S*10);Hu.lerp(xi,Be),Vu.lerp(xi.set(_.x,_.y+1.6+ht+R,_.z),Ba?1:1-Math.exp(-S*14)),y.position.copy(Hu),y.lookAt(Vu),Ba=!1}function Pl(S,R,H,gt){xi.set(S,R,H);const mt=xi.distanceTo(y.position);return xi.project(y),xi.z<1&&mt<gt&&Math.abs(xi.x)<1.1&&Math.abs(xi.y)<1.1?[(xi.x+1)/2*n.clientWidth,(1-xi.y)/2*n.clientHeight]:null}let Xu="";function Il(){const S=Gu.getDelta();if(Qs.current||Nr.open){requestAnimationFrame(Il);return}const R=Math.min(.05,S),H=Gu.elapsedTime;Y+=R;const gt=Math.min(.5,S);rt+=gt,Dt!==null?(at=Math.min(Dt,at+Math.min(1,S)*ni*.12),at>=Dt&&(Dt=null)):!Ns&&!xm()&&(at+=R),re+=(((F==null?void 0:F.key)==="jonah"&&gh()==="ship"?1:0)-re)*Math.min(1,R*1.5),Rl=Fm(),It.has("q")&&(E+=R*1.8),It.has("c")&&(E-=R*1.8);const mt=mi!==null?0:1,ht=mt*((It.has("f")?1:0)-(It.has("b")?1:0)+tt.y),le=mt*((It.has("r")?1:0)-(It.has("l")?1:0)+tt.x);let jt=0;if(Ut!==null){const zt=sS(Te[Ut],{throttle:Math.max(-1,Math.min(1,ht)),steer:Math.max(-1,Math.min(1,le))},R,g);if(Te[Ut]=zt,zt.bumped&&Math.abs(zt.speed)>2&&ce(b("쿵! 💥"),700),_={..._,x:zt.x,z:zt.z,y:zt.y,heading:zt.heading,moving:Math.abs(zt.speed)>.2,grounded:!0,vy:0},jt=Math.abs(zt.speed),gn+=(le-gn)*Math.min(1,R*8),!wl&&!It.has("q")&&!It.has("c")&&Math.abs(zt.speed)>1){const me=zt.heading+Math.PI,Se=Math.atan2(Math.sin(me-E),Math.cos(me-E));E+=Se*Math.min(1,R*2.5)}}else if(fe!==null){const[zt,me,Se]=kc[fe],cn=1-Math.exp(-R*9),Pn=kt(hr[0],hr[1])+me;_={..._,x:_.x+(zt-_.x)*cn,z:_.z+(Se-_.z)*cn,y:_.y+(Pn-_.y)*cn,vy:0,grounded:!0,moving:!1},fe===2&&(_.heading=.35),nt=!1,D=null}else{const zt=V||It.has("shift")||Math.hypot(tt.x,tt.y)>.95;let[me,Se]=f2({forward:ht,right:le,run:zt,yaw:E});if(me===0&&Se===0&&D){const Pn=d2(_,D,zt||k);Pn?[me,Se]=Pn:D=O.shift()??null}vt>0&&(me*=1-.7*vt,Se*=1-.7*vt);const cn=[_.x,_.z];_=u2(_,me,Se,nt&&!_t,R,g),nt=!1,D&&Math.hypot(_.x-cn[0],_.z-cn[1])<.01?(X+=R,X>.6&&(D=null,O=[])):X=0,jt=Math.hypot(me,Se)*(_.moving?1:0),jt>.5&&_t&&(_t=0)}mi!==null&&Ut===null&&(_.heading=E),_t&&Y>Lt&&(_t=0),_.grounded&&!yt&&(et=H),yt=_.grounded;const Ne=Ut!==null?Te[Ut]:null;Oe.position.set(_.x,_.y+(Ne?.55:0)-vt*1.5,_.z);const dn=_.heading-Oe.rotation.y;Oe.rotation.y+=Math.atan2(Math.sin(dn),Math.cos(dn))*Math.min(1,R*(Ne?20:12)),Ne&&Oe.position.add(xi.set(-Math.sin(Ne.heading)*.25,0,-Math.cos(Ne.heading)*.25)),Oe.animate(H,{speed:jt,grounded:_.grounded,emote:_t,riding:!!Ne,landed:H-et}),Te.forEach((zt,me)=>{const Se=Ie[me];Se.position.set(zt.x,zt.y,zt.z),Se.rotation.y=zt.heading,Se.setSpeed(zt.speed*R*20,me===Ut?gn:0)}),gr.x=_.x,gr.z=_.z,_o.forEach((zt,me)=>{const Se=te[me],Pn=Math.hypot(_.x-zt.x,_.z-zt.z)<6?Math.atan2(_.x-zt.x,_.z-zt.z):zt.heading,Ha=Math.atan2(Math.sin(Pn-Se.rotation.y),Math.cos(Pn-Se.rotation.y));Se.rotation.y+=Ha*Math.min(1,R*4),Se.animate(H+me*1.7,{speed:0,grounded:!0,emote:(xe==null?void 0:xe.npc)===zt?1:0,riding:!1,landed:9})}),xe&&Math.hypot(_.x-xe.npc.x,_.z-xe.npc.z)>G0+2&&_l();const jn=hS(we,pt,_.x,_.z);if(jn.length){for(const me of jn)pt.add(me),Yn.pop(me);ls(T,[...pt]),un();const zt=Pt("coin-count");zt.classList.remove("bump"),zt.offsetWidth,zt.classList.add("bump"),pt.size>=la?ke("ok","COLLECTION",b("🪙 엽전 30개 완성!"),b("섬 구석구석을 다 돌아봤네요. 고마워요!")):ce(ee`🪙 엽전 ${pt.size}/${la}`,900)}pm(),zu(),Em(R),Sm(),_m(gt),Yn.update(H,pt),Oi.visible=it==="tour",Oi.update(H,(P==null?void 0:P.key)??(F?"delivery":null)),Dn.update(H,(P==null?void 0:P.key)==="errors"?P.done:ut.errors?new Set([0,1,2,3,4]):new Set,(P==null?void 0:P.key)==="errors");const Nn=P?wp(P,i,_.x,_.z):Iu()??Eu();es.place((Nn==null?void 0:Nn[0])??0,(Nn==null?void 0:Nn[1])??0,!!Nn&&(P==null?void 0:P.key)!=="errors",H);const zn=it==="story";if(ti.visible=An.visible=zn,Ti.visible=zn&&(St==="feast"||lt.includes("home")),Lr.update(H,F||!zn?new Set:bc(lt)),Ss.update(H,R),bs.visible=Sn.visible=Ai.visible=Ri.visible=zn,zn)if(bs.update(H),Ai.update(H),Sn.update(H,R,Oe.position),Nt.length&&($t=Jc($t,[_.x,_.z],2.6),Nt.forEach((zt,me)=>{const Se=Sn.pairs[zt],[cn,Pn]=$t[me],Ha=Math.hypot(cn-Se.position.x,Pn-Se.position.z);Ha>.001&&(Se.rotation.y=Math.atan2(cn-Se.position.x,Pn-Se.position.z)),Se.position.set(cn,kt(cn,Pn),Pn),Se.animals.forEach(Bm=>Bm.animate(H,Ha/Math.max(R,.001)/4))})),Sn.pairs.forEach((zt,me)=>{Nt.includes(me)||zt.animals.forEach(Se=>Se.animate(H,0))}),(F==null?void 0:F.key)==="samaritan"&&Ht){const zt=Ht;Ht=Jc([Ht],[_.x,_.z],2.2)[0];const me=Math.hypot(Ht[0]-zt[0],Ht[1]-zt[1]);me>.001&&(he=Math.atan2(Ht[0]-zt[0],Ht[1]-zt[1])),Ri.update(H,Ht,he,me/Math.max(R,.001)/4)}else Ri.update(H,null,0,0);oi.visible=ws.visible=ri.visible=I.visible=$.visible=J.visible=Q.visible=zn,Ce&&Y>Ce.until&&(ne(Ce.key,!0),Ce=null);const Bi=fe!==null?.12:(F==null?void 0:F.key)==="zacchaeus"&&F.step>=3?.3:1;for(const zt of Rt){zt.opacity+=(Bi-zt.opacity)*Math.min(1,R*6);const me=zt.opacity<.98;zt.transparent!==me&&(zt.transparent=me,zt.depthWrite=!me,zt.needsUpdate=!0)}zn&&(oi.update(H,R),ws.update(H,R,Oe.position,vt),ri.update(H,R),I.update(H,gt),$.update(H,gt),J.update(H,gt),Q.update(H,gt,{me:[_.x,_.z],eye:y.position,night:Rl}),ti.update(H),An.update(H));const de=zn&&((F==null?void 0:F.key)==="home"||St==="feast");if(Fi.visible=de,de){const zt=wt;let me=0;const Se=Math.min(.5,S);St==="run"?wt=Rp(wt,[_.x,_.z],Se):St==="walk"&&Math.hypot(wt[0]-_.x,wt[1]-_.z)>2.4?wt=Rp(wt,[_.x,_.z],Se,8):St==="feast"&&(wt=[qc[0]-2.5,qc[1]+2]),me=Math.hypot(wt[0]-zt[0],wt[1]-zt[1])/Math.max(Se,.001),Fi.position.set(wt[0],kt(wt[0],wt[1]),wt[1]);const cn=me>.3?Math.atan2(wt[0]-zt[0],wt[1]-zt[1]):St==="wait"?Math.PI:Math.atan2(_.x-wt[0],_.z-wt[1]),Pn=Math.atan2(Math.sin(cn-Fi.rotation.y),Math.cos(cn-Fi.rotation.y));Fi.rotation.y+=Pn*Math.min(1,R*8),Fi.animate(H,{speed:me,grounded:!0,emote:(F==null?void 0:F.key)==="home"&&F.step===2&&me<.3?1:0,riding:!1,landed:9})}if(c.position.set(_.x+60,_.y+110,_.z+40),c.target.position.set(_.x,_.y,_.z),!Ns){for(const zt of o.animated)zt.update(H,R);for(const zt of f.animated)zt.update(H,R)}Om(R);const $e=xe?null:i2(_.x,_.z);$e!==K&&(K=$e,Su($e)),lm();const Be=Mc(_.x,_.z);Be!==At&&Be!=="바다"&&(At=Be,Pt("region").textContent=b(Be),Y-U>6&&(Be==="한옥 마을"||Be==="돌다리"||Be==="전망 언덕"||Be==="프로젝트 캠퍼스"||Be==="바닷길")&&(U=Y,!P&&!F?ke("region","AREA",b(Be),Be==="한옥 마을"?b("기와지붕 사이로 청사초롱이 걸린 마을"):""):Be==="바닷길"&&ke("region","AREA",b("🌊 바닷길"),b("양옆으로 바닷물이 벽처럼 섰어요"))));const Ke=Tu(),Ts=Ke?Ke.label:"";if(Ts!==Xu){Xu=Ts,Pt("prompt").hidden=!Ke||Ui,Pt("prompt").innerHTML=Ke?`<kbd>E</kbd>${Ke.label}`:"";const zt=Pt("btn-act");zt.hidden=!Ke,zt.textContent=Ke!=null&&Ke.start?b("시작"):Ke?Ke.label.replace(/^\S+\s/,"").slice(0,Wi==="ko"?6:16)||Ke.label:""}mi!==null&&rt>mi?cm():t.render(r,y),Ue.forEach((zt,me)=>{const Se=Ml()?null:Pl(zt.x,kt(zt.x,zt.z)+(zt.key==="map"?23:13),zt.z,460),cn=Ze[me];cn.style.display=Se?"":"none",Se&&(cn.style.transform=`translate(${Se[0]}px, ${Se[1]}px) translate(-50%, -100%)`)}),_o.forEach((zt,me)=>{const cn=Math.hypot(_.x-zt.x,_.z-zt.z)<16?Pl(zt.x,kt(zt.x,zt.z)+3,zt.z,60):null,Pn=Pe[me];Pn.style.display=cn&&(xe==null?void 0:xe.npc)!==zt?"":"none",cn&&(Pn.style.transform=`translate(${cn[0]}px, ${cn[1]}px) translate(-50%, -100%)`)}),wm(),Al+=R,Al>.06&&(Al=0,Cm()),requestAnimationFrame(Il)}window.__world={ready:!1,player:()=>({x:_.x,z:_.z,y:_.y}),nearby:()=>(K==null?void 0:K.key)??null,visited:()=>[...dt],go:Ci,warp:S=>{const R=Ue.find(H=>H.key===S);R&&(Ut!==null&&Lo(),_=tr(R.door[0],R.door[1]),D=null,O=[],E=Math.atan2(R.door[0]-R.x,R.door[1]-R.z))},warpTo:(S,R)=>{Ut!==null&&Lo(),_=tr(S,R),D=null,O=[]},character:()=>ct,riding:()=>Ut!==null,act:vl,coins:()=>pt.size,mission:()=>(P==null?void 0:P.key)??null,region:()=>Mc(_.x,_.z),night:()=>Rl,camera:()=>({x:y.position.x,y:y.position.y,z:y.position.z}),nextCoin:()=>{const S=we.findIndex((R,H)=>!pt.has(H));return S<0?null:[we[S].x,we[S].z]},mode:()=>it,setMode:Un,story:()=>F?{key:F.key,step:F.step}:null,storyDone:()=>[...lt],storyTarget:()=>F?Os(F).targets.includes("father")?wt:Tp(F,_.x,_.z):null,father:()=>wt,lookAt:(S,R)=>{E=na([_.x,_.z],[S,R])},sunk:()=>vt,crane:()=>({off:Na(),good:Y>=ve&&Sl()}),sacks:()=>W,starlight:()=>((j==null?void 0:j.shown)??0)>0,trial:()=>Qs.current,trialsDone:()=>[...bt].filter(Tc)},document.querySelectorAll(".mode-item").forEach(S=>{S.setAttribute("aria-checked",String(S.dataset.mode===it)),S.addEventListener("click",()=>Un(S.dataset.mode))}),document.querySelectorAll(".pick-item").forEach(S=>{S.addEventListener("click",()=>Qn(S.dataset.char))}),Qn(ct),un(),requestAnimationFrame(Il);const kr=Pt("enter");kr.disabled=!1,kr.textContent=b("들어가기"),kr.focus(),kr.addEventListener("click",()=>{var S;Pt("intro").hidden=!0;for(const R of["quest","minimap-wrap"])Pt(R).hidden=!1;Ui?Pt("touch").hidden=!1:Pt("help").hidden=!1,n.focus(),window.__world.ready=!0,Hi("world_language_used",Wi),(S=window.portalBeacon)==null||S.trackAction(),it==="story"?(bn(),ke("story",b("이야기 여정"),b("📖 여덟 장면을 걸어요"),b("보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요."),4e3)):L||ke("region","WELCOME",b("프로젝트 캠퍼스"),b("스쿠터를 타고 섬을 둘러보세요 🛴"))}),L&&kr.click()}
