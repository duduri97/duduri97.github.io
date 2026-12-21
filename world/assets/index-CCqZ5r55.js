var pp=Object.defineProperty;var mp=(i,t,e)=>t in i?pp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Jh=(i,t,e)=>mp(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const th="174",gp=0,Qh=1,_p=2,zu=1,Fu=2,Bi=3,ds=0,kn=1,We=2,hs=0,wr=1,Ci=2,tf=3,ef=4,xp=5,Us=100,vp=101,Mp=102,yp=103,Sp=104,bp=200,wp=201,Ep=202,Tp=203,Yc=204,jc=205,Ap=206,Rp=207,Cp=208,Pp=209,Ip=210,Lp=211,Dp=212,Up=213,Np=214,Zc=0,Kc=1,Jc=2,Pr=3,Qc=4,tl=5,el=6,nl=7,Va=0,zp=1,Fp=2,fs=0,Op=1,kp=2,Bp=3,Hp=4,Vp=5,Gp=6,Wp=7,Ou=300,Ir=301,Lr=302,il=303,sl=304,Ga=306,_o=1e3,Fs=1001,rl=1002,Jn=1003,Xp=1004,Vo=1005,Ai=1006,sc=1007,Os=1008,$i=1009,ku=1010,Bu=1011,xo=1012,eh=1013,Vs=1014,Ri=1015,Co=1016,nh=1017,ih=1018,Dr=1020,Hu=35902,Vu=1021,Gu=1022,_i=1023,Wu=1024,Xu=1025,Er=1026,Ur=1027,sh=1028,rh=1029,$u=1030,oh=1031,ah=1033,Sa=33776,ba=33777,wa=33778,Ea=33779,ol=35840,al=35841,cl=35842,ll=35843,hl=36196,fl=37492,ul=37496,dl=37808,pl=37809,ml=37810,gl=37811,_l=37812,xl=37813,vl=37814,Ml=37815,yl=37816,Sl=37817,bl=37818,wl=37819,El=37820,Tl=37821,Ta=36492,Al=36494,Rl=36495,qu=36283,Cl=36284,Pl=36285,Il=36286,$p=3200,qp=3201,ch=0,Yp=1,as="",Ge="srgb",Nr="srgb-linear",Da="linear",Be="srgb",Ks=7680,nf=519,jp=512,Zp=513,Kp=514,Yu=515,Jp=516,Qp=517,tm=518,em=519,Ll=35044,sf="300 es",Vi=2e3,Ua=2001;class kr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rc=Math.PI/180,Dl=180/Math.PI;function Gi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function nm(i,t){return(i%t+t)%t}function oc(i,t,e){return(1-e)*i+e*t}function Ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(t,e,n,s,r,o,a,c,l){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],M=s[1],y=s[4],x=s[7],T=s[2],v=s[5],C=s[8];return r[0]=o*_+a*M+c*T,r[3]=o*g+a*y+c*v,r[6]=o*p+a*x+c*C,r[1]=l*_+h*M+u*T,r[4]=l*g+h*y+u*v,r[7]=l*p+h*x+u*C,r[2]=d*_+f*M+m*T,r[5]=d*g+f*y+m*v,r[8]=d*p+f*x+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ac.makeScale(t,e)),this}rotate(t){return this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ac=new me;function ju(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function im(){const i=Na("canvas");return i.style.display="block",i}const rf={};function Is(i){i in rf||(rf[i]=!0,console.warn(i))}function sm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function rm(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function om(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const of=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){const i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?Da:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:t,whitePoint:n,transfer:Da,toXYZ:of,fromXYZ:af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:of,fromXYZ:af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}const Ie=am();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Js;class cm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Js===void 0&&(Js=Na("canvas")),Js.width=t.width,Js.height=t.height;const n=Js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Js}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Na("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lm=0;class lh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cc(s[o].image)):r.push(cc(s[o]))}else r=cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hm=0;class Dn extends kr{constructor(t=Dn.DEFAULT_IMAGE,e=Dn.DEFAULT_MAPPING,n=Fs,s=Fs,r=Ai,o=Os,a=_i,c=$i,l=Dn.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Gi(),this.name="",this.source=new lh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _o:t.x=t.x-Math.floor(t.x);break;case Fs:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _o:t.y=t.y-Math.floor(t.y);break;case Fs:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Ou;Dn.DEFAULT_ANISOTROPY=1;class rn{constructor(t=0,e=0,n=0,s=1){rn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(f+1)/2,T=(p+1)/2,v=(h+d)/4,C=(u+_)/4,L=(m+g)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=v/n,r=C/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=L/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fm extends kr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new lh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gs extends fm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zu extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class um extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==m){let g=1-a;const p=c*d+l*f+h*m+u*_,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),v=Math.atan2(T,p*M);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T}const x=a*M;if(c=c*g+d*x,l=l*g+f*x,h=h*g+m*x,u=u*g+_*x,g===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lc.copy(this).projectOnVector(t),this.sub(lc)}reflect(t){return this.sub(lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lc=new N,cf=new gs;class Xs{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),Wo.subVectors(this.max,$r),Qs.subVectors(t.a,$r),tr.subVectors(t.b,$r),er.subVectors(t.c,$r),Qi.subVectors(tr,Qs),ts.subVectors(er,tr),Ss.subVectors(Qs,er);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Ss.z,Ss.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Ss.z,0,-Ss.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Ss.y,Ss.x,0];return!hc(e,Qs,tr,er,Wo)||(e=[1,0,0,0,1,0,0,0,1],!hc(e,Qs,tr,er,Wo))?!1:(Xo.crossVectors(Qi,ts),e=[Xo.x,Xo.y,Xo.z],hc(e,Qs,tr,er,Wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ni=[new N,new N,new N,new N,new N,new N,new N,new N],ui=new N,Go=new Xs,Qs=new N,tr=new N,er=new N,Qi=new N,ts=new N,Ss=new N,$r=new N,Wo=new N,Xo=new N,bs=new N;function hc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);const a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=t.dot(bs),l=e.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const dm=new Xs,qr=new N,fc=new N;class Br{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):dm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qr.subVectors(t,this.center);const e=qr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qr.copy(t.center).add(fc)),this.expandByPoint(qr.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zi=new N,uc=new N,$o=new N,es=new N,dc=new N,qo=new N,pc=new N;class hh{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uc.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),es.copy(this.origin).sub(uc);const r=t.distanceTo(e)*.5,o=-this.direction.dot($o),a=es.dot(this.direction),c=-es.dot($o),l=es.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uc).addScaledVector($o,d),f}intersectSphere(t,e){zi.subVectors(t.center,this.origin);const n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){dc.subVectors(e,t),qo.subVectors(n,t),pc.crossVectors(dc,qo);let o=this.direction.dot(pc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);const c=a*this.direction.dot(qo.crossVectors(es,qo));if(c<0)return null;const l=a*this.direction.dot(dc.cross(es));if(l<0||c+l>o)return null;const h=-a*es.dot(pc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,g){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),o=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pm,t,mm)}lookAt(t,e,n){const s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ns.crossVectors(n,qn),ns.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ns.crossVectors(n,qn)),ns.normalize(),Yo.crossVectors(qn,ns),s[0]=ns.x,s[4]=Yo.x,s[8]=qn.x,s[1]=ns.y,s[5]=Yo.y,s[9]=qn.y,s[2]=ns.z,s[6]=Yo.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],M=n[3],y=n[7],x=n[11],T=n[15],v=s[0],C=s[4],L=s[8],w=s[12],b=s[1],D=s[5],U=s[9],z=s[13],k=s[2],G=s[6],V=s[10],q=s[14],X=s[3],rt=s[7],tt=s[11],at=s[15];return r[0]=o*v+a*b+c*k+l*X,r[4]=o*C+a*D+c*G+l*rt,r[8]=o*L+a*U+c*V+l*tt,r[12]=o*w+a*z+c*q+l*at,r[1]=h*v+u*b+d*k+f*X,r[5]=h*C+u*D+d*G+f*rt,r[9]=h*L+u*U+d*V+f*tt,r[13]=h*w+u*z+d*q+f*at,r[2]=m*v+_*b+g*k+p*X,r[6]=m*C+_*D+g*G+p*rt,r[10]=m*L+_*U+g*V+p*tt,r[14]=m*w+_*z+g*q+p*at,r[3]=M*v+y*b+x*k+T*X,r[7]=M*C+y*D+x*G+T*rt,r[11]=M*L+y*U+x*V+T*tt,r[15]=M*w+y*z+x*q+T*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=u*g*l-_*d*l+_*c*f-a*g*f-u*c*p+a*d*p,y=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,x=h*_*l-m*u*l+m*a*f-o*_*f-h*a*p+o*u*p,T=m*u*c-h*_*c-m*a*d+o*_*d+h*a*g-o*u*g,v=e*M+n*y+s*x+r*T;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/v;return t[0]=M*C,t[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*C,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*p+n*c*p)*C,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*C,t[4]=y*C,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*C,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*C,t[8]=x*C,t[9]=(m*u*r-h*_*r-m*n*f+e*_*f+h*n*p-e*u*p)*C,t[10]=(o*_*r-m*a*r+m*n*l-e*_*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*C,t[12]=T*C,t[13]=(h*_*s-m*u*s+m*n*d-e*_*d-h*n*g+e*u*g)*C,t[14]=(m*a*s-o*_*s-m*n*c+e*_*c+o*n*g-e*a*g)*C,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,M=c*l,y=c*h,x=c*u,T=n.x,v=n.y,C=n.z;return s[0]=(1-(_+p))*T,s[1]=(f+x)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(f-x)*v,s[5]=(1-(d+p))*v,s[6]=(g+M)*v,s[7]=0,s[8]=(m+y)*C,s[9]=(g-M)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=nr.set(s[0],s[1],s[2]).length();const o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],di.copy(this);const l=1/r,h=1/o,u=1/a;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Vi){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,m;if(a===Vi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ua)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vi){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h;let m,_;if(a===Vi)m=(o+r)*u,_=-2*u;else if(a===Ua)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const nr=new N,di=new ye,pm=new N(0,0,0),mm=new N(1,1,1),ns=new N,Yo=new N,qn=new N,lf=new ye,hf=new gs;class xi{constructor(t=0,e=0,n=0,s=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hf.setFromEuler(this),this.setFromQuaternion(hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class fh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gm=0;const ff=new N,ir=new gs,Fi=new ye,jo=new N,Yr=new N,_m=new N,xm=new gs,uf=new N(1,0,0),df=new N(0,1,0),pf=new N(0,0,1),mf={type:"added"},vm={type:"removed"},sr={type:"childadded",child:null},mc={type:"childremoved",child:null};class gn extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const t=new N,e=new xi,n=new gs,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new me}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(uf,t)}rotateY(t){return this.rotateOnAxis(df,t)}rotateZ(t){return this.rotateOnAxis(pf,t)}translateOnAxis(t,e){return ff.copy(t).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uf,t)}translateY(t){return this.translateOnAxis(df,t)}translateZ(t){return this.translateOnAxis(pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jo.copy(t):jo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Yr,jo,this.up):Fi.lookAt(jo,Yr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Fi),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mf),sr.child=t,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vm),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mf),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,_m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,xm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}gn.DEFAULT_UP=new N(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pi=new N,Oi=new N,gc=new N,ki=new N,rr=new N,or=new N,gf=new N,_c=new N,xc=new N,vc=new N,Mc=new rn,yc=new rn,Sc=new rn;class oi{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),Oi.subVectors(n,e),gc.subVectors(t,e);const o=pi.dot(pi),a=pi.dot(Oi),c=pi.dot(gc),l=Oi.dot(Oi),h=Oi.dot(gc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Mc.setScalar(0),yc.setScalar(0),Sc.setScalar(0),Mc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),Sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Mc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),Oi.subVectors(t,e),pi.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),pi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return oi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;rr.subVectors(s,n),or.subVectors(r,n),_c.subVectors(t,n);const c=rr.dot(_c),l=or.dot(_c);if(c<=0&&l<=0)return e.copy(n);xc.subVectors(t,s);const h=rr.dot(xc),u=or.dot(xc);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(rr,o);vc.subVectors(t,r);const f=rr.dot(vc),m=or.dot(vc);if(m>=0&&f<=m)return e.copy(r);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(or,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return gf.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(gf,a);const p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=nm(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bc(o,r,t+1/3),this.g=bc(o,r,t),this.b=bc(o,r,t-1/3)}return Ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Ie.fromWorkingColorSpace(Pn.copy(this),t),Math.round(Me(Pn.r*255,0,255))*65536+Math.round(Me(Pn.g*255,0,255))*256+Math.round(Me(Pn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.fromWorkingColorSpace(Pn.copy(this),e);const n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=Ge){Ie.fromWorkingColorSpace(Pn.copy(this),t);const e=Pn.r,n=Pn.g,s=Pn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(Zo);const n=oc(is.h,Zo.h,e),s=oc(is.s,Zo.s,e),r=oc(is.l,Zo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new ne;ne.NAMES=Ku;let Mm=0;class _s extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=wr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=jc,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(n.blending=this.blending),this.side!==ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yc&&(n.blendSrc=this.blendSrc),this.blendDst!==jc&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends _s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pn=new N,Ko=new pt;let ym=0;class wn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}}class Ju extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qu extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Sm=0;const ii=new ye,wc=new gn,ar=new N,Yn=new Xs,jr=new Xs,bn=new N;class on extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ju(t)?Qu:Ju)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Br);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(Yn.min,jr.min),Yn.expandByPoint(bn),bn.addVectors(Yn.max,jr.max),Yn.expandByPoint(bn)):(Yn.expandByPoint(jr.min),Yn.expandByPoint(jr.max))}Yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)bn.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(t,l),bn.add(ar)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new N,c[L]=new N;const l=new N,h=new N,u=new N,d=new pt,f=new pt,m=new pt,_=new N,g=new N;function p(L,w,b){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),m.sub(d);const D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[L].add(_),a[w].add(_),a[b].add(_),c[L].add(g),c[w].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,w=M.length;L<w;++L){const b=M[L],D=b.start,U=b.count;for(let z=D,k=D+U;z<k;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const y=new N,x=new N,T=new N,v=new N;function C(L){T.fromBufferAttribute(s,L),v.copy(T);const w=a[L];y.copy(w),y.sub(T.multiplyScalar(T.dot(w))).normalize(),x.crossVectors(v,w);const D=x.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,D)}for(let L=0,w=M.length;L<w;++L){const b=M[L],D=b.start,U=b.count;for(let z=D,k=D+U;z<k;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new wn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new on,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _f=new ye,ws=new hh,Jo=new Br,xf=new N,Qo=new N,ta=new N,ea=new N,Ec=new N,na=new N,vf=new N,ia=new N;class oe extends gn{constructor(t=new on,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Ec.fromBufferAttribute(u,t),o?na.addScaledVector(Ec,h):na.addScaledVector(Ec.sub(e),h))}e.add(na)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(Jo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Jo,xf)===null||ws.origin.distanceToSquared(xf)>(t.far-t.near)**2))&&(_f.copy(r).invert(),ws.copy(t.ray).applyMatrix4(_f),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,T=y;x<T;x+=3){const v=a.getX(x),C=a.getX(x+1),L=a.getX(x+2);s=sa(this,p,t,n,l,h,u,v,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=sa(this,o,t,n,l,h,u,M,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,T=y;x<T;x+=3){const v=x,C=x+1,L=x+2;s=sa(this,p,t,n,l,h,u,v,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=g,y=g+1,x=g+2;s=sa(this,o,t,n,l,h,u,M,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function bm(i,t,e,n,s,r,o,a){let c;if(t.side===kn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ds,a),c===null)return null;ia.copy(a),ia.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ia);return l<e.near||l>e.far?null:{distance:l,point:ia.clone(),object:i}}function sa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Qo),i.getVertexPosition(c,ta),i.getVertexPosition(l,ea);const h=bm(i,t,e,n,Qo,ta,ea,vf);if(h){const u=new N;oi.getBarycoord(vf,Qo,ta,ea,u),s&&(h.uv=oi.getInterpolatedAttribute(s,a,c,l,u,new pt)),r&&(h.uv1=oi.getInterpolatedAttribute(r,a,c,l,u,new pt)),o&&(h.normal=oi.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new N,materialIndex:0};oi.getNormal(Qo,ta,ea,d.normal),h.face=d,h.barycoord=u}return h}class Tt extends on{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function m(_,g,p,M,y,x,T,v,C,L,w){const b=x/C,D=T/L,U=x/2,z=T/2,k=v/2,G=C+1,V=L+1;let q=0,X=0;const rt=new N;for(let tt=0;tt<V;tt++){const at=tt*D-z;for(let yt=0;yt<G;yt++){const kt=yt*b-U;rt[_]=kt*M,rt[g]=at*y,rt[p]=k,l.push(rt.x,rt.y,rt.z),rt[_]=0,rt[g]=0,rt[p]=v>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(yt/C),u.push(1-tt/L),q+=1}}for(let tt=0;tt<L;tt++)for(let at=0;at<C;at++){const yt=d+at+G*tt,kt=d+at+G*(tt+1),Z=d+(at+1)+G*(tt+1),lt=d+(at+1)+G*tt;c.push(yt,kt,lt),c.push(kt,Z,lt),X+=6}a.addGroup(f,X,w),f+=X,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function On(i){const t={};for(let e=0;e<i.length;e++){const n=zr(i[e]);for(const s in n)t[s]=n[s]}return t}function wm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function td(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const Em={clone:zr,merge:On};var Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ps extends _s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ed extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new N,Mf=new pt,yf=new pt;class si extends ed{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Dl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dl*2*Math.atan(Math.tan(rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,Mf,yf),e.subVectors(yf,Mf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(rc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const cr=-90,lr=1;class Rm extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new si(cr,lr,t,e);s.layers=this.layers,this.add(s);const r=new si(cr,lr,t,e);r.layers=this.layers,this.add(r);const o=new si(cr,lr,t,e);o.layers=this.layers,this.add(o);const a=new si(cr,lr,t,e);a.layers=this.layers,this.add(a);const c=new si(cr,lr,t,e);c.layers=this.layers,this.add(c);const l=new si(cr,lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class nd extends Dn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ir,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cm extends Gs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tt(5,5,5),r=new ps({name:"CubemapFromEquirect",uniforms:zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:hs});r.uniforms.tEquirect.value=e;const o=new oe(s,r),a=e.minFilter;return e.minFilter===Os&&(e.minFilter=Ai),new Rm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class it extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pm={type:"move"};class Tc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new it;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class uh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=n}clone(){return new uh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Im extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Lm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Fn=new N;class za{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new za(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xs extends _s{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hr;const Zr=new N,fr=new N,ur=new N,dr=new pt,Kr=new pt,id=new ye,ra=new N,Jr=new N,oa=new N,Sf=new pt,Ac=new pt,bf=new pt;class $s extends gn{constructor(t=new xs){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new on;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lm(e,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new za(n,3,0,!1)),hr.setAttribute("uv",new za(n,2,3,!1))}this.geometry=hr,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),id.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-ur.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;aa(ra.set(-.5,-.5,0),ur,o,fr,s,r),aa(Jr.set(.5,-.5,0),ur,o,fr,s,r),aa(oa.set(.5,.5,0),ur,o,fr,s,r),Sf.set(0,0),Ac.set(1,0),bf.set(1,1);let a=t.ray.intersectTriangle(ra,Jr,oa,!1,Zr);if(a===null&&(aa(Jr.set(-.5,.5,0),ur,o,fr,s,r),Ac.set(0,1),a=t.ray.intersectTriangle(ra,oa,Jr,!1,Zr),a===null))return;const c=t.ray.origin.distanceTo(Zr);c<t.near||c>t.far||e.push({distance:c,point:Zr.clone(),uv:oi.getInterpolation(Zr,ra,Jr,oa,Sf,Ac,bf,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function aa(i,t,e,n,s,r){dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Kr.x=r*dr.x-s*dr.y,Kr.y=s*dr.x+r*dr.y):Kr.copy(dr),i.copy(t),i.x+=Kr.x,i.y+=Kr.y,i.applyMatrix4(id)}class Dm extends Dn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Jn,h=Jn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wf extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const pr=new ye,Ef=new ye,ca=[],Tf=new Xs,Um=new ye,Qr=new oe,to=new Br;class mn extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Um)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Tf.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(Tf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Br),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),to.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(to)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),t.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Ef.multiplyMatrices(n,pr),Qr.matrixWorld=Ef,Qr.raycast(t,ca);for(let o=0,a=ca.length;o<a;o++){const c=ca[o];c.instanceId=r,c.object=this,e.push(c)}ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dm(new Float32Array(s*this.count),s,this.count,sh,Ri));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rc=new N,Nm=new N,zm=new me;class Ls{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Rc.subVectors(n,e).cross(Nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Rc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zm.getNormalMatrix(t),s=this.coplanarPoint(Rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Es=new Br,la=new N;class dh{constructor(t=new Ls,e=new Ls,n=new Ls,s=new Ls,r=new Ls,o=new Ls){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],M=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-r,d-l,g-f,x-p).normalize(),n[1].setComponents(c+r,d+l,g+f,x+p).normalize(),n[2].setComponents(c+o,d+h,g+m,x+M).normalize(),n[3].setComponents(c-o,d-h,g-m,x-M).normalize(),n[4].setComponents(c-a,d-u,g-_,x-y).normalize(),e===Vi)n[5].setComponents(c+a,d+u,g+_,x+y).normalize();else if(e===Ua)n[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ph extends _s{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fa=new N,Oa=new N,Af=new ye,eo=new hh,ha=new Br,Cc=new N,Rf=new N;class Fm extends gn{constructor(t=new on,e=new ph){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fa.fromBufferAttribute(e,s-1),Oa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fa.distanceTo(Oa);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,t.ray.intersectsSphere(ha)===!1)return;Af.copy(s).invert(),eo.copy(t.ray).applyMatrix4(Af);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=h.getX(_),M=h.getX(_+1),y=fa(this,t,eo,c,p,M,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=fa(this,t,eo,c,_,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=fa(this,t,eo,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=fa(this,t,eo,c,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fa(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Fa.fromBufferAttribute(a,s),Oa.fromBufferAttribute(a,r),e.distanceSqToSegment(Fa,Oa,Cc,Rf)>n)return;Cc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Cc);if(!(l<t.near||l>t.far))return{distance:l,point:Rf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Cf=new N,Pf=new N;class sd extends Fm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Cf.fromBufferAttribute(e,s),Pf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cf.distanceTo(Pf);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wn extends Dn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rd extends Dn{constructor(t,e,n,s,r,o,a,c,l,h=Er){if(h!==Er&&h!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Er&&(n=Vs),n===void 0&&h===Ur&&(n=Dr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Jn,this.minFilter=c!==void 0?c:Jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new pt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],r=[],o=[],a=new N,c=new ye;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class mh extends Ii{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Om extends mh{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function gh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const ua=new N,Pc=new gh,Ic=new gh,Lc=new gh;class km extends Ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ua.subVectors(s[0],s[1]).add(s[0]),l=ua);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ua.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ua),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Pc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,g),Ic.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,g),Lc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ic.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Lc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Pc.calc(c),Ic.calc(c),Lc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function If(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Bm(i,t){const e=1-i;return e*e*t}function Hm(i,t){return 2*(1-i)*i*t}function Vm(i,t){return i*i*t}function ho(i,t,e,n){return Bm(i,t)+Hm(i,e)+Vm(i,n)}function Gm(i,t){const e=1-i;return e*e*e*t}function Wm(i,t){const e=1-i;return 3*e*e*i*t}function Xm(i,t){return 3*(1-i)*i*i*t}function $m(i,t){return i*i*i*t}function fo(i,t,e,n,s){return Gm(i,t)+Wm(i,e)+Xm(i,n)+$m(i,s)}class od extends Ii{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qm extends Ii{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y),fo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ad extends Ii{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ym extends Ii{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cd extends Ii{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jm extends Ii{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y),ho(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ld extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(If(a,c.x,l.x,h.x,u.x),If(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var Ul=Object.freeze({__proto__:null,ArcCurve:Om,CatmullRomCurve3:km,CubicBezierCurve:od,CubicBezierCurve3:qm,EllipseCurve:mh,LineCurve:ad,LineCurve3:Ym,QuadraticBezierCurve:cd,QuadraticBezierCurve3:jm,SplineCurve:ld});class Zm extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ul[s.type]().fromJSON(s))}return this}}class Nl extends Zm{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ad(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new cd(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new od(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ld(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new mh(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wa extends on{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Me(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new N,d=new pt,f=new N,m=new N,_=new N;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(m)}for(let M=0;M<=e;M++){const y=n+M*h*s,x=Math.sin(y),T=Math.cos(y);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*x,u.y=t[v].y,u.z=t[v].x*T,o.push(u.x,u.y,u.z),d.x=M/e,d.y=v/(t.length-1),a.push(d.x,d.y);const C=c[3*v+0]*x,L=c[3*v+1],w=c[3*v+0]*T;l.push(C,L,w)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const x=y+M*t.length,T=x,v=x+t.length,C=x+t.length+1,L=x+1;r.push(T,v,L),r.push(C,L,v)}this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.points,t.segments,t.phiStart,t.phiLength)}}class ks extends Wa{constructor(t=1,e=1,n=4,s=8){const r=new Nl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new ks(t.radius,t.length,t.capSegments,t.radialSegments)}}class Pi extends on{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,h=new pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Pt extends on{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function M(){const x=new N,T=new N;let v=0;const C=(e-t)/n;for(let L=0;L<=r;L++){const w=[],b=L/r,D=b*(e-t)+t;for(let U=0;U<=s;U++){const z=U/s,k=z*c+a,G=Math.sin(k),V=Math.cos(k);T.x=D*G,T.y=-b*n+g,T.z=D*V,u.push(T.x,T.y,T.z),x.set(G,C,V).normalize(),d.push(x.x,x.y,x.z),f.push(z,1-b),w.push(m++)}_.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){const b=_[w][L],D=_[w+1][L],U=_[w+1][L+1],z=_[w][L+1];(t>0||w!==0)&&(h.push(b,D,z),v+=3),(e>0||w!==r-1)&&(h.push(D,U,z),v+=3)}l.addGroup(p,v,0),p+=v}function y(x){const T=m,v=new pt,C=new N;let L=0;const w=x===!0?t:e,b=x===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;const D=m;for(let U=0;U<=s;U++){const k=U/s*c+a,G=Math.cos(k),V=Math.sin(k);C.x=w*V,C.y=g*b,C.z=w*G,u.push(C.x,C.y,C.z),d.push(0,b,0),v.x=G*.5+.5,v.y=V*.5*b+.5,f.push(v.x,v.y),m++}for(let U=0;U<s;U++){const z=T+U,k=D+U;x===!0?h.push(k,k+1,z):h.push(k+1,k,z),L+=3}l.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _n extends Pt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new _n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _h extends on{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new N,x=new N,T=new N;for(let v=0;v<e.length;v+=3)f(e[v+0],y),f(e[v+1],x),f(e[v+2],T),c(y,x,T,M)}function c(M,y,x,T){const v=T+1,C=[];for(let L=0;L<=v;L++){C[L]=[];const w=M.clone().lerp(x,L/v),b=y.clone().lerp(x,L/v),D=v-L;for(let U=0;U<=D;U++)U===0&&L===v?C[L][U]=w:C[L][U]=w.clone().lerp(b,U/D)}for(let L=0;L<v;L++)for(let w=0;w<2*(v-L)-1;w++){const b=Math.floor(w/2);w%2===0?(d(C[L][b+1]),d(C[L+1][b]),d(C[L][b])):(d(C[L][b+1]),d(C[L+1][b+1]),d(C[L+1][b]))}}function l(M){const y=new N;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const M=new N;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const x=g(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(x,1-T)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){const y=o[M+0],x=o[M+2],T=o[M+4],v=Math.max(y,x,T),C=Math.min(y,x,T);v>.9&&C<.1&&(y<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){const x=M*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){const M=new N,y=new N,x=new N,T=new N,v=new pt,C=new pt,L=new pt;for(let w=0,b=0;w<r.length;w+=9,b+=6){M.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),v.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),T.copy(M).add(y).add(x).divideScalar(3);const D=g(T);_(v,b+0,M,D),_(C,b+2,y,D),_(L,b+4,x,D)}}function _(M,y,x,T){T<0&&M.x===1&&(o[y]=M.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _h(t.vertices,t.indices,t.radius,t.details)}}class Po extends Nl{constructor(t){super(t),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Nl().fromJSON(s))}return this}}class Km{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=hd(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let c,l,h,u,d,f,m;if(s&&(o=n0(t,e,o,n)),t.length>80*n){c=h=t[0],l=u=t[1];for(let _=n;_<r;_+=n)d=t[_],f=t[_+1],d<c&&(c=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f);m=Math.max(h-c,u-l),m=m!==0?32767/m:0}return vo(o,a,n,c,l,m,0),a}}function hd(i,t,e,n,s){let r,o;if(s===d0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Lf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Lf(r,i[r],i[r+1],o);return o&&Xa(o,o.next)&&(yo(o),o=o.next),o}function Ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xa(e,e.next)||Qe(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&a0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Qm(i,n,s,r):Jm(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),yo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=t0(Ws(i),t,e),vo(i,t,e,n,s,r,2)):o===2&&e0(i,t,e,n,s,r):vo(Ws(i),t,e,n,s,r,1);break}}}function Jm(i){const t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&_r(s,a,r,c,o,l,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qm(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Qe(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,p=zl(f,m,t,e,n),M=zl(_,g,t,e,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=M;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&_r(a,h,c,u,l,d,y.x,y.y)&&Qe(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&_r(a,h,c,u,l,d,x.x,x.y)&&Qe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&_r(a,h,c,u,l,d,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&_r(a,h,c,u,l,d,x.x,x.y)&&Qe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function t0(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Xa(s,r)&&fd(s,n,n.next,r)&&Mo(s,r)&&Mo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),yo(n),yo(n.next),n=i=r),n=n.next}while(n!==i);return Ws(n)}function e0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&h0(o,a)){let c=ud(o,a);o=Ws(o,o.next),c=Ws(c,c.next),vo(o,t,e,n,s,r,0),vo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function n0(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=hd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(l0(l));for(s.sort(i0),r=0;r<s.length;r++)e=s0(s[r],e);return e}function i0(i,t){return i.x-t.x}function s0(i,t){const e=r0(i,t);if(!e)return t;const n=ud(e,i);return Ws(n,n.next),Ws(e,e.next)}function r0(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&_r(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Mo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&o0(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function o0(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function a0(i,t,e,n){let s=i;do s.z===0&&(s.z=zl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,c0(s)}function c0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function zl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function l0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _r(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function h0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!f0(i,t)&&(Mo(i,t)&&Mo(t,i)&&u0(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||Xa(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xa(i,t){return i.x===t.x&&i.y===t.y}function fd(i,t,e,n){const s=pa(Qe(i,t,e)),r=pa(Qe(i,t,n)),o=pa(Qe(e,n,i)),a=pa(Qe(e,n,t));return!!(s!==r&&o!==a||s===0&&da(i,e,t)||r===0&&da(i,n,t)||o===0&&da(e,i,n)||a===0&&da(e,t,n))}function da(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pa(i){return i>0?1:i<0?-1:0}function f0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mo(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function u0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ud(i,t){const e=new Fl(i.i,i.x,i.y),n=new Fl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lf(i,t,e,n){const s=new Fl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function d0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class us{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return us.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Df(t),Uf(n,t);let o=t.length;e.forEach(Df);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Uf(n,e[c]);const a=Km.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Df(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Io extends on{constructor(t=new Po([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:p0;let y,x=!1,T,v,C,L;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,T=p.computeFrenetFrames(h,!1),v=new N,C=new N,L=new N),d||(g=0,f=0,m=0,_=0);const w=a.extractPoints(l);let b=w.shape;const D=w.holes;if(!us.isClockWise(b)){b=b.reverse();for(let ht=0,ut=D.length;ht<ut;ht++){const I=D[ht];us.isClockWise(I)&&(D[ht]=I.reverse())}}const z=us.triangulateShape(b,D),k=b;for(let ht=0,ut=D.length;ht<ut;ht++){const I=D[ht];b=b.concat(I)}function G(ht,ut,I){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(ut,I)}const V=b.length,q=z.length;function X(ht,ut,I){let $t,xt,bt;const st=ht.x-ut.x,K=ht.y-ut.y,gt=I.x-ht.x,P=I.y-ht.y,E=st*st+K*K,W=st*P-K*gt;if(Math.abs(W)>Number.EPSILON){const Q=Math.sqrt(E),ct=Math.sqrt(gt*gt+P*P),nt=ut.x-K/Q,Gt=ut.y+st/Q,Nt=I.x-P/ct,Ot=I.y+gt/ct,pe=((Nt-nt)*P-(Ot-Gt)*gt)/(st*P-K*gt);$t=nt+st*pe-ht.x,xt=Gt+K*pe-ht.y;const dt=$t*$t+xt*xt;if(dt<=2)return new pt($t,xt);bt=Math.sqrt(dt/2)}else{let Q=!1;st>Number.EPSILON?gt>Number.EPSILON&&(Q=!0):st<-Number.EPSILON?gt<-Number.EPSILON&&(Q=!0):Math.sign(K)===Math.sign(P)&&(Q=!0),Q?($t=-K,xt=st,bt=Math.sqrt(E)):($t=st,xt=K,bt=Math.sqrt(E/2))}return new pt($t/bt,xt/bt)}const rt=[];for(let ht=0,ut=k.length,I=ut-1,$t=ht+1;ht<ut;ht++,I++,$t++)I===ut&&(I=0),$t===ut&&($t=0),rt[ht]=X(k[ht],k[I],k[$t]);const tt=[];let at,yt=rt.concat();for(let ht=0,ut=D.length;ht<ut;ht++){const I=D[ht];at=[];for(let $t=0,xt=I.length,bt=xt-1,st=$t+1;$t<xt;$t++,bt++,st++)bt===xt&&(bt=0),st===xt&&(st=0),at[$t]=X(I[$t],I[bt],I[st]);tt.push(at),yt=yt.concat(at)}for(let ht=0;ht<g;ht++){const ut=ht/g,I=f*Math.cos(ut*Math.PI/2),$t=m*Math.sin(ut*Math.PI/2)+_;for(let xt=0,bt=k.length;xt<bt;xt++){const st=G(k[xt],rt[xt],$t);mt(st.x,st.y,-I)}for(let xt=0,bt=D.length;xt<bt;xt++){const st=D[xt];at=tt[xt];for(let K=0,gt=st.length;K<gt;K++){const P=G(st[K],at[K],$t);mt(P.x,P.y,-I)}}}const kt=m+_;for(let ht=0;ht<V;ht++){const ut=d?G(b[ht],yt[ht],kt):b[ht];x?(C.copy(T.normals[0]).multiplyScalar(ut.x),v.copy(T.binormals[0]).multiplyScalar(ut.y),L.copy(y[0]).add(C).add(v),mt(L.x,L.y,L.z)):mt(ut.x,ut.y,0)}for(let ht=1;ht<=h;ht++)for(let ut=0;ut<V;ut++){const I=d?G(b[ut],yt[ut],kt):b[ut];x?(C.copy(T.normals[ht]).multiplyScalar(I.x),v.copy(T.binormals[ht]).multiplyScalar(I.y),L.copy(y[ht]).add(C).add(v),mt(L.x,L.y,L.z)):mt(I.x,I.y,u/h*ht)}for(let ht=g-1;ht>=0;ht--){const ut=ht/g,I=f*Math.cos(ut*Math.PI/2),$t=m*Math.sin(ut*Math.PI/2)+_;for(let xt=0,bt=k.length;xt<bt;xt++){const st=G(k[xt],rt[xt],$t);mt(st.x,st.y,u+I)}for(let xt=0,bt=D.length;xt<bt;xt++){const st=D[xt];at=tt[xt];for(let K=0,gt=st.length;K<gt;K++){const P=G(st[K],at[K],$t);x?mt(P.x,P.y+y[h-1].y,y[h-1].x+I):mt(P.x,P.y,u+I)}}}Z(),lt();function Z(){const ht=s.length/3;if(d){let ut=0,I=V*ut;for(let $t=0;$t<q;$t++){const xt=z[$t];Ht(xt[2]+I,xt[1]+I,xt[0]+I)}ut=h+g*2,I=V*ut;for(let $t=0;$t<q;$t++){const xt=z[$t];Ht(xt[0]+I,xt[1]+I,xt[2]+I)}}else{for(let ut=0;ut<q;ut++){const I=z[ut];Ht(I[2],I[1],I[0])}for(let ut=0;ut<q;ut++){const I=z[ut];Ht(I[0]+V*h,I[1]+V*h,I[2]+V*h)}}n.addGroup(ht,s.length/3-ht,0)}function lt(){const ht=s.length/3;let ut=0;Vt(k,ut),ut+=k.length;for(let I=0,$t=D.length;I<$t;I++){const xt=D[I];Vt(xt,ut),ut+=xt.length}n.addGroup(ht,s.length/3-ht,1)}function Vt(ht,ut){let I=ht.length;for(;--I>=0;){const $t=I;let xt=I-1;xt<0&&(xt=ht.length-1);for(let bt=0,st=h+g*2;bt<st;bt++){const K=V*bt,gt=V*(bt+1),P=ut+$t+K,E=ut+xt+K,W=ut+xt+gt,Q=ut+$t+gt;_t(P,E,W,Q)}}}function mt(ht,ut,I){c.push(ht),c.push(ut),c.push(I)}function Ht(ht,ut,I){Ut(ht),Ut(ut),Ut(I);const $t=s.length/3,xt=M.generateTopUV(n,s,$t-3,$t-2,$t-1);ue(xt[0]),ue(xt[1]),ue(xt[2])}function _t(ht,ut,I,$t){Ut(ht),Ut(ut),Ut($t),Ut(ut),Ut(I),Ut($t);const xt=s.length/3,bt=M.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);ue(bt[0]),ue(bt[1]),ue(bt[3]),ue(bt[1]),ue(bt[2]),ue(bt[3])}function Ut(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function ue(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return m0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ul[s.type]().fromJSON(s)),new Io(n,t.options)}}const p0={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,c),new pt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pt(o,1-c),new pt(l,1-u),new pt(d,1-m),new pt(_,1-p)]:[new pt(a,1-c),new pt(h,1-u),new pt(f,1-m),new pt(g,1-p)]}};function m0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class qs extends _h{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qs(t.radius,t.detail)}}class un extends on{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const M=p*d-o;for(let y=0;y<l;y++){const x=y*u-r;m.push(x,-M,0),_.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const y=M+l*p,x=M+l*(p+1),T=M+1+l*(p+1),v=M+1+l*p;f.push(y,x,v),f.push(x,T,v)}this.setIndex(f),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}class Hr extends on{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new N,m=new pt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const M=p+g,y=M,x=M+n+1,T=M+n+2,v=M+1;a.push(y,x,v),a.push(x,T,v)}}this.setIndex(a),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class $a extends on{constructor(t=new Po([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(r,3)),this.setAttribute("uv",new ve(o,2));function l(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const m=d.holes;us.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const M=m[g];us.isClockWise(M)===!0&&(m[g]=M.reverse())}const _=us.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const M=m[g];f=f.concat(M)}for(let g=0,p=f.length;g<p;g++){const M=f[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,p=_.length;g<p;g++){const M=_[g],y=M[0]+u,x=M[1]+u,T=M[2]+u;n.push(y,x,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return g0(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new $a(n,t.curveSegments)}}function g0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ee extends on{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new N,d=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const v=T/e;u.x=-t*Math.cos(s+v*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+v*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(v+x,1-y),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const y=h[p][M+1],x=h[p][M],T=h[p+1][M],v=h[p+1][M+1];(p!==0||o>0)&&f.push(y,x,v),(p!==n-1||c<Math.PI)&&f.push(x,T,v)}this.setIndex(f),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xn extends on{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const _=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;o.push(_,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class xh extends on{constructor(t=1,e=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);const a=[],c=[],l=[],h=[],u=new N,d=new N,f=new N,m=new N,_=new N,g=new N,p=new N;for(let y=0;y<=n;++y){const x=y/n*r*Math.PI*2;M(x,r,o,t,f),M(x+.01,r,o,t,m),g.subVectors(m,f),p.addVectors(m,f),_.crossVectors(g,p),p.crossVectors(_,g),_.normalize(),p.normalize();for(let T=0;T<=s;++T){const v=T/s*Math.PI*2,C=-e*Math.cos(v),L=e*Math.sin(v);u.x=f.x+(C*p.x+L*_.x),u.y=f.y+(C*p.y+L*_.y),u.z=f.z+(C*p.z+L*_.z),c.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),h.push(y/n),h.push(T/s)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){const T=(s+1)*(y-1)+(x-1),v=(s+1)*y+(x-1),C=(s+1)*y+x,L=(s+1)*(y-1)+x;a.push(T,v,L),a.push(v,C,L)}this.setIndex(a),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2));function M(y,x,T,v,C){const L=Math.cos(y),w=Math.sin(y),b=T/x*y,D=Math.cos(b);C.x=v*(2+D)*.5*L,C.y=v*(2+D)*w*.5,C.z=v*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xh(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class _0 extends on{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],n=new Set,s=new N,r=new N;if(t.index!==null){const o=t.attributes.position,a=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){const u=c[l],d=u.start,f=u.count;for(let m=d,_=d+f;m<_;m+=3)for(let g=0;g<3;g++){const p=a.getX(m+g),M=a.getX(m+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,M),Nf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{const o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Nf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ve(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Nf(i,t,e){const n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}class Fr extends _s{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ne(16777215),this.specular=new ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xe extends _s{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class x0 extends _s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class v0 extends _s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class dd extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class M0 extends dd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Dc=new ye,zf=new N,Ff=new N;class y0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dh,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;zf.setFromMatrixPosition(t.matrixWorld),e.position.copy(zf),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class pd extends ed{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class S0 extends y0{constructor(){super(new pd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class b0 extends dd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new S0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class w0 extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class E0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Of(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Of();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Of(){return performance.now()}const kf=new ye;class Bf{constructor(t,e,n=0,s=1/0){this.ray=new hh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new fh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kf),this}intersectObject(t,e=!0,n=[]){return Ol(t,this,n,e),n.sort(Hf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ol(t[s],this,n,e);return n.sort(Hf),n}}function Hf(i,t){return i.distance-t.distance}function Ol(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ol(r[o],t,e,!0)}}function Vf(i,t,e,n){const s=T0(n);switch(e){case Vu:return i*t;case Wu:return i*t;case Xu:return i*t*2;case sh:return i*t/s.components*s.byteLength;case rh:return i*t/s.components*s.byteLength;case $u:return i*t*2/s.components*s.byteLength;case oh:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case _i:return i*t*4/s.components*s.byteLength;case ah:return i*t*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case hl:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ta:case Al:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qu:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T0(i){switch(i){case $i:case ku:return{byteLength:1,components:1};case xo:case Bu:case Co:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Vs:case eh:case Ri:return{byteLength:4,components:1};case Hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:th}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=th);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function md(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function A0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,K0=`#define PI 3.141592653589793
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
} // validated`,J0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Tg=`struct PhysicalMaterial {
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
}`,Ag=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u_=`float getShadowMask() {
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
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,__=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const A_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R_=`uniform sampler2D t2D;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`#include <common>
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
}`,U_=`#if DEPTH_PACKING == 3200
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
}`,N_=`#define DISTANCE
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
}`,z_=`#define DISTANCE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`uniform float scale;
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
}`,B_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,V_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,W_=`#define LAMBERT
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
}`,X_=`#define MATCAP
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
}`,$_=`#define MATCAP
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define NORMAL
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
}`,j_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,K_=`#define STANDARD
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
}`,J_=`#define STANDARD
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
}`,Q_=`#define TOON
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
}`,tx=`#define TOON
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
}`,ex=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:R0,alphahash_pars_fragment:C0,alphamap_fragment:P0,alphamap_pars_fragment:I0,alphatest_fragment:L0,alphatest_pars_fragment:D0,aomap_fragment:U0,aomap_pars_fragment:N0,batching_pars_vertex:z0,batching_vertex:F0,begin_vertex:O0,beginnormal_vertex:k0,bsdfs:B0,iridescence_fragment:H0,bumpmap_pars_fragment:V0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:$0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:j0,color_vertex:Z0,common:K0,cube_uv_reflection_fragment:J0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:tg,displacementmap_vertex:eg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:sg,colorspace_pars_fragment:rg,envmap_fragment:og,envmap_common_pars_fragment:ag,envmap_pars_fragment:cg,envmap_pars_vertex:lg,envmap_physical_pars_fragment:Mg,envmap_vertex:hg,fog_vertex:fg,fog_pars_vertex:ug,fog_fragment:dg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:xg,lights_pars_begin:vg,lights_toon_fragment:yg,lights_toon_pars_fragment:Sg,lights_phong_fragment:bg,lights_phong_pars_fragment:wg,lights_physical_fragment:Eg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ag,lights_fragment_maps:Rg,lights_fragment_end:Cg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Dg,map_fragment:Ug,map_pars_fragment:Ng,map_particle_fragment:zg,map_particle_pars_fragment:Fg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:kg,morphinstance_vertex:Bg,morphcolor_vertex:Hg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Wg,normal_fragment_begin:Xg,normal_fragment_maps:$g,normal_pars_fragment:qg,normal_pars_vertex:Yg,normal_vertex:jg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:t_,opaque_fragment:e_,packing:n_,premultiplied_alpha_fragment:i_,project_vertex:s_,dithering_fragment:r_,dithering_pars_fragment:o_,roughnessmap_fragment:a_,roughnessmap_pars_fragment:c_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:h_,shadowmap_vertex:f_,shadowmask_pars_fragment:u_,skinbase_vertex:d_,skinning_pars_vertex:p_,skinning_vertex:m_,skinnormal_vertex:g_,specularmap_fragment:__,specularmap_pars_fragment:x_,tonemapping_fragment:v_,tonemapping_pars_fragment:M_,transmission_fragment:y_,transmission_pars_fragment:S_,uv_pars_fragment:b_,uv_pars_vertex:w_,uv_vertex:E_,worldpos_vertex:T_,background_vert:A_,background_frag:R_,backgroundCube_vert:C_,backgroundCube_frag:P_,cube_vert:I_,cube_frag:L_,depth_vert:D_,depth_frag:U_,distanceRGBA_vert:N_,distanceRGBA_frag:z_,equirect_vert:F_,equirect_frag:O_,linedashed_vert:k_,linedashed_frag:B_,meshbasic_vert:H_,meshbasic_frag:V_,meshlambert_vert:G_,meshlambert_frag:W_,meshmatcap_vert:X_,meshmatcap_frag:$_,meshnormal_vert:q_,meshnormal_frag:Y_,meshphong_vert:j_,meshphong_frag:Z_,meshphysical_vert:K_,meshphysical_frag:J_,meshtoon_vert:Q_,meshtoon_frag:tx,points_vert:ex,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ox},Ft={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},bi={basic:{uniforms:On([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:On([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:On([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:On([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:On([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:On([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:On([Ft.points,Ft.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:On([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:On([Ft.common,Ft.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:On([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:On([Ft.sprite,Ft.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:On([Ft.common,Ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:On([Ft.lights,Ft.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};bi.physical={uniforms:On([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const ma={r:0,b:0,g:0},Ts=new xi,ax=new ye;function cx(i,t,e,n,s,r,o){const a=new ne(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const T=m(y);T===null?p(a,c):T&&T.isColor&&(p(T,1),x=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){const T=m(x);T&&(T.isCubeTexture||T.mapping===Ga)?(h===void 0&&(h=new oe(new Tt(1,1,1),new ps({name:"BackgroundCubeMaterial",uniforms:zr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ts.copy(x.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(Ts)),h.material.toneMapped=Ie.getTransfer(T.colorSpace)!==Be,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new oe(new un(2,2),new ps({name:"BackgroundMaterial",uniforms:zr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(T.colorSpace)!==Be,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(ma,td(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:g,dispose:M}}function lx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(b,D,U,z,k){let G=!1;const V=u(z,U,D);r!==V&&(r=V,l(r.object)),G=f(b,z,U,k),G&&m(b,z,U,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(b,D,U,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,U){const z=U.wireframe===!0;let k=n[b.id];k===void 0&&(k={},n[b.id]=k);let G=k[D.id];G===void 0&&(G={},k[D.id]=G);let V=G[z];return V===void 0&&(V=d(c()),G[z]=V),V}function d(b){const D=[],U=[],z=[];for(let k=0;k<e;k++)D[k]=0,U[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:z,object:b,attributes:{},index:null}}function f(b,D,U,z){const k=r.attributes,G=D.attributes;let V=0;const q=U.getAttributes();for(const X in q)if(q[X].location>=0){const tt=k[X];let at=G[X];if(at===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),tt===void 0||tt.attribute!==at||at&&tt.data!==at.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function m(b,D,U,z){const k={},G=D.attributes;let V=0;const q=U.getAttributes();for(const X in q)if(q[X].location>=0){let tt=G[X];tt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));const at={};at.attribute=tt,tt&&tt.data&&(at.data=tt.data),k[X]=at,V++}r.attributes=k,r.attributesNum=V,r.index=z}function _(){const b=r.newAttributes;for(let D=0,U=b.length;D<U;D++)b[D]=0}function g(b){p(b,0)}function p(b,D){const U=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;U[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),k[b]!==D&&(i.vertexAttribDivisor(b,D),k[b]=D)}function M(){const b=r.newAttributes,D=r.enabledAttributes;for(let U=0,z=D.length;U<z;U++)D[U]!==b[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function y(b,D,U,z,k,G,V){V===!0?i.vertexAttribIPointer(b,D,U,k,G):i.vertexAttribPointer(b,D,U,z,k,G)}function x(b,D,U,z){_();const k=z.attributes,G=U.getAttributes(),V=D.defaultAttributeValues;for(const q in G){const X=G[q];if(X.location>=0){let rt=k[q];if(rt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor)),rt!==void 0){const tt=rt.normalized,at=rt.itemSize,yt=t.get(rt);if(yt===void 0)continue;const kt=yt.buffer,Z=yt.type,lt=yt.bytesPerElement,Vt=Z===i.INT||Z===i.UNSIGNED_INT||rt.gpuType===eh;if(rt.isInterleavedBufferAttribute){const mt=rt.data,Ht=mt.stride,_t=rt.offset;if(mt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<X.locationSize;Ut++)p(X.location+Ut,mt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ut=0;Ut<X.locationSize;Ut++)g(X.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let Ut=0;Ut<X.locationSize;Ut++)y(X.location+Ut,at/X.locationSize,Z,tt,Ht*lt,(_t+at/X.locationSize*Ut)*lt,Vt)}else{if(rt.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)p(X.location+mt,rt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let mt=0;mt<X.locationSize;mt++)g(X.location+mt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let mt=0;mt<X.locationSize;mt++)y(X.location+mt,at/X.locationSize,Z,tt,at*lt,at/X.locationSize*mt*lt,Vt)}}else if(V!==void 0){const tt=V[q];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(X.location,tt);break;case 3:i.vertexAttrib3fv(X.location,tt);break;case 4:i.vertexAttrib4fv(X.location,tt);break;default:i.vertexAttrib1fv(X.location,tt)}}}}M()}function T(){L();for(const b in n){const D=n[b];for(const U in D){const z=D[U];for(const k in z)h(z[k].object),delete z[k];delete D[U]}delete n[b]}}function v(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const U in D){const z=D[U];for(const k in z)h(z[k].object),delete z[k];delete D[U]}delete n[b.id]}function C(b){for(const D in n){const U=n[D];if(U[b.id]===void 0)continue;const z=U[b.id];for(const k in z)h(z[k].object),delete z[k];delete U[b.id]}}function L(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function hx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==_i&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===Co&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==$i&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ri&&!L)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:v}}function ux(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ls,a=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,y=M*4;let x=p.clippingState||null;c.value=x,x=h(m,d,y,f);for(let T=0;T!==y;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function dx(i){let t=new WeakMap;function e(o,a){return a===il?o.mapping=Ir:a===sl&&(o.mapping=Lr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===il||a===sl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Cm(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const xr=4,Gf=[.125,.215,.35,.446,.526,.582],Ns=20,Uc=new pd,Wf=new ne;let Nc=null,zc=0,Fc=0,Oc=!1;const Ds=(1+Math.sqrt(5))/2,mr=1/Ds,Xf=[new N(-Ds,mr,0),new N(Ds,mr,0),new N(-mr,0,Ds),new N(mr,0,Ds),new N(0,Ds,-mr),new N(0,Ds,mr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],px=new N;class $f{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=px}=r;Nc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nc,zc,Fc),this._renderer.xr.enabled=Oc,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ir||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:Co,format:_i,colorSpace:Nr,depthBuffer:!1},s=qf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qf(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mx(r)),this._blurMaterial=gx(r,t,e)}return s}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Uc)}_sceneToCubeUV(t,e,n,s,r){const c=new si(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Wf),u.toneMapping=fs,u.autoClear=!1;const m=new tn({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),_=new oe(new Tt,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Wf),g=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const x=this._cubeSize;ga(s,y*x,M>2?x:0,x,x),u.setRenderTarget(s),g&&u.render(_,c),u.render(t,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ir||t.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ga(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Uc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xf[(s-r-1)%Xf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new oe(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ns-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ns;g>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ns}`);const p=[];let M=0;for(let C=0;C<Ns;++C){const L=C/_,w=Math.exp(-L*L/2);p.push(w),C===0?M+=w:C<g&&(M+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const x=this._sizeLods[s],T=3*x*(s>y-xr?s-y+xr:0),v=4*(this._cubeSize-x);ga(e,T,v,3*x,2*x),c.setRenderTarget(e),c.render(u,Uc)}}function mx(i){const t=[],e=[],n=[];let s=i;const r=i-xr+1+Gf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-xr?c=Gf[o-i+xr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*f),y=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let v=0;v<f;v++){const C=v%3*2/3-1,L=v>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];M.set(w,_*m*v),y.set(d,g*m*v);const b=[v,v,v,v,v,v];x.set(b,p*m*v)}const T=new on;T.setAttribute("position",new wn(M,_)),T.setAttribute("uv",new wn(y,g)),T.setAttribute("faceIndex",new wn(x,p)),t.push(T),s>xr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qf(i,t,e){const n=new Gs(i,t,e);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gx(i,t,e){const n=new Float32Array(Ns),s=new N(0,1,0);return new ps({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Yf(){return new ps({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function jf(){return new ps({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function vh(){return`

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
	`}function _x(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===il||c===sl,h=c===Ir||c===Lr;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new $f(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new $f(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function xx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vx(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let y=0,x=M.length;y<x;y+=3){const T=M[y+0],v=M[y+1],C=M[y+2];d.push(T,v,v,C,C,T)}}else if(m!==void 0){const M=m.array;_=m.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const T=y+0,v=y+1,C=y+2;d.push(T,v,v,C,C,T)}}else return;const g=new(ju(d)?Qu:Ju)(d,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Mx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sx(i,t,e){const n=new WeakMap,s=new rn;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let T=a.attributes.position.count*x,v=1;T>t.maxTextureSize&&(v=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*v*4*u),L=new Zu(C,T,v,u);L.type=Ri,L.needsUpdate=!0;const w=x*4;for(let D=0;D<u;D++){const U=p[D],z=M[D],k=y[D],G=T*v*4*D;for(let V=0;V<U.count;V++){const q=V*w;m===!0&&(s.fromBufferAttribute(U,V),C[G+q+0]=s.x,C[G+q+1]=s.y,C[G+q+2]=s.z,C[G+q+3]=0),_===!0&&(s.fromBufferAttribute(z,V),C[G+q+4]=s.x,C[G+q+5]=s.y,C[G+q+6]=s.z,C[G+q+7]=0),g===!0&&(s.fromBufferAttribute(k,V),C[G+q+8]=s.x,C[G+q+9]=s.y,C[G+q+10]=s.z,C[G+q+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new pt(T,v)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function bx(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const gd=new Dn,Zf=new rd(1,1),_d=new Zu,xd=new um,vd=new nd,Kf=[],Jf=[],Qf=new Float32Array(16),tu=new Float32Array(9),eu=new Float32Array(4);function Vr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qa(i,t){let e=Jf[t];e===void 0&&(e=new Int32Array(t),Jf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ex(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),Sn(e,t)}}function Tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),Sn(e,t)}}function Ax(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),Sn(e,t)}}function Rx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(yn(e,n))return;eu.set(n),i.uniformMatrix2fv(this.addr,!1,eu),Sn(e,n)}}function Cx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(yn(e,n))return;tu.set(n),i.uniformMatrix3fv(this.addr,!1,tu),Sn(e,n)}}function Px(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(yn(e,n))return;Qf.set(n),i.uniformMatrix4fv(this.addr,!1,Qf),Sn(e,n)}}function Ix(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),Sn(e,t)}}function Dx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),Sn(e,t)}}function Ux(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),Sn(e,t)}}function Nx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),Sn(e,t)}}function Fx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),Sn(e,t)}}function Ox(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),Sn(e,t)}}function kx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zf.compareFunction=Yu,r=Zf):r=gd,e.setTexture2D(t||r,s)}function Bx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xd,s)}function Hx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||vd,s)}function Vx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_d,s)}function Gx(i){switch(i){case 5126:return wx;case 35664:return Ex;case 35665:return Tx;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Ix;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return Nx;case 36294:return zx;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Vx}}function Wx(i,t){i.uniform1fv(this.addr,t)}function Xx(i,t){const e=Vr(t,this.size,2);i.uniform2fv(this.addr,e)}function $x(i,t){const e=Vr(t,this.size,3);i.uniform3fv(this.addr,e)}function qx(i,t){const e=Vr(t,this.size,4);i.uniform4fv(this.addr,e)}function Yx(i,t){const e=Vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jx(i,t){const e=Vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zx(i,t){const e=Vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kx(i,t){i.uniform1iv(this.addr,t)}function Jx(i,t){i.uniform2iv(this.addr,t)}function Qx(i,t){i.uniform3iv(this.addr,t)}function tv(i,t){i.uniform4iv(this.addr,t)}function ev(i,t){i.uniform1uiv(this.addr,t)}function nv(i,t){i.uniform2uiv(this.addr,t)}function iv(i,t){i.uniform3uiv(this.addr,t)}function sv(i,t){i.uniform4uiv(this.addr,t)}function rv(i,t,e){const n=this.cache,s=t.length,r=qa(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gd,r[o])}function ov(i,t,e){const n=this.cache,s=t.length,r=qa(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xd,r[o])}function av(i,t,e){const n=this.cache,s=t.length,r=qa(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vd,r[o])}function cv(i,t,e){const n=this.cache,s=t.length,r=qa(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_d,r[o])}function lv(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return $x;case 35666:return qx;case 35674:return Yx;case 35675:return jx;case 35676:return Zx;case 5124:case 35670:return Kx;case 35667:case 35671:return Jx;case 35668:case 35672:return Qx;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return cv}}class hv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gx(e.type)}}class fv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lv(e.type)}}class uv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const kc=/(\w+)(\])?(\[|\.)?/g;function nu(i,t){i.seq.push(t),i.map[t.id]=t}function dv(i,t,e){const n=i.name,s=n.length;for(kc.lastIndex=0;;){const r=kc.exec(n),o=kc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){nu(e,l===void 0?new hv(a,i,t):new fv(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new uv(a),nu(e,u)),e=u}}}class Aa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function iu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const pv=37297;let mv=0;function gv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const su=new me;function _v(i){Ie._getMatrix(su,Ie.workingColorSpace,i);const t=`mat3( ${su.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Da:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ru(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+gv(i.getShaderSource(t),o)}else return s}function xv(i,t){const e=_v(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vv(i,t){let e;switch(t){case Op:e="Linear";break;case kp:e="Reinhard";break;case Bp:e="Cineon";break;case Hp:e="ACESFilmic";break;case Gp:e="AgX";break;case Wp:e="Neutral";break;case Vp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _a=new N;function Mv(){Ie.getLuminanceCoefficients(_a);const i=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Sv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function oo(i){return i!==""}function ou(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(wv,Tv)}const Ev=new Map;function Tv(i,t){let e=ge[t];if(e===void 0){const n=Ev.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kl(e)}const Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cu(i){return i.replace(Av,Rv)}function Rv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Cv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function Pv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ir:case Lr:t="ENVMAP_TYPE_CUBE";break;case Ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Iv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Lr:t="ENVMAP_MODE_REFRACTION";break}return t}function Lv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Va:t="ENVMAP_BLENDING_MULTIPLY";break;case zp:t="ENVMAP_BLENDING_MIX";break;case Fp:t="ENVMAP_BLENDING_ADD";break}return t}function Dv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Uv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Cv(e),l=Pv(e),h=Iv(e),u=Lv(e),d=Dv(e),f=yv(e),m=Sv(r),_=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(oo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(oo).join(`
`),p.length>0&&(p+=`
`)):(g=[lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),p=[lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?ge.tonemapping_pars_fragment:"",e.toneMapping!==fs?vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,xv("linearToOutputTexel",e.outputColorSpace),Mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),o=kl(o),o=ou(o,e),o=au(o,e),a=kl(a),a=ou(a,e),a=au(a,e),o=cu(o),a=cu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+g+o,x=M+p+a,T=iu(s,s.VERTEX_SHADER,y),v=iu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,v),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(D){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(T).trim(),k=s.getShaderInfoLog(v).trim();let G=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,v);else{const q=ru(s,T,"vertex"),X=ru(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+q+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||k==="")&&(V=!1);V&&(D.diagnostics={runnable:G,programLog:U,vertexShader:{log:z,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(T),s.deleteShader(v),L=new Aa(s,_),w=bv(s,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,pv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=v,this}let Nv=0;class zv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Fv(t),e.set(t,n)),n}}class Fv{constructor(t){this.id=Nv++,this.code=t,this.usedTimes=0}}function Ov(i,t,e,n,s,r,o){const a=new fh,c=new zv,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,b,D,U,z){const k=U.fog,G=z.geometry,V=w.isMeshStandardMaterial?U.environment:null,q=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),X=q&&q.mapping===Ga?q.image.height:null,rt=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,at=tt!==void 0?tt.length:0;let yt=0;G.morphAttributes.position!==void 0&&(yt=1),G.morphAttributes.normal!==void 0&&(yt=2),G.morphAttributes.color!==void 0&&(yt=3);let kt,Z,lt,Vt;if(rt){const xe=bi[rt];kt=xe.vertexShader,Z=xe.fragmentShader}else kt=w.vertexShader,Z=w.fragmentShader,c.update(w),lt=c.getVertexShaderID(w),Vt=c.getFragmentShaderID(w);const mt=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),_t=z.isInstancedMesh===!0,Ut=z.isBatchedMesh===!0,ue=!!w.map,ht=!!w.matcap,ut=!!q,I=!!w.aoMap,$t=!!w.lightMap,xt=!!w.bumpMap,bt=!!w.normalMap,st=!!w.displacementMap,K=!!w.emissiveMap,gt=!!w.metalnessMap,P=!!w.roughnessMap,E=w.anisotropy>0,W=w.clearcoat>0,Q=w.dispersion>0,ct=w.iridescence>0,nt=w.sheen>0,Gt=w.transmission>0,Nt=E&&!!w.anisotropyMap,Ot=W&&!!w.clearcoatMap,pe=W&&!!w.clearcoatNormalMap,dt=W&&!!w.clearcoatRoughnessMap,Rt=ct&&!!w.iridescenceMap,Jt=ct&&!!w.iridescenceThicknessMap,ae=nt&&!!w.sheenColorMap,It=nt&&!!w.sheenRoughnessMap,_e=!!w.specularMap,le=!!w.specularColorMap,Le=!!w.specularIntensityMap,O=Gt&&!!w.transmissionMap,Ct=Gt&&!!w.thicknessMap,j=!!w.gradientMap,et=!!w.alphaMap,Lt=w.alphaTest>0,Dt=!!w.alphaHash,de=!!w.extensions;let Oe=fs;w.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Oe=i.toneMapping);const Ae={shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:kt,fragmentShader:Z,defines:w.defines,customVertexShaderID:lt,customFragmentShaderID:Vt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ut,batchingColor:Ut&&z._colorsTexture!==null,instancing:_t,instancingColor:_t&&z.instanceColor!==null,instancingMorph:_t&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Nr,alphaToCoverage:!!w.alphaToCoverage,map:ue,matcap:ht,envMap:ut,envMapMode:ut&&q.mapping,envMapCubeUVHeight:X,aoMap:I,lightMap:$t,bumpMap:xt,normalMap:bt,displacementMap:d&&st,emissiveMap:K,normalMapObjectSpace:bt&&w.normalMapType===Yp,normalMapTangentSpace:bt&&w.normalMapType===ch,metalnessMap:gt,roughnessMap:P,anisotropy:E,anisotropyMap:Nt,clearcoat:W,clearcoatMap:Ot,clearcoatNormalMap:pe,clearcoatRoughnessMap:dt,dispersion:Q,iridescence:ct,iridescenceMap:Rt,iridescenceThicknessMap:Jt,sheen:nt,sheenColorMap:ae,sheenRoughnessMap:It,specularMap:_e,specularColorMap:le,specularIntensityMap:Le,transmission:Gt,transmissionMap:O,thicknessMap:Ct,gradientMap:j,opaque:w.transparent===!1&&w.blending===wr&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:Lt,alphaHash:Dt,combine:w.combine,mapUv:ue&&_(w.map.channel),aoMapUv:I&&_(w.aoMap.channel),lightMapUv:$t&&_(w.lightMap.channel),bumpMapUv:xt&&_(w.bumpMap.channel),normalMapUv:bt&&_(w.normalMap.channel),displacementMapUv:st&&_(w.displacementMap.channel),emissiveMapUv:K&&_(w.emissiveMap.channel),metalnessMapUv:gt&&_(w.metalnessMap.channel),roughnessMapUv:P&&_(w.roughnessMap.channel),anisotropyMapUv:Nt&&_(w.anisotropyMap.channel),clearcoatMapUv:Ot&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:pe&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(w.sheenRoughnessMap.channel),specularMapUv:_e&&_(w.specularMap.channel),specularColorMapUv:le&&_(w.specularColorMap.channel),specularIntensityMapUv:Le&&_(w.specularIntensityMap.channel),transmissionMapUv:O&&_(w.transmissionMap.channel),thicknessMapUv:Ct&&_(w.thicknessMap.channel),alphaMapUv:et&&_(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(bt||E),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(ue||et),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ht,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:yt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ue&&w.map.isVideoTexture===!0&&Ie.getTransfer(w.map.colorSpace)===Be,decodeVideoTextureEmissive:K&&w.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(w.emissiveMap.colorSpace)===Be,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===We,flipSided:w.side===kn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:de&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&w.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(M(b,w),y(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function M(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const b=m[w.type];let D;if(b){const U=bi[b];D=Em.clone(U.uniforms)}else D=w.uniforms;return D}function T(w,b){let D;for(let U=0,z=h.length;U<z;U++){const k=h[U];if(k.cacheKey===b){D=k,++D.usedTimes;break}}return D===void 0&&(D=new Uv(i,b,w,r),h.push(D)),D}function v(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function C(w){c.remove(w)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:v,releaseShaderCache:C,programs:h,dispose:L}}function kv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Bv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Bv),n.length>1&&n.sort(d||hu),s.length>1&&s.sort(d||hu)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Hv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new fu,i.set(n,[o])):s>=r.length?(o=new fu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ne};break;case"SpotLight":e={position:new N,direction:new N,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Gv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Wv=0;function Xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $v(i){const t=new Vv,e=Gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,r=new ye,o=new ye;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,M=0,y=0,x=0,T=0,v=0,C=0;l.sort(Xv);for(let w=0,b=l.length;w<b;w++){const D=l[w],U=D.color,z=D.intensity,k=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=U.r*z,u+=U.g*z,d+=U.b*z;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],z);C++}else if(D.isDirectionalLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,X=e.get(D);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=V,f++}else if(D.isSpotLight){const V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(U).multiplyScalar(z),V.distance=k,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[_]=V;const q=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,q.updateMatrices(D),D.castShadow&&v++),n.spotLightMatrix[_]=q.matrix,D.castShadow){const X=e.get(D);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=G,x++}_++}else if(D.isRectAreaLight){const V=t.get(D);V.color.copy(U).multiplyScalar(z),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=V,g++}else if(D.isPointLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const q=D.shadow,X=e.get(D);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=D.shadow.matrix,y++}n.point[m]=V,m++}else if(D.isHemisphereLight){const V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(z),V.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==M||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-v,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=C,L.directionalLength=f,L.pointLength=m,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=M,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=C,n.version=Wv++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const y=l[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function uu(i){const t=new $v(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function qv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new uu(i),t.set(s,[a])):r>=o.length?(a=new uu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jv=`uniform sampler2D shadow_pass;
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
}`;function Zv(i,t,e){let n=new dh;const s=new pt,r=new pt,o=new rn,a=new x0({depthPacking:qp}),c=new v0,l={},h=e.maxTextureSize,u={[ds]:kn,[kn]:ds,[We]:We},d=new ps({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Yv,fragmentShader:jv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new on;m.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new oe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zu;let p=this.type;this.render=function(v,C,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(hs),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=p!==Bi&&this.type===Bi,k=p===Bi&&this.type!==Bi;for(let G=0,V=v.length;G<V;G++){const q=v[G],X=q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const rt=X.getFrameExtents();if(s.multiply(rt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,X.mapSize.y=r.y)),X.map===null||z===!0||k===!0){const at=this.type!==Bi?{minFilter:Jn,magFilter:Jn}:{};X.map!==null&&X.map.dispose(),X.map=new Gs(s.x,s.y,at),X.map.texture.name=q.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const tt=X.getViewportCount();for(let at=0;at<tt;at++){const yt=X.getViewport(at);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),U.viewport(o),X.updateMatrices(q,at),n=X.getFrustum(),x(C,L,X.camera,q,this.type)}X.isPointLightShadow!==!0&&this.type===Bi&&M(X,L),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,b,D)};function M(v,C){const L=t.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Gs(s.x,s.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(C,null,L,d,_,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(C,null,L,f,_,null)}function y(v,C,L,w){let b=null;const D=L.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)b=D;else if(b=L.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const U=b.uuid,z=C.uuid;let k=l[U];k===void 0&&(k={},l[U]=k);let G=k[z];G===void 0&&(G=b.clone(),k[z]=G,C.addEventListener("dispose",T)),b=G}if(b.visible=C.visible,b.wireframe=C.wireframe,w===Bi?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=i.properties.get(b);U.light=L}return b}function x(v,C,L,w,b){if(v.visible===!1)return;if(v.layers.test(C.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===Bi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,v.matrixWorld);const z=t.update(v),k=v.material;if(Array.isArray(k)){const G=z.groups;for(let V=0,q=G.length;V<q;V++){const X=G[V],rt=k[X.materialIndex];if(rt&&rt.visible){const tt=y(v,rt,w,b);v.onBeforeShadow(i,v,C,L,z,tt,X),i.renderBufferDirect(L,null,z,tt,v,X),v.onAfterShadow(i,v,C,L,z,tt,X)}}}else if(k.visible){const G=y(v,k,w,b);v.onBeforeShadow(i,v,C,L,z,G,null),i.renderBufferDirect(L,null,z,G,v,null),v.onAfterShadow(i,v,C,L,z,G,null)}}const U=v.children;for(let z=0,k=U.length;z<k;z++)x(U[z],C,L,w,b)}function T(v){v.target.removeEventListener("dispose",T);for(const L in l){const w=l[L],b=v.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Kv={[Zc]:Kc,[Jc]:el,[Qc]:nl,[Pr]:tl,[Kc]:Zc,[el]:Jc,[nl]:Qc,[tl]:Pr};function Jv(i,t){function e(){let O=!1;const Ct=new rn;let j=null;const et=new rn(0,0,0,0);return{setMask:function(Lt){j!==Lt&&!O&&(i.colorMask(Lt,Lt,Lt,Lt),j=Lt)},setLocked:function(Lt){O=Lt},setClear:function(Lt,Dt,de,Oe,Ae){Ae===!0&&(Lt*=Oe,Dt*=Oe,de*=Oe),Ct.set(Lt,Dt,de,Oe),et.equals(Ct)===!1&&(i.clearColor(Lt,Dt,de,Oe),et.copy(Ct))},reset:function(){O=!1,j=null,et.set(-1,0,0,0)}}}function n(){let O=!1,Ct=!1,j=null,et=null,Lt=null;return{setReversed:function(Dt){if(Ct!==Dt){const de=t.get("EXT_clip_control");Ct?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT);const Oe=Lt;Lt=null,this.setClear(Oe)}Ct=Dt},getReversed:function(){return Ct},setTest:function(Dt){Dt?mt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(Dt){j!==Dt&&!O&&(i.depthMask(Dt),j=Dt)},setFunc:function(Dt){if(Ct&&(Dt=Kv[Dt]),et!==Dt){switch(Dt){case Zc:i.depthFunc(i.NEVER);break;case Kc:i.depthFunc(i.ALWAYS);break;case Jc:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case Qc:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=Dt}},setLocked:function(Dt){O=Dt},setClear:function(Dt){Lt!==Dt&&(Ct&&(Dt=1-Dt),i.clearDepth(Dt),Lt=Dt)},reset:function(){O=!1,j=null,et=null,Lt=null,Ct=!1}}}function s(){let O=!1,Ct=null,j=null,et=null,Lt=null,Dt=null,de=null,Oe=null,Ae=null;return{setTest:function(xe){O||(xe?mt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(xe){Ct!==xe&&!O&&(i.stencilMask(xe),Ct=xe)},setFunc:function(xe,an,cn){(j!==xe||et!==an||Lt!==cn)&&(i.stencilFunc(xe,an,cn),j=xe,et=an,Lt=cn)},setOp:function(xe,an,cn){(Dt!==xe||de!==an||Oe!==cn)&&(i.stencilOp(xe,an,cn),Dt=xe,de=an,Oe=cn)},setLocked:function(xe){O=xe},setClear:function(xe){Ae!==xe&&(i.clearStencil(xe),Ae=xe)},reset:function(){O=!1,Ct=null,j=null,et=null,Lt=null,Dt=null,de=null,Oe=null,Ae=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,y=null,x=null,T=null,v=null,C=new ne(0,0,0),L=0,w=!1,b=null,D=null,U=null,z=null,k=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,q=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=q>=2);let rt=null,tt={};const at=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),kt=new rn().fromArray(at),Z=new rn().fromArray(yt);function lt(O,Ct,j,et){const Lt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(O,Dt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let de=0;de<j;de++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(Ct+de,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Dt}const Vt={};Vt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(Pr),xt(!1),bt(Qh),mt(i.CULL_FACE),I(hs);function mt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Ht(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function _t(O,Ct){return u[O]!==Ct?(i.bindFramebuffer(O,Ct),u[O]=Ct,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ct),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Ut(O,Ct){let j=f,et=!1;if(O){j=d.get(Ct),j===void 0&&(j=[],d.set(Ct,j));const Lt=O.textures;if(j.length!==Lt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,de=Lt.length;Dt<de;Dt++)j[Dt]=i.COLOR_ATTACHMENT0+Dt;j.length=Lt.length,et=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,et=!0);et&&i.drawBuffers(j)}function ue(O){return m!==O?(i.useProgram(O),m=O,!0):!1}const ht={[Us]:i.FUNC_ADD,[vp]:i.FUNC_SUBTRACT,[Mp]:i.FUNC_REVERSE_SUBTRACT};ht[yp]=i.MIN,ht[Sp]=i.MAX;const ut={[bp]:i.ZERO,[wp]:i.ONE,[Ep]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[Ip]:i.SRC_ALPHA_SATURATE,[Cp]:i.DST_COLOR,[Ap]:i.DST_ALPHA,[Tp]:i.ONE_MINUS_SRC_COLOR,[jc]:i.ONE_MINUS_SRC_ALPHA,[Pp]:i.ONE_MINUS_DST_COLOR,[Rp]:i.ONE_MINUS_DST_ALPHA,[Lp]:i.CONSTANT_COLOR,[Dp]:i.ONE_MINUS_CONSTANT_COLOR,[Up]:i.CONSTANT_ALPHA,[Np]:i.ONE_MINUS_CONSTANT_ALPHA};function I(O,Ct,j,et,Lt,Dt,de,Oe,Ae,xe){if(O===hs){_===!0&&(Ht(i.BLEND),_=!1);return}if(_===!1&&(mt(i.BLEND),_=!0),O!==xp){if(O!==g||xe!==w){if((p!==Us||x!==Us)&&(i.blendEquation(i.FUNC_ADD),p=Us,x=Us),xe)switch(O){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFunc(i.ONE,i.ONE);break;case tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ef:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ef:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,y=null,T=null,v=null,C.set(0,0,0),L=0,g=O,w=xe}return}Lt=Lt||Ct,Dt=Dt||j,de=de||et,(Ct!==p||Lt!==x)&&(i.blendEquationSeparate(ht[Ct],ht[Lt]),p=Ct,x=Lt),(j!==M||et!==y||Dt!==T||de!==v)&&(i.blendFuncSeparate(ut[j],ut[et],ut[Dt],ut[de]),M=j,y=et,T=Dt,v=de),(Oe.equals(C)===!1||Ae!==L)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Ae),C.copy(Oe),L=Ae),g=O,w=!1}function $t(O,Ct){O.side===We?Ht(i.CULL_FACE):mt(i.CULL_FACE);let j=O.side===kn;Ct&&(j=!j),xt(j),O.blending===wr&&O.transparent===!1?I(hs):I(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const et=O.stencilWrite;a.setTest(et),et&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),K(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function bt(O){O!==gp?(mt(i.CULL_FACE),O!==D&&(O===Qh?i.cullFace(i.BACK):O===_p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),D=O}function st(O){O!==U&&(V&&i.lineWidth(O),U=O)}function K(O,Ct,j){O?(mt(i.POLYGON_OFFSET_FILL),(z!==Ct||k!==j)&&(i.polygonOffset(Ct,j),z=Ct,k=j)):Ht(i.POLYGON_OFFSET_FILL)}function gt(O){O?mt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+G-1),rt!==O&&(i.activeTexture(O),rt=O)}function E(O,Ct,j){j===void 0&&(rt===null?j=i.TEXTURE0+G-1:j=rt);let et=tt[j];et===void 0&&(et={type:void 0,texture:void 0},tt[j]=et),(et.type!==O||et.texture!==Ct)&&(rt!==j&&(i.activeTexture(j),rt=j),i.bindTexture(O,Ct||Vt[O]),et.type=O,et.texture=Ct)}function W(){const O=tt[rt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Jt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(O){kt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),kt.copy(O))}function It(O){Z.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Z.copy(O))}function _e(O,Ct){let j=l.get(Ct);j===void 0&&(j=new WeakMap,l.set(Ct,j));let et=j.get(O);et===void 0&&(et=i.getUniformBlockIndex(Ct,O.name),j.set(O,et))}function le(O,Ct){const et=l.get(Ct).get(O);c.get(Ct)!==et&&(i.uniformBlockBinding(Ct,et,O.__bindingPointIndex),c.set(Ct,et))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,tt={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,y=null,x=null,T=null,v=null,C=new ne(0,0,0),L=0,w=!1,b=null,D=null,U=null,z=null,k=null,kt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ht,bindFramebuffer:_t,drawBuffers:Ut,useProgram:ue,setBlending:I,setMaterial:$t,setFlipSided:xt,setCullFace:bt,setLineWidth:st,setPolygonOffset:K,setScissorTest:gt,activeTexture:P,bindTexture:E,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:ct,texImage2D:Rt,texImage3D:Jt,updateUBOMapping:_e,uniformBlockBinding:le,texStorage2D:pe,texStorage3D:dt,texSubImage2D:nt,texSubImage3D:Gt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Ot,scissor:ae,viewport:It,reset:Le}}function Qv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return f?new OffscreenCanvas(P,E):Na("canvas")}function _(P,E,W){let Q=1;const ct=gt(P);if((ct.width>W||ct.height>W)&&(Q=W/Math.max(ct.width,ct.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const nt=Math.floor(Q*ct.width),Gt=Math.floor(Q*ct.height);u===void 0&&(u=m(nt,Gt));const Nt=E?m(nt,Gt):u;return Nt.width=nt,Nt.height=Gt,Nt.getContext("2d").drawImage(P,0,0,nt,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+nt+"x"+Gt+")."),Nt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,E,W,Q,ct=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let nt=E;if(E===i.RED&&(W===i.FLOAT&&(nt=i.R32F),W===i.HALF_FLOAT&&(nt=i.R16F),W===i.UNSIGNED_BYTE&&(nt=i.R8)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.R8UI),W===i.UNSIGNED_SHORT&&(nt=i.R16UI),W===i.UNSIGNED_INT&&(nt=i.R32UI),W===i.BYTE&&(nt=i.R8I),W===i.SHORT&&(nt=i.R16I),W===i.INT&&(nt=i.R32I)),E===i.RG&&(W===i.FLOAT&&(nt=i.RG32F),W===i.HALF_FLOAT&&(nt=i.RG16F),W===i.UNSIGNED_BYTE&&(nt=i.RG8)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RG8UI),W===i.UNSIGNED_SHORT&&(nt=i.RG16UI),W===i.UNSIGNED_INT&&(nt=i.RG32UI),W===i.BYTE&&(nt=i.RG8I),W===i.SHORT&&(nt=i.RG16I),W===i.INT&&(nt=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),W===i.UNSIGNED_INT&&(nt=i.RGB32UI),W===i.BYTE&&(nt=i.RGB8I),W===i.SHORT&&(nt=i.RGB16I),W===i.INT&&(nt=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),W===i.UNSIGNED_INT&&(nt=i.RGBA32UI),W===i.BYTE&&(nt=i.RGBA8I),W===i.SHORT&&(nt=i.RGBA16I),W===i.INT&&(nt=i.RGBA32I)),E===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),E===i.RGBA){const Gt=ct?Da:Ie.getTransfer(Q);W===i.FLOAT&&(nt=i.RGBA32F),W===i.HALF_FLOAT&&(nt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(nt=Gt===Be?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(P,E){let W;return P?E===null||E===Vs||E===Dr?W=i.DEPTH24_STENCIL8:E===Ri?W=i.DEPTH32F_STENCIL8:E===xo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vs||E===Dr?W=i.DEPTH_COMPONENT24:E===Ri?W=i.DEPTH_COMPONENT32F:E===xo&&(W=i.DEPTH_COMPONENT16),W}function T(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jn&&P.minFilter!==Ai?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function v(P){const E=P.target;E.removeEventListener("dispose",v),L(E),E.isVideoTexture&&h.delete(E)}function C(P){const E=P.target;E.removeEventListener("dispose",C),b(E)}function L(P){const E=n.get(P);if(E.__webglInit===void 0)return;const W=P.source,Q=d.get(W);if(Q){const ct=Q[E.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&w(P),Object.keys(Q).length===0&&d.delete(W)}n.remove(P)}function w(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const W=P.source,Q=d.get(W);delete Q[E.__cacheKey],o.memory.textures--}function b(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let ct=0;ct<E.__webglFramebuffer[Q].length;ct++)i.deleteFramebuffer(E.__webglFramebuffer[Q][ct]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=P.textures;for(let Q=0,ct=W.length;Q<ct;Q++){const nt=n.get(W[Q]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(W[Q])}n.remove(P)}let D=0;function U(){D=0}function z(){const P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function k(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function G(P,E){const W=n.get(P);if(P.isVideoTexture&&st(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,P,E);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function V(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){Z(W,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function q(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){Z(W,P,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function X(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){lt(W,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}const rt={[_o]:i.REPEAT,[Fs]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},tt={[Jn]:i.NEAREST,[Xp]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[Ai]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[Os]:i.LINEAR_MIPMAP_LINEAR},at={[jp]:i.NEVER,[em]:i.ALWAYS,[Zp]:i.LESS,[Yu]:i.LEQUAL,[Kp]:i.EQUAL,[tm]:i.GEQUAL,[Jp]:i.GREATER,[Qp]:i.NOTEQUAL};function yt(P,E){if(E.type===Ri&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ai||E.magFilter===sc||E.magFilter===Vo||E.magFilter===Os||E.minFilter===Ai||E.minFilter===sc||E.minFilter===Vo||E.minFilter===Os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,rt[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,rt[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,rt[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,tt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,tt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,at[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Jn||E.minFilter!==Vo&&E.minFilter!==Os||E.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function kt(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",v));const Q=E.source;let ct=d.get(Q);ct===void 0&&(ct={},d.set(Q,ct));const nt=k(E);if(nt!==P.__cacheKey){ct[nt]===void 0&&(ct[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ct[nt].usedTimes++;const Gt=ct[P.__cacheKey];Gt!==void 0&&(ct[P.__cacheKey].usedTimes--,Gt.usedTimes===0&&w(E)),P.__cacheKey=nt,P.__webglTexture=ct[nt].texture}return W}function Z(P,E,W){let Q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=i.TEXTURE_3D);const ct=kt(P,E),nt=E.source;e.bindTexture(Q,P.__webglTexture,i.TEXTURE0+W);const Gt=n.get(nt);if(nt.version!==Gt.__version||ct===!0){e.activeTexture(i.TEXTURE0+W);const Nt=Ie.getPrimaries(Ie.workingColorSpace),Ot=E.colorSpace===as?null:Ie.getPrimaries(E.colorSpace),pe=E.colorSpace===as||Nt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let dt=_(E.image,!1,s.maxTextureSize);dt=K(E,dt);const Rt=r.convert(E.format,E.colorSpace),Jt=r.convert(E.type);let ae=y(E.internalFormat,Rt,Jt,E.colorSpace,E.isVideoTexture);yt(Q,E);let It;const _e=E.mipmaps,le=E.isVideoTexture!==!0,Le=Gt.__version===void 0||ct===!0,O=nt.dataReady,Ct=T(E,dt);if(E.isDepthTexture)ae=x(E.format===Ur,E.type),Le&&(le?e.texStorage2D(i.TEXTURE_2D,1,ae,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,ae,dt.width,dt.height,0,Rt,Jt,null));else if(E.isDataTexture)if(_e.length>0){le&&Le&&e.texStorage2D(i.TEXTURE_2D,Ct,ae,_e[0].width,_e[0].height);for(let j=0,et=_e.length;j<et;j++)It=_e[j],le?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,It.width,It.height,Rt,Jt,It.data):e.texImage2D(i.TEXTURE_2D,j,ae,It.width,It.height,0,Rt,Jt,It.data);E.generateMipmaps=!1}else le?(Le&&e.texStorage2D(i.TEXTURE_2D,Ct,ae,dt.width,dt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Rt,Jt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,ae,dt.width,dt.height,0,Rt,Jt,dt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&Le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,ae,_e[0].width,_e[0].height,dt.depth);for(let j=0,et=_e.length;j<et;j++)if(It=_e[j],E.format!==_i)if(Rt!==null)if(le){if(O)if(E.layerUpdates.size>0){const Lt=Vf(It.width,It.height,E.format,E.type);for(const Dt of E.layerUpdates){const de=It.data.subarray(Dt*Lt/It.data.BYTES_PER_ELEMENT,(Dt+1)*Lt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Dt,It.width,It.height,1,Rt,de)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,It.width,It.height,dt.depth,Rt,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,ae,It.width,It.height,dt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,It.width,It.height,dt.depth,Rt,Jt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,ae,It.width,It.height,dt.depth,0,Rt,Jt,It.data)}else{le&&Le&&e.texStorage2D(i.TEXTURE_2D,Ct,ae,_e[0].width,_e[0].height);for(let j=0,et=_e.length;j<et;j++)It=_e[j],E.format!==_i?Rt!==null?le?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,It.width,It.height,Rt,It.data):e.compressedTexImage2D(i.TEXTURE_2D,j,ae,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,It.width,It.height,Rt,Jt,It.data):e.texImage2D(i.TEXTURE_2D,j,ae,It.width,It.height,0,Rt,Jt,It.data)}else if(E.isDataArrayTexture)if(le){if(Le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,ae,dt.width,dt.height,dt.depth),O)if(E.layerUpdates.size>0){const j=Vf(dt.width,dt.height,E.format,E.type);for(const et of E.layerUpdates){const Lt=dt.data.subarray(et*j/dt.data.BYTES_PER_ELEMENT,(et+1)*j/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,dt.width,dt.height,1,Rt,Jt,Lt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Rt,Jt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,dt.width,dt.height,dt.depth,0,Rt,Jt,dt.data);else if(E.isData3DTexture)le?(Le&&e.texStorage3D(i.TEXTURE_3D,Ct,ae,dt.width,dt.height,dt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Rt,Jt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,ae,dt.width,dt.height,dt.depth,0,Rt,Jt,dt.data);else if(E.isFramebufferTexture){if(Le)if(le)e.texStorage2D(i.TEXTURE_2D,Ct,ae,dt.width,dt.height);else{let j=dt.width,et=dt.height;for(let Lt=0;Lt<Ct;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,ae,j,et,0,Rt,Jt,null),j>>=1,et>>=1}}else if(_e.length>0){if(le&&Le){const j=gt(_e[0]);e.texStorage2D(i.TEXTURE_2D,Ct,ae,j.width,j.height)}for(let j=0,et=_e.length;j<et;j++)It=_e[j],le?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Rt,Jt,It):e.texImage2D(i.TEXTURE_2D,j,ae,Rt,Jt,It);E.generateMipmaps=!1}else if(le){if(Le){const j=gt(dt);e.texStorage2D(i.TEXTURE_2D,Ct,ae,j.width,j.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Jt,dt)}else e.texImage2D(i.TEXTURE_2D,0,ae,Rt,Jt,dt);g(E)&&p(Q),Gt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function lt(P,E,W){if(E.image.length!==6)return;const Q=kt(P,E),ct=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);const nt=n.get(ct);if(ct.version!==nt.__version||Q===!0){e.activeTexture(i.TEXTURE0+W);const Gt=Ie.getPrimaries(Ie.workingColorSpace),Nt=E.colorSpace===as?null:Ie.getPrimaries(E.colorSpace),Ot=E.colorSpace===as||Gt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const pe=E.isCompressedTexture||E.image[0].isCompressedTexture,dt=E.image[0]&&E.image[0].isDataTexture,Rt=[];for(let et=0;et<6;et++)!pe&&!dt?Rt[et]=_(E.image[et],!0,s.maxCubemapSize):Rt[et]=dt?E.image[et].image:E.image[et],Rt[et]=K(E,Rt[et]);const Jt=Rt[0],ae=r.convert(E.format,E.colorSpace),It=r.convert(E.type),_e=y(E.internalFormat,ae,It,E.colorSpace),le=E.isVideoTexture!==!0,Le=nt.__version===void 0||Q===!0,O=ct.dataReady;let Ct=T(E,Jt);yt(i.TEXTURE_CUBE_MAP,E);let j;if(pe){le&&Le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,_e,Jt.width,Jt.height);for(let et=0;et<6;et++){j=Rt[et].mipmaps;for(let Lt=0;Lt<j.length;Lt++){const Dt=j[Lt];E.format!==_i?ae!==null?le?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,0,0,Dt.width,Dt.height,ae,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,_e,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,0,0,Dt.width,Dt.height,ae,It,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,_e,Dt.width,Dt.height,0,ae,It,Dt.data)}}}else{if(j=E.mipmaps,le&&Le){j.length>0&&Ct++;const et=gt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,_e,et.width,et.height)}for(let et=0;et<6;et++)if(dt){le?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Rt[et].width,Rt[et].height,ae,It,Rt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,_e,Rt[et].width,Rt[et].height,0,ae,It,Rt[et].data);for(let Lt=0;Lt<j.length;Lt++){const de=j[Lt].image[et].image;le?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,0,0,de.width,de.height,ae,It,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,_e,de.width,de.height,0,ae,It,de.data)}}else{le?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ae,It,Rt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,_e,ae,It,Rt[et]);for(let Lt=0;Lt<j.length;Lt++){const Dt=j[Lt];le?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,0,0,ae,It,Dt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,_e,ae,It,Dt.image[et])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),nt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Vt(P,E,W,Q,ct,nt){const Gt=r.convert(W.format,W.colorSpace),Nt=r.convert(W.type),Ot=y(W.internalFormat,Gt,Nt,W.colorSpace),pe=n.get(E),dt=n.get(W);if(dt.__renderTarget=E,!pe.__hasExternalTextures){const Rt=Math.max(1,E.width>>nt),Jt=Math.max(1,E.height>>nt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,nt,Ot,Rt,Jt,E.depth,0,Gt,Nt,null):e.texImage2D(ct,nt,Ot,Rt,Jt,0,Gt,Nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),bt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ct,dt.__webglTexture,0,xt(E)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ct,dt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(P,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const Q=E.depthTexture,ct=Q&&Q.isDepthTexture?Q.type:null,nt=x(E.stencilBuffer,ct),Gt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=xt(E);bt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,nt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,nt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,nt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,P)}else{const Q=E.textures;for(let ct=0;ct<Q.length;ct++){const nt=Q[ct],Gt=r.convert(nt.format,nt.colorSpace),Nt=r.convert(nt.type),Ot=y(nt.internalFormat,Gt,Nt,nt.colorSpace),pe=xt(E);W&&bt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Ot,E.width,E.height):bt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Ot,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);const ct=Q.__webglTexture,nt=xt(E);if(E.depthTexture.format===Er)bt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(E.depthTexture.format===Ur)bt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function _t(P){const E=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){const ct=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",ct)};Q.addEventListener("dispose",ct),E.__depthDisposeCallback=ct}E.__boundDepthTexture=Q}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ht(E.__webglFramebuffer,P)}else if(W){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=i.createRenderbuffer(),mt(E.__webglDepthbuffer[Q],P,!1);else{const ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),mt(E.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(P,E,W){const Q=n.get(P);E!==void 0&&Vt(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&_t(P)}function ue(P){const E=P.texture,W=n.get(P),Q=n.get(E);P.addEventListener("dispose",C);const ct=P.textures,nt=P.isWebGLCubeRenderTarget===!0,Gt=ct.length>1;if(Gt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=E.version,o.memory.textures++),nt){W.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[Nt]=[];for(let Ot=0;Ot<E.mipmaps.length;Ot++)W.__webglFramebuffer[Nt][Ot]=i.createFramebuffer()}else W.__webglFramebuffer[Nt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)W.__webglFramebuffer[Nt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let Nt=0,Ot=ct.length;Nt<Ot;Nt++){const pe=n.get(ct[Nt]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&bt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Nt=0;Nt<ct.length;Nt++){const Ot=ct[Nt];W.__webglColorRenderbuffer[Nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Nt]);const pe=r.convert(Ot.format,Ot.colorSpace),dt=r.convert(Ot.type),Rt=y(Ot.internalFormat,pe,dt,Ot.colorSpace,P.isXRRenderTarget===!0),Jt=xt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Rt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,W.__webglColorRenderbuffer[Nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),yt(i.TEXTURE_CUBE_MAP,E);for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ot=0;Ot<E.mipmaps.length;Ot++)Vt(W.__webglFramebuffer[Nt][Ot],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ot);else Vt(W.__webglFramebuffer[Nt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);g(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let Nt=0,Ot=ct.length;Nt<Ot;Nt++){const pe=ct[Nt],dt=n.get(pe);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),yt(i.TEXTURE_2D,pe),Vt(W.__webglFramebuffer,P,pe,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,0),g(pe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Nt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Nt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Nt,Q.__webglTexture),yt(Nt,E),E.mipmaps&&E.mipmaps.length>0)for(let Ot=0;Ot<E.mipmaps.length;Ot++)Vt(W.__webglFramebuffer[Ot],P,E,i.COLOR_ATTACHMENT0,Nt,Ot);else Vt(W.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Nt,0);g(E)&&p(Nt),e.unbindTexture()}P.depthBuffer&&_t(P)}function ht(P){const E=P.textures;for(let W=0,Q=E.length;W<Q;W++){const ct=E[W];if(g(ct)){const nt=M(P),Gt=n.get(ct).__webglTexture;e.bindTexture(nt,Gt),p(nt),e.unbindTexture()}}}const ut=[],I=[];function $t(P){if(P.samples>0){if(bt(P)===!1){const E=P.textures,W=P.width,Q=P.height;let ct=i.COLOR_BUFFER_BIT;const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(P),Nt=E.length>1;if(Nt)for(let Ot=0;Ot<E.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Ot=0;Ot<E.length;Ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),Nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Ot]);const pe=n.get(E[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,W,Q,0,0,W,Q,ct,i.NEAREST),c===!0&&(ut.length=0,I.length=0,ut.push(i.COLOR_ATTACHMENT0+Ot),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ut.push(nt),I.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Nt)for(let Ot=0;Ot<E.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Ot]);const pe=n.get(E[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,pe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function xt(P){return Math.min(s.maxSamples,P.samples)}function bt(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function st(P){const E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function K(P,E){const W=P.colorSpace,Q=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Nr&&W!==as&&(Ie.getTransfer(W)===Be?(Q!==_i||ct!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=X,this.rebindTextures=Ut,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=bt}function tM(i,t){function e(n,s=as){let r;const o=Ie.getTransfer(s);if(n===$i)return i.UNSIGNED_BYTE;if(n===nh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ih)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.BYTE;if(n===Bu)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===eh)return i.INT;if(n===Vs)return i.UNSIGNED_INT;if(n===Ri)return i.FLOAT;if(n===Co)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Gu)return i.RGB;if(n===_i)return i.RGBA;if(n===Wu)return i.LUMINANCE;if(n===Xu)return i.LUMINANCE_ALPHA;if(n===Er)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===sh)return i.RED;if(n===rh)return i.RED_INTEGER;if(n===$u)return i.RG;if(n===oh)return i.RG_INTEGER;if(n===ah)return i.RGBA_INTEGER;if(n===Sa||n===ba||n===wa||n===Ea)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===cl||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===fl||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===fl)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===Ml||n===yl||n===Sl||n===bl||n===wl||n===El||n===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ta||n===Al||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ta)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qu||n===Cl||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const eM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nM=`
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

}`;class iM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ps({vertexShader:eM,fragmentShader:nM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sM extends kr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const _=new iM,g=e.getContextAttributes();let p=null,M=null;const y=[],x=[],T=new pt;let v=null;const C=new si;C.viewport=new rn;const L=new si;L.viewport=new rn;const w=[C,L],b=new w0;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=y[Z];return lt===void 0&&(lt=new Tc,y[Z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=y[Z];return lt===void 0&&(lt=new Tc,y[Z]=lt),lt.getGripSpace()},this.getHand=function(Z){let lt=y[Z];return lt===void 0&&(lt=new Tc,y[Z]=lt),lt.getHandSpace()};function z(Z){const lt=x.indexOf(Z.inputSource);if(lt===-1)return;const Vt=y[lt];Vt!==void 0&&(Vt.update(Z.inputSource,Z.frame,l||o),Vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",G);for(let Z=0;Z<y.length;Z++){const lt=x[Z];lt!==null&&(x[Z]=null,y[Z].disconnect(lt))}D=null,U=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,mt=null,Ht=null;g.depth&&(Ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=g.stencil?Ur:Er,mt=g.stencil?Dr:Vs);const _t={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Gs(d.textureWidth,d.textureHeight,{format:_i,type:$i,depthTexture:new rd(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Vt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Gs(f.framebufferWidth,f.framebufferHeight,{format:_i,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(Z){for(let lt=0;lt<Z.removed.length;lt++){const Vt=Z.removed[lt],mt=x.indexOf(Vt);mt>=0&&(x[mt]=null,y[mt].disconnect(Vt))}for(let lt=0;lt<Z.added.length;lt++){const Vt=Z.added[lt];let mt=x.indexOf(Vt);if(mt===-1){for(let _t=0;_t<y.length;_t++)if(_t>=x.length){x.push(Vt),mt=_t;break}else if(x[_t]===null){x[_t]=Vt,mt=_t;break}if(mt===-1)break}const Ht=y[mt];Ht&&Ht.connect(Vt)}}const V=new N,q=new N;function X(Z,lt,Vt){V.setFromMatrixPosition(lt.matrixWorld),q.setFromMatrixPosition(Vt.matrixWorld);const mt=V.distanceTo(q),Ht=lt.projectionMatrix.elements,_t=Vt.projectionMatrix.elements,Ut=Ht[14]/(Ht[10]-1),ue=Ht[14]/(Ht[10]+1),ht=(Ht[9]+1)/Ht[5],ut=(Ht[9]-1)/Ht[5],I=(Ht[8]-1)/Ht[0],$t=(_t[8]+1)/_t[0],xt=Ut*I,bt=Ut*$t,st=mt/(-I+$t),K=st*-I;if(lt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(K),Z.translateZ(st),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ht[10]===-1)Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const gt=Ut+st,P=ue+st,E=xt-K,W=bt+(mt-K),Q=ht*ue/P*gt,ct=ut*ue/P*gt;Z.projectionMatrix.makePerspective(E,W,Q,ct,gt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,lt){lt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let lt=Z.near,Vt=Z.far;_.texture!==null&&(_.depthNear>0&&(lt=_.depthNear),_.depthFar>0&&(Vt=_.depthFar)),b.near=L.near=C.near=lt,b.far=L.far=C.far=Vt,(D!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,U=b.far),C.layers.mask=Z.layers.mask|2,L.layers.mask=Z.layers.mask|4,b.layers.mask=C.layers.mask|L.layers.mask;const mt=Z.parent,Ht=b.cameras;rt(b,mt);for(let _t=0;_t<Ht.length;_t++)rt(Ht[_t],mt);Ht.length===2?X(b,C,L):b.projectionMatrix.copy(C.projectionMatrix),tt(Z,b,mt)};function tt(Z,lt,Vt){Vt===null?Z.matrix.copy(lt.matrixWorld):(Z.matrix.copy(Vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Dl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let at=null;function yt(Z,lt){if(h=lt.getViewerPose(l||o),m=lt,h!==null){const Vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let mt=!1;Vt.length!==b.cameras.length&&(b.cameras.length=0,mt=!0);for(let Ut=0;Ut<Vt.length;Ut++){const ue=Vt[Ut];let ht=null;if(f!==null)ht=f.getViewport(ue);else{const I=u.getViewSubImage(d,ue);ht=I.viewport,Ut===0&&(t.setRenderTargetTextures(M,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(M))}let ut=w[Ut];ut===void 0&&(ut=new si,ut.layers.enable(Ut),ut.viewport=new rn,w[Ut]=ut),ut.matrix.fromArray(ue.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(ue.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ht.x,ht.y,ht.width,ht.height),Ut===0&&(b.matrix.copy(ut.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),mt===!0&&b.cameras.push(ut)}const Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Ut=u.getDepthInformation(Vt[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,s.renderState)}}for(let Vt=0;Vt<y.length;Vt++){const mt=x[Vt],Ht=y[Vt];mt!==null&&Ht!==void 0&&Ht.update(mt,lt,l||o)}at&&at(Z,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}const kt=new md;kt.setAnimationLoop(yt),this.setAnimationLoop=function(Z){at=Z},this.dispose=function(){}}}const As=new xi,rM=new ye;function oM(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,td(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===kn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===kn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,x=M.envMapRotation;y&&(g.envMap.value=y,As.copy(x),As.x*=-1,As.y*=-1,As.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),g.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(As)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function aM(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function l(M,y){let x=s[M.id];x===void 0&&(m(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",g));const T=y.program;n.updateUBOMapping(M,T);const v=t.render.frame;r[M.id]!==v&&(d(M),r[M.id]=v)}function h(M){const y=u();M.__bindingPointIndex=y;const x=i.createBuffer(),T=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=s[M.id],x=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,C=x.length;v<C;v++){const L=Array.isArray(x[v])?x[v]:[x[v]];for(let w=0,b=L.length;w<b;w++){const D=L[w];if(f(D,v,w,T)===!0){const U=D.__offset,z=Array.isArray(D.value)?D.value:[D.value];let k=0;for(let G=0;G<z.length;G++){const V=z[G],q=_(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,U+k,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,k),k+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,y,x,T){const v=M.value,C=y+"_"+x;if(T[C]===void 0)return typeof v=="number"||typeof v=="boolean"?T[C]=v:T[C]=v.clone(),!0;{const L=T[C];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return T[C]=v,!0}else if(L.equals(v)===!1)return L.copy(v),!0}return!1}function m(M){const y=M.uniforms;let x=0;const T=16;for(let C=0,L=y.length;C<L;C++){const w=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,D=w.length;b<D;b++){const U=w[b],z=Array.isArray(U.value)?U.value:[U.value];for(let k=0,G=z.length;k<G;k++){const V=z[k],q=_(V),X=x%T,rt=X%q.boundary,tt=X+rt;x+=rt,tt!==0&&T-tt<q.storage&&(x+=T-tt),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=q.storage}}}const v=x%T;return v>0&&(x+=T-v),M.__size=x,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class cM{constructor(t={}){const{canvas:e=im(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=fs,this.toneMappingExposure=1;const x=this;let T=!1,v=0,C=0,L=null,w=-1,b=null;const D=new rn,U=new rn;let z=null;const k=new ne(0);let G=0,V=e.width,q=e.height,X=1,rt=null,tt=null;const at=new rn(0,0,V,q),yt=new rn(0,0,V,q);let kt=!1;const Z=new dh;let lt=!1,Vt=!1;this.transmissionResolutionScale=1;const mt=new ye,Ht=new ye,_t=new N,Ut=new rn,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function ut(){return L===null?X:1}let I=n;function $t(R,H){return e.getContext(R,H)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${th}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),I===null){const H="webgl2";if(I=$t(H,R),I===null)throw $t(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let xt,bt,st,K,gt,P,E,W,Q,ct,nt,Gt,Nt,Ot,pe,dt,Rt,Jt,ae,It,_e,le,Le,O;function Ct(){xt=new xx(I),xt.init(),le=new tM(I,xt),bt=new fx(I,xt,t,le),st=new Jv(I,xt),bt.reverseDepthBuffer&&d&&st.buffers.depth.setReversed(!0),K=new yx(I),gt=new kv,P=new Qv(I,xt,st,gt,bt,le,K),E=new dx(x),W=new _x(x),Q=new A0(I),Le=new lx(I,Q),ct=new vx(I,Q,K,Le),nt=new bx(I,ct,Q,K),ae=new Sx(I,bt,P),dt=new ux(gt),Gt=new Ov(x,E,W,xt,bt,Le,dt),Nt=new oM(x,gt),Ot=new Hv,pe=new qv(xt),Jt=new cx(x,E,W,st,nt,f,c),Rt=new Zv(x,nt,bt),O=new aM(I,K,bt,st),It=new hx(I,xt,K),_e=new Mx(I,xt,K),K.programs=Gt.programs,x.capabilities=bt,x.extensions=xt,x.properties=gt,x.renderLists=Ot,x.shadowMap=Rt,x.state=st,x.info=K}Ct();const j=new sM(x,I);this.xr=j,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(V,q,!1))},this.getSize=function(R){return R.set(V,q)},this.setSize=function(R,H,$=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,q=H,e.width=Math.floor(R*X),e.height=Math.floor(H*X),$===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(V*X,q*X).floor()},this.setDrawingBufferSize=function(R,H,$){V=R,q=H,X=$,e.width=Math.floor(R*$),e.height=Math.floor(H*$),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(at)},this.setViewport=function(R,H,$,Y){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,H,$,Y),st.viewport(D.copy(at).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(yt)},this.setScissor=function(R,H,$,Y){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,H,$,Y),st.scissor(U.copy(yt).multiplyScalar(X).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(R){st.setScissorTest(kt=R)},this.setOpaqueSort=function(R){rt=R},this.setTransparentSort=function(R){tt=R},this.getClearColor=function(R){return R.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,$=!0){let Y=0;if(R){let B=!1;if(L!==null){const vt=L.texture.format;B=vt===ah||vt===oh||vt===rh}if(B){const vt=L.texture.type,zt=vt===$i||vt===Vs||vt===xo||vt===Dr||vt===nh||vt===ih,Bt=Jt.getClearColor(),Wt=Jt.getClearAlpha(),re=Bt.r,se=Bt.g,Et=Bt.b;zt?(m[0]=re,m[1]=se,m[2]=Et,m[3]=Wt,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=re,_[1]=se,_[2]=Et,_[3]=Wt,I.clearBufferiv(I.COLOR,0,_))}else Y|=I.COLOR_BUFFER_BIT}H&&(Y|=I.DEPTH_BUFFER_BIT),$&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Jt.dispose(),Ot.dispose(),pe.dispose(),gt.dispose(),E.dispose(),W.dispose(),nt.dispose(),Le.dispose(),O.dispose(),Gt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Li),j.removeEventListener("sessionend",Bn),hi.stop()};function et(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=K.autoReset,H=Rt.enabled,$=Rt.autoUpdate,Y=Rt.needsUpdate,B=Rt.type;Ct(),K.autoReset=R,Rt.enabled=H,Rt.autoUpdate=$,Rt.needsUpdate=Y,Rt.type=B}function Dt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function de(R){const H=R.target;H.removeEventListener("dispose",de),Oe(H)}function Oe(R){Ae(R),gt.remove(R)}function Ae(R){const H=gt.get(R).programs;H!==void 0&&(H.forEach(function($){Gt.releaseProgram($)}),R.isShaderMaterial&&Gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,$,Y,B,vt){H===null&&(H=ue);const zt=B.isMesh&&B.matrixWorld.determinant()<0,Bt=ti(R,H,$,Y,B);st.setMaterial(Y,zt);let Wt=$.index,re=1;if(Y.wireframe===!0){if(Wt=ct.getWireframeAttribute($),Wt===void 0)return;re=2}const se=$.drawRange,Et=$.attributes.position;let Se=se.start*re,Kt=(se.start+se.count)*re;vt!==null&&(Se=Math.max(Se,vt.start*re),Kt=Math.min(Kt,(vt.start+vt.count)*re)),Wt!==null?(Se=Math.max(Se,0),Kt=Math.min(Kt,Wt.count)):Et!=null&&(Se=Math.max(Se,0),Kt=Math.min(Kt,Et.count));const en=Kt-Se;if(en<0||en===1/0)return;Le.setup(B,Y,Bt,$,Wt);let $e,Re=It;if(Wt!==null&&($e=Q.get(Wt),Re=_e,Re.setIndex($e)),B.isMesh)Y.wireframe===!0?(st.setLineWidth(Y.wireframeLinewidth*ut()),Re.setMode(I.LINES)):Re.setMode(I.TRIANGLES);else if(B.isLine){let Qt=Y.linewidth;Qt===void 0&&(Qt=1),st.setLineWidth(Qt*ut()),B.isLineSegments?Re.setMode(I.LINES):B.isLineLoop?Re.setMode(I.LINE_LOOP):Re.setMode(I.LINE_STRIP)}else B.isPoints?Re.setMode(I.POINTS):B.isSprite&&Re.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))Re.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Qt=B._multiDrawStarts,xn=B._multiDrawCounts,Pe=B._multiDrawCount,Nn=Wt?Q.get(Wt).bytesPerElement:1,ji=gt.get(Y).currentProgram.getUniforms();for(let dn=0;dn<Pe;dn++)ji.setValue(I,"_gl_DrawID",dn),Re.render(Qt[dn]/Nn,xn[dn])}else if(B.isInstancedMesh)Re.renderInstances(Se,en,B.count);else if($.isInstancedBufferGeometry){const Qt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,xn=Math.min($.instanceCount,Qt);Re.renderInstances(Se,en,xn)}else Re.render(Se,en)};function xe(R,H,$){R.transparent===!0&&R.side===We&&R.forceSinglePass===!1?(R.side=kn,R.needsUpdate=!0,js(R,H,$),R.side=ds,R.needsUpdate=!0,js(R,H,$),R.side=We):js(R,H,$)}this.compile=function(R,H,$=null){$===null&&($=R),p=pe.get($),p.init(H),y.push(p),$.traverseVisible(function(B){B.isLight&&B.layers.test(H.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),R!==$&&R.traverseVisible(function(B){B.isLight&&B.layers.test(H.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const Y=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const vt=B.material;if(vt)if(Array.isArray(vt))for(let zt=0;zt<vt.length;zt++){const Bt=vt[zt];xe(Bt,$,B),Y.add(Bt)}else xe(vt,$,B),Y.add(vt)}),p=y.pop(),Y},this.compileAsync=function(R,H,$=null){const Y=this.compile(R,H,$);return new Promise(B=>{function vt(){if(Y.forEach(function(zt){gt.get(zt).currentProgram.isReady()&&Y.delete(zt)}),Y.size===0){B(R);return}setTimeout(vt,10)}xt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let an=null;function cn(R){an&&an(R)}function Li(){hi.stop()}function Bn(){hi.start()}const hi=new md;hi.setAnimationLoop(cn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(R){an=R,j.setAnimationLoop(R),R===null?hi.stop():hi.start()},j.addEventListener("sessionstart",Li),j.addEventListener("sessionend",Bn),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(H),H=j.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,H,L),p=pe.get(R,y.length),p.init(H),y.push(p),Ht.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Z.setFromProjectionMatrix(Ht),Vt=this.localClippingEnabled,lt=dt.init(this.clippingPlanes,Vt),g=Ot.get(R,M.length),g.init(),M.push(g),j.enabled===!0&&j.isPresenting===!0){const vt=x.xr.getDepthSensingMesh();vt!==null&&Hn(vt,H,-1/0,x.sortObjects)}Hn(R,H,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(rt,tt),ht=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ht&&Jt.addToRenderList(g,R),this.info.render.frame++,lt===!0&&dt.beginShadows();const $=p.state.shadowsArray;Rt.render($,R,H),lt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,B=g.transmissive;if(p.setupLights(),H.isArrayCamera){const vt=H.cameras;if(B.length>0)for(let zt=0,Bt=vt.length;zt<Bt;zt++){const Wt=vt[zt];Un(Y,B,R,Wt)}ht&&Jt.render(R);for(let zt=0,Bt=vt.length;zt<Bt;zt++){const Wt=vt[zt];Di(g,R,Wt,Wt.viewport)}}else B.length>0&&Un(Y,B,R,H),ht&&Jt.render(R),Di(g,R,H);L!==null&&C===0&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(x,R,H),Le.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],lt===!0&&dt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Hn(R,H,$,Y){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){Y&&Ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ht);const zt=nt.update(R),Bt=R.material;Bt.visible&&g.push(R,zt,Bt,$,Ut.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){const zt=nt.update(R),Bt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ut.copy(R.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Ut.copy(zt.boundingSphere.center)),Ut.applyMatrix4(R.matrixWorld).applyMatrix4(Ht)),Array.isArray(Bt)){const Wt=zt.groups;for(let re=0,se=Wt.length;re<se;re++){const Et=Wt[re],Se=Bt[Et.materialIndex];Se&&Se.visible&&g.push(R,zt,Se,$,Ut.z,Et)}}else Bt.visible&&g.push(R,zt,Bt,$,Ut.z,null)}}const vt=R.children;for(let zt=0,Bt=vt.length;zt<Bt;zt++)Hn(vt[zt],H,$,Y)}function Di(R,H,$,Y){const B=R.opaque,vt=R.transmissive,zt=R.transparent;p.setupLightsView($),lt===!0&&dt.setGlobalState(x.clippingPlanes,$),Y&&st.viewport(D.copy(Y)),B.length>0&&vs(B,H,$),vt.length>0&&vs(vt,H,$),zt.length>0&&vs(zt,H,$),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Un(R,H,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Gs(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?Co:$i,minFilter:Os,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));const vt=p.state.transmissionRenderTarget[Y.id],zt=Y.viewport||D;vt.setSize(zt.z*x.transmissionResolutionScale,zt.w*x.transmissionResolutionScale);const Bt=x.getRenderTarget();x.setRenderTarget(vt),x.getClearColor(k),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),ht&&Jt.render($);const Wt=x.toneMapping;x.toneMapping=fs;const re=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),lt===!0&&dt.setGlobalState(x.clippingPlanes,Y),vs(R,$,Y),P.updateMultisampleRenderTarget(vt),P.updateRenderTargetMipmap(vt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Et=0,Se=H.length;Et<Se;Et++){const Kt=H[Et],en=Kt.object,$e=Kt.geometry,Re=Kt.material,Qt=Kt.group;if(Re.side===We&&en.layers.test(Y.layers)){const xn=Re.side;Re.side=kn,Re.needsUpdate=!0,fi(en,$,Y,$e,Re,Qt),Re.side=xn,Re.needsUpdate=!0,se=!0}}se===!0&&(P.updateMultisampleRenderTarget(vt),P.updateRenderTargetMipmap(vt))}x.setRenderTarget(Bt),x.setClearColor(k,G),re!==void 0&&(Y.viewport=re),x.toneMapping=Wt}function vs(R,H,$){const Y=H.isScene===!0?H.overrideMaterial:null;for(let B=0,vt=R.length;B<vt;B++){const zt=R[B],Bt=zt.object,Wt=zt.geometry,re=Y===null?zt.material:Y,se=zt.group;Bt.layers.test($.layers)&&fi(Bt,H,$,Wt,re,se)}}function fi(R,H,$,Y,B,vt){R.onBeforeRender(x,H,$,Y,B,vt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(x,H,$,Y,R,vt),B.transparent===!0&&B.side===We&&B.forceSinglePass===!1?(B.side=kn,B.needsUpdate=!0,x.renderBufferDirect($,H,Y,B,R,vt),B.side=ds,B.needsUpdate=!0,x.renderBufferDirect($,H,Y,B,R,vt),B.side=We):x.renderBufferDirect($,H,Y,B,R,vt),R.onAfterRender(x,H,$,Y,B,vt)}function js(R,H,$){H.isScene!==!0&&(H=ue);const Y=gt.get(R),B=p.state.lights,vt=p.state.shadowsArray,zt=B.state.version,Bt=Gt.getParameters(R,B.state,vt,H,$),Wt=Gt.getProgramCacheKey(Bt);let re=Y.programs;Y.environment=R.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(R.isMeshStandardMaterial?W:E).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,re===void 0&&(R.addEventListener("dispose",de),re=new Map,Y.programs=re);let se=re.get(Wt);if(se!==void 0){if(Y.currentProgram===se&&Y.lightsStateVersion===zt)return Ze(R,Bt),se}else Bt.uniforms=Gt.getUniforms(R),R.onBeforeCompile(Bt,x),se=Gt.acquireProgram(Bt,Wt),re.set(Wt,se),Y.uniforms=Bt.uniforms;const Et=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Et.clippingPlanes=dt.uniform),Ze(R,Bt),Y.needsLights=Ne(R),Y.lightsStateVersion=zt,Y.needsLights&&(Et.ambientLightColor.value=B.state.ambient,Et.lightProbe.value=B.state.probe,Et.directionalLights.value=B.state.directional,Et.directionalLightShadows.value=B.state.directionalShadow,Et.spotLights.value=B.state.spot,Et.spotLightShadows.value=B.state.spotShadow,Et.rectAreaLights.value=B.state.rectArea,Et.ltc_1.value=B.state.rectAreaLTC1,Et.ltc_2.value=B.state.rectAreaLTC2,Et.pointLights.value=B.state.point,Et.pointLightShadows.value=B.state.pointShadow,Et.hemisphereLights.value=B.state.hemi,Et.directionalShadowMap.value=B.state.directionalShadowMap,Et.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Et.spotShadowMap.value=B.state.spotShadowMap,Et.spotLightMatrix.value=B.state.spotLightMatrix,Et.spotLightMap.value=B.state.spotLightMap,Et.pointShadowMap.value=B.state.pointShadowMap,Et.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=se,Y.uniformsList=null,se}function Uo(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=Aa.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Ze(R,H){const $=gt.get(R);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function ti(R,H,$,Y,B){H.isScene!==!0&&(H=ue),P.resetTextureUnits();const vt=H.fog,zt=Y.isMeshStandardMaterial?H.environment:null,Bt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Nr,Wt=(Y.isMeshStandardMaterial?W:E).get(Y.envMap||zt),re=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,se=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Et=!!$.morphAttributes.position,Se=!!$.morphAttributes.normal,Kt=!!$.morphAttributes.color;let en=fs;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(en=x.toneMapping);const $e=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Re=$e!==void 0?$e.length:0,Qt=gt.get(Y),xn=p.state.lights;if(lt===!0&&(Vt===!0||R!==b)){const ln=R===b&&Y.id===w;dt.setState(Y,R,ln)}let Pe=!1;Y.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==xn.state.version||Qt.outputColorSpace!==Bt||B.isBatchedMesh&&Qt.batching===!1||!B.isBatchedMesh&&Qt.batching===!0||B.isBatchedMesh&&Qt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Qt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Qt.instancing===!1||!B.isInstancedMesh&&Qt.instancing===!0||B.isSkinnedMesh&&Qt.skinning===!1||!B.isSkinnedMesh&&Qt.skinning===!0||B.isInstancedMesh&&Qt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Qt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Qt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Qt.instancingMorph===!1&&B.morphTexture!==null||Qt.envMap!==Wt||Y.fog===!0&&Qt.fog!==vt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==dt.numPlanes||Qt.numIntersection!==dt.numIntersection)||Qt.vertexAlphas!==re||Qt.vertexTangents!==se||Qt.morphTargets!==Et||Qt.morphNormals!==Se||Qt.morphColors!==Kt||Qt.toneMapping!==en||Qt.morphTargetsCount!==Re)&&(Pe=!0):(Pe=!0,Qt.__version=Y.version);let Nn=Qt.currentProgram;Pe===!0&&(Nn=js(Y,H,B));let ji=!1,dn=!1,Zi=!1;const ke=Nn.getUniforms(),qe=Qt.uniforms;if(st.useProgram(Nn.program)&&(ji=!0,dn=!0,Zi=!0),Y.id!==w&&(w=Y.id,dn=!0),ji||b!==R){st.buffers.depth.getReversed()?(mt.copy(R.projectionMatrix),rm(mt),om(mt),ke.setValue(I,"projectionMatrix",mt)):ke.setValue(I,"projectionMatrix",R.projectionMatrix),ke.setValue(I,"viewMatrix",R.matrixWorldInverse);const Rn=ke.map.cameraPosition;Rn!==void 0&&Rn.setValue(I,_t.setFromMatrixPosition(R.matrixWorld)),bt.logarithmicDepthBuffer&&ke.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ke.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,dn=!0,Zi=!0)}if(B.isSkinnedMesh){ke.setOptional(I,B,"bindMatrix"),ke.setOptional(I,B,"bindMatrixInverse");const ln=B.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ke.setValue(I,"boneTexture",ln.boneTexture,P))}B.isBatchedMesh&&(ke.setOptional(I,B,"batchingTexture"),ke.setValue(I,"batchingTexture",B._matricesTexture,P),ke.setOptional(I,B,"batchingIdTexture"),ke.setValue(I,"batchingIdTexture",B._indirectTexture,P),ke.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&ke.setValue(I,"batchingColorTexture",B._colorsTexture,P));const zn=$.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&ae.update(B,$,Nn),(dn||Qt.receiveShadow!==B.receiveShadow)&&(Qt.receiveShadow=B.receiveShadow,ke.setValue(I,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(qe.envMap.value=Wt,qe.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(qe.envMapIntensity.value=H.environmentIntensity),dn&&(ke.setValue(I,"toneMappingExposure",x.toneMappingExposure),Qt.needsLights&&No(qe,Zi),vt&&Y.fog===!0&&Nt.refreshFogUniforms(qe,vt),Nt.refreshMaterialUniforms(qe,Y,X,q,p.state.transmissionRenderTarget[R.id]),Aa.upload(I,Uo(Qt),qe,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Aa.upload(I,Uo(Qt),qe,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ke.setValue(I,"center",B.center),ke.setValue(I,"modelViewMatrix",B.modelViewMatrix),ke.setValue(I,"normalMatrix",B.normalMatrix),ke.setValue(I,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const ln=Y.uniformsGroups;for(let Rn=0,Ki=ln.length;Rn<Ki;Rn++){const ei=ln[Rn];O.update(ei,Nn),O.bind(ei,Nn)}}return Nn}function No(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Ne(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,H,$){gt.get(R.texture).__webglTexture=H,gt.get(R.depthTexture).__webglTexture=$;const Y=gt.get(R);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=$===void 0,Y.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){const $=gt.get(R);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};const Gr=I.createFramebuffer();this.setRenderTarget=function(R,H=0,$=0){L=R,v=H,C=$;let Y=!0,B=null,vt=!1,zt=!1;if(R){const Wt=gt.get(R);if(Wt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(Wt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Wt.__hasExternalTextures)P.rebindTextures(R,gt.get(R.texture).__webglTexture,gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Et=R.depthTexture;if(Wt.__boundDepthTexture!==Et){if(Et!==null&&gt.has(Et)&&(R.width!==Et.image.width||R.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const re=R.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(zt=!0);const se=gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(se[H])?B=se[H][$]:B=se[H],vt=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?B=gt.get(R).__webglMultisampledFramebuffer:Array.isArray(se)?B=se[$]:B=se,D.copy(R.viewport),U.copy(R.scissor),z=R.scissorTest}else D.copy(at).multiplyScalar(X).floor(),U.copy(yt).multiplyScalar(X).floor(),z=kt;if($!==0&&(B=Gr),st.bindFramebuffer(I.FRAMEBUFFER,B)&&Y&&st.drawBuffers(R,B),st.viewport(D),st.scissor(U),st.setScissorTest(z),vt){const Wt=gt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Wt.__webglTexture,$)}else if(zt){const Wt=gt.get(R.texture),re=H;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,$,re)}else if(R!==null&&$!==0){const Wt=gt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,$)}w=-1},this.readRenderTargetPixels=function(R,H,$,Y,B,vt,zt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Bt=Bt[zt]),Bt){st.bindFramebuffer(I.FRAMEBUFFER,Bt);try{const Wt=R.texture,re=Wt.format,se=Wt.type;if(!bt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Y&&$>=0&&$<=R.height-B&&I.readPixels(H,$,Y,B,le.convert(re),le.convert(se),vt)}finally{const Wt=L!==null?gt.get(L).__webglFramebuffer:null;st.bindFramebuffer(I.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,H,$,Y,B,vt,zt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Bt=Bt[zt]),Bt){const Wt=R.texture,re=Wt.format,se=Wt.type;if(!bt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-Y&&$>=0&&$<=R.height-B){st.bindFramebuffer(I.FRAMEBUFFER,Bt);const Et=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.bufferData(I.PIXEL_PACK_BUFFER,vt.byteLength,I.STREAM_READ),I.readPixels(H,$,Y,B,le.convert(re),le.convert(se),0);const Se=L!==null?gt.get(L).__webglFramebuffer:null;st.bindFramebuffer(I.FRAMEBUFFER,Se);const Kt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sm(I,Kt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,vt),I.deleteBuffer(Et),I.deleteSync(Kt),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,$=0){R.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);const Y=Math.pow(2,-$),B=Math.floor(R.image.width*Y),vt=Math.floor(R.image.height*Y),zt=H!==null?H.x:0,Bt=H!==null?H.y:0;P.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,zt,Bt,B,vt),st.unbindTexture()};const Yi=I.createFramebuffer(),Wr=I.createFramebuffer();this.copyTextureToTexture=function(R,H,$=null,Y=null,B=0,vt=null){R.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1],H=arguments[2],vt=arguments[3]||0,$=null),vt===null&&(B!==0?(Is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=B,B=0):vt=0);let zt,Bt,Wt,re,se,Et,Se,Kt,en;const $e=R.isCompressedTexture?R.mipmaps[vt]:R.image;if($!==null)zt=$.max.x-$.min.x,Bt=$.max.y-$.min.y,Wt=$.isBox3?$.max.z-$.min.z:1,re=$.min.x,se=$.min.y,Et=$.isBox3?$.min.z:0;else{const zn=Math.pow(2,-B);zt=Math.floor($e.width*zn),Bt=Math.floor($e.height*zn),R.isDataArrayTexture?Wt=$e.depth:R.isData3DTexture?Wt=Math.floor($e.depth*zn):Wt=1,re=0,se=0,Et=0}Y!==null?(Se=Y.x,Kt=Y.y,en=Y.z):(Se=0,Kt=0,en=0);const Re=le.convert(H.format),Qt=le.convert(H.type);let xn;H.isData3DTexture?(P.setTexture3D(H,0),xn=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),xn=I.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),xn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const Pe=I.getParameter(I.UNPACK_ROW_LENGTH),Nn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ji=I.getParameter(I.UNPACK_SKIP_PIXELS),dn=I.getParameter(I.UNPACK_SKIP_ROWS),Zi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,$e.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$e.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,re),I.pixelStorei(I.UNPACK_SKIP_ROWS,se),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Et);const ke=R.isDataArrayTexture||R.isData3DTexture,qe=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const zn=gt.get(R),ln=gt.get(H),Rn=gt.get(zn.__renderTarget),Ki=gt.get(ln.__renderTarget);st.bindFramebuffer(I.READ_FRAMEBUFFER,Rn.__webglFramebuffer),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let ei=0;ei<Wt;ei++)ke&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gt.get(R).__webglTexture,B,Et+ei),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gt.get(H).__webglTexture,vt,en+ei)),I.blitFramebuffer(re,se,zt,Bt,Se,Kt,zt,Bt,I.DEPTH_BUFFER_BIT,I.NEAREST);st.bindFramebuffer(I.READ_FRAMEBUFFER,null),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||R.isRenderTargetTexture||gt.has(R)){const zn=gt.get(R),ln=gt.get(H);st.bindFramebuffer(I.READ_FRAMEBUFFER,Yi),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,Wr);for(let Rn=0;Rn<Wt;Rn++)ke?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zn.__webglTexture,B,Et+Rn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zn.__webglTexture,B),qe?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ln.__webglTexture,vt,en+Rn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ln.__webglTexture,vt),B!==0?I.blitFramebuffer(re,se,zt,Bt,Se,Kt,zt,Bt,I.COLOR_BUFFER_BIT,I.NEAREST):qe?I.copyTexSubImage3D(xn,vt,Se,Kt,en+Rn,re,se,zt,Bt):I.copyTexSubImage2D(xn,vt,Se,Kt,re,se,zt,Bt);st.bindFramebuffer(I.READ_FRAMEBUFFER,null),st.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else qe?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(xn,vt,Se,Kt,en,zt,Bt,Wt,Re,Qt,$e.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(xn,vt,Se,Kt,en,zt,Bt,Wt,Re,$e.data):I.texSubImage3D(xn,vt,Se,Kt,en,zt,Bt,Wt,Re,Qt,$e):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,vt,Se,Kt,zt,Bt,Re,Qt,$e.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,vt,Se,Kt,$e.width,$e.height,Re,$e.data):I.texSubImage2D(I.TEXTURE_2D,vt,Se,Kt,zt,Bt,Re,Qt,$e);I.pixelStorei(I.UNPACK_ROW_LENGTH,Pe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Nn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ji),I.pixelStorei(I.UNPACK_SKIP_ROWS,dn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zi),vt===0&&H.generateMipmaps&&I.generateMipmap(xn),st.unbindTexture()},this.copyTextureToTexture3D=function(R,H,$=null,Y=null,B=0){return R.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Y=arguments[1]||null,R=arguments[2],H=arguments[3],B=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,$,Y,B)},this.initRenderTarget=function(R){gt.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),st.unbindTexture()},this.resetState=function(){v=0,C=0,L=null,st.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}}const So=[125.6,36.2],Je=1200,mi=600,In=3,ai=Je*In,Bl="샘플시",Md=["가람구","나래구","다온구","라온구","마루구","바름구","새솔구","아라구","자람구"],uo=8,du=2019,lM=2025,yd=110574,Sd=111320*Math.cos(So[1]*Math.PI/180);function hn(i,t){return[Number((So[0]+i/Sd).toFixed(7)),Number((So[1]+t/yd).toFixed(7))]}function bd(i,t){return[(i-So[0])*Sd,(t-So[1])*yd]}function Ya(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function no(i,t,e,n){return[[hn(i,t),hn(e,t),hn(e,n),hn(i,n),hn(i,t)]]}function xa(i){return Md[i]}function hM(i,t){return`${Md[i].slice(0,2)}${t+1}동`}const pu=400,fM=760;function uM(i,t){const[e,n]=bd(i,t),s=[{e:3e3,n:3e3,h:140,r:380},{e:2650,n:2700,h:85,r:260}];let r=6+.0022*(e+n);for(const c of s){const l=(e-c.e)**2+(n-c.n)**2;r+=c.h*Math.exp(-l/(2*c.r*c.r))}const o=Math.max(0,-e,e-ai,-n,n-ai),a=o>=pu?0:.5+.5*Math.cos(Math.PI*o/pu);return Math.max(0,r*a)}const mu=["주거","주거","주거","상업","업무","공공"];function dM(i=20261218){const t=Ya(i),e=[],n=[],s=[],r=[],o=[];for(let g=0;g<In;g++)for(let p=0;p<In;p++){const M=g*In+p,y=p*Je,x=g*Je;e.push({type:"Feature",id:`GU-${M+1}`,geometry:{type:"Polygon",coordinates:no(y,x,y+Je,x+Je)},properties:{kind:"gu",name:xa(M),city:Bl,areaKm2:(Je/1e3)**2}});const T=hn(y+Je/2,x+Je/2);o.push({name:`${xa(M)} 중심`,kind:"행정구역",lon:T[0],lat:T[1]});for(let v=0;v<2;v++)for(let C=0;C<2;C++){const L=v*2+C,w=y+C*mi,b=x+v*mi,D=hM(M,L);n.push({type:"Feature",id:`DONG-${M+1}-${L+1}`,geometry:{type:"Polygon",coordinates:no(w,b,w+mi,b+mi)},properties:{kind:"dong",name:D,gu:xa(M),city:Bl}});const U=hn(w+mi/2,b+mi/2);if(o.push({name:D,kind:"행정구역",lon:U[0],lat:U[1]}),M!==uo)for(let z=0;z<5;z++)for(let k=0;k<5;k++){if(t()<.42)continue;const G=104,V=w+40+k*G,q=b+40+z*G,X=22+t()*52,rt=18+t()*48,tt=mu[Math.floor(t()*mu.length)],at=tt==="업무"?8+Math.floor(t()*22):tt==="상업"?3+Math.floor(t()*10):2+Math.floor(t()*18),yt=t()<.72?1985+Math.floor(t()*34):du+Math.floor(t()*(lM-du+1)),kt=String(r.length+1).padStart(4,"0");r.push({type:"Feature",id:`BLD-${kt}`,geometry:{type:"Polygon",coordinates:no(V,q,V+X,q+rt)},properties:{kind:"building",name:`샘플 건물 ${kt}`,use:tt,floors:at,heightM:Number((at*3.3).toFixed(1)),builtYear:yt,gu:xa(M),dong:D}})}}}const a=uo%In*Je,c=Math.floor(uo/In)*Je;s.push({type:"Feature",id:"PARK-1",geometry:{type:"Polygon",coordinates:no(a+30,c+30,a+Je-30,c+Je-30)},properties:{kind:"park",name:"샘플산 근린공원",areaM2:(Je-60)**2}});for(const[g,p,M]of[[2,1500,300],[3,300,1500]])s.push({type:"Feature",id:`PARK-${g}`,geometry:{type:"Polygon",coordinates:no(p,M,p+160,M+120)},properties:{kind:"park",name:`샘플 소공원 ${g-1}`,areaM2:19200}});const l=hn(3e3,3e3);o.push({name:"샘플산 정상",kind:"지형",lon:l[0],lat:l[1]});const h=[],u=[];for(let g=0;g<=In*2;g++){const p=g*mi,M=g%2===0,y=M?h:u,x=T=>({kind:"road",name:`${M?"샘플대로":"샘플로"} ${T}${g+1}`,roadClass:M?"대로":"중로",widthM:M?30:15});y.push({type:"Feature",id:`ROAD-EW-${g+1}`,geometry:{type:"LineString",coordinates:[hn(0,p),hn(ai,p)]},properties:x("동서")}),y.push({type:"Feature",id:`ROAD-NS-${g+1}`,geometry:{type:"LineString",coordinates:[hn(p,0),hn(p,ai)]},properties:x("남북")})}const d=[],f=[],m=[];for(let g=0;g<=In*2;g++)for(let p=0;p<=In*2;p++){if(t()<.45)continue;const M=String(d.length+1).padStart(3,"0");d.push({type:"Feature",id:`CCTV-${M}`,geometry:{type:"Point",coordinates:hn(g*mi+8,p*mi+8)},properties:{kind:"cctv",name:`샘플 CCTV ${M}`,purpose:t()<.5?"방범":"교통",installedYear:2012+Math.floor(t()*13)}})}for(let g=0;g<70;g++){const p=t()<.5,M=Math.floor(t()*(In*2+1))*mi,y=30+t()*(ai-60),x=String(g+1).padStart(3,"0");f.push({type:"Feature",id:`HYD-${x}`,geometry:{type:"Point",coordinates:p?hn(M+12,y):hn(y,M+12)},properties:{kind:"hydrant",name:`샘플 소화전 ${x}`,type:t()<.7?"지상식":"지하식"}})}for(let g=0;g<=In;g++)for(let p=300;p<ai;p+=600){const M=g*Je;for(const[y,x,T]of[[M+18,p,"남북"],[p,M+18,"동서"]]){const v=String(m.length+1).padStart(3,"0");m.push({type:"Feature",id:`BUS-${v}`,geometry:{type:"Point",coordinates:hn(y,x)},properties:{kind:"busStop",name:`샘플 정류장 ${v}`,road:`샘플대로 ${T}${g*2+1}`}}),m.length%6===1&&o.push({name:`샘플 정류장 ${v}`,kind:"정류장",lon:hn(y,x)[0],lat:hn(y,x)[1]})}}const _=g=>({type:"FeatureCollection",features:g});return{gu:_(e),dong:_(n),roadMajor:_(h),roadMinor:_(u),building:_(r),cctv:_(d),hydrant:_(f),busStop:_(m),park:_(s),land:_([pM()]),places:o}}function Lo(i){return(ai/2+fM)/(Math.abs(Math.cos(i))**6+Math.abs(Math.sin(i))**6)**.16666666666666666+90*Math.sin(3*i+1)+60*Math.sin(7*i+2)+30*Math.sin(13*i)}function pM(){const i=ai/2,t=[],e=144;for(let n=0;n<e;n++){const s=n/e*Math.PI*2,r=Lo(s);t.push(hn(i+r*Math.cos(s),i+r*Math.sin(s)))}return t.push(t[0]),{type:"Feature",id:"LAND-1",geometry:{type:"Polygon",coordinates:[t]},properties:{kind:"land",name:`${Bl} 본섬`}}}hn(ai/2,ai/2);const Vn=6,bo=ai/2,gu=4,Fe=-.35;function ja(i,t){return[(i-bo)/Vn,-(t-bo)/Vn]}function wd(i,t){return[i*Vn+bo,-t*Vn+bo]}function mM(i,t){const e=Math.atan2(-t,i);return Lo(e)/Vn}function Or(i,t){return mM(i,t)-Math.hypot(i,t)}function Ed(i,t){const e=Math.min(1,Math.max(0,t/14)),n=.25+e*.35,s=Math.max(i,n)*e+(1-e)*n;return t>=0?s:Math.max(-4,Fe-.1+t*.35)}function Mh(i,t){const[e,n]=wd(i,t),[s,r]=hn(e,n);return Ed(uM(s,r)/Vn,Or(i,t))}const Ln={x:0,z:668};function yh(i){return 152+16*Math.sin(3*i+1.1)+9*Math.sin(5*i+.4)}function qi(i,t){const e=i-Ln.x,n=t-Ln.z;return yh(Math.atan2(-n,e))-Math.hypot(e,n)}const fn={x:30,z:770,h:13,r:38},Ue={x:-60,z:665,rx:17,rz:12};function Za(i,t){return(1-Math.hypot((i-Ue.x)/Ue.rx,(t-Ue.z)/Ue.rz))*Math.min(Ue.rx,Ue.rz)}function wo(i,t){const e=(i-fn.x)**2+(t-fn.z)**2,n=1+fn.h*Math.exp(-e/(2*fn.r*fn.r)),s=Za(i,t),r=s>-1?Math.min(1,(s+1)/3)*.9:0;return Ed(n,qi(i,t))-r}const qt={x:0,z0:398,z1:532,half:6.5};function Sh(i,t){return t<qt.z0||t>qt.z1?-1/0:qt.half-Math.abs(i-qt.x)}const _u=Mh(qt.x,qt.z0),gM=wo(qt.x,qt.z1);function ao(i){const t=Math.min(1,Math.max(0,(i-qt.z0)/(qt.z1-qt.z0)));return _u+(gM-_u)*t+2.4*Math.sin(Math.PI*t)}const Tn={x:72,z0:404,z1:570,half:4.5};let Td=!1;function Bc(i){Td=i}function bh(i,t){return!Td||t<Tn.z0||t>Tn.z1?-1/0:Tn.half-Math.abs(i-Tn.x)}const Ad=Fe+.3,cs={water:{name:"물 위",x:-206,z:668,hx:42,hz:26,y:Fe+.05,spawn:[-171,668]},ship:{name:"배 위",x:230,z:668,hx:8.5,hz:4.6,y:Fe+2,spawn:[226,668]},belly:{name:"물고기 뱃속",x:420,z:668,hx:21,hz:7.5,y:Fe+.6,spawn:[404,668]}};let ms=null;function _M(i){ms=i}function Hc(){return ms}function wh(i,t){if(!ms)return-1/0;const e=cs[ms];return Math.min(e.hx-Math.abs(i-e.x),e.hz-Math.abs(t-e.z))}function Rd(i,t){return Math.max(Or(i,t),qi(i,t),Sh(i,t),bh(i,t),wh(i,t))}function Zt(i,t){if(Sh(i,t)>-1.5)return ao(t);const e=qi(i,t)>Or(i,t)?wo(i,t):Mh(i,t);return bh(i,t)>-1.5?Math.max(e,Ad):ms&&wh(i,t)>0?cs[ms].y:e}function Vc(i,t){if(Sh(i,t)>0)return"돌다리";if(bh(i,t)>0&&Or(i,t)<=0&&qi(i,t)<=0)return"바닷길";if(qi(i,t)>0)return"한옥 마을";if(ms&&wh(i,t)>0)return cs[ms].name;if(Or(i,t)<=0)return"바다";if(Math.abs(i)<100&&Math.abs(t)<100)return"프로젝트 캠퍼스";const e=ja(3e3,3e3);return Math.hypot(i-e[0],t-e[1])<85?"전망 언덕":Math.abs(i)<300&&Math.abs(t)<300?"샘플시 도심":"바닷가"}const Gc="https://duduri97.github.io/",vr=ja(3e3,3e3),Ce=[{key:"twin",no:1,emoji:"🏙️",name:"3D 디지털 트윈",place:"관제센터",line:"설비 1만 대와 땅속 관로를 2D 지도와 3D로 함께 봐요.",stat:"설비 10,000대 · Draw Call 1회",href:`${Gc}realtime-3d-twin/?from=world#preset=subsurface`,repo:"realtime-3d-twin",x:-52,z:-50,hx:11,hz:8,door:[-52,-36]},{key:"qa",no:2,emoji:"✅",name:"공간데이터 QA",place:"검수소",line:"꼬인 도형을 찾아 고치고, 검사를 통과한 버전만 배포해요.",stat:"면적 왜곡 +59.1% 보정",href:`${Gc}spatial-data-qa/?from=world`,repo:"spatial-data-qa",x:52,z:-50,hx:9,hz:7,door:[52,-37]},{key:"api",no:3,emoji:"⚡",name:"공간 OpenAPI",place:"타일 공장",line:"지도 타일과 공간분석을 API로 내주는 게이트웨이예요.",stat:"벡터 타일 11,182 TPS",href:"https://github.com/duduri97/spatial-openapi-sdk",repo:"spatial-openapi-sdk",x:-52,z:52,hx:10,hz:8,door:[-52,38]},{key:"sql",no:4,emoji:"🐘",name:"SQL 튜닝 실험실",place:"도서관",line:"느린 조회를 실행계획으로 찾아 인덱스로 줄여요.",stat:"읽은 버퍼 281 → 23",href:"https://github.com/duduri97/sql-tuning-lab",repo:"sql-tuning-lab",x:52,z:52,hx:10,hz:7,door:[52,39]},{key:"map",no:5,emoji:"🗺️",name:"2D·3D 지도 뷰어",place:"언덕 위 전망대",line:"이 섬을 2D 지도와 3D 지형으로 오가며 봐요. 같은 섬이에요!",stat:"2D ↔ 3D 전환 · 위치 그대로",href:`${Gc}spatial-map-viewer/?from=world`,repo:"spatial-map-viewer",x:vr[0],z:vr[1],hx:3.2,hz:3.2,door:[vr[0]-7,vr[1]+7]}],xM=[0,26],Ti=16,vM=4.5;function Hl(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return Math.hypot(i-(e[0]+o*s),t-(e[1]+o*r))}function MM(i,t){return Math.min(...Ce.map(e=>Hl(i,t,[0,0],e.door)))}function xu(i,t,e){const n=Ce.find(o=>o.key===e);if(!n)return[];if(Hl(i,t,[0,0],n.door)<3||Math.hypot(i-n.door[0],t-n.door[1])<12)return[n.door];const s=Ce.find(o=>Hl(i,t,[0,0],o.door)<3),r=[];return!s&&Math.hypot(i,t)>Ti&&r.push(yM(i,t)),r.push([0,0],n.door),r}function yM(i,t){let e=[0,0],n=1/0;for(const s of Ce){const[r,o]=s.door,a=Math.max(0,Math.min(1,(i*r+t*o)/(r*r+o*o))),c=[a*r,a*o],l=Math.hypot(i-c[0],t-c[1]);l<n&&(n=l,e=c)}return e}function SM(i,t,e=0){const[n,s]=wd(i,t),r=gu%In,o=Math.floor(gu/In);return n>r*Je-e&&n<(r+1)*Je+e&&s>o*Je-e&&s<(o+1)*Je+e}function vu(i){const t=i.map(([c,l])=>ja(...bd(c,l))),e=t.map(c=>c[0]),n=t.map(c=>c[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n);return{x:(s+r)/2,z:(o+a)/2,hx:(r-s)/2,hz:(a-o)/2}}function Mu(i,t,e,n=0){return e.some(s=>{const r=s.horizontal?t:i,o=s.horizontal?i:t;return Math.abs(r-s.at)<s.width/2+n&&o>s.from-n&&o<s.to+n})}function bM(i=20261218){const t=dM(i),e=[];for(const f of t.building.features){if(f.geometry.type!=="Polygon")continue;const m=vu(f.geometry.coordinates[0]);if(SM(m.x,m.z,0))continue;const _=Math.max(1.2,f.properties.heightM/Vn);e.push({...m,height:_,base:Zt(m.x,m.z)-.2,use:f.properties.use})}const n=[],s=ai/Vn/2;for(let f=0;f<=In*2;f++){const m=(f*mi-bo)/Vn,_=f%2===0,g=(_?30:15)/Vn,p=Je/2/Vn,M=Math.abs(m)<1?[[-s,-p],[p,s]]:[[-s,s]];for(const[y,x]of M)n.push({horizontal:!0,at:-m,from:y,to:x,width:g,major:_}),n.push({horizontal:!1,at:m,from:y,to:x,width:g,major:_})}const r=t.park.features.filter(f=>f.geometry.type==="Polygon").map(f=>vu(f.geometry.coordinates[0])),o=[],a=Ya(i+7),c=(f,m)=>Mu(f,m,n,1.2)||Math.hypot(f,m)<Ti+3||Math.abs(f)<7&&m>0&&m<48||MM(f,m)<vM||Ce.some(_=>Math.abs(f-_.x)<_.hx+4&&Math.abs(m-_.z)<_.hz+4)||e.some(_=>Math.abs(f-_.x)<_.hx+1.2&&Math.abs(m-_.z)<_.hz+1.2),l=(f,m,_)=>{Or(f,m)<3||c(f,m)||o.push({x:f,z:m,y:Zt(f,m),scale:_,kind:a()<.6?0:1})},h=uo%In*Je,u=Math.floor(uo/In)*Je;for(let f=0;f<900;f++){const[m,_]=ja(h+40+a()*(Je-80),u+40+a()*(Je-80));Math.hypot(m-vr[0],_-vr[1])<12||l(m,_,.8+a()*.9)}for(let f=0;f<260;f++){const m=(a()-.5)*190,_=(a()-.5)*190;l(m,_,.7+a()*.6)}for(let f=0;f<900;f++){const m=a()*Math.PI*2,_=Lo(m)/Vn*(.62+a()*.33),g=_*Math.cos(m),p=-_*Math.sin(m);Math.abs(g)<s+4&&Math.abs(p)<s+4||l(g,p,.8+a()*.8)}for(const f of n.filter(m=>m.major))for(let m=f.from+6;m<f.to-6;m+=9){const _=f.width/2+1.6;for(const g of[-1,1]){const p=f.horizontal?m:f.at+g*_,M=f.horizontal?f.at+g*_:m;Mu(p,M,n,.4)||l(p,M,.55+a()*.25)}}const d=(f,m,_)=>Math.abs(f-qt.x)<7+_&&m>40&&m<qt.z0+6;return{buildings:e.filter(f=>!d(f.x,f.z,f.hx+1)),trees:o.filter(f=>!d(f.x,f.z,1)),roads:n,parks:r}}function wM(i,t,e=9){let n=null,s=1/0;for(const r of Ce){const o=Math.max(0,Math.abs(i-r.x)-r.hx),a=Math.max(0,Math.abs(t-r.z)-r.hz),c=Math.hypot(o,a);c<e&&c<s&&(n=r,s=c)}return n}const Cd=9,Pd=19,EM=9.5,TM=26,AM=.65,RM=2.5,CM=1.6;class PM{constructor(t,e=20){Jh(this,"cells",new Map);this.boxes=t,this.cell=e;for(const n of t)for(const s of this.keysFor(n.x-n.hx,n.z-n.hz,n.x+n.hx,n.z+n.hz)){const r=this.cells.get(s);r?r.push(n):this.cells.set(s,[n])}}keysFor(t,e,n,s){const r=[];for(let o=Math.floor(t/this.cell);o<=Math.floor(n/this.cell);o++)for(let a=Math.floor(e/this.cell);a<=Math.floor(s/this.cell);a++)r.push(`${o},${a}`);return r}near(t,e,n){const s=new Set;for(const r of this.keysFor(t-n,e-n,t+n,e+n))for(const o of this.cells.get(r)??[])s.add(o);return[...s]}get size(){return this.boxes.length}}function IM(i,t,e,n){const s=Math.max(0,Math.abs(i-n.x)-n.hx),r=Math.max(0,Math.abs(t-n.z)-n.hz);return s*s+r*r<e*e}function LM(i,t){return Rd(i,t)<RM||Za(i,t)>-.8}function Eo(i,t,e,n=AM){return LM(i,t)?!0:e.near(i,t,n+1).some(s=>IM(i,t,n,s))}function io(i,t){return{x:i,z:t,y:Zt(i,t),vy:0,heading:Math.PI,grounded:!0,moving:!1,running:!1}}function DM(i){let t=i.forward,e=i.right;const n=Math.hypot(t,e);if(n<.05)return[0,0];n>1&&(t/=n,e/=n);const s=i.run?Pd:Cd,r=-Math.sin(i.yaw),o=-Math.cos(i.yaw),a=Math.cos(i.yaw),c=-Math.sin(i.yaw);return[(r*t+a*e)*s,(o*t+c*e)*s]}function UM(i,t,e,n,s,r){const o={...i},a=(u,d)=>{if(Eo(u,d,r))return!1;const f=Math.hypot(u-o.x,d-o.z),m=Zt(u,d)-Zt(o.x,o.z);return o.grounded&&f>0&&m/f>CM?!1:(o.x=u,o.z=d,!0)},c=t!==0&&a(o.x+t*s,o.z),l=e!==0&&a(o.x,o.z+e*s);o.moving=c||l,Math.hypot(t,e)>.1&&(o.heading=Math.atan2(t,e));const h=Zt(o.x,o.z);return n&&o.grounded&&(o.vy=EM,o.grounded=!1),o.grounded?o.y-h>.6?o.grounded=!1:o.y=h:(o.vy-=TM*s,o.y+=o.vy*s,o.y<=h&&(o.y=h,o.vy=0,o.grounded=!0)),o}function NM(i,t,e){const n=t[0]-i.x,s=t[1]-i.z,r=Math.hypot(n,s);if(r<.8)return null;const o=Math.min(e?Pd:Cd,r*4);return[n/r*o,s/r*o]}const Vl=new Map;function zM(i){const t=String(i);let e=Vl.get(t);return e||Vl.set(t,e=new Xe({vertexColors:!0,side:i})),e}const Id=i=>Vl.get(String(i.side))===i;function Gl(i){return Id(i)?!0:i.type==="MeshLambertMaterial"&&!i.name&&!i.map&&!i.transparent&&!i.flatShading&&!i.vertexColors&&i.alphaTest===0&&!i.emissiveMap&&(i.emissive.getHex()===0||i.emissiveIntensity===0)}function FM(i){return Gl(i)?`plain|${i.side}`:i.type!=="MeshLambertMaterial"||i.name||i.map||i.emissiveMap||i.vertexColors?i.uuid:[i.color.getHex(),i.emissive.getHex(),i.emissiveIntensity,i.side,i.transparent,i.opacity,i.depthWrite,i.flatShading].join("|")}function OM(i){var m,_;let t=0,e=0;for(const{mesh:g}of i.parts){const{position:p}=g.geometry.attributes;t+=p.count,e+=((m=g.geometry.index)==null?void 0:m.count)??p.count}const n=!i.plain&&!!i.material.map,s=new Float32Array(t*3),r=new Float32Array(t*3),o=i.plain?new Float32Array(t*3):null,a=n?new Float32Array(t*2):null,c=t>65535?new Uint32Array(e):new Uint16Array(e),l=new N,h=new me;let u=0,d=0;for(const{mesh:g,matrix:p}of i.parts){const M=g.geometry,y=M.attributes.position,x=M.attributes.normal;h.getNormalMatrix(p);const T=g.material.color,v=Id(g.material)?M.attributes.color:null;for(let w=0;w<y.count;w++)l.fromBufferAttribute(y,w).applyMatrix4(p).toArray(s,(u+w)*3),l.fromBufferAttribute(x,w).applyMatrix3(h).normalize().toArray(r,(u+w)*3),o&&v?o.set([v.getX(w),v.getY(w),v.getZ(w)],(u+w)*3):o&&T.toArray(o,(u+w)*3),a&&a.set([M.attributes.uv.getX(w),M.attributes.uv.getY(w)],(u+w)*2);const C=p.determinant()<0,L=((_=M.index)==null?void 0:_.count)??y.count;for(let w=0;w<L;w++){const b=C?w-w%3+(2-w%3):w;c[d+w]=u+(M.index?M.index.getX(b):b)}u+=y.count,d+=L}const f=new on;return f.setAttribute("position",new wn(s,3)),f.setAttribute("normal",new wn(r,3)),o&&f.setAttribute("color",new wn(o,3)),a&&f.setAttribute("uv",new wn(a,2)),f.setIndex(new wn(c,1)),f}const yu=new Map;function Yt(i,{keep:t=[],key:e}={}){const n=new Set(t),s=new Map,r=[],o=(c,l)=>{for(const h of c.children){if(n.has(h))continue;if(!h.visible)throw new Error("bake: a hidden part would be shown for good, keep it instead");h.updateMatrix();const u=l.clone().multiply(h.matrix);o(h,u);const d=h;if(!d.isMesh||h.isInstancedMesh)continue;const f=d.material,m=`${FM(f)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}`;let _=s.get(m);_||s.set(m,_={plain:Gl(f),material:Gl(f)?zM(f.side):f,parts:[]}),_.parts.push({mesh:d,matrix:u}),r.push(h)}};o(i,new ye);let a=e?yu.get(e):void 0;a||(a=[...s.values()].map(OM),e&&yu.set(e,a));for(const c of r){if(kM(c,n))throw new Error("bake: a kept part hangs below a merged one");c.removeFromParent()}return[...s.values()].forEach((c,l)=>{const h=c.parts[0].mesh,u=new oe(a[l],c.material);u.castShadow=h.castShadow,u.receiveShadow=h.receiveShadow,u.renderOrder=h.renderOrder,i.add(u)}),Ld(i,n),i}function kM(i,t){let e=!1;return i.traverse(n=>e||(e=t.has(n))),e}function Ld(i,t){for(const e of[...i.children])t.has(e)||(Ld(e,t),e.type==="Group"&&!e.children.length&&e.removeFromParent())}const Wl=540,Xl="#4f46e5",BM={주거:"#f6efe4",상업:"#fde3cc",업무:"#dfe5ff",공공:"#d6f3e4"};function we(i,t={}){return new Xe({color:i,flatShading:!0,...t})}function be(i,t,e=!0){const n=new oe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function Qn(i,t,e,n){return i.position.set(t,e,n),i}function Dd(i,t,e=0,n=0,s=Wl){const r=document.createElement("canvas");r.width=r.height=t;const o=r.getContext("2d"),a=t/(s*2),c=m=>(m-e+s)*a,l=m=>(m-n+s)*a,h=m=>{o.beginPath();for(let _=0;_<=180;_++){const g=_/180*Math.PI*2,p=Lo(g)/Vn-m,M=p*Math.cos(g),y=-p*Math.sin(g);_===0?o.moveTo(c(M),l(y)):o.lineTo(c(M),l(y))}o.closePath()};o.fillStyle="#9ed8e6",o.fillRect(0,0,t,t),h(-10),o.fillStyle="#bfe6e6",o.fill(),h(0),o.fillStyle="#f1e3c2",o.fill(),h(9),o.fillStyle="#bfe0a2",o.fill();const u=Ce.find(m=>m.key==="map"),d=o.createRadialGradient(c(u.x),l(u.z),0,c(u.x),l(u.z),110*a);d.addColorStop(0,"#9cc98a"),d.addColorStop(1,"rgba(156, 201, 138, 0)"),o.fillStyle=d,o.fillRect(0,0,t,t),o.fillStyle="#cdeab0";for(const m of i.parks)o.fillRect(c(m.x-m.hx),l(m.z-m.hz),m.hx*2*a,m.hz*2*a);for(const m of i.roads){const _=m.width*a,g=(m.to-m.from)*a,p=m.horizontal?c(m.from):c(m.at)-_/2,M=m.horizontal?l(m.at)-_/2:l(m.from);o.fillStyle="#e7e2d8",m.horizontal?o.fillRect(p,M-2,g,_+4):o.fillRect(p-2,M,_+4,g),o.fillStyle=m.major?"#8d8f99":"#a3a5ad",m.horizontal?o.fillRect(p,M,g,_):o.fillRect(p,M,_,g),m.major&&(o.strokeStyle="#f5f5f4",o.lineWidth=Math.max(1,a*.25),o.setLineDash([a*3,a*3]),o.beginPath(),m.horizontal?(o.moveTo(c(m.from),l(m.at)),o.lineTo(c(m.to),l(m.at))):(o.moveTo(c(m.at),l(m.from)),o.lineTo(c(m.at),l(m.to))),o.stroke(),o.setLineDash([]))}const f="#f1eee8";o.lineCap="round";for(const[m,_]of[[5.2,"#ddd7cc"],[4,f]]){o.strokeStyle=_,o.lineWidth=a*m;for(const g of[...Ce.map(p=>p.door),[qt.x,qt.z0+2]])o.beginPath(),o.moveTo(c(0),l(0)),o.lineTo(c(g[0]),l(g[1])),o.stroke()}for(const m of Ce)o.fillStyle="#ddd7cc",o.fillRect(c(m.x-m.hx-3.6),l(m.z-m.hz-3.6),(m.hx+3.6)*2*a,(m.hz+3.6)*2*a),o.fillStyle=f,o.fillRect(c(m.x-m.hx-3),l(m.z-m.hz-3),(m.hx+3)*2*a,(m.hz+3)*2*a);o.fillStyle="#ddd7cc",o.beginPath(),o.arc(c(0),l(0),(Ti+.6)*a,0,Math.PI*2),o.fill(),o.fillStyle=f,o.beginPath(),o.arc(c(0),l(0),Ti*a,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(79, 70, 229, 0.35)",o.lineWidth=a*.35;for(const m of[Ti*.62,Ti-1.4])o.beginPath(),o.arc(c(0),l(0),m*a,0,Math.PI*2),o.stroke();o.fillStyle="rgba(79, 70, 229, 0.22)";for(let m=0;m<4;m++){const _=m*Math.PI/2,g=Ti-1.4;o.beginPath(),o.moveTo(c(Math.cos(_)*g),l(Math.sin(_)*g)),o.lineTo(c(Math.cos(_+.5)*5.5),l(Math.sin(_+.5)*5.5)),o.lineTo(c(Math.cos(_-.5)*5.5),l(Math.sin(_-.5)*5.5)),o.closePath(),o.fill()}return r}function HM(i,t){const n=new un(Wl*2,Wl*2,360,360);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,Mh(s.getX(a),s.getZ(a)));n.computeVertexNormals();const r=new Wn(Dd(i,2048));r.colorSpace=Ge,r.anisotropy=t;const o=new oe(n,new Xe({map:r}));return o.receiveShadow=!0,o.name="ground",o}const Wc=115;function VM(i,t,e){const n=new un(Wc*2,Wc*2,92,92);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,Zt(s.getX(a),s.getZ(a))+.05);n.computeVertexNormals();const r=new Wn(Dd(i,e,0,0,Wc));r.colorSpace=Ge,r.anisotropy=t;const o=new oe(n,new Xe({map:r,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return o.receiveShadow=!0,o.name="campus",o}function GM(i){const t=new it;t.name="buildings";const e=i.buildings.length,n=new mn(new Tt(1,1,1).translate(0,.5,0),we("#ffffff"),e),s=new mn(new Tt(1,1,1).translate(0,.5,0),we("#ffffff"),e),r=new ye,o=new ne;i.buildings.forEach((a,c)=>{r.makeScale(a.hx*2,a.height,a.hz*2).setPosition(a.x,a.base,a.z),n.setMatrixAt(c,r),o.set(BM[a.use]??"#f4f4f5"),n.setColorAt(c,o),r.makeScale(a.hx*2+.35,.35,a.hz*2+.35).setPosition(a.x,a.base+a.height,a.z),s.setMatrixAt(c,r),s.setColorAt(c,o.multiplyScalar(.86))});for(const a of[n,s])a.castShadow=!0,a.receiveShadow=!0,t.add(a);return t}function WM(i){const t=new it,e=i.trees,n=e.filter(m=>m.kind===0),s=e.filter(m=>m.kind===1),r=new mn(new Pt(.18,.26,1.4,5).translate(0,.7,0),we("#9a7458"),e.length),o=new mn(new _n(1.25,3,7).translate(0,2.7,0),we("#ffffff"),n.length),a=new mn(new qs(1.25,0).translate(0,2.3,0),we("#ffffff"),s.length),c=new ye,l=new gs,h=new N,u=new N,d=new ne,f=["#6fb36a","#5ea860","#86c27a","#4f9a5c","#9ccc7e"];e.forEach((m,_)=>{l.setFromAxisAngle(new N(0,1,0),(m.x*13+m.z*7)%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),r.setMatrixAt(_,c)}),n.forEach((m,_)=>{l.setFromAxisAngle(new N(0,1,0),m.x*5%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),o.setMatrixAt(_,c),o.setColorAt(_,d.set(f[_%f.length]))}),s.forEach((m,_)=>{l.setFromAxisAngle(new N(0,1,0),m.z*5%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.set(m.scale,m.scale*.9,m.scale)),a.setMatrixAt(_,c),a.setColorAt(_,d.set(f[(_+2)%f.length]))});for(const m of[r,o,a])m.castShadow=!0,m.receiveShadow=!0,t.add(m);return t}function XM(){const i=new it,t=new Xe({color:"#ffffff",flatShading:!0,transparent:!0,opacity:.94}),e=new qs(1,1);for(let n=0;n<16;n++){const s=new it,r=4+n%3;for(let c=0;c<r;c++){const l=new oe(e,t),h=5+(n*7+c*3)%5;l.scale.set(h*1.3,h*.75,h),l.position.set(c*6-r*3,c*5%3*1.5,c*7%5-2),s.add(l)}const o=n/16*Math.PI*2,a=140+n*53%260;s.position.set(Math.cos(o)*a,70+n*17%35,Math.sin(o)*a),i.add(s)}for(const n of[...i.children])Yt(n);return i.update=(n,s)=>{for(const r of i.children)r.position.x+=s*2.2,r.position.x>520&&(r.position.x=-520)},i}function $M(i){var s;const t=document.createElement("canvas");t.width=640,t.height=144;const e=new Wn(t);e.colorSpace=Ge,e.anisotropy=4;const n=()=>{const r=t.getContext("2d");r.clearRect(0,0,t.width,t.height),r.fillStyle="#ffffff",r.beginPath(),r.roundRect(4,4,t.width-8,t.height-8,30),r.fill(),r.lineWidth=6,r.strokeStyle="#e4e4e7",r.stroke(),r.fillStyle=Xl,r.beginPath(),r.arc(78,72,42,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.font="700 50px 'Pretendard Variable', Pretendard, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(i.no),78,75),r.fillStyle="#18181b",r.textAlign="left",r.font="800 60px 'Pretendard Variable', Pretendard, sans-serif",r.fillText(i.place.replace("언덕 위 ",""),140,76),e.needsUpdate=!0};return n(),(s=document.fonts)==null||s.ready.then(n).catch(()=>{}),e}function Do(i,t,e,n={}){const s=new oe(new un(7,1.575),new tn({map:$M(t),transparent:!0}));s.position.set(0,n.signY??4,(n.signZ??e)+.08),i.add(s),n.door&&(i.add(Qn(be(new Tt(2.4,2.8,.3),we(n.door),!1),0,1.4,e)),i.add(Qn(be(new Tt(3.2,.25,1.4),we("#d4d4d8"),!1),0,3,e+.6)));const r=new Xe({color:"#c7d2fe",emissive:"#818cf8",emissiveIntensity:.25});for(const o of n.windows??[])for(let a=-t.hx+1.8;a<=t.hx-1.8+.01;a+=2.6)Math.abs(a)<2.2&&o<5||i.add(Qn(be(new Tt(1.5,1.1,.2),r,!1),a,o,e))}function Eh(i,t,e="#f4f2fb"){return be(new Tt(i.hx*2,t,i.hz*2).translate(0,t/2,0),we(e))}function qM(i){const t=new it;t.add(Eh(i,9,"#383d52")),Do(t,i,i.hz,{door:"#a5b4fc",signY:3.9});const e=be(new Tt(i.hx*2+.1,1.6,i.hz*2+.1).translate(0,6.2,0),new Xe({color:"#6366f1",emissive:"#4f46e5",emissiveIntensity:.9}),!1);t.add(e);const n=be(new ee(2,12,8,0,Math.PI*2,0,Math.PI/2.4),we("#e4e4e7"));n.rotation.x=Math.PI*.75,n.position.set(i.hx-4,10.5,-i.hz+3),t.add(n),t.add(Qn(be(new Pt(.2,.2,2),we("#a1a1aa")),i.hx-4,9.8,-i.hz+3));const s=new it;s.position.set(-i.hx-7,0,6);const r=we("#e9d8b4");for(const[a,c,l,h]of[[12,.6,0,-4],[12,.6,0,4],[.6,8,-6,0],[.6,8,6,0]])s.add(Qn(be(new Tt(a,.9,c),r),l,.45,h));return s.add(Qn(be(new Tt(11.4,.1,7.4),we("#5b4636"),!1),0,.12,0)),["#ef4444","#f59e0b","#3b82f6","#10b981","#a855f7","#64748b"].forEach((a,c)=>{const l=be(new Pt(.32,.32,13,10),we(a));l.rotation.z=Math.PI/2,l.position.set(0,.45+c%2*.2,-3+c*1.2),s.add(l)}),t.add(s),Yt(t,{keep:[e,n]}),t.update=a=>{e.material.emissiveIntensity=.75+Math.sin(a*2.4)*.2,n.rotation.y=a*.4},t}function YM(i){const t=new it;t.add(Eh(i,6.5,"#f0fdf4")),Do(t,i,i.hz,{door:"#10b981",windows:[1.6,5.4]}),t.add(Qn(be(new Tt(i.hx*2+.6,.6,i.hz*2+.6),we("#d9d5ee")),0,6.8,0));const e=new it,n=new Xe({color:"#10b981",emissive:"#059669",emissiveIntensity:.35}),s=be(new Tt(1.2,3.2,.8),n);s.position.set(-1.1,1.4,0),s.rotation.z=Math.PI/4;const r=be(new Tt(1.2,6,.8),n);r.position.set(1.4,2.5,0),r.rotation.z=-Math.PI/6,e.add(s,r),e.position.set(0,7.2,0),t.add(e);const o=be(new Tt(2.6,.7,16),we("#3f3f46"));o.position.set(i.hx+3.4,.35,0),t.add(o);const a=[],c=new Pt(.9,.9,.9,6);for(let l=0;l<5;l++){const h=be(c,we("#f97316"));h.position.set(i.hx+3.4,1.2,-7+l*3.5),t.add(h),a.push(h)}return Yt(e),Yt(t,{keep:[e,...a]}),t.update=l=>{e.rotation.y=Math.sin(l*.8)*.4,a.forEach((h,u)=>{const d=((l*2.2+u*3.5)%17.5+17.5)%17.5-8.75;h.position.z=d;const f=d>0;h.rotation.z=f?0:.6,h.material.color.set(f?"#10b981":"#f97316")})},t}function jM(i){const t=new it;t.add(Eh(i,6,"#eef0f7")),Do(t,i,i.hz,{door:"#4f46e5",windows:[1.6]});const e=new Po([new pt(0,0),new pt(5,0),new pt(5,2.6)]),n=new Io(e,{depth:i.hz*2,bevelEnabled:!1}).translate(0,0,-i.hz);for(let l=0;l<4;l++)t.add(Qn(be(n,we("#c7cbe0")),-i.hx+l*5,6,0));const s=be(new Pt(1.1,1.4,9,10),we("#4f46e5"));s.position.set(i.hx-3,10,-i.hz+3),t.add(s),Yt(t);const r=["#818cf8","#a5b4fc","#6366f1","#c7d2fe"],o=14,a=new mn(new Tt(1.5,.18,1.5),we("#ffffff"),o);a.receiveShadow=!0,a.frustumCulled=!1;for(let l=0;l<o;l++)a.setColorAt(l,new ne(r[l%r.length]));t.add(a);const c=new gn;return t.update=l=>{for(let h=0;h<o;h++){const u=((l*.35+h/o)%1+1)%1;c.position.set(i.hx-3+Math.sin(h*2.1+u*3)*u*3,15+u*16,-i.hz+3+Math.cos(h*1.3)*u*3),c.rotation.set(u*2+h,u*3,0),c.scale.setScalar(1-u*.6),c.updateMatrix(),a.setMatrixAt(h,c.matrix)}a.instanceMatrix.needsUpdate=!0},t}function ZM(i){const t=new it;t.add(Qn(be(new Tt(i.hx*2+2,.8,i.hz*2+2),we("#e7e2d8")),0,.4,0)),t.add(Qn(be(new Tt(i.hx*2-3,6.5,i.hz*2-3),we("#faf7f0")),0,4,-.8)),Do(t,i,i.hz-2.3,{door:"#7c6a58",signY:4.6,signZ:i.hz});for(let c=0;c<6;c++){if(c===2||c===3)continue;const l=be(new Pt(.45,.5,6.2,10),we("#ffffff"));l.position.set(-i.hx+2+c*((i.hx*2-4)/5),3.9,i.hz-.6),t.add(l)}const e=be(new Pt(.01,i.hx+1.6,3,4,1).rotateY(Math.PI/4).scale(1,1,(i.hz+1.6)/(i.hx+1.6)),we("#d9d5ee"));e.position.set(0,8.5,0),t.add(e);const n=new it,s=new Xe({color:"#4f46e5",emissive:"#4338ca",emissiveIntensity:.25}),r=we("#a5b4fc"),o=we("#d4d4d8"),a=[[0,6,!0],[-2.6,3.6,!0],[2.6,3.6,!0],[-3.6,1.2,!1],[-1.6,1.2,!1],[1.6,1.2,!1],[3.6,1.2,!1]];for(const[c,l,h]of a)n.add(Qn(be(new Tt(h?1.6:1.1,.7,.7),h?s:r),c,l,0));for(const[c,l]of[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]){const h=new N(a[c][0],a[c][1],0),u=new N(a[l][0],a[l][1],0),d=h.distanceTo(u),f=be(new Pt(.08,.08,d,5),o,!1);f.position.copy(h.clone().add(u).multiplyScalar(.5)),f.quaternion.setFromUnitVectors(new N(0,1,0),u.clone().sub(h).normalize()),n.add(f)}return Yt(n),n.position.set(i.hx+5,.8,i.hz-1),t.add(n),Yt(t,{keep:[n]}),t.update=c=>{n.rotation.y=Math.sin(c*.5)*.6},t}function KM(i){const t=new it,e=be(new Pt(.7,1.3,16,10),we("#f4f2fb"));e.position.y=8,t.add(e);const n=be(new Pt(3.2,2.6,1.2,16),we("#4f46e5"));n.position.y=16.2,t.add(n);const s=be(new Xn(3.1,.12,6,24),we("#e4e4e7"));s.rotation.x=Math.PI/2,s.position.y=17.4,t.add(s);const r=be(new ee(1.7,16,12),new Xe({color:"#a5b4fc",wireframe:!1}));r.position.y=19;const o=new sd(new _0(new ee(1.75,10,8)),new ph({color:"#4338ca"}));r.add(o),t.add(r);const a=be(new Pt(.25,.35,2.2,8),we("#3f3f46"));a.rotation.z=Math.PI/2.6,a.position.set(-5,1.4,4);const c=new it;Do(c,i,0,{signY:2.6});for(const l of[-2.6,2.6])c.add(Qn(be(new Pt(.12,.12,2.2,6),we("#a1a1aa")),l,1.1,-.05));return c.position.set(-1.5,0,8.5),c.rotation.y=-Math.PI/4,t.add(c),t.add(a,Qn(be(new Pt(.08,.08,1.4,5),we("#71717a")),-5,.7,4)),Yt(t,{keep:[r]}),t.update=l=>{r.rotation.y=l*.5},t}function JM(){const i={twin:qM,qa:YM,api:jM,sql:ZM,map:KM};return Ce.map(t=>{const e=i[t.key](t);return e.position.set(t.x,Zt(t.x,t.z)-.15,t.z),t.key!=="map"&&t.z>0&&(e.rotation.y=Math.PI),e.name=`landmark-${t.key}`,e})}function QM(){const i=new it,t=Zt(0,0),e=be(new Pt(4.2,4.6,.8,24),we("#e7e2d8"));e.position.set(0,t+.4,0);const n=be(new Pt(3.7,3.7,.2,24),new Xe({color:"#8fd0ea"}),!1);n.position.set(0,t+.75,0);const s=new it,r=be(new ee(1.1,16,12),we(Xl));r.position.y=2.6;const o=be(new _n(.8,1.8,16).rotateX(Math.PI),we(Xl));o.position.y=1.4;const a=be(new ee(.42,12,8),we("#ffffff"),!1);a.position.set(0,2.6,.85),s.add(r,o,a),s.position.set(0,t+.6,0),i.add(e,n,s);for(let c=0;c<6;c++){const l=c/6*Math.PI*2,h=be(new Tt(2.6,.5,.9),we("#b08a6a"));h.position.set(Math.cos(l)*11,Zt(Math.cos(l)*11,Math.sin(l)*11)+.45,Math.sin(l)*11),h.rotation.y=-l+Math.PI/2,i.add(h)}return Yt(s),Yt(i,{keep:[s]}),i.update=c=>{s.position.y=t+.8+Math.sin(c*1.6)*.25,s.rotation.y=c*.6},i}function ty(i,t){const e=new Im;e.background=new ne("#d4eaf7"),e.fog=new uh("#d4eaf7",280,1e3);const n=new M0("#ffffff","#a9c99a",1.9);e.add(n);const s=new b0("#fff6e8",2.4);s.position.set(60,110,40),s.castShadow=!t.lowPower,s.shadow.mapSize.set(2048,2048);const r=s.shadow.camera;r.left=-70,r.right=70,r.top=70,r.bottom=-70,r.near=10,r.far=320,s.shadow.bias=-6e-4,s.shadow.normalBias=.04,e.add(s,s.target);const o=HM(i,t.anisotropy);e.add(o,VM(i,t.anisotropy,t.lowPower?1024:2048));const a=new oe(new un(6e3,6e3).rotateX(-Math.PI/2),new Fr({color:"#7cc6e2",shininess:80,specular:"#ffffff",transparent:!0,opacity:.82}));a.position.y=Fe,e.add(a),e.add(GM(i)),e.add(WM(i));const c=[],l=XM();e.add(l),c.push(l);const h=QM();e.add(h),c.push(h);for(const u of JM())u.name="landmark",e.add(u),c.push(u);return{scene:e,ground:o,sun:s,hemi:n,sea:a,animated:c}}const $l=8,ql=5.5,ey=.35,gi=535;function ny(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return Math.hypot(i-(e[0]+o*s),t-(e[1]+o*r))}function iy(i=20261218){const t=[],e=(x,T,v)=>t.push({x,z:T,hx:$l,hz:ql,facing:v,tint:t.length%3});for(const x of[-78,-52,-26,26,52,78])e(x,592,1);for(const x of[-78,-52,-26,26,52,78])e(x,618,-1);for(const x of[26,52,78])e(x,667,1);for(const x of[-52,-26,26,52,78])e(x,693,-1);e(-30,560,-1),e(30,560,-1);const n=[],s=(x,T,v)=>n.push({x:(x+T)/2,z:v,hx:(T-x)/2,hz:ey});for(const x of t){const T=x.z+x.facing*(x.hz+2.2);s(x.x-x.hx-1,x.x-2,T),s(x.x+2,x.x+x.hx+1,T),s(x.x-x.hx-1,x.x+x.hx+1,x.z-x.facing*(x.hz+1.5))}const r={x:0,z:gi,opening:3.2,width:9};s(r.width,50,gi),s(-50,-r.width,gi);const o=[{x:(r.opening+r.width)/2,z:gi,hx:(r.width-r.opening)/2,hz:1.2},{x:-(r.opening+r.width)/2,z:gi,hx:(r.width-r.opening)/2,hz:1.2}],a={x:-36,z:664,hx:4.5,hz:4.5},c=[{x:4.8,z:552},{x:-4.8,z:578},{x:39,z:608.5},{x:-39,z:601.5},{x:4.8,z:640},{x:-4.8,z:700},{x:39,z:676.5},{x:-4.8,z:735}],l=[{x:65,z:620,hx:2,hz:1.5},{x:-65,z:620,hx:2,hz:1.5},{x:65,z:594,hx:2,hz:1.5}],h=[{x:-13,z:526},{x:13,z:526},{x:fn.x-3,z:fn.z+2},{x:fn.x+3,z:fn.z-1},{x:fn.x,z:fn.z+4}],u={x:13,z:590},d={x:0,z:590,r:14},f=[{a:[0,528],b:[0,748],width:7},{a:[-96,605],b:[96,605],width:7},{a:[-40,680],b:[100,680],width:7},{a:[0,748],b:[fn.x,fn.z],width:4}],m=[...t.map(x=>({x:x.x,z:x.z,hx:x.hx+.5,hz:x.hz+.5})),...n,...o,a,...l,...c.map(x=>({x:x.x,z:x.z,hx:.25,hz:.25})),...h.map(x=>({x:x.x,z:x.z,hx:.2,hz:.2})),{x:u.x,z:u.z,hx:1,hz:1}],_=Ya(i+31),g=(x,T,v)=>qi(x,T)<4||Za(x,T)>-3||f.some(C=>ny(x,T,C.a,C.b)<C.width/2+v)||Math.hypot(x-d.x,T-d.z)<d.r+v||m.some(C=>Math.abs(x-C.x)<C.hx+v+1&&Math.abs(T-C.z)<C.hz+v+1)||Math.abs(x)<12&&T<gi+4,p=[],M=[];for(let x=0;x<700&&p.length<150;x++){const T=x%2===0,v=_()*Math.PI*2,C=T?Math.sqrt(_())*52:95+_()*55,L=T?fn.x+Math.cos(v)*C:Ln.x+Math.cos(v)*C,w=T?fn.z+Math.sin(v)*C:Ln.z+Math.sin(v)*C;g(L,w,1.5)||p.push({x:L,z:w,y:wo(L,w),scale:.8+_()*.6,kind:0})}const y=[[-80,645],[-45,648],[-82,684],[-62,686],[-30,648],[92,600],[-92,612],[96,686],[18,742],[-18,742],[44,640],[-44,632]];for(const[x,T]of y)g(x,T,.8)||M.push({x,z:T,y:wo(x,T),scale:.9+_()*.3,kind:1});return m.push(...[...p,...M].map(x=>({x:x.x,z:x.z,hx:.35*x.scale,hz:.35*x.scale}))),{houses:t,walls:n,gate:r,pavilion:a,lanterns:c,jars:l,sotdae:h,bigTree:u,yard:d,lanes:f,pines:p,cherries:M,colliders:m}}const zs=[{id:"guide",name:"안내 로봇 또롱",x:9,z:22,heading:Math.PI,look:6,lines:["어서 와요! 이 섬에는 프로젝트 건물 5곳이 있어요.","길바닥에 반짝이는 엽전 30개가 숨어 있어요. 🪙","스쿠터 옆에서 E 를 누르면 탈 수 있어요. 🛴","남쪽 산책로 끝 돌다리를 건너면 한옥 마을이에요."]},{id:"tile",name:"타일 공장 반장",x:-36,z:31,heading:Math.PI/2,look:5,lines:["타일 상자가 잔뜩 쌓였어요. 📦","옆의 노란 표시에서 E 를 누르면 배달 미션이 시작돼요.","언덕 위 전망대까지 90초! 스쿠터를 타면 금방이에요."]},{id:"qa",name:"검수 고양이 냥검",x:67,z:-31,heading:-Math.PI/2,look:3,lines:["큰일이에요, 도형이 꼬였어요! 🧩","주황색으로 빙글빙글 도는 도형 5개를 찾아 주세요.","미니맵의 노란 길을 따라가면 가장 가까운 곳이 보여요."]},{id:"fisher",name:"낚시 할아버지",x:11,z:388,heading:Math.PI/2,look:2,lines:["허허, 이 돌다리를 건너면 한옥 마을이라네.","마을 뒷산에는 솟대가 있지. 새가 마을을 지켜 준다네."]},{id:"gate",name:"문지기 달이",x:-8,z:550,heading:Math.PI,look:0,lines:["한옥 마을에 온 걸 환영해요! 🏯","해가 지면 청사초롱을 켜 줄래요? 옆의 표시에서 E 를 눌러요.","밤에는 등불 덕분에 길이 환하답니다. 🏮"]},{id:"poet",name:"정자 선비",x:-36,z:674,heading:0,look:1,lines:["연못에 연꽃이 피었구려. 🪷","정자에 앉아 바람을 맞으면 시가 절로 나온다오."]},{id:"kid",name:"마을 꼬마 별이",x:-9,z:597,heading:Math.PI/2,look:4,lines:["느티나무 아래에서 춤춰 볼래? 2번 키를 눌러 봐! 💃","1번 키를 누르면 손을 흔들 수 있어. 👋"]}],Ud=3.4;function sy(i,t){let e=null,n=Ud;for(const s of zs){const r=Math.hypot(s.x-i,s.z-t);r<n&&(e=s,n=r)}return e}function ry(i,t,e=!0){const n=i.trees.map(r=>({x:r.x,z:r.z,hx:.3*r.scale,hz:.3*r.scale})),s=e?zs.map(r=>({x:r.x,z:r.z,hx:.55,hz:.55})):[];return[...i.buildings,...Ce,...n,...t.colliders,...s]}function Su(i,t,e,n){const s=qi(i,t)>0||t>qt.z1,r=qi(e,n)>0||n>qt.z1;if(Math.abs(i-qt.x)<qt.half&&t>=qt.z0&&t<=qt.z1)return[[qt.x,r?gi+8:qt.z0-8],[e,n]];if(s===r)return[[e,n]];const a=s?[qt.x,gi+8]:[qt.x,qt.z0-8],c=s?[qt.x,qt.z0-8]:[qt.x,gi+8];return[a,c,[e,n]]}const po=205,oy="#3f4650",Th="#8a5a35",Nd="#f6f0e2",Ah="#cbbfa8";function ie(i,t={}){return new Xe({color:i,...t})}function Te(i,t,e=!0){const n=new oe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}const li=(i,t)=>wo(i,t);function ay(i,t){const e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d"),s=t/(po*2),r=l=>(l-Ln.x+po)*s,o=l=>(l-Ln.z+po)*s,a=l=>{n.beginPath();for(let h=0;h<=120;h++){const u=h/120*Math.PI*2,d=yh(u)-l,f=Ln.x+d*Math.cos(u),m=Ln.z-d*Math.sin(u);h===0?n.moveTo(r(f),o(m)):n.lineTo(r(f),o(m))}n.closePath()};n.fillStyle="#9ed8e6",n.fillRect(0,0,t,t),a(-10),n.fillStyle="#bfe6e6",n.fill(),a(0),n.fillStyle="#f1e3c2",n.fill(),a(9),n.fillStyle="#b9dc9c",n.fill();const c=n.createRadialGradient(r(fn.x),o(fn.z),0,r(fn.x),o(fn.z),70*s);c.addColorStop(0,"#86b978"),c.addColorStop(1,"rgba(134, 185, 120, 0)"),n.fillStyle=c,n.fillRect(0,0,t,t),n.lineCap="round";for(const[l,h]of[[1.4,"#cdb68e"],[0,"#e2cfa8"]]){n.strokeStyle=h;for(const u of i.lanes)n.lineWidth=(u.width+l)*s,n.beginPath(),n.moveTo(r(u.a[0]),o(u.a[1])),n.lineTo(r(u.b[0]),o(u.b[1])),n.stroke()}n.fillStyle="#e8d9b8";for(const l of i.houses)n.fillRect(r(l.x-l.hx-1),o(l.z-l.hz-1.5),(l.hx+1)*2*s,(l.hz+3.7)*s*2-4.4*s);n.fillStyle="#dcc79f",n.beginPath(),n.arc(r(i.yard.x),o(i.yard.z),i.yard.r*s,0,Math.PI*2),n.fill(),n.fillStyle="#a89c86",n.beginPath(),n.ellipse(r(Ue.x),o(Ue.z),(Ue.rx+1.2)*s,(Ue.rz+1.2)*s,0,0,Math.PI*2),n.fill(),n.fillStyle="#6fb7c4",n.beginPath(),n.ellipse(r(Ue.x),o(Ue.z),Ue.rx*s,Ue.rz*s,0,0,Math.PI*2),n.fill(),n.fillStyle="#d6cdbb";for(let l=520;l<534;l+=3)n.fillRect(r(-2.5),o(l),5*s,1.6*s);return e}function cy(i,t,e){const n=e?150:220,s=new un(po*2,po*2,n,n);s.rotateX(-Math.PI/2),s.translate(Ln.x,0,Ln.z);const r=s.attributes.position;for(let c=0;c<r.count;c++){const l=li(r.getX(c),r.getZ(c));r.setY(c,l<Fe?l-.3:l)}s.computeVertexNormals();const o=new Wn(ay(i,e?1024:2048));o.colorSpace=Ge,o.anisotropy=t;const a=new oe(s,new Xe({map:o}));return a.receiveShadow=!0,a.name="village-ground",a}function Ka(i,t,e){const r=new un(2,2,24,12),o=r.attributes.position;for(let a=0;a<o.count;a++){const c=o.getX(a),l=o.getY(a),h=1-Math.abs(l),u=1-.06*(1-c*c);let d=e*Math.pow(h,1.6)*u;const f=Math.max(0,Math.abs(c)-.72)/.28;d*=1-f*f*.55*h;const m=Math.pow(Math.abs(c),6)*.55+Math.pow(Math.abs(l),6)*.12*Math.pow(Math.abs(c),2);d+=m*e*.32,o.setXYZ(a,c*i,d,-l*t)}return r.computeVertexNormals(),r}function Rh(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#555c66",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=16){const s=t.createLinearGradient(n,0,n+16,0);s.addColorStop(0,"#3a4048"),s.addColorStop(.5,"#6b737e"),s.addColorStop(1,"#3a4048"),t.fillStyle=s,t.fillRect(n+1,0,14,128)}const e=new Wn(i);return e.colorSpace=Ge,e.wrapS=e.wrapT=_o,e.repeat.set(6,3),e}function ly(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle=Nd,t.fillRect(0,0,256,96),t.fillStyle=Th,t.fillRect(0,0,256,7),t.fillRect(0,89,256,7);for(const n of[0,62,125,188,250])t.fillRect(n,0,7,96);for(const n of[72,135,198]){t.fillStyle="#fbf4dc",t.fillRect(n,14,44,70),t.strokeStyle="#9a6a42",t.lineWidth=2,t.strokeRect(n,14,44,70),t.lineWidth=1.2;for(let s=n+7;s<n+44;s+=7.3)t.beginPath(),t.moveTo(s,14),t.lineTo(s,84),t.stroke();for(let s=22;s<84;s+=9)t.beginPath(),t.moveTo(n,s),t.lineTo(n+44,s),t.stroke()}const e=new Wn(i);return e.colorSpace=Ge,e}function hy(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle="#000000",t.fillRect(0,0,256,96),t.fillStyle="#ffffff";for(const n of[72,135,198])t.fillRect(n+2,16,40,66);const e=new Wn(i);return e.colorSpace=Ge,e}function fy(i){const t=new it;t.name="houses";const e=i.houses.length,n=$l*2-3,s=ql*2-3,r=ie("#ffffff",{map:ly(),emissiveMap:hy(),emissive:"#ffb347",emissiveIntensity:0}),o=new mn(new Tt(n+1.4,.9,s+1.4).translate(0,.45,0),ie(Ah),e),a=new mn(new Tt(n,2.6,s).translate(0,.9+1.3,0),r,e),c=ie("#ffffff",{map:Rh(),side:We}),l=new mn(Ka($l+.6,ql+.8,3.1).translate(0,3.35,0),c,e),h=new mn(new Tt(n-1,.45,.6).translate(0,3.35+3,0),ie("#2f343b"),e),u=new mn(new Pt(.2,.22,2.6,8).translate(0,.9+1.3,0),ie(Th),e*4),d=new ye,f=new ye,m=new ne,_=["#ffffff","#f4efe6","#ece6da"];i.houses.forEach((g,p)=>{const M=li(g.x,g.z)-.1;d.makeRotationY(g.facing===1?0:Math.PI).setPosition(g.x,M,g.z),o.setMatrixAt(p,d),a.setMatrixAt(p,d),a.setColorAt(p,m.set(_[g.tint])),l.setMatrixAt(p,d),l.setColorAt(p,m.set(g.tint===1?"#e2e6ea":"#ffffff")),h.setMatrixAt(p,d),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([y,x],T)=>{f.makeTranslation(y*(n/2+.5),0,x*(s/2+.5)),u.setMatrixAt(p*4+T,d.clone().multiply(f))})});for(const g of[o,a,l,h,u])g.castShadow=!0,g.receiveShadow=!0,t.add(g);return{group:t,windows:r}}function uy(i){const t=new it,e=i.walls.length,n=new mn(new Tt(1,1.25,1).translate(0,.62,0),ie("#d9cfbc"),e),s=new mn(new Tt(1,.3,1).translate(0,1.38,0),ie(oy),e),r=new ye;i.walls.forEach((o,a)=>{const c=Math.min(li(o.x-o.hx,o.z),li(o.x+o.hx,o.z),li(o.x,o.z))-.15;r.makeScale(o.hx*2,1,Math.max(.5,o.hz*2)).setPosition(o.x,c,o.z),n.setMatrixAt(a,r),r.makeScale(o.hx*2+.3,1,Math.max(.5,o.hz*2)+.5).setPosition(o.x,c,o.z),s.setMatrixAt(a,r)});for(const o of[n,s])o.castShadow=!0,o.receiveShadow=!0,t.add(o);return t}function dy(i){const t=new it,e=li(i.gate.x,i.gate.z),n=ie(Th);for(const c of[-1,1]){const l=Te(new Tt(.6,4.4,.6),n);l.position.set(c*(i.gate.opening+.3),2.2,0);const h=Te(new Tt(i.gate.width-i.gate.opening-.6,2.8,2),ie(Nd));h.position.set(c*((i.gate.width+i.gate.opening)/2+.3),1.4,0);const u=Te(new Tt(i.gate.opening-.3,3.2,.15),ie("#9b6b43"));u.position.set(c*(i.gate.opening+.25),1.6,1.2),u.rotation.y=c*1.4,u.position.x=c*(i.gate.opening+.05)-c*.1,t.add(l,h,u)}const s=Te(new Tt(i.gate.opening*2+1.6,.5,.7),n);s.position.y=4.2;const r=Te(Ka(i.gate.width+1.2,2.4,1.9),ie("#ffffff",{map:Rh(),side:We}));r.position.y=4.45;const o=Te(new Tt(2.4,.8,.12),ie("#1f2a44"));o.position.set(0,3.55,.42);const a=new oe(new un(2.2,.7),new tn({map:py("한옥 마을","#fcd34d","#1f2a44"),transparent:!0}));return a.position.set(0,3.55,.49),t.add(s,r,o,a),Yt(t),t.name="gate",t.position.set(i.gate.x,e-.05,i.gate.z),t}function py(i,t,e){const n=document.createElement("canvas");n.width=256,n.height=80;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,80),s.fillStyle=t,s.font='700 44px Pretendard, "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i,128,42);const r=new Wn(n);return r.colorSpace=Ge,r}function my(i){const t=new it,e=i.pavilion,n=li(e.x,e.z),s=Te(new Tt(e.hx*2,.4,e.hz*2),ie("#a87b52"));s.position.y=1;const r=Te(new Tt(e.hx*2+.6,.8,e.hz*2+.6),ie(Ah));r.position.y=.4,t.add(s,r);for(const l of[-1,1]){for(const u of[-1,1]){const d=Te(new Pt(.25,.28,3.4,10),ie("#b4432f"));d.position.set(l*(e.hx-.5),2.9,u*(e.hz-.5)),t.add(d)}const h=Te(new Tt(.15,.6,e.hz*2-1),ie("#b4432f"));h.position.set(l*(e.hx-.5),1.5,0),t.add(h)}const o=Te(new Tt(e.hx*2,.4,e.hz*2),ie("#2f6b5e"));o.position.y=4.6;const a=Te(Ka(e.hx+1.8,e.hz+1.8,2.8),ie("#ffffff",{map:Rh(),side:We}));a.position.y=4.8;const c=Te(new ee(.4,10,8),ie("#2f343b"));return c.position.y=7.6,t.add(o,a,c),Yt(t),t.name="pavilion",t.position.set(e.x,n-.05,e.z),t}function gy(){const i=new it,t=new oe(new Pi(1,40).rotateX(-Math.PI/2),new Fr({color:"#5fb2c2",shininess:90,specular:"#ffffff",transparent:!0,opacity:.88}));t.scale.set(Ue.rx+.2,1,Ue.rz+.2),t.position.set(Ue.x,li(Ue.x+Ue.rx+2,Ue.z)-.35,Ue.z),t.receiveShadow=!0,i.add(t);const e=new Pi(.8,10).rotateX(-Math.PI/2),n=ie("#3f9b4f",{side:We}),s=ie("#f9a8d4"),r=[];for(let a=0;a<16;a++){const c=a*2.4,l=.35+a*37%10/16,h=Ue.x+Math.cos(c)*Ue.rx*l*.85,u=Ue.z+Math.sin(c)*Ue.rz*l*.85;if(Za(h,u)<1.2)continue;const d=new oe(e,n);if(d.position.set(h,t.position.y+.03,u),d.scale.setScalar(.7+a%3*.25),i.add(d),a%3===0){const f=new oe(new qs(.32,0),s);f.position.set(h,t.position.y+.3,u),r.push(f),i.add(f)}}const o=new oe(new Xn(3.2,.5,6,18,Math.PI),ie("#d6cdbb"));return o.scale.set(1,.55,2.6),o.position.set(Ue.x,t.position.y-.1,Ue.z),o.castShadow=!0,i.add(o),Yt(i,{keep:r}),i.update=a=>r.forEach((c,l)=>c.position.y=t.position.y+.3+Math.sin(a*1.5+l)*.04),i}function _y(i){const t=new it,e=new ee(.55,12,10),n=new Pt(.32,.4,.14,12),s=ie("#6b3f22"),r=ie("#4a2a16");for(const o of i.jars){const a=li(o.x,o.z),c=Te(new Tt(o.hx*2,.35,o.hz*2),ie(Ah));c.position.set(o.x,a+.1,o.z),t.add(c);for(let l=0;l<5;l++){const h=[1,.8,1.15,.7,.9][l],u=o.x-o.hx+.6+l%3*((o.hx*2-1.2)/2),d=o.z+(l<3?-.5:.55),f=Te(e,s);f.scale.set(h,h*1.1,h),f.position.set(u,a+.3+.55*h,d);const m=Te(n,r);m.scale.setScalar(h),m.position.set(u,a+.3+1.15*h,d),t.add(f,m)}}return Yt(t)}function xy(i){const t=new it,e=[];for(const n of i.sotdae){const s=li(n.x,n.z),r=6+(n.x*7+n.z)%3,o=Te(new Pt(.1,.14,r,6),ie("#9a7b5c"));o.position.set(n.x,s+r/2,n.z);const a=new it,c=Te(new ks(.18,.5,4,8).rotateX(Math.PI/2),ie("#c9a77c")),l=Te(new ee(.17,8,6),ie("#c9a77c"));l.position.set(0,.12,.42);const h=Te(new _n(.06,.2,5).rotateX(Math.PI/2),ie("#e9b949"));h.position.set(0,.1,.6),a.add(c,l,h),a.position.set(n.x,s+r+.15,n.z),a.rotation.y=n.x*3%6.28,e.push(Yt(a)),t.add(o,a)}return Yt(t,{keep:e}),t.update=n=>e.forEach((s,r)=>s.rotation.z=Math.sin(n*.8+r)*.05),t}function vy(i){const t=new it,e=li(i.bigTree.x,i.bigTree.z),n=Te(new Pt(.7,1.1,5,8),ie("#7a5a3f"));n.position.y=2.5,t.add(n);const s=ie("#5f9f55",{flatShading:!0});s.name="big-tree-leaf";for(const[o,a,c,l]of[[0,7,0,4.2],[2.6,6,1.2,2.8],[-2.4,6.3,-1,3],[.6,8.6,-1.4,2.6],[-1,6,2.4,2.4]]){const h=Te(new qs(l,1),s);h.position.set(o,a,c),t.add(h)}const r=Te(new Xn(1.15,.08,5,18).rotateX(Math.PI/2),ie("#f5e7c6"));return r.position.y=2.2,t.add(r),Yt(t),t.position.set(i.bigTree.x,e-.1,i.bigTree.z),t}function My(i){const t=new it,e=new ye,n=new gs,s=new N,r=new N,o=new N(0,1,0),a=new mn(new Pt(.18,.3,3.4,6).translate(0,1.7,0),ie("#a4573a"),i.pines.length),c=[new mn(new _n(1.9,1.3,7).translate(.4,3.1,0),ie("#3d7a4a",{flatShading:!0}),i.pines.length),new mn(new _n(1.5,1.2,7).translate(-.3,4,.2),ie("#468a52",{flatShading:!0}),i.pines.length),new mn(new _n(1,1.1,7).translate(.1,4.8,0),ie("#52985c",{flatShading:!0}),i.pines.length)];i.pines.forEach((f,m)=>{n.setFromAxisAngle(o,(f.x*11+f.z*5)%6.28),e.compose(r.set(f.x,f.y-.1,f.z),n,s.setScalar(f.scale)),a.setMatrixAt(m,e);for(const _ of c)_.setMatrixAt(m,e)});const l=i.cherries,h=new mn(new Pt(.16,.24,2,6).translate(0,1,0),ie("#6e4b3a"),l.length),u=new mn(new qs(1.6,1).translate(0,2.9,0),ie("#ffffff",{flatShading:!0}),l.length*2),d=new ne;l.forEach((f,m)=>{n.setFromAxisAngle(o,f.z*3%6.28),e.compose(r.set(f.x,f.y-.1,f.z),n,s.setScalar(f.scale)),h.setMatrixAt(m,e),u.setMatrixAt(m*2,e),u.setColorAt(m*2,d.set("#f9c5d8")),e.compose(r.set(f.x+.9*f.scale,f.y+.5,f.z+.4),n,s.setScalar(f.scale*.65)),u.setMatrixAt(m*2+1,e),u.setColorAt(m*2+1,d.set("#fbd7e4"))});for(const f of[a,...c,h,u])f.castShadow=!0,f.receiveShadow=!0,t.add(f);return t}function yy(i){const t=new it,e=[],n=[],s=Ys(),r=new Pt(.1,.13,3.2,6),o=new Tt(.9,.1,.1),a=new Pt(.36,.36,.42,10),c=new Pt(.36,.3,.4,10),l=[],h=new it;for(const u of i.lanterns){const d=new it,f=li(u.x,u.z),m=Te(r,ie("#6b4a32"));m.position.y=1.6;const _=Te(o,ie("#6b4a32"));_.position.set(.4,3.1,0);const g=new it,p=ie("#d33a2c",{emissive:"#ff5a3c",emissiveIntensity:0}),M=ie("#2f5bb7",{emissive:"#5b8cff",emissiveIntensity:0});e.push(p,M);const y=Te(a,p,!1);y.position.y=.2;const x=Te(c,M,!1);x.position.y=-.2;const T=Te(new _n(.08,.35,5),ie("#f59e0b"),!1);T.position.y=-.58,T.rotation.x=Math.PI,g.add(y,x,T),g.position.set(.8,2.6,0);const v=new $s(new xs({map:s,color:"#ffb36b",transparent:!0,opacity:0,depthWrite:!1,blending:Ci}));v.scale.setScalar(4.5),v.position.set(.8,2.6,0),v.visible=!1,n.push(v),d.add(g,v),d.position.set(u.x,f-.05,u.z),d.rotation.y=u.x>0?0:Math.PI,l.push(g);const C=new it;C.add(m,_),C.position.copy(d.position),C.rotation.copy(d.rotation),h.add(C),t.add(d)}return t.add(Yt(h)),t.update=u=>l.forEach((d,f)=>d.rotation.z=Math.sin(u*1.2+f)*.06),{group:t,mats:e,glows:n}}function Ys(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Wn(i)}function Sy(){const i=new it,t=qt.z1-qt.z0,e=40,n=new un(qt.half*2,t,2,e);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let h=0;h<s.count;h++){const u=s.getZ(h)+qt.z0+t/2;s.setXYZ(h,s.getX(h)+qt.x,ao(u)+.02,u)}n.computeVertexNormals();const r=(()=>{const h=document.createElement("canvas");h.width=64,h.height=64;const u=h.getContext("2d");u.fillStyle="#d8cfbf",u.fillRect(0,0,64,64),u.strokeStyle="#b9ae99",u.lineWidth=2;for(let f=0;f<=64;f+=16)u.beginPath(),u.moveTo(0,f),u.lineTo(64,f),u.stroke();u.beginPath(),u.moveTo(32,0),u.lineTo(32,64),u.stroke();const d=new Wn(u.canvas);return d.colorSpace=Ge,d.wrapS=d.wrapT=_o,d.repeat.set(3,40),d})(),o=new oe(n,ie("#ffffff",{map:r}));o.receiveShadow=!0,o.name="bridge-deck",i.add(o);const a=n.clone();a.translate(0,-.9,0),i.add(new oe(a,ie("#a99f8d",{side:We})));const c=ie("#cfc5b2"),l=ie("#8c8170");for(const h of[-1,1])for(let u=0;u<e;u++){const d=qt.z0+u/e*t,f=qt.z0+(u+1)/e*t,m=ao(d),_=ao(f),g=Te(new Tt(.5,.9,f-d+.05),c);if(g.position.set(qt.x+h*(qt.half-.25),(m+_)/2+.45,(d+f)/2),g.rotation.x=-Math.atan2(_-m,f-d),i.add(g),u%4===0){const p=Te(new Tt(.75,1.5,.75),l);p.position.set(qt.x+h*(qt.half-.25),m+.75,d),i.add(p)}}for(let h=1;h<8;h++){const u=qt.z0+h/8*t,d=ao(u)-.9,f=d+4,m=Te(new Tt(qt.half*1.6,f,2.2),ie("#b7ad9a"));m.position.set(qt.x,d-f/2,u),i.add(m)}return Yt(i,{keep:[o]})}function by(){const i=new it,t=[],e=[[-28,455,.4,"#c2410c"],[-36,480,-.3,"#0e7490"],[30,470,2.6,"#a16207"],[44,448,2.9,"#be123c"],[-52,500,.9,"#4d7c0f"]];for(const[n,s,r,o]of e){const a=new it,c=Te(new Pt(1.2,.8,5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),ie(o));c.rotation.z=Math.PI,c.scale.set(1,.7,1);const l=Te(new Tt(2,.15,.6),ie("#e7d3b0"));l.position.y=.05;const h=Te(new Pt(.06,.06,3,5),ie("#6b4a32"));h.position.y=1.5;const u=Te(new un(1.4,2),ie("#fdf6e3",{side:We}));u.position.set(0,1.8,.7),u.rotation.y=Math.PI/2,a.add(c,l,h,u),Yt(a),a.position.set(n,Fe+.1,s),a.rotation.y=r,t.push(a),i.add(a)}return i.update=n=>t.forEach((s,r)=>{s.position.y=Fe+.1+Math.sin(n*1.3+r*1.7)*.12,s.rotation.z=Math.sin(n*1.1+r)*.05}),i}function wy(i,t){const e=new it;e.name="village";const n=cy(i,t.anisotropy,t.lowPower),s=fy(i),r=yy(i),o=gy(),a=xy(i),c=by();e.add(n,s.group,uy(i),dy(i),my(i),o,_y(i),a,vy(i),My(i),r.group,Sy(),c);const l=i.lanterns.map(()=>!1);let h=0;const u=d=>{const f=l[d]?.4+h*1.6:0;r.mats[d*2].emissiveIntensity=f,r.mats[d*2+1].emissiveIntensity=f*.8,r.glows[d].material.opacity=l[d]?h*.85:0,r.glows[d].visible=r.glows[d].material.opacity>.01};return{group:e,ground:n,animated:[o,a,c,r.group],setNight(d){h=d,s.windows.emissiveIntensity=d*1.2,l.forEach((f,m)=>u(m))},setLantern(d,f){l[d]=f,u(d)}}}const zd={hanbok:{top:"#fde68a",bottom:"#f472b6",accent:"#ef4444",skin:"#ffe4cf",hair:"#2b2118"},robot:{top:"#fafafa",bottom:"#d4d4d8",accent:"#4f46e5",skin:"#fafafa",hair:"#1e1b4b"},cat:{top:"#60a5fa",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#fdba74",hair:"#fdba74"}},Gn=[{kind:"hanbok",palette:{top:"#bbf7d0",bottom:"#1d4ed8",accent:"#7c3aed",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"hanbok",palette:{top:"#fbcfe8",bottom:"#7c3aed",accent:"#f59e0b",skin:"#f9d7bf",hair:"#3f2d20"}},{kind:"hanbok",palette:{top:"#ffffff",bottom:"#94a3b8",accent:"#0ea5e9",skin:"#f6d2b8",hair:"#d4d4d8"}},{kind:"cat",palette:{top:"#fca5a5",bottom:"#7f1d1d",accent:"#fef3c7",skin:"#e5e7eb",hair:"#e5e7eb"}},{kind:"cat",palette:{top:"#a7f3d0",bottom:"#065f46",accent:"#fde68a",skin:"#57534e",hair:"#57534e"}},{kind:"hanbok",palette:{top:"#fed7aa",bottom:"#15803d",accent:"#dc2626",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"robot",palette:{top:"#e0f2fe",bottom:"#bae6fd",accent:"#0d9488",skin:"#e0f2fe",hair:"#134e4a"}}],Ar={x:0,z:0,far:1/0};function Fd(i){const t=i.matrixWorld.elements;return Math.hypot(t[12]-Ar.x,t[14]-Ar.z)>Ar.far}const bu=new Map;function Od(i,t={}){const e=i+JSON.stringify(t);let n=bu.get(e);return n||(n=new Xe({color:i,...t}),bu.set(e,n)),n}function Ee(i,t,e=0,n=0,s=0,r){const o=new oe(i,Od(t,r));return o.position.set(e,n,s),o.castShadow=!0,o}const Ey=1.72,Mn=.62;function wu(i,t="#1f1a17",e="#fda4af"){for(const s of[-1,1]){const r=Ee(new ee(.09,10,8),t,s*.21,.04,Mn-.06);r.scale.set(1,1.25,.6);const o=Ee(new ee(.03,6,5),"#ffffff",s*.21+.03,.08,Mn-.01),a=Ee(new ee(.09,10,6),e,s*.36,-.12,Mn-.14);a.scale.set(1.3,.7,.4),i.add(r,o,a)}const n=Ee(new Xn(.06,.018,5,10,Math.PI),"#7c2d12",0,-.14,Mn-.03);n.rotation.z=Math.PI,i.add(n)}function Kn(i,t=zd[i]){const e=new it;e.kind=i;const n=new it,s=new it;s.position.y=Ey;const r=Ee(new ks(.36,.28,6,14),t.top,0,.98,0);n.add(r);const o=[-.17,.17].map(d=>{const f=new it;f.add(Ee(new ks(.12,.2,4,8),t.bottom,0,-.2,0));const m=Ee(new ee(.15,10,8),i==="robot"?t.accent:"#3f3f46",0,-.4,.05);return m.scale.set(1,.6,1.35),f.add(m),f.position.set(d,.62,0),f}),a=[-1,1].map(d=>{const f=new it;return f.add(Ee(new ks(.1,.26,4,8),t.top,0,-.2,0)),f.add(Ee(new ee(.11,8,6),t.skin,0,-.42,0)),f.position.set(d*.44,1.18,0),f});if(i==="hanbok"){const d=Ee(new Pt(.3,.55,.62,16),t.bottom,0,.62,0);n.add(d);const f=Ee(new Tt(.08,.34,.05),t.accent,.1,.98,.37);f.rotation.z=.25,n.add(f);const m=["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7"];a.forEach(x=>{m.forEach((T,v)=>x.add(Ee(new Pt(.112,.112,.055,10),T,0,-.08-v*.055,0)))});const _=Ee(new ee(Mn,22,18),t.skin),g=Ee(new ee(Mn+.03,22,14,0,Math.PI*2,0,Math.PI*.55),t.hair);g.rotation.x=-.25;const p=Ee(new ee(Mn+.035,18,8,-Math.PI*.42,Math.PI*.84,Math.PI*.18,Math.PI*.18),t.hair),M=Ee(new ks(.1,.4,4,8),t.hair,0,-.35,-.55);M.rotation.x=.4;const y=Ee(new Tt(.22,.1,.04),t.accent,0,-.62,-.66);s.add(_,g,p,M,y),wu(s)}else if(i==="robot"){const d=Ee(new Pt(.38,.38,.12,16),t.accent,0,.88,0),f=Ee(new Tt(.5,.45,.24),t.accent,0,1.05,-.42);n.add(d,f);const m=Ee(new ee(Mn,22,18),t.skin),_=Ee(new ee(Mn-.04,22,12,-Math.PI/2.4,Math.PI/1.2,Math.PI/3.4,Math.PI/3),t.hair);_.position.z=.08;const g=Od("#a5b4fc",{emissive:"#818cf8",emissiveIntensity:.9});for(const y of[-1,1]){const x=new oe(new ee(.09,10,8),g);x.position.set(y*.2,.04,Mn-.02),x.scale.set(1,1.3,.5),s.add(x)}const p=Ee(new Pt(.03,.03,.4,6),"#71717a",0,Mn+.15,0),M=Ee(new ee(.1,10,8),t.accent,0,Mn+.38,0,{emissive:t.accent,emissiveIntensity:.6});M.name="bulb";for(const y of[-1,1])s.add(Ee(new Pt(.12,.12,.1,12).rotateZ(Math.PI/2),t.accent,y*(Mn+.02),0,0));s.add(m,_,p,M)}else{const d=Ee(new Pt(.38,.4,.42,14),t.bottom,0,1,0),f=Ee(new Tt(.46,.36,.3),"#b45309",0,1.02,-.44),m=Ee(new Tt(.06,.8,.06),"#78350f",.1,1.05,.36);m.rotation.z=.6;const _=Ee(new Xn(.28,.07,6,12,Math.PI*1.2),t.skin,0,.75,-.42);_.rotation.y=Math.PI/2,_.name="tail",n.add(d,f,m,_);const g=Ee(new ee(Mn,22,18),t.skin);g.scale.set(1.06,.95,1);const p=Ee(new ee(.2,12,10),"#ffffff",0,-.16,Mn-.12);p.scale.set(1.3,.8,.8);const M=Ee(new ee(.05,8,6),"#f472b6",0,-.09,Mn+.02);for(const T of[-1,1]){const v=Ee(new _n(.18,.32,4),t.skin,T*.36,Mn-.02,0);v.rotation.z=-T*.35;const C=Ee(new _n(.1,.2,4),"#fda4af",T*.36,Mn-.04,.07);C.rotation.z=-T*.35,s.add(v,C)}const y=Ee(new ee(Mn+.03,20,10,0,Math.PI*2,0,Math.PI*.32),t.top),x=Ee(new Pt(.34,.34,.04,16,1,!1,-Math.PI/2,Math.PI),t.top,0,.44,.32);s.add(g,p,M,y,x),wu(s,"#1f1a17","#fecdd3")}const c=s.getObjectByName("bulb"),l=n.getObjectByName("tail"),h=`${i}|${Object.values(t).join()}`;Yt(n,{keep:l?[l]:[],key:`${h}|body`}),Yt(s,{keep:c?[c]:[],key:`${h}|head`}),o.forEach(d=>Yt(d,{key:`${h}|leg`})),a.forEach(d=>Yt(d,{key:`${h}|arm`})),n.add(s),e.head=s;const u=new it;return u.add(n,...o,...a),e.add(u),e.animate=(d,f)=>{if(u.visible=!Fd(e),!u.visible)return;const m=Math.min(1,f.speed/9),_=7+f.speed*.5;let g=f.grounded?Math.sin(d*_)*.75*m:.4,p=-g*.8,M=g*.8,y=0,x=0,T=f.grounded?Math.abs(Math.sin(d*_))*.1*m:0,v=0;f.riding?(g=0,o[0].rotation.x=o[1].rotation.x=-.25,p=M=-1.1,T=Math.sin(d*18)*.015*Math.min(1,f.speed/10)):(o[0].rotation.x=g,o[1].rotation.x=-g),f.emote===1&&f.speed<.5?(M=Math.PI*.95,x=-.35+Math.sin(d*10)*.35):f.emote===2&&f.speed<.5?(v=d*5,p=Math.PI*.85+Math.sin(d*8)*.3,M=Math.PI*.85-Math.sin(d*8)*.3,T=Math.abs(Math.sin(d*8))*.25):f.speed<.3&&f.grounded&&!f.riding&&(s.rotation.y=Math.sin(d*.7)*.35,T=Math.sin(d*2.2)*.025),(f.speed>=.3||f.emote)&&(s.rotation.y*=.85),a[0].rotation.x=p,a[1].rotation.x=M,a[0].rotation.z=y,a[1].rotation.z=x,n.position.y=T,u.rotation.y=v,s.rotation.z=f.grounded?Math.sin(d*_*.5)*.05*m:0;const C=f.landed<.18?Math.sin(f.landed/.18*Math.PI)*.22:0,L=f.grounded?0:.08;e.scale.set(1+C*.6,1-C+L,1+C*.6),c&&c.scale.setScalar(1+Math.sin(d*5)*.15),l&&(l.rotation.z=Math.sin(d*3)*.3)},e}const Si={max:30,accel:20,brake:42,drag:1.4,turn:2.3,radius:1.05,maxSlope:.9,reach:3.2};function Ty(i,t,e,n=0){return{id:i,x:t,z:e,y:Zt(t,e),heading:n,speed:0,bumped:!1}}function Ay(i,t,e,n){const s={...i,bumped:!1},r=Math.max(-1,Math.min(1,t.throttle));r>0?s.speed=s.speed<0?Xc(s.speed,0,Si.brake*e):Math.min(Si.max,s.speed+Si.accel*r*e):r<0?s.speed=s.speed>0?Xc(s.speed,0,Si.brake*e):Math.max(-7,s.speed+Si.accel*.6*r*e):s.speed=Xc(s.speed,0,(Si.drag+Math.abs(s.speed)*.05)*e*4);const o=Math.min(1,Math.abs(s.speed)/6)*Math.sign(s.speed);s.heading-=Math.max(-1,Math.min(1,t.steer))*Si.turn*o*e;const a=Math.sin(s.heading)*s.speed*e,c=Math.cos(s.heading)*s.speed*e,l=(h,u)=>{if(Eo(h,u,n,Si.radius))return!1;const d=Math.hypot(h-s.x,u-s.z),f=Zt(h,u)-Zt(s.x,s.z);return!(d>0&&f/d>Si.maxSlope)};return(a!==0||c!==0)&&(l(s.x+a,s.z+c)?(s.x+=a,s.z+=c):Math.abs(a)>Math.abs(c)*.35&&l(s.x+a,s.z)?(s.x+=a,s.speed*=.9):Math.abs(c)>Math.abs(a)*.35&&l(s.x,s.z+c)?(s.z+=c,s.speed*=.9):(s.speed*=-.25,s.bumped=!0)),s.y=Zt(s.x,s.z),s}function Xc(i,t,e){return i>t?Math.max(t,i-e):Math.min(t,i+e)}function Ry(i,t,e,n=Si.reach){let s=null,r=n;for(const o of i){const a=Math.hypot(o.x-t,o.z-e);a<r&&(s=o,r=a)}return s}function Cy(i,t){const e=Math.cos(i.heading),n=-Math.sin(i.heading);return[[i.x+e*1.8,i.z+n*1.8],[i.x-e*1.8,i.z-n*1.8],[i.x-Math.sin(i.heading)*2.2,i.z-Math.cos(i.heading)*2.2]].find(([r,o])=>!Eo(r,o,t))??[i.x,i.z]}const Py=[[-7,30,0],[-64,44,Math.PI/2],[44,-26,-Math.PI/2],[-10,560,Math.PI]],mo=30,Iy=1.7;function Ly(i,t,e=20261218){const n=Ya(e+101),s=[];for(let c=0;c<6;c++){const l=c/6*Math.PI*2+.3;s.push([Math.cos(l)*(Ti-3),Math.sin(l)*(Ti-3)])}for(const c of Ce){const[l,h]=c.door;s.push([l*.55,h*.55])}for(const c of[120,220,330])s.push([2.5,c]);for(const c of[.3,.55,.8])s.push([0,qt.z0+(qt.z1-qt.z0)*c]);const r=Ce.find(c=>c.key==="map");s.push([r.door[0]-6,r.door[1]+6]);for(const c of i.lanes)for(const l of[.2,.5,.85])s.push([c.a[0]+(c.b[0]-c.a[0])*l+1.5,c.a[1]+(c.b[1]-c.a[1])*l+1.5]);s.push([fn.x-6,fn.z-2]),s.push([i.yard.x-6,i.yard.z+6]);const o=[],a=(c,l)=>o.every(h=>Math.hypot(h.x-c,h.z-l)>6);for(const[c,l]of s){if(o.length>=mo)break;for(let h=0;h<24;h++){const u=h===0?0:1+h*.4,d=n()*Math.PI*2,f=c+Math.cos(d)*u,m=l+Math.sin(d)*u;if(t(f,m)&&a(f,m)){o.push({x:f,z:m});break}}}for(let c=0;o.length<mo&&c<4e3;c++){const l=c%3===0,h=n()*Math.PI*2,u=l?40+n()*100:150+n()*260,d=(l?Ln.x:0)+Math.cos(h)*u,f=(l?Ln.z:0)+Math.sin(h)*u;Rd(d,f)>6&&t(d,f)&&a(d,f)&&o.push({x:d,z:f})}return o}function Dy(i,t,e,n){const s=[];return i.forEach((r,o)=>{!t.has(o)&&Math.hypot(r.x-e,r.z-n)<Iy&&s.push(o)}),s}const Eu=Ce.find(i=>i.key==="api"),Tu=Ce.find(i=>i.key==="qa"),Uy=Ce.find(i=>i.key==="map"),Ny=Uy.door,kd=[[-120,20],[140,110],[-40,390],[88,640],[-70,718]],Zn=[{key:"delivery",emoji:"📦",title:"타일 배달",start:[Eu.door[0]+9,Eu.door[1]-2],brief:"타일 공장에서 지도 타일 상자를 받아 언덕 위 전망대까지 배달해요. 스쿠터를 타면 빨라요!",stars:[40,60],limit:90},{key:"errors",emoji:"🧩",title:"꼬인 도형 찾기",start:[Tu.door[0]+9,Tu.door[1]+1],brief:"섬 곳곳에 숨은 주황색 꼬인 도형 5개를 찾아 고쳐 주세요. 미니맵에 가장 가까운 곳이 보여요.",stars:[150,260]},{key:"lanterns",emoji:"🏮",title:"청사초롱 켜기",start:[6,546],brief:"해가 지면 한옥 마을에 청사초롱 8개를 켜 주세요. 등 가까이 가면 켜져요.",stars:[60,100]}],zy=3,Fy=2.6;function Oy(i,t){return{key:i,startedAt:t,done:new Set}}function Bd(i,t){return i==="delivery"?[Ny]:i==="errors"?kd:t.lanterns.map(e=>[e.x,e.z])}function ky(i,t){return t<=i.stars[0]?3:t<=i.stars[1]?2:1}function By(i,t,e,n,s){const r=Zn.find(l=>l.key===i.key),o=s-i.startedAt;if(r.limit&&o>r.limit)return{kind:"fail",key:i.key,reason:"시간이 다 됐어요"};const a=Bd(i.key,t);let c=!1;return a.forEach(([l,h],u)=>{!i.done.has(u)&&Math.hypot(l-e,h-n)<(i.key==="delivery"?5:Fy)&&(i.done.add(u),c=!0)}),i.done.size>=a.length?{kind:"success",key:i.key,seconds:o,stars:ky(r,o)}:c?{kind:"progress",key:i.key,done:i.done.size,total:a.length}:null}function Au(i,t,e,n){let s=null,r=1/0;return Bd(i.key,t).forEach((o,a)=>{if(i.done.has(a))return;const c=Math.hypot(o[0]-e,o[1]-n);c<r&&(s=o,r=c)}),s}function Hy(i,t){return Zn.find(e=>Math.hypot(e.start[0]-i,e.start[1]-t)<zy)??null}const ri=360;function $c(i){const t=(i/ri%1+1)%1,e=-Math.cos(t*Math.PI*2),n=Math.min(1,Math.max(0,(e+.15)/.75)),s=Math.min(1,Math.max(0,(.1-e)/.35)),r=Math.max(0,1-Math.abs(e-.05)/.3);return{phase:t,sun:n,night:s,dusk:r}}const Vy=ri*.36;function Gy(i){const t=ri*.8,n=Math.floor(i/ri)*ri+t;return n>i?n:n+ri}function ci(i,t={}){return new Xe({color:i,...t})}function An(i,t,e=!0){const n=new oe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function Wy(i="#4f46e5"){const t=new it,e=ci(i),n=ci("#5eead4"),s=ci("#27272a"),r=An(new Tt(.7,.18,2),e);r.position.y=.42;const o=An(new Tt(.6,.04,1.5),s);o.position.set(0,.53,-.1);const a=An(new Pt(.42,.42,.5,12,1,!0,-Math.PI/2,Math.PI).rotateZ(Math.PI/2),e);a.position.set(0,.36,-.85);const c=new it,l=An(new Pt(.07,.08,1.4,8),e);l.position.y=.95,l.rotation.x=-.18;const h=An(new Pt(.05,.05,1,8).rotateZ(Math.PI/2),s);h.position.set(0,1.62,.12);const u=ci("#fff7d6",{emissive:"#fff2b3",emissiveIntensity:.2}),d=An(new ee(.14,10,8),u,!1);d.position.set(0,1.25,.2);const f=An(new Tt(.55,.35,.4),n);f.position.set(0,1.18,.4),c.add(l,h,d,f),c.position.z=.85;const m=new Pt(.3,.3,.2,14).rotateZ(Math.PI/2),_=[.85,-.85].map(M=>{const y=new it;y.add(An(m,s)),y.position.set(0,.3,M);const x=An(new Pt(.12,.12,.22,8).rotateZ(Math.PI/2),n);return y.add(x),Yt(y)});Yt(c,{keep:[d]}),c.add(_[0]),_[0].position.set(0,.3,0);const g=new it;g.add(r,o,a),t.add(Yt(g),c,_[1]);const p=new $s(new xs({map:Ys(),color:"#fff1b8",transparent:!0,opacity:0,depthWrite:!1,blending:Ci}));return p.scale.setScalar(2.4),p.position.set(0,1.25,1.2),t.add(p),t.setSpeed=(M,y)=>{for(const x of _)x.rotation.x+=M*.05;c.rotation.y=-y*.35,t.rotation.z=-y*Math.min(1,Math.abs(M)/20)*.12},t.setHeadlight=M=>{u.emissiveIntensity=.2+M*1.5,p.material.opacity=M*.9,p.visible=M>.01},t}function Xy(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(54,50,6,64,64,64);e.addColorStop(0,"#fff3b0"),e.addColorStop(.6,"#f5c242"),e.addColorStop(1,"#b8860b"),t.fillStyle=e,t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#a16207",t.lineWidth=5,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.lineWidth=4,t.strokeRect(46,46,36,36),t.clearRect(50,50,28,28);for(const[s,r]of[[64,28],[100,64],[64,100],[28,64]])t.fillStyle="#b07d10",t.fillRect(s-5,r-5,10,10);const n=new Wn(i);return n.colorSpace=Ge,n}function $y(i){const t=Xy(),e=new Xe({map:t,alphaTest:.5,side:We,emissive:"#7a5600",emissiveIntensity:.35}),n=new mn(new un(1.1,1.1),e,i.length);n.castShadow=!0;const s=new ye,r=new gs,o=new N,a=new N,c=new N(0,1,0),l=i.map(d=>Zt(d.x,d.z)),h=new Map;let u=0;return{mesh:n,update(d,f){const m=d-u;u=d,i.forEach((_,g)=>{let p=1,M=0;if(f.has(g)){const y=h.get(g);y===void 0||y<=0?p=0:(h.set(g,y-m),p=y/.35,M=(1-p)*2.2)}r.setFromAxisAngle(c,d*2.4+g),s.compose(o.set(_.x,l[g]+1.1+Math.sin(d*2+g)*.15+M,_.z),r,a.setScalar(p)),n.setMatrixAt(g,s)}),n.instanceMatrix.needsUpdate=!0},pop(d){h.set(d,.35)}}}function qy(){const i=new it,t=[];for(const e of Zn){const n=Zt(...e.start),s=new oe(new Hr(1.6,2.2,32).rotateX(-Math.PI/2),new tn({color:"#facc15",transparent:!0,opacity:.85,depthWrite:!1}));s.position.set(e.start[0],n+.08,e.start[1]);const r=new $s(new xs({map:Yy(e.emoji),transparent:!0,depthWrite:!1}));r.scale.set(2.2,2.2,1),r.position.set(e.start[0],n+3.2,e.start[1]);const o=new oe(new Pt(1.6,1.6,6,20,1,!0),new tn({color:"#fde68a",transparent:!0,opacity:.18,side:We,depthWrite:!1}));o.position.set(e.start[0],n+3,e.start[1]),s.add(o),o.position.set(0,3,0),i.add(s,r),t.push({key:e.key,ring:s,badge:r,y:n})}return i.update=(e,n)=>{for(const s of t){const r=n===null;s.ring.visible=s.badge.visible=r,s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.y=s.y+3.2+Math.sin(e*2)*.25}},i}function Yy(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#facc15",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,64);const n=new Wn(t);return n.colorSpace=Ge,n}function jy(){const i=new it,t=new oe(new _n(.7,1.4,4).rotateX(Math.PI),new tn({color:"#facc15"})),e=new oe(new Pt(.5,.5,30,10,1,!0),new tn({color:"#fde047",transparent:!0,opacity:.22,side:We,depthWrite:!1}));return e.position.y=15,i.add(t,e),i.place=(n,s,r,o)=>{if(i.visible=r,!r)return;const a=Zt(n,s);i.position.set(n,a+4+Math.sin(o*3)*.3,s),t.rotation.y=o*2,e.position.y=11},i}function Zy(){const i=new it,t=ci("#f97316",{emissive:"#c2410c",emissiveIntensity:.5,flatShading:!0}),e=ci("#4f46e5",{emissive:"#312e81",emissiveIntensity:.4}),n=new it,s=kd.map(([r,o])=>{const a=Zt(r,o),c=An(new Pt(.08,.1,1.4,6),ci("#71717a"));c.position.set(r,a+.7,o);const l=An(new xh(.45,.16,60,8,2,3),t);l.position.set(r,a+2,o);const h=An(new Tt(.8,.8,.8),e);return h.position.set(r,a+2,o),h.visible=!1,n.add(c),i.add(l,h),{knot:l,cube:h,y:a}});return i.add(Yt(n)),i.update=(r,o,a)=>{s.forEach((c,l)=>{const h=o.has(l);c.knot.visible=!h,c.cube.visible=h,c.knot.rotation.set(r*1.7+l,r*2.3,0);const u=a&&!h?1.25+Math.sin(r*6)*.12:1;c.knot.scale.setScalar(u),c.cube.rotation.y=r*.8,c.knot.position.y=c.y+2+Math.sin(r*2+l)*.15})},i}function Ky(){const i=new it,t=An(new Tt(.75,.55,.75),ci("#d6a565")),e=An(new Tt(.77,.08,.2),ci("#4f46e5"));e.position.y=.24;const n=An(new Tt(.5,.06,.5),ci("#a5b4fc"));return n.position.y=.31,i.add(t,e,n),Yt(i)}function Jy(){const i=new it,t=Ys(),e=ci("#fef3c7",{emissive:"#ffd27a",emissiveIntensity:1}),n=[];for(let s=60;s<qt.z0-4;s+=34)for(const r of[-1,1]){const o=r*8.2,a=Zt(o,s),c=An(new Pt(.09,.12,4,6),ci("#3f3f46"));c.position.set(o,a+2,s);const l=An(new ee(.32,10,8),e,!1);l.position.set(o,a+4.1,s);const h=new $s(new xs({map:t,color:"#ffd27a",transparent:!0,opacity:0,depthWrite:!1,blending:Ci}));h.scale.setScalar(5),h.position.copy(l.position),n.push(h),i.add(c,l,h)}return Yt(i),i.setNight=s=>{e.emissiveIntensity=s*1.8;for(const r of n)r.material.opacity=s*.75,r.visible=s>.01},i}const Ru=[0,-8],Qy=[18,384],go=[[-120,320],[-80,260],[-40,360],[-20,240],[20,300],[60,340],[100,280]],t1=[-100,468],e1=[-100,447],qc=[-60,649],Rr=[0,1,2,3,4,5].map(i=>[-76+i*3,640]),n1=[-68,631.5],Ra=[-55,634],Yl=[2.5,450],i1=[30,gi+12.5],s1=[30,gi+15.5],r1=[Tn.x,412],o1=[Tn.x,Tn.z1+5],os=[[-12,589],[-7,580],[8,580],[9,599],[-2,600]],jl=[-9,594.5],Hd=[-22,768],Mr=[62,784],a1=[qt.x,470],ka=[0,586],Cr=[0,545],Xi=[{key:"creation",no:0,emoji:"✨",title:"처음 이레",motif:"창세기 1장",time:"night",start:Ru,intro:"아무것도 없는 깜깜한 밤. 분수 앞에서 E를 일곱 번 눌러 하루씩 채워 보세요.",outro:"보기에 참 좋았어요. 일곱째 날에는 모두 쉬었어요.",steps:[{targets:[0,1,2,3,4,5,6].map(()=>Ru),reach:3,act:"✨ 다음 날",hint:"분수 앞에서 하루씩 채워요",each:"create",effect:"rest"}]},{key:"noah",no:1,emoji:"🌈",title:"노아의 방주",motif:"창세기 6~9장",time:"any",start:Qy,intro:"하늘이 어두워지고 비가 오기 시작해요. 섬 곳곳의 동물을 한 쌍씩 찾아 서쪽 바닷가의 큰 배로 데려가요.",outro:"비가 그치고 하늘에 무지개가 떴어요. 다시는 물로 땅을 덮지 않겠다는 약속이에요.",steps:[{targets:go,reach:3.5,hint:"동물을 한 쌍씩 찾아요",each:"gather"},{targets:[e1],reach:4,act:"🚪 방주에 태우기",hint:"서쪽 바닷가의 방주로 데려가요",effect:"rainbow"}]},{key:"sea",no:2,emoji:"🌊",title:"홍해를 건너다",motif:"출애굽기 14장",time:"any",start:[Tn.x,394],intro:"앞은 바다, 뒤로는 쫓아오는 사람들. 바닷가 끝에서 지팡이를 높이 들어 보세요.",outro:"모두 마른 땅을 밟고 건넜어요. 뒤에서 바다가 다시 닫혀요.",steps:[{targets:[r1],reach:3,act:"🪄 지팡이 들기",hint:"바닷가 끝에서 지팡이를 들어요",effect:"sea-open"},{targets:[o1],reach:4,hint:"갈라진 바닷길로 건너편 마을까지",effect:"sea-close"}]},{key:"cana",no:3,emoji:"🫙",title:"가나의 혼인잔치",motif:"요한복음 2장",time:"any",start:[-52,645],intro:"연못가에서 혼례 잔치가 한창인데 마실 것이 떨어졌어요. 연못에서 물을 길어 돌항아리 여섯 개를 채워요.",outro:'잔치를 맡은 이가 놀라요. "가장 좋은 것을 이제야 내놓다니!"',steps:[{targets:[qc],reach:2.6,act:"🪣 물 긷기",hint:"연못에서 물을 길어요",effect:"draw"},{targets:Rr.slice(0,2),reach:1.9,act:"🫙 물 붓기",hint:"항아리에 물을 부어요",each:"pour"},{targets:[qc],reach:2.6,act:"🪣 물 긷기",hint:"연못에서 물을 더 길어요",effect:"draw"},{targets:Rr.slice(2,4),reach:1.9,act:"🫙 물 붓기",hint:"항아리에 물을 부어요",each:"pour"},{targets:[qc],reach:2.6,act:"🪣 물 긷기",hint:"마지막으로 물을 길어요",effect:"draw"},{targets:Rr.slice(4,6),reach:1.9,act:"🫙 물 붓기",hint:"항아리를 가득 채워요",each:"pour",effect:"wine"},{targets:[Ra],reach:2.8,act:"🍷 맛보게 하기",hint:"잔치를 맡은 이에게 한 잔 떠다 줘요",effect:"wedding"}]},{key:"bread",no:4,emoji:"🍞",title:"오병이어",motif:"요한복음 6장",time:"any",start:[-6,584],intro:"마당에 배고픈 이웃이 가득해요. 꼬마 별이가 도시락을 내밀어요. 떡 다섯 개와 물고기 두 마리.",outro:"모두 배불리 먹고도 열두 바구니가 남았어요.",steps:[{targets:os,reach:2.6,act:"🍞 나누기",hint:"돗자리마다 떡과 물고기를 나눠요",each:"share"},{targets:[jl],reach:3,act:"🧺 남은 것 모으기",hint:"별이에게 돌아가 남은 것을 모아요",effect:"baskets"}]},{key:"samaritan",no:5,emoji:"🫏",title:"선한 사마리아인",motif:"누가복음 10장",time:"dusk",start:[-8,386],intro:"해 질 녘 돌다리 위에 다친 나그네가 쓰러져 있어요. 먼저 지나간 두 사람은 못 본 척 건너갔어요. 나귀와 함께 가 볼까요?",outro:'주막 주인에게 엽전 두 닢을 맡겼어요. "모자라면 돌아올 때 더 갚을게요."',steps:[{targets:[Yl],reach:2.8,act:"🩹 상처 싸매기",hint:"돌다리 위 나그네에게 가요",effect:"bandage"},{targets:[Yl],reach:2.8,act:"🫏 나귀에 태우기",hint:"나그네를 나귀에 태워요",effect:"mount"},{targets:[i1],reach:2.8,act:"🪙 주막에 맡기기",hint:"천천히 걸어 대문 안 주막까지",effect:"inn"}]},{key:"sheep",no:6,emoji:"🐑",title:"잃은 양 한 마리",motif:"누가복음 15장",time:"night",start:[-7,744],intro:"우리에 양이 아흔아홉 마리. 한 마리가 보이지 않아요. 등불을 들고 울음소리를 따라가 보세요.",outro:"한 마리를 찾았어요. 온 마을이 함께 기뻐해요.",steps:[{targets:[Mr],reach:3,hidden:!0,hint:"메에 소리가 커지는 쪽으로",effect:"carry"},{targets:[Hd],reach:4.5,hint:"양을 안고 우리로 돌아가요",effect:"fold"}]},{key:"home",no:7,emoji:"🏮",title:"돌아온 아들",motif:"누가복음 15장",time:"before-dawn",start:[-3,300],intro:"멀리 떠났던 아들이 집으로 돌아가요. 무슨 말을 해야 할지 몰라 걸음이 무거워요.",outro:"아버지는 아무것도 묻지 않고 잔치를 열었어요.",steps:[{targets:[a1],reach:6,hint:"돌다리를 건너 집으로",effect:"father-run"},{targets:["father"],reach:2.6,hint:"아버지가 달려와요",effect:"embrace"},{targets:[ka],reach:4,hint:"아버지와 함께 마당으로",effect:"feast"}]}],c1=[14.6,598],yr=[13,592.4],Ca=[[15.1,1.5,590.6],[11.2,3,591.2],[13.2,4.6,593.6]],gr=[26,602.4],Bs=[[12.5,602.6],[16,602.9],[19.5,602.6],[31.5,602.8]],Zl=[-127.5,668],ls=[-240,668],Kl=[-172,668],co=[163,668],l1=[235,668],Ch=[[410,671.5],[420,664.5],[430,671.5]],Vd=[436,668],lo=[72,680],wi=[{key:"zacchaeus",no:9,emoji:"🌳",title:"삭개오",motif:"누가복음 19장",time:"dusk",extra:!0,start:[15,578],intro:"귀한 손님이 등불 행렬과 함께 마을을 지나간대요. 키 작은 삭개오도 꼭 보고 싶어요.",outro:"가진 것을 나누고, 속여 받은 것은 네 배로 갚았어요. 온 집에 웃음이 돌아왔어요.",steps:[{targets:[c1],reach:2.4,hint:"구경꾼들 뒤로 가 봐요",effect:"blocked"},{targets:[yr,yr,yr],reach:4,act:"🌳 가지 딛고 오르기",hint:"느티나무에 올라가요",each:"climb",effect:"see"},{targets:[yr],reach:4,act:"👇 내려가기",hint:"행렬이 나무 아래 멈췄어요",effect:"down"},{targets:[gr],reach:2.8,act:"🚪 집으로 모시기",hint:"손님을 집으로 모셔요",effect:"welcome"},{targets:Bs,reach:2,act:"🪙 네 배로 갚기",hint:"이웃에게 엽전을 돌려줘요",each:"repay",effect:"fourfold"}]},{key:"water",no:10,emoji:"🌊",title:"물 위를 걷다",motif:"마태복음 14장",time:"night",extra:!0,start:[-116,668],intro:"바람 부는 밤, 배를 타고 호수로 나가요. 저 멀리 물 위에 빛이 보여요.",outro:"바람이 멎고 물결이 잔잔해졌어요. 모두 무사히 뭍으로 돌아왔어요.",steps:[{targets:[Zl],reach:3,act:"⛵ 배에 타기",hint:"서쪽 바닷가의 배로 가요",effect:"sail"},{targets:[ls],reach:4,hint:"불빛을 바라보며 물 위를 걸어요",effect:"calm",zone:"water"},{targets:[Kl],reach:5,act:"⛵ 배에 오르기",hint:"바람이 멎었어요. 함께 배로 돌아가요",effect:"ashore",zone:"water"}]},{key:"jonah",no:11,emoji:"🐋",title:"요나와 큰 물고기",motif:"요나 1~3장",time:"any",extra:!0,start:[150,668],intro:"가라는 곳 말고 반대쪽으로 가는 배를 탔어요. 그런데 하늘이 심상치 않아요.",outro:"도시 사람들이 귀를 기울이고 마음을 돌이켰어요. 멀리 돌아왔지만 늦지 않았어요.",steps:[{targets:[co],reach:3,act:"⛵ 배에 타기",hint:"동쪽 바닷가의 배로 가요",effect:"storm"},{targets:[l1],reach:2.6,act:"🐋 물고기 입속으로",hint:"폭풍이 몰아쳐요! 뱃머리로 가요",effect:"swallow",zone:"ship"},{targets:Ch,reach:2.4,act:"🏮 등불 켜기",hint:"깜깜한 뱃속, 하루에 하나씩 등불을 켜요",each:"lamp",effect:"three-days",zone:"belly"},{targets:[Vd],reach:2.8,act:"🙏 마음 돌이키기",hint:"가장 안쪽 빛으로 가요",effect:"spit",zone:"belly"},{targets:[lo],reach:4,hint:"이번에는 가라는 도시로 걸어가요",effect:"city"}]}],Ph=[...Xi,...wi],h1=3;function rs(i){return i.extra?"덧붙인 이야기":i.no===0?"여는 장":`${i.no}장`}function jn(i){return Ph.find(t=>t.key===i)}function Ih(i,t){if(wi.some(n=>n.key===i))return!0;const e=Xi.findIndex(n=>n.key===i);return Xi.slice(0,e).every(n=>t.includes(n.key))}function Jl(i){var t;return((t=Xi.find(e=>!i.includes(e.key)))==null?void 0:t.key)??null}function va(i){const t=s=>{const r=s.filter(o=>Ih(o.key,i)&&!i.includes(o.key));return(r.length?r:s).map(o=>o.key)},e=wi.some(s=>!i.includes(s.key)),n=!e&&Jl(i)===null;return new Set([...t(Xi),...e||n?t(wi):[]])}function f1(i,t,e){return Ph.find(n=>Ih(n.key,e)&&Math.hypot(n.start[0]-i,n.start[1]-t)<h1)??null}function u1(i,t){return{key:i,startedAt:t,step:0,done:new Set}}function Sr(i){return jn(i.key).steps[i.step]}function d1(i,t,e,n,s){const r=jn(i.key),o=r.steps[i.step];if(o.act&&!s.act)return null;let a=!1,c;if(o.targets.forEach((u,d)=>{if(a&&o.act||i.done.has(d))return;const f=u==="father"?s.father:u;f&&Math.hypot(f[0]-t,f[1]-e)<o.reach&&(i.done.add(d),a=!0,c=u==="father"?void 0:u)}),!a)return null;const l=o.targets.length;if(i.done.size<l)return{kind:"step",key:i.key,step:i.step,effect:o.each,done:i.done.size,total:l,at:c};if(i.step===r.steps.length-1)return{kind:"done",key:i.key,seconds:n-i.startedAt,effect:o.effect??o.each,at:c};const h={kind:"step",key:i.key,step:i.step,effect:o.effect??o.each,done:l,total:l,at:c};return i.step+=1,i.done=new Set,h}function Cu(i,t,e){const n=Sr(i);let s=null,r=1/0;return n.targets.forEach((o,a)=>{if(i.done.has(a)||o==="father")return;const c=t===void 0||e===void 0?a:Math.hypot(o[0]-t,o[1]-e);c<r&&(s=o,r=c)}),s}function p1(i,t,e){const n=Sr(i);return n.act&&n.targets.some((r,o)=>!i.done.has(o)&&r!=="father"&&Math.hypot(r[0]-t,r[1]-e)<n.reach)?n.act:null}function Pu(i){return Math.min(1,Math.max(0,1-i/120))}const m1=11;function Iu(i,t,e,n=m1){const s=t[0]-i[0],r=t[1]-i[1],o=Math.hypot(s,r),a=1.6;if(o<=a)return i;const c=Math.min(o-a,n*e);return[i[0]+s/o*c,i[1]+r/o*c]}function Lu(i,t,e=2.4){const n=[];let s=t;for(const r of i){const o=r[0]-s[0],a=r[1]-s[1],c=Math.hypot(o,a),l=c>e?[s[0]+o/c*e,s[1]+a/c*e]:r;n.push(l),s=l}return n}function Ma(i,t,e){const s=Math.floor(i/e)*e+t*e;return s>i?s:s+e}function Pa(i,t){return Math.atan2(i[0]-t[0],i[1]-t[1])}function g1(i,t,e){const n=i-Pa(t,e);return Math.abs(Math.atan2(Math.sin(n),Math.cos(n)))}const Gd=.78;function _1(i,t,e,n=Gd){const s=t>n?i+e/3.2:i-e/1.6;return Math.min(1,Math.max(0,s))}function x1(i){const t=(i%8-4)/2.2;return t<=0||t>=1?0:(Math.floor(i/8)%2?-1:1)*.6*Math.sin(Math.PI*t)}function wt(i,t={}){return new Xe({color:i,...t})}function ot(i,t,e=!0){const n=new oe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}const To=i=>i*i*(3-2*i);function v1(){const i=new it,t=Tn.z1-Tn.z0+8,e=(Tn.z0+Tn.z1)/2,n=new it;n.add(ot(new un(Tn.half*2+1.5,t).rotateX(-Math.PI/2),wt("#cdb98f"),!1)),n.position.set(Tn.x,Ad+.02,e);for(let f=0;f<18;f++){const m=ot(new un(Tn.half*2,.5).rotateX(-Math.PI/2),wt("#b59f74"),!1);m.position.set(0,.01,-t/2+(f+.5)*(t/18)),n.add(m)}Yt(n);const s=7,r=new Fr({color:"#1f6fae",transparent:!0,opacity:.82,shininess:90,specular:"#bfe6ff"}),o=new Fr({color:"#4fa3d9",transparent:!0,opacity:.85,shininess:60}),a=[-1,1].map(f=>{const m=new it,_=ot(new Tt(3,s,t).translate(0,s/2,0),r,!1),g=ot(new Tt(3.1,.25,t).translate(0,s,0),o,!1),p=ot(new Tt(.35,.4,t).translate(-f*1.45,s+.05,0),wt("#f0f9ff"),!1);return m.add(p),m.add(_,g),Yt(m),m.position.set(Tn.x+f*(Tn.half+1.6),Fe,e),m}),c=wt("#f59e0b"),l=Array.from({length:12},(f,m)=>{const _=ot(new _n(.35,1.1,6).rotateX(Math.PI/2),m%3?c:wt("#f472b6"),!1);return a[m%2].add(_),{f:_,z:-t/2+m*37%100/100*t,y:1.5+m%4*1.2,speed:2+m%5}});i.add(n,...a);let h=0,u=0;const d=()=>{const f=To(u);for(const m of a)m.scale.y=Math.max(.001,f);n.scale.x=Math.max(.001,f),i.visible=u>.002};return d(),i.setOpen=f=>h=f?1:0,i.update=(f,m)=>{if(u!==h&&(u=h>u?Math.min(1,u+m/2.4):Math.max(0,u-m/1.6),d()),!!i.visible)for(const _ of l)_.z+=_.speed*m,_.z>t/2&&(_.z=-t/2),_.f.position.set(Math.sin(f+_.y)*.6,_.y,_.z)},i}function Wd(){const i=new it,t=ot(new Pt(.42,.3,.4,12,1,!0),wt("#a16207",{side:We}));t.position.y=.2;const e=ot(new Xn(.42,.05,6,16).rotateX(Math.PI/2),wt("#854d0e"));e.position.y=.4;const n=ot(new ee(.36,10,6,0,Math.PI*2,0,Math.PI/2),wt("#fef3c7"));return n.position.y=.3,n.scale.y=.5,i.add(t,e,n),Yt(i,{key:"basket"})}function M1(){const i=Wd();return i.scale.setScalar(.8),i}function y1(){const i=new it,t=[],e=[],n=new it;os.forEach(([o,a],c)=>{const l=Zt(o,a),h=ot(new Tt(3.4,.06,2.4),wt("#e3cf98"));h.position.set(o,l+.03,a);const u=ot(new Tt(3.5,.05,2.5),wt("#b45309"),!1);u.position.set(o,l+.01,a),n.add(u,h);for(const p of[-1,1]){const M=Gn[(c*2+(p>0?1:0))%Gn.length],y=Kn(M.kind,M.palette);y.scale.setScalar(.85),y.position.set(o+p*1.05,l-.25,a),y.rotation.y=p>0?-Math.PI/2:Math.PI/2,i.add(y),e.push({c:y,i:c})}const d=new it,f=ot(new Pt(.45,.45,.06,14),wt("#fafaf9")),m=ot(new Tt(.5,.16,.3),wt("#f5f5f4"));m.position.y=.11;const _=ot(new Pt(.4,.4,.05,14),wt("#e7e5e4"));_.position.set(.7,0,.2);const g=ot(new _n(.15,.6,6).rotateZ(Math.PI/2),wt("#d97706"));g.position.set(.7,.1,.2),d.add(f,m,_,g),Yt(d,{key:"meal"}),d.position.set(o-.2,l+.08,a),d.visible=!1,i.add(d),t.push(d)}),i.add(Yt(n));const s=new it;for(let o=0;o<12;o++){const a=Math.PI*.15+o/11*Math.PI*.7,c=Wd(),l=jl[0]-3.2*Math.cos(a)-1.5,h=jl[1]-3.2*Math.sin(a)+1.5;c.position.set(l,Zt(l,h),h),s.add(c)}Yt(s),s.visible=!1,i.add(s);const r=new Set;return i.setShared=(o,a)=>{t[o].visible=a,a?r.add(o):r.delete(o)},i.setBaskets=o=>s.visible=o,i.update=o=>{e.forEach(({c:a,i:c},l)=>a.animate(o+l*.9,{speed:0,grounded:!0,emote:r.has(c)&&Math.sin(o*.7+l)>.6?1:0,riding:!1,landed:9}))},i}function Du(){const i=new it,t=wt("#f5f5f4"),e=wt("#3f3f46");for(const[s,r,o,a]of[[0,.75,0,.55],[.3,.8,.3,.38],[-.3,.8,.3,.38],[.28,.78,-.32,.38],[-.28,.78,-.32,.38],[0,1.08,0,.4]]){const c=ot(new ee(a,10,8),t);c.position.set(s,r,o),i.add(c)}const n=ot(new ee(.26,10,8),e);n.position.set(0,.95,.62),n.scale.set(.9,1,1.2);for(const s of[-1,1]){const r=ot(new ee(.1,6,4),e);r.position.set(s*.24,1.02,.56),r.scale.set(1.6,.6,.8),i.add(r)}for(const[s,r]of[[.25,.3],[-.25,.3],[.25,-.3],[-.25,-.3]]){const o=ot(new Pt(.07,.07,.45,6),e);o.position.set(s,.22,r),i.add(o)}return Yt(i,{key:"flock-sheep"}),i.add(n),i}function S1(){const i=new it,[t,e]=Hd,n=Zt(t,e),s=wt("#8b5e34"),r=6.5;for(let c=0;c<18;c++){const l=c/18*Math.PI*2;if(c===16)continue;const h=t+Math.cos(l)*r,u=e+Math.sin(l)*r,d=ot(new Pt(.12,.14,1.4,6),s);if(d.position.set(h,Zt(h,u)+.7,u),i.add(d),c===15)continue;const f=(c+1)%18/18*Math.PI*2,m=t+Math.cos(f)*r,_=e+Math.sin(f)*r;for(const g of[.55,1.05]){const p=ot(new Tt(.08,.1,Math.hypot(m-h,_-u)),s);p.position.set((h+m)/2,(Zt(h,u)+Zt(m,_))/2+g,(u+_)/2),p.lookAt(m,p.position.y,_),i.add(p)}}Yt(i);const o=[];for(let c=0;c<14;c++){const l=Du(),h=c*2.4,u=1.2+c%4*1.1;l.position.set(t+Math.cos(h)*u,n,e+Math.sin(h)*u),l.rotation.y=h*1.7,l.scale.setScalar(.85+c%3*.08),i.add(l),o.push(l)}const a=Du();return i.add(a),i.lost=a,i.setLostAt=c=>{a.parent!==i&&i.add(a),a.scale.setScalar(1),a.rotation.set(0,c==="hill"?2.2:.4,0);const[l,h]=c==="hill"?Mr:[t+2.2,e-1.5];a.position.set(l,Zt(l,h),h)},i.setLostAt("hill"),i.update=c=>{o.forEach((l,h)=>{l.position.y=n+Math.max(0,Math.sin(c*2+h))*.05,l.children[l.children.length-1].position.y=.95-Math.max(0,Math.sin(c*.8+h*1.3))*.35}),a.parent===i&&(a.rotation.z=Math.sin(c*6)*.04)},i}function Lh(){const i=new it,t=ot(new Pt(.03,.03,.9,5),wt("#6b4a32"),!1);t.rotation.z=Math.PI/2.6,t.position.set(.25,.3,0);const e=ot(new Pt(.2,.2,.4,10),wt("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.2}),!1);e.position.set(.6,.05,0);const n=ot(new Pt(.205,.205,.12,10),wt("#2563eb",{emissive:"#1d4ed8",emissiveIntensity:.6}),!1);return n.position.set(.6,.18,0),i.add(t,e,n),Yt(i,{key:"hand-lantern"})}function b1(){const i=Kn("hanbok",{top:"#f8fafc",bottom:"#e2e8f0",accent:"#78716c",skin:"#f3d2b5",hair:"#a8a29e"}),t=new it,e=new Xe({color:"#18181b",transparent:!0,opacity:.88}),n=new oe(new Pt(1,1,.03,24),e);n.position.y=.36;const s=new oe(new Pt(.3,.36,.55,16),e);return s.position.y=.66,t.add(n,s),i.head.add(t),i.position.set(Cr[0],Zt(...Cr),Cr[1]),i.rotation.y=Math.PI,i}function w1(){const i=new it,[t,e]=ka,n=Zt(t,e),s=ot(new Tt(7,.18,2),wt("#9a3412"));s.position.set(t,n+.55,e+4),i.add(s);for(const[a,c]of[[-3.2,-.8],[3.2,-.8],[-3.2,.8],[3.2,.8]]){const l=ot(new Tt(.2,.5,.2),wt("#7c2d12"));l.position.set(t+a,n+.25,e+4+c),i.add(l)}const r=["#fef3c7","#fecaca","#bbf7d0","#fde68a","#e0e7ff","#fed7aa"];for(let a=0;a<12;a++){const c=ot(new ee(.28,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),wt("#fafaf9",{side:We}));c.position.set(t-3+a%6*1.2,n+.92,e+4+(a<6?-.45:.45));const l=ot(new ee(.22,8,6),wt(r[a%r.length]));l.scale.y=.45,l.position.copy(c.position).add(new N(0,-.04,0)),i.add(c,l)}const o=ot(new Pt(.02,.02,9,4).rotateZ(Math.PI/2),wt("#57534e"),!1);o.position.set(t,n+3.6,e+4),i.add(o);for(let a=0;a<7;a++){const c=ot(new ee(.25,10,8),wt("#dc2626",{emissive:"#f97316",emissiveIntensity:1}),!1);c.scale.y=1.3,c.position.set(t-3.6+a*1.2,n+3.25,e+4),i.add(c)}return Yt(i),i.visible=!1,i}function E1(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#7c3aed",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,64);const n=new Wn(t);return n.colorSpace=Ge,n}function T1(){const i=new it,t=Xi.map(e=>{const n=Zt(...e.start),s=new oe(new Hr(1.6,2.2,32).rotateX(-Math.PI/2),new tn({color:"#a78bfa",transparent:!0,opacity:.9,depthWrite:!1}));s.position.set(e.start[0],n+.08,e.start[1]);const r=new oe(new Pt(1.6,1.6,8,20,1,!0),new tn({color:"#c4b5fd",transparent:!0,opacity:.2,side:We,depthWrite:!1}));r.position.y=4,s.add(r);const o=new $s(new xs({map:E1(e.emoji),transparent:!0,depthWrite:!1}));return o.scale.set(2.4,2.4,1),i.add(s,o),{key:e.key,ring:s,badge:o,x:e.start[0],z:e.start[1],y:n}});return i.update=(e,n)=>{for(const s of t){const r=n.has(s.key);s.ring.visible=s.badge.visible=r,r&&(s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.set(s.x,s.y+3.4+Math.sin(e*2)*.25,s.z))}},i}const Xd=["cow","sheep","deer","rabbit","dog","hen","duck"],A1={sheep:"양",cow:"소",hen:"닭",rabbit:"토끼",deer:"사슴",duck:"오리",dog:"강아지",donkey:"나귀"},Uu=new Map;function Ba(i){let t=Uu.get(i);return t||(t=new Xe({color:i}),Uu.set(i,t)),t}function sn(i,t,e,n,s,r=1,o=1,a=1){const c=new oe(new ee(i,12,9),Ba(t));return c.position.set(e,n,s),c.scale.set(r,o,a),c.castShadow=!0,c}function so(i,t,e,n,s,r){const o=new oe(new Pt(i,i,t,6),Ba(e));return o.position.set(n,s,r),o.castShadow=!0,o}const R1={sheep:{body:"#f5f5f4",head:"#3f3f46",leg:"#3f3f46",size:1},cow:{body:"#fafaf9",head:"#fafaf9",leg:"#57534e",size:1.25},hen:{body:"#fafaf9",head:"#fafaf9",leg:"#f59e0b",size:.6,bird:!0},rabbit:{body:"#e7e5e4",head:"#e7e5e4",leg:"#d6d3d1",size:.6},deer:{body:"#b45309",head:"#b45309",leg:"#78350f",size:1.05},duck:{body:"#fde047",head:"#fde047",leg:"#f97316",size:.6,bird:!0},dog:{body:"#d6a76c",head:"#d6a76c",leg:"#b07d45",size:.8},donkey:{body:"#a8a29e",head:"#a8a29e",leg:"#57534e",size:1.2}};function Ha(i){const t=new it;t.kind=i;const e=R1[i],n=new it,s=new it,r=[];if(e.bird){n.add(sn(.42,e.body,0,.62,0,1,.9,1.15)),n.add(sn(.2,e.body,0,.75,-.42,.8,1.1,1)),s.add(sn(.26,e.head,0,0,0));const c=new oe(new _n(.09,.24,6).rotateX(Math.PI/2),Ba(i==="duck"?"#f97316":"#f59e0b"));c.position.set(0,-.03,.27),c.castShadow=!0,i==="duck"&&c.scale.set(1.8,.6,1),s.add(c),i==="hen"&&s.add(sn(.08,"#dc2626",0,.24,.02,.8,1.2,1.6)),s.position.set(0,1.08,.3);for(const l of[-.15,.15])r.push(so(.04,.35,e.leg,l,.18,0))}else{n.add(sn(.55,e.body,0,.78,0,.95,.85,1.3)),s.add(sn(.36,e.head,0,0,0)),s.position.set(0,1.12,.68);for(const[c,l]of[[.28,.38],[-.28,.38],[.28,-.38],[-.28,-.38]])r.push(so(.08,.5,e.leg,c,.25,l));if(i==="sheep"){for(const[c,l,h]of[[.3,.85,.3],[-.3,.85,.3],[.3,.85,-.32],[-.3,.85,-.32],[0,1.1,0]])n.add(sn(.38,"#f5f5f4",c,l,h));s.add(sn(.12,"#3f3f46",.27,.06,-.05,1.6,.6,.8),sn(.12,"#3f3f46",-.27,.06,-.05,1.6,.6,.8))}if(i==="cow"){n.add(sn(.22,"#292524",.36,.92,.1,.5,1,1.2),sn(.2,"#292524",-.3,.8,-.3,.5,1,1)),s.add(sn(.2,"#fda4af",0,-.12,.28,1.3,.8,.8));for(const c of[-1,1]){const l=new oe(new _n(.06,.22,6),Ba("#fef3c7"));l.position.set(c*.22,.32,-.05),l.rotation.z=-c*.5,l.castShadow=!0,s.add(l)}}if(i==="rabbit"){for(const c of[-1,1])s.add(sn(.09,"#e7e5e4",c*.12,.42,-.05,.9,3.2,.7));n.add(sn(.14,"#fafaf9",0,.85,-.68))}if(i==="deer"){for(const c of[-1,1]){const l=so(.03,.45,"#78350f",c*.18,.45,-.05);l.rotation.z=-c*.35;const h=so(.025,.2,"#78350f",c*.3,.6,.05);h.rotation.x=.6,s.add(l,h)}for(const[c,l]of[[.25,.1],[-.2,-.2],[.1,-.4],[-.3,.25]])n.add(sn(.06,"#fef3c7",c,1.18,l))}if(i==="dog"){for(const l of[-1,1])s.add(sn(.12,"#92400e",l*.3,.02,-.02,.6,1.5,.9));s.add(sn(.08,"#18181b",0,-.02,.36));const c=so(.05,.4,e.body,0,1.05,-.75);c.rotation.x=-.6,n.add(c)}if(i==="donkey"){for(const c of[-1,1])s.add(sn(.08,"#78716c",c*.14,.45,-.08,.9,3,.7));s.add(sn(.2,"#d6d3d1",0,-.1,.3,1.1,.8,.9)),n.add(sn(.12,"#44403c",0,1.25,.25,.6,.8,2.6))}if(i!=="sheep")for(const c of[-1,1])s.add(sn(.05,"#18181b",c*.16,.08,.3))}if(e.bird)for(const c of[-1,1])s.add(sn(.04,"#18181b",c*.13,.06,.2));Yt(n,{key:`${i}|body`}),Yt(s,{key:`${i}|head`}),n.add(s);const o=new it;o.add(n,...r),t.add(o),t.scale.setScalar(e.size);const a=Math.random()*6;return t.animate=(c,l)=>{if(o.visible=!Fd(t),!o.visible)return;const h=Math.min(1,l);n.position.y=Math.abs(Math.sin(c*9+a))*.08*h+Math.sin(c*1.5+a)*.015,s.rotation.x=Math.sin(c*.9+a)*.12*(1-h),r.forEach((u,d)=>u.rotation.x=Math.sin(c*9+a+(d%2?Math.PI:0)+(d>1?Math.PI:0))*.5*h)},t}function C1(i){const t=new it;return t.animals=[Ha(i),Ha(i)],t.animals[0].position.x=-.65,t.animals[1].position.set(.65,0,-.35),t.add(...t.animals),t}const br=(i,t,e=0,n=0)=>i.animate(t,{speed:n,grounded:!0,emote:e,riding:!1,landed:9});function Ia(i,t){const e=new $s(new xs({map:Ys(),color:i,transparent:!0,depthWrite:!1,blending:Ci}));return e.scale.set(t,t,1),e}function P1(i,t,e){const n=document.createElement("canvas");n.width=128,n.height=256;const s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,128,256),s.strokeStyle="#b91c1c",s.lineWidth=12,s.strokeRect(6,6,116,244),s.fillStyle=e,s.font='bold 76px "Pretendard", "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",[...i].forEach((o,a,c)=>s.fillText(o,64,128+(a-(c.length-1)/2)*92));const r=new Wn(n);return r.colorSpace=Ge,r}function I1(){const i=new it,t=Zt(0,0),e=[],n=()=>{const U=new it;return U.visible=!1,e.push(U),i.add(U),U},s=(U,z,k,G,V,q=1)=>(z.position.set(k,G,V),z.userData.s=q,z.scale.setScalar(q),U.add(z),z),r=n(),o=new it;o.add(Ia("#fff7d6",9),ot(new ee(.55,16,12),new tn({color:"#fffbeb"}),!1)),s(r,o,0,t+9,0);const a=n(),c=new it;for(let U=0;U<4;U++){const z=U/4*Math.PI*2+.4,k=new it;for(const[G,V,q,X]of[[0,0,0,1.3],[1.2,-.2,.2,.95],[-1.2,-.25,-.1,.9],[.3,.5,-.4,.85]]){const rt=ot(new ee(X,12,9),wt("#ffffff",{emissive:"#e0f2fe",emissiveIntensity:.35}),!1);rt.position.set(G,V,q),k.add(rt)}k.position.set(Math.cos(z)*9,0,Math.sin(z)*9),c.add(k)}Yt(c),s(a,c,0,t+12.5,0);const l=ot(new Pt(.25,1.3,3.6,18,1,!0),new Xe({color:"#7dd3fc",transparent:!0,opacity:.55,side:We,depthWrite:!1}),!1);s(a,l,0,t+2.6,0);const h=n(),u=Ce.map(U=>Math.atan2(U.door[1],U.door[0])),d=U=>u.some(z=>Math.abs(Math.atan2(Math.sin(U-z),Math.cos(U-z)))<.22)||Math.abs(Math.atan2(Math.sin(U-Math.PI/2),Math.cos(U-Math.PI/2)))<.2,f=["#f472b6","#facc15","#a78bfa","#fb7185","#ffffff","#fb923c"];for(let U=0;U<40;U++){const z=U/40*Math.PI*2;if(d(z))continue;const k=U%3===0?14.6:13.4+U%2*.9,G=Math.cos(z)*k,V=Math.sin(z)*k,q=new it;if(U%3===0){const X=ot(new Pt(.12,.16,1.2,6),wt("#8b5e34"));X.position.y=.6;const rt=ot(new ee(.85,10,8),wt(U%2?"#4ade80":"#22c55e"));rt.position.y=1.6,q.add(X,rt)}else{const X=ot(new Pt(.03,.03,.5,4),wt("#16a34a"),!1);X.position.y=.25;const rt=ot(new ee(.2,8,6),wt(f[U%f.length]),!1);rt.position.y=.55,q.add(X,rt)}Yt(q,{key:`day3|${U%3===0?`tree${U%2}`:`flower${U%f.length}`}`}),s(h,q,G,Zt(G,V),V,U%3===0?1:1.3)}const m=n(),_=new it,g=new it;g.add(ot(new ee(1.2,16,12),new tn({color:"#fbbf24"}),!1),Ia("#fde68a",6)),g.position.x=7;const p=new it;p.add(ot(new ee(.85,16,12),new tn({color:"#e0e7ff"}),!1),Ia("#c7d2fe",3.5)),p.position.x=-7,_.add(g,p),s(m,_,0,t+14,0);const M=n(),y=[];for(let U=0;U<3;U++){const z=ot(new _n(.22,.8,6).rotateZ(-Math.PI/2),wt(["#f97316","#38bdf8","#facc15"][U]));s(M,z,0,t+1,0),y.push(z)}const x=[];for(let U=0;U<6;U++){const z=new it;z.add(ot(new ee(.22,8,6),wt("#fafaf9"),!1));for(const k of[-1,1]){const G=ot(new Tt(.6,.04,.26),wt("#f5f5f4"),!1);G.position.x=k*.35,z.add(G)}s(M,z,0,t+8,0),x.push(z)}const T=n(),v=[],C=["cow","sheep","rabbit","deer","dog","hen","duck","donkey"];C.forEach((U,z)=>{const k=-Math.PI/2+.75+z/(C.length-1)*(Math.PI*2-1.5),G=Math.cos(k)*7.6,V=Math.sin(k)*7.6,q=Ha(U);q.rotation.y=Math.atan2(-G,-V)+Math.PI,s(T,q,G,Zt(G,V),V,q.scale.x),v.push(q)});const L=n(),w=ot(new Hr(5.4,6.2,48).rotateX(-Math.PI/2),new tn({color:"#fcd34d",transparent:!0,opacity:.5,depthWrite:!1}),!1);s(L,w,0,t+.06,0);const b=new Array(7).fill(-99);let D=0;return i.setDay=(U,z=!1)=>{e.forEach((k,G)=>{const V=G<U;V&&!k.visible&&(b[G]=z?-99:D),k.visible=V}),o.visible=U<4},i.update=U=>{D=U,e.forEach((z,k)=>{if(!z.visible)return;const G=To(Math.min(1,(U-b[k])/1.4));z.children.forEach((V,q)=>V.scale.setScalar(Math.max(.001,(V.userData.s??1)*To(Math.min(1,Math.max(0,G*1.6-q/Math.max(1,z.children.length)*.6))))))}),c.rotation.y=U*.05,l.scale.y=(l.userData.s??1)*(.9+Math.sin(U*5)*.08)*Math.min(1,l.scale.x),_.rotation.z=U*.25,y.forEach((z,k)=>{const G=(U*.45+k/3)%1*Math.PI,V=k*2.1+Math.floor(U*.45+k/3)*1.3;z.position.set(Math.cos(V)*(Math.cos(G)*2.4),t+.9+Math.sin(G)*1.6,Math.sin(V)*(Math.cos(G)*2.4)),z.rotation.set(0,-V,Math.cos(G)*.9)}),x.forEach((z,k)=>{const G=U*.5+k/x.length*Math.PI*2;z.position.set(Math.cos(G)*10,t+8+Math.sin(U+k)*.6,Math.sin(G)*10),z.rotation.y=-G,z.children[1].rotation.z=Math.sin(U*10+k)*.5,z.children[2].rotation.z=-Math.sin(U*10+k)*.5}),v.forEach(z=>z.animate(U,0)),w.material.opacity=.35+Math.sin(U*1.5)*.15},i.setDay(0),i}function L1(){const i=new it,[t,e]=t1,n=new it,s=wt("#7c4a26"),r=ot(new Tt(20,1.4,6.4),wt("#5b3418"));r.position.y=.4;const o=ot(new Tt(22,1.6,7.6),s);o.position.y=1.9;const a=ot(new Tt(22.2,.35,7.8),wt("#a16207"));a.position.y=2.85;const c=ot(new Tt(11,2.6,3.6),wt("#b45309"));c.position.set(0,4.1,1.6);const l=ot(Ka(6.6,2.6,1.6),wt("#57534e",{side:We}));l.position.set(0,5.4,1.6);const h=ot(new Tt(8,.7,.05),wt("#292524"),!1);h.position.set(0,4.4,-.22),n.add(r,o,a,c,l,h),Yt(n),n.position.set(t,Fe-.3,e),i.add(n);const u=Fe-.3+2.7,d=e-17,f=Zt(t,d),m=Math.hypot(e-3.8-d,u-f),_=ot(new Tt(2.6,.2,m),wt("#a16207"));_.position.set(t,(u+f)/2,(e-3.8+d)/2),_.rotation.x=-Math.atan2(u-f,e-3.8-d),i.add(_),i.pairs=Xd.map(U=>C1(U)),i.add(...i.pairs),i.deck=U=>new N(t-8.4+U*2.8,u,e-1.8),i.resetPair=(U,z)=>{const k=i.pairs[U];if(z)k.position.copy(i.deck(U)),k.rotation.y=Math.PI;else{const[G,V]=go[U];k.position.set(G,Zt(G,V),V),k.rotation.y=U*1.3}},i.pairs.forEach((U,z)=>i.resetPair(z,!1));const g=900,p=new Float32Array(g*6),M=(U,z)=>U+Math.random()*(z-U);for(let U=0;U<g;U++){const z=M(-35,35),k=M(0,30),G=M(-35,35);p.set([z,k,G,z+.05,k-.9,G],U*6)}const y=new on;y.setAttribute("position",new wn(p,3));const x=new sd(y,new ph({color:"#c7d2fe",transparent:!0,opacity:.55}));x.frustumCulled=!1,x.visible=!1,i.add(x);const T=new it,v=["#ef4444","#f97316","#facc15","#22c55e","#3b82f6","#6366f1","#a855f7"],C=v.map(U=>new tn({color:U,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));v.forEach((U,z)=>{const k=new oe(new Xn(62-z*1.5,.75,6,96,Math.PI),C[z]);T.add(k)}),T.position.set(0,Fe-8,500),T.visible=!1,i.add(T);let L=-99;const w=new it;w.add(ot(new ee(.35,10,8),wt("#ffffff"),!1));const b=ot(new Tt(.05,.05,.5),wt("#65a30d"),!1);b.position.set(0,-.05,.45),w.add(b);for(const U of[-1,1]){const z=ot(new Tt(.9,.05,.35),wt("#fafaf9"),!1);z.position.x=U*.5,w.add(z)}w.visible=!1,i.add(w);let D=0;return i.setRain=U=>x.visible=U,i.setRainbow=(U,z=!1)=>{T.visible=w.visible=U,L=z?-99:D},i.update=(U,z,k)=>{if(D=U,n.rotation.z=Math.sin(U*.6)*.012,n.position.y=Fe-.3+Math.sin(U*.8)*.06,x.visible){x.position.set(k.x,k.y-6,k.z);const G=y.attributes.position,V=G.array,q=26*Math.min(z,.1);for(let X=0;X<g;X++){let rt=V[X*6+1]-q;rt<0&&(rt+=30),V[X*6+1]=rt,V[X*6+4]=rt-.9}G.needsUpdate=!0}if(T.visible){const G=To(Math.min(1,(U-L)/3));C.forEach(q=>q.opacity=.42*G);const V=U*.6;w.position.set(t+Math.cos(V)*7,u+7+Math.sin(U*1.3)*.5,e+Math.sin(V)*7),w.rotation.y=-V,w.children[2].rotation.z=Math.sin(U*9)*.5,w.children[3].rotation.z=-Math.sin(U*9)*.5}},i}function D1(){const i=[[0,0],[.38,0],[.55,.25],[.62,.7],[.55,1.15],[.4,1.35],[.44,1.48],[.4,1.5]].map(([n,s])=>new pt(n,s)),t=new it;t.add(ot(new Wa(i,16),wt("#a8a29e")));const e=ot(new Xn(.6,.04,6,18).rotateX(Math.PI/2),wt("#78716c"),!1);return e.position.y=.85,t.add(e),Yt(t,{key:"stone-jar"}),t.surface=ot(new Pi(.38,16).rotateX(-Math.PI/2),new Xe({color:"#60a5fa"}),!1),t.surface.position.y=1.4,t.surface.visible=!1,t.add(t.surface),t}function U1(){const i=new it;i.add(ot(new Pt(.28,.22,.4,10),wt("#92400e")));const t=ot(new Pi(.25,10).rotateX(-Math.PI/2),wt("#60a5fa"),!1);t.position.y=.17;const e=ot(new Xn(.27,.02,4,12,Math.PI),wt("#57534e"),!1);return e.position.y=.2,i.add(t,e),Yt(i,{key:"bucket"})}function $d(){const i=new it;i.add(ot(new Pt(.14,.09,.2,10),wt("#f5f5f4")));const t=ot(new Pi(.12,10).rotateX(-Math.PI/2),wt("#9f1239"),!1);return t.position.y=.09,i.add(t),Yt(i,{key:"cup"})}function N1(){const i=new it,t=Rr.map(([x,T])=>{const v=D1();return v.position.set(x,Zt(x,T),T+1),i.add(v),v}),e=new Xe({color:"#60a5fa"}),n=new Xe({color:"#881337"});t.forEach(x=>x.surface.material=e);const[s,r]=n1,o=Zt(s,r),a=new it;for(const[x,T]of[[-1.1,"#dc2626"],[1.1,"#1d4ed8"]]){const v=ot(new Tt(2.2,.7,1.4),wt(T));v.position.set(x,.35,0),a.add(v)}const c=ot(new Tt(4.6,.12,1.6),wt("#7c2d12"));c.position.y=.76,a.add(c);for(const[x,T]of[[-1.9,"#ef4444"],[1.9,"#3b82f6"]]){const v=ot(new Pt(.08,.08,.6,8),wt(T),!1);v.position.set(x,1.12,-.4);const C=Ia("#fdba74",.9);C.position.set(x,1.55,-.4),a.add(v,C)}const l=new it,h=["#b91c1c","#fbbf24","#fef3c7","#16a34a","#f97316"];for(let x=0;x<5;x++){const T=ot(new Pt(.28,.2,.18,10),wt("#f5f5f4"));T.position.set(-1.4+x*.7,.92,.15);const v=ot(new _n(.22,.35,8),wt(h[x]));v.position.set(-1.4+x*.7,1.15,.15),l.add(T,v)}for(const x of[-.5,.5]){const T=$d();T.position.set(x,.92,-.35),l.add(T)}Yt(a),Yt(l),l.visible=!1,a.add(l),a.position.set(s,o,r),i.add(a);const u={top:"#15803d",bottom:"#dc2626",accent:"#facc15",skin:"#f6d7bf",hair:"#1f2937"},d={top:"#1e40af",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#f1cfb1",hair:"#111827"},f=Kn("hanbok",u),m=Kn("hanbok",d);f.position.set(s-.9,o,r-1.6),m.position.set(s+.9,o,r-1.6),(x=>{for(const T of[-1,1]){const v=ot(new Pi(.09,10),new tn({color:"#ef4444"}),!1);v.position.set(T*.2,.05,.43),x.head.add(v)}})(f);const g=[2,5,7].map((x,T)=>{const v=Gn[x%Gn.length],C=Kn(v.kind,v.palette);return C.position.set(s-3.4+T*3.4+0,o,r+(T===1?-3.2:1.6)),C.rotation.y=T===1?0:Math.PI,T!==1&&(C.position.x=s+(T===0?-3.2:3.2)),C}),p=Gn[3%Gn.length],M=Kn(p.kind,p.palette);M.position.set(Ra[0]+.8,Zt(...Ra),Ra[1]),M.rotation.y=-Math.PI/2,i.add(f,m,M,...g);let y=!1;return i.setFilled=(x,T)=>t[x].surface.visible=T,i.setWine=x=>t.forEach(T=>T.surface.material=x?n:e),i.setFeast=x=>{y=x,l.visible=x},i.update=x=>{br(f,x,y&&Math.sin(x*.6)>.4?2:0),br(m,x+1,y&&Math.sin(x*.6+1)>.4?2:0),br(M,x+2,y&&Math.sin(x*.8)>.7?1:0),g.forEach((T,v)=>br(T,x+v*1.7,y&&Math.sin(x*.7+v*2)>.5?1:0))},i}function z1(){const i=new it,t=Gn[1%Gn.length],e=Kn("hanbok",{...t.palette,top:"#d6d3d1",bottom:"#a8a29e"}),n=ot(new Xn(.42,.07,6,18).rotateX(Math.PI/2),wt("#ffffff"),!1);n.position.y=.12,e.head.add(n),i.add(e),i.donkey=Ha("donkey");const s=ot(new Tt(.9,.18,1),wt("#b91c1c"));s.position.y=1.32,i.donkey.add(s),i.add(i.donkey);const r=[0,4].map(p=>{const M=Gn[p%Gn.length],y=Kn(M.kind,M.palette);return y.visible=!1,i.add(y),y});let o=-99;const[a,c]=s1,l=Zt(a,c),h=ot(new Pt(.08,.1,4.6,6),wt("#6b4a32"));h.position.set(a+4.5,l+2.3,c);const u=ot(new un(1.1,2.2),new Xe({map:P1("주막","#fafaf9","#1c1917"),side:We}),!1);u.position.set(a+4.5+.65,l+3.3,c),u.rotation.y=Math.PI/2;const d=ot(new Tt(3.2,.45,2),wt("#a16207"));d.position.set(a-5,l+.22,c-1.5),i.add(h,u,d);const f=Gn[6%Gn.length],m=Kn(f.kind==="robot"?"hanbok":f.kind,{...f.palette,top:"#fef3c7",bottom:"#78716c"});m.position.set(a,l,c),m.rotation.y=Math.PI,i.add(m);let _="lying",g=0;return i.setStage=p=>{if(_=p,n.visible=p!=="lying",e.rotation.set(0,0,0),p==="lying"||p==="bandaged"){const[M,y]=Yl,x=Zt(M,y);e.position.set(M,x+(p==="lying"?.35:-.25),y),p==="lying"?e.rotation.set(-Math.PI/2,0,.3):e.rotation.y=-.6}p==="inn"&&(e.position.set(d.position.x,l+.1,d.position.z),e.rotation.y=Math.PI,i.donkey.position.set(h.position.x+1.2,l,c+1.5),i.donkey.rotation.y=-Math.PI/2,g=1),i.donkey.visible=p==="riding"||p==="inn"},i.startPassers=()=>o=-1,i.setStage("lying"),i.update=(p,M,y,x)=>{o===-1&&(o=p),r.forEach((T,v)=>{const C=(p-o-v*1.2)/13;if(T.visible=C>0&&C<1,!T.visible)return;const L=444+C*86;T.position.set(-4+v*.8,Zt(-4,L),L),T.rotation.y=0,br(T,p,0,4)}),M&&_!=="inn"?(i.donkey.visible=!0,i.donkey.position.set(M[0],Zt(M[0],M[1]),M[1]),i.donkey.rotation.y=y,i.donkey.animate(p,x)):i.donkey.animate(p,0),_==="riding"&&(e.position.copy(i.donkey.position).add(new N(0,1.05,0)),e.rotation.set(0,i.donkey.rotation.y,0)),e.animate(p,{speed:0,grounded:!0,emote:g&&Math.sin(p*.7)>.6?1:0,riding:_==="riding"||_==="bandaged"||_==="inn",landed:9}),br(m,p+3,_==="inn"&&Math.sin(p*.5)>.7?1:0)},i}const Ao=(i,t,e=0,n=0)=>i.animate(t,{speed:n,grounded:!0,emote:e,riding:!1,landed:9});function Ro(i){const t=Gn[i%6];return Kn(t.kind,t.palette)}function Hs(i,t,e=1){const n=new $s(new xs({map:Ys(),color:i,transparent:!0,opacity:e,depthWrite:!1,blending:Ci}));return n.scale.set(t,t,1),n}const F1=new Fr({color:"#3a7ba6",emissive:"#143a57",shininess:70,specular:"#9fc7e6"}),O1=new Xe({color:"#e0f2fe",emissive:"#5b7f97"});function qd(i){const t=new it,e=ot(new ee(1,16,10),F1,!1);e.scale.set(1.5*i,.95*i,4.6*i);const n=ot(new ee(1,12,6),O1,!1);return n.scale.set(.34*i,.13*i,2.3*i),n.position.set(.25*i,.88*i,0),t.add(e,n),t}const Nu=606.6;function k1(){const i=new it,[t,e]=[13,590],n=Zt(t,e),s=wt("#8a6748");for(const[M,y,x]of Ca){const T=M-t,v=x-e,C=Math.hypot(T,v)+.5,L=ot(new Pt(.3,.42,C,7).rotateX(Math.PI/2).translate(0,0,C/2),s);L.position.set(t,n+y-.42,e),L.rotation.y=Math.atan2(T,v);const w=ot(new Pt(.75,.6,.24,9),wt("#a17c56"));w.position.set(M,n+y-.12,x),i.add(L,w)}Yt(i);const r=new it,a=[...Bs.slice(0,3),[14.3,601.4],[22,603.2],[Bs[3][0],Bs[3][1]]].map(([M,y],x)=>{const T=Ro(x);return T.scale.setScalar(1.25),T.position.set(M,Zt(M,y),y),r.add(T),T}),c=Array.from({length:6},(M,y)=>{const x=Ro(y+2),T=Lh();return T.position.set(.35,.85,.2),x.add(T),r.add(x),{c:x,stop:9.5+Math.floor(y/2)*5+y%2*1.2,z:Nu+(y%2?1.3:-.7)}}),l=new it,h=Hs("#fff3c4",5.5);h.position.y=2;const u=Hs("#fbbf24",13,.45);u.position.y=2.2,l.add(u,h),r.add(l),i.add(r);const d=new it,f=ot(new Tt(2.6,.14,1.1),wt("#9a3412"));f.position.y=.5,d.add(f);for(const M of[-1.1,1.1]){const y=ot(new Tt(.16,.45,.9),wt("#7c2d12"));y.position.set(M,.22,0),d.add(y)}for(let M=0;M<5;M++){const y=ot(new ee(.22,10,6),wt(["#fef3c7","#fecaca","#bbf7d0","#fde68a","#fed7aa"][M]));y.scale.y=.5,y.position.set(-1+M*.5,.64,M%2?.2:-.2),d.add(y)}Yt(d),d.position.set(gr[0],Zt(...gr),gr[1]-1.1),i.add(d);const m=wt("#eab308",{emissive:"#a16207",emissiveIntensity:.35}),_=Bs.map(([M,y])=>{const x=new it;for(let T=0;T<4;T++){const v=ot(new Pt(.3,.3,.09,14),m);v.position.set(T%2*.12,.06+T*.1,T%3*.05),x.add(v)}return Yt(x,{key:"coin-pile"}),x.position.set(M+.7,Zt(M,y),y+.5),x.visible=!1,i.add(x),x});let g="before",p=0;return i.setActive=M=>r.visible=M,i.setRepaid=(M,y)=>_[M].visible=y,i.setStage=M=>{g=M,M==="before"&&(p=0),(M==="stopped"||M==="home")&&(p=1),d.visible=M==="home"},i.setActive(!1),i.setStage("before"),i.update=(M,y)=>{if(!r.visible)return;g==="passing"&&(p=Math.min(1,p+y/9));const x=g==="passing"&&p<1;c.forEach(({c:L,stop:w,z:b},D)=>{const U=w+(1-p)*48;L.visible=g!=="before",L.position.set(U,Zt(U,b),b),L.rotation.y=x?-Math.PI/2:Math.PI,Ao(L,M+D*.4,!x&&Math.sin(M*.8+D)>.6?1:0,x?5:0)}),l.visible=g!=="before";const T=g==="home"?gr[0]+1.8:17+(1-p)*48,v=g==="home"?gr[1]+.4:Nu,C=1-Math.exp(-y*3);x?l.position.set(T,Zt(T,v),v):l.position.lerp(new N(T,Zt(T,v),v),C),h.scale.setScalar(5.5+Math.sin(M*2.4)*.4),a.forEach((L,w)=>{const b=w<3?_[w].visible:w===5?_[3].visible:!1,D=g==="before"||g==="passing";L.rotation.y=D?0:Math.PI,Ao(L,M+w*1.3,b||g==="passing"&&Math.sin(M*1.2+w)>.5?1:0)})},i}function Ql(i,t=1){const e=new it,n=new Po;n.moveTo(-3,1.1),n.quadraticCurveTo(.5,1.7,4.2,0),n.quadraticCurveTo(.5,-1.7,-3,-1.1),n.closePath();const s=ot(new Io(n,{depth:1.1,bevelEnabled:!1}).rotateX(-Math.PI/2),wt(i));s.position.y=-.35;const r=ot(new $a(n).rotateX(-Math.PI/2),wt("#e7d3b0"));r.scale.set(.88,1,.8),r.position.y=.77;const o=ot(new Pt(.1,.13,6,7),wt("#6b4a32"));o.position.set(.2,3.7,0);const a=ot(new un(2.6,3.4,6,1),wt("#fdf6e3",{side:We})),c=a.geometry.attributes.position;for(let l=0;l<c.count;l++)c.setZ(l,.45*Math.cos(c.getX(l)/2.6*Math.PI));return a.geometry.computeVertexNormals(),a.rotation.y=Math.PI/2,a.position.set(.35,4.3,0),e.add(s,r,o,a),Yt(e),e.scale.setScalar(t),e}function B1(){const i=new it,t=Ql("#0e7490");t.position.set(Zl[0]-12,Fe,Zl[1]+2),t.rotation.y=Math.PI,i.add(t);const e=new it,n=Ql("#0e7490");n.position.set(Kl[0]+5,Fe,Kl[1]),n.rotation.y=Math.PI;const s=[0,5].map((p,M)=>{const y=Ro(p);return y.position.set(-1.4+M*2.6,.77,M?.35:-.3),y.rotation.y=Math.PI/2,y.scale.setScalar(.85),n.add(y),y}),r=Lh();r.position.set(.3,.9,.2),s[1].add(r),e.add(n);const o=new it,a=Hs("#ffffff",8),c=Hs("#fde68a",17,.4);a.position.y=3.4,c.position.y=5;const l=new oe(new un(22,22).rotateX(-Math.PI/2),new tn({map:Ys(),color:"#fff1c2",transparent:!0,opacity:.55,depthWrite:!1,blending:Ci}));l.position.y=.06;const h=new oe(new Pt(.7,1.5,9,18,1,!0),new tn({color:"#fff7d6",transparent:!0,opacity:.12,side:We,depthWrite:!1,blending:Ci}));h.position.y=4.2,o.add(l,c,a,h),o.position.set(ls[0]-2.5,Fe,ls[1]),e.add(o);const u=Array.from({length:22},(p,M)=>{const y=new oe(new un(1.7,.5).rotateX(-Math.PI/2),new tn({color:"#fde68a",transparent:!0,opacity:.5,depthWrite:!1}));return y.position.set(ls[0]+3+M*2.8,Fe+.07,ls[1]+Math.sin(M*2.3)*.9),e.add(y),y}),d=Array.from({length:26},(p,M)=>{const y=qd(.9+M%3*.2),x=M%2?1:-1;return y.position.set(-250+M%13*7.2+M%3,Fe,668+x*(8.5+M*7%5*4)),e.add(y),y}),f=[0,1].map(()=>{const p=new oe(new Hr(.75,.9,28).rotateX(-Math.PI/2),new tn({color:"#e0f2fe",transparent:!0,depthWrite:!1}));return e.add(p),p});e.traverse(p=>{const M=p.material;M!=null&&M.transparent&&(p.renderOrder=2)}),i.add(e);let m=0,_=0,g=!1;return i.setActive=p=>{t.visible=p&&!g,e.visible=p&&g},i.setStage=p=>{g=p!=="shore",_=p==="calm"?1:0,p!=="calm"&&(m=0),i.setActive(!0)},i.setStage("shore"),i.update=(p,M,y,x)=>{if(t.position.y=Fe+Math.sin(p*1.2)*.1,!e.visible)return;m+=(_-m)*Math.min(1,M*1.2);const T=1-.85*m;n.position.y=Fe+Math.sin(p*1.6)*.28*T,n.rotation.x=Math.sin(p*1.3)*.14*T,s.forEach((v,C)=>Ao(v,p+C,m>.5?1:0)),a.scale.setScalar(7.4+Math.sin(p*2)*.4),h.scale.x=h.scale.z=1+Math.sin(p*1.7)*.07,u.forEach((v,C)=>{v.material.opacity=.22+.3*(.5+.5*Math.sin(p*3-C*.7))+m*.2,v.scale.x=.7+.4*Math.sin(p*2+C)}),d.forEach((v,C)=>{const L=.5+.5*Math.sin(p*1.5+C*1.9);v.scale.y=Math.max(.02,(.25+L*1.15)*T),v.position.y=Fe-.35*(1-L)}),f.forEach((v,C)=>{const L=(p*.8+C*.5)%1;v.position.set(y.x,Fe+.09,y.z),v.scale.setScalar(.7+L*(1.6+x*1.6)),v.material.opacity=(1-L)*(.55+x*.4)})},i}function H1(){const i=new it,t=wt("#3f6f94"),e=wt("#dbe7ee"),n=ot(new ee(1,26,18),t);n.scale.set(9.5,4.6,4.8);const s=ot(new ee(1,22,12,0,Math.PI*2,Math.PI/2,Math.PI/2),e);s.scale.set(9.2,4.75,4.6),s.position.set(-.4,.15,0);const r=ot(new ee(1,20,14),new tn({color:"#3b0d1c"}),!1);r.scale.set(1.5,2.1,3),r.position.set(-8.3,.9,0);const o=ot(new Xn(1,.13,8,30).rotateY(Math.PI/2),e,!1);o.scale.set(1,2.3,3.2),o.position.set(-8.6,.9,0),i.add(n,s,r,o);for(const a of[-1,1]){const c=ot(new ee(.75,14,10),wt("#ffffff"),!1);c.position.set(-6.1,2.7,a*3.15);const l=ot(new ee(.4,12,8),new tn({color:"#111827"}),!1);l.position.set(-6.55,2.8,a*3.6);const h=ot(new _n(1.5,4.4,5),t);h.scale.z=.3,h.position.set(-1.5,-.2,a*5.4),h.rotation.x=a*1.9,i.add(c,l,h)}i.tail=new it,Yt(i);for(const a of[-1,1]){const c=ot(new _n(1.6,5.4,5),t);c.scale.z=.35,c.rotation.set(a*.95,0,-.95),c.position.set(2,1.4,a*1.9),i.tail.add(c)}return Yt(i.tail),i.tail.position.set(8.6,.8,0),i.add(i.tail),i}function V1(){const i=new it,t=Ql("#7c2d12",1.15);t.position.set(co[0]+12.5,Fe,co[1]+2),i.add(t);const{ship:e,belly:n}=cs,s=new it,r=wt("#8b5a34"),o=new Po;o.moveTo(-8.4,2.9),o.lineTo(4,3.3),o.quadraticCurveTo(8,2.6,9.6,0),o.quadraticCurveTo(8,-2.6,4,-3.3),o.lineTo(-8.4,-2.9),o.closePath();const a=ot(new Io(o,{depth:2.6,bevelEnabled:!1}).rotateX(-Math.PI/2),r);a.position.y=e.y-2.65;const c=ot(new $a(o).rotateX(-Math.PI/2),wt("#d9b98a"));c.position.y=e.y,s.add(a,c);for(let tt=0;tt<9;tt++){const at=ot(new Tt(.07,.02,5.6),wt("#b48d5c"),!1);at.position.set(-7.6+tt*1.55,e.y+.01,0),s.add(at)}for(const tt of[-1,1]){const at=ot(new Tt(12.4,.16,.16),r);at.position.set(-2.2,e.y+.95,tt*3.05),at.rotation.y=tt*-.03,s.add(at);for(let yt=0;yt<6;yt++){const kt=ot(new Tt(.14,.95,.14),r);kt.position.set(-8.2+yt*2.4,e.y+.47,tt*(2.9+yt*.07)),s.add(kt)}}const l=ot(new Pt(.16,.22,10,8),wt("#6b4a32"));l.position.set(1.4,e.y+5,-2.5);const h=ot(new Pt(.3,.3,4.6,8).rotateZ(Math.PI/2),wt("#f5ead0"));h.position.set(1.4,e.y+8.6,-2.5),s.add(l),Yt(s),s.add(h);const u=[2,1].map((tt,at)=>{const yt=Ro(tt);return yt.position.set(-5.2,e.y,at?1.9:-1.9),yt.rotation.y=Math.PI/2,s.add(yt),yt});s.position.set(e.x,0,e.z);const d=H1(),f=Array.from({length:22},(tt,at)=>{const yt=qd(1.4+at%3*.35),kt=at/22*Math.PI*2,Z=15+at*5%4*6;return yt.position.set(e.x+Math.cos(kt)*Z*1.2,Fe,e.z+Math.sin(kt)*Z),yt.rotation.y=.3*Math.sin(at),yt}),m=new it;m.add(s,...f),i.add(m,d);const _=new it,g=new Xe({color:"#8f3f58",emissive:"#4a1a2c",emissiveIntensity:.9,side:kn}),p=9,M=36,y=ot(new Pt(p,p,M,26,1,!0).rotateZ(Math.PI/2),g,!1);_.add(y);for(const tt of[-1,1]){const at=ot(new ee(p,26,16),g,!1);at.position.x=tt*(M/2),_.add(at)}_.children.slice(1).forEach((tt,at)=>{const yt=at?1:-1;tt.geometry.dispose(),tt.geometry=new ee(p,26,12,0,Math.PI*2,0,Math.PI/2).rotateZ(-yt*(Math.PI/2))}),_.name="belly";const x=4;_.position.set(n.x,n.y+x,n.z);const T=new it,v=wt("#e7c3b4",{emissive:"#5b3a35",emissiveIntensity:.8});for(let tt=0;tt<7;tt++){const at=ot(new Xn(p-.25,.32,7,34,Math.PI*1.3).rotateZ(-Math.PI*.15).rotateY(Math.PI/2),v,!1);at.position.set(-18+tt*6,x,0),T.add(at)}const C=ot(new un(M+13,16.2).rotateX(-Math.PI/2),wt("#7a3349",{emissive:"#3b1523",emissiveIntensity:.9}),!1);C.position.y=0,T.add(C);for(let tt=0;tt<9;tt++){const at=ot(new Pi(.9+tt%3*.5,18).rotateX(-Math.PI/2),new Fr({color:"#4a7fa0",emissive:"#16303f",shininess:90,transparent:!0,opacity:.75}),!1);at.position.set(-17+tt*4.2,.02,Math.sin(tt*2.1)*5.4),T.add(at)}const L=ot(new Pt(.75,.75,1.7,12).rotateX(Math.PI/2),wt("#a16207",{emissive:"#3f2606",emissiveIntensity:.6}));L.position.set(-9.5,.75,-5.4);const w=ot(new Tt(4,.12,.3),wt("#d6b27a",{emissive:"#4a3820",emissiveIntensity:.6}));w.position.set(3.5,.12,4.9),w.rotation.y=.5,T.add(L,w),Yt(T),T.position.set(n.x,n.y,n.z);const b=Ch.map(([tt,at])=>{const yt=at>n.z?1:-1,kt=new it,Z=ot(new Pt(.09,.12,2.6,7),wt("#6b4a32",{emissive:"#2a1c12",emissiveIntensity:.8}),!1);Z.position.y=1.3;const lt=wt("#6b7280",{emissive:"#1f2937",emissiveIntensity:.6}),Vt=wt("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.3}),mt=ot(new Pt(.42,.42,.85,12),lt,!1);mt.position.y=2.7;const Ht=Hs("#ffb347",9,.8);Ht.position.y=2.7,Ht.visible=!1;const _t=new oe(new Pi(4.2,28).rotateX(-Math.PI/2),new tn({map:Ys(),color:"#f59e0b",transparent:!0,opacity:.55,depthWrite:!1,blending:Ci}));return _t.position.set(0,.05,-yt*.9),_t.visible=!1,kt.add(Z,mt,Ht,_t),kt.position.set(tt-n.x,0,at-n.z+yt*1.1),T.add(kt),{shade:mt,off:lt,on:Vt,shine:Ht,pool:_t}}),D=new it,U=Hs("#fff3c4",4),z=Hs("#fbbf24",12,.5);D.add(z,U),D.position.set(Vd[0]-n.x+3,2.4,0),T.add(D),i.add(_,T);const k=new it,G=Array.from({length:5},(tt,at)=>{const yt=Ro(at+1),kt=Math.PI*(.62+at*.19),Z=lo[0]+Math.cos(kt)*4.6,lt=lo[1]+Math.sin(kt)*2.9*(at%2?-1:1);return yt.position.set(Z,Zt(Z,lt),lt),yt.rotation.y=Math.atan2(lo[0]-Z,lo[1]-lt),k.add(yt),yt});i.add(k);let V="pier",q=!1,X=0;const rt=()=>{t.visible=q&&V==="pier",m.visible=q&&V==="storm",d.visible=q&&(V==="storm"||V==="ashore"),_.visible=T.visible=q&&V==="belly",k.visible=q&&(V==="ashore"||V==="city")};return i.setActive=tt=>{q=tt,rt()},i.setStage=tt=>{V=tt,X=0,(tt==="pier"||tt==="storm")&&b.forEach((at,yt)=>i.setLamp(yt,!1)),rt()},i.setLamp=(tt,at)=>{const yt=b[tt];yt.shade.material=at?yt.on:yt.off,yt.shine.visible=yt.pool.visible=at},i.setActive(!1),i.update=(tt,at)=>{if(q){if(V==="pier"&&(t.position.y=Fe+Math.sin(tt*1.2)*.12),V==="storm"&&(X=Math.min(1,X+at/3.5),d.position.set(e.x+20,Fe-6*(1-To(X))+.6+Math.sin(tt*1.1)*.35,e.z),d.rotation.set(0,0,0),h.rotation.z=Math.sin(tt*2.3)*.08,u.forEach((yt,kt)=>Ao(yt,tt+kt*.7,1)),f.forEach((yt,kt)=>{const Z=.5+.5*Math.sin(tt*1.9+kt*2.1);yt.scale.y=.3+Z*1.1,yt.position.y=Fe-.5*(1-Z)})),V==="ashore"&&(X=Math.min(1,X+at/14),d.position.set(co[0]+26+X*60,Fe+.3-X*5+Math.sin(tt*1.4)*.3,co[1]-4),d.rotation.y=Math.min(1,X*5)*Math.PI),d.tail.rotation.z=Math.sin(tt*2)*.25,_.visible){const yt=1+Math.sin(tt*1.3)*.015;_.scale.set(1,yt,yt),U.scale.setScalar(4+Math.sin(tt*2.6)*.6),b.forEach((kt,Z)=>kt.shine.visible&&kt.shine.scale.setScalar(9+Math.sin(tt*5+Z*2)*.5))}k.visible&&G.forEach((yt,kt)=>Ao(yt,tt+kt*.9,V==="city"||Math.sin(tt*.7+kt)>.7?1:0))}},i}const Yd={tour:["walk","building","scooter"],story:["walk","chapter"]},G1=6;function W1(i,t){return{done:new Set,walked:0,last:[i,t],building:null}}function X1(i,t,e){const n=Math.hypot(e.x-i.last[0],e.z-i.last[1]);i.last=[e.x,e.z],n<3&&(i.walked+=n),i.walked>=G1&&i.done.add("walk"),e.nearBuilding&&i.done.add("building"),e.riding&&i.done.add("scooter"),e.inStory&&i.done.add("chapter");const s=Yd[t].find(r=>!i.done.has(r))??null;if(s==="building"&&!i.building){const r=o=>{const a=o.door[0]-e.x,c=o.door[1]-e.z,l=-a*Math.sin(e.yaw)-c*Math.cos(e.yaw),h=a*Math.cos(e.yaw)-c*Math.sin(e.yaw);return Math.hypot(a,c)-.1*h+(l>0?0:1e3)};i.building=[...Ce].sort((o,a)=>r(o)-r(a))[0]}return s}function $1(i,t,e){return i==="walk"?t?"왼쪽 원을 밀어서 걸어 보세요":"W를 눌러 앞으로 걸어 보세요":i==="building"?`노란 표시를 따라 ${(e==null?void 0:e.place)??"건물"} 앞으로 가 보세요`:i==="scooter"?t?"스쿠터 옆에서 타기를 눌러 보세요":"스쿠터 옆에서 E를 눌러 타 보세요":t?"보라색 표시에서 시작 버튼을 눌러요":"보라색 표시로 가서 E로 시작해요"}const ro=(i,t)=>{var e,n;return(n=(e=window.portalBeacon)==null?void 0:e.trackWorld)==null?void 0:n.call(e,i,t)},At=i=>document.getElementById(i),ya=matchMedia("(prefers-reduced-motion: reduce)").matches,Hi=matchMedia("(pointer: coarse)").matches,Rs=Hi||Math.min(innerWidth,innerHeight)<600,La=At("d-menu");document.addEventListener("click",i=>{La.open&&!La.contains(i.target)&&(La.open=!1)});function q1(){try{const i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}q1()?Y1():(At("intro").hidden=!0,At("nogl").hidden=!1);function Cs(i,t){try{const e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function Ps(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function Y1(){const i=At("world"),t=new cM({canvas:i,antialias:!Rs,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,Rs?1.25:1.75)),t.shadowMap.enabled=!Rs,t.shadowMap.type=Fu,t.outputColorSpace=Ge;const e=bM(),n=iy(),s=Math.min(8,t.capabilities.getMaxAnisotropy()),r=ty(e,{anisotropy:s,lowPower:Rs}),{scene:o,ground:a,sun:c,hemi:l,sea:h}=r,u=wy(n,{anisotropy:s,lowPower:Rs});o.add(u.group);const d=Jy();o.add(d);const f=[a,u.ground,u.group.getObjectByName("bridge-deck")],m=new PM(ry(e,n)),_=new si(55,1,.3,2e3),g="duduri97-world-visited",p="duduri97-world-char",M="duduri97-world-coins",y="duduri97-world-missions",x=new URLSearchParams(location.hash.slice(1)).get("at"),T=Ce.find(S=>S.key===x);let v=io(...T?T.door:xM),C=0,L=.36,w=Hi?17:15,b=null,D=[],U=null,z=!1,k=0,G=!1,V=!1,q=null,X=Cs(p,"hanbok");X in zd||(X="hanbok");let rt=0,tt=0,at=-1,yt=!0;const kt=new Set,Z={x:0,y:0},lt=new Set(Cs(g,[]));let Vt=lt.size>=Ce.length;const mt=new Set(Cs(M,[])),Ht=Cs(y,{});let _t=null,Ut=0,ue=Vy,ht=null,ut=Vc(v.x,v.z),I=-10;const $t="duduri97-world-mode",xt="duduri97-world-story";let bt=Cs($t,"tour")==="story"?"story":"tour";const st=Cs(xt,[]).filter(S=>Ph.some(A=>A.key===S));let K=null,gt=[...Cr],P="wait",E=0,W=null,Q=0,ct=0,nt=!1,Gt=0;const Nt="duduri97-world-guide";let Ot=!T&&!lt.size&&!st.length&&!Cs(Nt,0)?W1(v.x,v.z):null,pe=null,dt=null,Rt=Kn(X);o.add(Rt);const Jt=Ky();Jt.visible=!1;function ae(S){X=S,Ps(p,S),o.remove(Rt),Rt=Kn(S),o.add(Rt),Rt.add(Jt,It),document.querySelectorAll(".pick-item").forEach(A=>A.setAttribute("aria-checked",String(A.dataset.char===S)))}Rt.add(Jt),Jt.position.set(0,1.25,-.62);const It=new it;Rt.add(It);const _e=M1();_e.position.set(.55,.55,.25);const le=Lh();le.position.set(.35,.85,.2);const Le=U1();Le.position.set(.55,.45,.25);const O=$d();O.position.set(.45,.9,.35);const Ct=v1(),j=y1(),et=S1(),Lt=b1(),Dt=w1(),de=T1(),Oe=I1(),Ae=L1(),xe=N1(),an=z1(),cn=k1(),Li=B1(),Bn=V1();o.add(Ct,j,et,Lt,Dt,de,Oe,Ae,xe,an,cn,Li,Bn);const hi=[];u.group.traverse(S=>{const A=S.material;(A==null?void 0:A.name)==="big-tree-leaf"&&!hi.includes(A)&&hi.push(A)});let Hn=[],Di=[],Un=null,vs=0;function fi(S,A){S==="creation"&&Oe.setDay(A?7:0,!0),S==="noah"&&(Hn=[],Di=[],Ae.pairs.forEach((F,J)=>Ae.resetPair(J,A)),Ae.setRain(!1),Ae.setRainbow(A,!0)),S==="cana"&&(Rr.forEach((F,J)=>xe.setFilled(J,A)),xe.setWine(A),xe.setFeast(A)),S==="samaritan"&&(an.setStage(A?"inn":"lying"),Un=null),S==="zacchaeus"&&(cn.setActive(!1),cn.setStage(A?"home":"before"),Bs.forEach((F,J)=>cn.setRepaid(J,A)),W=null),S==="water"&&(Li.setStage("shore"),Q=0),S==="jonah"&&(Bn.setActive(!1),Bn.setStage("pier"),Ae.setRain(!1))}for(const S of["creation","noah","cana","samaritan",...wi.map(A=>A.key)])fi(S,st.includes(S));st.includes("bread")&&(os.forEach((S,A)=>j.setShared(A,!0)),j.setBaskets(!0)),st.includes("sheep")&&et.setLostAt("fold"),st.includes("home")&&(Dt.visible=!0,P="feast");const js=zs.map(S=>{const A=Gn[S.look],F=Kn(A.kind,A.palette);return F.position.set(S.x,Zt(S.x,S.z),S.z),F.rotation.y=S.heading,o.add(F),F}),Uo=zs.map(S=>{const A=document.createElement("div");return A.className="lm-label npc",A.innerHTML=`<b>💬</b>${S.name}`,At("labels").appendChild(A),A});let Ze=null,ti=Py.map(([S,A,F],J)=>Ty(J,S,A,F));const No=ti.map((S,A)=>{const F=Wy(["#4f46e5","#0d9488","#e11d48","#d97706"][A%4]);return o.add(F),F});let Ne=null,Gr=0;const Yi=Ly(n,(S,A)=>!Eo(S,A,m)),Wr=$y(Yi);o.add(Wr.mesh);const R=qy();o.add(R);const H=Zy();o.add(H);const $=jy();o.add($),Ht.lanterns&&n.lanterns.forEach((S,A)=>u.setLantern(A,!0));const Y=Ce.map(S=>{const A=document.createElement("div");return A.className="lm-label",A.innerHTML=`<b>${S.no}</b>${S.place} <small>${S.name}</small>`,At("labels").appendChild(A),A});function B(){if(At("quest-count").textContent=`${lt.size}/${Ce.length}`,At("quest-list").innerHTML=Ce.map(S=>`<li class="${lt.has(S.key)?"done":""}"><button type="button" data-go="${S.key}"><span class="n">${lt.has(S.key)?"✓":S.no}</span>${S.emoji} ${S.place}<span class="go">${lt.has(S.key)?"봤어요":"가기 →"}</span></button></li>`).join(""),Y.forEach((S,A)=>S.classList.toggle("done",lt.has(Ce[A].key))),At("mode-switch").textContent=bt==="story"?"🗺️ 미니 미션":"📖 이야기 여정",bt==="story"){At("side-title").textContent="📖 이야기 여정",At("side-count").textContent=`${Xi.filter(F=>st.includes(F.key)).length}/${Xi.length}`;const S=F=>{const J=(K==null?void 0:K.key)===F.key,St=st.includes(F.key),ft=Ih(F.key,st),ce=J?"진행 중":St?F.motif:ft?"시작점 →":"🔒";return`<li class="story ${J?"now":""} ${St?"done":""} ${ft?"":"locked"}"><button type="button" data-chapter="${F.key}" ${ft?"":"disabled"}>${St?"✓":F.emoji} ${F.extra?"":`${rs(F)} `}${F.title}<span class="stars">${ce}</span></button></li>`},A=wi.filter(F=>st.includes(F.key)).length;At("side-list").innerHTML=`${Xi.map(S).join("")}<li class="story-more"><span>덧붙인 이야기</span><small>${A}/${wi.length} · 순서 없이</small></li>${wi.map(S).join("")}`}else{const S=Zn.filter(A=>Ht[A.key]).length;At("side-title").textContent="미니 미션",At("side-count").textContent=`${S}/${Zn.length}`,At("side-list").innerHTML=Zn.map(A=>{const F=(_t==null?void 0:_t.key)===A.key,J=Ht[A.key]?"★".repeat(Ht[A.key])+"☆".repeat(3-Ht[A.key]):"";return`<li class="${F?"now":""}"><button type="button" data-mission="${A.key}">${A.emoji} ${A.title}<span class="stars">${F?"진행 중":J||"시작점 →"}</span></button></li>`}).join("")}At("coin-count").textContent=`🪙 ${mt.size}/${mo}`}At("quest-list").addEventListener("click",S=>{const A=S.target.closest("button[data-go]");A&&re(A.dataset.go)}),At("side-list").addEventListener("click",S=>{const A=S.target.closest("button[data-chapter]");if(A&&!K){const St=jn(A.dataset.chapter);se(St.start[0],St.start[1],`${St.emoji} ${rs(St)} ${St.title}`);return}const F=S.target.closest("button[data-mission]");if(!F||_t)return;const J=Zn.find(St=>St.key===F.dataset.mission);se(J.start[0],J.start[1],`${J.emoji} ${J.title}`)});function vt(S){S!==bt&&(_t&&Ki(),K&&Ja(!1),bt=S,Ps($t,S),document.querySelectorAll(".mode-item").forEach(A=>A.setAttribute("aria-checked",String(A.dataset.mode===S))),U=null,S==="story"&&zt(),B())}function zt(){var F;const S=Jl(st)??((F=wi.find(J=>!st.includes(J.key)))==null?void 0:F.key);if(!S)return;const A=jn(S);U={x:A.start[0],z:A.start[1],label:`${A.emoji} ${rs(A)} ${A.title}`}}At("mode-switch").addEventListener("click",()=>{vt(bt==="story"?"tour":"story"),At("intro").hidden&&(bt==="story"?Kt("story","이야기 여정","📖 여덟 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요."):Et("🗺️ 미니 미션으로 바꿨어요",1500),i.focus())}),At("quest").addEventListener("click",S=>{innerWidth<=760&&!S.target.closest("button")&&At("quest").classList.toggle("open")});function Bt(S,A){return Su(v.x,v.z,S,A)}function Wt(S,A){return qi(S,A)>0||A>60}function re(S){const A=Ce.find(F=>F.key===S);A&&(Ne!==null&&dn(),D=Wt(v.x,v.z)?[...Su(v.x,v.z,0,24),...xu(0,24,S)]:xu(v.x,v.z,S),b=D.shift()??null,U={x:A.door[0],z:A.door[1],label:`${A.emoji} ${A.place}`},z=!0,k=0,i.focus())}function se(S,A,F){Ne!==null&&dn(),D=Bt(S,A),b=D.shift()??null,U={x:S,z:A,label:F},z=!0,k=0,i.focus()}function Et(S,A=3500){const F=At("toast");F.textContent=S,F.hidden=!1,clearTimeout(F._h),F._h=window.setTimeout(()=>F.hidden=!0,A)}let Se=0;function Kt(S,A,F,J="",St=2900){const ft=At("banner");ft.className=`banner ${S}`,At("banner-kicker").textContent=A,At("banner-title").textContent=F,At("banner-sub").textContent=J,ft.hidden=!0,ft.offsetWidth,ft.hidden=!1,clearTimeout(Se),Se=window.setTimeout(()=>ft.hidden=!0,St)}function en(S){var J;const A=At("card");if(!S){A.hidden=!0,A.innerHTML="";return}const F=S.href.includes("duduri97.github.io");A.innerHTML=`
      <div class="card-top"><span class="emoji" aria-hidden="true">${S.emoji}</span><div><span class="d-label">${S.no} · ${S.place}</span><h2>${S.name}</h2></div></div>
      <p>${S.line}</p>
      <span class="stat">${S.stat}</span>
      <div class="actions">
        <a class="btn-primary" href="${S.href}" target="_blank" rel="noreferrer" data-open>${F?"데모 열기 ↗":"저장소 열기 ↗"}</a>
        ${F?`<a class="btn-ghost" href="https://github.com/duduri97/${S.repo}" target="_blank" rel="noreferrer">GitHub</a>`:""}
      </div>
      ${Hi?"":'<span class="hint"><kbd>Enter</kbd> 로 열기 · 계속 걸으면 닫혀요</span>'}`,A.hidden=!1,ro("world_card_opened",S.key),U&&Math.hypot(U.x-S.door[0],U.z-S.door[1])<2&&(U=null),lt.has(S.key)||(lt.add(S.key),Ps(g,[...lt]),B(),(J=window.portalBeacon)==null||J.trackAction(),!Vt&&lt.size>=Ce.length?(Vt=!0,Et("🎉 프로젝트 5곳을 모두 둘러봤어요! 고마워요.",5e3)):Et(`${S.emoji} ${S.place} 발견! (${lt.size}/${Ce.length})`,2200))}At("card").addEventListener("click",S=>{q&&S.target.closest("[data-open]")&&ro("world_project_opened",q.key)});function $e(S){Ot&&(Ot=null,pe=null,Ps(Nt,1),At("guide").hidden=!0,S&&(ro("world_guide_completed",bt),bt==="tour"&&Et("👍 이제 자유롭게 다녀요. 남쪽 돌다리를 건너면 한옥 마을이에요 🏯",4500)))}function Re(){if(!Ot||At("intro").hidden===!1)return;const S=X1(Ot,bt,{x:v.x,z:v.z,yaw:C,nearBuilding:!!q,riding:Ne!==null,inStory:!!K});if(!S)return $e(!0);const A=!_t&&!K;if(S!==pe||At("guide").hidden===A){pe=S;const F=Yd[bt];At("guide-n").textContent=`${F.indexOf(S)+1}/${F.length}`,At("guide-text").textContent=$1(S,Hi,Ot.building),At("guide").hidden=!A}}function Qt(){var A;if(!Ot||_t||K)return null;if(pe==="building")return((A=Ot.building)==null?void 0:A.door)??null;if(pe!=="scooter")return null;const S=[...ti].sort((F,J)=>Math.hypot(F.x-v.x,F.z-v.z)-Math.hypot(J.x-v.x,J.z-v.z))[0];return[S.x,S.z]}At("guide-skip").addEventListener("click",()=>{$e(!1),i.focus()});function xn(S){Ze={npc:S,line:0},At("talk-name").textContent=S.name,At("talk-line").textContent=S.lines[0],At("talk").hidden=!1,At("card").hidden=!0}function Pe(){if(Ze){if(Ze.line+=1,Ze.line>=Ze.npc.lines.length)return Nn();At("talk-line").textContent=Ze.npc.lines[Ze.line]}}function Nn(){Ze=null,At("talk").hidden=!0,q&&(At("card").hidden=!1)}function ji(S){Ne=S.id,b=null,D=[],rt=0,v={...v,x:S.x,z:S.z,y:S.y,vy:0,grounded:!0,heading:S.heading},C=S.heading+Math.PI,Et("🛴 스쿠터 탑승! W 가속 · S 브레이크 · A/D 방향 · H 경적",2600)}function dn(){if(Ne===null)return;const S=ti[Ne];ti[Ne]={...S,speed:0};const[A,F]=Cy(S,m);v=io(A,F),v.heading=S.heading,Ne=null}function Zi(){if(Ze)return{label:"다음",run:Pe};if(K){const S=Ne===null?p1(K,v.x,v.z):null;if(S)return{label:S,run:()=>Oh(!0)}}else if(bt==="story"&&!_t&&Ne===null){const S=f1(v.x,v.z,st);if(S)return{label:`${S.emoji} ${rs(S)} 시작`,run:()=>Kd(S.key)}}if(!_t&&!K&&bt==="tour"){const S=Hy(v.x,v.z);if(S)return{label:`${S.emoji} ${S.title} 시작`,run:()=>Rn(S.key)}}if(Ne===null){const S=sy(v.x,v.z);if(S)return{label:`💬 ${S.name}`,run:()=>xn(S)};const A=Ry(ti,v.x,v.z);return A?{label:"🛴 타기",run:()=>ji(A)}:null}return{label:"내리기",run:dn}}function ke(){var S;(S=Zi())==null||S.run()}let qe=null;function zn(){try{qe??(qe=new AudioContext);const S=qe.currentTime;for(const[A,F]of[[660,0],[880,.14]]){const J=qe.createOscillator(),St=qe.createGain();J.type="square",J.frequency.value=A,St.gain.setValueAtTime(1e-4,S+F),St.gain.exponentialRampToValueAtTime(.05,S+F+.02),St.gain.exponentialRampToValueAtTime(1e-4,S+F+.12),J.connect(St).connect(qe.destination),J.start(S+F),J.stop(S+F+.13)}}catch{}Et("빵빵! 🛴",900)}function ln(S){Ne===null&&(rt=S,tt=Ut+(S===2?3.2:2))}function Rn(S){const A=Zn.find(F=>F.key===S);_t=Oy(S,Ut),U=null,b=null,D=[],S==="delivery"&&(Jt.visible=!0),S==="lanterns"&&(n.lanterns.forEach((F,J)=>u.setLantern(J,!1)),$c(ue).night<.6&&(ht=Gy(ue)+ri*.06,Et("🌇 해가 지는 중이에요…",2200))),Kt("start","MISSION",`${A.emoji} ${A.title}`,A.brief),B(),ei()}function Ki(){(_t==null?void 0:_t.key)==="delivery"&&(Jt.visible=!1),(_t==null?void 0:_t.key)==="lanterns"&&!Ht.lanterns&&n.lanterns.forEach((S,A)=>u.setLantern(A,!1)),(_t==null?void 0:_t.key)==="lanterns"&&Ht.lanterns&&n.lanterns.forEach((S,A)=>u.setLantern(A,!0)),_t=null,B(),ei()}function ei(){const S=At("run");if(S.classList.toggle("story",!!K),K){const F=jn(K.key);S.hidden=!1,S.innerHTML=`<span>${F.emoji} ${F.extra?"":`${rs(F)} `}${F.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,At("run-p").textContent=Fh(),At("run-stop").addEventListener("click",()=>{Et("이야기를 멈췄어요. 보라색 표시에서 다시 시작할 수 있어요.",2200),Ja(!1),i.focus()});return}if(!_t){S.hidden=!0,S.innerHTML="";return}const A=Zn.find(F=>F.key===_t.key);S.hidden=!1,S.innerHTML=`<span>${A.emoji} ${A.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,At("run-stop").addEventListener("click",()=>{Et("미션을 멈췄어요.",1500),Ki(),i.focus()})}function jd(){var ce;if(!_t)return;const S=Zn.find(jt=>jt.key===_t.key),A=new Set(_t.done),F=By(_t,n,v.x,v.z,Ut),J=Ut-_t.startedAt,St=At("run-t");if(St){const jt=S.limit?Math.max(0,S.limit-J):J;St.textContent=`${Math.floor(jt/60)}:${String(Math.floor(jt%60)).padStart(2,"0")}`,St.classList.toggle("low",!!S.limit&&jt<15)}const ft=At("run-p");if(ft&&(ft.textContent=_t.key==="delivery"?"→ 전망대":`${_t.done.size}/${_t.key==="errors"?5:n.lanterns.length}`),_t.key==="lanterns")for(const jt of _t.done)A.has(jt)||u.setLantern(jt,!0);if(F)if(F.kind==="progress")Et(_t.key==="errors"?`🧩 꼬인 도형을 고쳤어요 (${F.done}/${F.total})`:`🏮 청사초롱을 켰어요 (${F.done}/${F.total})`,1600);else if(F.kind==="success"){const jt=Ht[F.key]??0;Ht[F.key]=Math.max(jt,F.stars),Ps(y,Ht),Kt("ok","MISSION CLEAR",`${"★".repeat(F.stars)}${"☆".repeat(3-F.stars)}`,`${S.title} 성공! ${Math.round(F.seconds)}초`),(ce=window.portalBeacon)==null||ce.trackAction(),Ki()}else Kt("fail","MISSION FAILED","아쉬워요!",`${F.reason}. 시작점에서 다시 도전해요.`),Ki()}function Zd(){It.remove(_e,le,Le,O),et.lost.parent===It&&et.setLostAt(st.includes("sheep")?"fold":"hill")}function zo(S,A,F){v=io(S,A),b=null,D=[],kt.clear(),F&&(C=Pa([S,A],F),v.heading=C+Math.PI),Bo=!0}function Dh(S,A){Hc()!==A&&(_M(A),Q=0,A?zo(...cs[A].spawn,A==="water"?ls:[cs[A].x+200,cs[A].z]):zo(...S.start,[0,S.start[1]]))}function Uh(S){if(S==="sea")Bc(!1),Ct.setOpen(!1);else if(S==="bread"){const A=st.includes("bread");os.forEach((F,J)=>j.setShared(J,A)),j.setBaskets(A)}else if(S==="sheep")et.setLostAt(st.includes("sheep")?"fold":"hill");else if(S!=="home")fi(S,st.includes(S));else{const A=st.includes("home");Dt.visible=A,P=A?"feast":"wait",gt=[...Cr]}}function Kd(S){var J;const A=jn(S);Ne!==null&&dn(),dt&&fi(dt.key,!0),dt=null,K=u1(S,Ut),U=null,b=null,D=[],Uh(S),S==="bread"&&(os.forEach((St,ft)=>j.setShared(ft,!1)),j.setBaskets(!1),It.add(_e)),S==="sheep"&&(et.setLostAt("hill"),It.add(le)),(S==="creation"||S==="cana")&&fi(S,!1),A.extra&&fi(S,!1),S==="zacchaeus"&&cn.setActive(!0),S==="jonah"&&Bn.setActive(!0),S==="noah"&&(fi("noah",!1),Ae.setRain(!0)),S==="samaritan"&&(fi("samaritan",!1),Un=[v.x-1.6,v.z-1.6],an.startPassers()),S==="home"&&(Dt.visible=!1,P="wait",gt=[...Cr]);const F=$c(ue);A.time==="night"&&F.night<.6?(ht=Ma(ue,.86,ri),Et("🌙 밤이 되는 중이에요…",2200)):A.time==="dusk"&&!(F.dusk>.4&&F.phase>.5)?(ht=Ma(ue,.73,ri),Et("🌇 해가 지는 중이에요…",2200)):A.time==="before-dawn"&&!(F.phase>.05&&F.phase<.18)&&(ht=Ma(ue,.1,ri),Et("🌌 새벽이 오기 전, 어두운 밤이에요…",2200)),E=Ut+1.5,Kt("story",`${rs(A)} · 이야기 여정`,`${A.emoji} ${A.title}`,A.intro,4200),(J=window.portalBeacon)==null||J.trackAction(),ro("world_story_started",S),B(),ei()}function Ja(S){if(!K)return;const A=K.key;K=null,S&&ro("world_story_completed",A),Zd(),Dh(jn(A),null),!S||A==="water"?Uh(A):jn(A).extra&&(dt={key:A,until:Ut+9}),B(),ei()}function Nh(S){try{qe??(qe=new AudioContext);const A=qe.currentTime,F=qe.createOscillator(),J=qe.createGain();F.type="sawtooth",F.frequency.setValueAtTime(520,A),F.frequency.linearRampToValueAtTime(430,A+.45);const St=qe.createOscillator(),ft=qe.createGain();St.frequency.value=22,ft.gain.value=30,St.connect(ft).connect(F.frequency),J.gain.setValueAtTime(1e-4,A),J.gain.exponentialRampToValueAtTime(Math.max(2e-4,.05*S),A+.05),J.gain.exponentialRampToValueAtTime(1e-4,A+.5),F.connect(J).connect(qe.destination),F.start(A),St.start(A),F.stop(A+.52),St.stop(A+.52)}catch{}}function zh(){if(!K||W!==null)return null;const S=Sr(K);return S.hidden?null:S.targets.includes("father")?gt:Cu(K,v.x,v.z)}function Fh(){if(!K)return"";const S=Sr(K);if(K.key==="sheep"&&K.step===0){const A=Pu(Math.hypot(Mr[0]-v.x,Mr[1]-v.z));return A>.88?"바로 옆이에요!":A>.7?"메에— 아주 가까워요":A>.45?"메에— 소리가 커져요":A>.2?"메에… 멀리서 들려요":"소리가 안 들려요"}if(K.key==="creation")return`${S.hint} (${K.done.size}/7일)`;if(K.key==="noah"&&K.step===0)return`${S.hint} (${K.done.size}/7쌍)`;if(K.key==="cana"&&K.step<6){const A=Math.floor(K.step/2)*2+(K.step%2===1?K.done.size:0);return`${S.hint} · 항아리 ${A}/6`}return K.key==="bread"&&K.step===0?`${S.hint} (${K.done.size}/${S.targets.length}) · 떡 5 · 물고기 2`:K.key==="water"&&K.step===1?Q>.05?"가라앉고 있어요! 불빛 쪽으로 눈을 돌려요":S.hint:S.targets.length>1?`${S.hint} (${K.done.size}/${S.targets.length})`:S.hint}function Jd(S){var F;const A=jn(S.key);switch(S.effect){case"create":case"rest":{const J=S.kind==="step"?S.done:7;Oe.setDay(J),J===1&&(ht=Ma(ue,.3,ri));const St=[["💡 빛이 생겼어요","깜깜한 어둠 속에 첫 빛이 비쳐요"],["☁️ 하늘과 물","위로는 구름, 아래로는 물이 나뉘어요"],["🌱 땅과 풀과 나무","분수 둘레에 풀꽃과 나무가 자라요"],["☀️ 해와 달","낮과 밤을 비출 빛이 걸렸어요"],["🐟 물고기와 새","물에는 물고기, 하늘에는 새가 날아요"],["🐄 들짐승과 사람","동물들이 모이고, 사람도 함께 있어요"]];J<7?Kt("story",`${["첫","둘","셋","넷","다섯","여섯"][J-1]}째 날`,St[J-1][0],St[J-1][1],2400):ln(1);break}case"gather":{const J=go.findIndex(St=>St===S.at);if(J>=0&&!Hn.includes(J)){Hn.push(J);const St=Ae.pairs[J].position;Di.push([St.x,St.z]),Et(`🐾 ${A1[Xd[J]]} 한 쌍이 따라와요 (${Hn.length}/${go.length})`,2e3)}Hn.length===go.length&&Kt("story","노아의 방주","🐾 일곱 쌍이 다 모였어요","서쪽 바닷가의 방주로 데려가요.",2800);break}case"rainbow":Hn.forEach(J=>Ae.resetPair(J,!0)),Hn=[],Di=[],Ae.setRain(!1),Ae.setRainbow(!0);break;case"draw":It.add(Le),Et("🪣 물을 길었어요",1400);break;case"pour":case"wine":{const J=Rr.findIndex(St=>St===S.at);J>=0&&xe.setFilled(J,!0),(S.effect==="wine"||S.kind==="step"&&S.done===S.total)&&It.remove(Le),S.effect==="wine"&&(xe.setWine(!0),It.add(O),Kt("story","가나의 혼인잔치","🍷 물이 포도주가 되었어요","한 잔 떠서 잔치를 맡은 이에게 가져가요."));break}case"wedding":It.remove(O),xe.setFeast(!0);break;case"bandage":an.setStage("bandaged"),Et("🩹 상처를 씻고 싸맸어요",1800);break;case"mount":an.setStage("riding"),Et("🫏 나그네를 나귀에 태웠어요. 천천히 걸어요",2400);break;case"inn":an.setStage("inn"),Un=null;break;case"sea-open":Bc(!0),Ct.setOpen(!0),Kt("story","홍해를 건너다","🌊 바다가 갈라졌어요!","양옆에 물이 벽처럼 섰어요. 마른 땅을 밟고 건너요.");break;case"sea-close":Bc(!1),Ct.setOpen(!1);break;case"share":{let J=0;os.forEach(([St,ft],ce)=>{Math.hypot(St-v.x,ft-v.z)<Math.hypot(os[J][0]-v.x,os[J][1]-v.z)&&(J=ce)}),j.setShared(J,!0),S.kind==="step"&&Et(`🍞 나눴어요 (${S.done}/${S.total}) · 바구니는 그대로 떡 5개, 물고기 2마리`,2200);break}case"baskets":j.setBaskets(!0),It.remove(_e);break;case"carry":It.add(et.lost),et.lost.position.set(0,1.55,-.35),et.lost.rotation.set(0,Math.PI/2,0),et.lost.scale.setScalar(.62),Nh(1),Kt("story","잃은 양 한 마리","🐑 찾았다!","어깨에 메고 우리로 돌아가요.");break;case"fold":It.remove(le),et.setLostAt("fold");break;case"father-run":P="run",Et("🏮 저 멀리 대문에서 누군가 달려와요",2600);break;case"embrace":P="walk",ln(1),Kt("story","돌아온 아들","🤗 아버지가 꼭 안아 줘요",'"어서 오너라. 잔치를 열자꾸나."');break;case"feast":P="feast",Dt.visible=!0,n.lanterns.forEach((J,St)=>u.setLantern(St,!0));break;case"blocked":Et("👀 키 큰 이웃들에 가려 하나도 안 보여요. 저 느티나무라면…",3200);break;case"climb":case"see":W=S.kind==="step"?S.done-1:null,b=null,D=[],S.effect==="climb"?Et(`🌳 영차! (${(W??0)+1}/3)`,1e3):(cn.setStage("passing"),C=Pa([Ca[2][0],Ca[2][2]],[22,606]),L=.42,Kt("story","삭개오","🏮 등불 행렬이 보여요!","환한 빛이 마을 길을 따라 다가와요."));break;case"down":W=null,zo(16.8,596.3,[40,597.5]),cn.setStage("stopped"),Kt("story","삭개오",'"어서 내려오너라"','"오늘은 네 집에 머물고 싶구나."');break;case"welcome":cn.setStage("home"),Et("🍚 손님을 맞아 밥상을 차렸어요. 이제 이웃에게 갚을 차례예요",2800);break;case"repay":case"fourfold":{const J=Bs.findIndex(St=>St===S.at);J>=0&&cn.setRepaid(J,!0),S.kind==="step"&&Et(`🪙 한 닢은 네 닢으로 (${S.done}/${S.total})`,1600);break}case"sail":Li.setStage("sea"),ct=Ut,nt=!1,Kt("story","물 위를 걷다","✨ 물 위에 빛이 있어요","불빛을 화면 가운데 두고 걸어요. 눈을 돌리면 가라앉아요.",4200);break;case"calm":Q=0,Li.setStage("calm"),Kt("story","물 위를 걷다","🤝 두려워하지 않아도 돼요","바람이 멎었어요. 함께 배로 돌아가요.");break;case"ashore":break;case"storm":Bn.setStage("storm"),Ae.setRain(!0),Kt("story","요나와 큰 물고기","⛈️ 폭풍이 몰아쳐요!","뱃머리 앞으로 커다란 물고기가 떠올라요.");break;case"swallow":Bn.setStage("belly"),Ae.setRain(!1),Kt("story","요나와 큰 물고기","🐋 물고기 뱃속","깜깜하지만 다친 데는 없어요. 등불을 켜 볼까요?");break;case"lamp":case"three-days":{const J=Ch.findIndex(St=>St===S.at);J>=0&&Bn.setLamp(J,!0),Et(S.effect==="three-days"?"🏮 셋째 날. 안쪽에서 따뜻한 빛이 비쳐요":`🏮 ${S.kind==="step"&&S.done===2?"둘째":"첫째"} 날이 지나요`,2e3);break}case"spit":Bn.setStage("ashore"),Kt("story","요나와 큰 물고기","🏖️ 다시 땅을 밟았어요","물고기가 바닷가에 내려 주고 돌아가요.");break;case"city":Bn.setStage("city");break}if(S.kind==="step"&&K&&A.extra&&Dh(A,Sr(K).zone??null),S.kind==="done"){st.includes(S.key)||st.push(S.key),Ps(xt,st),Ja(!0);const J=!A.extra&&Jl(st)===null;Kt("ok",`${rs(A)} 끝 · 모티브: ${A.motif}`,`${A.emoji} ${A.title}`,A.outro,5200),(F=window.portalBeacon)==null||F.trackAction(),J?window.setTimeout(()=>Et("📖 처음 이레부터 잔치까지, 이야기 여정을 모두 마쳤어요. 함께 걸어 줘서 고마워요!",6e3),5400):wi.every(St=>st.includes(St.key))&&A.extra?window.setTimeout(()=>Et("📖 덧붙인 이야기 세 편도 모두 만났어요. 고마워요!",5e3),5400):zt()}}function Oh(S=!1){if(!K)return;const A=d1(K,v.x,v.z,Ut,{act:S,father:gt});if(A&&Jd(A),!K)return;const F=At("run-p");F&&(F.textContent=Fh());const J=At("run-t");if(J){const St=Ut-K.startedAt;J.textContent=`${Math.floor(St/60)}:${String(Math.floor(St%60)).padStart(2,"0")}`}if(K.key==="sheep"&&K.step===0&&Ut>E){const St=Pu(Math.hypot(Mr[0]-v.x,Mr[1]-v.z));E=Ut+2.6-St*1.4,St>.15&&Nh(St*St)}}function Qd(S){if((K==null?void 0:K.key)!=="water"||K.step!==1)return;const A=[v.x,v.z],F=Ut-ct,J=ya?0:x1(F);C+=J*S,J&&!nt&&(nt=!0,Et(Hi?"💨 바람이 불어요! 화면을 끌어 불빛을 다시 봐요":"💨 바람이 불어요! 마우스로 끌어 불빛을 다시 봐요",3e3)),Q=_1(Q,g1(C,A,ls),S,Hi?1.05:Gd),Q>=1&&(Q=0,ct=Ut,zo(...cs.water.spawn,ls),Et("🤝 손을 내밀어 건져 주었어요. 불빛을 보며 다시 걸어 봐요",3400))}const kh={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyQ:"q",KeyZ:"q",KeyC:"c"};addEventListener("keydown",S=>{var F;if(At("intro").hidden===!1||S.target.closest("input, textarea, summary, a, button")&&S.code!=="Escape"&&(S.code==="Space"||S.code==="Enter")||!At("bigmap").hidden&&S.code!=="KeyM"&&S.code!=="Escape")return;const A=kh[S.code];A?(kt.add(A),A!=="q"&&A!=="c"&&(b=null,D=[],rt&&(rt=0)),S.preventDefault()):S.code==="Space"?(V=!0,S.preventDefault()):S.code==="KeyE"&&!S.repeat?ke():S.code==="KeyH"&&!S.repeat?zn():S.code==="Digit1"&&!S.repeat?ln(1):S.code==="Digit2"&&!S.repeat?ln(2):S.code==="KeyM"&&!S.repeat?Zs():S.code==="KeyR"&&!S.repeat?(G=!G,At("btn-run").setAttribute("aria-pressed",String(G)),Et(G?"🏃 달리기 켜짐":"🚶 걷기",1200)):S.code==="Enter"&&q?(F=At("card").querySelector("[data-open]"))==null||F.click():S.code==="Escape"&&(La.open=!1,At("bigmap").hidden||Zs(!1),Ze&&Nn()),S.shiftKey&&kt.add("shift")}),addEventListener("keyup",S=>{const A=kh[S.code];A&&kt.delete(A),S.shiftKey||kt.delete("shift")}),addEventListener("blur",()=>kt.clear());const Bh=new Bf;let $n=null,Qa=!1;if(i.addEventListener("pointerdown",S=>{i.setPointerCapture(S.pointerId),$n={id:S.pointerId,x:S.clientX,y:S.clientY,moved:!1}}),i.addEventListener("pointermove",S=>{if(!$n||$n.id!==S.pointerId)return;const A=S.clientX-$n.x,F=S.clientY-$n.y;!$n.moved&&Math.hypot(A,F)<5||($n.moved=!0,Qa=!0,i.classList.add("dragging"),C-=A*.006,L=Math.min(1.25,Math.max(.08,L+F*.004)),$n.x=S.clientX,$n.y=S.clientY)}),i.addEventListener("pointerup",S=>{if(!$n||$n.id!==S.pointerId)return;const A=!$n.moved;if($n=null,Qa=!1,i.classList.remove("dragging"),!A||Ne!==null)return;const F=i.getBoundingClientRect();Bh.setFromCamera(new pt((S.clientX-F.left)/F.width*2-1,-((S.clientY-F.top)/F.height)*2+1),_);const J=Bh.intersectObjects(f,!1)[0];J&&(D=[],b=[J.point.x,J.point.z],z=!1,k=0)}),i.addEventListener("wheel",S=>{S.preventDefault(),w=Math.min(40,Math.max(5,w*(1+Math.sign(S.deltaY)*.1)))},{passive:!1}),Hi){document.querySelector(".intro-keys").innerHTML="<li>왼쪽 원으로 이동</li><li>노란 버튼: 타기·대화</li><li>끌어서 시점</li><li>지도 눌러 크게</li>";const S=At("joy"),A=At("joy-knob");let F=null;const J=ft=>{const ce=S.getBoundingClientRect();let jt=(ft.clientX-(ce.left+ce.width/2))/(ce.width/2),Ke=(ft.clientY-(ce.top+ce.height/2))/(ce.height/2);const Ve=Math.hypot(jt,Ke);Ve>1&&(jt/=Ve,Ke/=Ve),Z.x=jt,Z.y=-Ke,A.style.transform=`translate(${jt*34}px, ${Ke*34}px)`,b=null,rt=0};S.addEventListener("pointerdown",ft=>{F=ft.pointerId,S.setPointerCapture(ft.pointerId),J(ft)}),S.addEventListener("pointermove",ft=>ft.pointerId===F&&J(ft));const St=()=>{F=null,Z.x=Z.y=0,A.style.transform=""};S.addEventListener("pointerup",St),S.addEventListener("pointercancel",St),At("btn-jump").addEventListener("click",()=>Ne!==null?zn():V=!0),At("btn-run").addEventListener("click",()=>{G=!G,At("btn-run").setAttribute("aria-pressed",String(G))}),At("btn-act").addEventListener("click",ke),At("btn-emote").addEventListener("click",()=>ln(rt===1?2:1))}const Fo=-580,Oo=-580,Hh=1160,tp=1450,Ye=Rs?1:1.4,Ms=document.createElement("canvas");Ms.width=Math.round(Hh*Ye),Ms.height=Math.round(tp*Ye),(function(){const A=Ms.getContext("2d"),F=ft=>(ft-Fo)*Ye,J=ft=>(ft-Oo)*Ye;A.fillStyle="#9ed8e6",A.fillRect(0,0,Ms.width,Ms.height);const St=(ft,ce,jt,Ke)=>{A.beginPath();for(let Ve=0;Ve<=160;Ve++){const nn=Ve/160*Math.PI*2,vi=jt(nn)-Ke,Mi=ft+vi*Math.cos(nn),yi=ce-vi*Math.sin(nn);Ve?A.lineTo(F(Mi),J(yi)):A.moveTo(F(Mi),J(yi))}A.closePath()};for(const[ft,ce]of[[0,"#efe0bd"],[8,"#cfe7b5"]])St(0,0,jt=>Lo(jt)/Vn,ft),A.fillStyle=ce,A.fill(),St(Ln.x,Ln.z,yh,ft),A.fillStyle=ce,A.fill();A.fillStyle="#bfe0a2";for(const ft of e.parks)A.fillRect(F(ft.x-ft.hx),J(ft.z-ft.hz),ft.hx*2*Ye,ft.hz*2*Ye);A.strokeStyle="#ffffff";for(const ft of e.roads)A.lineWidth=Math.max(2,ft.width*Ye),A.beginPath(),ft.horizontal?(A.moveTo(F(ft.from),J(ft.at)),A.lineTo(F(ft.to),J(ft.at))):(A.moveTo(F(ft.at),J(ft.from)),A.lineTo(F(ft.at),J(ft.to))),A.stroke();A.fillStyle="rgba(113, 113, 122, 0.4)";for(const ft of e.buildings)A.fillRect(F(ft.x-ft.hx),J(ft.z-ft.hz),ft.hx*2*Ye,ft.hz*2*Ye);A.strokeStyle="#f8f5ee",A.lineCap="round",A.lineWidth=4*Ye;for(const ft of Ce)A.beginPath(),A.moveTo(F(0),J(0)),A.lineTo(F(ft.door[0]),J(ft.door[1])),A.stroke();A.lineWidth=6*Ye,A.beginPath(),A.moveTo(F(0),J(0)),A.lineTo(F(0),J(qt.z0)),A.stroke(),A.fillStyle="#d6cdbb",A.fillRect(F(qt.x-qt.half),J(qt.z0),qt.half*2*Ye,(qt.z1-qt.z0)*Ye),A.beginPath(),A.arc(F(0),J(0),Ti*Ye,0,Math.PI*2),A.fillStyle="#f8f5ee",A.fill(),A.strokeStyle="#e2cfa8";for(const ft of n.lanes)A.lineWidth=ft.width*Ye,A.beginPath(),A.moveTo(F(ft.a[0]),J(ft.a[1])),A.lineTo(F(ft.b[0]),J(ft.b[1])),A.stroke();A.fillStyle="#4b5563";for(const ft of n.houses)A.fillRect(F(ft.x-ft.hx),J(ft.z-ft.hz),ft.hx*2*Ye,ft.hz*2*Ye);A.fillStyle="#6fb7c4",A.beginPath(),A.ellipse(F(Ue.x),J(Ue.z),Ue.rx*Ye,Ue.rz*Ye,0,0,Math.PI*2),A.fill(),A.fillStyle="#b4432f",A.fillRect(F(n.pavilion.x-4),J(n.pavilion.z-4),8*Ye,8*Ye)})();const tc=At("minimap"),Xt=tc.getContext("2d"),ys=120;function ep(){if(_t){const A=Au(_t,n,v.x,v.z);if(A)return{pts:Bt(A[0],A[1]),label:""}}if(K){const A=zh();return A?{pts:K.key==="sea"?[A]:Bt(A[0],A[1]),label:""}:null}if(U)return b?{pts:[b,...D],label:U.label}:{pts:Bt(U.x,U.z),label:U.label};const S=Qt();return S&&{pts:Bt(S[0],S[1]),label:""}}function np(){const S=tc.width,A=S/2/ys,F=Math.cos(C),J=Math.sin(C),St=(te,De)=>{const vn=(te-v.x)*A,Mt=(De-v.z)*A;return[S/2+vn*F-Mt*J,S/2+vn*J+Mt*F]},ft=([te,De],vn)=>{const Mt=te-S/2,he=De-S/2,fe=Math.hypot(Mt,he),ze=S/2-vn;return fe>ze?[S/2+Mt/fe*ze,S/2+he/fe*ze]:[te,De]};Xt.setTransform(1,0,0,1,0,0),Xt.fillStyle="#9ed8e6",Xt.fillRect(0,0,S,S),Xt.save(),Xt.translate(S/2,S/2),Xt.rotate(C),Xt.scale(A/Ye,A/Ye),Xt.translate(-(v.x-Fo)*Ye,-(v.z-Oo)*Ye),Xt.drawImage(Ms,0,0),Xt.restore();const ce=ep();if(ce){const te=[St(v.x,v.z),...ce.pts.map(([vn,Mt])=>St(vn,Mt))];for(const[vn,Mt]of[[9,"rgba(66, 32, 6, 0.55)"],[5,"#facc15"]])Xt.lineWidth=vn,Xt.strokeStyle=Mt,Xt.lineJoin="round",Xt.lineCap="round",Xt.beginPath(),te.forEach(([he,fe],ze)=>ze?Xt.lineTo(he,fe):Xt.moveTo(he,fe)),Xt.stroke();const De=ft(te[te.length-1],14);Xt.beginPath(),Xt.arc(De[0],De[1],9,0,Math.PI*2),Xt.fillStyle="#facc15",Xt.fill(),Xt.lineWidth=3,Xt.strokeStyle="#422006",Xt.stroke()}Xt.fillStyle="#eab308",Yi.forEach((te,De)=>{if(mt.has(De)||Math.hypot(te.x-v.x,te.z-v.z)>ys)return;const[vn,Mt]=St(te.x,te.z);Xt.beginPath(),Xt.arc(vn,Mt,4.5,0,Math.PI*2),Xt.fill()});for(const te of ti){if(te.id===Ne||Math.hypot(te.x-v.x,te.z-v.z)>ys)continue;const[De,vn]=St(te.x,te.z);Xt.fillStyle="#0d9488",Xt.fillRect(De-5,vn-5,10,10)}for(const te of zs){if(Math.hypot(te.x-v.x,te.z-v.z)>ys)continue;const[De,vn]=St(te.x,te.z);Xt.beginPath(),Xt.arc(De,vn,5,0,Math.PI*2),Xt.fillStyle="#ffffff",Xt.fill(),Xt.lineWidth=2.5,Xt.strokeStyle="#7c3aed",Xt.stroke()}const jt=(te,De,vn,Mt=16)=>{Xt.beginPath(),Xt.arc(te[0],te[1],Mt,0,Math.PI*2),Xt.fillStyle=De,Xt.fill(),Xt.lineWidth=3,Xt.strokeStyle="#ffffff",Xt.stroke(),Xt.fillStyle="#ffffff",Xt.font=`bold ${Mt+1}px sans-serif`,Xt.textAlign="center",Xt.textBaseline="middle",Xt.fillText(vn,te[0],te[1]+1)};if(!_t&&bt==="tour")for(const te of Zn)Math.hypot(te.start[0]-v.x,te.start[1]-v.z)<ys*1.6&&jt(ft(St(...te.start),18),"#eab308",te.emoji,13);if(!K&&bt==="story")for(const te of va(st)){const De=jn(te);Math.hypot(De.start[0]-v.x,De.start[1]-v.z)<ys*(De.extra?1:2.5)&&jt(ft(St(...De.start),18),"#7c3aed",De.emoji,13)}(K==null?void 0:K.key)==="home"&&P!=="wait"&&jt(ft(St(...gt),14),"#78716c","🏠",10);for(const te of Ce)jt(ft(St(te.x,te.z),20),lt.has(te.key)?"#059669":"#4f46e5",String(te.no));const Ke=ft(St(v.x,v.z-ys*3),13),Ve=At("map-n");Ve.style.left=`${Ke[0]/S*100}%`,Ve.style.top=`${Ke[1]/S*100}%`;const nn=Math.sin(v.heading),vi=Math.cos(v.heading),Mi=nn*F-vi*J,yi=nn*J+vi*F;Xt.save(),Xt.translate(S/2,S/2),Xt.rotate(Math.atan2(Mi,-yi)),Xt.beginPath(),Xt.moveTo(0,-17),Xt.lineTo(12,12),Xt.lineTo(0,6),Xt.lineTo(-12,12),Xt.closePath(),Xt.fillStyle=Ne!==null?"#0d9488":"#18181b",Xt.fill(),Xt.strokeStyle="#ffffff",Xt.lineWidth=3,Xt.stroke(),Xt.restore()}tc.addEventListener("click",()=>Zs(!0));const Ji=At("bigmap-canvas"),je=Ji.getContext("2d"),ko=Ji.width/Hh,Ui=(S,A)=>[(S-Fo)*ko,(A-Oo)*ko];function ip(){je.drawImage(Ms,0,0,Ji.width,Ji.height),je.font="700 16px Pretendard, sans-serif",je.textAlign="center",je.fillStyle="rgba(24, 24, 27, 0.75)";const[S,A]=Ui(Ln.x+95,Ln.z-150);je.fillText("🏯 한옥 마을",S,A);const[F,J]=Ui(qt.x+30,(qt.z0+qt.z1)/2);je.fillText("돌다리",F,J);const St=(jt,Ke,Ve,nn)=>{je.beginPath(),je.arc(jt[0],jt[1],nn,0,Math.PI*2),je.fillStyle=Ke,je.fill(),je.lineWidth=3,je.strokeStyle="#fff",je.stroke(),je.fillStyle="#fff",je.font=`bold ${nn}px sans-serif`,je.textBaseline="middle",je.fillText(Ve,jt[0],jt[1]+1)};if(bt==="tour")for(const jt of Zn)St(Ui(...jt.start),"#eab308",jt.emoji,15);else for(const jt of va(st))St(Ui(...jn(jt).start),"#7c3aed",jn(jt).emoji,15);for(const jt of Ce)St(Ui(jt.x,jt.z),lt.has(jt.key)?"#059669":"#4f46e5",String(jt.no),15);const[ft,ce]=Ui(v.x,v.z);je.beginPath(),je.arc(ft,ce,8,0,Math.PI*2),je.fillStyle="#18181b",je.fill(),je.lineWidth=3,je.strokeStyle="#facc15",je.stroke()}function Zs(S=At("bigmap").hidden){At("bigmap").hidden=!S,S?ip():i.focus()}At("bigmap-close").addEventListener("click",()=>Zs(!1)),At("bigmap").addEventListener("click",S=>{S.target===At("bigmap")&&Zs(!1)}),Ji.addEventListener("click",S=>{const A=Ji.getBoundingClientRect(),F=(S.clientX-A.left)/A.width*Ji.width,J=(S.clientY-A.top)/A.height*Ji.height;Zs(!1);for(const ce of Ce){const[jt,Ke]=Ui(ce.x,ce.z);if(Math.hypot(F-jt,J-Ke)<22)return re(ce.key)}if(bt==="story")for(const ce of va(st)){const jt=jn(ce),[Ke,Ve]=Ui(...jt.start);if(Math.hypot(F-Ke,J-Ve)<22&&!K)return se(jt.start[0],jt.start[1],`${jt.emoji} ${rs(jt)} ${jt.title}`)}for(const ce of Zn){const[jt,Ke]=Ui(...ce.start);if(bt==="tour"&&Math.hypot(F-jt,J-Ke)<22&&!_t)return se(ce.start[0],ce.start[1],`${ce.emoji} ${ce.title}`)}const St=F/ko+Fo,ft=J/ko+Oo;Eo(St,ft,m)||se(St,ft,"📍 고른 곳")});const sp=new ne("#d4eaf7"),rp=new ne("#f7c59f"),op=new ne("#1b2140"),ec=new ne,ap=h.material,cp=new ne("#7cc6e2"),lp=new ne("#1e3a5f"),hp=new ne("#4b5563");let Vh="";function fp(){const S=$c(ue);ec.copy(sp).lerp(rp,S.dusk*.85).lerp(op,S.night).lerp(hp,Gt*.8*(1-S.night)),o.background.copy(ec),o.fog.color.copy(ec),c.intensity=.15+2.3*S.sun*(1-.65*Gt),c.color.set("#fff6e8").lerp(new ne("#ffb070"),S.dusk),l.intensity=.5+1.4*S.sun*(1-.35*Gt),l.color.set("#ffffff").lerp(new ne("#7d8ad6"),S.night),l.groundColor.set("#a9c99a").lerp(new ne("#2b3350"),S.night),ap.color.copy(cp).lerp(lp,S.night),u.setNight(S.night),d.setNight(S.night);for(const F of No)F.setHeadlight(S.night);const A=S.night>.5?"🌙 밤":S.dusk>.4?S.phase<.5?"🌅 새벽":"🌇 노을":"☀️ 낮";return A!==Vh&&(Vh=A,At("clock").textContent=A),S.night}function Gh(){const S=i.getBoundingClientRect();t.setSize(S.width,S.height,!1),_.aspect=S.width/Math.max(1,S.height),_.fov=_.aspect<.8?70:55,_.updateProjectionMatrix()}addEventListener("resize",Gh),Gh();const Wh=new N,Xh=new N,ni=new N;let Bo=!0,nc=0,$h=0;const qh=new E0;Ar.far=Rs?95:150;const ic=new Bf,Yh=[];o.traverse(S=>{["buildings","landmark","houses","gate","pavilion","belly"].includes(S.name)&&Yh.push(S)});function up(S){const A=Ne!==null?Math.max(w,16):W!==null?Math.min(w,9):Hc()==="belly"?Math.min(w,11):w,F=Ne!==null?Math.min(L,.32):L,J=v.x+Math.sin(C)*Math.cos(F)*A,St=v.z+Math.cos(C)*Math.cos(F)*A;let ft=v.y+1.7+Math.sin(F)*A;const ce=new N(v.x,v.y+1.6,v.z),jt=new N(J,ft,St),Ke=jt.distanceTo(ce);ic.set(ce,jt.sub(ce).normalize()),ic.far=Ke;const Ve=ic.intersectObjects(Yh,!0)[0],nn=Ve?Math.max(2.2,Ve.distance-.7)/Ke:1,vi=v.x+(J-v.x)*nn,Mi=v.z+(St-v.z)*nn;ft=v.y+1.7+(ft-v.y-1.7)*nn,ft=Math.max(ft,Zt(vi,Mi)+1.2),ni.set(vi,ft,Mi);const yi=Bo||ya?1:1-Math.exp(-S*10);Wh.lerp(ni,yi),Xh.lerp(ni.set(v.x,v.y+1.6,v.z),Bo?1:1-Math.exp(-S*14)),_.position.copy(Wh),_.lookAt(Xh),Bo=!1}function jh(S,A,F,J){ni.set(S,A,F);const St=ni.distanceTo(_.position);return ni.project(_),ni.z<1&&St<J&&Math.abs(ni.x)<1.1&&Math.abs(ni.y)<1.1?[(ni.x+1)/2*i.clientWidth,(1-ni.y)/2*i.clientHeight]:null}let Zh="";function Kh(){const S=qh.getDelta(),A=Math.min(.05,S),F=qh.elapsedTime;Ut+=A,ht!==null?(ue=Math.min(ht,ue+Math.min(1,S)*ri*.12),ue>=ht&&(ht=null)):ya||(ue+=A),Gt+=(((K==null?void 0:K.key)==="jonah"&&Hc()==="ship"?1:0)-Gt)*Math.min(1,A*1.5),$h=fp(),kt.has("q")&&(C+=A*1.8),kt.has("c")&&(C-=A*1.8);const J=(kt.has("f")?1:0)-(kt.has("b")?1:0)+Z.y,St=(kt.has("r")?1:0)-(kt.has("l")?1:0)+Z.x;let ft=0;if(Ne!==null){const Mt=Ay(ti[Ne],{throttle:Math.max(-1,Math.min(1,J)),steer:Math.max(-1,Math.min(1,St))},A,m);if(ti[Ne]=Mt,Mt.bumped&&Math.abs(Mt.speed)>2&&Et("쿵! 💥",700),v={...v,x:Mt.x,z:Mt.z,y:Mt.y,heading:Mt.heading,moving:Math.abs(Mt.speed)>.2,grounded:!0,vy:0},ft=Math.abs(Mt.speed),Gr+=(St-Gr)*Math.min(1,A*8),!Qa&&!kt.has("q")&&!kt.has("c")&&Math.abs(Mt.speed)>1){const he=Mt.heading+Math.PI,fe=Math.atan2(Math.sin(he-C),Math.cos(he-C));C+=fe*Math.min(1,A*2.5)}}else if(W!==null){const[Mt,he,fe]=Ca[W],ze=1-Math.exp(-A*9),En=Zt(yr[0],yr[1])+he;v={...v,x:v.x+(Mt-v.x)*ze,z:v.z+(fe-v.z)*ze,y:v.y+(En-v.y)*ze,vy:0,grounded:!0,moving:!1},W===2&&(v.heading=.35),V=!1,b=null}else{const Mt=G||kt.has("shift")||Math.hypot(Z.x,Z.y)>.95;let[he,fe]=DM({forward:J,right:St,run:Mt,yaw:C});if(he===0&&fe===0&&b){const En=NM(v,b,Mt||z);En?[he,fe]=En:b=D.shift()??null}Q>0&&(he*=1-.7*Q,fe*=1-.7*Q);const ze=[v.x,v.z];v=UM(v,he,fe,V&&!rt,A,m),V=!1,b&&Math.hypot(v.x-ze[0],v.z-ze[1])<.01?(k+=A,k>.6&&(b=null,D=[])):k=0,ft=Math.hypot(he,fe)*(v.moving?1:0),ft>.5&&rt&&(rt=0)}rt&&Ut>tt&&(rt=0),v.grounded&&!yt&&(at=F),yt=v.grounded;const ce=Ne!==null?ti[Ne]:null;Rt.position.set(v.x,v.y+(ce?.55:0)-Q*1.5,v.z);const jt=v.heading-Rt.rotation.y;Rt.rotation.y+=Math.atan2(Math.sin(jt),Math.cos(jt))*Math.min(1,A*(ce?20:12)),ce&&Rt.position.add(ni.set(-Math.sin(ce.heading)*.25,0,-Math.cos(ce.heading)*.25)),Rt.animate(F,{speed:ft,grounded:v.grounded,emote:rt,riding:!!ce,landed:F-at}),ti.forEach((Mt,he)=>{const fe=No[he];fe.position.set(Mt.x,Mt.y,Mt.z),fe.rotation.y=Mt.heading,fe.setSpeed(Mt.speed*A*20,he===Ne?Gr:0)}),Ar.x=v.x,Ar.z=v.z,zs.forEach((Mt,he)=>{const fe=js[he],En=Math.hypot(v.x-Mt.x,v.z-Mt.z)<6?Math.atan2(v.x-Mt.x,v.z-Mt.z):Mt.heading,Ho=Math.atan2(Math.sin(En-fe.rotation.y),Math.cos(En-fe.rotation.y));fe.rotation.y+=Ho*Math.min(1,A*4),fe.animate(F+he*1.7,{speed:0,grounded:!0,emote:(Ze==null?void 0:Ze.npc)===Mt?1:0,riding:!1,landed:9})}),Ze&&Math.hypot(v.x-Ze.npc.x,v.z-Ze.npc.z)>Ud+2&&Nn();const Ke=Dy(Yi,mt,v.x,v.z);if(Ke.length){for(const he of Ke)mt.add(he),Wr.pop(he);Ps(M,[...mt]),B();const Mt=At("coin-count");Mt.classList.remove("bump"),Mt.offsetWidth,Mt.classList.add("bump"),mt.size>=mo?Kt("ok","COLLECTION","🪙 엽전 30개 완성!","섬 구석구석을 다 돌아봤네요. 고마워요!"):Et(`🪙 엽전 ${mt.size}/${mo}`,900)}jd(),Oh(),Qd(A),Wr.update(F,mt),R.visible=bt==="tour",R.update(F,(_t==null?void 0:_t.key)??(K?"delivery":null)),H.update(F,(_t==null?void 0:_t.key)==="errors"?_t.done:Ht.errors?new Set([0,1,2,3,4]):new Set,(_t==null?void 0:_t.key)==="errors");const Ve=_t?Au(_t,n,v.x,v.z):zh()??Qt();$.place((Ve==null?void 0:Ve[0])??0,(Ve==null?void 0:Ve[1])??0,!!Ve&&(_t==null?void 0:_t.key)!=="errors",F);const nn=bt==="story";if(j.visible=et.visible=nn,Dt.visible=nn&&(P==="feast"||st.includes("home")),de.update(F,K||!nn?new Set:va(st)),Ct.update(F,A),Oe.visible=Ae.visible=xe.visible=an.visible=nn,nn)if(Oe.update(F),xe.update(F),Ae.update(F,A,Rt.position),Hn.length&&(Di=Lu(Di,[v.x,v.z],2.6),Hn.forEach((Mt,he)=>{const fe=Ae.pairs[Mt],[ze,En]=Di[he],Ho=Math.hypot(ze-fe.position.x,En-fe.position.z);Ho>.001&&(fe.rotation.y=Math.atan2(ze-fe.position.x,En-fe.position.z)),fe.position.set(ze,Zt(ze,En),En),fe.animals.forEach(dp=>dp.animate(F,Ho/Math.max(A,.001)/4))})),Ae.pairs.forEach((Mt,he)=>{Hn.includes(he)||Mt.animals.forEach(fe=>fe.animate(F,0))}),(K==null?void 0:K.key)==="samaritan"&&Un){const Mt=Un;Un=Lu([Un],[v.x,v.z],2.2)[0];const he=Math.hypot(Un[0]-Mt[0],Un[1]-Mt[1]);he>.001&&(vs=Math.atan2(Un[0]-Mt[0],Un[1]-Mt[1])),an.update(F,Un,vs,he/Math.max(A,.001)/4)}else an.update(F,null,0,0);cn.visible=Li.visible=Bn.visible=nn,dt&&Ut>dt.until&&(fi(dt.key,!0),dt=null);const vi=W!==null?.12:(K==null?void 0:K.key)==="zacchaeus"&&K.step>=3?.3:1;for(const Mt of hi){Mt.opacity+=(vi-Mt.opacity)*Math.min(1,A*6);const he=Mt.opacity<.98;Mt.transparent!==he&&(Mt.transparent=he,Mt.depthWrite=!he,Mt.needsUpdate=!0)}nn&&(cn.update(F,A),Li.update(F,A,Rt.position,Q),Bn.update(F,A),j.update(F),et.update(F));const Mi=nn&&((K==null?void 0:K.key)==="home"||P==="feast");if(Lt.visible=Mi,Mi){const Mt=gt;let he=0;const fe=Math.min(.5,S);P==="run"?gt=Iu(gt,[v.x,v.z],fe):P==="walk"&&Math.hypot(gt[0]-v.x,gt[1]-v.z)>2.4?gt=Iu(gt,[v.x,v.z],fe,8):P==="feast"&&(gt=[ka[0]-2.5,ka[1]+2]),he=Math.hypot(gt[0]-Mt[0],gt[1]-Mt[1])/Math.max(fe,.001),Lt.position.set(gt[0],Zt(gt[0],gt[1]),gt[1]);const ze=he>.3?Math.atan2(gt[0]-Mt[0],gt[1]-Mt[1]):P==="wait"?Math.PI:Math.atan2(v.x-gt[0],v.z-gt[1]),En=Math.atan2(Math.sin(ze-Lt.rotation.y),Math.cos(ze-Lt.rotation.y));Lt.rotation.y+=En*Math.min(1,A*8),Lt.animate(F,{speed:he,grounded:!0,emote:(K==null?void 0:K.key)==="home"&&K.step===2&&he<.3?1:0,riding:!1,landed:9})}if(c.position.set(v.x+60,v.y+110,v.z+40),c.target.position.set(v.x,v.y,v.z),!ya){for(const Mt of r.animated)Mt.update(F,A);for(const Mt of u.animated)Mt.update(F,A)}up(A);const yi=Ze?null:wM(v.x,v.z);yi!==q&&(q=yi,en(yi)),Re();const te=Vc(v.x,v.z);te!==ut&&te!=="바다"&&(ut=te,At("region").textContent=te,Ut-I>6&&(te==="한옥 마을"||te==="돌다리"||te==="전망 언덕"||te==="프로젝트 캠퍼스"||te==="바닷길")&&(I=Ut,!_t&&!K?Kt("region","AREA",te,te==="한옥 마을"?"기와지붕 사이로 청사초롱이 걸린 마을":""):te==="바닷길"&&Kt("region","AREA","🌊 바닷길","양옆으로 바닷물이 벽처럼 섰어요")));const De=Zi(),vn=De?De.label:"";if(vn!==Zh){Zh=vn,At("prompt").hidden=!De||Hi,At("prompt").innerHTML=De?`<kbd>E</kbd>${De.label}`:"";const Mt=At("btn-act");Mt.hidden=!De,Mt.textContent=De?De.label.replace(/^\S+\s/,"").slice(0,6)||De.label:""}t.render(o,_),Ce.forEach((Mt,he)=>{const fe=jh(Mt.x,Zt(Mt.x,Mt.z)+(Mt.key==="map"?23:13),Mt.z,460),ze=Y[he];ze.style.display=fe?"":"none",fe&&(ze.style.transform=`translate(${fe[0]}px, ${fe[1]}px) translate(-50%, -100%)`)}),zs.forEach((Mt,he)=>{const ze=Math.hypot(v.x-Mt.x,v.z-Mt.z)<16?jh(Mt.x,Zt(Mt.x,Mt.z)+3,Mt.z,60):null,En=Uo[he];En.style.display=ze&&(Ze==null?void 0:Ze.npc)!==Mt?"":"none",ze&&(En.style.transform=`translate(${ze[0]}px, ${ze[1]}px) translate(-50%, -100%)`)}),nc+=A,nc>.06&&(nc=0,np()),requestAnimationFrame(Kh)}window.__world={ready:!1,player:()=>({x:v.x,z:v.z,y:v.y}),nearby:()=>(q==null?void 0:q.key)??null,visited:()=>[...lt],go:re,warp:S=>{const A=Ce.find(F=>F.key===S);A&&(Ne!==null&&dn(),v=io(A.door[0],A.door[1]),b=null,D=[],C=Math.atan2(A.door[0]-A.x,A.door[1]-A.z))},warpTo:(S,A)=>{Ne!==null&&dn(),v=io(S,A),b=null,D=[]},character:()=>X,riding:()=>Ne!==null,act:ke,coins:()=>mt.size,mission:()=>(_t==null?void 0:_t.key)??null,region:()=>Vc(v.x,v.z),night:()=>$h,camera:()=>({x:_.position.x,y:_.position.y,z:_.position.z}),nextCoin:()=>{const S=Yi.findIndex((A,F)=>!mt.has(F));return S<0?null:[Yi[S].x,Yi[S].z]},mode:()=>bt,setMode:vt,story:()=>K?{key:K.key,step:K.step}:null,storyDone:()=>[...st],storyTarget:()=>K?Sr(K).targets.includes("father")?gt:Cu(K,v.x,v.z):null,father:()=>gt,lookAt:(S,A)=>{C=Pa([v.x,v.z],[S,A])},sunk:()=>Q},document.querySelectorAll(".mode-item").forEach(S=>{S.setAttribute("aria-checked",String(S.dataset.mode===bt)),S.addEventListener("click",()=>vt(S.dataset.mode))}),document.querySelectorAll(".pick-item").forEach(S=>{S.addEventListener("click",()=>ae(S.dataset.char))}),ae(X),B(),requestAnimationFrame(Kh);const Xr=At("enter");Xr.disabled=!1,Xr.textContent="들어가기",Xr.focus(),Xr.addEventListener("click",()=>{var S;At("intro").hidden=!0;for(const A of["quest","minimap-wrap"])At(A).hidden=!1;Hi?At("touch").hidden=!1:At("help").hidden=!1,i.focus(),window.__world.ready=!0,(S=window.portalBeacon)==null||S.trackAction(),bt==="story"?(zt(),Kt("story","이야기 여정","📖 여덟 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요.",4e3)):T||Kt("region","WELCOME","프로젝트 캠퍼스","스쿠터를 타고 섬을 둘러보세요 🛴")}),T&&Xr.click()}
