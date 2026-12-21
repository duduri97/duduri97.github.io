var Np=Object.defineProperty;var zp=(i,t,e)=>t in i?Np(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var df=(i,t,e)=>zp(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ph="174",Fp=0,pf=1,Op=2,td=1,ed=2,qi=3,_s=0,Bn=1,$e=2,ps=0,Rr=1,Ni=2,mf=3,gf=4,kp=5,Fs=100,Bp=101,Hp=102,Vp=103,Gp=104,Wp=200,Xp=201,$p=202,qp=203,cl=204,ll=205,Yp=206,jp=207,Zp=208,Kp=209,Jp=210,Qp=211,tm=212,em=213,nm=214,hl=0,fl=1,ul=2,Ur=3,dl=4,pl=5,ml=6,gl=7,Ja=0,im=1,sm=2,ms=0,rm=1,om=2,am=3,cm=4,lm=5,hm=6,fm=7,nd=300,Nr=301,zr=302,_l=303,xl=304,Qa=306,So=1e3,Bs=1001,vl=1002,ni=1003,um=1004,jo=1005,Di=1006,gc=1007,Hs=1008,Qi=1009,id=1010,sd=1011,bo=1012,mh=1013,Xs=1014,Ui=1015,Uo=1016,gh=1017,_h=1018,Fr=1020,rd=35902,od=1021,ad=1022,Mi=1023,cd=1024,ld=1025,Cr=1026,Or=1027,xh=1028,vh=1029,hd=1030,yh=1031,Mh=1033,Ia=33776,La=33777,Da=33778,Ua=33779,yl=35840,Ml=35841,Sl=35842,bl=35843,wl=36196,El=37492,Tl=37496,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Ul=37815,Nl=37816,zl=37817,Fl=37818,Ol=37819,kl=37820,Bl=37821,Na=36492,Hl=36494,Vl=36495,fd=36283,Gl=36284,Wl=36285,Xl=36286,dm=3200,pm=3201,Sh=0,mm=1,fs="",Xe="srgb",kr="srgb-linear",Va="linear",Ve="srgb",tr=7680,_f=519,gm=512,_m=513,xm=514,ud=515,vm=516,ym=517,Mm=518,Sm=519,$l=35044,xf="300 es",ji=2e3,Ga=2001;class Gr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_c=Math.PI/180,ql=180/Math.PI;function Zi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function bm(i,t){return(i%t+t)%t}function xc(i,t,e){return(1-e)*i+e*t}function Ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(t,e,n,s,r,o,a,c,l){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],M=s[1],y=s[4],_=s[7],E=s[2],v=s[5],A=s[8];return r[0]=o*x+a*M+c*E,r[3]=o*g+a*y+c*v,r[6]=o*p+a*_+c*A,r[1]=l*x+h*M+u*E,r[4]=l*g+h*y+u*v,r[7]=l*p+h*_+u*A,r[2]=d*x+f*M+m*E,r[5]=d*g+f*y+m*v,r[8]=d*p+f*_+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vc.makeScale(t,e)),this}rotate(t){return this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vc=new me;function dd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wm(){const i=Wa("canvas");return i.style.display="block",i}const vf={};function Us(i){i in vf||(vf[i]=!0,console.warn(i))}function Em(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Tm(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Am(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const yf=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rm(){const i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ve&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ve&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?Va:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:t,whitePoint:n,transfer:Va,toXYZ:yf,fromXYZ:Mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:yf,fromXYZ:Mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}const Ie=Rm();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let er;class Cm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{er===void 0&&(er=Wa("canvas")),er.width=t.width,er.height=t.height;const n=er.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=er}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pm=0;class bh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yc(s[o].image)):r.push(yc(s[o]))}else r=yc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Im=0;class Un extends Gr{constructor(t=Un.DEFAULT_IMAGE,e=Un.DEFAULT_MAPPING,n=Bs,s=Bs,r=Di,o=Hs,a=Mi,c=Qi,l=Un.DEFAULT_ANISOTROPY,h=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Zi(),this.name="",this.source=new bh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=nd;Un.DEFAULT_ANISOTROPY=1;class rn{constructor(t=0,e=0,n=0,s=1){rn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,_=(f+1)/2,E=(p+1)/2,v=(h+d)/4,A=(u+x)/4,I=(m+g)/4;return y>_&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=v/n,r=A/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=v/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=I/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lm extends Gr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new bh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $s extends Lm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class pd extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dm extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ys{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a;const p=c*d+l*f+h*m+u*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),v=Math.atan2(E,p*M);g=Math.sin(g*v)/E,a=Math.sin(a*v)/E}const _=a*M;if(c=c*g+d*_,l=l*g+f*_,h=h*g+m*_,u=u*g+x*_,g===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mc.copy(this).projectOnVector(t),this.sub(Mc)}reflect(t){return this.sub(Mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mc=new N,Sf=new ys;class Ys{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),Ko.subVectors(this.max,Zr),nr.subVectors(t.a,Zr),ir.subVectors(t.b,Zr),sr.subVectors(t.c,Zr),ns.subVectors(ir,nr),is.subVectors(sr,ir),As.subVectors(nr,sr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-As.z,As.y,ns.z,0,-ns.x,is.z,0,-is.x,As.z,0,-As.x,-ns.y,ns.x,0,-is.y,is.x,0,-As.y,As.x,0];return!Sc(e,nr,ir,sr,Ko)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,nr,ir,sr,Ko))?!1:(Jo.crossVectors(ns,is),e=[Jo.x,Jo.y,Jo.z],Sc(e,nr,ir,sr,Ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Bi=[new N,new N,new N,new N,new N,new N,new N,new N],gi=new N,Zo=new Ys,nr=new N,ir=new N,sr=new N,ns=new N,is=new N,As=new N,Zr=new N,Ko=new N,Jo=new N,Rs=new N;function Sc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);const a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),c=t.dot(Rs),l=e.dot(Rs),h=n.dot(Rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Um=new Ys,Kr=new N,bc=new N;class Wr{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Um.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);const e=Kr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(bc)),this.expandByPoint(Kr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hi=new N,wc=new N,Qo=new N,ss=new N,Ec=new N,ta=new N,Tc=new N;class wh{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wc.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(wc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),a=ss.dot(this.direction),c=-ss.dot(Qo),l=ss.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wc).addScaledVector(Qo,d),f}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);const n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){Ec.subVectors(e,t),ta.subVectors(n,t),Tc.crossVectors(Ec,ta);let o=this.direction.dot(Tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,t);const c=a*this.direction.dot(ta.crossVectors(ss,ta));if(c<0)return null;const l=a*this.direction.dot(Ec.cross(ss));if(l<0||c+l>o)return null;const h=-a*ss.dot(Tc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nm,t,zm)}lookAt(t,e,n){const s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),rs.crossVectors(n,Kn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),rs.crossVectors(n,Kn)),rs.normalize(),ea.crossVectors(Kn,rs),s[0]=rs.x,s[4]=ea.x,s[8]=Kn.x,s[1]=rs.y,s[5]=ea.y,s[9]=Kn.y,s[2]=rs.z,s[6]=ea.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],y=n[7],_=n[11],E=n[15],v=s[0],A=s[4],I=s[8],w=s[12],b=s[1],D=s[5],U=s[9],z=s[13],H=s[2],X=s[6],F=s[10],k=s[14],B=s[3],Z=s[7],K=s[11],et=s[15];return r[0]=o*v+a*b+c*H+l*B,r[4]=o*A+a*D+c*X+l*Z,r[8]=o*I+a*U+c*F+l*K,r[12]=o*w+a*z+c*k+l*et,r[1]=h*v+u*b+d*H+f*B,r[5]=h*A+u*D+d*X+f*Z,r[9]=h*I+u*U+d*F+f*K,r[13]=h*w+u*z+d*k+f*et,r[2]=m*v+x*b+g*H+p*B,r[6]=m*A+x*D+g*X+p*Z,r[10]=m*I+x*U+g*F+p*K,r[14]=m*w+x*z+g*k+p*et,r[3]=M*v+y*b+_*H+E*B,r[7]=M*A+y*D+_*X+E*Z,r[11]=M*I+y*U+_*F+E*K,r[15]=M*w+y*z+_*k+E*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,y=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,_=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,E=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,v=e*M+n*y+s*_+r*E;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/v;return t[0]=M*A,t[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*A,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*A,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*A,t[4]=y*A,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*A,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*A,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*A,t[8]=_*A,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*A,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*A,t[12]=E*A,t[13]=(h*x*s-m*u*s+m*n*d-e*x*d-h*n*g+e*u*g)*A,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*A,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,M=c*l,y=c*h,_=c*u,E=n.x,v=n.y,A=n.z;return s[0]=(1-(x+p))*E,s[1]=(f+_)*E,s[2]=(m-y)*E,s[3]=0,s[4]=(f-_)*v,s[5]=(1-(d+p))*v,s[6]=(g+M)*v,s[7]=0,s[8]=(m+y)*A,s[9]=(g-M)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=rr.set(s[0],s[1],s[2]).length();const o=rr.set(s[4],s[5],s[6]).length(),a=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_i.copy(this);const l=1/r,h=1/o,u=1/a;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ji){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,m;if(a===ji)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ga)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ji){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h;let m,x;if(a===ji)m=(o+r)*u,x=-2*u;else if(a===Ga)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const rr=new N,_i=new Se,Nm=new N(0,0,0),zm=new N(1,1,1),rs=new N,ea=new N,Kn=new N,bf=new Se,wf=new ys;class Si{constructor(t=0,e=0,n=0,s=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wf.setFromEuler(this),this.setFromQuaternion(wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class Eh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fm=0;const Ef=new N,or=new ys,Vi=new Se,na=new N,Jr=new N,Om=new N,km=new ys,Tf=new N(1,0,0),Af=new N(0,1,0),Rf=new N(0,0,1),Cf={type:"added"},Bm={type:"removed"},ar={type:"childadded",child:null},Ac={type:"childremoved",child:null};class dn extends Gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new N,e=new Si,n=new ys,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new me}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(Tf,t)}rotateY(t){return this.rotateOnAxis(Af,t)}rotateZ(t){return this.rotateOnAxis(Rf,t)}translateOnAxis(t,e){return Ef.copy(t).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tf,t)}translateY(t){return this.translateOnAxis(Af,t)}translateZ(t){return this.translateOnAxis(Rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Jr,na,this.up):Vi.lookAt(na,Jr,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Vi),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cf),ar.child=t,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bm),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cf),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,Om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,km,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}dn.DEFAULT_UP=new N(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new N,Gi=new N,Rc=new N,Wi=new N,cr=new N,lr=new N,Pf=new N,Cc=new N,Pc=new N,Ic=new N,Lc=new rn,Dc=new rn,Uc=new rn;class hi{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),Gi.subVectors(n,e),Rc.subVectors(t,e);const o=xi.dot(xi),a=xi.dot(Gi),c=xi.dot(Rc),l=Gi.dot(Gi),h=Gi.dot(Rc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(o,Wi.y),c.addScaledVector(a,Wi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Lc.setScalar(0),Dc.setScalar(0),Uc.setScalar(0),Lc.fromBufferAttribute(t,e),Dc.fromBufferAttribute(t,n),Uc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lc,r.x),o.addScaledVector(Dc,r.y),o.addScaledVector(Uc,r.z),o}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),Gi.subVectors(t,e),xi.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),xi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return hi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return hi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;cr.subVectors(s,n),lr.subVectors(r,n),Cc.subVectors(t,n);const c=cr.dot(Cc),l=lr.dot(Cc);if(c<=0&&l<=0)return e.copy(n);Pc.subVectors(t,s);const h=cr.dot(Pc),u=lr.dot(Pc);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(cr,o);Ic.subVectors(t,r);const f=cr.dot(Ic),m=lr.dot(Ic);if(m>=0&&f<=m)return e.copy(r);const x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(lr,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Pf.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Pf,a);const p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(cr,o).addScaledVector(lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=bm(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nc(o,r,t+1/3),this.g=Nc(o,r,t),this.b=Nc(o,r,t-1/3)}return Ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const n=md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Ie.fromWorkingColorSpace(In.copy(this),t),Math.round(ye(In.r*255,0,255))*65536+Math.round(ye(In.g*255,0,255))*256+Math.round(ye(In.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.fromWorkingColorSpace(In.copy(this),e);const n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=Xe){Ie.fromWorkingColorSpace(In.copy(this),t);const e=In.r,n=In.g,s=In.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(ia);const n=xc(os.h,ia.h,e),s=xc(os.s,ia.s,e),r=xc(os.l,ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new se;se.NAMES=md;let Hm=0;class Ms extends Gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Rr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=ll,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(n.blending=this.blending),this.side!==_s&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cl&&(n.blendSrc=this.blendSrc),this.blendDst!==ll&&(n.blendDst=this.blendDst),this.blendEquation!==Fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_f&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends Ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fn=new N,sa=new dt;let Vm=0;class En{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$l,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$l&&(t.usage=this.usage),t}}class gd extends En{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _d extends En{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends En{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Gm=0;const ai=new Se,zc=new dn,hr=new N,Jn=new Ys,Qr=new Ys,wn=new N;class on extends Gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dd(t)?_d:gd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(Jn.min,Qr.min),Jn.expandByPoint(wn),wn.addVectors(Jn.max,Qr.max),Jn.expandByPoint(wn)):(Jn.expandByPoint(Qr.min),Jn.expandByPoint(Qr.max))}Jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)wn.fromBufferAttribute(a,l),c&&(hr.fromBufferAttribute(t,l),wn.add(hr)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new N,c[I]=new N;const l=new N,h=new N,u=new N,d=new dt,f=new dt,m=new dt,x=new N,g=new N;function p(I,w,b){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),m.sub(d);const D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[I].add(x),a[w].add(x),a[b].add(x),c[I].add(g),c[w].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,w=M.length;I<w;++I){const b=M[I],D=b.start,U=b.count;for(let z=D,H=D+U;z<H;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const y=new N,_=new N,E=new N,v=new N;function A(I){E.fromBufferAttribute(s,I),v.copy(E);const w=a[I];y.copy(w),y.sub(E.multiplyScalar(E.dot(w))).normalize(),_.crossVectors(v,w);const D=_.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,w=M.length;I<w;++I){const b=M[I],D=b.start,U=b.count;for(let z=D,H=D+U;z<H;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new En(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new on,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const If=new Se,Cs=new wh,ra=new Wr,Lf=new N,oa=new N,aa=new N,ca=new N,Fc=new N,la=new N,Df=new N,ha=new N;class he extends dn{constructor(t=new on,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Fc.fromBufferAttribute(u,t),o?la.addScaledVector(Fc,h):la.addScaledVector(Fc.sub(e),h))}e.add(la)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(ra.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ra,Lf)===null||Cs.origin.distanceToSquared(Lf)>(t.far-t.near)**2))&&(If.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(If),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,E=y;_<E;_+=3){const v=a.getX(_),A=a.getX(_+1),I=a.getX(_+2);s=fa(this,p,t,n,l,h,u,v,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const M=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=fa(this,o,t,n,l,h,u,M,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,E=y;_<E;_+=3){const v=_,A=_+1,I=_+2;s=fa(this,p,t,n,l,h,u,v,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const M=g,y=g+1,_=g+2;s=fa(this,o,t,n,l,h,u,M,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Wm(i,t,e,n,s,r,o,a){let c;if(t.side===Bn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===_s,a),c===null)return null;ha.copy(a),ha.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ha);return l<e.near||l>e.far?null:{distance:l,point:ha.clone(),object:i}}function fa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,oa),i.getVertexPosition(c,aa),i.getVertexPosition(l,ca);const h=Wm(i,t,e,n,oa,aa,ca,Df);if(h){const u=new N;hi.getBarycoord(Df,oa,aa,ca,u),s&&(h.uv=hi.getInterpolatedAttribute(s,a,c,l,u,new dt)),r&&(h.uv1=hi.getInterpolatedAttribute(r,a,c,l,u,new dt)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new N,materialIndex:0};hi.getNormal(oa,aa,ca,d.normal),h.face=d,h.barycoord=u}return h}class Et extends on{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function m(x,g,p,M,y,_,E,v,A,I,w){const b=_/A,D=E/I,U=_/2,z=E/2,H=v/2,X=A+1,F=I+1;let k=0,B=0;const Z=new N;for(let K=0;K<F;K++){const et=K*D-z;for(let gt=0;gt<X;gt++){const It=gt*b-U;Z[x]=It*M,Z[g]=et*y,Z[p]=H,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[p]=v>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(gt/A),u.push(1-K/I),k+=1}}for(let K=0;K<I;K++)for(let et=0;et<A;et++){const gt=d+et+X*K,It=d+et+X*(K+1),Y=d+(et+1)+X*(K+1),ht=d+(et+1)+X*K;c.push(gt,It,ht),c.push(It,Y,ht),B+=6}a.addGroup(f,B,w),f+=B,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Et(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Br(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function kn(i){const t={};for(let e=0;e<i.length;e++){const n=Br(i[e]);for(const s in n)t[s]=n[s]}return t}function Xm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const $m={clone:Br,merge:kn};var qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xs extends Ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=Xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vd extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=ji}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const as=new N,Uf=new dt,Nf=new dt;class ci extends vd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ql*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Uf,Nf),e.subVectors(Nf,Uf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_c*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fr=-90,ur=1;class jm extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ci(fr,ur,t,e);s.layers=this.layers,this.add(s);const r=new ci(fr,ur,t,e);r.layers=this.layers,this.add(r);const o=new ci(fr,ur,t,e);o.layers=this.layers,this.add(o);const a=new ci(fr,ur,t,e);a.layers=this.layers,this.add(a);const c=new ci(fr,ur,t,e);c.layers=this.layers,this.add(c);const l=new ci(fr,ur,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ji)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class yd extends Un{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Nr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zm extends $s{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Et(5,5,5),r=new xs({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:ps});r.uniforms.tEquirect.value=e;const o=new he(s,r),a=e.minFilter;return e.minFilter===Hs&&(e.minFilter=Di),new jm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class it extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Km={type:"move"};class Oc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new it;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Th{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new Th(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Jm extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$l,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const On=new N;class Xa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ii(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new En(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ss extends Ms{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let dr;const to=new N,pr=new N,mr=new N,gr=new dt,eo=new dt,Md=new Se,ua=new N,no=new N,da=new N,zf=new dt,kc=new dt,Ff=new dt;class js extends dn{constructor(t=new Ss){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new on;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qm(e,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Xa(n,3,0,!1)),dr.setAttribute("uv",new Xa(n,2,3,!1))}this.geometry=dr,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),Md.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;pa(ua.set(-.5,-.5,0),mr,o,pr,s,r),pa(no.set(.5,-.5,0),mr,o,pr,s,r),pa(da.set(.5,.5,0),mr,o,pr,s,r),zf.set(0,0),kc.set(1,0),Ff.set(1,1);let a=t.ray.intersectTriangle(ua,no,da,!1,to);if(a===null&&(pa(no.set(-.5,.5,0),mr,o,pr,s,r),kc.set(0,1),a=t.ray.intersectTriangle(ua,da,no,!1,to),a===null))return;const c=t.ray.origin.distanceTo(to);c<t.near||c>t.far||e.push({distance:c,point:to.clone(),uv:hi.getInterpolation(to,ua,no,da,zf,kc,Ff,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function pa(i,t,e,n,s,r){gr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(eo.x=r*gr.x-s*gr.y,eo.y=s*gr.x+r*gr.y):eo.copy(gr),i.copy(t),i.x+=eo.x,i.y+=eo.y,i.applyMatrix4(Md)}class t0 extends Un{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ni,h=ni,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Of extends En{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _r=new Se,kf=new Se,ma=[],Bf=new Ys,e0=new Se,io=new he,so=new Wr;class un extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Of(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ys),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),Bf.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(Bf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),so.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(so)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),t.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),kf.multiplyMatrices(n,_r),io.matrixWorld=kf,io.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){const c=ma[o];c.instanceId=r,c.object=this,e.push(c)}ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Of(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new t0(new Float32Array(s*this.count),s,this.count,xh,Ui));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bc=new N,n0=new N,i0=new me;class Ns{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Bc.subVectors(n,e).cross(n0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Bc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||i0.getNormalMatrix(t),s=this.coplanarPoint(Bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ps=new Wr,ga=new N;class Ah{constructor(t=new Ns,e=new Ns,n=new Ns,s=new Ns,r=new Ns,o=new Ns){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ji){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],M=s[13],y=s[14],_=s[15];if(n[0].setComponents(c-r,d-l,g-f,_-p).normalize(),n[1].setComponents(c+r,d+l,g+f,_+p).normalize(),n[2].setComponents(c+o,d+h,g+m,_+M).normalize(),n[3].setComponents(c-o,d-h,g-m,_-M).normalize(),n[4].setComponents(c-a,d-u,g-x,_-y).normalize(),e===ji)n[5].setComponents(c+a,d+u,g+x,_+y).normalize();else if(e===Ga)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rh extends Ms{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const $a=new N,qa=new N,Hf=new Se,ro=new wh,_a=new Wr,Hc=new N,Vf=new N;class s0 extends dn{constructor(t=new on,e=new Rh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$a.fromBufferAttribute(e,s-1),qa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$a.distanceTo(qa);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Hf.copy(s).invert(),ro.copy(t.ray).applyMatrix4(Hf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){const p=h.getX(x),M=h.getX(x+1),y=xa(this,t,ro,c,p,M,x);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(f),p=xa(this,t,ro,c,x,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){const p=xa(this,t,ro,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=xa(this,t,ro,c,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xa(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if($a.fromBufferAttribute(a,s),qa.fromBufferAttribute(a,r),e.distanceSqToSegment($a,qa,Hc,Vf)>n)return;Hc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Hc);if(!(l<t.near||l>t.far))return{distance:l,point:Vf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Gf=new N,Wf=new N;class Sd extends s0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Gf.fromBufferAttribute(e,s),Wf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gf.distanceTo(Wf);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $n extends Un{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bd extends Un{constructor(t,e,n,s,r,o,a,c,l,h=Cr){if(h!==Cr&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Cr&&(n=Xs),n===void 0&&h===Or&&(n=Fr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ni,this.minFilter=c!==void 0?c:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],r=[],o=[],a=new N,c=new Se;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ch extends Fi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class r0 extends Ch{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ph(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const va=new N,Vc=new Ph,Gc=new Ph,Wc=new Ph;class o0 extends Fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),l=va);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Vc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Gc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),Wc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Gc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Wc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Vc.calc(c),Gc.calc(c),Wc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xf(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function a0(i,t){const e=1-i;return e*e*t}function c0(i,t){return 2*(1-i)*i*t}function l0(i,t){return i*i*t}function po(i,t,e,n){return a0(i,t)+c0(i,e)+l0(i,n)}function h0(i,t){const e=1-i;return e*e*e*t}function f0(i,t){const e=1-i;return 3*e*e*i*t}function u0(i,t){return 3*(1-i)*i*i*t}function d0(i,t){return i*i*i*t}function mo(i,t,e,n,s){return h0(i,t)+f0(i,e)+u0(i,n)+d0(i,s)}class wd extends Fi{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(t,s.x,r.x,o.x,a.x),mo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class p0 extends Fi{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(t,s.x,r.x,o.x,a.x),mo(t,s.y,r.y,o.y,a.y),mo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ed extends Fi{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class m0 extends Fi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Td extends Fi{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(po(t,s.x,r.x,o.x),po(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class g0 extends Fi{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(po(t,s.x,r.x,o.x),po(t,s.y,r.y,o.y),po(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ad extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Xf(a,c.x,l.x,h.x,u.x),Xf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var Yl=Object.freeze({__proto__:null,ArcCurve:r0,CatmullRomCurve3:o0,CubicBezierCurve:wd,CubicBezierCurve3:p0,EllipseCurve:Ch,LineCurve:Ed,LineCurve3:m0,QuadraticBezierCurve:Td,QuadraticBezierCurve3:g0,SplineCurve:Ad});class _0 extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Yl[s.type]().fromJSON(s))}return this}}class jl extends _0{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ed(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Td(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new wd(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ad(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Ch(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tc extends on{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new N,d=new dt,f=new N,m=new N,x=new N;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let M=0;M<=e;M++){const y=n+M*h*s,_=Math.sin(y),E=Math.cos(y);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*_,u.y=t[v].y,u.z=t[v].x*E,o.push(u.x,u.y,u.z),d.x=M/e,d.y=v/(t.length-1),a.push(d.x,d.y);const A=c[3*v+0]*_,I=c[3*v+1],w=c[3*v+0]*E;l.push(A,I,w)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const _=y+M*t.length,E=_,v=_+t.length,A=_+t.length+1,I=_+1;r.push(E,v,I),r.push(A,I,v)}this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.points,t.segments,t.phiStart,t.phiLength)}}class Vs extends tc{constructor(t=1,e=1,n=4,s=8){const r=new jl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Vs(t.radius,t.length,t.capSegments,t.radialSegments)}}class zi extends on{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,h=new dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rt extends on{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const x=[],g=n/2;let p=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function M(){const _=new N,E=new N;let v=0;const A=(e-t)/n;for(let I=0;I<=r;I++){const w=[],b=I/r,D=b*(e-t)+t;for(let U=0;U<=s;U++){const z=U/s,H=z*c+a,X=Math.sin(H),F=Math.cos(H);E.x=D*X,E.y=-b*n+g,E.z=D*F,u.push(E.x,E.y,E.z),_.set(X,A,F).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-b),w.push(m++)}x.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){const b=x[w][I],D=x[w+1][I],U=x[w+1][I+1],z=x[w][I+1];(t>0||w!==0)&&(h.push(b,D,z),v+=3),(e>0||w!==r-1)&&(h.push(D,U,z),v+=3)}l.addGroup(p,v,0),p+=v}function y(_){const E=m,v=new dt,A=new N;let I=0;const w=_===!0?t:e,b=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;const D=m;for(let U=0;U<=s;U++){const H=U/s*c+a,X=Math.cos(H),F=Math.sin(H);A.x=w*F,A.y=g*b,A.z=w*X,u.push(A.x,A.y,A.z),d.push(0,b,0),v.x=X*.5+.5,v.y=F*.5*b+.5,f.push(v.x,v.y),m++}for(let U=0;U<s;U++){const z=E+U,H=D+U;_===!0?h.push(H,H+1,z):h.push(H+1,H,z),I+=3}l.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pn extends Rt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new pn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ih extends on{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new N,_=new N,E=new N;for(let v=0;v<e.length;v+=3)f(e[v+0],y),f(e[v+1],_),f(e[v+2],E),c(y,_,E,M)}function c(M,y,_,E){const v=E+1,A=[];for(let I=0;I<=v;I++){A[I]=[];const w=M.clone().lerp(_,I/v),b=y.clone().lerp(_,I/v),D=v-I;for(let U=0;U<=D;U++)U===0&&I===v?A[I][U]=w:A[I][U]=w.clone().lerp(b,U/D)}for(let I=0;I<v;I++)for(let w=0;w<2*(v-I)-1;w++){const b=Math.floor(w/2);w%2===0?(d(A[I][b+1]),d(A[I+1][b]),d(A[I][b])):(d(A[I][b+1]),d(A[I+1][b+1]),d(A[I+1][b]))}}function l(M){const y=new N;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const M=new N;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const _=g(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;o.push(_,1-E)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){const y=o[M+0],_=o[M+2],E=o[M+4],v=Math.max(y,_,E),A=Math.min(y,_,E);v>.9&&A<.1&&(y<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){const _=M*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){const M=new N,y=new N,_=new N,E=new N,v=new dt,A=new dt,I=new dt;for(let w=0,b=0;w<r.length;w+=9,b+=6){M.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),v.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),E.copy(M).add(y).add(_).divideScalar(3);const D=g(E);x(v,b+0,M,D),x(A,b+2,y,D),x(I,b+4,_,D)}}function x(M,y,_,E){E<0&&M.x===1&&(o[y]=M.x-1),_.x===0&&_.z===0&&(o[y]=E/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ih(t.vertices,t.indices,t.radius,t.details)}}class No extends jl{constructor(t){super(t),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new jl().fromJSON(s))}return this}}class x0{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=Rd(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let c,l,h,u,d,f,m;if(s&&(o=b0(t,e,o,n)),t.length>80*n){c=h=t[0],l=u=t[1];for(let x=n;x<r;x+=n)d=t[x],f=t[x+1],d<c&&(c=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f);m=Math.max(h-c,u-l),m=m!==0?32767/m:0}return wo(o,a,n,c,l,m,0),a}}function Rd(i,t,e,n,s){let r,o;if(s===U0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=$f(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=$f(r,i[r],i[r+1],o);return o&&ec(o,o.next)&&(To(o),o=o.next),o}function qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ec(e,e.next)||Qe(e.prev,e,e.next)===0)){if(To(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&R0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?y0(i,n,s,r):v0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),To(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=M0(qs(i),t,e),wo(i,t,e,n,s,r,2)):o===2&&S0(i,t,e,n,s,r):wo(qs(i),t,e,n,s,r,1);break}}}function v0(i){const t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Mr(s,a,r,c,o,l,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function y0(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Qe(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,p=Zl(f,m,t,e,n),M=Zl(x,g,t,e,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Mr(a,h,c,u,l,d,y.x,y.y)&&Qe(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Mr(a,h,c,u,l,d,_.x,_.y)&&Qe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Mr(a,h,c,u,l,d,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Mr(a,h,c,u,l,d,_.x,_.y)&&Qe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function M0(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!ec(s,r)&&Cd(s,n,n.next,r)&&Eo(s,r)&&Eo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),To(n),To(n.next),n=i=r),n=n.next}while(n!==i);return qs(n)}function S0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&I0(o,a)){let c=Pd(o,a);o=qs(o,o.next),c=qs(c,c.next),wo(o,t,e,n,s,r,0),wo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function b0(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Rd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(P0(l));for(s.sort(w0),r=0;r<s.length;r++)e=E0(s[r],e);return e}function w0(i,t){return i.x-t.x}function E0(i,t){const e=T0(i,t);if(!e)return t;const n=Pd(e,i);return qs(n,n.next),qs(e,e.next)}function T0(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Mr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Eo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&A0(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function A0(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function R0(i,t,e,n){let s=i;do s.z===0&&(s.z=Zl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,C0(s)}function C0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Zl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function P0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function I0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!L0(i,t)&&(Eo(i,t)&&Eo(t,i)&&D0(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||ec(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ec(i,t){return i.x===t.x&&i.y===t.y}function Cd(i,t,e,n){const s=Ma(Qe(i,t,e)),r=Ma(Qe(i,t,n)),o=Ma(Qe(e,n,i)),a=Ma(Qe(e,n,t));return!!(s!==r&&o!==a||s===0&&ya(i,e,t)||r===0&&ya(i,n,t)||o===0&&ya(e,i,n)||a===0&&ya(e,t,n))}function ya(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ma(i){return i>0?1:i<0?-1:0}function L0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Eo(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function D0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pd(i,t){const e=new Kl(i.i,i.x,i.y),n=new Kl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $f(i,t,e,n){const s=new Kl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function U0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class gs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return gs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];qf(t),Yf(n,t);let o=t.length;e.forEach(qf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Yf(n,e[c]);const a=x0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function qf(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class zo extends on{constructor(t=new No([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:N0;let y,_=!1,E,v,A,I;p&&(y=p.getSpacedPoints(h),_=!0,d=!1,E=p.computeFrenetFrames(h,!1),v=new N,A=new N,I=new N),d||(g=0,f=0,m=0,x=0);const w=a.extractPoints(l);let b=w.shape;const D=w.holes;if(!gs.isClockWise(b)){b=b.reverse();for(let st=0,rt=D.length;st<rt;st++){const L=D[st];gs.isClockWise(L)&&(D[st]=L.reverse())}}const z=gs.triangulateShape(b,D),H=b;for(let st=0,rt=D.length;st<rt;st++){const L=D[st];b=b.concat(L)}function X(st,rt,L){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(rt,L)}const F=b.length,k=z.length;function B(st,rt,L){let $t,pt,Bt;const Mt=st.x-rt.x,Ut=st.y-rt.y,ft=L.x-st.x,R=L.y-st.y,T=Mt*Mt+Ut*Ut,$=Mt*R-Ut*ft;if(Math.abs($)>Number.EPSILON){const nt=Math.sqrt(T),ot=Math.sqrt(ft*ft+R*R),tt=rt.x-Ut/nt,Gt=rt.y+Mt/nt,Ct=L.x-R/ot,Dt=L.y+ft/ot,_e=((Ct-tt)*R-(Dt-Gt)*ft)/(Mt*R-Ut*ft);$t=tt+Mt*_e-st.x,pt=Gt+Ut*_e-st.y;const ut=$t*$t+pt*pt;if(ut<=2)return new dt($t,pt);Bt=Math.sqrt(ut/2)}else{let nt=!1;Mt>Number.EPSILON?ft>Number.EPSILON&&(nt=!0):Mt<-Number.EPSILON?ft<-Number.EPSILON&&(nt=!0):Math.sign(Ut)===Math.sign(R)&&(nt=!0),nt?($t=-Ut,pt=Mt,Bt=Math.sqrt(T)):($t=Mt,pt=Ut,Bt=Math.sqrt(T/2))}return new dt($t/Bt,pt/Bt)}const Z=[];for(let st=0,rt=H.length,L=rt-1,$t=st+1;st<rt;st++,L++,$t++)L===rt&&(L=0),$t===rt&&($t=0),Z[st]=B(H[st],H[L],H[$t]);const K=[];let et,gt=Z.concat();for(let st=0,rt=D.length;st<rt;st++){const L=D[st];et=[];for(let $t=0,pt=L.length,Bt=pt-1,Mt=$t+1;$t<pt;$t++,Bt++,Mt++)Bt===pt&&(Bt=0),Mt===pt&&(Mt=0),et[$t]=B(L[$t],L[Bt],L[Mt]);K.push(et),gt=gt.concat(et)}for(let st=0;st<g;st++){const rt=st/g,L=f*Math.cos(rt*Math.PI/2),$t=m*Math.sin(rt*Math.PI/2)+x;for(let pt=0,Bt=H.length;pt<Bt;pt++){const Mt=X(H[pt],Z[pt],$t);xt(Mt.x,Mt.y,-L)}for(let pt=0,Bt=D.length;pt<Bt;pt++){const Mt=D[pt];et=K[pt];for(let Ut=0,ft=Mt.length;Ut<ft;Ut++){const R=X(Mt[Ut],et[Ut],$t);xt(R.x,R.y,-L)}}}const It=m+x;for(let st=0;st<F;st++){const rt=d?X(b[st],gt[st],It):b[st];_?(A.copy(E.normals[0]).multiplyScalar(rt.x),v.copy(E.binormals[0]).multiplyScalar(rt.y),I.copy(y[0]).add(A).add(v),xt(I.x,I.y,I.z)):xt(rt.x,rt.y,0)}for(let st=1;st<=h;st++)for(let rt=0;rt<F;rt++){const L=d?X(b[rt],gt[rt],It):b[rt];_?(A.copy(E.normals[st]).multiplyScalar(L.x),v.copy(E.binormals[st]).multiplyScalar(L.y),I.copy(y[st]).add(A).add(v),xt(I.x,I.y,I.z)):xt(L.x,L.y,u/h*st)}for(let st=g-1;st>=0;st--){const rt=st/g,L=f*Math.cos(rt*Math.PI/2),$t=m*Math.sin(rt*Math.PI/2)+x;for(let pt=0,Bt=H.length;pt<Bt;pt++){const Mt=X(H[pt],Z[pt],$t);xt(Mt.x,Mt.y,u+L)}for(let pt=0,Bt=D.length;pt<Bt;pt++){const Mt=D[pt];et=K[pt];for(let Ut=0,ft=Mt.length;Ut<ft;Ut++){const R=X(Mt[Ut],et[Ut],$t);_?xt(R.x,R.y+y[h-1].y,y[h-1].x+L):xt(R.x,R.y,u+L)}}}Y(),ht();function Y(){const st=s.length/3;if(d){let rt=0,L=F*rt;for(let $t=0;$t<k;$t++){const pt=z[$t];Xt(pt[2]+L,pt[1]+L,pt[0]+L)}rt=h+g*2,L=F*rt;for(let $t=0;$t<k;$t++){const pt=z[$t];Xt(pt[0]+L,pt[1]+L,pt[2]+L)}}else{for(let rt=0;rt<k;rt++){const L=z[rt];Xt(L[2],L[1],L[0])}for(let rt=0;rt<k;rt++){const L=z[rt];Xt(L[0]+F*h,L[1]+F*h,L[2]+F*h)}}n.addGroup(st,s.length/3-st,0)}function ht(){const st=s.length/3;let rt=0;zt(H,rt),rt+=H.length;for(let L=0,$t=D.length;L<$t;L++){const pt=D[L];zt(pt,rt),rt+=pt.length}n.addGroup(st,s.length/3-st,1)}function zt(st,rt){let L=st.length;for(;--L>=0;){const $t=L;let pt=L-1;pt<0&&(pt=st.length-1);for(let Bt=0,Mt=h+g*2;Bt<Mt;Bt++){const Ut=F*Bt,ft=F*(Bt+1),R=rt+$t+Ut,T=rt+pt+Ut,$=rt+pt+ft,nt=rt+$t+ft;ae(R,T,$,nt)}}}function xt(st,rt,L){c.push(st),c.push(rt),c.push(L)}function Xt(st,rt,L){kt(st),kt(rt),kt(L);const $t=s.length/3,pt=M.generateTopUV(n,s,$t-3,$t-2,$t-1);yt(pt[0]),yt(pt[1]),yt(pt[2])}function ae(st,rt,L,$t){kt(st),kt(rt),kt($t),kt(rt),kt(L),kt($t);const pt=s.length/3,Bt=M.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);yt(Bt[0]),yt(Bt[1]),yt(Bt[3]),yt(Bt[1]),yt(Bt[2]),yt(Bt[3])}function kt(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function yt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return z0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yl[s.type]().fromJSON(s)),new zo(n,t.options)}}const N0={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-u),new dt(d,1-m),new dt(x,1-p)]:[new dt(a,1-c),new dt(h,1-u),new dt(f,1-m),new dt(g,1-p)]}};function z0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Zs extends Ih{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zs(t.radius,t.detail)}}class ln extends on{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const M=p*d-o;for(let y=0;y<l;y++){const _=y*u-r;m.push(_,-M,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const y=M+l*p,_=M+l*(p+1),E=M+1+l*(p+1),v=M+1+l*p;f.push(y,_,v),f.push(_,E,v)}this.setIndex(f),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xr extends on{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new N,m=new dt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){const g=x*(n+1);for(let p=0;p<n;p++){const M=p+g,y=M,_=M+n+1,E=M+n+2,v=M+1;a.push(y,_,v),a.push(_,E,v)}}this.setIndex(a),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class nc extends on{constructor(t=new No([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(r,3)),this.setAttribute("uv",new ve(o,2));function l(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const m=d.holes;gs.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const M=m[g];gs.isClockWise(M)===!0&&(m[g]=M.reverse())}const x=gs.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const M=m[g];f=f.concat(M)}for(let g=0,p=f.length;g<p;g++){const M=f[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,p=x.length;g<p;g++){const M=x[g],y=M[0]+u,_=M[1]+u,E=M[2]+u;n.push(y,_,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return F0(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new nc(n,t.curveSegments)}}function F0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ie extends on{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new N,d=new N,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const v=E/e;u.x=-t*Math.cos(s+v*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+v*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(v+_,1-y),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const y=h[p][M+1],_=h[p][M],E=h[p+1][M],v=h[p+1][M+1];(p!==0||o>0)&&f.push(y,_,v),(p!==n-1||c<Math.PI)&&f.push(_,E,v)}this.setIndex(f),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qn extends on{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const x=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;o.push(x,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Lh extends on{constructor(t=1,e=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);const a=[],c=[],l=[],h=[],u=new N,d=new N,f=new N,m=new N,x=new N,g=new N,p=new N;for(let y=0;y<=n;++y){const _=y/n*r*Math.PI*2;M(_,r,o,t,f),M(_+.01,r,o,t,m),g.subVectors(m,f),p.addVectors(m,f),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let E=0;E<=s;++E){const v=E/s*Math.PI*2,A=-e*Math.cos(v),I=e*Math.sin(v);u.x=f.x+(A*p.x+I*x.x),u.y=f.y+(A*p.y+I*x.y),u.z=f.z+(A*p.z+I*x.z),c.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),h.push(y/n),h.push(E/s)}}for(let y=1;y<=n;y++)for(let _=1;_<=s;_++){const E=(s+1)*(y-1)+(_-1),v=(s+1)*y+(_-1),A=(s+1)*y+_,I=(s+1)*(y-1)+_;a.push(E,v,I),a.push(v,A,I)}this.setIndex(a),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2));function M(y,_,E,v,A){const I=Math.cos(y),w=Math.sin(y),b=E/_*y,D=Math.cos(b);A.x=v*(2+D)*.5*I,A.y=v*(2+D)*w*.5,A.z=v*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lh(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class O0 extends on{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],n=new Set,s=new N,r=new N;if(t.index!==null){const o=t.attributes.position,a=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){const u=c[l],d=u.start,f=u.count;for(let m=d,x=d+f;m<x;m+=3)for(let g=0;g<3;g++){const p=a.getX(m+g),M=a.getX(m+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,M),jf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{const o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),jf(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ve(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function jf(i,t,e){const n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}class Hr extends Ms{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new se(16777215),this.specular=new se(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qe extends Ms{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class k0 extends Ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class B0 extends Ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Id extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class H0 extends Id{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xc=new Se,Zf=new N,Kf=new N;class V0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ah,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Zf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zf),Kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kf),e.updateMatrixWorld(),Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ld extends vd{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class G0 extends V0{constructor(){super(new Ld(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class W0 extends Id{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new G0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class X0 extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class $0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Jf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Jf(){return performance.now()}const Qf=new Se;class tu{constructor(t,e,n=0,s=1/0){this.ray=new wh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Eh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qf),this}intersectObject(t,e=!0,n=[]){return Jl(t,this,n,e),n.sort(eu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Jl(t[s],this,n,e);return n.sort(eu),n}}function eu(i,t){return i.distance-t.distance}function Jl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Jl(r[o],t,e,!0)}}function nu(i,t,e,n){const s=q0(n);switch(e){case od:return i*t;case cd:return i*t;case ld:return i*t*2;case xh:return i*t/s.components*s.byteLength;case vh:return i*t/s.components*s.byteLength;case hd:return i*t*2/s.components*s.byteLength;case yh:return i*t*2/s.components*s.byteLength;case ad:return i*t*3/s.components*s.byteLength;case Mi:return i*t*4/s.components*s.byteLength;case Mh:return i*t*4/s.components*s.byteLength;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:case bl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case Sl:return Math.max(i,8)*Math.max(t,8)/2;case wl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case Hl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fd:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function q0(i){switch(i){case Qi:case id:return{byteLength:1,components:1};case bo:case sd:case Uo:return{byteLength:2,components:1};case gh:case _h:return{byteLength:2,components:4};case Xs:case mh:case Ui:return{byteLength:4,components:1};case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ph}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ph);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Y0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var j0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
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
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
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
#endif`,qg=`struct PhysicalMaterial {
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
}`,Yg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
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
#endif`,f_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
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
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D_=`float getShadowMask() {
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
}`,U_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j_=`uniform sampler2D t2D;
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,hx=`#define LAMBERT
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
}`,fx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,_x=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,Mx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Ex=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:j0,alphahash_pars_fragment:Z0,alphamap_fragment:K0,alphamap_pars_fragment:J0,alphatest_fragment:Q0,alphatest_pars_fragment:tg,aomap_fragment:eg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:sg,begin_vertex:rg,beginnormal_vertex:og,bsdfs:ag,iridescence_fragment:cg,bumpmap_pars_fragment:lg,clipping_planes_fragment:hg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:dg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:gg,color_vertex:_g,common:xg,cube_uv_reflection_fragment:vg,defaultnormal_vertex:yg,displacementmap_pars_vertex:Mg,displacementmap_vertex:Sg,emissivemap_fragment:bg,emissivemap_pars_fragment:wg,colorspace_fragment:Eg,colorspace_pars_fragment:Tg,envmap_fragment:Ag,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Hg,envmap_vertex:Ig,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Ug,fog_pars_fragment:Ng,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Fg,lights_lambert_fragment:Og,lights_lambert_pars_fragment:kg,lights_pars_begin:Bg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Wg,lights_phong_pars_fragment:Xg,lights_physical_fragment:$g,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:jg,lights_fragment_end:Zg,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:t_,map_fragment:e_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:s_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:o_,morphinstance_vertex:a_,morphcolor_vertex:c_,morphnormal_vertex:l_,morphtarget_pars_vertex:h_,morphtarget_vertex:f_,normal_fragment_begin:u_,normal_fragment_maps:d_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:v_,clearcoat_pars_fragment:y_,iridescence_pars_fragment:M_,opaque_fragment:S_,packing:b_,premultiplied_alpha_fragment:w_,project_vertex:E_,dithering_fragment:T_,dithering_pars_fragment:A_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:I_,shadowmap_vertex:L_,shadowmask_pars_fragment:D_,skinbase_vertex:U_,skinning_pars_vertex:N_,skinning_vertex:z_,skinnormal_vertex:F_,specularmap_fragment:O_,specularmap_pars_fragment:k_,tonemapping_fragment:B_,tonemapping_pars_fragment:H_,transmission_fragment:V_,transmission_pars_fragment:G_,uv_pars_fragment:W_,uv_pars_vertex:X_,uv_vertex:$_,worldpos_vertex:q_,background_vert:Y_,background_frag:j_,backgroundCube_vert:Z_,backgroundCube_frag:K_,cube_vert:J_,cube_frag:Q_,depth_vert:tx,depth_frag:ex,distanceRGBA_vert:nx,distanceRGBA_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ox,linedashed_frag:ax,meshbasic_vert:cx,meshbasic_frag:lx,meshlambert_vert:hx,meshlambert_frag:fx,meshmatcap_vert:ux,meshmatcap_frag:dx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:_x,meshphysical_vert:xx,meshphysical_frag:vx,meshtoon_vert:yx,meshtoon_frag:Mx,points_vert:Sx,points_frag:bx,shadow_vert:wx,shadow_frag:Ex,sprite_vert:Tx,sprite_frag:Ax},Lt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Ci={basic:{uniforms:kn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:kn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new se(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:kn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:kn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:kn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new se(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:kn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:kn([Lt.points,Lt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:kn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:kn([Lt.common,Lt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:kn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:kn([Lt.sprite,Lt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:kn([Lt.common,Lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:kn([Lt.lights,Lt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Ci.physical={uniforms:kn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const Sa={r:0,b:0,g:0},Is=new Si,Rx=new Se;function Cx(i,t,e,n,s,r,o){const a=new se(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1;const E=m(y);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){const E=m(_);E&&(E.isCubeTexture||E.mapping===Qa)?(h===void 0&&(h=new he(new Et(1,1,1),new xs({name:"BackgroundCubeMaterial",uniforms:Br(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Is.copy(_.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(Is)),h.material.toneMapped=Ie.getTransfer(E.colorSpace)!==Ve,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new he(new ln(2,2),new xs({name:"BackgroundMaterial",uniforms:Br(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(E.colorSpace)!==Ve,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Sa,xd(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g,dispose:M}}function Px(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(b,D,U,z,H){let X=!1;const F=u(z,U,D);r!==F&&(r=F,l(r.object)),X=f(b,z,U,H),X&&m(b,z,U,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(b,D,U,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,U){const z=U.wireframe===!0;let H=n[b.id];H===void 0&&(H={},n[b.id]=H);let X=H[D.id];X===void 0&&(X={},H[D.id]=X);let F=X[z];return F===void 0&&(F=d(c()),X[z]=F),F}function d(b){const D=[],U=[],z=[];for(let H=0;H<e;H++)D[H]=0,U[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:z,object:b,attributes:{},index:null}}function f(b,D,U,z){const H=r.attributes,X=D.attributes;let F=0;const k=U.getAttributes();for(const B in k)if(k[B].location>=0){const K=H[B];let et=X[B];if(et===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),K===void 0||K.attribute!==et||et&&K.data!==et.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function m(b,D,U,z){const H={},X=D.attributes;let F=0;const k=U.getAttributes();for(const B in k)if(k[B].location>=0){let K=X[B];K===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(K=b.instanceColor));const et={};et.attribute=K,K&&K.data&&(et.data=K.data),H[B]=et,F++}r.attributes=H,r.attributesNum=F,r.index=z}function x(){const b=r.newAttributes;for(let D=0,U=b.length;D<U;D++)b[D]=0}function g(b){p(b,0)}function p(b,D){const U=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;U[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),H[b]!==D&&(i.vertexAttribDivisor(b,D),H[b]=D)}function M(){const b=r.newAttributes,D=r.enabledAttributes;for(let U=0,z=D.length;U<z;U++)D[U]!==b[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function y(b,D,U,z,H,X,F){F===!0?i.vertexAttribIPointer(b,D,U,H,X):i.vertexAttribPointer(b,D,U,z,H,X)}function _(b,D,U,z){x();const H=z.attributes,X=U.getAttributes(),F=D.defaultAttributeValues;for(const k in X){const B=X[k];if(B.location>=0){let Z=H[k];if(Z===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){const K=Z.normalized,et=Z.itemSize,gt=t.get(Z);if(gt===void 0)continue;const It=gt.buffer,Y=gt.type,ht=gt.bytesPerElement,zt=Y===i.INT||Y===i.UNSIGNED_INT||Z.gpuType===mh;if(Z.isInterleavedBufferAttribute){const xt=Z.data,Xt=xt.stride,ae=Z.offset;if(xt.isInstancedInterleavedBuffer){for(let kt=0;kt<B.locationSize;kt++)p(B.location+kt,xt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let kt=0;kt<B.locationSize;kt++)g(B.location+kt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let kt=0;kt<B.locationSize;kt++)y(B.location+kt,et/B.locationSize,Y,K,Xt*ht,(ae+et/B.locationSize*kt)*ht,zt)}else{if(Z.isInstancedBufferAttribute){for(let xt=0;xt<B.locationSize;xt++)p(B.location+xt,Z.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xt=0;xt<B.locationSize;xt++)g(B.location+xt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let xt=0;xt<B.locationSize;xt++)y(B.location+xt,et/B.locationSize,Y,K,et*ht,et/B.locationSize*xt*ht,zt)}}else if(F!==void 0){const K=F[k];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(B.location,K);break;case 3:i.vertexAttrib3fv(B.location,K);break;case 4:i.vertexAttrib4fv(B.location,K);break;default:i.vertexAttrib1fv(B.location,K)}}}}M()}function E(){I();for(const b in n){const D=n[b];for(const U in D){const z=D[U];for(const H in z)h(z[H].object),delete z[H];delete D[U]}delete n[b]}}function v(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const U in D){const z=D[U];for(const H in z)h(z[H].object),delete z[H];delete D[U]}delete n[b.id]}function A(b){for(const D in n){const U=n[D];if(U[b.id]===void 0)continue;const z=U[b.id];for(const H in z)h(z[H].object),delete z[H];delete U[b.id]}}function I(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Ix(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Mi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===Uo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Qi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ui&&!I)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:v}}function Dx(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ns,a=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,y=M*4;let _=p.clippingState||null;c.value=_,_=h(m,d,y,f);for(let E=0;E!==y;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ux(i){let t=new WeakMap;function e(o,a){return a===_l?o.mapping=Nr:a===xl&&(o.mapping=zr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===_l||a===xl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Zm(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Sr=4,iu=[.125,.215,.35,.446,.526,.582],Os=20,$c=new Ld,su=new se;let qc=null,Yc=0,jc=0,Zc=!1;const zs=(1+Math.sqrt(5))/2,xr=1/zs,ru=[new N(-zs,xr,0),new N(zs,xr,0),new N(-xr,0,zs),new N(xr,0,zs),new N(0,zs,-xr),new N(0,zs,xr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Nx=new N;class ou{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Nx}=r;qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qc,Yc,jc),this._renderer.xr.enabled=Zc,t.scissorTest=!1,ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:Uo,format:Mi,colorSpace:kr,depthBuffer:!1},s=au(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=au(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zx(r)),this._blurMaterial=Fx(r,t,e)}return s}_compileMaterial(t){const e=new he(this._lodPlanes[0],t);this._renderer.compile(e,$c)}_sceneToCubeUV(t,e,n,s,r){const c=new ci(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(su),u.toneMapping=ms,u.autoClear=!1;const m=new tn({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),x=new he(new Et,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(su),g=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const _=this._cubeSize;ba(s,y*_,M>2?_:0,_,_),u.setRenderTarget(s),g&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Nr||t.mapping===zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ba(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,$c)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ru[(s-r-1)%ru.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new he(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Os-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Os;g>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Os}`);const p=[];let M=0;for(let A=0;A<Os;++A){const I=A/x,w=Math.exp(-I*I/2);p.push(w),A===0?M+=w:A<g&&(M+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const _=this._sizeLods[s],E=3*_*(s>y-Sr?s-y+Sr:0),v=4*(this._cubeSize-_);ba(e,E,v,3*_,2*_),c.setRenderTarget(e),c.render(u,$c)}}function zx(i){const t=[],e=[],n=[];let s=i;const r=i-Sr+1+iu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Sr?c=iu[o-i+Sr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*f),y=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let v=0;v<f;v++){const A=v%3*2/3-1,I=v>2?0:-1,w=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];M.set(w,x*m*v),y.set(d,g*m*v);const b=[v,v,v,v,v,v];_.set(b,p*m*v)}const E=new on;E.setAttribute("position",new En(M,x)),E.setAttribute("uv",new En(y,g)),E.setAttribute("faceIndex",new En(_,p)),t.push(E),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function au(i,t,e){const n=new $s(i,t,e);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fx(i,t,e){const n=new Float32Array(Os),s=new N(0,1,0);return new xs({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function cu(){return new xs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function lu(){return new xs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function Ox(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===_l||c===xl,h=c===Nr||c===zr;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ou(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ou(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function kx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bx(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,m=u.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let y=0,_=M.length;y<_;y+=3){const E=M[y+0],v=M[y+1],A=M[y+2];d.push(E,v,v,A,A,E)}}else if(m!==void 0){const M=m.array;x=m.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const E=y+0,v=y+1,A=y+2;d.push(E,v,v,A,A,E)}}else return;const g=new(dd(d)?_d:gd)(d,1);g.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Hx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gx(i,t,e){const n=new WeakMap,s=new rn;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let E=a.attributes.position.count*_,v=1;E>t.maxTextureSize&&(v=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const A=new Float32Array(E*v*4*u),I=new pd(A,E,v,u);I.type=Ui,I.needsUpdate=!0;const w=_*4;for(let D=0;D<u;D++){const U=p[D],z=M[D],H=y[D],X=E*v*4*D;for(let F=0;F<U.count;F++){const k=F*w;m===!0&&(s.fromBufferAttribute(U,F),A[X+k+0]=s.x,A[X+k+1]=s.y,A[X+k+2]=s.z,A[X+k+3]=0),x===!0&&(s.fromBufferAttribute(z,F),A[X+k+4]=s.x,A[X+k+5]=s.y,A[X+k+6]=s.z,A[X+k+7]=0),g===!0&&(s.fromBufferAttribute(H,F),A[X+k+8]=s.x,A[X+k+9]=s.y,A[X+k+10]=s.z,A[X+k+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new dt(E,v)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wx(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Ud=new Un,hu=new bd(1,1),Nd=new pd,zd=new Dm,Fd=new yd,fu=[],uu=[],du=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function $r(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=fu[s];if(r===void 0&&(r=new Float32Array(s),fu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ic(i,t){let e=uu[t];e===void 0&&(e=new Int32Array(t),uu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $x(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function Yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function jx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),Mn(e,n)}}function Zx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),Mn(e,n)}}function Kx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;du.set(n),i.uniformMatrix4fv(this.addr,!1,du),Mn(e,n)}}function Jx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function ev(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function nv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function ov(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hu.compareFunction=ud,r=hu):r=Ud,e.setTexture2D(t||r,s)}function av(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zd,s)}function cv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fd,s)}function lv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nd,s)}function hv(i){switch(i){case 5126:return Xx;case 35664:return $x;case 35665:return qx;case 35666:return Yx;case 35674:return jx;case 35675:return Zx;case 35676:return Kx;case 5124:case 35670:return Jx;case 35667:case 35671:return Qx;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return lv}}function fv(i,t){i.uniform1fv(this.addr,t)}function uv(i,t){const e=$r(t,this.size,2);i.uniform2fv(this.addr,e)}function dv(i,t){const e=$r(t,this.size,3);i.uniform3fv(this.addr,e)}function pv(i,t){const e=$r(t,this.size,4);i.uniform4fv(this.addr,e)}function mv(i,t){const e=$r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gv(i,t){const e=$r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _v(i,t){const e=$r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xv(i,t){i.uniform1iv(this.addr,t)}function vv(i,t){i.uniform2iv(this.addr,t)}function yv(i,t){i.uniform3iv(this.addr,t)}function Mv(i,t){i.uniform4iv(this.addr,t)}function Sv(i,t){i.uniform1uiv(this.addr,t)}function bv(i,t){i.uniform2uiv(this.addr,t)}function wv(i,t){i.uniform3uiv(this.addr,t)}function Ev(i,t){i.uniform4uiv(this.addr,t)}function Tv(i,t,e){const n=this.cache,s=t.length,r=ic(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ud,r[o])}function Av(i,t,e){const n=this.cache,s=t.length,r=ic(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zd,r[o])}function Rv(i,t,e){const n=this.cache,s=t.length,r=ic(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Fd,r[o])}function Cv(i,t,e){const n=this.cache,s=t.length,r=ic(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nd,r[o])}function Pv(i){switch(i){case 5126:return fv;case 35664:return uv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return _v;case 5124:case 35670:return xv;case 35667:case 35671:return vv;case 35668:case 35672:return yv;case 35669:case 35673:return Mv;case 5125:return Sv;case 36294:return bv;case 36295:return wv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}class Iv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hv(e.type)}}class Lv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pv(e.type)}}class Dv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Kc=/(\w+)(\])?(\[|\.)?/g;function gu(i,t){i.seq.push(t),i.map[t.id]=t}function Uv(i,t,e){const n=i.name,s=n.length;for(Kc.lastIndex=0;;){const r=Kc.exec(n),o=Kc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){gu(e,l===void 0?new Iv(a,i,t):new Lv(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Dv(a),gu(e,u)),e=u}}}class za{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Uv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function _u(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Nv=37297;let zv=0;function Fv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const xu=new me;function Ov(i){Ie._getMatrix(xu,Ie.workingColorSpace,i);const t=`mat3( ${xu.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Va:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Fv(i.getShaderSource(t),o)}else return s}function kv(i,t){const e=Ov(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bv(i,t){let e;switch(t){case rm:e="Linear";break;case om:e="Reinhard";break;case am:e="Cineon";break;case cm:e="ACESFilmic";break;case hm:e="AgX";break;case fm:e="Neutral";break;case lm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wa=new N;function Hv(){Ie.getLuminanceCoefficients(wa);const i=wa.x.toFixed(4),t=wa.y.toFixed(4),e=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function Gv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lo(i){return i!==""}function yu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(Xv,qv)}const $v=new Map;function qv(i,t){let e=ge[t];if(e===void 0){const n=$v.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}const Yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(Yv,jv)}function jv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Zv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===td?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Kv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Nr:case zr:t="ENVMAP_TYPE_CUBE";break;case Qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zr:t="ENVMAP_MODE_REFRACTION";break}return t}function Qv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ja:t="ENVMAP_BLENDING_MULTIPLY";break;case im:t="ENVMAP_BLENDING_MIX";break;case sm:t="ENVMAP_BLENDING_ADD";break}return t}function ty(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ey(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Zv(e),l=Kv(e),h=Jv(e),u=Qv(e),d=ty(e),f=Vv(e),m=Gv(r),x=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lo).join(`
`),p.length>0&&(p+=`
`)):(g=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),p=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ms?"#define TONE_MAPPING":"",e.toneMapping!==ms?ge.tonemapping_pars_fragment:"",e.toneMapping!==ms?Bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,kv("linearToOutputTexel",e.outputColorSpace),Hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=Ql(o),o=yu(o,e),o=Mu(o,e),a=Ql(a),a=yu(a,e),a=Mu(a,e),o=Su(o),a=Su(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+g+o,_=M+p+a,E=_u(s,s.VERTEX_SHADER,y),v=_u(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,v),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(D){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(E).trim(),H=s.getShaderInfoLog(v).trim();let X=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,v);else{const k=vu(s,E,"vertex"),B=vu(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+k+`
`+B)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||H==="")&&(F=!1);F&&(D.diagnostics={runnable:X,programLog:U,vertexShader:{log:z,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(E),s.deleteShader(v),I=new za(s,x),w=Wv(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Nv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=v,this}let ny=0;class iy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new sy(t),e.set(t,n)),n}}class sy{constructor(t){this.id=ny++,this.code=t,this.usedTimes=0}}function ry(i,t,e,n,s,r,o){const a=new Eh,c=new iy,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,b,D,U,z){const H=U.fog,X=z.geometry,F=w.isMeshStandardMaterial?U.environment:null,k=(w.isMeshStandardMaterial?e:t).get(w.envMap||F),B=k&&k.mapping===Qa?k.image.height:null,Z=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const K=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,et=K!==void 0?K.length:0;let gt=0;X.morphAttributes.position!==void 0&&(gt=1),X.morphAttributes.normal!==void 0&&(gt=2),X.morphAttributes.color!==void 0&&(gt=3);let It,Y,ht,zt;if(Z){const Ee=Ci[Z];It=Ee.vertexShader,Y=Ee.fragmentShader}else It=w.vertexShader,Y=w.fragmentShader,c.update(w),ht=c.getVertexShaderID(w),zt=c.getFragmentShaderID(w);const xt=i.getRenderTarget(),Xt=i.state.buffers.depth.getReversed(),ae=z.isInstancedMesh===!0,kt=z.isBatchedMesh===!0,yt=!!w.map,st=!!w.matcap,rt=!!k,L=!!w.aoMap,$t=!!w.lightMap,pt=!!w.bumpMap,Bt=!!w.normalMap,Mt=!!w.displacementMap,Ut=!!w.emissiveMap,ft=!!w.metalnessMap,R=!!w.roughnessMap,T=w.anisotropy>0,$=w.clearcoat>0,nt=w.dispersion>0,ot=w.iridescence>0,tt=w.sheen>0,Gt=w.transmission>0,Ct=T&&!!w.anisotropyMap,Dt=$&&!!w.clearcoatMap,_e=$&&!!w.clearcoatNormalMap,ut=$&&!!w.clearcoatRoughnessMap,Ft=ot&&!!w.iridescenceMap,Jt=ot&&!!w.iridescenceThicknessMap,qt=tt&&!!w.sheenColorMap,Nt=tt&&!!w.sheenRoughnessMap,Me=!!w.specularMap,ee=!!w.specularColorMap,Le=!!w.specularIntensityMap,V=Gt&&!!w.transmissionMap,Pt=Gt&&!!w.thicknessMap,Q=!!w.gradientMap,at=!!w.alphaMap,At=w.alphaTest>0,bt=!!w.alphaHash,ce=!!w.extensions;let Fe=ms;w.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Fe=i.toneMapping);const mn={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:It,fragmentShader:Y,defines:w.defines,customVertexShaderID:ht,customFragmentShaderID:zt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:kt,batchingColor:kt&&z._colorsTexture!==null,instancing:ae,instancingColor:ae&&z.instanceColor!==null,instancingMorph:ae&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:kr,alphaToCoverage:!!w.alphaToCoverage,map:yt,matcap:st,envMap:rt,envMapMode:rt&&k.mapping,envMapCubeUVHeight:B,aoMap:L,lightMap:$t,bumpMap:pt,normalMap:Bt,displacementMap:d&&Mt,emissiveMap:Ut,normalMapObjectSpace:Bt&&w.normalMapType===mm,normalMapTangentSpace:Bt&&w.normalMapType===Sh,metalnessMap:ft,roughnessMap:R,anisotropy:T,anisotropyMap:Ct,clearcoat:$,clearcoatMap:Dt,clearcoatNormalMap:_e,clearcoatRoughnessMap:ut,dispersion:nt,iridescence:ot,iridescenceMap:Ft,iridescenceThicknessMap:Jt,sheen:tt,sheenColorMap:qt,sheenRoughnessMap:Nt,specularMap:Me,specularColorMap:ee,specularIntensityMap:Le,transmission:Gt,transmissionMap:V,thicknessMap:Pt,gradientMap:Q,opaque:w.transparent===!1&&w.blending===Rr&&w.alphaToCoverage===!1,alphaMap:at,alphaTest:At,alphaHash:bt,combine:w.combine,mapUv:yt&&x(w.map.channel),aoMapUv:L&&x(w.aoMap.channel),lightMapUv:$t&&x(w.lightMap.channel),bumpMapUv:pt&&x(w.bumpMap.channel),normalMapUv:Bt&&x(w.normalMap.channel),displacementMapUv:Mt&&x(w.displacementMap.channel),emissiveMapUv:Ut&&x(w.emissiveMap.channel),metalnessMapUv:ft&&x(w.metalnessMap.channel),roughnessMapUv:R&&x(w.roughnessMap.channel),anisotropyMapUv:Ct&&x(w.anisotropyMap.channel),clearcoatMapUv:Dt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(w.sheenRoughnessMap.channel),specularMapUv:Me&&x(w.specularMap.channel),specularColorMapUv:ee&&x(w.specularColorMap.channel),specularIntensityMapUv:Le&&x(w.specularIntensityMap.channel),transmissionMapUv:V&&x(w.transmissionMap.channel),thicknessMapUv:Pt&&x(w.thicknessMap.channel),alphaMapUv:at&&x(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Bt||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(yt||at),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Xt,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:gt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:yt&&w.map.isVideoTexture===!0&&Ie.getTransfer(w.map.colorSpace)===Ve,decodeVideoTextureEmissive:Ut&&w.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(w.emissiveMap.colorSpace)===Ve,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===$e,flipSided:w.side===Bn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ce&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&w.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return mn.vertexUv1s=l.has(1),mn.vertexUv2s=l.has(2),mn.vertexUv3s=l.has(3),l.clear(),mn}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(M(b,w),y(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function M(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const b=m[w.type];let D;if(b){const U=Ci[b];D=$m.clone(U.uniforms)}else D=w.uniforms;return D}function E(w,b){let D;for(let U=0,z=h.length;U<z;U++){const H=h[U];if(H.cacheKey===b){D=H,++D.usedTimes;break}}return D===void 0&&(D=new ey(i,b,w,r),h.push(D)),D}function v(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:v,releaseShaderCache:A,programs:h,dispose:I}}function oy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ay(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Eu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){const p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,x,g){const p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||ay),n.length>1&&n.sort(d||wu),s.length>1&&s.sort(d||wu)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function cy(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Eu,i.set(n,[o])):s>=r.length?(o=new Eu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ly(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new se};break;case"SpotLight":e={position:new N,direction:new N,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function hy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let fy=0;function uy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dy(i){const t=new ly,e=hy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,r=new Se,o=new Se;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,M=0,y=0,_=0,E=0,v=0,A=0;l.sort(uy);for(let w=0,b=l.length;w<b;w++){const D=l[w],U=D.color,z=D.intensity,H=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=U.r*z,u+=U.g*z,d+=U.b*z;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],z);A++}else if(D.isDirectionalLight){const F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const k=D.shadow,B=e.get(D);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=F,f++}else if(D.isSpotLight){const F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(U).multiplyScalar(z),F.distance=H,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[x]=F;const k=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,k.updateMatrices(D),D.castShadow&&v++),n.spotLightMatrix[x]=k.matrix,D.castShadow){const B=e.get(D);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=X,_++}x++}else if(D.isRectAreaLight){const F=t.get(D);F.color.copy(U).multiplyScalar(z),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=F,g++}else if(D.isPointLight){const F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){const k=D.shadow,B=e.get(D);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=D.shadow.matrix,y++}n.point[m]=F,m++}else if(D.isHemisphereLight){const F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(z),F.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[p]=F,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==E||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+E-v,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=A,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=E,I.numLightProbes=A,n.version=fy++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const y=l[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Tu(i){const t=new dy(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function py(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Tu(i),t.set(s,[a])):r>=o.length?(a=new Tu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const my=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gy=`uniform sampler2D shadow_pass;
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
}`;function _y(i,t,e){let n=new Ah;const s=new dt,r=new dt,o=new rn,a=new k0({depthPacking:pm}),c=new B0,l={},h=e.maxTextureSize,u={[_s]:Bn,[Bn]:_s,[$e]:$e},d=new xs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:my,fragmentShader:gy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new on;m.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new he(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=td;let p=this.type;this.render=function(v,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ps),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=p!==qi&&this.type===qi,H=p===qi&&this.type!==qi;for(let X=0,F=v.length;X<F;X++){const k=v[X],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Z=B.getFrameExtents();if(s.multiply(Z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,B.mapSize.y=r.y)),B.map===null||z===!0||H===!0){const et=this.type!==qi?{minFilter:ni,magFilter:ni}:{};B.map!==null&&B.map.dispose(),B.map=new $s(s.x,s.y,et),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const K=B.getViewportCount();for(let et=0;et<K;et++){const gt=B.getViewport(et);o.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),U.viewport(o),B.updateMatrices(k,et),n=B.getFrustum(),_(A,I,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===qi&&M(B,I),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,b,D)};function M(v,A){const I=t.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new $s(s.x,s.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(A,null,I,d,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(A,null,I,f,x,null)}function y(v,A,I,w){let b=null;const D=I.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)b=D;else if(b=I.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const U=b.uuid,z=A.uuid;let H=l[U];H===void 0&&(H={},l[U]=H);let X=H[z];X===void 0&&(X=b.clone(),H[z]=X,A.addEventListener("dispose",E)),b=X}if(b.visible=A.visible,b.wireframe=A.wireframe,w===qi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=i.properties.get(b);U.light=I}return b}function _(v,A,I,w,b){if(v.visible===!1)return;if(v.layers.test(A.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===qi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,v.matrixWorld);const z=t.update(v),H=v.material;if(Array.isArray(H)){const X=z.groups;for(let F=0,k=X.length;F<k;F++){const B=X[F],Z=H[B.materialIndex];if(Z&&Z.visible){const K=y(v,Z,w,b);v.onBeforeShadow(i,v,A,I,z,K,B),i.renderBufferDirect(I,null,z,K,v,B),v.onAfterShadow(i,v,A,I,z,K,B)}}}else if(H.visible){const X=y(v,H,w,b);v.onBeforeShadow(i,v,A,I,z,X,null),i.renderBufferDirect(I,null,z,X,v,null),v.onAfterShadow(i,v,A,I,z,X,null)}}const U=v.children;for(let z=0,H=U.length;z<H;z++)_(U[z],A,I,w,b)}function E(v){v.target.removeEventListener("dispose",E);for(const I in l){const w=l[I],b=v.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const xy={[hl]:fl,[ul]:ml,[dl]:gl,[Ur]:pl,[fl]:hl,[ml]:ul,[gl]:dl,[pl]:Ur};function vy(i,t){function e(){let V=!1;const Pt=new rn;let Q=null;const at=new rn(0,0,0,0);return{setMask:function(At){Q!==At&&!V&&(i.colorMask(At,At,At,At),Q=At)},setLocked:function(At){V=At},setClear:function(At,bt,ce,Fe,mn){mn===!0&&(At*=Fe,bt*=Fe,ce*=Fe),Pt.set(At,bt,ce,Fe),at.equals(Pt)===!1&&(i.clearColor(At,bt,ce,Fe),at.copy(Pt))},reset:function(){V=!1,Q=null,at.set(-1,0,0,0)}}}function n(){let V=!1,Pt=!1,Q=null,at=null,At=null;return{setReversed:function(bt){if(Pt!==bt){const ce=t.get("EXT_clip_control");Pt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);const Fe=At;At=null,this.setClear(Fe)}Pt=bt},getReversed:function(){return Pt},setTest:function(bt){bt?xt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(bt){Q!==bt&&!V&&(i.depthMask(bt),Q=bt)},setFunc:function(bt){if(Pt&&(bt=xy[bt]),at!==bt){switch(bt){case hl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=bt}},setLocked:function(bt){V=bt},setClear:function(bt){At!==bt&&(Pt&&(bt=1-bt),i.clearDepth(bt),At=bt)},reset:function(){V=!1,Q=null,at=null,At=null,Pt=!1}}}function s(){let V=!1,Pt=null,Q=null,at=null,At=null,bt=null,ce=null,Fe=null,mn=null;return{setTest:function(Ee){V||(Ee?xt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Ee){Pt!==Ee&&!V&&(i.stencilMask(Ee),Pt=Ee)},setFunc:function(Ee,Oe,gn){(Q!==Ee||at!==Oe||At!==gn)&&(i.stencilFunc(Ee,Oe,gn),Q=Ee,at=Oe,At=gn)},setOp:function(Ee,Oe,gn){(bt!==Ee||ce!==Oe||Fe!==gn)&&(i.stencilOp(Ee,Oe,gn),bt=Ee,ce=Oe,Fe=gn)},setLocked:function(Ee){V=Ee},setClear:function(Ee){mn!==Ee&&(i.clearStencil(Ee),mn=Ee)},reset:function(){V=!1,Pt=null,Q=null,at=null,At=null,bt=null,ce=null,Fe=null,mn=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,y=null,_=null,E=null,v=null,A=new se(0,0,0),I=0,w=!1,b=null,D=null,U=null,z=null,H=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,k=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=k>=2);let Z=null,K={};const et=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),It=new rn().fromArray(et),Y=new rn().fromArray(gt);function ht(V,Pt,Q,at){const At=new Uint8Array(4),bt=i.createTexture();i.bindTexture(V,bt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<Q;ce++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Pt,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(Pt+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return bt}const zt={};zt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(Ur),pt(!1),Bt(pf),xt(i.CULL_FACE),L(ps);function xt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Xt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function ae(V,Pt){return u[V]!==Pt?(i.bindFramebuffer(V,Pt),u[V]=Pt,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Pt),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Pt),!0):!1}function kt(V,Pt){let Q=f,at=!1;if(V){Q=d.get(Pt),Q===void 0&&(Q=[],d.set(Pt,Q));const At=V.textures;if(Q.length!==At.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,ce=At.length;bt<ce;bt++)Q[bt]=i.COLOR_ATTACHMENT0+bt;Q.length=At.length,at=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,at=!0);at&&i.drawBuffers(Q)}function yt(V){return m!==V?(i.useProgram(V),m=V,!0):!1}const st={[Fs]:i.FUNC_ADD,[Bp]:i.FUNC_SUBTRACT,[Hp]:i.FUNC_REVERSE_SUBTRACT};st[Vp]=i.MIN,st[Gp]=i.MAX;const rt={[Wp]:i.ZERO,[Xp]:i.ONE,[$p]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[Jp]:i.SRC_ALPHA_SATURATE,[Zp]:i.DST_COLOR,[Yp]:i.DST_ALPHA,[qp]:i.ONE_MINUS_SRC_COLOR,[ll]:i.ONE_MINUS_SRC_ALPHA,[Kp]:i.ONE_MINUS_DST_COLOR,[jp]:i.ONE_MINUS_DST_ALPHA,[Qp]:i.CONSTANT_COLOR,[tm]:i.ONE_MINUS_CONSTANT_COLOR,[em]:i.CONSTANT_ALPHA,[nm]:i.ONE_MINUS_CONSTANT_ALPHA};function L(V,Pt,Q,at,At,bt,ce,Fe,mn,Ee){if(V===ps){x===!0&&(Xt(i.BLEND),x=!1);return}if(x===!1&&(xt(i.BLEND),x=!0),V!==kp){if(V!==g||Ee!==w){if((p!==Fs||_!==Fs)&&(i.blendEquation(i.FUNC_ADD),p=Fs,_=Fs),Ee)switch(V){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,y=null,E=null,v=null,A.set(0,0,0),I=0,g=V,w=Ee}return}At=At||Pt,bt=bt||Q,ce=ce||at,(Pt!==p||At!==_)&&(i.blendEquationSeparate(st[Pt],st[At]),p=Pt,_=At),(Q!==M||at!==y||bt!==E||ce!==v)&&(i.blendFuncSeparate(rt[Q],rt[at],rt[bt],rt[ce]),M=Q,y=at,E=bt,v=ce),(Fe.equals(A)===!1||mn!==I)&&(i.blendColor(Fe.r,Fe.g,Fe.b,mn),A.copy(Fe),I=mn),g=V,w=!1}function $t(V,Pt){V.side===$e?Xt(i.CULL_FACE):xt(i.CULL_FACE);let Q=V.side===Bn;Pt&&(Q=!Q),pt(Q),V.blending===Rr&&V.transparent===!1?L(ps):L(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const at=V.stencilWrite;a.setTest(at),at&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ut(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(V){b!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),b=V)}function Bt(V){V!==Fp?(xt(i.CULL_FACE),V!==D&&(V===pf?i.cullFace(i.BACK):V===Op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),D=V}function Mt(V){V!==U&&(F&&i.lineWidth(V),U=V)}function Ut(V,Pt,Q){V?(xt(i.POLYGON_OFFSET_FILL),(z!==Pt||H!==Q)&&(i.polygonOffset(Pt,Q),z=Pt,H=Q)):Xt(i.POLYGON_OFFSET_FILL)}function ft(V){V?xt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function R(V){V===void 0&&(V=i.TEXTURE0+X-1),Z!==V&&(i.activeTexture(V),Z=V)}function T(V,Pt,Q){Q===void 0&&(Z===null?Q=i.TEXTURE0+X-1:Q=Z);let at=K[Q];at===void 0&&(at={type:void 0,texture:void 0},K[Q]=at),(at.type!==V||at.texture!==Pt)&&(Z!==Q&&(i.activeTexture(Q),Z=Q),i.bindTexture(V,Pt||zt[V]),at.type=V,at.texture=Pt)}function $(){const V=K[Z];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function nt(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function tt(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ft(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Jt(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qt(V){It.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),It.copy(V))}function Nt(V){Y.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Y.copy(V))}function Me(V,Pt){let Q=l.get(Pt);Q===void 0&&(Q=new WeakMap,l.set(Pt,Q));let at=Q.get(V);at===void 0&&(at=i.getUniformBlockIndex(Pt,V.name),Q.set(V,at))}function ee(V,Pt){const at=l.get(Pt).get(V);c.get(Pt)!==at&&(i.uniformBlockBinding(Pt,at,V.__bindingPointIndex),c.set(Pt,at))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,K={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,y=null,_=null,E=null,v=null,A=new se(0,0,0),I=0,w=!1,b=null,D=null,U=null,z=null,H=null,It.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Xt,bindFramebuffer:ae,drawBuffers:kt,useProgram:yt,setBlending:L,setMaterial:$t,setFlipSided:pt,setCullFace:Bt,setLineWidth:Mt,setPolygonOffset:Ut,setScissorTest:ft,activeTexture:R,bindTexture:T,unbindTexture:$,compressedTexImage2D:nt,compressedTexImage3D:ot,texImage2D:Ft,texImage3D:Jt,updateUBOMapping:Me,uniformBlockBinding:ee,texStorage2D:_e,texStorage3D:ut,texSubImage2D:tt,texSubImage3D:Gt,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Dt,scissor:qt,viewport:Nt,reset:Le}}function yy(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,T){return f?new OffscreenCanvas(R,T):Wa("canvas")}function x(R,T,$){let nt=1;const ot=ft(R);if((ot.width>$||ot.height>$)&&(nt=$/Math.max(ot.width,ot.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const tt=Math.floor(nt*ot.width),Gt=Math.floor(nt*ot.height);u===void 0&&(u=m(tt,Gt));const Ct=T?m(tt,Gt):u;return Ct.width=tt,Ct.height=Gt,Ct.getContext("2d").drawImage(R,0,0,tt,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+tt+"x"+Gt+")."),Ct}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,T,$,nt,ot=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=T;if(T===i.RED&&($===i.FLOAT&&(tt=i.R32F),$===i.HALF_FLOAT&&(tt=i.R16F),$===i.UNSIGNED_BYTE&&(tt=i.R8)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.R8UI),$===i.UNSIGNED_SHORT&&(tt=i.R16UI),$===i.UNSIGNED_INT&&(tt=i.R32UI),$===i.BYTE&&(tt=i.R8I),$===i.SHORT&&(tt=i.R16I),$===i.INT&&(tt=i.R32I)),T===i.RG&&($===i.FLOAT&&(tt=i.RG32F),$===i.HALF_FLOAT&&(tt=i.RG16F),$===i.UNSIGNED_BYTE&&(tt=i.RG8)),T===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RG8UI),$===i.UNSIGNED_SHORT&&(tt=i.RG16UI),$===i.UNSIGNED_INT&&(tt=i.RG32UI),$===i.BYTE&&(tt=i.RG8I),$===i.SHORT&&(tt=i.RG16I),$===i.INT&&(tt=i.RG32I)),T===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),$===i.UNSIGNED_INT&&(tt=i.RGB32UI),$===i.BYTE&&(tt=i.RGB8I),$===i.SHORT&&(tt=i.RGB16I),$===i.INT&&(tt=i.RGB32I)),T===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),$===i.UNSIGNED_INT&&(tt=i.RGBA32UI),$===i.BYTE&&(tt=i.RGBA8I),$===i.SHORT&&(tt=i.RGBA16I),$===i.INT&&(tt=i.RGBA32I)),T===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),T===i.RGBA){const Gt=ot?Va:Ie.getTransfer(nt);$===i.FLOAT&&(tt=i.RGBA32F),$===i.HALF_FLOAT&&(tt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(tt=Gt===Ve?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(R,T){let $;return R?T===null||T===Xs||T===Fr?$=i.DEPTH24_STENCIL8:T===Ui?$=i.DEPTH32F_STENCIL8:T===bo&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xs||T===Fr?$=i.DEPTH_COMPONENT24:T===Ui?$=i.DEPTH_COMPONENT32F:T===bo&&($=i.DEPTH_COMPONENT16),$}function E(R,T){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==ni&&R.minFilter!==Di?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function v(R){const T=R.target;T.removeEventListener("dispose",v),I(T),T.isVideoTexture&&h.delete(T)}function A(R){const T=R.target;T.removeEventListener("dispose",A),b(T)}function I(R){const T=n.get(R);if(T.__webglInit===void 0)return;const $=R.source,nt=d.get($);if(nt){const ot=nt[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&w(R),Object.keys(nt).length===0&&d.delete($)}n.remove(R)}function w(R){const T=n.get(R);i.deleteTexture(T.__webglTexture);const $=R.source,nt=d.get($);delete nt[T.__cacheKey],o.memory.textures--}function b(R){const T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let ot=0;ot<T.__webglFramebuffer[nt].length;ot++)i.deleteFramebuffer(T.__webglFramebuffer[nt][ot]);else i.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[nt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=R.textures;for(let nt=0,ot=$.length;nt<ot;nt++){const tt=n.get($[nt]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove($[nt])}n.remove(R)}let D=0;function U(){D=0}function z(){const R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function H(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function X(R,T){const $=n.get(R);if(R.isVideoTexture&&Mt(R),R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){const nt=R.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y($,R,T);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function F(R,T){const $=n.get(R);if(R.version>0&&$.__version!==R.version){Y($,R,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function k(R,T){const $=n.get(R);if(R.version>0&&$.__version!==R.version){Y($,R,T);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function B(R,T){const $=n.get(R);if(R.version>0&&$.__version!==R.version){ht($,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}const Z={[So]:i.REPEAT,[Bs]:i.CLAMP_TO_EDGE,[vl]:i.MIRRORED_REPEAT},K={[ni]:i.NEAREST,[um]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[Di]:i.LINEAR,[gc]:i.LINEAR_MIPMAP_NEAREST,[Hs]:i.LINEAR_MIPMAP_LINEAR},et={[gm]:i.NEVER,[Sm]:i.ALWAYS,[_m]:i.LESS,[ud]:i.LEQUAL,[xm]:i.EQUAL,[Mm]:i.GEQUAL,[vm]:i.GREATER,[ym]:i.NOTEQUAL};function gt(R,T){if(T.type===Ui&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Di||T.magFilter===gc||T.magFilter===jo||T.magFilter===Hs||T.minFilter===Di||T.minFilter===gc||T.minFilter===jo||T.minFilter===Hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Z[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Z[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Z[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,K[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,K[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,et[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ni||T.minFilter!==jo&&T.minFilter!==Hs||T.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function It(R,T){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",v));const nt=T.source;let ot=d.get(nt);ot===void 0&&(ot={},d.set(nt,ot));const tt=H(T);if(tt!==R.__cacheKey){ot[tt]===void 0&&(ot[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ot[tt].usedTimes++;const Gt=ot[R.__cacheKey];Gt!==void 0&&(ot[R.__cacheKey].usedTimes--,Gt.usedTimes===0&&w(T)),R.__cacheKey=tt,R.__webglTexture=ot[tt].texture}return $}function Y(R,T,$){let nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=i.TEXTURE_3D);const ot=It(R,T),tt=T.source;e.bindTexture(nt,R.__webglTexture,i.TEXTURE0+$);const Gt=n.get(tt);if(tt.version!==Gt.__version||ot===!0){e.activeTexture(i.TEXTURE0+$);const Ct=Ie.getPrimaries(Ie.workingColorSpace),Dt=T.colorSpace===fs?null:Ie.getPrimaries(T.colorSpace),_e=T.colorSpace===fs||Ct===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ut=x(T.image,!1,s.maxTextureSize);ut=Ut(T,ut);const Ft=r.convert(T.format,T.colorSpace),Jt=r.convert(T.type);let qt=y(T.internalFormat,Ft,Jt,T.colorSpace,T.isVideoTexture);gt(nt,T);let Nt;const Me=T.mipmaps,ee=T.isVideoTexture!==!0,Le=Gt.__version===void 0||ot===!0,V=tt.dataReady,Pt=E(T,ut);if(T.isDepthTexture)qt=_(T.format===Or,T.type),Le&&(ee?e.texStorage2D(i.TEXTURE_2D,1,qt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,qt,ut.width,ut.height,0,Ft,Jt,null));else if(T.isDataTexture)if(Me.length>0){ee&&Le&&e.texStorage2D(i.TEXTURE_2D,Pt,qt,Me[0].width,Me[0].height);for(let Q=0,at=Me.length;Q<at;Q++)Nt=Me[Q],ee?V&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Nt.width,Nt.height,Ft,Jt,Nt.data):e.texImage2D(i.TEXTURE_2D,Q,qt,Nt.width,Nt.height,0,Ft,Jt,Nt.data);T.generateMipmaps=!1}else ee?(Le&&e.texStorage2D(i.TEXTURE_2D,Pt,qt,ut.width,ut.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,Ft,Jt,ut.data)):e.texImage2D(i.TEXTURE_2D,0,qt,ut.width,ut.height,0,Ft,Jt,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ee&&Le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,qt,Me[0].width,Me[0].height,ut.depth);for(let Q=0,at=Me.length;Q<at;Q++)if(Nt=Me[Q],T.format!==Mi)if(Ft!==null)if(ee){if(V)if(T.layerUpdates.size>0){const At=nu(Nt.width,Nt.height,T.format,T.type);for(const bt of T.layerUpdates){const ce=Nt.data.subarray(bt*At/Nt.data.BYTES_PER_ELEMENT,(bt+1)*At/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,bt,Nt.width,Nt.height,1,Ft,ce)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Nt.width,Nt.height,ut.depth,Ft,Nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,qt,Nt.width,Nt.height,ut.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Nt.width,Nt.height,ut.depth,Ft,Jt,Nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,qt,Nt.width,Nt.height,ut.depth,0,Ft,Jt,Nt.data)}else{ee&&Le&&e.texStorage2D(i.TEXTURE_2D,Pt,qt,Me[0].width,Me[0].height);for(let Q=0,at=Me.length;Q<at;Q++)Nt=Me[Q],T.format!==Mi?Ft!==null?ee?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Nt.width,Nt.height,Ft,Nt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,qt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?V&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Nt.width,Nt.height,Ft,Jt,Nt.data):e.texImage2D(i.TEXTURE_2D,Q,qt,Nt.width,Nt.height,0,Ft,Jt,Nt.data)}else if(T.isDataArrayTexture)if(ee){if(Le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,qt,ut.width,ut.height,ut.depth),V)if(T.layerUpdates.size>0){const Q=nu(ut.width,ut.height,T.format,T.type);for(const at of T.layerUpdates){const At=ut.data.subarray(at*Q/ut.data.BYTES_PER_ELEMENT,(at+1)*Q/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,ut.width,ut.height,1,Ft,Jt,At)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ft,Jt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,ut.width,ut.height,ut.depth,0,Ft,Jt,ut.data);else if(T.isData3DTexture)ee?(Le&&e.texStorage3D(i.TEXTURE_3D,Pt,qt,ut.width,ut.height,ut.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ft,Jt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,qt,ut.width,ut.height,ut.depth,0,Ft,Jt,ut.data);else if(T.isFramebufferTexture){if(Le)if(ee)e.texStorage2D(i.TEXTURE_2D,Pt,qt,ut.width,ut.height);else{let Q=ut.width,at=ut.height;for(let At=0;At<Pt;At++)e.texImage2D(i.TEXTURE_2D,At,qt,Q,at,0,Ft,Jt,null),Q>>=1,at>>=1}}else if(Me.length>0){if(ee&&Le){const Q=ft(Me[0]);e.texStorage2D(i.TEXTURE_2D,Pt,qt,Q.width,Q.height)}for(let Q=0,at=Me.length;Q<at;Q++)Nt=Me[Q],ee?V&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ft,Jt,Nt):e.texImage2D(i.TEXTURE_2D,Q,qt,Ft,Jt,Nt);T.generateMipmaps=!1}else if(ee){if(Le){const Q=ft(ut);e.texStorage2D(i.TEXTURE_2D,Pt,qt,Q.width,Q.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,Jt,ut)}else e.texImage2D(i.TEXTURE_2D,0,qt,Ft,Jt,ut);g(T)&&p(nt),Gt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ht(R,T,$){if(T.image.length!==6)return;const nt=It(R,T),ot=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);const tt=n.get(ot);if(ot.version!==tt.__version||nt===!0){e.activeTexture(i.TEXTURE0+$);const Gt=Ie.getPrimaries(Ie.workingColorSpace),Ct=T.colorSpace===fs?null:Ie.getPrimaries(T.colorSpace),Dt=T.colorSpace===fs||Gt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const _e=T.isCompressedTexture||T.image[0].isCompressedTexture,ut=T.image[0]&&T.image[0].isDataTexture,Ft=[];for(let at=0;at<6;at++)!_e&&!ut?Ft[at]=x(T.image[at],!0,s.maxCubemapSize):Ft[at]=ut?T.image[at].image:T.image[at],Ft[at]=Ut(T,Ft[at]);const Jt=Ft[0],qt=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),Me=y(T.internalFormat,qt,Nt,T.colorSpace),ee=T.isVideoTexture!==!0,Le=tt.__version===void 0||nt===!0,V=ot.dataReady;let Pt=E(T,Jt);gt(i.TEXTURE_CUBE_MAP,T);let Q;if(_e){ee&&Le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Me,Jt.width,Jt.height);for(let at=0;at<6;at++){Q=Ft[at].mipmaps;for(let At=0;At<Q.length;At++){const bt=Q[At];T.format!==Mi?qt!==null?ee?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,At,0,0,bt.width,bt.height,qt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,At,Me,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,At,0,0,bt.width,bt.height,qt,Nt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,At,Me,bt.width,bt.height,0,qt,Nt,bt.data)}}}else{if(Q=T.mipmaps,ee&&Le){Q.length>0&&Pt++;const at=ft(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Me,at.width,at.height)}for(let at=0;at<6;at++)if(ut){ee?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Ft[at].width,Ft[at].height,qt,Nt,Ft[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Me,Ft[at].width,Ft[at].height,0,qt,Nt,Ft[at].data);for(let At=0;At<Q.length;At++){const ce=Q[At].image[at].image;ee?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,At+1,0,0,ce.width,ce.height,qt,Nt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,At+1,Me,ce.width,ce.height,0,qt,Nt,ce.data)}}else{ee?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,qt,Nt,Ft[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Me,qt,Nt,Ft[at]);for(let At=0;At<Q.length;At++){const bt=Q[At];ee?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,At+1,0,0,qt,Nt,bt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,At+1,Me,qt,Nt,bt.image[at])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),tt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function zt(R,T,$,nt,ot,tt){const Gt=r.convert($.format,$.colorSpace),Ct=r.convert($.type),Dt=y($.internalFormat,Gt,Ct,$.colorSpace),_e=n.get(T),ut=n.get($);if(ut.__renderTarget=T,!_e.__hasExternalTextures){const Ft=Math.max(1,T.width>>tt),Jt=Math.max(1,T.height>>tt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,tt,Dt,Ft,Jt,T.depth,0,Gt,Ct,null):e.texImage2D(ot,tt,Dt,Ft,Jt,0,Gt,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ot,ut.__webglTexture,0,pt(T)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ot,ut.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(R,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){const nt=T.depthTexture,ot=nt&&nt.isDepthTexture?nt.type:null,tt=_(T.stencilBuffer,ot),Gt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=pt(T);Bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,tt,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,R)}else{const nt=T.textures;for(let ot=0;ot<nt.length;ot++){const tt=nt[ot],Gt=r.convert(tt.format,tt.colorSpace),Ct=r.convert(tt.type),Dt=y(tt.internalFormat,Gt,Ct,tt.colorSpace),_e=pt(T);$&&Bt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Dt,T.width,T.height):Bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,Dt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(T.depthTexture);nt.__renderTarget=T,(!nt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);const ot=nt.__webglTexture,tt=pt(T);if(T.depthTexture.format===Cr)Bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(T.depthTexture.format===Or)Bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function ae(R){const T=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const nt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){const ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",ot)};nt.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=nt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Xt(T.__webglFramebuffer,R)}else if($){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=i.createRenderbuffer(),xt(T.__webglDepthbuffer[nt],R,!1);else{const ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),xt(T.__webglDepthbuffer,R,!1);else{const nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(R,T,$){const nt=n.get(R);T!==void 0&&zt(nt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ae(R)}function yt(R){const T=R.texture,$=n.get(R),nt=n.get(T);R.addEventListener("dispose",A);const ot=R.textures,tt=R.isWebGLCubeRenderTarget===!0,Gt=ot.length>1;if(Gt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=T.version,o.memory.textures++),tt){$.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[Ct]=[];for(let Dt=0;Dt<T.mipmaps.length;Dt++)$.__webglFramebuffer[Ct][Dt]=i.createFramebuffer()}else $.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)$.__webglFramebuffer[Ct]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let Ct=0,Dt=ot.length;Ct<Dt;Ct++){const _e=n.get(ot[Ct]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Bt(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ct=0;Ct<ot.length;Ct++){const Dt=ot[Ct];$.__webglColorRenderbuffer[Ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Ct]);const _e=r.convert(Dt.format,Dt.colorSpace),ut=r.convert(Dt.type),Ft=y(Dt.internalFormat,_e,ut,Dt.colorSpace,R.isXRRenderTarget===!0),Jt=pt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ft,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,$.__webglColorRenderbuffer[Ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),xt($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),gt(i.TEXTURE_CUBE_MAP,T);for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let Dt=0;Dt<T.mipmaps.length;Dt++)zt($.__webglFramebuffer[Ct][Dt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Dt);else zt($.__webglFramebuffer[Ct],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);g(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let Ct=0,Dt=ot.length;Ct<Dt;Ct++){const _e=ot[Ct],ut=n.get(_e);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),gt(i.TEXTURE_2D,_e),zt($.__webglFramebuffer,R,_e,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,0),g(_e)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ct=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,nt.__webglTexture),gt(Ct,T),T.mipmaps&&T.mipmaps.length>0)for(let Dt=0;Dt<T.mipmaps.length;Dt++)zt($.__webglFramebuffer[Dt],R,T,i.COLOR_ATTACHMENT0,Ct,Dt);else zt($.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,Ct,0);g(T)&&p(Ct),e.unbindTexture()}R.depthBuffer&&ae(R)}function st(R){const T=R.textures;for(let $=0,nt=T.length;$<nt;$++){const ot=T[$];if(g(ot)){const tt=M(R),Gt=n.get(ot).__webglTexture;e.bindTexture(tt,Gt),p(tt),e.unbindTexture()}}}const rt=[],L=[];function $t(R){if(R.samples>0){if(Bt(R)===!1){const T=R.textures,$=R.width,nt=R.height;let ot=i.COLOR_BUFFER_BIT;const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(R),Ct=T.length>1;if(Ct)for(let Dt=0;Dt<T.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Dt=0;Dt<T.length;Dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),Ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Dt]);const _e=n.get(T[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,$,nt,0,0,$,nt,ot,i.NEAREST),c===!0&&(rt.length=0,L.length=0,rt.push(i.COLOR_ATTACHMENT0+Dt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(rt.push(tt),L.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ct)for(let Dt=0;Dt<T.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Dt]);const _e=n.get(T[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,_e,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function pt(R){return Math.min(s.maxSamples,R.samples)}function Bt(R){const T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Mt(R){const T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Ut(R,T){const $=R.colorSpace,nt=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==kr&&$!==fs&&(Ie.getTransfer($)===Ve?(nt!==Mi||ot!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function ft(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=F,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=kt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Bt}function My(i,t){function e(n,s=fs){let r;const o=Ie.getTransfer(s);if(n===Qi)return i.UNSIGNED_BYTE;if(n===gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_h)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===id)return i.BYTE;if(n===sd)return i.SHORT;if(n===bo)return i.UNSIGNED_SHORT;if(n===mh)return i.INT;if(n===Xs)return i.UNSIGNED_INT;if(n===Ui)return i.FLOAT;if(n===Uo)return i.HALF_FLOAT;if(n===od)return i.ALPHA;if(n===ad)return i.RGB;if(n===Mi)return i.RGBA;if(n===cd)return i.LUMINANCE;if(n===ld)return i.LUMINANCE_ALPHA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===Or)return i.DEPTH_STENCIL;if(n===xh)return i.RED;if(n===vh)return i.RED_INTEGER;if(n===hd)return i.RG;if(n===yh)return i.RG_INTEGER;if(n===Mh)return i.RGBA_INTEGER;if(n===Ia||n===La||n===Da||n===Ua)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Ml||n===Sl||n===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===El||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===El)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===zl||n===Fl||n===Ol||n===kl||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Hl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fd||n===Gl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`;class wy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Un,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xs({vertexShader:Sy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ey extends Gr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const x=new wy,g=e.getContextAttributes();let p=null,M=null;const y=[],_=[],E=new dt;let v=null;const A=new ci;A.viewport=new rn;const I=new ci;I.viewport=new rn;const w=[A,I],b=new X0;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ht=y[Y];return ht===void 0&&(ht=new Oc,y[Y]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Y){let ht=y[Y];return ht===void 0&&(ht=new Oc,y[Y]=ht),ht.getGripSpace()},this.getHand=function(Y){let ht=y[Y];return ht===void 0&&(ht=new Oc,y[Y]=ht),ht.getHandSpace()};function z(Y){const ht=_.indexOf(Y.inputSource);if(ht===-1)return;const zt=y[ht];zt!==void 0&&(zt.update(Y.inputSource,Y.frame,l||o),zt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<y.length;Y++){const ht=_[Y];ht!==null&&(_[Y]=null,y[Y].disconnect(ht))}D=null,U=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,xt=null,Xt=null;g.depth&&(Xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=g.stencil?Or:Cr,xt=g.stencil?Fr:Xs);const ae={colorFormat:e.RGBA8,depthFormat:Xt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(ae),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new $s(d.textureWidth,d.textureHeight,{format:Mi,type:Qi,depthTexture:new bd(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const zt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,zt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new $s(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Qi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(Y){for(let ht=0;ht<Y.removed.length;ht++){const zt=Y.removed[ht],xt=_.indexOf(zt);xt>=0&&(_[xt]=null,y[xt].disconnect(zt))}for(let ht=0;ht<Y.added.length;ht++){const zt=Y.added[ht];let xt=_.indexOf(zt);if(xt===-1){for(let ae=0;ae<y.length;ae++)if(ae>=_.length){_.push(zt),xt=ae;break}else if(_[ae]===null){_[ae]=zt,xt=ae;break}if(xt===-1)break}const Xt=y[xt];Xt&&Xt.connect(zt)}}const F=new N,k=new N;function B(Y,ht,zt){F.setFromMatrixPosition(ht.matrixWorld),k.setFromMatrixPosition(zt.matrixWorld);const xt=F.distanceTo(k),Xt=ht.projectionMatrix.elements,ae=zt.projectionMatrix.elements,kt=Xt[14]/(Xt[10]-1),yt=Xt[14]/(Xt[10]+1),st=(Xt[9]+1)/Xt[5],rt=(Xt[9]-1)/Xt[5],L=(Xt[8]-1)/Xt[0],$t=(ae[8]+1)/ae[0],pt=kt*L,Bt=kt*$t,Mt=xt/(-L+$t),Ut=Mt*-L;if(ht.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ut),Y.translateZ(Mt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Xt[10]===-1)Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const ft=kt+Mt,R=yt+Mt,T=pt-Ut,$=Bt+(xt-Ut),nt=st*yt/R*ft,ot=rt*yt/R*ft;Y.projectionMatrix.makePerspective(T,$,nt,ot,ft,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Z(Y,ht){ht===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ht.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ht=Y.near,zt=Y.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(zt=x.depthFar)),b.near=I.near=A.near=ht,b.far=I.far=A.far=zt,(D!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,U=b.far),A.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,b.layers.mask=A.layers.mask|I.layers.mask;const xt=Y.parent,Xt=b.cameras;Z(b,xt);for(let ae=0;ae<Xt.length;ae++)Z(Xt[ae],xt);Xt.length===2?B(b,A,I):b.projectionMatrix.copy(A.projectionMatrix),K(Y,b,xt)};function K(Y,ht,zt){zt===null?Y.matrix.copy(ht.matrixWorld):(Y.matrix.copy(zt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ht.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ql*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let et=null;function gt(Y,ht){if(h=ht.getViewerPose(l||o),m=ht,h!==null){const zt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let xt=!1;zt.length!==b.cameras.length&&(b.cameras.length=0,xt=!0);for(let kt=0;kt<zt.length;kt++){const yt=zt[kt];let st=null;if(f!==null)st=f.getViewport(yt);else{const L=u.getViewSubImage(d,yt);st=L.viewport,kt===0&&(t.setRenderTargetTextures(M,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(M))}let rt=w[kt];rt===void 0&&(rt=new ci,rt.layers.enable(kt),rt.viewport=new rn,w[kt]=rt),rt.matrix.fromArray(yt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(yt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(st.x,st.y,st.width,st.height),kt===0&&(b.matrix.copy(rt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),xt===!0&&b.cameras.push(rt)}const Xt=s.enabledFeatures;if(Xt&&Xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const kt=u.getDepthInformation(zt[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,s.renderState)}}for(let zt=0;zt<y.length;zt++){const xt=_[zt],Xt=y[zt];xt!==null&&Xt!==void 0&&Xt.update(xt,ht,l||o)}et&&et(Y,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}const It=new Dd;It.setAnimationLoop(gt),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}}const Ls=new Si,Ty=new Se;function Ay(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,xd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,_=M.envMapRotation;y&&(g.envMap.value=y,Ls.copy(_),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),g.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(Ls)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ry(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const _=y.program;n.uniformBlockBinding(M,_)}function l(M,y){let _=s[M.id];_===void 0&&(m(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",g));const E=y.program;n.updateUBOMapping(M,E);const v=t.render.frame;r[M.id]!==v&&(d(M),r[M.id]=v)}function h(M){const y=u();M.__bindingPointIndex=y;const _=i.createBuffer(),E=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=s[M.id],_=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,A=_.length;v<A;v++){const I=Array.isArray(_[v])?_[v]:[_[v]];for(let w=0,b=I.length;w<b;w++){const D=I[w];if(f(D,v,w,E)===!0){const U=D.__offset,z=Array.isArray(D.value)?D.value:[D.value];let H=0;for(let X=0;X<z.length;X++){const F=z[X],k=x(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,U+H,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,H),H+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,y,_,E){const v=M.value,A=y+"_"+_;if(E[A]===void 0)return typeof v=="number"||typeof v=="boolean"?E[A]=v:E[A]=v.clone(),!0;{const I=E[A];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return E[A]=v,!0}else if(I.equals(v)===!1)return I.copy(v),!0}return!1}function m(M){const y=M.uniforms;let _=0;const E=16;for(let A=0,I=y.length;A<I;A++){const w=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,D=w.length;b<D;b++){const U=w[b],z=Array.isArray(U.value)?U.value:[U.value];for(let H=0,X=z.length;H<X;H++){const F=z[H],k=x(F),B=_%E,Z=B%k.boundary,K=B+Z;_+=Z,K!==0&&E-K<k.storage&&(_+=E-K),U.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=k.storage}}}const v=_%E;return v>0&&(_+=E-v),M.__size=_,M.__cache={},this}function x(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Cy{constructor(t={}){const{canvas:e=wm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=ms,this.toneMappingExposure=1;const _=this;let E=!1,v=0,A=0,I=null,w=-1,b=null;const D=new rn,U=new rn;let z=null;const H=new se(0);let X=0,F=e.width,k=e.height,B=1,Z=null,K=null;const et=new rn(0,0,F,k),gt=new rn(0,0,F,k);let It=!1;const Y=new Ah;let ht=!1,zt=!1;this.transmissionResolutionScale=1;const xt=new Se,Xt=new Se,ae=new N,kt=new rn,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function rt(){return I===null?B:1}let L=n;function $t(P,G){return e.getContext(P,G)}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ph}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",bt,!1),L===null){const G="webgl2";if(L=$t(G,P),L===null)throw $t(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let pt,Bt,Mt,Ut,ft,R,T,$,nt,ot,tt,Gt,Ct,Dt,_e,ut,Ft,Jt,qt,Nt,Me,ee,Le,V;function Pt(){pt=new kx(L),pt.init(),ee=new My(L,pt),Bt=new Lx(L,pt,t,ee),Mt=new vy(L,pt),Bt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),Ut=new Vx(L),ft=new oy,R=new yy(L,pt,Mt,ft,Bt,ee,Ut),T=new Ux(_),$=new Ox(_),nt=new Y0(L),Le=new Px(L,nt),ot=new Bx(L,nt,Ut,Le),tt=new Wx(L,ot,nt,Ut),qt=new Gx(L,Bt,R),ut=new Dx(ft),Gt=new ry(_,T,$,pt,Bt,Le,ut),Ct=new Ay(_,ft),Dt=new cy,_e=new py(pt),Jt=new Cx(_,T,$,Mt,tt,f,c),Ft=new _y(_,tt,Bt),V=new Ry(L,Ut,Bt,Mt),Nt=new Ix(L,pt,Ut),Me=new Hx(L,pt,Ut),Ut.programs=Gt.programs,_.capabilities=Bt,_.extensions=pt,_.properties=ft,_.renderLists=Dt,_.shadowMap=Ft,_.state=Mt,_.info=Ut}Pt();const Q=new Ey(_,L);this.xr=Q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const P=pt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=pt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(F,k,!1))},this.getSize=function(P){return P.set(F,k)},this.setSize=function(P,G,q=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,k=G,e.width=Math.floor(P*B),e.height=Math.floor(G*B),q===!0&&(e.style.width=P+"px",e.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(F*B,k*B).floor()},this.setDrawingBufferSize=function(P,G,q){F=P,k=G,B=q,e.width=Math.floor(P*q),e.height=Math.floor(G*q),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(D)},this.getViewport=function(P){return P.copy(et)},this.setViewport=function(P,G,q,j){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,G,q,j),Mt.viewport(D.copy(et).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(gt)},this.setScissor=function(P,G,q,j){P.isVector4?gt.set(P.x,P.y,P.z,P.w):gt.set(P,G,q,j),Mt.scissor(U.copy(gt).multiplyScalar(B).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(P){Mt.setScissorTest(It=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){K=P},this.getClearColor=function(P){return P.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,q=!0){let j=0;if(P){let W=!1;if(I!==null){const _t=I.texture.format;W=_t===Mh||_t===yh||_t===vh}if(W){const _t=I.texture.type,Tt=_t===Qi||_t===Xs||_t===bo||_t===Fr||_t===gh||_t===_h,Ot=Jt.getClearColor(),Ht=Jt.getClearAlpha(),oe=Ot.r,ue=Ot.g,Qt=Ot.b;Tt?(m[0]=oe,m[1]=ue,m[2]=Qt,m[3]=Ht,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=oe,x[1]=ue,x[2]=Qt,x[3]=Ht,L.clearBufferiv(L.COLOR,0,x))}else j|=L.COLOR_BUFFER_BIT}G&&(j|=L.DEPTH_BUFFER_BIT),q&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Jt.dispose(),Dt.dispose(),_e.dispose(),ft.dispose(),T.dispose(),$.dispose(),tt.dispose(),Le.dispose(),V.dispose(),Gt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",si),Q.removeEventListener("sessionend",Hn),Vn.stop()};function at(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const P=Ut.autoReset,G=Ft.enabled,q=Ft.autoUpdate,j=Ft.needsUpdate,W=Ft.type;Pt(),Ut.autoReset=P,Ft.enabled=G,Ft.autoUpdate=q,Ft.needsUpdate=j,Ft.type=W}function bt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ce(P){const G=P.target;G.removeEventListener("dispose",ce),Fe(G)}function Fe(P){mn(P),ft.remove(P)}function mn(P){const G=ft.get(P).programs;G!==void 0&&(G.forEach(function(q){Gt.releaseProgram(q)}),P.isShaderMaterial&&Gt.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,q,j,W,_t){G===null&&(G=yt);const Tt=W.isMesh&&W.matrixWorld.determinant()<0,Ot=cc(P,G,q,j,W);Mt.setMaterial(j,Tt);let Ht=q.index,oe=1;if(j.wireframe===!0){if(Ht=ot.getWireframeAttribute(q),Ht===void 0)return;oe=2}const ue=q.drawRange,Qt=q.attributes.position;let xe=ue.start*oe,Wt=(ue.start+ue.count)*oe;_t!==null&&(xe=Math.max(xe,_t.start*oe),Wt=Math.min(Wt,(_t.start+_t.count)*oe)),Ht!==null?(xe=Math.max(xe,0),Wt=Math.min(Wt,Ht.count)):Qt!=null&&(xe=Math.max(xe,0),Wt=Math.min(Wt,Qt.count));const Ze=Wt-xe;if(Ze<0||Ze===1/0)return;Le.setup(W,j,Ot,q,Ht);let fe,Te=Nt;if(Ht!==null&&(fe=nt.get(Ht),Te=Me,Te.setIndex(fe)),W.isMesh)j.wireframe===!0?(Mt.setLineWidth(j.wireframeLinewidth*rt()),Te.setMode(L.LINES)):Te.setMode(L.TRIANGLES);else if(W.isLine){let jt=j.linewidth;jt===void 0&&(jt=1),Mt.setLineWidth(jt*rt()),W.isLineSegments?Te.setMode(L.LINES):W.isLineLoop?Te.setMode(L.LINE_LOOP):Te.setMode(L.LINE_STRIP)}else W.isPoints?Te.setMode(L.POINTS):W.isSprite&&Te.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))Te.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const jt=W._multiDrawStarts,hn=W._multiDrawCounts,Pe=W._multiDrawCount,jn=Ht?nt.get(Ht).bytesPerElement:1,Oi=ft.get(j).currentProgram.getUniforms();for(let Fn=0;Fn<Pe;Fn++)Oi.setValue(L,"_gl_DrawID",Fn),Te.render(jt[Fn]/jn,hn[Fn])}else if(W.isInstancedMesh)Te.renderInstances(xe,Ze,W.count);else if(q.isInstancedBufferGeometry){const jt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,hn=Math.min(q.instanceCount,jt);Te.renderInstances(xe,Ze,hn)}else Te.render(xe,Ze)};function Ee(P,G,q){P.transparent===!0&&P.side===$e&&P.forceSinglePass===!1?(P.side=Bn,P.needsUpdate=!0,bs(P,G,q),P.side=_s,P.needsUpdate=!0,bs(P,G,q),P.side=$e):bs(P,G,q)}this.compile=function(P,G,q=null){q===null&&(q=P),p=_e.get(q),p.init(G),y.push(p),q.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),P!==q&&P.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const j=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const _t=W.material;if(_t)if(Array.isArray(_t))for(let Tt=0;Tt<_t.length;Tt++){const Ot=_t[Tt];Ee(Ot,q,W),j.add(Ot)}else Ee(_t,q,W),j.add(_t)}),p=y.pop(),j},this.compileAsync=function(P,G,q=null){const j=this.compile(P,G,q);return new Promise(W=>{function _t(){if(j.forEach(function(Tt){ft.get(Tt).currentProgram.isReady()&&j.delete(Tt)}),j.size===0){W(P);return}setTimeout(_t,10)}pt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Oe=null;function gn(P){Oe&&Oe(P)}function si(){Vn.stop()}function Hn(){Vn.start()}const Vn=new Dd;Vn.setAnimationLoop(gn),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(P){Oe=P,Q.setAnimationLoop(P),P===null?Vn.stop():Vn.start()},Q.addEventListener("sessionstart",si),Q.addEventListener("sessionend",Hn),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,G,I),p=_e.get(P,y.length),p.init(G),y.push(p),Xt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Y.setFromProjectionMatrix(Xt),zt=this.localClippingEnabled,ht=ut.init(this.clippingPlanes,zt),g=Dt.get(P,M.length),g.init(),M.push(g),Q.enabled===!0&&Q.isPresenting===!0){const _t=_.xr.getDepthSensingMesh();_t!==null&&Nn(_t,G,-1/0,_.sortObjects)}Nn(P,G,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Z,K),st=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,st&&Jt.addToRenderList(g,P),this.info.render.frame++,ht===!0&&ut.beginShadows();const q=p.state.shadowsArray;Ft.render(q,P,G),ht===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,W=g.transmissive;if(p.setupLights(),G.isArrayCamera){const _t=G.cameras;if(W.length>0)for(let Tt=0,Ot=_t.length;Tt<Ot;Tt++){const Ht=_t[Tt];Yn(j,W,P,Ht)}st&&Jt.render(P);for(let Tt=0,Ot=_t.length;Tt<Ot;Tt++){const Ht=_t[Tt];Js(g,P,Ht,Ht.viewport)}}else W.length>0&&Yn(j,W,P,G),st&&Jt.render(P),Js(g,P,G);I!==null&&A===0&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),P.isScene===!0&&P.onAfterRender(_,P,G),Le.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],ht===!0&&ut.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Nn(P,G,q,j){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Y.intersectsSprite(P)){j&&kt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Xt);const Tt=tt.update(P),Ot=P.material;Ot.visible&&g.push(P,Tt,Ot,q,kt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Y.intersectsObject(P))){const Tt=tt.update(P),Ot=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),kt.copy(P.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),kt.copy(Tt.boundingSphere.center)),kt.applyMatrix4(P.matrixWorld).applyMatrix4(Xt)),Array.isArray(Ot)){const Ht=Tt.groups;for(let oe=0,ue=Ht.length;oe<ue;oe++){const Qt=Ht[oe],xe=Ot[Qt.materialIndex];xe&&xe.visible&&g.push(P,Tt,xe,q,kt.z,Qt)}}else Ot.visible&&g.push(P,Tt,Ot,q,kt.z,null)}}const _t=P.children;for(let Tt=0,Ot=_t.length;Tt<Ot;Tt++)Nn(_t[Tt],G,q,j)}function Js(P,G,q,j){const W=P.opaque,_t=P.transmissive,Tt=P.transparent;p.setupLightsView(q),ht===!0&&ut.setGlobalState(_.clippingPlanes,q),j&&Mt.viewport(D.copy(j)),W.length>0&&pi(W,G,q),_t.length>0&&pi(_t,G,q),Tt.length>0&&pi(Tt,G,q),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Yn(P,G,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new $s(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Uo:Qi,minFilter:Hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));const _t=p.state.transmissionRenderTarget[j.id],Tt=j.viewport||D;_t.setSize(Tt.z*_.transmissionResolutionScale,Tt.w*_.transmissionResolutionScale);const Ot=_.getRenderTarget();_.setRenderTarget(_t),_.getClearColor(H),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),st&&Jt.render(q);const Ht=_.toneMapping;_.toneMapping=ms;const oe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),ht===!0&&ut.setGlobalState(_.clippingPlanes,j),pi(P,q,j),R.updateMultisampleRenderTarget(_t),R.updateRenderTargetMipmap(_t),pt.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Qt=0,xe=G.length;Qt<xe;Qt++){const Wt=G[Qt],Ze=Wt.object,fe=Wt.geometry,Te=Wt.material,jt=Wt.group;if(Te.side===$e&&Ze.layers.test(j.layers)){const hn=Te.side;Te.side=Bn,Te.needsUpdate=!0,zn(Ze,q,j,fe,Te,jt),Te.side=hn,Te.needsUpdate=!0,ue=!0}}ue===!0&&(R.updateMultisampleRenderTarget(_t),R.updateRenderTargetMipmap(_t))}_.setRenderTarget(Ot),_.setClearColor(H,X),oe!==void 0&&(j.viewport=oe),_.toneMapping=Ht}function pi(P,G,q){const j=G.isScene===!0?G.overrideMaterial:null;for(let W=0,_t=P.length;W<_t;W++){const Tt=P[W],Ot=Tt.object,Ht=Tt.geometry,oe=j===null?Tt.material:j,ue=Tt.group;Ot.layers.test(q.layers)&&zn(Ot,G,q,Ht,oe,ue)}}function zn(P,G,q,j,W,_t){P.onBeforeRender(_,G,q,j,W,_t),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(_,G,q,j,P,_t),W.transparent===!0&&W.side===$e&&W.forceSinglePass===!1?(W.side=Bn,W.needsUpdate=!0,_.renderBufferDirect(q,G,j,W,P,_t),W.side=_s,W.needsUpdate=!0,_.renderBufferDirect(q,G,j,W,P,_t),W.side=$e):_.renderBufferDirect(q,G,j,W,P,_t),P.onAfterRender(_,G,q,j,W,_t)}function bs(P,G,q){G.isScene!==!0&&(G=yt);const j=ft.get(P),W=p.state.lights,_t=p.state.shadowsArray,Tt=W.state.version,Ot=Gt.getParameters(P,W.state,_t,G,q),Ht=Gt.getProgramCacheKey(Ot);let oe=j.programs;j.environment=P.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(P.isMeshStandardMaterial?$:T).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,oe===void 0&&(P.addEventListener("dispose",ce),oe=new Map,j.programs=oe);let ue=oe.get(Ht);if(ue!==void 0){if(j.currentProgram===ue&&j.lightsStateVersion===Tt)return ko(P,Ot),ue}else Ot.uniforms=Gt.getUniforms(P),P.onBeforeCompile(Ot,_),ue=Gt.acquireProgram(Ot,Ht),oe.set(Ht,ue),j.uniforms=Ot.uniforms;const Qt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Qt.clippingPlanes=ut.uniform),ko(P,Ot),j.needsLights=ri(P),j.lightsStateVersion=Tt,j.needsLights&&(Qt.ambientLightColor.value=W.state.ambient,Qt.lightProbe.value=W.state.probe,Qt.directionalLights.value=W.state.directional,Qt.directionalLightShadows.value=W.state.directionalShadow,Qt.spotLights.value=W.state.spot,Qt.spotLightShadows.value=W.state.spotShadow,Qt.rectAreaLights.value=W.state.rectArea,Qt.ltc_1.value=W.state.rectAreaLTC1,Qt.ltc_2.value=W.state.rectAreaLTC2,Qt.pointLights.value=W.state.point,Qt.pointLightShadows.value=W.state.pointShadow,Qt.hemisphereLights.value=W.state.hemi,Qt.directionalShadowMap.value=W.state.directionalShadowMap,Qt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Qt.spotShadowMap.value=W.state.spotShadowMap,Qt.spotLightMatrix.value=W.state.spotLightMatrix,Qt.spotLightMap.value=W.state.spotLightMap,Qt.pointShadowMap.value=W.state.pointShadowMap,Qt.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=ue,j.uniformsList=null,ue}function mi(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=za.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function ko(P,G){const q=ft.get(P);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function cc(P,G,q,j,W){G.isScene!==!0&&(G=yt),R.resetTextureUnits();const _t=G.fog,Tt=j.isMeshStandardMaterial?G.environment:null,Ot=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:kr,Ht=(j.isMeshStandardMaterial?$:T).get(j.envMap||Tt),oe=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ue=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Qt=!!q.morphAttributes.position,xe=!!q.morphAttributes.normal,Wt=!!q.morphAttributes.color;let Ze=ms;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ze=_.toneMapping);const fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Te=fe!==void 0?fe.length:0,jt=ft.get(j),hn=p.state.lights;if(ht===!0&&(zt===!0||P!==b)){const Sn=P===b&&j.id===w;ut.setState(j,P,Sn)}let Pe=!1;j.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==hn.state.version||jt.outputColorSpace!==Ot||W.isBatchedMesh&&jt.batching===!1||!W.isBatchedMesh&&jt.batching===!0||W.isBatchedMesh&&jt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&jt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&jt.instancing===!1||!W.isInstancedMesh&&jt.instancing===!0||W.isSkinnedMesh&&jt.skinning===!1||!W.isSkinnedMesh&&jt.skinning===!0||W.isInstancedMesh&&jt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&jt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&jt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&jt.instancingMorph===!1&&W.morphTexture!==null||jt.envMap!==Ht||j.fog===!0&&jt.fog!==_t||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==ut.numPlanes||jt.numIntersection!==ut.numIntersection)||jt.vertexAlphas!==oe||jt.vertexTangents!==ue||jt.morphTargets!==Qt||jt.morphNormals!==xe||jt.morphColors!==Wt||jt.toneMapping!==Ze||jt.morphTargetsCount!==Te)&&(Pe=!0):(Pe=!0,jt.__version=j.version);let jn=jt.currentProgram;Pe===!0&&(jn=bs(j,G,W));let Oi=!1,Fn=!1,ws=!1;const He=jn.getUniforms(),Gn=jt.uniforms;if(Mt.useProgram(jn.program)&&(Oi=!0,Fn=!0,ws=!0),j.id!==w&&(w=j.id,Fn=!0),Oi||b!==P){Mt.buffers.depth.getReversed()?(xt.copy(P.projectionMatrix),Tm(xt),Am(xt),He.setValue(L,"projectionMatrix",xt)):He.setValue(L,"projectionMatrix",P.projectionMatrix),He.setValue(L,"viewMatrix",P.matrixWorldInverse);const bn=He.map.cameraPosition;bn!==void 0&&bn.setValue(L,ae.setFromMatrixPosition(P.matrixWorld)),Bt.logarithmicDepthBuffer&&He.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&He.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,Fn=!0,ws=!0)}if(W.isSkinnedMesh){He.setOptional(L,W,"bindMatrix"),He.setOptional(L,W,"bindMatrixInverse");const Sn=W.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),He.setValue(L,"boneTexture",Sn.boneTexture,R))}W.isBatchedMesh&&(He.setOptional(L,W,"batchingTexture"),He.setValue(L,"batchingTexture",W._matricesTexture,R),He.setOptional(L,W,"batchingIdTexture"),He.setValue(L,"batchingIdTexture",W._indirectTexture,R),He.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&He.setValue(L,"batchingColorTexture",W._colorsTexture,R));const _n=q.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&qt.update(W,q,jn),(Fn||jt.receiveShadow!==W.receiveShadow)&&(jt.receiveShadow=W.receiveShadow,He.setValue(L,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Gn.envMap.value=Ht,Gn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(Gn.envMapIntensity.value=G.environmentIntensity),Fn&&(He.setValue(L,"toneMappingExposure",_.toneMappingExposure),jt.needsLights&&en(Gn,ws),_t&&j.fog===!0&&Ct.refreshFogUniforms(Gn,_t),Ct.refreshMaterialUniforms(Gn,j,B,k,p.state.transmissionRenderTarget[P.id]),za.upload(L,mi(jt),Gn,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(za.upload(L,mi(jt),Gn,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&He.setValue(L,"center",W.center),He.setValue(L,"modelViewMatrix",W.modelViewMatrix),He.setValue(L,"normalMatrix",W.normalMatrix),He.setValue(L,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Sn=j.uniformsGroups;for(let bn=0,Cn=Sn.length;bn<Cn;bn++){const bi=Sn[bn];V.update(bi,jn),V.bind(bi,jn)}}return jn}function en(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function ri(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(P,G,q){ft.get(P.texture).__webglTexture=G,ft.get(P.depthTexture).__webglTexture=q;const j=ft.get(P);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=q===void 0,j.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,G){const q=ft.get(P);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};const Bo=L.createFramebuffer();this.setRenderTarget=function(P,G=0,q=0){I=P,v=G,A=q;let j=!0,W=null,_t=!1,Tt=!1;if(P){const Ht=ft.get(P);if(Ht.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(Ht.__webglFramebuffer===void 0)R.setupRenderTarget(P);else if(Ht.__hasExternalTextures)R.rebindTextures(P,ft.get(P.texture).__webglTexture,ft.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Qt=P.depthTexture;if(Ht.__boundDepthTexture!==Qt){if(Qt!==null&&ft.has(Qt)&&(P.width!==Qt.image.width||P.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(P)}}const oe=P.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Tt=!0);const ue=ft.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ue[G])?W=ue[G][q]:W=ue[G],_t=!0):P.samples>0&&R.useMultisampledRTT(P)===!1?W=ft.get(P).__webglMultisampledFramebuffer:Array.isArray(ue)?W=ue[q]:W=ue,D.copy(P.viewport),U.copy(P.scissor),z=P.scissorTest}else D.copy(et).multiplyScalar(B).floor(),U.copy(gt).multiplyScalar(B).floor(),z=It;if(q!==0&&(W=Bo),Mt.bindFramebuffer(L.FRAMEBUFFER,W)&&j&&Mt.drawBuffers(P,W),Mt.viewport(D),Mt.scissor(U),Mt.setScissorTest(z),_t){const Ht=ft.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ht.__webglTexture,q)}else if(Tt){const Ht=ft.get(P.texture),oe=G;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.__webglTexture,q,oe)}else if(P!==null&&q!==0){const Ht=ft.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ht.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(P,G,q,j,W,_t,Tt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ot=Ot[Tt]),Ot){Mt.bindFramebuffer(L.FRAMEBUFFER,Ot);try{const Ht=P.texture,oe=Ht.format,ue=Ht.type;if(!Bt.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-j&&q>=0&&q<=P.height-W&&L.readPixels(G,q,j,W,ee.convert(oe),ee.convert(ue),_t)}finally{const Ht=I!==null?ft.get(I).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(P,G,q,j,W,_t,Tt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ot=Ot[Tt]),Ot){const Ht=P.texture,oe=Ht.format,ue=Ht.type;if(!Bt.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=P.width-j&&q>=0&&q<=P.height-W){Mt.bindFramebuffer(L.FRAMEBUFFER,Ot);const Qt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Qt),L.bufferData(L.PIXEL_PACK_BUFFER,_t.byteLength,L.STREAM_READ),L.readPixels(G,q,j,W,ee.convert(oe),ee.convert(ue),0);const xe=I!==null?ft.get(I).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,xe);const Wt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Em(L,Wt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Qt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_t),L.deleteBuffer(Qt),L.deleteSync(Wt),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,G=null,q=0){P.isTexture!==!0&&(Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,P=arguments[1]);const j=Math.pow(2,-q),W=Math.floor(P.image.width*j),_t=Math.floor(P.image.height*j),Tt=G!==null?G.x:0,Ot=G!==null?G.y:0;R.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Tt,Ot,W,_t),Mt.unbindTexture()};const Ne=L.createFramebuffer(),qr=L.createFramebuffer();this.copyTextureToTexture=function(P,G,q=null,j=null,W=0,_t=null){P.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1],G=arguments[2],_t=arguments[3]||0,q=null),_t===null&&(W!==0?(Us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=W,W=0):_t=0);let Tt,Ot,Ht,oe,ue,Qt,xe,Wt,Ze;const fe=P.isCompressedTexture?P.mipmaps[_t]:P.image;if(q!==null)Tt=q.max.x-q.min.x,Ot=q.max.y-q.min.y,Ht=q.isBox3?q.max.z-q.min.z:1,oe=q.min.x,ue=q.min.y,Qt=q.isBox3?q.min.z:0;else{const _n=Math.pow(2,-W);Tt=Math.floor(fe.width*_n),Ot=Math.floor(fe.height*_n),P.isDataArrayTexture?Ht=fe.depth:P.isData3DTexture?Ht=Math.floor(fe.depth*_n):Ht=1,oe=0,ue=0,Qt=0}j!==null?(xe=j.x,Wt=j.y,Ze=j.z):(xe=0,Wt=0,Ze=0);const Te=ee.convert(G.format),jt=ee.convert(G.type);let hn;G.isData3DTexture?(R.setTexture3D(G,0),hn=L.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),hn=L.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),hn=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);const Pe=L.getParameter(L.UNPACK_ROW_LENGTH),jn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Oi=L.getParameter(L.UNPACK_SKIP_PIXELS),Fn=L.getParameter(L.UNPACK_SKIP_ROWS),ws=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,fe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,oe),L.pixelStorei(L.UNPACK_SKIP_ROWS,ue),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qt);const He=P.isDataArrayTexture||P.isData3DTexture,Gn=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const _n=ft.get(P),Sn=ft.get(G),bn=ft.get(_n.__renderTarget),Cn=ft.get(Sn.__renderTarget);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,bn.__webglFramebuffer),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let bi=0;bi<Ht;bi++)He&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ft.get(P).__webglTexture,W,Qt+bi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ft.get(G).__webglTexture,_t,Ze+bi)),L.blitFramebuffer(oe,ue,Tt,Ot,xe,Wt,Tt,Ot,L.DEPTH_BUFFER_BIT,L.NEAREST);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||ft.has(P)){const _n=ft.get(P),Sn=ft.get(G);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,Ne),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,qr);for(let bn=0;bn<Ht;bn++)He?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_n.__webglTexture,W,Qt+bn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_n.__webglTexture,W),Gn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Sn.__webglTexture,_t,Ze+bn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Sn.__webglTexture,_t),W!==0?L.blitFramebuffer(oe,ue,Tt,Ot,xe,Wt,Tt,Ot,L.COLOR_BUFFER_BIT,L.NEAREST):Gn?L.copyTexSubImage3D(hn,_t,xe,Wt,Ze+bn,oe,ue,Tt,Ot):L.copyTexSubImage2D(hn,_t,xe,Wt,oe,ue,Tt,Ot);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Gn?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(hn,_t,xe,Wt,Ze,Tt,Ot,Ht,Te,jt,fe.data):G.isCompressedArrayTexture?L.compressedTexSubImage3D(hn,_t,xe,Wt,Ze,Tt,Ot,Ht,Te,fe.data):L.texSubImage3D(hn,_t,xe,Wt,Ze,Tt,Ot,Ht,Te,jt,fe):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_t,xe,Wt,Tt,Ot,Te,jt,fe.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_t,xe,Wt,fe.width,fe.height,Te,fe.data):L.texSubImage2D(L.TEXTURE_2D,_t,xe,Wt,Tt,Ot,Te,jt,fe);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,jn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Oi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Fn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ws),_t===0&&G.generateMipmaps&&L.generateMipmap(hn),Mt.unbindTexture()},this.copyTextureToTexture3D=function(P,G,q=null,j=null,W=0){return P.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,j=arguments[1]||null,P=arguments[2],G=arguments[3],W=arguments[4]||0),Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,G,q,j,W)},this.initRenderTarget=function(P){ft.get(P).__webglFramebuffer===void 0&&R.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?R.setTextureCube(P,0):P.isData3DTexture?R.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?R.setTexture2DArray(P,0):R.setTexture2D(P,0),Mt.unbindTexture()},this.resetState=function(){v=0,A=0,I=null,Mt.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}}const Ao=[125.6,36.2],Je=1200,vi=600,Ln=3,fi=Je*Ln,th="샘플시",Od=["가람구","나래구","다온구","라온구","마루구","바름구","새솔구","아라구","자람구"],go=8,Au=2019,Py=2025,kd=110574,Bd=111320*Math.cos(Ao[1]*Math.PI/180);function an(i,t){return[Number((Ao[0]+i/Bd).toFixed(7)),Number((Ao[1]+t/kd).toFixed(7))]}function Hd(i,t){return[(i-Ao[0])*Bd,(t-Ao[1])*kd]}function sc(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function oo(i,t,e,n){return[[an(i,t),an(e,t),an(e,n),an(i,n),an(i,t)]]}function Ea(i){return Od[i]}function Iy(i,t){return`${Od[i].slice(0,2)}${t+1}동`}const Ru=400,Ly=760;function Dy(i,t){const[e,n]=Hd(i,t),s=[{e:3e3,n:3e3,h:140,r:380},{e:2650,n:2700,h:85,r:260}];let r=6+.0022*(e+n);for(const c of s){const l=(e-c.e)**2+(n-c.n)**2;r+=c.h*Math.exp(-l/(2*c.r*c.r))}const o=Math.max(0,-e,e-fi,-n,n-fi),a=o>=Ru?0:.5+.5*Math.cos(Math.PI*o/Ru);return Math.max(0,r*a)}const Cu=["주거","주거","주거","상업","업무","공공"];function Uy(i=20261218){const t=sc(i),e=[],n=[],s=[],r=[],o=[];for(let g=0;g<Ln;g++)for(let p=0;p<Ln;p++){const M=g*Ln+p,y=p*Je,_=g*Je;e.push({type:"Feature",id:`GU-${M+1}`,geometry:{type:"Polygon",coordinates:oo(y,_,y+Je,_+Je)},properties:{kind:"gu",name:Ea(M),city:th,areaKm2:(Je/1e3)**2}});const E=an(y+Je/2,_+Je/2);o.push({name:`${Ea(M)} 중심`,kind:"행정구역",lon:E[0],lat:E[1]});for(let v=0;v<2;v++)for(let A=0;A<2;A++){const I=v*2+A,w=y+A*vi,b=_+v*vi,D=Iy(M,I);n.push({type:"Feature",id:`DONG-${M+1}-${I+1}`,geometry:{type:"Polygon",coordinates:oo(w,b,w+vi,b+vi)},properties:{kind:"dong",name:D,gu:Ea(M),city:th}});const U=an(w+vi/2,b+vi/2);if(o.push({name:D,kind:"행정구역",lon:U[0],lat:U[1]}),M!==go)for(let z=0;z<5;z++)for(let H=0;H<5;H++){if(t()<.42)continue;const X=104,F=w+40+H*X,k=b+40+z*X,B=22+t()*52,Z=18+t()*48,K=Cu[Math.floor(t()*Cu.length)],et=K==="업무"?8+Math.floor(t()*22):K==="상업"?3+Math.floor(t()*10):2+Math.floor(t()*18),gt=t()<.72?1985+Math.floor(t()*34):Au+Math.floor(t()*(Py-Au+1)),It=String(r.length+1).padStart(4,"0");r.push({type:"Feature",id:`BLD-${It}`,geometry:{type:"Polygon",coordinates:oo(F,k,F+B,k+Z)},properties:{kind:"building",name:`샘플 건물 ${It}`,use:K,floors:et,heightM:Number((et*3.3).toFixed(1)),builtYear:gt,gu:Ea(M),dong:D}})}}}const a=go%Ln*Je,c=Math.floor(go/Ln)*Je;s.push({type:"Feature",id:"PARK-1",geometry:{type:"Polygon",coordinates:oo(a+30,c+30,a+Je-30,c+Je-30)},properties:{kind:"park",name:"샘플산 근린공원",areaM2:(Je-60)**2}});for(const[g,p,M]of[[2,1500,300],[3,300,1500]])s.push({type:"Feature",id:`PARK-${g}`,geometry:{type:"Polygon",coordinates:oo(p,M,p+160,M+120)},properties:{kind:"park",name:`샘플 소공원 ${g-1}`,areaM2:19200}});const l=an(3e3,3e3);o.push({name:"샘플산 정상",kind:"지형",lon:l[0],lat:l[1]});const h=[],u=[];for(let g=0;g<=Ln*2;g++){const p=g*vi,M=g%2===0,y=M?h:u,_=E=>({kind:"road",name:`${M?"샘플대로":"샘플로"} ${E}${g+1}`,roadClass:M?"대로":"중로",widthM:M?30:15});y.push({type:"Feature",id:`ROAD-EW-${g+1}`,geometry:{type:"LineString",coordinates:[an(0,p),an(fi,p)]},properties:_("동서")}),y.push({type:"Feature",id:`ROAD-NS-${g+1}`,geometry:{type:"LineString",coordinates:[an(p,0),an(p,fi)]},properties:_("남북")})}const d=[],f=[],m=[];for(let g=0;g<=Ln*2;g++)for(let p=0;p<=Ln*2;p++){if(t()<.45)continue;const M=String(d.length+1).padStart(3,"0");d.push({type:"Feature",id:`CCTV-${M}`,geometry:{type:"Point",coordinates:an(g*vi+8,p*vi+8)},properties:{kind:"cctv",name:`샘플 CCTV ${M}`,purpose:t()<.5?"방범":"교통",installedYear:2012+Math.floor(t()*13)}})}for(let g=0;g<70;g++){const p=t()<.5,M=Math.floor(t()*(Ln*2+1))*vi,y=30+t()*(fi-60),_=String(g+1).padStart(3,"0");f.push({type:"Feature",id:`HYD-${_}`,geometry:{type:"Point",coordinates:p?an(M+12,y):an(y,M+12)},properties:{kind:"hydrant",name:`샘플 소화전 ${_}`,type:t()<.7?"지상식":"지하식"}})}for(let g=0;g<=Ln;g++)for(let p=300;p<fi;p+=600){const M=g*Je;for(const[y,_,E]of[[M+18,p,"남북"],[p,M+18,"동서"]]){const v=String(m.length+1).padStart(3,"0");m.push({type:"Feature",id:`BUS-${v}`,geometry:{type:"Point",coordinates:an(y,_)},properties:{kind:"busStop",name:`샘플 정류장 ${v}`,road:`샘플대로 ${E}${g*2+1}`}}),m.length%6===1&&o.push({name:`샘플 정류장 ${v}`,kind:"정류장",lon:an(y,_)[0],lat:an(y,_)[1]})}}const x=g=>({type:"FeatureCollection",features:g});return{gu:x(e),dong:x(n),roadMajor:x(h),roadMinor:x(u),building:x(r),cctv:x(d),hydrant:x(f),busStop:x(m),park:x(s),land:x([Ny()]),places:o}}function Fo(i){return(fi/2+Ly)/(Math.abs(Math.cos(i))**6+Math.abs(Math.sin(i))**6)**.16666666666666666+90*Math.sin(3*i+1)+60*Math.sin(7*i+2)+30*Math.sin(13*i)}function Ny(){const i=fi/2,t=[],e=144;for(let n=0;n<e;n++){const s=n/e*Math.PI*2,r=Fo(s);t.push(an(i+r*Math.cos(s),i+r*Math.sin(s)))}return t.push(t[0]),{type:"Feature",id:"LAND-1",geometry:{type:"Polygon",coordinates:[t]},properties:{kind:"land",name:`${th} 본섬`}}}an(fi/2,fi/2);const Wn=6,Ro=fi/2,Pu=4,Be=-.35;function rc(i,t){return[(i-Ro)/Wn,-(t-Ro)/Wn]}function Vd(i,t){return[i*Wn+Ro,-t*Wn+Ro]}function zy(i,t){const e=Math.atan2(-t,i);return Fo(e)/Wn}function Vr(i,t){return zy(i,t)-Math.hypot(i,t)}function Gd(i,t){const e=Math.min(1,Math.max(0,t/14)),n=.25+e*.35,s=Math.max(i,n)*e+(1-e)*n;return t>=0?s:Math.max(-4,Be-.1+t*.35)}function Uh(i,t){const[e,n]=Vd(i,t),[s,r]=an(e,n);return Gd(Dy(s,r)/Wn,Vr(i,t))}const Dn={x:0,z:668};function Nh(i){return 152+16*Math.sin(3*i+1.1)+9*Math.sin(5*i+.4)}function ts(i,t){const e=i-Dn.x,n=t-Dn.z;return Nh(Math.atan2(-n,e))-Math.hypot(e,n)}const cn={x:30,z:770,h:13,r:38},Ue={x:-60,z:665,rx:17,rz:12};function oc(i,t){return(1-Math.hypot((i-Ue.x)/Ue.rx,(t-Ue.z)/Ue.rz))*Math.min(Ue.rx,Ue.rz)}function Co(i,t){const e=(i-cn.x)**2+(t-cn.z)**2,n=1+cn.h*Math.exp(-e/(2*cn.r*cn.r)),s=oc(i,t),r=s>-1?Math.min(1,(s+1)/3)*.9:0;return Gd(n,ts(i,t))-r}const Zt={x:0,z0:398,z1:532,half:6.5};function zh(i,t){return t<Zt.z0||t>Zt.z1?-1/0:Zt.half-Math.abs(i-Zt.x)}const Iu=Uh(Zt.x,Zt.z0),Fy=Co(Zt.x,Zt.z1);function ho(i){const t=Math.min(1,Math.max(0,(i-Zt.z0)/(Zt.z1-Zt.z0)));return Iu+(Fy-Iu)*t+2.4*Math.sin(Math.PI*t)}const An={x:72,z0:404,z1:570,half:4.5};let Wd=!1;function Jc(i){Wd=i}function Fh(i,t){return!Wd||t<An.z0||t>An.z1?-1/0:An.half-Math.abs(i-An.x)}const Xd=Be+.3,us={water:{name:"물 위",x:-206,z:668,hx:42,hz:26,y:Be+.05,spawn:[-171,668]},ship:{name:"배 위",x:230,z:668,hx:8.5,hz:4.6,y:Be+2,spawn:[226,668]},belly:{name:"물고기 뱃속",x:420,z:668,hx:21,hz:7.5,y:Be+.6,spawn:[404,668]}};let vs=null;function Oy(i){vs=i}function Qc(){return vs}function Oh(i,t){if(!vs)return-1/0;const e=us[vs];return Math.min(e.hx-Math.abs(i-e.x),e.hz-Math.abs(t-e.z))}function $d(i,t){return Math.max(Vr(i,t),ts(i,t),zh(i,t),Fh(i,t),Oh(i,t))}function te(i,t){if(zh(i,t)>-1.5)return ho(t);const e=ts(i,t)>Vr(i,t)?Co(i,t):Uh(i,t);return Fh(i,t)>-1.5?Math.max(e,Xd):vs&&Oh(i,t)>0?us[vs].y:e}function tl(i,t){if(zh(i,t)>0)return"돌다리";if(Fh(i,t)>0&&Vr(i,t)<=0&&ts(i,t)<=0)return"바닷길";if(ts(i,t)>0)return"한옥 마을";if(vs&&Oh(i,t)>0)return us[vs].name;if(Vr(i,t)<=0)return"바다";if(Math.abs(i)<100&&Math.abs(t)<100)return"프로젝트 캠퍼스";const e=rc(3e3,3e3);return Math.hypot(i-e[0],t-e[1])<85?"전망 언덕":Math.abs(i)<300&&Math.abs(t)<300?"샘플시 도심":"바닷가"}const el="https://duduri97.github.io/",br=rc(3e3,3e3),Ce=[{key:"twin",no:1,emoji:"🏙️",name:"3D 디지털 트윈",place:"관제센터",line:"설비 1만 대와 땅속 관로를 2D 지도와 3D로 함께 봐요.",stat:"설비 10,000대 · Draw Call 1회",href:`${el}realtime-3d-twin/?from=world#preset=subsurface`,repo:"realtime-3d-twin",x:-52,z:-50,hx:11,hz:8,door:[-52,-36]},{key:"qa",no:2,emoji:"✅",name:"공간데이터 QA",place:"검수소",line:"꼬인 도형을 찾아 고치고, 검사를 통과한 버전만 배포해요.",stat:"면적 왜곡 +59.1% 보정",href:`${el}spatial-data-qa/?from=world`,repo:"spatial-data-qa",x:52,z:-50,hx:9,hz:7,door:[52,-37]},{key:"api",no:3,emoji:"⚡",name:"공간 OpenAPI",place:"타일 공장",line:"지도 타일과 공간분석을 API로 내주는 게이트웨이예요.",stat:"벡터 타일 11,182 TPS",href:"https://github.com/duduri97/spatial-openapi-sdk",repo:"spatial-openapi-sdk",x:-52,z:52,hx:10,hz:8,door:[-52,38]},{key:"sql",no:4,emoji:"🐘",name:"SQL 튜닝 실험실",place:"도서관",line:"느린 조회를 실행계획으로 찾아 인덱스로 줄여요.",stat:"읽은 버퍼 281 → 23",href:"https://github.com/duduri97/sql-tuning-lab",repo:"sql-tuning-lab",x:52,z:52,hx:10,hz:7,door:[52,39]},{key:"map",no:5,emoji:"🗺️",name:"2D·3D 지도 뷰어",place:"언덕 위 전망대",line:"이 섬을 2D 지도와 3D 지형으로 오가며 봐요. 같은 섬이에요!",stat:"2D ↔ 3D 전환 · 위치 그대로",href:`${el}spatial-map-viewer/?from=world`,repo:"spatial-map-viewer",x:br[0],z:br[1],hx:3.2,hz:3.2,door:[br[0]-7,br[1]+7]}],ky=[0,26],Li=16,By=4.5;function eh(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return Math.hypot(i-(e[0]+o*s),t-(e[1]+o*r))}function Hy(i,t){return Math.min(...Ce.map(e=>eh(i,t,[0,0],e.door)))}function Lu(i,t,e){const n=Ce.find(o=>o.key===e);if(!n)return[];if(eh(i,t,[0,0],n.door)<3||Math.hypot(i-n.door[0],t-n.door[1])<12)return[n.door];const s=Ce.find(o=>eh(i,t,[0,0],o.door)<3),r=[];return!s&&Math.hypot(i,t)>Li&&r.push(Vy(i,t)),r.push([0,0],n.door),r}function Vy(i,t){let e=[0,0],n=1/0;for(const s of Ce){const[r,o]=s.door,a=Math.max(0,Math.min(1,(i*r+t*o)/(r*r+o*o))),c=[a*r,a*o],l=Math.hypot(i-c[0],t-c[1]);l<n&&(n=l,e=c)}return e}function Gy(i,t,e=0){const[n,s]=Vd(i,t),r=Pu%Ln,o=Math.floor(Pu/Ln);return n>r*Je-e&&n<(r+1)*Je+e&&s>o*Je-e&&s<(o+1)*Je+e}function Du(i){const t=i.map(([c,l])=>rc(...Hd(c,l))),e=t.map(c=>c[0]),n=t.map(c=>c[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n);return{x:(s+r)/2,z:(o+a)/2,hx:(r-s)/2,hz:(a-o)/2}}function Uu(i,t,e,n=0){return e.some(s=>{const r=s.horizontal?t:i,o=s.horizontal?i:t;return Math.abs(r-s.at)<s.width/2+n&&o>s.from-n&&o<s.to+n})}function Wy(i=20261218){const t=Uy(i),e=[];for(const f of t.building.features){if(f.geometry.type!=="Polygon")continue;const m=Du(f.geometry.coordinates[0]);if(Gy(m.x,m.z,0))continue;const x=Math.max(1.2,f.properties.heightM/Wn);e.push({...m,height:x,base:te(m.x,m.z)-.2,use:f.properties.use})}const n=[],s=fi/Wn/2;for(let f=0;f<=Ln*2;f++){const m=(f*vi-Ro)/Wn,x=f%2===0,g=(x?30:15)/Wn,p=Je/2/Wn,M=Math.abs(m)<1?[[-s,-p],[p,s]]:[[-s,s]];for(const[y,_]of M)n.push({horizontal:!0,at:-m,from:y,to:_,width:g,major:x}),n.push({horizontal:!1,at:m,from:y,to:_,width:g,major:x})}const r=t.park.features.filter(f=>f.geometry.type==="Polygon").map(f=>Du(f.geometry.coordinates[0])),o=[],a=sc(i+7),c=(f,m)=>Uu(f,m,n,1.2)||Math.hypot(f,m)<Li+3||Math.abs(f)<7&&m>0&&m<48||Hy(f,m)<By||Ce.some(x=>Math.abs(f-x.x)<x.hx+4&&Math.abs(m-x.z)<x.hz+4)||e.some(x=>Math.abs(f-x.x)<x.hx+1.2&&Math.abs(m-x.z)<x.hz+1.2),l=(f,m,x)=>{Vr(f,m)<3||c(f,m)||o.push({x:f,z:m,y:te(f,m),scale:x,kind:a()<.6?0:1})},h=go%Ln*Je,u=Math.floor(go/Ln)*Je;for(let f=0;f<900;f++){const[m,x]=rc(h+40+a()*(Je-80),u+40+a()*(Je-80));Math.hypot(m-br[0],x-br[1])<12||l(m,x,.8+a()*.9)}for(let f=0;f<260;f++){const m=(a()-.5)*190,x=(a()-.5)*190;l(m,x,.7+a()*.6)}for(let f=0;f<900;f++){const m=a()*Math.PI*2,x=Fo(m)/Wn*(.62+a()*.33),g=x*Math.cos(m),p=-x*Math.sin(m);Math.abs(g)<s+4&&Math.abs(p)<s+4||l(g,p,.8+a()*.8)}for(const f of n.filter(m=>m.major))for(let m=f.from+6;m<f.to-6;m+=9){const x=f.width/2+1.6;for(const g of[-1,1]){const p=f.horizontal?m:f.at+g*x,M=f.horizontal?f.at+g*x:m;Uu(p,M,n,.4)||l(p,M,.55+a()*.25)}}const d=(f,m,x)=>Math.abs(f-Zt.x)<7+x&&m>40&&m<Zt.z0+6;return{buildings:e.filter(f=>!d(f.x,f.z,f.hx+1)),trees:o.filter(f=>!d(f.x,f.z,1)),roads:n,parks:r}}function Xy(i,t,e=9){let n=null,s=1/0;for(const r of Ce){const o=Math.max(0,Math.abs(i-r.x)-r.hx),a=Math.max(0,Math.abs(t-r.z)-r.hz),c=Math.hypot(o,a);c<e&&c<s&&(n=r,s=c)}return n}const qd=9,Yd=19,$y=9.5,qy=26,Yy=.65,jy=2.5,Zy=1.6;class Ky{constructor(t,e=20){df(this,"cells",new Map);this.boxes=t,this.cell=e;for(const n of t)for(const s of this.keysFor(n.x-n.hx,n.z-n.hz,n.x+n.hx,n.z+n.hz)){const r=this.cells.get(s);r?r.push(n):this.cells.set(s,[n])}}keysFor(t,e,n,s){const r=[];for(let o=Math.floor(t/this.cell);o<=Math.floor(n/this.cell);o++)for(let a=Math.floor(e/this.cell);a<=Math.floor(s/this.cell);a++)r.push(`${o},${a}`);return r}near(t,e,n){const s=new Set;for(const r of this.keysFor(t-n,e-n,t+n,e+n))for(const o of this.cells.get(r)??[])s.add(o);return[...s]}get size(){return this.boxes.length}}function Jy(i,t,e,n){const s=Math.max(0,Math.abs(i-n.x)-n.hx),r=Math.max(0,Math.abs(t-n.z)-n.hz);return s*s+r*r<e*e}function Qy(i,t){return $d(i,t)<jy||oc(i,t)>-.8}function Po(i,t,e,n=Yy){return Qy(i,t)?!0:e.near(i,t,n+1).some(s=>Jy(i,t,n,s))}function ao(i,t){return{x:i,z:t,y:te(i,t),vy:0,heading:Math.PI,grounded:!0,moving:!1,running:!1}}function tM(i){let t=i.forward,e=i.right;const n=Math.hypot(t,e);if(n<.05)return[0,0];n>1&&(t/=n,e/=n);const s=i.run?Yd:qd,r=-Math.sin(i.yaw),o=-Math.cos(i.yaw),a=Math.cos(i.yaw),c=-Math.sin(i.yaw);return[(r*t+a*e)*s,(o*t+c*e)*s]}function eM(i,t,e,n,s,r){const o={...i},a=(u,d)=>{if(Po(u,d,r))return!1;const f=Math.hypot(u-o.x,d-o.z),m=te(u,d)-te(o.x,o.z);return o.grounded&&f>0&&m/f>Zy?!1:(o.x=u,o.z=d,!0)},c=t!==0&&a(o.x+t*s,o.z),l=e!==0&&a(o.x,o.z+e*s);o.moving=c||l,Math.hypot(t,e)>.1&&(o.heading=Math.atan2(t,e));const h=te(o.x,o.z);return n&&o.grounded&&(o.vy=$y,o.grounded=!1),o.grounded?o.y-h>.6?o.grounded=!1:o.y=h:(o.vy-=qy*s,o.y+=o.vy*s,o.y<=h&&(o.y=h,o.vy=0,o.grounded=!0)),o}function nM(i,t,e){const n=t[0]-i.x,s=t[1]-i.z,r=Math.hypot(n,s);if(r<.8)return null;const o=Math.min(e?Yd:qd,r*4);return[n/r*o,s/r*o]}const nh=new Map;function iM(i){const t=String(i);let e=nh.get(t);return e||nh.set(t,e=new qe({vertexColors:!0,side:i})),e}const jd=i=>nh.get(String(i.side))===i;function ih(i){return jd(i)?!0:i.type==="MeshLambertMaterial"&&!i.name&&!i.map&&!i.transparent&&!i.flatShading&&!i.vertexColors&&i.alphaTest===0&&!i.emissiveMap&&(i.emissive.getHex()===0||i.emissiveIntensity===0)}function sM(i){return ih(i)?`plain|${i.side}`:i.type!=="MeshLambertMaterial"||i.name||i.map||i.emissiveMap||i.vertexColors?i.uuid:[i.color.getHex(),i.emissive.getHex(),i.emissiveIntensity,i.side,i.transparent,i.opacity,i.depthWrite,i.flatShading].join("|")}function rM(i){var m,x;let t=0,e=0;for(const{mesh:g}of i.parts){const{position:p}=g.geometry.attributes;t+=p.count,e+=((m=g.geometry.index)==null?void 0:m.count)??p.count}const n=!i.plain&&!!i.material.map,s=new Float32Array(t*3),r=new Float32Array(t*3),o=i.plain?new Float32Array(t*3):null,a=n?new Float32Array(t*2):null,c=t>65535?new Uint32Array(e):new Uint16Array(e),l=new N,h=new me;let u=0,d=0;for(const{mesh:g,matrix:p}of i.parts){const M=g.geometry,y=M.attributes.position,_=M.attributes.normal;h.getNormalMatrix(p);const E=g.material.color,v=jd(g.material)?M.attributes.color:null;for(let w=0;w<y.count;w++)l.fromBufferAttribute(y,w).applyMatrix4(p).toArray(s,(u+w)*3),l.fromBufferAttribute(_,w).applyMatrix3(h).normalize().toArray(r,(u+w)*3),o&&v?o.set([v.getX(w),v.getY(w),v.getZ(w)],(u+w)*3):o&&E.toArray(o,(u+w)*3),a&&a.set([M.attributes.uv.getX(w),M.attributes.uv.getY(w)],(u+w)*2);const A=p.determinant()<0,I=((x=M.index)==null?void 0:x.count)??y.count;for(let w=0;w<I;w++){const b=A?w-w%3+(2-w%3):w;c[d+w]=u+(M.index?M.index.getX(b):b)}u+=y.count,d+=I}const f=new on;return f.setAttribute("position",new En(s,3)),f.setAttribute("normal",new En(r,3)),o&&f.setAttribute("color",new En(o,3)),a&&f.setAttribute("uv",new En(a,2)),f.setIndex(new En(c,1)),f}const Nu=new Map;function Kt(i,{keep:t=[],key:e}={}){const n=new Set(t),s=new Map,r=[],o=(c,l)=>{for(const h of c.children){if(n.has(h))continue;if(!h.visible)throw new Error("bake: a hidden part would be shown for good, keep it instead");h.updateMatrix();const u=l.clone().multiply(h.matrix);o(h,u);const d=h;if(!d.isMesh||h.isInstancedMesh)continue;const f=d.material,m=`${sM(f)}|${d.castShadow}|${d.receiveShadow}|${d.renderOrder}`;let x=s.get(m);x||s.set(m,x={plain:ih(f),material:ih(f)?iM(f.side):f,parts:[]}),x.parts.push({mesh:d,matrix:u}),r.push(h)}};o(i,new Se);let a=e?Nu.get(e):void 0;a||(a=[...s.values()].map(rM),e&&Nu.set(e,a));for(const c of r){if(oM(c,n))throw new Error("bake: a kept part hangs below a merged one");c.removeFromParent()}return[...s.values()].forEach((c,l)=>{const h=c.parts[0].mesh,u=new he(a[l],c.material);u.castShadow=h.castShadow,u.receiveShadow=h.receiveShadow,u.renderOrder=h.renderOrder,i.add(u)}),Zd(i,n),i}function oM(i,t){let e=!1;return i.traverse(n=>e||(e=t.has(n))),e}function Zd(i,t){for(const e of[...i.children])t.has(e)||(Zd(e,t),e.type==="Group"&&!e.children.length&&e.removeFromParent())}const sh=540,rh="#4f46e5",aM={주거:"#f6efe4",상업:"#fde3cc",업무:"#dfe5ff",공공:"#d6f3e4"};function we(i,t={}){return new qe({color:i,flatShading:!0,...t})}function be(i,t,e=!0){const n=new he(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function ii(i,t,e,n){return i.position.set(t,e,n),i}function Kd(i,t,e=0,n=0,s=sh){const r=document.createElement("canvas");r.width=r.height=t;const o=r.getContext("2d"),a=t/(s*2),c=m=>(m-e+s)*a,l=m=>(m-n+s)*a,h=m=>{o.beginPath();for(let x=0;x<=180;x++){const g=x/180*Math.PI*2,p=Fo(g)/Wn-m,M=p*Math.cos(g),y=-p*Math.sin(g);x===0?o.moveTo(c(M),l(y)):o.lineTo(c(M),l(y))}o.closePath()};o.fillStyle="#9ed8e6",o.fillRect(0,0,t,t),h(-10),o.fillStyle="#bfe6e6",o.fill(),h(0),o.fillStyle="#f1e3c2",o.fill(),h(9),o.fillStyle="#bfe0a2",o.fill();const u=Ce.find(m=>m.key==="map"),d=o.createRadialGradient(c(u.x),l(u.z),0,c(u.x),l(u.z),110*a);d.addColorStop(0,"#9cc98a"),d.addColorStop(1,"rgba(156, 201, 138, 0)"),o.fillStyle=d,o.fillRect(0,0,t,t),o.fillStyle="#cdeab0";for(const m of i.parks)o.fillRect(c(m.x-m.hx),l(m.z-m.hz),m.hx*2*a,m.hz*2*a);for(const m of i.roads){const x=m.width*a,g=(m.to-m.from)*a,p=m.horizontal?c(m.from):c(m.at)-x/2,M=m.horizontal?l(m.at)-x/2:l(m.from);o.fillStyle="#e7e2d8",m.horizontal?o.fillRect(p,M-2,g,x+4):o.fillRect(p-2,M,x+4,g),o.fillStyle=m.major?"#8d8f99":"#a3a5ad",m.horizontal?o.fillRect(p,M,g,x):o.fillRect(p,M,x,g),m.major&&(o.strokeStyle="#f5f5f4",o.lineWidth=Math.max(1,a*.25),o.setLineDash([a*3,a*3]),o.beginPath(),m.horizontal?(o.moveTo(c(m.from),l(m.at)),o.lineTo(c(m.to),l(m.at))):(o.moveTo(c(m.at),l(m.from)),o.lineTo(c(m.at),l(m.to))),o.stroke(),o.setLineDash([]))}const f="#f1eee8";o.lineCap="round";for(const[m,x]of[[5.2,"#ddd7cc"],[4,f]]){o.strokeStyle=x,o.lineWidth=a*m;for(const g of[...Ce.map(p=>p.door),[Zt.x,Zt.z0+2]])o.beginPath(),o.moveTo(c(0),l(0)),o.lineTo(c(g[0]),l(g[1])),o.stroke()}for(const m of Ce)o.fillStyle="#ddd7cc",o.fillRect(c(m.x-m.hx-3.6),l(m.z-m.hz-3.6),(m.hx+3.6)*2*a,(m.hz+3.6)*2*a),o.fillStyle=f,o.fillRect(c(m.x-m.hx-3),l(m.z-m.hz-3),(m.hx+3)*2*a,(m.hz+3)*2*a);o.fillStyle="#ddd7cc",o.beginPath(),o.arc(c(0),l(0),(Li+.6)*a,0,Math.PI*2),o.fill(),o.fillStyle=f,o.beginPath(),o.arc(c(0),l(0),Li*a,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(79, 70, 229, 0.35)",o.lineWidth=a*.35;for(const m of[Li*.62,Li-1.4])o.beginPath(),o.arc(c(0),l(0),m*a,0,Math.PI*2),o.stroke();o.fillStyle="rgba(79, 70, 229, 0.22)";for(let m=0;m<4;m++){const x=m*Math.PI/2,g=Li-1.4;o.beginPath(),o.moveTo(c(Math.cos(x)*g),l(Math.sin(x)*g)),o.lineTo(c(Math.cos(x+.5)*5.5),l(Math.sin(x+.5)*5.5)),o.lineTo(c(Math.cos(x-.5)*5.5),l(Math.sin(x-.5)*5.5)),o.closePath(),o.fill()}return r}function cM(i,t){const n=new ln(sh*2,sh*2,360,360);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,Uh(s.getX(a),s.getZ(a)));n.computeVertexNormals();const r=new $n(Kd(i,2048));r.colorSpace=Xe,r.anisotropy=t;const o=new he(n,new qe({map:r}));return o.receiveShadow=!0,o.name="ground",o}const nl=115;function lM(i,t,e){const n=new ln(nl*2,nl*2,92,92);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,te(s.getX(a),s.getZ(a))+.05);n.computeVertexNormals();const r=new $n(Kd(i,e,0,0,nl));r.colorSpace=Xe,r.anisotropy=t;const o=new he(n,new qe({map:r,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return o.receiveShadow=!0,o.name="campus",o}function hM(i){const t=new it;t.name="buildings";const e=i.buildings.length,n=new un(new Et(1,1,1).translate(0,.5,0),we("#ffffff"),e),s=new un(new Et(1,1,1).translate(0,.5,0),we("#ffffff"),e),r=new Se,o=new se;i.buildings.forEach((a,c)=>{r.makeScale(a.hx*2,a.height,a.hz*2).setPosition(a.x,a.base,a.z),n.setMatrixAt(c,r),o.set(aM[a.use]??"#f4f4f5"),n.setColorAt(c,o),r.makeScale(a.hx*2+.35,.35,a.hz*2+.35).setPosition(a.x,a.base+a.height,a.z),s.setMatrixAt(c,r),s.setColorAt(c,o.multiplyScalar(.86))});for(const a of[n,s])a.castShadow=!0,a.receiveShadow=!0,t.add(a);return t}function fM(i){const t=new it,e=i.trees,n=e.filter(m=>m.kind===0),s=e.filter(m=>m.kind===1),r=new un(new Rt(.18,.26,1.4,5).translate(0,.7,0),we("#9a7458"),e.length),o=new un(new pn(1.25,3,7).translate(0,2.7,0),we("#ffffff"),n.length),a=new un(new Zs(1.25,0).translate(0,2.3,0),we("#ffffff"),s.length),c=new Se,l=new ys,h=new N,u=new N,d=new se,f=["#6fb36a","#5ea860","#86c27a","#4f9a5c","#9ccc7e"];e.forEach((m,x)=>{l.setFromAxisAngle(new N(0,1,0),(m.x*13+m.z*7)%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),r.setMatrixAt(x,c)}),n.forEach((m,x)=>{l.setFromAxisAngle(new N(0,1,0),m.x*5%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),o.setMatrixAt(x,c),o.setColorAt(x,d.set(f[x%f.length]))}),s.forEach((m,x)=>{l.setFromAxisAngle(new N(0,1,0),m.z*5%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.set(m.scale,m.scale*.9,m.scale)),a.setMatrixAt(x,c),a.setColorAt(x,d.set(f[(x+2)%f.length]))});for(const m of[r,o,a])m.castShadow=!0,m.receiveShadow=!0,t.add(m);return t}function uM(){const i=new it,t=new qe({color:"#ffffff",flatShading:!0,transparent:!0,opacity:.94}),e=new Zs(1,1);for(let n=0;n<16;n++){const s=new it,r=4+n%3;for(let c=0;c<r;c++){const l=new he(e,t),h=5+(n*7+c*3)%5;l.scale.set(h*1.3,h*.75,h),l.position.set(c*6-r*3,c*5%3*1.5,c*7%5-2),s.add(l)}const o=n/16*Math.PI*2,a=140+n*53%260;s.position.set(Math.cos(o)*a,70+n*17%35,Math.sin(o)*a),i.add(s)}for(const n of[...i.children])Kt(n);return i.update=(n,s)=>{for(const r of i.children)r.position.x+=s*2.2,r.position.x>520&&(r.position.x=-520)},i}function dM(i){var s;const t=document.createElement("canvas");t.width=640,t.height=144;const e=new $n(t);e.colorSpace=Xe,e.anisotropy=4;const n=()=>{const r=t.getContext("2d");r.clearRect(0,0,t.width,t.height),r.fillStyle="#ffffff",r.beginPath(),r.roundRect(4,4,t.width-8,t.height-8,30),r.fill(),r.lineWidth=6,r.strokeStyle="#e4e4e7",r.stroke(),r.fillStyle=rh,r.beginPath(),r.arc(78,72,42,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.font="700 50px 'Pretendard Variable', Pretendard, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(i.no),78,75),r.fillStyle="#18181b",r.textAlign="left",r.font="800 60px 'Pretendard Variable', Pretendard, sans-serif",r.fillText(i.place.replace("언덕 위 ",""),140,76),e.needsUpdate=!0};return n(),(s=document.fonts)==null||s.ready.then(n).catch(()=>{}),e}function Oo(i,t,e,n={}){const s=new he(new ln(7,1.575),new tn({map:dM(t),transparent:!0}));s.position.set(0,n.signY??4,(n.signZ??e)+.08),i.add(s),n.door&&(i.add(ii(be(new Et(2.4,2.8,.3),we(n.door),!1),0,1.4,e)),i.add(ii(be(new Et(3.2,.25,1.4),we("#d4d4d8"),!1),0,3,e+.6)));const r=new qe({color:"#c7d2fe",emissive:"#818cf8",emissiveIntensity:.25});for(const o of n.windows??[])for(let a=-t.hx+1.8;a<=t.hx-1.8+.01;a+=2.6)Math.abs(a)<2.2&&o<5||i.add(ii(be(new Et(1.5,1.1,.2),r,!1),a,o,e))}function kh(i,t,e="#f4f2fb"){return be(new Et(i.hx*2,t,i.hz*2).translate(0,t/2,0),we(e))}function pM(i){const t=new it;t.add(kh(i,9,"#383d52")),Oo(t,i,i.hz,{door:"#a5b4fc",signY:3.9});const e=be(new Et(i.hx*2+.1,1.6,i.hz*2+.1).translate(0,6.2,0),new qe({color:"#6366f1",emissive:"#4f46e5",emissiveIntensity:.9}),!1);t.add(e);const n=be(new ie(2,12,8,0,Math.PI*2,0,Math.PI/2.4),we("#e4e4e7"));n.rotation.x=Math.PI*.75,n.position.set(i.hx-4,10.5,-i.hz+3),t.add(n),t.add(ii(be(new Rt(.2,.2,2),we("#a1a1aa")),i.hx-4,9.8,-i.hz+3));const s=new it;s.position.set(-i.hx-7,0,6);const r=we("#e9d8b4");for(const[a,c,l,h]of[[12,.6,0,-4],[12,.6,0,4],[.6,8,-6,0],[.6,8,6,0]])s.add(ii(be(new Et(a,.9,c),r),l,.45,h));return s.add(ii(be(new Et(11.4,.1,7.4),we("#5b4636"),!1),0,.12,0)),["#ef4444","#f59e0b","#3b82f6","#10b981","#a855f7","#64748b"].forEach((a,c)=>{const l=be(new Rt(.32,.32,13,10),we(a));l.rotation.z=Math.PI/2,l.position.set(0,.45+c%2*.2,-3+c*1.2),s.add(l)}),t.add(s),Kt(t,{keep:[e,n]}),t.update=a=>{e.material.emissiveIntensity=.75+Math.sin(a*2.4)*.2,n.rotation.y=a*.4},t}function mM(i){const t=new it;t.add(kh(i,6.5,"#f0fdf4")),Oo(t,i,i.hz,{door:"#10b981",windows:[1.6,5.4]}),t.add(ii(be(new Et(i.hx*2+.6,.6,i.hz*2+.6),we("#d9d5ee")),0,6.8,0));const e=new it,n=new qe({color:"#10b981",emissive:"#059669",emissiveIntensity:.35}),s=be(new Et(1.2,3.2,.8),n);s.position.set(-1.1,1.4,0),s.rotation.z=Math.PI/4;const r=be(new Et(1.2,6,.8),n);r.position.set(1.4,2.5,0),r.rotation.z=-Math.PI/6,e.add(s,r),e.position.set(0,7.2,0),t.add(e);const o=be(new Et(2.6,.7,16),we("#3f3f46"));o.position.set(i.hx+3.4,.35,0),t.add(o);const a=[],c=new Rt(.9,.9,.9,6);for(let l=0;l<5;l++){const h=be(c,we("#f97316"));h.position.set(i.hx+3.4,1.2,-7+l*3.5),t.add(h),a.push(h)}return Kt(e),Kt(t,{keep:[e,...a]}),t.update=l=>{e.rotation.y=Math.sin(l*.8)*.4,a.forEach((h,u)=>{const d=((l*2.2+u*3.5)%17.5+17.5)%17.5-8.75;h.position.z=d;const f=d>0;h.rotation.z=f?0:.6,h.material.color.set(f?"#10b981":"#f97316")})},t}function gM(i){const t=new it;t.add(kh(i,6,"#eef0f7")),Oo(t,i,i.hz,{door:"#4f46e5",windows:[1.6]});const e=new No([new dt(0,0),new dt(5,0),new dt(5,2.6)]),n=new zo(e,{depth:i.hz*2,bevelEnabled:!1}).translate(0,0,-i.hz);for(let l=0;l<4;l++)t.add(ii(be(n,we("#c7cbe0")),-i.hx+l*5,6,0));const s=be(new Rt(1.1,1.4,9,10),we("#4f46e5"));s.position.set(i.hx-3,10,-i.hz+3),t.add(s),Kt(t);const r=["#818cf8","#a5b4fc","#6366f1","#c7d2fe"],o=14,a=new un(new Et(1.5,.18,1.5),we("#ffffff"),o);a.receiveShadow=!0,a.frustumCulled=!1;for(let l=0;l<o;l++)a.setColorAt(l,new se(r[l%r.length]));t.add(a);const c=new dn;return t.update=l=>{for(let h=0;h<o;h++){const u=((l*.35+h/o)%1+1)%1;c.position.set(i.hx-3+Math.sin(h*2.1+u*3)*u*3,15+u*16,-i.hz+3+Math.cos(h*1.3)*u*3),c.rotation.set(u*2+h,u*3,0),c.scale.setScalar(1-u*.6),c.updateMatrix(),a.setMatrixAt(h,c.matrix)}a.instanceMatrix.needsUpdate=!0},t}function _M(i){const t=new it;t.add(ii(be(new Et(i.hx*2+2,.8,i.hz*2+2),we("#e7e2d8")),0,.4,0)),t.add(ii(be(new Et(i.hx*2-3,6.5,i.hz*2-3),we("#faf7f0")),0,4,-.8)),Oo(t,i,i.hz-2.3,{door:"#7c6a58",signY:4.6,signZ:i.hz});for(let c=0;c<6;c++){if(c===2||c===3)continue;const l=be(new Rt(.45,.5,6.2,10),we("#ffffff"));l.position.set(-i.hx+2+c*((i.hx*2-4)/5),3.9,i.hz-.6),t.add(l)}const e=be(new Rt(.01,i.hx+1.6,3,4,1).rotateY(Math.PI/4).scale(1,1,(i.hz+1.6)/(i.hx+1.6)),we("#d9d5ee"));e.position.set(0,8.5,0),t.add(e);const n=new it,s=new qe({color:"#4f46e5",emissive:"#4338ca",emissiveIntensity:.25}),r=we("#a5b4fc"),o=we("#d4d4d8"),a=[[0,6,!0],[-2.6,3.6,!0],[2.6,3.6,!0],[-3.6,1.2,!1],[-1.6,1.2,!1],[1.6,1.2,!1],[3.6,1.2,!1]];for(const[c,l,h]of a)n.add(ii(be(new Et(h?1.6:1.1,.7,.7),h?s:r),c,l,0));for(const[c,l]of[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]){const h=new N(a[c][0],a[c][1],0),u=new N(a[l][0],a[l][1],0),d=h.distanceTo(u),f=be(new Rt(.08,.08,d,5),o,!1);f.position.copy(h.clone().add(u).multiplyScalar(.5)),f.quaternion.setFromUnitVectors(new N(0,1,0),u.clone().sub(h).normalize()),n.add(f)}return Kt(n),n.position.set(i.hx+5,.8,i.hz-1),t.add(n),Kt(t,{keep:[n]}),t.update=c=>{n.rotation.y=Math.sin(c*.5)*.6},t}function xM(i){const t=new it,e=be(new Rt(.7,1.3,16,10),we("#f4f2fb"));e.position.y=8,t.add(e);const n=be(new Rt(3.2,2.6,1.2,16),we("#4f46e5"));n.position.y=16.2,t.add(n);const s=be(new qn(3.1,.12,6,24),we("#e4e4e7"));s.rotation.x=Math.PI/2,s.position.y=17.4,t.add(s);const r=be(new ie(1.7,16,12),new qe({color:"#a5b4fc",wireframe:!1}));r.position.y=19;const o=new Sd(new O0(new ie(1.75,10,8)),new Rh({color:"#4338ca"}));r.add(o),t.add(r);const a=be(new Rt(.25,.35,2.2,8),we("#3f3f46"));a.rotation.z=Math.PI/2.6,a.position.set(-5,1.4,4);const c=new it;Oo(c,i,0,{signY:2.6});for(const l of[-2.6,2.6])c.add(ii(be(new Rt(.12,.12,2.2,6),we("#a1a1aa")),l,1.1,-.05));return c.position.set(-1.5,0,8.5),c.rotation.y=-Math.PI/4,t.add(c),t.add(a,ii(be(new Rt(.08,.08,1.4,5),we("#71717a")),-5,.7,4)),Kt(t,{keep:[r]}),t.update=l=>{r.rotation.y=l*.5},t}function vM(){const i={twin:pM,qa:mM,api:gM,sql:_M,map:xM};return Ce.map(t=>{const e=i[t.key](t);return e.position.set(t.x,te(t.x,t.z)-.15,t.z),t.key!=="map"&&t.z>0&&(e.rotation.y=Math.PI),e.name=`landmark-${t.key}`,e})}function yM(){const i=new it,t=te(0,0),e=be(new Rt(4.2,4.6,.8,24),we("#e7e2d8"));e.position.set(0,t+.4,0);const n=be(new Rt(3.7,3.7,.2,24),new qe({color:"#8fd0ea"}),!1);n.position.set(0,t+.75,0);const s=new it,r=be(new ie(1.1,16,12),we(rh));r.position.y=2.6;const o=be(new pn(.8,1.8,16).rotateX(Math.PI),we(rh));o.position.y=1.4;const a=be(new ie(.42,12,8),we("#ffffff"),!1);a.position.set(0,2.6,.85),s.add(r,o,a),s.position.set(0,t+.6,0),i.add(e,n,s);for(let c=0;c<6;c++){const l=c/6*Math.PI*2,h=be(new Et(2.6,.5,.9),we("#b08a6a"));h.position.set(Math.cos(l)*11,te(Math.cos(l)*11,Math.sin(l)*11)+.45,Math.sin(l)*11),h.rotation.y=-l+Math.PI/2,i.add(h)}return Kt(s),Kt(i,{keep:[s]}),i.update=c=>{s.position.y=t+.8+Math.sin(c*1.6)*.25,s.rotation.y=c*.6},i}function MM(i,t){const e=new Jm;e.background=new se("#d4eaf7"),e.fog=new Th("#d4eaf7",280,1e3);const n=new H0("#ffffff","#a9c99a",1.9);e.add(n);const s=new W0("#fff6e8",2.4);s.position.set(60,110,40),s.castShadow=!t.lowPower,s.shadow.mapSize.set(2048,2048);const r=s.shadow.camera;r.left=-70,r.right=70,r.top=70,r.bottom=-70,r.near=10,r.far=320,s.shadow.bias=-6e-4,s.shadow.normalBias=.04,e.add(s,s.target);const o=cM(i,t.anisotropy);e.add(o,lM(i,t.anisotropy,t.lowPower?1024:2048));const a=new he(new ln(6e3,6e3).rotateX(-Math.PI/2),new Hr({color:"#7cc6e2",shininess:80,specular:"#ffffff",transparent:!0,opacity:.82}));a.position.y=Be,e.add(a),e.add(hM(i)),e.add(fM(i));const c=[],l=uM();e.add(l),c.push(l);const h=yM();e.add(h),c.push(h);for(const u of vM())u.name="landmark",e.add(u),c.push(u);return{scene:e,ground:o,sun:s,hemi:n,sea:a,animated:c}}const oh=8,ah=5.5,SM=.35,yi=535;function bM(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return Math.hypot(i-(e[0]+o*s),t-(e[1]+o*r))}function wM(i=20261218){const t=[],e=(_,E,v)=>t.push({x:_,z:E,hx:oh,hz:ah,facing:v,tint:t.length%3});for(const _ of[-78,-52,-26,26,52,78])e(_,592,1);for(const _ of[-78,-52,-26,26,52,78])e(_,618,-1);for(const _ of[26,52,78])e(_,667,1);for(const _ of[-52,-26,26,52,78])e(_,693,-1);e(-30,560,-1),e(30,560,-1);const n=[],s=(_,E,v)=>n.push({x:(_+E)/2,z:v,hx:(E-_)/2,hz:SM});for(const _ of t){const E=_.z+_.facing*(_.hz+2.2);s(_.x-_.hx-1,_.x-2,E),s(_.x+2,_.x+_.hx+1,E),s(_.x-_.hx-1,_.x+_.hx+1,_.z-_.facing*(_.hz+1.5))}const r={x:0,z:yi,opening:3.2,width:9};s(r.width,50,yi),s(-50,-r.width,yi);const o=[{x:(r.opening+r.width)/2,z:yi,hx:(r.width-r.opening)/2,hz:1.2},{x:-(r.opening+r.width)/2,z:yi,hx:(r.width-r.opening)/2,hz:1.2}],a={x:-36,z:664,hx:4.5,hz:4.5},c=[{x:4.8,z:552},{x:-4.8,z:578},{x:39,z:608.5},{x:-39,z:601.5},{x:4.8,z:640},{x:-4.8,z:700},{x:39,z:676.5},{x:-4.8,z:735}],l=[{x:65,z:620,hx:2,hz:1.5},{x:-65,z:620,hx:2,hz:1.5},{x:65,z:594,hx:2,hz:1.5}],h=[{x:-13,z:526},{x:13,z:526},{x:cn.x-3,z:cn.z+2},{x:cn.x+3,z:cn.z-1},{x:cn.x,z:cn.z+4}],u={x:13,z:590},d={x:0,z:590,r:14},f=[{a:[0,528],b:[0,748],width:7},{a:[-96,605],b:[96,605],width:7},{a:[-40,680],b:[100,680],width:7},{a:[0,748],b:[cn.x,cn.z],width:4}],m=[...t.map(_=>({x:_.x,z:_.z,hx:_.hx+.5,hz:_.hz+.5})),...n,...o,a,...l,...c.map(_=>({x:_.x,z:_.z,hx:.25,hz:.25})),...h.map(_=>({x:_.x,z:_.z,hx:.2,hz:.2})),{x:u.x,z:u.z,hx:1,hz:1}],x=sc(i+31),g=(_,E,v)=>ts(_,E)<4||oc(_,E)>-3||f.some(A=>bM(_,E,A.a,A.b)<A.width/2+v)||Math.hypot(_-d.x,E-d.z)<d.r+v||m.some(A=>Math.abs(_-A.x)<A.hx+v+1&&Math.abs(E-A.z)<A.hz+v+1)||Math.abs(_)<12&&E<yi+4,p=[],M=[];for(let _=0;_<700&&p.length<150;_++){const E=_%2===0,v=x()*Math.PI*2,A=E?Math.sqrt(x())*52:95+x()*55,I=E?cn.x+Math.cos(v)*A:Dn.x+Math.cos(v)*A,w=E?cn.z+Math.sin(v)*A:Dn.z+Math.sin(v)*A;g(I,w,1.5)||p.push({x:I,z:w,y:Co(I,w),scale:.8+x()*.6,kind:0})}const y=[[-80,645],[-45,648],[-82,684],[-62,686],[-30,648],[92,600],[-92,612],[96,686],[18,742],[-18,742],[44,640],[-44,632]];for(const[_,E]of y)g(_,E,.8)||M.push({x:_,z:E,y:Co(_,E),scale:.9+x()*.3,kind:1});return m.push(...[...p,...M].map(_=>({x:_.x,z:_.z,hx:.35*_.scale,hz:.35*_.scale}))),{houses:t,walls:n,gate:r,pavilion:a,lanterns:c,jars:l,sotdae:h,bigTree:u,yard:d,lanes:f,pines:p,cherries:M,colliders:m}}const ks=[{id:"guide",name:"안내 로봇 또롱",x:9,z:22,heading:Math.PI,look:6,lines:["어서 와요! 이 섬에는 프로젝트 건물 5곳이 있어요.","길바닥에 반짝이는 엽전 30개가 숨어 있어요. 🪙","스쿠터 옆에서 E 를 누르면 탈 수 있어요. 🛴","남쪽 산책로 끝 돌다리를 건너면 한옥 마을이에요."]},{id:"tile",name:"타일 공장 반장",x:-36,z:31,heading:Math.PI/2,look:5,lines:["타일 상자가 잔뜩 쌓였어요. 📦","옆의 노란 표시에서 E 를 누르면 배달 미션이 시작돼요.","언덕 위 전망대까지 90초! 스쿠터를 타면 금방이에요."]},{id:"qa",name:"검수 고양이 냥검",x:67,z:-31,heading:-Math.PI/2,look:3,lines:["큰일이에요, 도형이 꼬였어요! 🧩","주황색으로 빙글빙글 도는 도형 5개를 찾아 주세요.","미니맵의 노란 길을 따라가면 가장 가까운 곳이 보여요."]},{id:"fisher",name:"낚시 할아버지",x:11,z:388,heading:Math.PI/2,look:2,lines:["허허, 이 돌다리를 건너면 한옥 마을이라네.","마을 뒷산에는 솟대가 있지. 새가 마을을 지켜 준다네."]},{id:"gate",name:"문지기 달이",x:-8,z:550,heading:Math.PI,look:0,lines:["한옥 마을에 온 걸 환영해요! 🏯","해가 지면 청사초롱을 켜 줄래요? 옆의 표시에서 E 를 눌러요.","밤에는 등불 덕분에 길이 환하답니다. 🏮"]},{id:"poet",name:"정자 선비",x:-36,z:674,heading:0,look:1,lines:["연못에 연꽃이 피었구려. 🪷","정자에 앉아 바람을 맞으면 시가 절로 나온다오."]},{id:"kid",name:"마을 꼬마 별이",x:-9,z:597,heading:Math.PI/2,look:4,lines:["느티나무 아래에서 춤춰 볼래? 2번 키를 눌러 봐! 💃","1번 키를 누르면 손을 흔들 수 있어. 👋"]}],Jd=3.4;function EM(i,t){let e=null,n=Jd;for(const s of ks){const r=Math.hypot(s.x-i,s.z-t);r<n&&(e=s,n=r)}return e}function TM(i,t,e=!0){const n=i.trees.map(r=>({x:r.x,z:r.z,hx:.3*r.scale,hz:.3*r.scale})),s=e?ks.map(r=>({x:r.x,z:r.z,hx:.55,hz:.55})):[];return[...i.buildings,...Ce,...n,...t.colliders,...s]}function zu(i,t,e,n){const s=ts(i,t)>0||t>Zt.z1,r=ts(e,n)>0||n>Zt.z1;if(Math.abs(i-Zt.x)<Zt.half&&t>=Zt.z0&&t<=Zt.z1)return[[Zt.x,r?yi+8:Zt.z0-8],[e,n]];if(s===r)return[[e,n]];const a=s?[Zt.x,yi+8]:[Zt.x,Zt.z0-8],c=s?[Zt.x,Zt.z0-8]:[Zt.x,yi+8];return[a,c,[e,n]]}const _o=205,AM="#3f4650",Bh="#8a5a35",Qd="#f6f0e2",Hh="#cbbfa8";function re(i,t={}){return new qe({color:i,...t})}function Re(i,t,e=!0){const n=new he(i,t);return n.castShadow=e,n.receiveShadow=!0,n}const di=(i,t)=>Co(i,t);function RM(i,t){const e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d"),s=t/(_o*2),r=l=>(l-Dn.x+_o)*s,o=l=>(l-Dn.z+_o)*s,a=l=>{n.beginPath();for(let h=0;h<=120;h++){const u=h/120*Math.PI*2,d=Nh(u)-l,f=Dn.x+d*Math.cos(u),m=Dn.z-d*Math.sin(u);h===0?n.moveTo(r(f),o(m)):n.lineTo(r(f),o(m))}n.closePath()};n.fillStyle="#9ed8e6",n.fillRect(0,0,t,t),a(-10),n.fillStyle="#bfe6e6",n.fill(),a(0),n.fillStyle="#f1e3c2",n.fill(),a(9),n.fillStyle="#b9dc9c",n.fill();const c=n.createRadialGradient(r(cn.x),o(cn.z),0,r(cn.x),o(cn.z),70*s);c.addColorStop(0,"#86b978"),c.addColorStop(1,"rgba(134, 185, 120, 0)"),n.fillStyle=c,n.fillRect(0,0,t,t),n.lineCap="round";for(const[l,h]of[[1.4,"#cdb68e"],[0,"#e2cfa8"]]){n.strokeStyle=h;for(const u of i.lanes)n.lineWidth=(u.width+l)*s,n.beginPath(),n.moveTo(r(u.a[0]),o(u.a[1])),n.lineTo(r(u.b[0]),o(u.b[1])),n.stroke()}n.fillStyle="#e8d9b8";for(const l of i.houses)n.fillRect(r(l.x-l.hx-1),o(l.z-l.hz-1.5),(l.hx+1)*2*s,(l.hz+3.7)*s*2-4.4*s);n.fillStyle="#dcc79f",n.beginPath(),n.arc(r(i.yard.x),o(i.yard.z),i.yard.r*s,0,Math.PI*2),n.fill(),n.fillStyle="#a89c86",n.beginPath(),n.ellipse(r(Ue.x),o(Ue.z),(Ue.rx+1.2)*s,(Ue.rz+1.2)*s,0,0,Math.PI*2),n.fill(),n.fillStyle="#6fb7c4",n.beginPath(),n.ellipse(r(Ue.x),o(Ue.z),Ue.rx*s,Ue.rz*s,0,0,Math.PI*2),n.fill(),n.fillStyle="#d6cdbb";for(let l=520;l<534;l+=3)n.fillRect(r(-2.5),o(l),5*s,1.6*s);return e}function CM(i,t,e){const n=e?150:220,s=new ln(_o*2,_o*2,n,n);s.rotateX(-Math.PI/2),s.translate(Dn.x,0,Dn.z);const r=s.attributes.position;for(let c=0;c<r.count;c++){const l=di(r.getX(c),r.getZ(c));r.setY(c,l<Be?l-.3:l)}s.computeVertexNormals();const o=new $n(RM(i,e?1024:2048));o.colorSpace=Xe,o.anisotropy=t;const a=new he(s,new qe({map:o}));return a.receiveShadow=!0,a.name="village-ground",a}function ac(i,t,e){const r=new ln(2,2,24,12),o=r.attributes.position;for(let a=0;a<o.count;a++){const c=o.getX(a),l=o.getY(a),h=1-Math.abs(l),u=1-.06*(1-c*c);let d=e*Math.pow(h,1.6)*u;const f=Math.max(0,Math.abs(c)-.72)/.28;d*=1-f*f*.55*h;const m=Math.pow(Math.abs(c),6)*.55+Math.pow(Math.abs(l),6)*.12*Math.pow(Math.abs(c),2);d+=m*e*.32,o.setXYZ(a,c*i,d,-l*t)}return r.computeVertexNormals(),r}function Vh(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#555c66",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=16){const s=t.createLinearGradient(n,0,n+16,0);s.addColorStop(0,"#3a4048"),s.addColorStop(.5,"#6b737e"),s.addColorStop(1,"#3a4048"),t.fillStyle=s,t.fillRect(n+1,0,14,128)}const e=new $n(i);return e.colorSpace=Xe,e.wrapS=e.wrapT=So,e.repeat.set(6,3),e}function PM(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle=Qd,t.fillRect(0,0,256,96),t.fillStyle=Bh,t.fillRect(0,0,256,7),t.fillRect(0,89,256,7);for(const n of[0,62,125,188,250])t.fillRect(n,0,7,96);for(const n of[72,135,198]){t.fillStyle="#fbf4dc",t.fillRect(n,14,44,70),t.strokeStyle="#9a6a42",t.lineWidth=2,t.strokeRect(n,14,44,70),t.lineWidth=1.2;for(let s=n+7;s<n+44;s+=7.3)t.beginPath(),t.moveTo(s,14),t.lineTo(s,84),t.stroke();for(let s=22;s<84;s+=9)t.beginPath(),t.moveTo(n,s),t.lineTo(n+44,s),t.stroke()}const e=new $n(i);return e.colorSpace=Xe,e}function IM(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle="#000000",t.fillRect(0,0,256,96),t.fillStyle="#ffffff";for(const n of[72,135,198])t.fillRect(n+2,16,40,66);const e=new $n(i);return e.colorSpace=Xe,e}function LM(i){const t=new it;t.name="houses";const e=i.houses.length,n=oh*2-3,s=ah*2-3,r=re("#ffffff",{map:PM(),emissiveMap:IM(),emissive:"#ffb347",emissiveIntensity:0}),o=new un(new Et(n+1.4,.9,s+1.4).translate(0,.45,0),re(Hh),e),a=new un(new Et(n,2.6,s).translate(0,.9+1.3,0),r,e),c=re("#ffffff",{map:Vh(),side:$e}),l=new un(ac(oh+.6,ah+.8,3.1).translate(0,3.35,0),c,e),h=new un(new Et(n-1,.45,.6).translate(0,3.35+3,0),re("#2f343b"),e),u=new un(new Rt(.2,.22,2.6,8).translate(0,.9+1.3,0),re(Bh),e*4),d=new Se,f=new Se,m=new se,x=["#ffffff","#f4efe6","#ece6da"];i.houses.forEach((g,p)=>{const M=di(g.x,g.z)-.1;d.makeRotationY(g.facing===1?0:Math.PI).setPosition(g.x,M,g.z),o.setMatrixAt(p,d),a.setMatrixAt(p,d),a.setColorAt(p,m.set(x[g.tint])),l.setMatrixAt(p,d),l.setColorAt(p,m.set(g.tint===1?"#e2e6ea":"#ffffff")),h.setMatrixAt(p,d),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([y,_],E)=>{f.makeTranslation(y*(n/2+.5),0,_*(s/2+.5)),u.setMatrixAt(p*4+E,d.clone().multiply(f))})});for(const g of[o,a,l,h,u])g.castShadow=!0,g.receiveShadow=!0,t.add(g);return{group:t,windows:r}}function DM(i){const t=new it,e=i.walls.length,n=new un(new Et(1,1.25,1).translate(0,.62,0),re("#d9cfbc"),e),s=new un(new Et(1,.3,1).translate(0,1.38,0),re(AM),e),r=new Se;i.walls.forEach((o,a)=>{const c=Math.min(di(o.x-o.hx,o.z),di(o.x+o.hx,o.z),di(o.x,o.z))-.15;r.makeScale(o.hx*2,1,Math.max(.5,o.hz*2)).setPosition(o.x,c,o.z),n.setMatrixAt(a,r),r.makeScale(o.hx*2+.3,1,Math.max(.5,o.hz*2)+.5).setPosition(o.x,c,o.z),s.setMatrixAt(a,r)});for(const o of[n,s])o.castShadow=!0,o.receiveShadow=!0,t.add(o);return t}function UM(i){const t=new it,e=di(i.gate.x,i.gate.z),n=re(Bh);for(const c of[-1,1]){const l=Re(new Et(.6,4.4,.6),n);l.position.set(c*(i.gate.opening+.3),2.2,0);const h=Re(new Et(i.gate.width-i.gate.opening-.6,2.8,2),re(Qd));h.position.set(c*((i.gate.width+i.gate.opening)/2+.3),1.4,0);const u=Re(new Et(i.gate.opening-.3,3.2,.15),re("#9b6b43"));u.position.set(c*(i.gate.opening+.25),1.6,1.2),u.rotation.y=c*1.4,u.position.x=c*(i.gate.opening+.05)-c*.1,t.add(l,h,u)}const s=Re(new Et(i.gate.opening*2+1.6,.5,.7),n);s.position.y=4.2;const r=Re(ac(i.gate.width+1.2,2.4,1.9),re("#ffffff",{map:Vh(),side:$e}));r.position.y=4.45;const o=Re(new Et(2.4,.8,.12),re("#1f2a44"));o.position.set(0,3.55,.42);const a=new he(new ln(2.2,.7),new tn({map:NM("한옥 마을","#fcd34d","#1f2a44"),transparent:!0}));return a.position.set(0,3.55,.49),t.add(s,r,o,a),Kt(t),t.name="gate",t.position.set(i.gate.x,e-.05,i.gate.z),t}function NM(i,t,e){const n=document.createElement("canvas");n.width=256,n.height=80;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,80),s.fillStyle=t,s.font='700 44px Pretendard, "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i,128,42);const r=new $n(n);return r.colorSpace=Xe,r}function zM(i){const t=new it,e=i.pavilion,n=di(e.x,e.z),s=Re(new Et(e.hx*2,.4,e.hz*2),re("#a87b52"));s.position.y=1;const r=Re(new Et(e.hx*2+.6,.8,e.hz*2+.6),re(Hh));r.position.y=.4,t.add(s,r);for(const l of[-1,1]){for(const u of[-1,1]){const d=Re(new Rt(.25,.28,3.4,10),re("#b4432f"));d.position.set(l*(e.hx-.5),2.9,u*(e.hz-.5)),t.add(d)}const h=Re(new Et(.15,.6,e.hz*2-1),re("#b4432f"));h.position.set(l*(e.hx-.5),1.5,0),t.add(h)}const o=Re(new Et(e.hx*2,.4,e.hz*2),re("#2f6b5e"));o.position.y=4.6;const a=Re(ac(e.hx+1.8,e.hz+1.8,2.8),re("#ffffff",{map:Vh(),side:$e}));a.position.y=4.8;const c=Re(new ie(.4,10,8),re("#2f343b"));return c.position.y=7.6,t.add(o,a,c),Kt(t),t.name="pavilion",t.position.set(e.x,n-.05,e.z),t}function FM(){const i=new it,t=new he(new zi(1,40).rotateX(-Math.PI/2),new Hr({color:"#5fb2c2",shininess:90,specular:"#ffffff",transparent:!0,opacity:.88}));t.scale.set(Ue.rx+.2,1,Ue.rz+.2),t.position.set(Ue.x,di(Ue.x+Ue.rx+2,Ue.z)-.35,Ue.z),t.receiveShadow=!0,i.add(t);const e=new zi(.8,10).rotateX(-Math.PI/2),n=re("#3f9b4f",{side:$e}),s=re("#f9a8d4"),r=[];for(let a=0;a<16;a++){const c=a*2.4,l=.35+a*37%10/16,h=Ue.x+Math.cos(c)*Ue.rx*l*.85,u=Ue.z+Math.sin(c)*Ue.rz*l*.85;if(oc(h,u)<1.2)continue;const d=new he(e,n);if(d.position.set(h,t.position.y+.03,u),d.scale.setScalar(.7+a%3*.25),i.add(d),a%3===0){const f=new he(new Zs(.32,0),s);f.position.set(h,t.position.y+.3,u),r.push(f),i.add(f)}}const o=new he(new qn(3.2,.5,6,18,Math.PI),re("#d6cdbb"));return o.scale.set(1,.55,2.6),o.position.set(Ue.x,t.position.y-.1,Ue.z),o.castShadow=!0,i.add(o),Kt(i,{keep:r}),i.update=a=>r.forEach((c,l)=>c.position.y=t.position.y+.3+Math.sin(a*1.5+l)*.04),i}function OM(i){const t=new it,e=new ie(.55,12,10),n=new Rt(.32,.4,.14,12),s=re("#6b3f22"),r=re("#4a2a16");for(const o of i.jars){const a=di(o.x,o.z),c=Re(new Et(o.hx*2,.35,o.hz*2),re(Hh));c.position.set(o.x,a+.1,o.z),t.add(c);for(let l=0;l<5;l++){const h=[1,.8,1.15,.7,.9][l],u=o.x-o.hx+.6+l%3*((o.hx*2-1.2)/2),d=o.z+(l<3?-.5:.55),f=Re(e,s);f.scale.set(h,h*1.1,h),f.position.set(u,a+.3+.55*h,d);const m=Re(n,r);m.scale.setScalar(h),m.position.set(u,a+.3+1.15*h,d),t.add(f,m)}}return Kt(t)}function kM(i){const t=new it,e=[];for(const n of i.sotdae){const s=di(n.x,n.z),r=6+(n.x*7+n.z)%3,o=Re(new Rt(.1,.14,r,6),re("#9a7b5c"));o.position.set(n.x,s+r/2,n.z);const a=new it,c=Re(new Vs(.18,.5,4,8).rotateX(Math.PI/2),re("#c9a77c")),l=Re(new ie(.17,8,6),re("#c9a77c"));l.position.set(0,.12,.42);const h=Re(new pn(.06,.2,5).rotateX(Math.PI/2),re("#e9b949"));h.position.set(0,.1,.6),a.add(c,l,h),a.position.set(n.x,s+r+.15,n.z),a.rotation.y=n.x*3%6.28,e.push(Kt(a)),t.add(o,a)}return Kt(t,{keep:e}),t.update=n=>e.forEach((s,r)=>s.rotation.z=Math.sin(n*.8+r)*.05),t}function BM(i){const t=new it,e=di(i.bigTree.x,i.bigTree.z),n=Re(new Rt(.7,1.1,5,8),re("#7a5a3f"));n.position.y=2.5,t.add(n);const s=re("#5f9f55",{flatShading:!0});s.name="big-tree-leaf";for(const[o,a,c,l]of[[0,7,0,4.2],[2.6,6,1.2,2.8],[-2.4,6.3,-1,3],[.6,8.6,-1.4,2.6],[-1,6,2.4,2.4]]){const h=Re(new Zs(l,1),s);h.position.set(o,a,c),t.add(h)}const r=Re(new qn(1.15,.08,5,18).rotateX(Math.PI/2),re("#f5e7c6"));return r.position.y=2.2,t.add(r),Kt(t),t.position.set(i.bigTree.x,e-.1,i.bigTree.z),t}function HM(i){const t=new it,e=new Se,n=new ys,s=new N,r=new N,o=new N(0,1,0),a=new un(new Rt(.18,.3,3.4,6).translate(0,1.7,0),re("#a4573a"),i.pines.length),c=[new un(new pn(1.9,1.3,7).translate(.4,3.1,0),re("#3d7a4a",{flatShading:!0}),i.pines.length),new un(new pn(1.5,1.2,7).translate(-.3,4,.2),re("#468a52",{flatShading:!0}),i.pines.length),new un(new pn(1,1.1,7).translate(.1,4.8,0),re("#52985c",{flatShading:!0}),i.pines.length)];i.pines.forEach((f,m)=>{n.setFromAxisAngle(o,(f.x*11+f.z*5)%6.28),e.compose(r.set(f.x,f.y-.1,f.z),n,s.setScalar(f.scale)),a.setMatrixAt(m,e);for(const x of c)x.setMatrixAt(m,e)});const l=i.cherries,h=new un(new Rt(.16,.24,2,6).translate(0,1,0),re("#6e4b3a"),l.length),u=new un(new Zs(1.6,1).translate(0,2.9,0),re("#ffffff",{flatShading:!0}),l.length*2),d=new se;l.forEach((f,m)=>{n.setFromAxisAngle(o,f.z*3%6.28),e.compose(r.set(f.x,f.y-.1,f.z),n,s.setScalar(f.scale)),h.setMatrixAt(m,e),u.setMatrixAt(m*2,e),u.setColorAt(m*2,d.set("#f9c5d8")),e.compose(r.set(f.x+.9*f.scale,f.y+.5,f.z+.4),n,s.setScalar(f.scale*.65)),u.setMatrixAt(m*2+1,e),u.setColorAt(m*2+1,d.set("#fbd7e4"))});for(const f of[a,...c,h,u])f.castShadow=!0,f.receiveShadow=!0,t.add(f);return t}function VM(i){const t=new it,e=[],n=[],s=Ks(),r=new Rt(.1,.13,3.2,6),o=new Et(.9,.1,.1),a=new Rt(.36,.36,.42,10),c=new Rt(.36,.3,.4,10),l=[],h=new it;for(const u of i.lanterns){const d=new it,f=di(u.x,u.z),m=Re(r,re("#6b4a32"));m.position.y=1.6;const x=Re(o,re("#6b4a32"));x.position.set(.4,3.1,0);const g=new it,p=re("#d33a2c",{emissive:"#ff5a3c",emissiveIntensity:0}),M=re("#2f5bb7",{emissive:"#5b8cff",emissiveIntensity:0});e.push(p,M);const y=Re(a,p,!1);y.position.y=.2;const _=Re(c,M,!1);_.position.y=-.2;const E=Re(new pn(.08,.35,5),re("#f59e0b"),!1);E.position.y=-.58,E.rotation.x=Math.PI,g.add(y,_,E),g.position.set(.8,2.6,0);const v=new js(new Ss({map:s,color:"#ffb36b",transparent:!0,opacity:0,depthWrite:!1,blending:Ni}));v.scale.setScalar(4.5),v.position.set(.8,2.6,0),v.visible=!1,n.push(v),d.add(g,v),d.position.set(u.x,f-.05,u.z),d.rotation.y=u.x>0?0:Math.PI,l.push(g);const A=new it;A.add(m,x),A.position.copy(d.position),A.rotation.copy(d.rotation),h.add(A),t.add(d)}return t.add(Kt(h)),t.update=u=>l.forEach((d,f)=>d.rotation.z=Math.sin(u*1.2+f)*.06),{group:t,mats:e,glows:n}}function Ks(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new $n(i)}function GM(){const i=new it,t=Zt.z1-Zt.z0,e=40,n=new ln(Zt.half*2,t,2,e);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let h=0;h<s.count;h++){const u=s.getZ(h)+Zt.z0+t/2;s.setXYZ(h,s.getX(h)+Zt.x,ho(u)+.02,u)}n.computeVertexNormals();const r=(()=>{const h=document.createElement("canvas");h.width=64,h.height=64;const u=h.getContext("2d");u.fillStyle="#d8cfbf",u.fillRect(0,0,64,64),u.strokeStyle="#b9ae99",u.lineWidth=2;for(let f=0;f<=64;f+=16)u.beginPath(),u.moveTo(0,f),u.lineTo(64,f),u.stroke();u.beginPath(),u.moveTo(32,0),u.lineTo(32,64),u.stroke();const d=new $n(u.canvas);return d.colorSpace=Xe,d.wrapS=d.wrapT=So,d.repeat.set(3,40),d})(),o=new he(n,re("#ffffff",{map:r}));o.receiveShadow=!0,o.name="bridge-deck",i.add(o);const a=n.clone();a.translate(0,-.9,0),i.add(new he(a,re("#a99f8d",{side:$e})));const c=re("#cfc5b2"),l=re("#8c8170");for(const h of[-1,1])for(let u=0;u<e;u++){const d=Zt.z0+u/e*t,f=Zt.z0+(u+1)/e*t,m=ho(d),x=ho(f),g=Re(new Et(.5,.9,f-d+.05),c);if(g.position.set(Zt.x+h*(Zt.half-.25),(m+x)/2+.45,(d+f)/2),g.rotation.x=-Math.atan2(x-m,f-d),i.add(g),u%4===0){const p=Re(new Et(.75,1.5,.75),l);p.position.set(Zt.x+h*(Zt.half-.25),m+.75,d),i.add(p)}}for(let h=1;h<8;h++){const u=Zt.z0+h/8*t,d=ho(u)-.9,f=d+4,m=Re(new Et(Zt.half*1.6,f,2.2),re("#b7ad9a"));m.position.set(Zt.x,d-f/2,u),i.add(m)}return Kt(i,{keep:[o]})}function WM(){const i=new it,t=[],e=[[-28,455,.4,"#c2410c"],[-36,480,-.3,"#0e7490"],[30,470,2.6,"#a16207"],[44,448,2.9,"#be123c"],[-52,500,.9,"#4d7c0f"]];for(const[n,s,r,o]of e){const a=new it,c=Re(new Rt(1.2,.8,5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),re(o));c.rotation.z=Math.PI,c.scale.set(1,.7,1);const l=Re(new Et(2,.15,.6),re("#e7d3b0"));l.position.y=.05;const h=Re(new Rt(.06,.06,3,5),re("#6b4a32"));h.position.y=1.5;const u=Re(new ln(1.4,2),re("#fdf6e3",{side:$e}));u.position.set(0,1.8,.7),u.rotation.y=Math.PI/2,a.add(c,l,h,u),Kt(a),a.position.set(n,Be+.1,s),a.rotation.y=r,t.push(a),i.add(a)}return i.update=n=>t.forEach((s,r)=>{s.position.y=Be+.1+Math.sin(n*1.3+r*1.7)*.12,s.rotation.z=Math.sin(n*1.1+r)*.05}),i}function XM(i,t){const e=new it;e.name="village";const n=CM(i,t.anisotropy,t.lowPower),s=LM(i),r=VM(i),o=FM(),a=kM(i),c=WM();e.add(n,s.group,DM(i),UM(i),zM(i),o,OM(i),a,BM(i),HM(i),r.group,GM(),c);const l=i.lanterns.map(()=>!1);let h=0;const u=d=>{const f=l[d]?.4+h*1.6:0;r.mats[d*2].emissiveIntensity=f,r.mats[d*2+1].emissiveIntensity=f*.8,r.glows[d].material.opacity=l[d]?h*.85:0,r.glows[d].visible=r.glows[d].material.opacity>.01};return{group:e,ground:n,animated:[o,a,c,r.group],setNight(d){h=d,s.windows.emissiveIntensity=d*1.2,l.forEach((f,m)=>u(m))},setLantern(d,f){l[d]=f,u(d)}}}const tp={hanbok:{top:"#fde68a",bottom:"#f472b6",accent:"#ef4444",skin:"#ffe4cf",hair:"#2b2118"},robot:{top:"#fafafa",bottom:"#d4d4d8",accent:"#4f46e5",skin:"#fafafa",hair:"#1e1b4b"},cat:{top:"#60a5fa",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#fdba74",hair:"#fdba74"}},Xn=[{kind:"hanbok",palette:{top:"#bbf7d0",bottom:"#1d4ed8",accent:"#7c3aed",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"hanbok",palette:{top:"#fbcfe8",bottom:"#7c3aed",accent:"#f59e0b",skin:"#f9d7bf",hair:"#3f2d20"}},{kind:"hanbok",palette:{top:"#ffffff",bottom:"#94a3b8",accent:"#0ea5e9",skin:"#f6d2b8",hair:"#d4d4d8"}},{kind:"cat",palette:{top:"#fca5a5",bottom:"#7f1d1d",accent:"#fef3c7",skin:"#e5e7eb",hair:"#e5e7eb"}},{kind:"cat",palette:{top:"#a7f3d0",bottom:"#065f46",accent:"#fde68a",skin:"#57534e",hair:"#57534e"}},{kind:"hanbok",palette:{top:"#fed7aa",bottom:"#15803d",accent:"#dc2626",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"robot",palette:{top:"#e0f2fe",bottom:"#bae6fd",accent:"#0d9488",skin:"#e0f2fe",hair:"#134e4a"}}],Ir={x:0,z:0,far:1/0};function ep(i){const t=i.matrixWorld.elements;return Math.hypot(t[12]-Ir.x,t[14]-Ir.z)>Ir.far}const Fu=new Map;function np(i,t={}){const e=i+JSON.stringify(t);let n=Fu.get(e);return n||(n=new qe({color:i,...t}),Fu.set(e,n)),n}function Ae(i,t,e=0,n=0,s=0,r){const o=new he(i,np(t,r));return o.position.set(e,n,s),o.castShadow=!0,o}const $M=1.72,vn=.62;function Ou(i,t="#1f1a17",e="#fda4af"){for(const s of[-1,1]){const r=Ae(new ie(.09,10,8),t,s*.21,.04,vn-.06);r.scale.set(1,1.25,.6);const o=Ae(new ie(.03,6,5),"#ffffff",s*.21+.03,.08,vn-.01),a=Ae(new ie(.09,10,6),e,s*.36,-.12,vn-.14);a.scale.set(1.3,.7,.4),i.add(r,o,a)}const n=Ae(new qn(.06,.018,5,10,Math.PI),"#7c2d12",0,-.14,vn-.03);n.rotation.z=Math.PI,i.add(n)}function ei(i,t=tp[i]){const e=new it;e.kind=i;const n=new it,s=new it;s.position.y=$M;const r=Ae(new Vs(.36,.28,6,14),t.top,0,.98,0);n.add(r);const o=[-.17,.17].map(d=>{const f=new it;f.add(Ae(new Vs(.12,.2,4,8),t.bottom,0,-.2,0));const m=Ae(new ie(.15,10,8),i==="robot"?t.accent:"#3f3f46",0,-.4,.05);return m.scale.set(1,.6,1.35),f.add(m),f.position.set(d,.62,0),f}),a=[-1,1].map(d=>{const f=new it;return f.add(Ae(new Vs(.1,.26,4,8),t.top,0,-.2,0)),f.add(Ae(new ie(.11,8,6),t.skin,0,-.42,0)),f.position.set(d*.44,1.18,0),f});if(i==="hanbok"){const d=Ae(new Rt(.3,.55,.62,16),t.bottom,0,.62,0);n.add(d);const f=Ae(new Et(.08,.34,.05),t.accent,.1,.98,.37);f.rotation.z=.25,n.add(f);const m=["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7"];a.forEach(_=>{m.forEach((E,v)=>_.add(Ae(new Rt(.112,.112,.055,10),E,0,-.08-v*.055,0)))});const x=Ae(new ie(vn,22,18),t.skin),g=Ae(new ie(vn+.03,22,14,0,Math.PI*2,0,Math.PI*.55),t.hair);g.rotation.x=-.25;const p=Ae(new ie(vn+.035,18,8,-Math.PI*.42,Math.PI*.84,Math.PI*.18,Math.PI*.18),t.hair),M=Ae(new Vs(.1,.4,4,8),t.hair,0,-.35,-.55);M.rotation.x=.4;const y=Ae(new Et(.22,.1,.04),t.accent,0,-.62,-.66);s.add(x,g,p,M,y),Ou(s)}else if(i==="robot"){const d=Ae(new Rt(.38,.38,.12,16),t.accent,0,.88,0),f=Ae(new Et(.5,.45,.24),t.accent,0,1.05,-.42);n.add(d,f);const m=Ae(new ie(vn,22,18),t.skin),x=Ae(new ie(vn-.04,22,12,-Math.PI/2.4,Math.PI/1.2,Math.PI/3.4,Math.PI/3),t.hair);x.position.z=.08;const g=np("#a5b4fc",{emissive:"#818cf8",emissiveIntensity:.9});for(const y of[-1,1]){const _=new he(new ie(.09,10,8),g);_.position.set(y*.2,.04,vn-.02),_.scale.set(1,1.3,.5),s.add(_)}const p=Ae(new Rt(.03,.03,.4,6),"#71717a",0,vn+.15,0),M=Ae(new ie(.1,10,8),t.accent,0,vn+.38,0,{emissive:t.accent,emissiveIntensity:.6});M.name="bulb";for(const y of[-1,1])s.add(Ae(new Rt(.12,.12,.1,12).rotateZ(Math.PI/2),t.accent,y*(vn+.02),0,0));s.add(m,x,p,M)}else{const d=Ae(new Rt(.38,.4,.42,14),t.bottom,0,1,0),f=Ae(new Et(.46,.36,.3),"#b45309",0,1.02,-.44),m=Ae(new Et(.06,.8,.06),"#78350f",.1,1.05,.36);m.rotation.z=.6;const x=Ae(new qn(.28,.07,6,12,Math.PI*1.2),t.skin,0,.75,-.42);x.rotation.y=Math.PI/2,x.name="tail",n.add(d,f,m,x);const g=Ae(new ie(vn,22,18),t.skin);g.scale.set(1.06,.95,1);const p=Ae(new ie(.2,12,10),"#ffffff",0,-.16,vn-.12);p.scale.set(1.3,.8,.8);const M=Ae(new ie(.05,8,6),"#f472b6",0,-.09,vn+.02);for(const E of[-1,1]){const v=Ae(new pn(.18,.32,4),t.skin,E*.36,vn-.02,0);v.rotation.z=-E*.35;const A=Ae(new pn(.1,.2,4),"#fda4af",E*.36,vn-.04,.07);A.rotation.z=-E*.35,s.add(v,A)}const y=Ae(new ie(vn+.03,20,10,0,Math.PI*2,0,Math.PI*.32),t.top),_=Ae(new Rt(.34,.34,.04,16,1,!1,-Math.PI/2,Math.PI),t.top,0,.44,.32);s.add(g,p,M,y,_),Ou(s,"#1f1a17","#fecdd3")}const c=s.getObjectByName("bulb"),l=n.getObjectByName("tail"),h=`${i}|${Object.values(t).join()}`;Kt(n,{keep:l?[l]:[],key:`${h}|body`}),Kt(s,{keep:c?[c]:[],key:`${h}|head`}),o.forEach(d=>Kt(d,{key:`${h}|leg`})),a.forEach(d=>Kt(d,{key:`${h}|arm`})),n.add(s),e.head=s;const u=new it;return u.add(n,...o,...a),e.add(u),e.animate=(d,f)=>{if(u.visible=!ep(e),!u.visible)return;const m=Math.min(1,f.speed/9),x=7+f.speed*.5;let g=f.grounded?Math.sin(d*x)*.75*m:.4,p=-g*.8,M=g*.8,y=0,_=0,E=f.grounded?Math.abs(Math.sin(d*x))*.1*m:0,v=0;f.riding?(g=0,o[0].rotation.x=o[1].rotation.x=-.25,p=M=-1.1,E=Math.sin(d*18)*.015*Math.min(1,f.speed/10)):(o[0].rotation.x=g,o[1].rotation.x=-g),f.emote===1&&f.speed<.5?(M=Math.PI*.95,_=-.35+Math.sin(d*10)*.35):f.emote===2&&f.speed<.5?(v=d*5,p=Math.PI*.85+Math.sin(d*8)*.3,M=Math.PI*.85-Math.sin(d*8)*.3,E=Math.abs(Math.sin(d*8))*.25):f.speed<.3&&f.grounded&&!f.riding&&(s.rotation.y=Math.sin(d*.7)*.35,E=Math.sin(d*2.2)*.025),(f.speed>=.3||f.emote)&&(s.rotation.y*=.85),a[0].rotation.x=p,a[1].rotation.x=M,a[0].rotation.z=y,a[1].rotation.z=_,n.position.y=E,u.rotation.y=v,s.rotation.z=f.grounded?Math.sin(d*x*.5)*.05*m:0;const A=f.landed<.18?Math.sin(f.landed/.18*Math.PI)*.22:0,I=f.grounded?0:.08;e.scale.set(1+A*.6,1-A+I,1+A*.6),c&&c.scale.setScalar(1+Math.sin(d*5)*.15),l&&(l.rotation.z=Math.sin(d*3)*.3)},e}const Ai={max:30,accel:20,brake:42,drag:1.4,turn:2.3,radius:1.05,maxSlope:.9,reach:3.2};function qM(i,t,e,n=0){return{id:i,x:t,z:e,y:te(t,e),heading:n,speed:0,bumped:!1}}function YM(i,t,e,n){const s={...i,bumped:!1},r=Math.max(-1,Math.min(1,t.throttle));r>0?s.speed=s.speed<0?il(s.speed,0,Ai.brake*e):Math.min(Ai.max,s.speed+Ai.accel*r*e):r<0?s.speed=s.speed>0?il(s.speed,0,Ai.brake*e):Math.max(-7,s.speed+Ai.accel*.6*r*e):s.speed=il(s.speed,0,(Ai.drag+Math.abs(s.speed)*.05)*e*4);const o=Math.min(1,Math.abs(s.speed)/6)*Math.sign(s.speed);s.heading-=Math.max(-1,Math.min(1,t.steer))*Ai.turn*o*e;const a=Math.sin(s.heading)*s.speed*e,c=Math.cos(s.heading)*s.speed*e,l=(h,u)=>{if(Po(h,u,n,Ai.radius))return!1;const d=Math.hypot(h-s.x,u-s.z),f=te(h,u)-te(s.x,s.z);return!(d>0&&f/d>Ai.maxSlope)};return(a!==0||c!==0)&&(l(s.x+a,s.z+c)?(s.x+=a,s.z+=c):Math.abs(a)>Math.abs(c)*.35&&l(s.x+a,s.z)?(s.x+=a,s.speed*=.9):Math.abs(c)>Math.abs(a)*.35&&l(s.x,s.z+c)?(s.z+=c,s.speed*=.9):(s.speed*=-.25,s.bumped=!0)),s.y=te(s.x,s.z),s}function il(i,t,e){return i>t?Math.max(t,i-e):Math.min(t,i+e)}function jM(i,t,e,n=Ai.reach){let s=null,r=n;for(const o of i){const a=Math.hypot(o.x-t,o.z-e);a<r&&(s=o,r=a)}return s}function ZM(i,t){const e=Math.cos(i.heading),n=-Math.sin(i.heading);return[[i.x+e*1.8,i.z+n*1.8],[i.x-e*1.8,i.z-n*1.8],[i.x-Math.sin(i.heading)*2.2,i.z-Math.cos(i.heading)*2.2]].find(([r,o])=>!Po(r,o,t))??[i.x,i.z]}const KM=[[-7,30,0],[-64,44,Math.PI/2],[44,-26,-Math.PI/2],[-10,560,Math.PI]],xo=30,JM=1.7;function QM(i,t,e=20261218){const n=sc(e+101),s=[];for(let c=0;c<6;c++){const l=c/6*Math.PI*2+.3;s.push([Math.cos(l)*(Li-3),Math.sin(l)*(Li-3)])}for(const c of Ce){const[l,h]=c.door;s.push([l*.55,h*.55])}for(const c of[120,220,330])s.push([2.5,c]);for(const c of[.3,.55,.8])s.push([0,Zt.z0+(Zt.z1-Zt.z0)*c]);const r=Ce.find(c=>c.key==="map");s.push([r.door[0]-6,r.door[1]+6]);for(const c of i.lanes)for(const l of[.2,.5,.85])s.push([c.a[0]+(c.b[0]-c.a[0])*l+1.5,c.a[1]+(c.b[1]-c.a[1])*l+1.5]);s.push([cn.x-6,cn.z-2]),s.push([i.yard.x-6,i.yard.z+6]);const o=[],a=(c,l)=>o.every(h=>Math.hypot(h.x-c,h.z-l)>6);for(const[c,l]of s){if(o.length>=xo)break;for(let h=0;h<24;h++){const u=h===0?0:1+h*.4,d=n()*Math.PI*2,f=c+Math.cos(d)*u,m=l+Math.sin(d)*u;if(t(f,m)&&a(f,m)){o.push({x:f,z:m});break}}}for(let c=0;o.length<xo&&c<4e3;c++){const l=c%3===0,h=n()*Math.PI*2,u=l?40+n()*100:150+n()*260,d=(l?Dn.x:0)+Math.cos(h)*u,f=(l?Dn.z:0)+Math.sin(h)*u;$d(d,f)>6&&t(d,f)&&a(d,f)&&o.push({x:d,z:f})}return o}function t1(i,t,e,n){const s=[];return i.forEach((r,o)=>{!t.has(o)&&Math.hypot(r.x-e,r.z-n)<JM&&s.push(o)}),s}const ku=Ce.find(i=>i.key==="api"),Bu=Ce.find(i=>i.key==="qa"),e1=Ce.find(i=>i.key==="map"),n1=e1.door,ip=[[-120,20],[140,110],[-40,390],[88,640],[-70,718]],ti=[{key:"delivery",emoji:"📦",title:"타일 배달",start:[ku.door[0]+9,ku.door[1]-2],brief:"타일 공장에서 지도 타일 상자를 받아 언덕 위 전망대까지 배달해요. 스쿠터를 타면 빨라요!",stars:[40,60],limit:90},{key:"errors",emoji:"🧩",title:"꼬인 도형 찾기",start:[Bu.door[0]+9,Bu.door[1]+1],brief:"섬 곳곳에 숨은 주황색 꼬인 도형 5개를 찾아 고쳐 주세요. 미니맵에 가장 가까운 곳이 보여요.",stars:[150,260]},{key:"lanterns",emoji:"🏮",title:"청사초롱 켜기",start:[6,546],brief:"해가 지면 한옥 마을에 청사초롱 8개를 켜 주세요. 등 가까이 가면 켜져요.",stars:[60,100]}],i1=3,s1=2.6;function r1(i,t){return{key:i,startedAt:t,done:new Set}}function sp(i,t){return i==="delivery"?[n1]:i==="errors"?ip:t.lanterns.map(e=>[e.x,e.z])}function o1(i,t){return t<=i.stars[0]?3:t<=i.stars[1]?2:1}function a1(i,t,e,n,s){const r=ti.find(l=>l.key===i.key),o=s-i.startedAt;if(r.limit&&o>r.limit)return{kind:"fail",key:i.key,reason:"시간이 다 됐어요"};const a=sp(i.key,t);let c=!1;return a.forEach(([l,h],u)=>{!i.done.has(u)&&Math.hypot(l-e,h-n)<(i.key==="delivery"?5:s1)&&(i.done.add(u),c=!0)}),i.done.size>=a.length?{kind:"success",key:i.key,seconds:o,stars:o1(r,o)}:c?{kind:"progress",key:i.key,done:i.done.size,total:a.length}:null}function Hu(i,t,e,n){let s=null,r=1/0;return sp(i.key,t).forEach((o,a)=>{if(i.done.has(a))return;const c=Math.hypot(o[0]-e,o[1]-n);c<r&&(s=o,r=c)}),s}function c1(i,t){return ti.find(e=>Math.hypot(e.start[0]-i,e.start[1]-t)<i1)??null}const li=360;function sl(i){const t=(i/li%1+1)%1,e=-Math.cos(t*Math.PI*2),n=Math.min(1,Math.max(0,(e+.15)/.75)),s=Math.min(1,Math.max(0,(.1-e)/.35)),r=Math.max(0,1-Math.abs(e-.05)/.3);return{phase:t,sun:n,night:s,dusk:r}}const l1=li*.36;function h1(i){const t=li*.8,n=Math.floor(i/li)*li+t;return n>i?n:n+li}function ui(i,t={}){return new qe({color:i,...t})}function Rn(i,t,e=!0){const n=new he(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function f1(i="#4f46e5"){const t=new it,e=ui(i),n=ui("#5eead4"),s=ui("#27272a"),r=Rn(new Et(.7,.18,2),e);r.position.y=.42;const o=Rn(new Et(.6,.04,1.5),s);o.position.set(0,.53,-.1);const a=Rn(new Rt(.42,.42,.5,12,1,!0,-Math.PI/2,Math.PI).rotateZ(Math.PI/2),e);a.position.set(0,.36,-.85);const c=new it,l=Rn(new Rt(.07,.08,1.4,8),e);l.position.y=.95,l.rotation.x=-.18;const h=Rn(new Rt(.05,.05,1,8).rotateZ(Math.PI/2),s);h.position.set(0,1.62,.12);const u=ui("#fff7d6",{emissive:"#fff2b3",emissiveIntensity:.2}),d=Rn(new ie(.14,10,8),u,!1);d.position.set(0,1.25,.2);const f=Rn(new Et(.55,.35,.4),n);f.position.set(0,1.18,.4),c.add(l,h,d,f),c.position.z=.85;const m=new Rt(.3,.3,.2,14).rotateZ(Math.PI/2),x=[.85,-.85].map(M=>{const y=new it;y.add(Rn(m,s)),y.position.set(0,.3,M);const _=Rn(new Rt(.12,.12,.22,8).rotateZ(Math.PI/2),n);return y.add(_),Kt(y)});Kt(c,{keep:[d]}),c.add(x[0]),x[0].position.set(0,.3,0);const g=new it;g.add(r,o,a),t.add(Kt(g),c,x[1]);const p=new js(new Ss({map:Ks(),color:"#fff1b8",transparent:!0,opacity:0,depthWrite:!1,blending:Ni}));return p.scale.setScalar(2.4),p.position.set(0,1.25,1.2),t.add(p),t.setSpeed=(M,y)=>{for(const _ of x)_.rotation.x+=M*.05;c.rotation.y=-y*.35,t.rotation.z=-y*Math.min(1,Math.abs(M)/20)*.12},t.setHeadlight=M=>{u.emissiveIntensity=.2+M*1.5,p.material.opacity=M*.9,p.visible=M>.01},t}function u1(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(54,50,6,64,64,64);e.addColorStop(0,"#fff3b0"),e.addColorStop(.6,"#f5c242"),e.addColorStop(1,"#b8860b"),t.fillStyle=e,t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#a16207",t.lineWidth=5,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.lineWidth=4,t.strokeRect(46,46,36,36),t.clearRect(50,50,28,28);for(const[s,r]of[[64,28],[100,64],[64,100],[28,64]])t.fillStyle="#b07d10",t.fillRect(s-5,r-5,10,10);const n=new $n(i);return n.colorSpace=Xe,n}function d1(i){const t=u1(),e=new qe({map:t,alphaTest:.5,side:$e,emissive:"#7a5600",emissiveIntensity:.35}),n=new un(new ln(1.1,1.1),e,i.length);n.castShadow=!0;const s=new Se,r=new ys,o=new N,a=new N,c=new N(0,1,0),l=i.map(d=>te(d.x,d.z)),h=new Map;let u=0;return{mesh:n,update(d,f){const m=d-u;u=d,i.forEach((x,g)=>{let p=1,M=0;if(f.has(g)){const y=h.get(g);y===void 0||y<=0?p=0:(h.set(g,y-m),p=y/.35,M=(1-p)*2.2)}r.setFromAxisAngle(c,d*2.4+g),s.compose(o.set(x.x,l[g]+1.1+Math.sin(d*2+g)*.15+M,x.z),r,a.setScalar(p)),n.setMatrixAt(g,s)}),n.instanceMatrix.needsUpdate=!0},pop(d){h.set(d,.35)}}}function p1(){const i=new it,t=[];for(const e of ti){const n=te(...e.start),s=new he(new Xr(1.6,2.2,32).rotateX(-Math.PI/2),new tn({color:"#facc15",transparent:!0,opacity:.85,depthWrite:!1}));s.position.set(e.start[0],n+.08,e.start[1]);const r=new js(new Ss({map:m1(e.emoji),transparent:!0,depthWrite:!1}));r.scale.set(2.2,2.2,1),r.position.set(e.start[0],n+3.2,e.start[1]);const o=new he(new Rt(1.6,1.6,6,20,1,!0),new tn({color:"#fde68a",transparent:!0,opacity:.18,side:$e,depthWrite:!1}));o.position.set(e.start[0],n+3,e.start[1]),s.add(o),o.position.set(0,3,0),i.add(s,r),t.push({key:e.key,ring:s,badge:r,y:n})}return i.update=(e,n)=>{for(const s of t){const r=n===null;s.ring.visible=s.badge.visible=r,s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.y=s.y+3.2+Math.sin(e*2)*.25}},i}function m1(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#facc15",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,64);const n=new $n(t);return n.colorSpace=Xe,n}function g1(){const i=new it,t=new he(new pn(.7,1.4,4).rotateX(Math.PI),new tn({color:"#facc15"})),e=new he(new Rt(.5,.5,30,10,1,!0),new tn({color:"#fde047",transparent:!0,opacity:.22,side:$e,depthWrite:!1}));return e.position.y=15,i.add(t,e),i.place=(n,s,r,o)=>{if(i.visible=r,!r)return;const a=te(n,s);i.position.set(n,a+4+Math.sin(o*3)*.3,s),t.rotation.y=o*2,e.position.y=11},i}function _1(){const i=new it,t=ui("#f97316",{emissive:"#c2410c",emissiveIntensity:.5,flatShading:!0}),e=ui("#4f46e5",{emissive:"#312e81",emissiveIntensity:.4}),n=new it,s=ip.map(([r,o])=>{const a=te(r,o),c=Rn(new Rt(.08,.1,1.4,6),ui("#71717a"));c.position.set(r,a+.7,o);const l=Rn(new Lh(.45,.16,60,8,2,3),t);l.position.set(r,a+2,o);const h=Rn(new Et(.8,.8,.8),e);return h.position.set(r,a+2,o),h.visible=!1,n.add(c),i.add(l,h),{knot:l,cube:h,y:a}});return i.add(Kt(n)),i.update=(r,o,a)=>{s.forEach((c,l)=>{const h=o.has(l);c.knot.visible=!h,c.cube.visible=h,c.knot.rotation.set(r*1.7+l,r*2.3,0);const u=a&&!h?1.25+Math.sin(r*6)*.12:1;c.knot.scale.setScalar(u),c.cube.rotation.y=r*.8,c.knot.position.y=c.y+2+Math.sin(r*2+l)*.15})},i}function x1(){const i=new it,t=Rn(new Et(.75,.55,.75),ui("#d6a565")),e=Rn(new Et(.77,.08,.2),ui("#4f46e5"));e.position.y=.24;const n=Rn(new Et(.5,.06,.5),ui("#a5b4fc"));return n.position.y=.31,i.add(t,e,n),Kt(i)}function v1(){const i=new it,t=Ks(),e=ui("#fef3c7",{emissive:"#ffd27a",emissiveIntensity:1}),n=[];for(let s=60;s<Zt.z0-4;s+=34)for(const r of[-1,1]){const o=r*8.2,a=te(o,s),c=Rn(new Rt(.09,.12,4,6),ui("#3f3f46"));c.position.set(o,a+2,s);const l=Rn(new ie(.32,10,8),e,!1);l.position.set(o,a+4.1,s);const h=new js(new Ss({map:t,color:"#ffd27a",transparent:!0,opacity:0,depthWrite:!1,blending:Ni}));h.scale.setScalar(5),h.position.copy(l.position),n.push(h),i.add(c,l,h)}return Kt(i),i.setNight=s=>{e.emissiveIntensity=s*1.8;for(const r of n)r.material.opacity=s*.75,r.visible=s>.01},i}const Vu=[0,-8],y1=[18,384],vo=[[-120,320],[-80,260],[-40,360],[-20,240],[20,300],[60,340],[100,280]],M1=[-100,468],S1=[-100,447],rl=[-60,649],Lr=[0,1,2,3,4,5].map(i=>[-76+i*3,640]),b1=[-68,631.5],Fa=[-55,634],ch=[2.5,450],w1=[30,yi+12.5],E1=[30,yi+15.5],T1=[An.x,412],A1=[An.x,An.z1+5],hs=[[-12,589],[-7,580],[8,580],[9,599],[-2,600]],lh=[-9,594.5],rp=[-22,768],wr=[62,784],R1=[Zt.x,470],Ya=[0,586],Dr=[0,545],Ji=[{key:"creation",no:0,emoji:"✨",title:"처음 이레",motif:"창세기 1장",time:"night",start:Vu,intro:"아무것도 없는 깜깜한 밤. 분수 앞에서 E를 일곱 번 눌러 하루씩 채워 보세요.",outro:"보기에 참 좋았어요. 일곱째 날에는 모두 쉬었어요.",steps:[{targets:[0,1,2,3,4,5,6].map(()=>Vu),reach:3,act:"✨ 다음 날",hint:"분수 앞에서 하루씩 채워요",each:"create",effect:"rest"}]},{key:"noah",no:1,emoji:"🌈",title:"노아의 방주",motif:"창세기 6~9장",time:"any",start:y1,intro:"하늘이 어두워지고 비가 오기 시작해요. 섬 곳곳의 동물을 한 쌍씩 찾아 서쪽 바닷가의 큰 배로 데려가요.",outro:"비가 그치고 하늘에 무지개가 떴어요. 다시는 물로 땅을 덮지 않겠다는 약속이에요.",steps:[{targets:vo,reach:3.5,hint:"동물을 한 쌍씩 찾아요",each:"gather"},{targets:[S1],reach:4,act:"🚪 방주에 태우기",hint:"서쪽 바닷가의 방주로 데려가요",effect:"rainbow"}]},{key:"sea",no:2,emoji:"🌊",title:"홍해를 건너다",motif:"출애굽기 14장",time:"any",start:[An.x,394],intro:"앞은 바다, 뒤로는 쫓아오는 사람들. 바닷가 끝에서 지팡이를 높이 들어 보세요.",outro:"모두 마른 땅을 밟고 건넜어요. 뒤에서 바다가 다시 닫혀요.",steps:[{targets:[T1],reach:3,act:"🪄 지팡이 들기",hint:"바닷가 끝에서 지팡이를 들어요",effect:"sea-open"},{targets:[A1],reach:4,hint:"갈라진 바닷길로 건너편 마을까지",effect:"sea-close"}]},{key:"cana",no:3,emoji:"🫙",title:"가나의 혼인잔치",motif:"요한복음 2장",time:"any",start:[-52,645],intro:"연못가에서 혼례 잔치가 한창인데 마실 것이 떨어졌어요. 연못에서 물을 길어 돌항아리 여섯 개를 채워요.",outro:'잔치를 맡은 이가 놀라요. "가장 좋은 것을 이제야 내놓다니!"',steps:[{targets:[rl],reach:2.6,act:"🪣 물 긷기",hint:"연못에서 물을 길어요",effect:"draw"},{targets:Lr.slice(0,2),reach:1.9,act:"🫙 물 붓기",hint:"항아리에 물을 부어요",each:"pour"},{targets:[rl],reach:2.6,act:"🪣 물 긷기",hint:"연못에서 물을 더 길어요",effect:"draw"},{targets:Lr.slice(2,4),reach:1.9,act:"🫙 물 붓기",hint:"항아리에 물을 부어요",each:"pour"},{targets:[rl],reach:2.6,act:"🪣 물 긷기",hint:"마지막으로 물을 길어요",effect:"draw"},{targets:Lr.slice(4,6),reach:1.9,act:"🫙 물 붓기",hint:"항아리를 가득 채워요",each:"pour",effect:"wine"},{targets:[Fa],reach:2.8,act:"🍷 맛보게 하기",hint:"잔치를 맡은 이에게 한 잔 떠다 줘요",effect:"wedding"}]},{key:"bread",no:4,emoji:"🍞",title:"오병이어",motif:"요한복음 6장",time:"any",start:[-6,584],intro:"마당에 배고픈 이웃이 가득해요. 꼬마 별이가 도시락을 내밀어요. 떡 다섯 개와 물고기 두 마리.",outro:"모두 배불리 먹고도 열두 바구니가 남았어요.",steps:[{targets:hs,reach:2.6,act:"🍞 나누기",hint:"돗자리마다 떡과 물고기를 나눠요",each:"share"},{targets:[lh],reach:3,act:"🧺 남은 것 모으기",hint:"별이에게 돌아가 남은 것을 모아요",effect:"baskets"}]},{key:"samaritan",no:5,emoji:"🫏",title:"선한 사마리아인",motif:"누가복음 10장",time:"dusk",start:[-8,386],intro:"해 질 녘 돌다리 위에 다친 나그네가 쓰러져 있어요. 먼저 지나간 두 사람은 못 본 척 건너갔어요. 나귀와 함께 가 볼까요?",outro:'주막 주인에게 엽전 두 닢을 맡겼어요. "모자라면 돌아올 때 더 갚을게요."',steps:[{targets:[ch],reach:2.8,act:"🩹 상처 싸매기",hint:"돌다리 위 나그네에게 가요",effect:"bandage"},{targets:[ch],reach:2.8,act:"🫏 나귀에 태우기",hint:"나그네를 나귀에 태워요",effect:"mount"},{targets:[w1],reach:2.8,act:"🪙 주막에 맡기기",hint:"천천히 걸어 대문 안 주막까지",effect:"inn"}]},{key:"sheep",no:6,emoji:"🐑",title:"잃은 양 한 마리",motif:"누가복음 15장",time:"night",start:[-7,744],intro:"우리에 양이 아흔아홉 마리. 한 마리가 보이지 않아요. 등불을 들고 울음소리를 따라가 보세요.",outro:"한 마리를 찾았어요. 온 마을이 함께 기뻐해요.",steps:[{targets:[wr],reach:3,hidden:!0,hint:"메에 소리가 커지는 쪽으로",effect:"carry"},{targets:[rp],reach:4.5,hint:"양을 안고 우리로 돌아가요",effect:"fold"}]},{key:"home",no:7,emoji:"🏮",title:"돌아온 아들",motif:"누가복음 15장",time:"before-dawn",start:[-3,300],intro:"멀리 떠났던 아들이 집으로 돌아가요. 무슨 말을 해야 할지 몰라 걸음이 무거워요.",outro:"아버지는 아무것도 묻지 않고 잔치를 열었어요.",steps:[{targets:[R1],reach:6,hint:"돌다리를 건너 집으로",effect:"father-run"},{targets:["father"],reach:2.6,hint:"아버지가 달려와요",effect:"embrace"},{targets:[Ya],reach:4,hint:"아버지와 함께 마당으로",effect:"feast"}]}],C1=[14.6,598],Er=[13,592.4],Oa=[[15.1,1.5,590.6],[11.2,3,591.2],[13.2,4.6,593.6]],vr=[26,602.4],Gs=[[12.5,602.6],[16,602.9],[19.5,602.6],[31.5,602.8]],hh=[-127.5,668],ds=[-240,668],fh=[-172,668],fo=[163,668],P1=[235,668],Gh=[[410,671.5],[420,664.5],[430,671.5]],op=[436,668],uo=[72,680],Pi=[{key:"zacchaeus",no:9,emoji:"🌳",title:"삭개오",motif:"누가복음 19장",time:"dusk",extra:!0,start:[15,578],intro:"귀한 손님이 등불 행렬과 함께 마을을 지나간대요. 키 작은 삭개오도 꼭 보고 싶어요.",outro:"가진 것을 나누고, 속여 받은 것은 네 배로 갚았어요. 온 집에 웃음이 돌아왔어요.",steps:[{targets:[C1],reach:2.4,hint:"구경꾼들 뒤로 가 봐요",effect:"blocked"},{targets:[Er,Er,Er],reach:4,act:"🌳 가지 딛고 오르기",hint:"느티나무에 올라가요",each:"climb",effect:"see"},{targets:[Er],reach:4,act:"👇 내려가기",hint:"행렬이 나무 아래 멈췄어요",effect:"down"},{targets:[vr],reach:2.8,act:"🚪 집으로 모시기",hint:"손님을 집으로 모셔요",effect:"welcome"},{targets:Gs,reach:2,act:"🪙 네 배로 갚기",hint:"이웃에게 엽전을 돌려줘요",each:"repay",effect:"fourfold"}]},{key:"water",no:10,emoji:"🌊",title:"물 위를 걷다",motif:"마태복음 14장",time:"night",extra:!0,start:[-116,668],intro:"바람 부는 밤, 배를 타고 호수로 나가요. 저 멀리 물 위에 빛이 보여요.",outro:"바람이 멎고 물결이 잔잔해졌어요. 모두 무사히 뭍으로 돌아왔어요.",steps:[{targets:[hh],reach:3,act:"⛵ 배에 타기",hint:"서쪽 바닷가의 배로 가요",effect:"sail"},{targets:[ds],reach:4,hint:"불빛을 바라보며 물 위를 걸어요",effect:"calm",zone:"water"},{targets:[fh],reach:5,act:"⛵ 배에 오르기",hint:"바람이 멎었어요. 함께 배로 돌아가요",effect:"ashore",zone:"water"}]},{key:"jonah",no:11,emoji:"🐋",title:"요나와 큰 물고기",motif:"요나 1~3장",time:"any",extra:!0,start:[150,668],intro:"가라는 곳 말고 반대쪽으로 가는 배를 탔어요. 그런데 하늘이 심상치 않아요.",outro:"도시 사람들이 귀를 기울이고 마음을 돌이켰어요. 멀리 돌아왔지만 늦지 않았어요.",steps:[{targets:[fo],reach:3,act:"⛵ 배에 타기",hint:"동쪽 바닷가의 배로 가요",effect:"storm"},{targets:[P1],reach:2.6,act:"🐋 물고기 입속으로",hint:"폭풍이 몰아쳐요! 뱃머리로 가요",effect:"swallow",zone:"ship"},{targets:Gh,reach:2.4,act:"🏮 등불 켜기",hint:"깜깜한 뱃속, 하루에 하나씩 등불을 켜요",each:"lamp",effect:"three-days",zone:"belly"},{targets:[op],reach:2.8,act:"🙏 마음 돌이키기",hint:"가장 안쪽 빛으로 가요",effect:"spit",zone:"belly"},{targets:[uo],reach:4,hint:"이번에는 가라는 도시로 걸어가요",effect:"city"}]}],Wh=[...Ji,...Pi],I1=3;function cs(i){return i.extra?"덧붙인 이야기":i.no===0?"여는 장":`${i.no}장`}function Qn(i){return Wh.find(t=>t.key===i)}function Xh(i,t){if(Pi.some(n=>n.key===i))return!0;const e=Ji.findIndex(n=>n.key===i);return Ji.slice(0,e).every(n=>t.includes(n.key))}function uh(i){var t;return((t=Ji.find(e=>!i.includes(e.key)))==null?void 0:t.key)??null}function Ta(i){const t=s=>{const r=s.filter(o=>Xh(o.key,i)&&!i.includes(o.key));return(r.length?r:s).map(o=>o.key)},e=Pi.some(s=>!i.includes(s.key)),n=!e&&uh(i)===null;return new Set([...t(Ji),...e||n?t(Pi):[]])}function L1(i,t,e){return Wh.find(n=>Xh(n.key,e)&&Math.hypot(n.start[0]-i,n.start[1]-t)<I1)??null}function D1(i,t){return{key:i,startedAt:t,step:0,done:new Set}}function Tr(i){return Qn(i.key).steps[i.step]}function U1(i,t,e,n,s){const r=Qn(i.key),o=r.steps[i.step];if(o.act&&!s.act)return null;let a=!1,c;if(o.targets.forEach((u,d)=>{if(a&&o.act||i.done.has(d))return;const f=u==="father"?s.father:u;f&&Math.hypot(f[0]-t,f[1]-e)<o.reach&&(i.done.add(d),a=!0,c=u==="father"?void 0:u)}),!a)return null;const l=o.targets.length;if(i.done.size<l)return{kind:"step",key:i.key,step:i.step,effect:o.each,done:i.done.size,total:l,at:c};if(i.step===r.steps.length-1)return{kind:"done",key:i.key,seconds:n-i.startedAt,effect:o.effect??o.each,at:c};const h={kind:"step",key:i.key,step:i.step,effect:o.effect??o.each,done:l,total:l,at:c};return i.step+=1,i.done=new Set,h}function Gu(i,t,e){const n=Tr(i);let s=null,r=1/0;return n.targets.forEach((o,a)=>{if(i.done.has(a)||o==="father")return;const c=t===void 0||e===void 0?a:Math.hypot(o[0]-t,o[1]-e);c<r&&(s=o,r=c)}),s}function N1(i,t,e){const n=Tr(i);return n.act&&n.targets.some((r,o)=>!i.done.has(o)&&r!=="father"&&Math.hypot(r[0]-t,r[1]-e)<n.reach)?n.act:null}function Wu(i){return Math.min(1,Math.max(0,1-i/120))}const z1=11;function Xu(i,t,e,n=z1){const s=t[0]-i[0],r=t[1]-i[1],o=Math.hypot(s,r),a=1.6;if(o<=a)return i;const c=Math.min(o-a,n*e);return[i[0]+s/o*c,i[1]+r/o*c]}function $u(i,t,e=2.4){const n=[];let s=t;for(const r of i){const o=r[0]-s[0],a=r[1]-s[1],c=Math.hypot(o,a),l=c>e?[s[0]+o/c*e,s[1]+a/c*e]:r;n.push(l),s=l}return n}function Aa(i,t,e){const s=Math.floor(i/e)*e+t*e;return s>i?s:s+e}function ka(i,t){return Math.atan2(i[0]-t[0],i[1]-t[1])}function F1(i,t,e){const n=i-ka(t,e);return Math.abs(Math.atan2(Math.sin(n),Math.cos(n)))}const ap=.78;function O1(i,t,e,n=ap){const s=t>n?i+e/3.2:i-e/1.6;return Math.min(1,Math.max(0,s))}function k1(i){const t=(i%8-4)/2.2;return t<=0||t>=1?0:(Math.floor(i/8)%2?-1:1)*.6*Math.sin(Math.PI*t)}function St(i,t={}){return new qe({color:i,...t})}function ct(i,t,e=!0){const n=new he(i,t);return n.castShadow=e,n.receiveShadow=!0,n}const Io=i=>i*i*(3-2*i);function B1(){const i=new it,t=An.z1-An.z0+8,e=(An.z0+An.z1)/2,n=new it;n.add(ct(new ln(An.half*2+1.5,t).rotateX(-Math.PI/2),St("#cdb98f"),!1)),n.position.set(An.x,Xd+.02,e);for(let f=0;f<18;f++){const m=ct(new ln(An.half*2,.5).rotateX(-Math.PI/2),St("#b59f74"),!1);m.position.set(0,.01,-t/2+(f+.5)*(t/18)),n.add(m)}Kt(n);const s=7,r=new Hr({color:"#1f6fae",transparent:!0,opacity:.82,shininess:90,specular:"#bfe6ff"}),o=new Hr({color:"#4fa3d9",transparent:!0,opacity:.85,shininess:60}),a=[-1,1].map(f=>{const m=new it,x=ct(new Et(3,s,t).translate(0,s/2,0),r,!1),g=ct(new Et(3.1,.25,t).translate(0,s,0),o,!1),p=ct(new Et(.35,.4,t).translate(-f*1.45,s+.05,0),St("#f0f9ff"),!1);return m.add(p),m.add(x,g),Kt(m),m.position.set(An.x+f*(An.half+1.6),Be,e),m}),c=St("#f59e0b"),l=Array.from({length:12},(f,m)=>{const x=ct(new pn(.35,1.1,6).rotateX(Math.PI/2),m%3?c:St("#f472b6"),!1);return a[m%2].add(x),{f:x,z:-t/2+m*37%100/100*t,y:1.5+m%4*1.2,speed:2+m%5}});i.add(n,...a);let h=0,u=0;const d=()=>{const f=Io(u);for(const m of a)m.scale.y=Math.max(.001,f);n.scale.x=Math.max(.001,f),i.visible=u>.002};return d(),i.setOpen=f=>h=f?1:0,i.update=(f,m)=>{if(u!==h&&(u=h>u?Math.min(1,u+m/2.4):Math.max(0,u-m/1.6),d()),!!i.visible)for(const x of l)x.z+=x.speed*m,x.z>t/2&&(x.z=-t/2),x.f.position.set(Math.sin(f+x.y)*.6,x.y,x.z)},i}function cp(){const i=new it,t=ct(new Rt(.42,.3,.4,12,1,!0),St("#a16207",{side:$e}));t.position.y=.2;const e=ct(new qn(.42,.05,6,16).rotateX(Math.PI/2),St("#854d0e"));e.position.y=.4;const n=ct(new ie(.36,10,6,0,Math.PI*2,0,Math.PI/2),St("#fef3c7"));return n.position.y=.3,n.scale.y=.5,i.add(t,e,n),Kt(i,{key:"basket"})}function H1(){const i=cp();return i.scale.setScalar(.8),i}function V1(){const i=new it,t=[],e=[],n=new it;hs.forEach(([o,a],c)=>{const l=te(o,a),h=ct(new Et(3.4,.06,2.4),St("#e3cf98"));h.position.set(o,l+.03,a);const u=ct(new Et(3.5,.05,2.5),St("#b45309"),!1);u.position.set(o,l+.01,a),n.add(u,h);for(const p of[-1,1]){const M=Xn[(c*2+(p>0?1:0))%Xn.length],y=ei(M.kind,M.palette);y.scale.setScalar(.85),y.position.set(o+p*1.05,l-.25,a),y.rotation.y=p>0?-Math.PI/2:Math.PI/2,i.add(y),e.push({c:y,i:c})}const d=new it,f=ct(new Rt(.45,.45,.06,14),St("#fafaf9")),m=ct(new Et(.5,.16,.3),St("#f5f5f4"));m.position.y=.11;const x=ct(new Rt(.4,.4,.05,14),St("#e7e5e4"));x.position.set(.7,0,.2);const g=ct(new pn(.15,.6,6).rotateZ(Math.PI/2),St("#d97706"));g.position.set(.7,.1,.2),d.add(f,m,x,g),Kt(d,{key:"meal"}),d.position.set(o-.2,l+.08,a),d.visible=!1,i.add(d),t.push(d)}),i.add(Kt(n));const s=new it;for(let o=0;o<12;o++){const a=Math.PI*.15+o/11*Math.PI*.7,c=cp(),l=lh[0]-3.2*Math.cos(a)-1.5,h=lh[1]-3.2*Math.sin(a)+1.5;c.position.set(l,te(l,h),h),s.add(c)}Kt(s),s.visible=!1,i.add(s);const r=new Set;return i.setShared=(o,a)=>{t[o].visible=a,a?r.add(o):r.delete(o)},i.setBaskets=o=>s.visible=o,i.update=o=>{e.forEach(({c:a,i:c},l)=>a.animate(o+l*.9,{speed:0,grounded:!0,emote:r.has(c)&&Math.sin(o*.7+l)>.6?1:0,riding:!1,landed:9}))},i}function qu(){const i=new it,t=St("#f5f5f4"),e=St("#3f3f46");for(const[s,r,o,a]of[[0,.75,0,.55],[.3,.8,.3,.38],[-.3,.8,.3,.38],[.28,.78,-.32,.38],[-.28,.78,-.32,.38],[0,1.08,0,.4]]){const c=ct(new ie(a,10,8),t);c.position.set(s,r,o),i.add(c)}const n=ct(new ie(.26,10,8),e);n.position.set(0,.95,.62),n.scale.set(.9,1,1.2);for(const s of[-1,1]){const r=ct(new ie(.1,6,4),e);r.position.set(s*.24,1.02,.56),r.scale.set(1.6,.6,.8),i.add(r)}for(const[s,r]of[[.25,.3],[-.25,.3],[.25,-.3],[-.25,-.3]]){const o=ct(new Rt(.07,.07,.45,6),e);o.position.set(s,.22,r),i.add(o)}return Kt(i,{key:"flock-sheep"}),i.add(n),i}function G1(){const i=new it,[t,e]=rp,n=te(t,e),s=St("#8b5e34"),r=6.5;for(let c=0;c<18;c++){const l=c/18*Math.PI*2;if(c===16)continue;const h=t+Math.cos(l)*r,u=e+Math.sin(l)*r,d=ct(new Rt(.12,.14,1.4,6),s);if(d.position.set(h,te(h,u)+.7,u),i.add(d),c===15)continue;const f=(c+1)%18/18*Math.PI*2,m=t+Math.cos(f)*r,x=e+Math.sin(f)*r;for(const g of[.55,1.05]){const p=ct(new Et(.08,.1,Math.hypot(m-h,x-u)),s);p.position.set((h+m)/2,(te(h,u)+te(m,x))/2+g,(u+x)/2),p.lookAt(m,p.position.y,x),i.add(p)}}Kt(i);const o=[];for(let c=0;c<14;c++){const l=qu(),h=c*2.4,u=1.2+c%4*1.1;l.position.set(t+Math.cos(h)*u,n,e+Math.sin(h)*u),l.rotation.y=h*1.7,l.scale.setScalar(.85+c%3*.08),i.add(l),o.push(l)}const a=qu();return i.add(a),i.lost=a,i.setLostAt=c=>{a.parent!==i&&i.add(a),a.scale.setScalar(1),a.rotation.set(0,c==="hill"?2.2:.4,0);const[l,h]=c==="hill"?wr:[t+2.2,e-1.5];a.position.set(l,te(l,h),h)},i.setLostAt("hill"),i.update=c=>{o.forEach((l,h)=>{l.position.y=n+Math.max(0,Math.sin(c*2+h))*.05,l.children[l.children.length-1].position.y=.95-Math.max(0,Math.sin(c*.8+h*1.3))*.35}),a.parent===i&&(a.rotation.z=Math.sin(c*6)*.04)},i}function $h(){const i=new it,t=ct(new Rt(.03,.03,.9,5),St("#6b4a32"),!1);t.rotation.z=Math.PI/2.6,t.position.set(.25,.3,0);const e=ct(new Rt(.2,.2,.4,10),St("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.2}),!1);e.position.set(.6,.05,0);const n=ct(new Rt(.205,.205,.12,10),St("#2563eb",{emissive:"#1d4ed8",emissiveIntensity:.6}),!1);return n.position.set(.6,.18,0),i.add(t,e,n),Kt(i,{key:"hand-lantern"})}function W1(){const i=ei("hanbok",{top:"#f8fafc",bottom:"#e2e8f0",accent:"#78716c",skin:"#f3d2b5",hair:"#a8a29e"}),t=new it,e=new qe({color:"#18181b",transparent:!0,opacity:.88}),n=new he(new Rt(1,1,.03,24),e);n.position.y=.36;const s=new he(new Rt(.3,.36,.55,16),e);return s.position.y=.66,t.add(n,s),i.head.add(t),i.position.set(Dr[0],te(...Dr),Dr[1]),i.rotation.y=Math.PI,i}function X1(){const i=new it,[t,e]=Ya,n=te(t,e),s=ct(new Et(7,.18,2),St("#9a3412"));s.position.set(t,n+.55,e+4),i.add(s);for(const[a,c]of[[-3.2,-.8],[3.2,-.8],[-3.2,.8],[3.2,.8]]){const l=ct(new Et(.2,.5,.2),St("#7c2d12"));l.position.set(t+a,n+.25,e+4+c),i.add(l)}const r=["#fef3c7","#fecaca","#bbf7d0","#fde68a","#e0e7ff","#fed7aa"];for(let a=0;a<12;a++){const c=ct(new ie(.28,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),St("#fafaf9",{side:$e}));c.position.set(t-3+a%6*1.2,n+.92,e+4+(a<6?-.45:.45));const l=ct(new ie(.22,8,6),St(r[a%r.length]));l.scale.y=.45,l.position.copy(c.position).add(new N(0,-.04,0)),i.add(c,l)}const o=ct(new Rt(.02,.02,9,4).rotateZ(Math.PI/2),St("#57534e"),!1);o.position.set(t,n+3.6,e+4),i.add(o);for(let a=0;a<7;a++){const c=ct(new ie(.25,10,8),St("#dc2626",{emissive:"#f97316",emissiveIntensity:1}),!1);c.scale.y=1.3,c.position.set(t-3.6+a*1.2,n+3.25,e+4),i.add(c)}return Kt(i),i.visible=!1,i}function $1(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#7c3aed",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,64);const n=new $n(t);return n.colorSpace=Xe,n}function q1(){const i=new it,t=Ji.map(e=>{const n=te(...e.start),s=new he(new Xr(1.6,2.2,32).rotateX(-Math.PI/2),new tn({color:"#a78bfa",transparent:!0,opacity:.9,depthWrite:!1}));s.position.set(e.start[0],n+.08,e.start[1]);const r=new he(new Rt(1.6,1.6,8,20,1,!0),new tn({color:"#c4b5fd",transparent:!0,opacity:.2,side:$e,depthWrite:!1}));r.position.y=4,s.add(r);const o=new js(new Ss({map:$1(e.emoji),transparent:!0,depthWrite:!1}));return o.scale.set(2.4,2.4,1),i.add(s,o),{key:e.key,ring:s,badge:o,x:e.start[0],z:e.start[1],y:n}});return i.update=(e,n)=>{for(const s of t){const r=n.has(s.key);s.ring.visible=s.badge.visible=r,r&&(s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.set(s.x,s.y+3.4+Math.sin(e*2)*.25,s.z))}},i}const lp=["cow","sheep","deer","rabbit","dog","hen","duck"],Y1={sheep:"양",cow:"소",hen:"닭",rabbit:"토끼",deer:"사슴",duck:"오리",dog:"강아지",donkey:"나귀"},Yu=new Map;function ja(i){let t=Yu.get(i);return t||(t=new qe({color:i}),Yu.set(i,t)),t}function sn(i,t,e,n,s,r=1,o=1,a=1){const c=new he(new ie(i,12,9),ja(t));return c.position.set(e,n,s),c.scale.set(r,o,a),c.castShadow=!0,c}function co(i,t,e,n,s,r){const o=new he(new Rt(i,i,t,6),ja(e));return o.position.set(n,s,r),o.castShadow=!0,o}const j1={sheep:{body:"#f5f5f4",head:"#3f3f46",leg:"#3f3f46",size:1},cow:{body:"#fafaf9",head:"#fafaf9",leg:"#57534e",size:1.25},hen:{body:"#fafaf9",head:"#fafaf9",leg:"#f59e0b",size:.6,bird:!0},rabbit:{body:"#e7e5e4",head:"#e7e5e4",leg:"#d6d3d1",size:.6},deer:{body:"#b45309",head:"#b45309",leg:"#78350f",size:1.05},duck:{body:"#fde047",head:"#fde047",leg:"#f97316",size:.6,bird:!0},dog:{body:"#d6a76c",head:"#d6a76c",leg:"#b07d45",size:.8},donkey:{body:"#a8a29e",head:"#a8a29e",leg:"#57534e",size:1.2}};function Za(i){const t=new it;t.kind=i;const e=j1[i],n=new it,s=new it,r=[];if(e.bird){n.add(sn(.42,e.body,0,.62,0,1,.9,1.15)),n.add(sn(.2,e.body,0,.75,-.42,.8,1.1,1)),s.add(sn(.26,e.head,0,0,0));const c=new he(new pn(.09,.24,6).rotateX(Math.PI/2),ja(i==="duck"?"#f97316":"#f59e0b"));c.position.set(0,-.03,.27),c.castShadow=!0,i==="duck"&&c.scale.set(1.8,.6,1),s.add(c),i==="hen"&&s.add(sn(.08,"#dc2626",0,.24,.02,.8,1.2,1.6)),s.position.set(0,1.08,.3);for(const l of[-.15,.15])r.push(co(.04,.35,e.leg,l,.18,0))}else{n.add(sn(.55,e.body,0,.78,0,.95,.85,1.3)),s.add(sn(.36,e.head,0,0,0)),s.position.set(0,1.12,.68);for(const[c,l]of[[.28,.38],[-.28,.38],[.28,-.38],[-.28,-.38]])r.push(co(.08,.5,e.leg,c,.25,l));if(i==="sheep"){for(const[c,l,h]of[[.3,.85,.3],[-.3,.85,.3],[.3,.85,-.32],[-.3,.85,-.32],[0,1.1,0]])n.add(sn(.38,"#f5f5f4",c,l,h));s.add(sn(.12,"#3f3f46",.27,.06,-.05,1.6,.6,.8),sn(.12,"#3f3f46",-.27,.06,-.05,1.6,.6,.8))}if(i==="cow"){n.add(sn(.22,"#292524",.36,.92,.1,.5,1,1.2),sn(.2,"#292524",-.3,.8,-.3,.5,1,1)),s.add(sn(.2,"#fda4af",0,-.12,.28,1.3,.8,.8));for(const c of[-1,1]){const l=new he(new pn(.06,.22,6),ja("#fef3c7"));l.position.set(c*.22,.32,-.05),l.rotation.z=-c*.5,l.castShadow=!0,s.add(l)}}if(i==="rabbit"){for(const c of[-1,1])s.add(sn(.09,"#e7e5e4",c*.12,.42,-.05,.9,3.2,.7));n.add(sn(.14,"#fafaf9",0,.85,-.68))}if(i==="deer"){for(const c of[-1,1]){const l=co(.03,.45,"#78350f",c*.18,.45,-.05);l.rotation.z=-c*.35;const h=co(.025,.2,"#78350f",c*.3,.6,.05);h.rotation.x=.6,s.add(l,h)}for(const[c,l]of[[.25,.1],[-.2,-.2],[.1,-.4],[-.3,.25]])n.add(sn(.06,"#fef3c7",c,1.18,l))}if(i==="dog"){for(const l of[-1,1])s.add(sn(.12,"#92400e",l*.3,.02,-.02,.6,1.5,.9));s.add(sn(.08,"#18181b",0,-.02,.36));const c=co(.05,.4,e.body,0,1.05,-.75);c.rotation.x=-.6,n.add(c)}if(i==="donkey"){for(const c of[-1,1])s.add(sn(.08,"#78716c",c*.14,.45,-.08,.9,3,.7));s.add(sn(.2,"#d6d3d1",0,-.1,.3,1.1,.8,.9)),n.add(sn(.12,"#44403c",0,1.25,.25,.6,.8,2.6))}if(i!=="sheep")for(const c of[-1,1])s.add(sn(.05,"#18181b",c*.16,.08,.3))}if(e.bird)for(const c of[-1,1])s.add(sn(.04,"#18181b",c*.13,.06,.2));Kt(n,{key:`${i}|body`}),Kt(s,{key:`${i}|head`}),n.add(s);const o=new it;o.add(n,...r),t.add(o),t.scale.setScalar(e.size);const a=Math.random()*6;return t.animate=(c,l)=>{if(o.visible=!ep(t),!o.visible)return;const h=Math.min(1,l);n.position.y=Math.abs(Math.sin(c*9+a))*.08*h+Math.sin(c*1.5+a)*.015,s.rotation.x=Math.sin(c*.9+a)*.12*(1-h),r.forEach((u,d)=>u.rotation.x=Math.sin(c*9+a+(d%2?Math.PI:0)+(d>1?Math.PI:0))*.5*h)},t}function Z1(i){const t=new it;return t.animals=[Za(i),Za(i)],t.animals[0].position.x=-.65,t.animals[1].position.set(.65,0,-.35),t.add(...t.animals),t}const Ar=(i,t,e=0,n=0)=>i.animate(t,{speed:n,grounded:!0,emote:e,riding:!1,landed:9});function Ba(i,t){const e=new js(new Ss({map:Ks(),color:i,transparent:!0,depthWrite:!1,blending:Ni}));return e.scale.set(t,t,1),e}function K1(i,t,e){const n=document.createElement("canvas");n.width=128,n.height=256;const s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,128,256),s.strokeStyle="#b91c1c",s.lineWidth=12,s.strokeRect(6,6,116,244),s.fillStyle=e,s.font='bold 76px "Pretendard", "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",[...i].forEach((o,a,c)=>s.fillText(o,64,128+(a-(c.length-1)/2)*92));const r=new $n(n);return r.colorSpace=Xe,r}function J1(){const i=new it,t=te(0,0),e=[],n=()=>{const U=new it;return U.visible=!1,e.push(U),i.add(U),U},s=(U,z,H,X,F,k=1)=>(z.position.set(H,X,F),z.userData.s=k,z.scale.setScalar(k),U.add(z),z),r=n(),o=new it;o.add(Ba("#fff7d6",9),ct(new ie(.55,16,12),new tn({color:"#fffbeb"}),!1)),s(r,o,0,t+9,0);const a=n(),c=new it;for(let U=0;U<4;U++){const z=U/4*Math.PI*2+.4,H=new it;for(const[X,F,k,B]of[[0,0,0,1.3],[1.2,-.2,.2,.95],[-1.2,-.25,-.1,.9],[.3,.5,-.4,.85]]){const Z=ct(new ie(B,12,9),St("#ffffff",{emissive:"#e0f2fe",emissiveIntensity:.35}),!1);Z.position.set(X,F,k),H.add(Z)}H.position.set(Math.cos(z)*9,0,Math.sin(z)*9),c.add(H)}Kt(c),s(a,c,0,t+12.5,0);const l=ct(new Rt(.25,1.3,3.6,18,1,!0),new qe({color:"#7dd3fc",transparent:!0,opacity:.55,side:$e,depthWrite:!1}),!1);s(a,l,0,t+2.6,0);const h=n(),u=Ce.map(U=>Math.atan2(U.door[1],U.door[0])),d=U=>u.some(z=>Math.abs(Math.atan2(Math.sin(U-z),Math.cos(U-z)))<.22)||Math.abs(Math.atan2(Math.sin(U-Math.PI/2),Math.cos(U-Math.PI/2)))<.2,f=["#f472b6","#facc15","#a78bfa","#fb7185","#ffffff","#fb923c"];for(let U=0;U<40;U++){const z=U/40*Math.PI*2;if(d(z))continue;const H=U%3===0?14.6:13.4+U%2*.9,X=Math.cos(z)*H,F=Math.sin(z)*H,k=new it;if(U%3===0){const B=ct(new Rt(.12,.16,1.2,6),St("#8b5e34"));B.position.y=.6;const Z=ct(new ie(.85,10,8),St(U%2?"#4ade80":"#22c55e"));Z.position.y=1.6,k.add(B,Z)}else{const B=ct(new Rt(.03,.03,.5,4),St("#16a34a"),!1);B.position.y=.25;const Z=ct(new ie(.2,8,6),St(f[U%f.length]),!1);Z.position.y=.55,k.add(B,Z)}Kt(k,{key:`day3|${U%3===0?`tree${U%2}`:`flower${U%f.length}`}`}),s(h,k,X,te(X,F),F,U%3===0?1:1.3)}const m=n(),x=new it,g=new it;g.add(ct(new ie(1.2,16,12),new tn({color:"#fbbf24"}),!1),Ba("#fde68a",6)),g.position.x=7;const p=new it;p.add(ct(new ie(.85,16,12),new tn({color:"#e0e7ff"}),!1),Ba("#c7d2fe",3.5)),p.position.x=-7,x.add(g,p),s(m,x,0,t+14,0);const M=n(),y=[];for(let U=0;U<3;U++){const z=ct(new pn(.22,.8,6).rotateZ(-Math.PI/2),St(["#f97316","#38bdf8","#facc15"][U]));s(M,z,0,t+1,0),y.push(z)}const _=[];for(let U=0;U<6;U++){const z=new it;z.add(ct(new ie(.22,8,6),St("#fafaf9"),!1));for(const H of[-1,1]){const X=ct(new Et(.6,.04,.26),St("#f5f5f4"),!1);X.position.x=H*.35,z.add(X)}s(M,z,0,t+8,0),_.push(z)}const E=n(),v=[],A=["cow","sheep","rabbit","deer","dog","hen","duck","donkey"];A.forEach((U,z)=>{const H=-Math.PI/2+.75+z/(A.length-1)*(Math.PI*2-1.5),X=Math.cos(H)*7.6,F=Math.sin(H)*7.6,k=Za(U);k.rotation.y=Math.atan2(-X,-F)+Math.PI,s(E,k,X,te(X,F),F,k.scale.x),v.push(k)});const I=n(),w=ct(new Xr(5.4,6.2,48).rotateX(-Math.PI/2),new tn({color:"#fcd34d",transparent:!0,opacity:.5,depthWrite:!1}),!1);s(I,w,0,t+.06,0);const b=new Array(7).fill(-99);let D=0;return i.setDay=(U,z=!1)=>{e.forEach((H,X)=>{const F=X<U;F&&!H.visible&&(b[X]=z?-99:D),H.visible=F}),o.visible=U<4},i.update=U=>{D=U,e.forEach((z,H)=>{if(!z.visible)return;const X=Io(Math.min(1,(U-b[H])/1.4));z.children.forEach((F,k)=>F.scale.setScalar(Math.max(.001,(F.userData.s??1)*Io(Math.min(1,Math.max(0,X*1.6-k/Math.max(1,z.children.length)*.6))))))}),c.rotation.y=U*.05,l.scale.y=(l.userData.s??1)*(.9+Math.sin(U*5)*.08)*Math.min(1,l.scale.x),x.rotation.z=U*.25,y.forEach((z,H)=>{const X=(U*.45+H/3)%1*Math.PI,F=H*2.1+Math.floor(U*.45+H/3)*1.3;z.position.set(Math.cos(F)*(Math.cos(X)*2.4),t+.9+Math.sin(X)*1.6,Math.sin(F)*(Math.cos(X)*2.4)),z.rotation.set(0,-F,Math.cos(X)*.9)}),_.forEach((z,H)=>{const X=U*.5+H/_.length*Math.PI*2;z.position.set(Math.cos(X)*10,t+8+Math.sin(U+H)*.6,Math.sin(X)*10),z.rotation.y=-X,z.children[1].rotation.z=Math.sin(U*10+H)*.5,z.children[2].rotation.z=-Math.sin(U*10+H)*.5}),v.forEach(z=>z.animate(U,0)),w.material.opacity=.35+Math.sin(U*1.5)*.15},i.setDay(0),i}function Q1(){const i=new it,[t,e]=M1,n=new it,s=St("#7c4a26"),r=ct(new Et(20,1.4,6.4),St("#5b3418"));r.position.y=.4;const o=ct(new Et(22,1.6,7.6),s);o.position.y=1.9;const a=ct(new Et(22.2,.35,7.8),St("#a16207"));a.position.y=2.85;const c=ct(new Et(11,2.6,3.6),St("#b45309"));c.position.set(0,4.1,1.6);const l=ct(ac(6.6,2.6,1.6),St("#57534e",{side:$e}));l.position.set(0,5.4,1.6);const h=ct(new Et(8,.7,.05),St("#292524"),!1);h.position.set(0,4.4,-.22),n.add(r,o,a,c,l,h),Kt(n),n.position.set(t,Be-.3,e),i.add(n);const u=Be-.3+2.7,d=e-17,f=te(t,d),m=Math.hypot(e-3.8-d,u-f),x=ct(new Et(2.6,.2,m),St("#a16207"));x.position.set(t,(u+f)/2,(e-3.8+d)/2),x.rotation.x=-Math.atan2(u-f,e-3.8-d),i.add(x),i.pairs=lp.map(U=>Z1(U)),i.add(...i.pairs),i.deck=U=>new N(t-8.4+U*2.8,u,e-1.8),i.resetPair=(U,z)=>{const H=i.pairs[U];if(z)H.position.copy(i.deck(U)),H.rotation.y=Math.PI;else{const[X,F]=vo[U];H.position.set(X,te(X,F),F),H.rotation.y=U*1.3}},i.pairs.forEach((U,z)=>i.resetPair(z,!1));const g=900,p=new Float32Array(g*6),M=(U,z)=>U+Math.random()*(z-U);for(let U=0;U<g;U++){const z=M(-35,35),H=M(0,30),X=M(-35,35);p.set([z,H,X,z+.05,H-.9,X],U*6)}const y=new on;y.setAttribute("position",new En(p,3));const _=new Sd(y,new Rh({color:"#c7d2fe",transparent:!0,opacity:.55}));_.frustumCulled=!1,_.visible=!1,i.add(_);const E=new it,v=["#ef4444","#f97316","#facc15","#22c55e","#3b82f6","#6366f1","#a855f7"],A=v.map(U=>new tn({color:U,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));v.forEach((U,z)=>{const H=new he(new qn(62-z*1.5,.75,6,96,Math.PI),A[z]);E.add(H)}),E.position.set(0,Be-8,500),E.visible=!1,i.add(E);let I=-99;const w=new it;w.add(ct(new ie(.35,10,8),St("#ffffff"),!1));const b=ct(new Et(.05,.05,.5),St("#65a30d"),!1);b.position.set(0,-.05,.45),w.add(b);for(const U of[-1,1]){const z=ct(new Et(.9,.05,.35),St("#fafaf9"),!1);z.position.x=U*.5,w.add(z)}w.visible=!1,i.add(w);let D=0;return i.setRain=U=>_.visible=U,i.setRainbow=(U,z=!1)=>{E.visible=w.visible=U,I=z?-99:D},i.update=(U,z,H)=>{if(D=U,n.rotation.z=Math.sin(U*.6)*.012,n.position.y=Be-.3+Math.sin(U*.8)*.06,_.visible){_.position.set(H.x,H.y-6,H.z);const X=y.attributes.position,F=X.array,k=26*Math.min(z,.1);for(let B=0;B<g;B++){let Z=F[B*6+1]-k;Z<0&&(Z+=30),F[B*6+1]=Z,F[B*6+4]=Z-.9}X.needsUpdate=!0}if(E.visible){const X=Io(Math.min(1,(U-I)/3));A.forEach(k=>k.opacity=.42*X);const F=U*.6;w.position.set(t+Math.cos(F)*7,u+7+Math.sin(U*1.3)*.5,e+Math.sin(F)*7),w.rotation.y=-F,w.children[2].rotation.z=Math.sin(U*9)*.5,w.children[3].rotation.z=-Math.sin(U*9)*.5}},i}function tS(){const i=[[0,0],[.38,0],[.55,.25],[.62,.7],[.55,1.15],[.4,1.35],[.44,1.48],[.4,1.5]].map(([n,s])=>new dt(n,s)),t=new it;t.add(ct(new tc(i,16),St("#a8a29e")));const e=ct(new qn(.6,.04,6,18).rotateX(Math.PI/2),St("#78716c"),!1);return e.position.y=.85,t.add(e),Kt(t,{key:"stone-jar"}),t.surface=ct(new zi(.38,16).rotateX(-Math.PI/2),new qe({color:"#60a5fa"}),!1),t.surface.position.y=1.4,t.surface.visible=!1,t.add(t.surface),t}function eS(){const i=new it;i.add(ct(new Rt(.28,.22,.4,10),St("#92400e")));const t=ct(new zi(.25,10).rotateX(-Math.PI/2),St("#60a5fa"),!1);t.position.y=.17;const e=ct(new qn(.27,.02,4,12,Math.PI),St("#57534e"),!1);return e.position.y=.2,i.add(t,e),Kt(i,{key:"bucket"})}function hp(){const i=new it;i.add(ct(new Rt(.14,.09,.2,10),St("#f5f5f4")));const t=ct(new zi(.12,10).rotateX(-Math.PI/2),St("#9f1239"),!1);return t.position.y=.09,i.add(t),Kt(i,{key:"cup"})}function nS(){const i=new it,t=Lr.map(([_,E])=>{const v=tS();return v.position.set(_,te(_,E),E+1),i.add(v),v}),e=new qe({color:"#60a5fa"}),n=new qe({color:"#881337"});t.forEach(_=>_.surface.material=e);const[s,r]=b1,o=te(s,r),a=new it;for(const[_,E]of[[-1.1,"#dc2626"],[1.1,"#1d4ed8"]]){const v=ct(new Et(2.2,.7,1.4),St(E));v.position.set(_,.35,0),a.add(v)}const c=ct(new Et(4.6,.12,1.6),St("#7c2d12"));c.position.y=.76,a.add(c);for(const[_,E]of[[-1.9,"#ef4444"],[1.9,"#3b82f6"]]){const v=ct(new Rt(.08,.08,.6,8),St(E),!1);v.position.set(_,1.12,-.4);const A=Ba("#fdba74",.9);A.position.set(_,1.55,-.4),a.add(v,A)}const l=new it,h=["#b91c1c","#fbbf24","#fef3c7","#16a34a","#f97316"];for(let _=0;_<5;_++){const E=ct(new Rt(.28,.2,.18,10),St("#f5f5f4"));E.position.set(-1.4+_*.7,.92,.15);const v=ct(new pn(.22,.35,8),St(h[_]));v.position.set(-1.4+_*.7,1.15,.15),l.add(E,v)}for(const _ of[-.5,.5]){const E=hp();E.position.set(_,.92,-.35),l.add(E)}Kt(a),Kt(l),l.visible=!1,a.add(l),a.position.set(s,o,r),i.add(a);const u={top:"#15803d",bottom:"#dc2626",accent:"#facc15",skin:"#f6d7bf",hair:"#1f2937"},d={top:"#1e40af",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#f1cfb1",hair:"#111827"},f=ei("hanbok",u),m=ei("hanbok",d);f.position.set(s-.9,o,r-1.6),m.position.set(s+.9,o,r-1.6),(_=>{for(const E of[-1,1]){const v=ct(new zi(.09,10),new tn({color:"#ef4444"}),!1);v.position.set(E*.2,.05,.43),_.head.add(v)}})(f);const g=[2,5,7].map((_,E)=>{const v=Xn[_%Xn.length],A=ei(v.kind,v.palette);return A.position.set(s-3.4+E*3.4+0,o,r+(E===1?-3.2:1.6)),A.rotation.y=E===1?0:Math.PI,E!==1&&(A.position.x=s+(E===0?-3.2:3.2)),A}),p=Xn[3%Xn.length],M=ei(p.kind,p.palette);M.position.set(Fa[0]+.8,te(...Fa),Fa[1]),M.rotation.y=-Math.PI/2,i.add(f,m,M,...g);let y=!1;return i.setFilled=(_,E)=>t[_].surface.visible=E,i.setWine=_=>t.forEach(E=>E.surface.material=_?n:e),i.setFeast=_=>{y=_,l.visible=_},i.update=_=>{Ar(f,_,y&&Math.sin(_*.6)>.4?2:0),Ar(m,_+1,y&&Math.sin(_*.6+1)>.4?2:0),Ar(M,_+2,y&&Math.sin(_*.8)>.7?1:0),g.forEach((E,v)=>Ar(E,_+v*1.7,y&&Math.sin(_*.7+v*2)>.5?1:0))},i}function iS(){const i=new it,t=Xn[1%Xn.length],e=ei("hanbok",{...t.palette,top:"#d6d3d1",bottom:"#a8a29e"}),n=ct(new qn(.42,.07,6,18).rotateX(Math.PI/2),St("#ffffff"),!1);n.position.y=.12,e.head.add(n),i.add(e),i.donkey=Za("donkey");const s=ct(new Et(.9,.18,1),St("#b91c1c"));s.position.y=1.32,i.donkey.add(s),i.add(i.donkey);const r=[0,4].map(p=>{const M=Xn[p%Xn.length],y=ei(M.kind,M.palette);return y.visible=!1,i.add(y),y});let o=-99;const[a,c]=E1,l=te(a,c),h=ct(new Rt(.08,.1,4.6,6),St("#6b4a32"));h.position.set(a+4.5,l+2.3,c);const u=ct(new ln(1.1,2.2),new qe({map:K1("주막","#fafaf9","#1c1917"),side:$e}),!1);u.position.set(a+4.5+.65,l+3.3,c),u.rotation.y=Math.PI/2;const d=ct(new Et(3.2,.45,2),St("#a16207"));d.position.set(a-5,l+.22,c-1.5),i.add(h,u,d);const f=Xn[6%Xn.length],m=ei(f.kind==="robot"?"hanbok":f.kind,{...f.palette,top:"#fef3c7",bottom:"#78716c"});m.position.set(a,l,c),m.rotation.y=Math.PI,i.add(m);let x="lying",g=0;return i.setStage=p=>{if(x=p,n.visible=p!=="lying",e.rotation.set(0,0,0),p==="lying"||p==="bandaged"){const[M,y]=ch,_=te(M,y);e.position.set(M,_+(p==="lying"?.35:-.25),y),p==="lying"?e.rotation.set(-Math.PI/2,0,.3):e.rotation.y=-.6}p==="inn"&&(e.position.set(d.position.x,l+.1,d.position.z),e.rotation.y=Math.PI,i.donkey.position.set(h.position.x+1.2,l,c+1.5),i.donkey.rotation.y=-Math.PI/2,g=1),i.donkey.visible=p==="riding"||p==="inn"},i.startPassers=()=>o=-1,i.setStage("lying"),i.update=(p,M,y,_)=>{o===-1&&(o=p),r.forEach((E,v)=>{const A=(p-o-v*1.2)/13;if(E.visible=A>0&&A<1,!E.visible)return;const I=444+A*86;E.position.set(-4+v*.8,te(-4,I),I),E.rotation.y=0,Ar(E,p,0,4)}),M&&x!=="inn"?(i.donkey.visible=!0,i.donkey.position.set(M[0],te(M[0],M[1]),M[1]),i.donkey.rotation.y=y,i.donkey.animate(p,_)):i.donkey.animate(p,0),x==="riding"&&(e.position.copy(i.donkey.position).add(new N(0,1.05,0)),e.rotation.set(0,i.donkey.rotation.y,0)),e.animate(p,{speed:0,grounded:!0,emote:g&&Math.sin(p*.7)>.6?1:0,riding:x==="riding"||x==="bandaged"||x==="inn",landed:9}),Ar(m,p+3,x==="inn"&&Math.sin(p*.5)>.7?1:0)},i}const Lo=(i,t,e=0,n=0)=>i.animate(t,{speed:n,grounded:!0,emote:e,riding:!1,landed:9});function Do(i){const t=Xn[i%6];return ei(t.kind,t.palette)}function Ws(i,t,e=1){const n=new js(new Ss({map:Ks(),color:i,transparent:!0,opacity:e,depthWrite:!1,blending:Ni}));return n.scale.set(t,t,1),n}const sS=new Hr({color:"#3a7ba6",emissive:"#143a57",shininess:70,specular:"#9fc7e6"}),rS=new qe({color:"#e0f2fe",emissive:"#5b7f97"});function fp(i){const t=new it,e=ct(new ie(1,16,10),sS,!1);e.scale.set(1.5*i,.95*i,4.6*i);const n=ct(new ie(1,12,6),rS,!1);return n.scale.set(.34*i,.13*i,2.3*i),n.position.set(.25*i,.88*i,0),t.add(e,n),t}const ju=606.6;function oS(){const i=new it,[t,e]=[13,590],n=te(t,e),s=St("#8a6748");for(const[M,y,_]of Oa){const E=M-t,v=_-e,A=Math.hypot(E,v)+.5,I=ct(new Rt(.3,.42,A,7).rotateX(Math.PI/2).translate(0,0,A/2),s);I.position.set(t,n+y-.42,e),I.rotation.y=Math.atan2(E,v);const w=ct(new Rt(.75,.6,.24,9),St("#a17c56"));w.position.set(M,n+y-.12,_),i.add(I,w)}Kt(i);const r=new it,a=[...Gs.slice(0,3),[14.3,601.4],[22,603.2],[Gs[3][0],Gs[3][1]]].map(([M,y],_)=>{const E=Do(_);return E.scale.setScalar(1.25),E.position.set(M,te(M,y),y),r.add(E),E}),c=Array.from({length:6},(M,y)=>{const _=Do(y+2),E=$h();return E.position.set(.35,.85,.2),_.add(E),r.add(_),{c:_,stop:9.5+Math.floor(y/2)*5+y%2*1.2,z:ju+(y%2?1.3:-.7)}}),l=new it,h=Ws("#fff3c4",5.5);h.position.y=2;const u=Ws("#fbbf24",13,.45);u.position.y=2.2,l.add(u,h),r.add(l),i.add(r);const d=new it,f=ct(new Et(2.6,.14,1.1),St("#9a3412"));f.position.y=.5,d.add(f);for(const M of[-1.1,1.1]){const y=ct(new Et(.16,.45,.9),St("#7c2d12"));y.position.set(M,.22,0),d.add(y)}for(let M=0;M<5;M++){const y=ct(new ie(.22,10,6),St(["#fef3c7","#fecaca","#bbf7d0","#fde68a","#fed7aa"][M]));y.scale.y=.5,y.position.set(-1+M*.5,.64,M%2?.2:-.2),d.add(y)}Kt(d),d.position.set(vr[0],te(...vr),vr[1]-1.1),i.add(d);const m=St("#eab308",{emissive:"#a16207",emissiveIntensity:.35}),x=Gs.map(([M,y])=>{const _=new it;for(let E=0;E<4;E++){const v=ct(new Rt(.3,.3,.09,14),m);v.position.set(E%2*.12,.06+E*.1,E%3*.05),_.add(v)}return Kt(_,{key:"coin-pile"}),_.position.set(M+.7,te(M,y),y+.5),_.visible=!1,i.add(_),_});let g="before",p=0;return i.setActive=M=>r.visible=M,i.setRepaid=(M,y)=>x[M].visible=y,i.setStage=M=>{g=M,M==="before"&&(p=0),(M==="stopped"||M==="home")&&(p=1),d.visible=M==="home"},i.setActive(!1),i.setStage("before"),i.update=(M,y)=>{if(!r.visible)return;g==="passing"&&(p=Math.min(1,p+y/9));const _=g==="passing"&&p<1;c.forEach(({c:I,stop:w,z:b},D)=>{const U=w+(1-p)*48;I.visible=g!=="before",I.position.set(U,te(U,b),b),I.rotation.y=_?-Math.PI/2:Math.PI,Lo(I,M+D*.4,!_&&Math.sin(M*.8+D)>.6?1:0,_?5:0)}),l.visible=g!=="before";const E=g==="home"?vr[0]+1.8:17+(1-p)*48,v=g==="home"?vr[1]+.4:ju,A=1-Math.exp(-y*3);_?l.position.set(E,te(E,v),v):l.position.lerp(new N(E,te(E,v),v),A),h.scale.setScalar(5.5+Math.sin(M*2.4)*.4),a.forEach((I,w)=>{const b=w<3?x[w].visible:w===5?x[3].visible:!1,D=g==="before"||g==="passing";I.rotation.y=D?0:Math.PI,Lo(I,M+w*1.3,b||g==="passing"&&Math.sin(M*1.2+w)>.5?1:0)})},i}function dh(i,t=1){const e=new it,n=new No;n.moveTo(-3,1.1),n.quadraticCurveTo(.5,1.7,4.2,0),n.quadraticCurveTo(.5,-1.7,-3,-1.1),n.closePath();const s=ct(new zo(n,{depth:1.1,bevelEnabled:!1}).rotateX(-Math.PI/2),St(i));s.position.y=-.35;const r=ct(new nc(n).rotateX(-Math.PI/2),St("#e7d3b0"));r.scale.set(.88,1,.8),r.position.y=.77;const o=ct(new Rt(.1,.13,6,7),St("#6b4a32"));o.position.set(.2,3.7,0);const a=ct(new ln(2.6,3.4,6,1),St("#fdf6e3",{side:$e})),c=a.geometry.attributes.position;for(let l=0;l<c.count;l++)c.setZ(l,.45*Math.cos(c.getX(l)/2.6*Math.PI));return a.geometry.computeVertexNormals(),a.rotation.y=Math.PI/2,a.position.set(.35,4.3,0),e.add(s,r,o,a),Kt(e),e.scale.setScalar(t),e}function aS(){const i=new it,t=dh("#0e7490");t.position.set(hh[0]-12,Be,hh[1]+2),t.rotation.y=Math.PI,i.add(t);const e=new it,n=dh("#0e7490");n.position.set(fh[0]+5,Be,fh[1]),n.rotation.y=Math.PI;const s=[0,5].map((p,M)=>{const y=Do(p);return y.position.set(-1.4+M*2.6,.77,M?.35:-.3),y.rotation.y=Math.PI/2,y.scale.setScalar(.85),n.add(y),y}),r=$h();r.position.set(.3,.9,.2),s[1].add(r),e.add(n);const o=new it,a=Ws("#ffffff",8),c=Ws("#fde68a",17,.4);a.position.y=3.4,c.position.y=5;const l=new he(new ln(22,22).rotateX(-Math.PI/2),new tn({map:Ks(),color:"#fff1c2",transparent:!0,opacity:.55,depthWrite:!1,blending:Ni}));l.position.y=.06;const h=new he(new Rt(.7,1.5,9,18,1,!0),new tn({color:"#fff7d6",transparent:!0,opacity:.12,side:$e,depthWrite:!1,blending:Ni}));h.position.y=4.2,o.add(l,c,a,h),o.position.set(ds[0]-2.5,Be,ds[1]),e.add(o);const u=Array.from({length:22},(p,M)=>{const y=new he(new ln(1.7,.5).rotateX(-Math.PI/2),new tn({color:"#fde68a",transparent:!0,opacity:.5,depthWrite:!1}));return y.position.set(ds[0]+3+M*2.8,Be+.07,ds[1]+Math.sin(M*2.3)*.9),e.add(y),y}),d=Array.from({length:26},(p,M)=>{const y=fp(.9+M%3*.2),_=M%2?1:-1;return y.position.set(-250+M%13*7.2+M%3,Be,668+_*(8.5+M*7%5*4)),e.add(y),y}),f=[0,1].map(()=>{const p=new he(new Xr(.75,.9,28).rotateX(-Math.PI/2),new tn({color:"#e0f2fe",transparent:!0,depthWrite:!1}));return e.add(p),p});e.traverse(p=>{const M=p.material;M!=null&&M.transparent&&(p.renderOrder=2)}),i.add(e);let m=0,x=0,g=!1;return i.setActive=p=>{t.visible=p&&!g,e.visible=p&&g},i.setStage=p=>{g=p!=="shore",x=p==="calm"?1:0,p!=="calm"&&(m=0),i.setActive(!0)},i.setStage("shore"),i.update=(p,M,y,_)=>{if(t.position.y=Be+Math.sin(p*1.2)*.1,!e.visible)return;m+=(x-m)*Math.min(1,M*1.2);const E=1-.85*m;n.position.y=Be+Math.sin(p*1.6)*.28*E,n.rotation.x=Math.sin(p*1.3)*.14*E,s.forEach((v,A)=>Lo(v,p+A,m>.5?1:0)),a.scale.setScalar(7.4+Math.sin(p*2)*.4),h.scale.x=h.scale.z=1+Math.sin(p*1.7)*.07,u.forEach((v,A)=>{v.material.opacity=.22+.3*(.5+.5*Math.sin(p*3-A*.7))+m*.2,v.scale.x=.7+.4*Math.sin(p*2+A)}),d.forEach((v,A)=>{const I=.5+.5*Math.sin(p*1.5+A*1.9);v.scale.y=Math.max(.02,(.25+I*1.15)*E),v.position.y=Be-.35*(1-I)}),f.forEach((v,A)=>{const I=(p*.8+A*.5)%1;v.position.set(y.x,Be+.09,y.z),v.scale.setScalar(.7+I*(1.6+_*1.6)),v.material.opacity=(1-I)*(.55+_*.4)})},i}function cS(){const i=new it,t=St("#3f6f94"),e=St("#dbe7ee"),n=ct(new ie(1,26,18),t);n.scale.set(9.5,4.6,4.8);const s=ct(new ie(1,22,12,0,Math.PI*2,Math.PI/2,Math.PI/2),e);s.scale.set(9.2,4.75,4.6),s.position.set(-.4,.15,0);const r=ct(new ie(1,20,14),new tn({color:"#3b0d1c"}),!1);r.scale.set(1.5,2.1,3),r.position.set(-8.3,.9,0);const o=ct(new qn(1,.13,8,30).rotateY(Math.PI/2),e,!1);o.scale.set(1,2.3,3.2),o.position.set(-8.6,.9,0),i.add(n,s,r,o);for(const a of[-1,1]){const c=ct(new ie(.75,14,10),St("#ffffff"),!1);c.position.set(-6.1,2.7,a*3.15);const l=ct(new ie(.4,12,8),new tn({color:"#111827"}),!1);l.position.set(-6.55,2.8,a*3.6);const h=ct(new pn(1.5,4.4,5),t);h.scale.z=.3,h.position.set(-1.5,-.2,a*5.4),h.rotation.x=a*1.9,i.add(c,l,h)}i.tail=new it,Kt(i);for(const a of[-1,1]){const c=ct(new pn(1.6,5.4,5),t);c.scale.z=.35,c.rotation.set(a*.95,0,-.95),c.position.set(2,1.4,a*1.9),i.tail.add(c)}return Kt(i.tail),i.tail.position.set(8.6,.8,0),i.add(i.tail),i}function lS(){const i=new it,t=dh("#7c2d12",1.15);t.position.set(fo[0]+12.5,Be,fo[1]+2),i.add(t);const{ship:e,belly:n}=us,s=new it,r=St("#8b5a34"),o=new No;o.moveTo(-8.4,2.9),o.lineTo(4,3.3),o.quadraticCurveTo(8,2.6,9.6,0),o.quadraticCurveTo(8,-2.6,4,-3.3),o.lineTo(-8.4,-2.9),o.closePath();const a=ct(new zo(o,{depth:2.6,bevelEnabled:!1}).rotateX(-Math.PI/2),r);a.position.y=e.y-2.65;const c=ct(new nc(o).rotateX(-Math.PI/2),St("#d9b98a"));c.position.y=e.y,s.add(a,c);for(let K=0;K<9;K++){const et=ct(new Et(.07,.02,5.6),St("#b48d5c"),!1);et.position.set(-7.6+K*1.55,e.y+.01,0),s.add(et)}for(const K of[-1,1]){const et=ct(new Et(12.4,.16,.16),r);et.position.set(-2.2,e.y+.95,K*3.05),et.rotation.y=K*-.03,s.add(et);for(let gt=0;gt<6;gt++){const It=ct(new Et(.14,.95,.14),r);It.position.set(-8.2+gt*2.4,e.y+.47,K*(2.9+gt*.07)),s.add(It)}}const l=ct(new Rt(.16,.22,10,8),St("#6b4a32"));l.position.set(1.4,e.y+5,-2.5);const h=ct(new Rt(.3,.3,4.6,8).rotateZ(Math.PI/2),St("#f5ead0"));h.position.set(1.4,e.y+8.6,-2.5),s.add(l),Kt(s),s.add(h);const u=[2,1].map((K,et)=>{const gt=Do(K);return gt.position.set(-5.2,e.y,et?1.9:-1.9),gt.rotation.y=Math.PI/2,s.add(gt),gt});s.position.set(e.x,0,e.z);const d=cS(),f=Array.from({length:22},(K,et)=>{const gt=fp(1.4+et%3*.35),It=et/22*Math.PI*2,Y=15+et*5%4*6;return gt.position.set(e.x+Math.cos(It)*Y*1.2,Be,e.z+Math.sin(It)*Y),gt.rotation.y=.3*Math.sin(et),gt}),m=new it;m.add(s,...f),i.add(m,d);const x=new it,g=new qe({color:"#8f3f58",emissive:"#4a1a2c",emissiveIntensity:.9,side:Bn}),p=9,M=36,y=ct(new Rt(p,p,M,26,1,!0).rotateZ(Math.PI/2),g,!1);x.add(y);for(const K of[-1,1]){const et=ct(new ie(p,26,16),g,!1);et.position.x=K*(M/2),x.add(et)}x.children.slice(1).forEach((K,et)=>{const gt=et?1:-1;K.geometry.dispose(),K.geometry=new ie(p,26,12,0,Math.PI*2,0,Math.PI/2).rotateZ(-gt*(Math.PI/2))}),x.name="belly";const _=4;x.position.set(n.x,n.y+_,n.z);const E=new it,v=St("#e7c3b4",{emissive:"#5b3a35",emissiveIntensity:.8});for(let K=0;K<7;K++){const et=ct(new qn(p-.25,.32,7,34,Math.PI*1.3).rotateZ(-Math.PI*.15).rotateY(Math.PI/2),v,!1);et.position.set(-18+K*6,_,0),E.add(et)}const A=ct(new ln(M+13,16.2).rotateX(-Math.PI/2),St("#7a3349",{emissive:"#3b1523",emissiveIntensity:.9}),!1);A.position.y=0,E.add(A);for(let K=0;K<9;K++){const et=ct(new zi(.9+K%3*.5,18).rotateX(-Math.PI/2),new Hr({color:"#4a7fa0",emissive:"#16303f",shininess:90,transparent:!0,opacity:.75}),!1);et.position.set(-17+K*4.2,.02,Math.sin(K*2.1)*5.4),E.add(et)}const I=ct(new Rt(.75,.75,1.7,12).rotateX(Math.PI/2),St("#a16207",{emissive:"#3f2606",emissiveIntensity:.6}));I.position.set(-9.5,.75,-5.4);const w=ct(new Et(4,.12,.3),St("#d6b27a",{emissive:"#4a3820",emissiveIntensity:.6}));w.position.set(3.5,.12,4.9),w.rotation.y=.5,E.add(I,w),Kt(E),E.position.set(n.x,n.y,n.z);const b=Gh.map(([K,et])=>{const gt=et>n.z?1:-1,It=new it,Y=ct(new Rt(.09,.12,2.6,7),St("#6b4a32",{emissive:"#2a1c12",emissiveIntensity:.8}),!1);Y.position.y=1.3;const ht=St("#6b7280",{emissive:"#1f2937",emissiveIntensity:.6}),zt=St("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.3}),xt=ct(new Rt(.42,.42,.85,12),ht,!1);xt.position.y=2.7;const Xt=Ws("#ffb347",9,.8);Xt.position.y=2.7,Xt.visible=!1;const ae=new he(new zi(4.2,28).rotateX(-Math.PI/2),new tn({map:Ks(),color:"#f59e0b",transparent:!0,opacity:.55,depthWrite:!1,blending:Ni}));return ae.position.set(0,.05,-gt*.9),ae.visible=!1,It.add(Y,xt,Xt,ae),It.position.set(K-n.x,0,et-n.z+gt*1.1),E.add(It),{shade:xt,off:ht,on:zt,shine:Xt,pool:ae}}),D=new it,U=Ws("#fff3c4",4),z=Ws("#fbbf24",12,.5);D.add(z,U),D.position.set(op[0]-n.x+3,2.4,0),E.add(D),i.add(x,E);const H=new it,X=Array.from({length:5},(K,et)=>{const gt=Do(et+1),It=Math.PI*(.62+et*.19),Y=uo[0]+Math.cos(It)*4.6,ht=uo[1]+Math.sin(It)*2.9*(et%2?-1:1);return gt.position.set(Y,te(Y,ht),ht),gt.rotation.y=Math.atan2(uo[0]-Y,uo[1]-ht),H.add(gt),gt});i.add(H);let F="pier",k=!1,B=0;const Z=()=>{t.visible=k&&F==="pier",m.visible=k&&F==="storm",d.visible=k&&(F==="storm"||F==="ashore"),x.visible=E.visible=k&&F==="belly",H.visible=k&&(F==="ashore"||F==="city")};return i.setActive=K=>{k=K,Z()},i.setStage=K=>{F=K,B=0,(K==="pier"||K==="storm")&&b.forEach((et,gt)=>i.setLamp(gt,!1)),Z()},i.setLamp=(K,et)=>{const gt=b[K];gt.shade.material=et?gt.on:gt.off,gt.shine.visible=gt.pool.visible=et},i.setActive(!1),i.update=(K,et)=>{if(k){if(F==="pier"&&(t.position.y=Be+Math.sin(K*1.2)*.12),F==="storm"&&(B=Math.min(1,B+et/3.5),d.position.set(e.x+20,Be-6*(1-Io(B))+.6+Math.sin(K*1.1)*.35,e.z),d.rotation.set(0,0,0),h.rotation.z=Math.sin(K*2.3)*.08,u.forEach((gt,It)=>Lo(gt,K+It*.7,1)),f.forEach((gt,It)=>{const Y=.5+.5*Math.sin(K*1.9+It*2.1);gt.scale.y=.3+Y*1.1,gt.position.y=Be-.5*(1-Y)})),F==="ashore"&&(B=Math.min(1,B+et/14),d.position.set(fo[0]+26+B*60,Be+.3-B*5+Math.sin(K*1.4)*.3,fo[1]-4),d.rotation.y=Math.min(1,B*5)*Math.PI),d.tail.rotation.z=Math.sin(K*2)*.25,x.visible){const gt=1+Math.sin(K*1.3)*.015;x.scale.set(1,gt,gt),U.scale.setScalar(4+Math.sin(K*2.6)*.6),b.forEach((It,Y)=>It.shine.visible&&It.shine.scale.setScalar(9+Math.sin(K*5+Y*2)*.5))}H.visible&&X.forEach((gt,It)=>Lo(gt,K+It*.9,F==="city"||Math.sin(K*.7+It)>.7?1:0))}},i}const up={tour:["walk","building","scooter"],story:["walk","chapter"]},hS=6;function fS(i,t){return{done:new Set,walked:0,last:[i,t],building:null}}function uS(i,t,e){const n=Math.hypot(e.x-i.last[0],e.z-i.last[1]);i.last=[e.x,e.z],n<3&&(i.walked+=n),i.walked>=hS&&i.done.add("walk"),e.nearBuilding&&i.done.add("building"),e.riding&&i.done.add("scooter"),e.inStory&&i.done.add("chapter");const s=up[t].find(r=>!i.done.has(r))??null;if(s==="building"&&!i.building){const r=o=>{const a=o.door[0]-e.x,c=o.door[1]-e.z,l=-a*Math.sin(e.yaw)-c*Math.cos(e.yaw),h=a*Math.cos(e.yaw)-c*Math.sin(e.yaw);return Math.hypot(a,c)-.1*h+(l>0?0:1e3)};i.building=[...Ce].sort((o,a)=>r(o)-r(a))[0]}return s}function dS(i,t,e){return i==="walk"?t?"왼쪽 원을 밀어서 걸어 보세요":"W를 눌러 앞으로 걸어 보세요":i==="building"?`노란 표시를 따라 ${(e==null?void 0:e.place)??"건물"} 앞으로 가 보세요`:i==="scooter"?t?"스쿠터 옆에서 타기를 눌러 보세요":"스쿠터 옆에서 E를 눌러 타 보세요":t?"보라색 표시에서 시작 버튼을 눌러요":"보라색 표시로 가서 E로 시작해요"}const yo=[{key:"qa",emoji:"🧩",place:"검수소",title:"꼬인 도형 풀기",brief:"꼭짓점을 끌어 꼬인 선을 풀고 검수 도장을 받아 보세요.",stamp:`검수
통과`,real:"실제 프로젝트는 PostGIS가 꼬인 자리를 찾아 주고(ST_IsValidDetail), 버튼 한 번으로 고쳐요(ST_MakeValid). 검사를 통과한 버전만 배포할 수 있어요."},{key:"sql",emoji:"📚",place:"도서관",title:"빨리 찾기",brief:"한 계정의 최근 발송 이력 20건을 두 가지 방법으로 찾아 보세요.",stamp:`281
→ 23`,real:"PostgreSQL 16에 합성 데이터 3만 건을 넣고 잰 값이에요. 조회 조건도 함께 고쳤고, 두 방법의 결과 20건은 순서까지 같았어요."},{key:"twin",emoji:"🔧",place:"관제센터",title:"터진 관 막기",brief:"물이 새는 관을 보고 잠글 밸브를 골라 보세요. 단수되는 집은 적을수록 좋아요.",stamp:`누수
차단`,real:"실제 데모에서는 관을 고르면 잠글 밸브와 단수되는 건물을 바로 계산해 보여줘요. 상수·가스·전력 세 가지 망이 있어요."}],Ra=i=>yo.some(t=>t.key===i),Ri=[640,360],Zu=24,pS=6,mS=6e3,Ca=[{name:"창고 건물",points:[[170,90],[470,270],[470,90],[170,270]]},{name:"길모퉁이 땅",points:[[150,130],[330,60],[500,130],[230,300],[430,290]]}];function gS(i,t,e,n){const s=t[0]-i[0],r=t[1]-i[1],o=n[0]-e[0],a=n[1]-e[1],c=s*a-r*o;if(Math.abs(c)<1e-9)return null;const l=((e[0]-i[0])*a-(e[1]-i[1])*o)/c,h=((e[0]-i[0])*r-(e[1]-i[1])*s)/c;return l>=0&&l<=1&&h>=0&&h<=1?[i[0]+s*l,i[1]+r*l]:null}function _S(i,t,e){const n=e[0]-t[0],s=e[1]-t[1],r=n*n+s*s,o=r?Math.max(0,Math.min(1,((i[0]-t[0])*n+(i[1]-t[1])*s)/r)):0;return Math.hypot(i[0]-t[0]-n*o,i[1]-t[1]-s*o)}function Ku(i){const t=i.length,e=s=>i[(s+1)%t];for(let s=0;s<t;s++)for(let r=s+2;r<t;r++){if(s===0&&r===t-1)continue;const o=gS(i[s],e(s),i[r],e(r));if(o)return{ok:!1,reason:"cross",at:o}}for(let s=0;s<t;s++)for(let r=0;r<t;r++)if(r!==s&&(r+1)%t!==s&&_S(i[s],i[r],e(r))<pS)return{ok:!1,reason:"touch",at:i[s]};const n=Math.abs(i.reduce((s,r,o)=>s+r[0]*e(o)[1]-e(o)[0]*r[1],0))/2;return n<mS?{ok:!1,reason:"flat",at:[i.reduce((s,r)=>s+r[0],0)/t,i.reduce((s,r)=>s+r[1],0)/t]}:{ok:!0,area:n}}function Ju(i,t,e){const n=(s,r)=>Math.max(Zu,Math.min(r-Zu,s));return i.map((s,r)=>r===t?[n(e[0],Ri[0]),n(e[1],Ri[1])]:s)}const yr=281,ol=23,xS=47,vS=i=>Math.min(yr,i+xS),yS=[{title:"상태",columns:"status",right:!1,note:"‘발송 완료’만 모으면 모든 계정의 이력이 섞여 있어요. 우리 계정을 또 골라내야 해요."},{title:"계정 → 상태 → 최신순",columns:"account_no, status, sent_at DESC, id DESC",right:!0,note:"우리 계정의 ‘발송 완료’ 자리로 바로 가서, 최신순으로 20건만 읽고 멈췄어요. 따로 정렬할 일도 없어요."},{title:"최신순",columns:"sent_at DESC",right:!1,note:"최신순이지만 다른 계정 이력이 사이사이 끼어 있어요. 우리 것 20건이 나올 때까지 계속 넘겨야 해요."}],qh=[{id:"W-SRC",label:"배수지",kind:"source"},{id:"V-W1",label:"간선밸브",kind:"valve"},{id:"W-J1",label:"분기 맨홀",kind:"junction"},{id:"V-W2",label:"북측밸브",kind:"valve"},{id:"V-W3",label:"남측밸브",kind:"valve"},{id:"W-B1",label:"시청 별관",kind:"building",homes:180},{id:"W-B2",label:"복합문화센터",kind:"building",homes:120},{id:"W-B3",label:"중앙오피스텔",kind:"building",homes:310},{id:"W-B4",label:"남부주상복합",kind:"building",homes:240}],Mo=[{id:"PW-1",from:"W-SRC",to:"V-W1"},{id:"PW-2",from:"V-W1",to:"W-J1"},{id:"PW-3",from:"W-J1",to:"V-W2"},{id:"PW-4",from:"W-J1",to:"V-W3"},{id:"PW-5",from:"V-W2",to:"W-B1"},{id:"PW-6",from:"V-W2",to:"W-B2"},{id:"PW-7",from:"V-W3",to:"W-B3"},{id:"PW-8",from:"V-W3",to:"W-B4"}],al=[{pipe:"PW-5",brief:"시청 별관으로 가는 관이 터졌어요. 어느 밸브를 잠글까요?"},{pipe:"PW-2",brief:"이번에는 가운데 굵은 관이 터졌어요. 물은 양쪽에서 새요."}],Qu=i=>qh.find(t=>t.id===i).kind,dp=i=>Mo.find(t=>t.id===i);function pp(i,t,e){const n=new Set(i),s=new Set,r=i.filter(o=>!t(o));for(;r.length;){const o=r.shift();for(const a of Mo){if(a.id===e||a.from!==o&&a.to!==o)continue;s.add(a.id);const c=a.from===o?a.to:a.from;n.has(c)||(n.add(c),t(c)||r.push(c))}}return{nodes:n,pipes:s}}function MS(i){const{from:t,to:e}=dp(i),n=pp([t,e],s=>Qu(s)==="valve").nodes;return new Set([...n].filter(s=>Qu(s)==="valve"))}function Ka(i,t){const{from:e,to:n}=dp(i),s=pp(["W-SRC"],a=>t.has(a),i),r=new Set(s.pipes);[e,n].some(a=>s.nodes.has(a)&&!t.has(a))&&r.add(i);const o=qh.filter(a=>a.kind==="building"&&!s.nodes.has(a.id));return{wet:r,dry:o.map(a=>a.id),homes:o.reduce((a,c)=>a+c.homes,0)}}function SS(i,t){const e=MS(i),n=Ka(i,t),s=Ka(i,e).homes;return{verdict:n.wet.has(i)?"leak":n.homes>s?"wide":[...e].some(o=>!t.has(o))?"back":"ok",homes:n.homes,best:s}}const bS="http://www.w3.org/2000/svg";function ze(i,t,e,n){const s=document.createElementNS(bS,i);for(const[r,o]of Object.entries(t))s.setAttribute(r,String(o));return n!==void 0&&(s.textContent=n),e==null||e.append(s),s}function wS(i,t){let e=null;i.innerHTML=`
    <div class="room-head"><span class="emoji" aria-hidden="true"></span><div><span class="d-label"></span><h2 id="room-title" tabindex="-1"></h2></div>
      <button type="button" class="room-close" data-close aria-label="체험 닫기">✕</button></div>
    <p class="room-brief"></p>
    <div class="room-stage"></div>
    <p class="room-say" role="status"></p>
    <div class="room-acts"></div>`;const n=y=>i.querySelector(y),s=n(".room-stage"),r=n(".room-acts"),o=(y,_="")=>{n(".room-say").textContent=y,n(".room-say").className=`room-say ${_}`};function a(y,_,E="btn-primary",v=r){const A=document.createElement("button");return A.type="button",A.className=E,A.textContent=y,A.addEventListener("click",_),v.append(A),A}function c(y){n(".room-brief").textContent=y,s.replaceChildren(),r.replaceChildren(),n("h2").focus()}function l(y=0){const _=Ca[y];c(`${y+1}/${Ca.length} · ${_.name} — 꼭짓점을 끌어서 꼬인 선을 풀어 주세요.`);let E=_.points;const v=ze("svg",{viewBox:`0 0 ${Ri[0]} ${Ri[1]}`,class:"floor",role:"group","aria-label":`꼬인 도형: ${_.name}`}),A=ze("g",{class:"grid"},v);for(let k=40;k<Ri[0];k+=40)ze("line",{x1:k,y1:0,x2:k,y2:Ri[1]},A);for(let k=40;k<Ri[1];k+=40)ze("line",{x1:0,y1:k,x2:Ri[0],y2:k},A);const I=ze("polygon",{"fill-rule":"evenodd"},v),w=ze("g",{class:"mark"},v);ze("circle",{r:20},w),ze("path",{d:"M-7 -7L7 7M7 -7L-7 7"},w);const b=E.map((k,B)=>{const Z=ze("g",{class:"dot",tabindex:0,role:"button","aria-label":`꼭짓점 ${B+1}. 방향키로 옮겨요`},v);return ze("circle",{r:15},Z),ze("text",{"text-anchor":"middle",dy:6},Z,String(B+1)),Z.addEventListener("keydown",K=>{const et={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]};et[K.key]&&(K.preventDefault(),E=Ju(E,B,[E[B][0]+et[K.key][0],E[B][1]+et[K.key][1]]),U())}),Z}),D=a("도장 받기",()=>{if(Ku(E).ok){if(y+1<Ca.length)return l(y+1);p("두 도형 모두 검수를 통과했어요!")}});function U(){const k=Ku(E);I.setAttribute("points",E.map(B=>B.join(",")).join(" ")),v.classList.toggle("good",k.ok),b.forEach((B,Z)=>B.setAttribute("transform",`translate(${E[Z].join(" ")})`)),w.style.display=k.ok?"none":"",k.ok||w.setAttribute("transform",`translate(${k.at.map(Math.round).join(" ")})`),D.disabled=!k.ok,D.textContent=k.ok?y+1<Ca.length?"통과! 다음 도형 →":"검수 도장 받기":"선을 풀면 통과",k.ok?o("선이 풀렸어요. 이제 면적을 제대로 잴 수 있어요.","ok"):o({cross:"빨간 표시에서 선이 서로 지나가요. 이대로는 면적도 틀리게 나와요.",touch:"꼭짓점이 다른 선에 붙어 있어요. 조금 더 떼어 주세요.",flat:"너무 납작해요. 조금 더 펼쳐 주세요."}[k.reason],"bad")}let z=null;const H=k=>{const B=v.getBoundingClientRect();return[(k.clientX-B.left)/B.width*Ri[0],(k.clientY-B.top)/B.height*Ri[1]]},X=(k,B)=>Math.hypot(E[B][0]-k[0],E[B][1]-k[1]);v.addEventListener("pointerdown",k=>{const B=H(k),Z=E.map((K,et)=>et).sort((K,et)=>X(B,K)-X(B,et))[0];X(B,Z)>60||(z=Z,v.setPointerCapture(k.pointerId),b[Z].classList.add("held"))}),v.addEventListener("pointermove",k=>{z!==null&&(E=Ju(E,z,H(k)),U())});const F=()=>{z=null,b.forEach(k=>k.classList.remove("held"))};v.addEventListener("pointerup",F),v.addEventListener("pointercancel",F),s.append(v),U()}const h=40;function u(y){const _=Math.ceil(y/h),E=ze("svg",{viewBox:`0 0 ${h*16} ${_*16}`,class:"shelf","aria-hidden":"true"}),v=Array.from({length:y},(A,I)=>ze("rect",{x:I%h*16+1.5,y:Math.floor(I/h)*16+1.5,width:13,height:13,rx:2.5},E));return{svg:E,fill:A=>v.forEach((I,w)=>I.classList.toggle("read",w<A))}}function d(y,_){const E=document.createElement("div");E.className="lane",E.innerHTML=`<div class="lane-top"><b>${y}</b><span class="n"></span></div>`;const v=u(_);return E.append(v.svg),s.append(E),{fill(A){v.fill(A),E.querySelector(".n").textContent=`${A}칸 읽음`}}}function f(){c("도서관에 이력 3만 건이 있어요. ACC-00001 계정의 ‘발송 완료’ 중 가장 최근 20건을 찾아 주세요. (한 칸 = 읽은 버퍼 1개)");let y=0;const _=d("① 책장을 처음부터 넘기기",yr);_.fill(0),o("먼저 색인 없이 찾아 봐요. 버튼을 눌러 책장을 넘기세요.");const E=a("📖 넘기기",()=>{if(y=vS(y),_.fill(y),y<yr){o(y>yr/2?"20건쯤은 이미 봤지만 멈출 수 없어요. 더 최근 것이 뒤에 있을지도 몰라요.":"아직이에요. 다른 계정 이력이 잔뜩 섞여 있어요.");return}E.remove(),o(`${yr}칸을 다 읽고, 모은 것을 최신순으로 정렬하고서야 20건을 골랐어요. 이번엔 색인 카드를 골라 보세요.`,"bad"),v()});function v(){const A=document.createElement("div");A.className="cards",A.setAttribute("role","group"),A.setAttribute("aria-label","색인 카드 고르기");for(const I of yS){const w=a("",()=>{if(o(I.note,I.right?"ok":"bad"),!I.right)return w.classList.add("wrong");A.remove(),d("② 색인 카드로 찾기",ol).fill(ol),a("결과 보기",()=>p(`같은 20건인데 읽은 양이 ${yr}칸에서 ${ol}칸으로 줄었어요!`)).focus()},"index-card",A);w.innerHTML=`<small>색인</small><b>${I.title}</b><code>${I.columns}</code>`}s.append(A),A.firstElementChild.focus()}}const m={"W-SRC":[52,140],"V-W1":[160,140],"W-J1":[262,140],"V-W2":[370,72],"V-W3":[370,208],"W-B1":[560,36],"W-B2":[560,106],"W-B3":[560,176],"W-B4":[560,246]},x={"W-SRC":[180,30],"V-W1":[180,98],"W-J1":[180,164],"V-W2":[92,224],"V-W3":[268,224],"W-B1":[47,316],"W-B2":[136,316],"W-B3":[224,316],"W-B4":[313,316]};function g(y=0){const{pipe:_,brief:E}=al[y];c(`${y+1}/${al.length} · ${E}`);const v=innerWidth<620,A=v?x:m,I=new Set,w=ze("svg",{viewBox:v?"0 0 360 350":"0 0 640 282",class:"pipes",role:"group","aria-label":"상수관 그림. 밸브를 누르면 잠기고 열려요"}),b=Mo.map(F=>ze("line",{x1:A[F.from][0],y1:A[F.from][1],x2:A[F.to][0],y2:A[F.to][1],class:F.id===_?"pipe broken":"pipe"},w)),D=Mo.find(F=>F.id===_),U=ze("g",{class:"burst",transform:`translate(${(A[D.from][0]+A[D.to][0])/2} ${(A[D.from][1]+A[D.to][1])/2})`},w);ze("circle",{r:15},U),ze("text",{"text-anchor":"middle",dy:6},U,"💥");const z=[];for(const F of qh){const[k,B]=A[F.id],Z=ze("g",{class:`node ${F.kind}`,transform:`translate(${k} ${B})`},w);if(F.kind==="building"){const K=v?82:124;ze("rect",{x:-K/2,y:-26,width:K,height:52,rx:9},Z),ze("text",{"text-anchor":"middle",dy:-4,class:"name"},Z,F.label);const et=ze("text",{"text-anchor":"middle",dy:15,class:"state"},Z);z.push(()=>{const gt=Ka(_,I).dry.includes(F.id);Z.classList.toggle("dry",gt),et.textContent=gt?`단수 ${F.homes}세대`:`${F.homes}세대`})}else if(F.kind==="valve"){Z.setAttribute("tabindex","0"),Z.setAttribute("role","switch"),Z.setAttribute("aria-label",`${F.label} 잠그기`),ze("circle",{r:30,class:"hit"},Z),ze("circle",{r:19},Z);const K=ze("path",{d:"M-9 0H9M0 -9V9",class:"wheel"},Z),et=v&&F.id!=="V-W1"?k<180?-26:26:0,gt=v?ze("text",{class:"name","text-anchor":et<0?"end":"start",x:et||26,dy:5},Z):ze("text",{class:"name","text-anchor":"middle",dy:F.id==="V-W3"?38:-28},Z),It=()=>{I.delete(F.id)||I.add(F.id),H()};Z.addEventListener("click",It),Z.addEventListener("keydown",Y=>{Y.key!=="Enter"&&Y.key!==" "||(Y.preventDefault(),It())}),z.push(()=>{const Y=I.has(F.id);Z.classList.toggle("shut",Y),Z.setAttribute("aria-checked",String(Y)),K.setAttribute("transform",Y?"rotate(45)":""),gt.textContent=Y?`${F.label} 잠금`:F.label})}else ze("circle",{r:F.kind==="source"?22:9},Z),F.kind==="source"&&(ze("text",{"text-anchor":"middle",dy:7,class:"pic"},Z,"💧"),ze("text",{class:"name","text-anchor":v?"start":"middle",x:v?30:0,dy:v?5:-30},Z,F.label))}function H(){const{wet:F,homes:k}=Ka(_,I);Mo.forEach((B,Z)=>b[Z].classList.toggle("wet",F.has(B.id))),U.classList.toggle("leaking",F.has(_));for(const B of z)B();o(I.size?`지금 ${k?`${k}세대가 단수예요`:"단수된 집은 없어요"}. ${F.has(_)?"물은 아직 새고 있어요.":"새던 물은 멈췄어요."}`:"밸브를 눌러 잠가 보세요.")}const X=a("이대로 수리 시작",()=>{const F=SS(_,I);if(F.verdict==="leak")return o("아직 물이 새고 있어요. 배수지에서 터진 곳까지 오는 길을 막아야 해요.","bad");if(F.verdict==="wide")return o(`물은 멈췄지만 ${F.homes}세대가 단수예요. 터진 곳에 더 가까운 밸브만 잠그면 ${F.best}세대로 줄어요.`,"bad");if(F.verdict==="back")return o("위쪽 물은 멈췄지만, 아래쪽 관에 남은 물이 거꾸로 흘러나와요. 양쪽을 모두 막아 주세요.","bad");if(y+1<al.length){o(`딱 맞아요! 단수를 ${F.best}세대로 막았어요.`,"ok"),w.classList.add("done"),X.remove(),a("다음 관 →",()=>g(y+1)).focus();return}p("두 곳 모두 막았어요! 굵은 관은 네 건물이 다 단수라 우회 급수가 필요해요.")});s.append(w),H()}function p(y){const _=e,E=Ce.find(I=>I.key===_.key);c("");const v=document.createElement("div");v.className="room-end",v.innerHTML='<span class="stamp" aria-hidden="true"></span><div><strong></strong><p></p></div>',v.querySelector(".stamp").textContent=_.stamp,v.querySelector("strong").textContent=y,v.querySelector("p").textContent=_.real,s.append(v),o("");const A=document.createElement("a");A.className="btn-primary",A.href=E.href,A.target="_blank",A.rel="noreferrer",A.textContent=E.href.includes("duduri97.github.io")?"진짜 데모 열기 ↗":"진짜 저장소 열기 ↗",A.addEventListener("click",()=>t.project(_.key)),r.append(A),a("다시 해 보기",()=>M(_),"btn-ghost"),a("섬으로 돌아가기",()=>i.close(),"btn-ghost"),A.focus(),t.solved(_.key)}function M(y){({qa:l,sql:f,twin:g})[y.key]()}return n("[data-close]").addEventListener("click",()=>i.close()),i.addEventListener("close",()=>{e=null,s.replaceChildren(),r.replaceChildren(),t.closed()}),{open(y){e||(e=yo.find(_=>_.key===y),n(".emoji").textContent=e.emoji,n(".d-label").textContent=`${e.place} · 30초 체험`,n("h2").textContent=e.title,M(e),i.showModal(),n("h2").focus(),t.started(y))},get current(){return(e==null?void 0:e.key)??null}}}const ls=(i,t)=>{var e,n;return(n=(e=window.portalBeacon)==null?void 0:e.trackWorld)==null?void 0:n.call(e,i,t)},wt=i=>document.getElementById(i),Pa=matchMedia("(prefers-reduced-motion: reduce)").matches,Yi=matchMedia("(pointer: coarse)").matches,Ds=Yi||Math.min(innerWidth,innerHeight)<600,Ha=wt("d-menu");document.addEventListener("click",i=>{Ha.open&&!Ha.contains(i.target)&&(Ha.open=!1)});function ES(){try{const i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}ES()?TS():(wt("intro").hidden=!0,wt("nogl").hidden=!1);function Xi(i,t){try{const e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function $i(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function TS(){const i=wt("world"),t=new Cy({canvas:i,antialias:!Ds,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,Ds?1.25:1.75)),t.shadowMap.enabled=!Ds,t.shadowMap.type=ed,t.outputColorSpace=Xe;const e=Wy(),n=wM(),s=Math.min(8,t.capabilities.getMaxAnisotropy()),r=MM(e,{anisotropy:s,lowPower:Ds}),{scene:o,ground:a,sun:c,hemi:l,sea:h}=r,u=XM(n,{anisotropy:s,lowPower:Ds});o.add(u.group);const d=v1();o.add(d);const f=[a,u.ground,u.group.getObjectByName("bridge-deck")],m=new Ky(TM(e,n)),x=new ci(55,1,.3,2e3),g="duduri97-world-visited",p="duduri97-world-char",M="duduri97-world-coins",y="duduri97-world-missions",_=new URLSearchParams(location.hash.slice(1)).get("at"),E=Ce.find(S=>S.key===_);let v=ao(...E?E.door:ky),A=0,I=.36,w=Yi?17:15,b=null,D=[],U=null,z=!1,H=0,X=!1,F=!1,k=null,B=Xi(p,"hanbok");B in tp||(B="hanbok");let Z=0,K=0,et=-1,gt=!0;const It=new Set,Y={x:0,y:0},ht=new Set(Xi(g,[])),zt="duduri97-world-trials",xt=new Set(Xi(zt,[]).filter(Ra));let Xt=ht.size>=Ce.length;const ae=new Set(Xi(M,[])),kt=Xi(y,{});let yt=null,st=0,rt=l1,L=null,$t=tl(v.x,v.z),pt=-10;const Bt="duduri97-world-mode",Mt="duduri97-world-story";let Ut=Xi(Bt,"tour")==="story"?"story":"tour";const ft=Xi(Mt,[]).filter(S=>Wh.some(C=>C.key===S));let R=null,T=[...Dr],$="wait",nt=0,ot=null,tt=0,Gt=0,Ct=!1,Dt=0;const _e="duduri97-world-guide";let ut=!E&&!ht.size&&!ft.length&&!Xi(_e,0)?fS(v.x,v.z):null,Ft=null,Jt=null,qt=ei(B);o.add(qt);const Nt=x1();Nt.visible=!1;function Me(S){B=S,$i(p,S),o.remove(qt),qt=ei(S),o.add(qt),qt.add(Nt,ee),document.querySelectorAll(".pick-item").forEach(C=>C.setAttribute("aria-checked",String(C.dataset.char===S)))}qt.add(Nt),Nt.position.set(0,1.25,-.62);const ee=new it;qt.add(ee);const Le=H1();Le.position.set(.55,.55,.25);const V=$h();V.position.set(.35,.85,.2);const Pt=eS();Pt.position.set(.55,.45,.25);const Q=hp();Q.position.set(.45,.9,.35);const at=B1(),At=V1(),bt=G1(),ce=W1(),Fe=X1(),mn=q1(),Ee=J1(),Oe=Q1(),gn=nS(),si=iS(),Hn=oS(),Vn=aS(),Nn=lS();o.add(at,At,bt,ce,Fe,mn,Ee,Oe,gn,si,Hn,Vn,Nn);const Js=[];u.group.traverse(S=>{const C=S.material;(C==null?void 0:C.name)==="big-tree-leaf"&&!Js.includes(C)&&Js.push(C)});let Yn=[],pi=[],zn=null,bs=0;function mi(S,C){S==="creation"&&Ee.setDay(C?7:0,!0),S==="noah"&&(Yn=[],pi=[],Oe.pairs.forEach((O,J)=>Oe.resetPair(J,C)),Oe.setRain(!1),Oe.setRainbow(C,!0)),S==="cana"&&(Lr.forEach((O,J)=>gn.setFilled(J,C)),gn.setWine(C),gn.setFeast(C)),S==="samaritan"&&(si.setStage(C?"inn":"lying"),zn=null),S==="zacchaeus"&&(Hn.setActive(!1),Hn.setStage(C?"home":"before"),Gs.forEach((O,J)=>Hn.setRepaid(J,C)),ot=null),S==="water"&&(Vn.setStage("shore"),tt=0),S==="jonah"&&(Nn.setActive(!1),Nn.setStage("pier"),Oe.setRain(!1))}for(const S of["creation","noah","cana","samaritan",...Pi.map(C=>C.key)])mi(S,ft.includes(S));ft.includes("bread")&&(hs.forEach((S,C)=>At.setShared(C,!0)),At.setBaskets(!0)),ft.includes("sheep")&&bt.setLostAt("fold"),ft.includes("home")&&(Fe.visible=!0,$="feast");const ko=ks.map(S=>{const C=Xn[S.look],O=ei(C.kind,C.palette);return O.position.set(S.x,te(S.x,S.z),S.z),O.rotation.y=S.heading,o.add(O),O}),cc=ks.map(S=>{const C=document.createElement("div");return C.className="lm-label npc",C.innerHTML=`<b>💬</b>${S.name}`,wt("labels").appendChild(C),C});let en=null,ri=KM.map(([S,C,O],J)=>qM(J,S,C,O));const Bo=ri.map((S,C)=>{const O=f1(["#4f46e5","#0d9488","#e11d48","#d97706"][C%4]);return o.add(O),O});let Ne=null,qr=0;const P=QM(n,(S,C)=>!Po(S,C,m)),G=d1(P);o.add(G.mesh);const q=p1();o.add(q);const j=_1();o.add(j);const W=g1();o.add(W),kt.lanterns&&n.lanterns.forEach((S,C)=>u.setLantern(C,!0));const _t=Ce.map(S=>{const C=document.createElement("div");return C.className="lm-label",C.innerHTML=`<b>${S.no}</b>${S.place} <small>${S.name}</small>`,wt("labels").appendChild(C),C});function Tt(){if(wt("quest-count").textContent=`${ht.size}/${Ce.length}`,wt("quest-list").innerHTML=Ce.map(S=>`<li class="${ht.has(S.key)?"done":""}"><button type="button" data-go="${S.key}"><span class="n">${ht.has(S.key)?"✓":S.no}</span>${S.emoji} ${S.place}<span class="go">${xt.has(S.key)?"🏅 체험":ht.has(S.key)?"봤어요":"가기 →"}</span></button></li>`).join(""),_t.forEach((S,C)=>S.classList.toggle("done",ht.has(Ce[C].key))),wt("mode-switch").textContent=Ut==="story"?"🗺️ 미니 미션":"📖 이야기 여정",Ut==="story"){wt("side-title").textContent="📖 이야기 여정",wt("side-count").textContent=`${Ji.filter(O=>ft.includes(O.key)).length}/${Ji.length}`;const S=O=>{const J=(R==null?void 0:R.key)===O.key,mt=ft.includes(O.key),lt=Xh(O.key,ft),le=J?"진행 중":mt?O.motif:lt?"시작점 →":"🔒";return`<li class="story ${J?"now":""} ${mt?"done":""} ${lt?"":"locked"}"><button type="button" data-chapter="${O.key}" ${lt?"":"disabled"}>${mt?"✓":O.emoji} ${O.extra?"":`${cs(O)} `}${O.title}<span class="stars">${le}</span></button></li>`},C=Pi.filter(O=>ft.includes(O.key)).length;wt("side-list").innerHTML=`${Ji.map(S).join("")}<li class="story-more"><span>덧붙인 이야기</span><small>${C}/${Pi.length} · 순서 없이</small></li>${Pi.map(S).join("")}`}else{const S=ti.filter(C=>kt[C.key]).length;wt("side-title").textContent="미니 미션",wt("side-count").textContent=`${S}/${ti.length}`,wt("side-list").innerHTML=ti.map(C=>{const O=(yt==null?void 0:yt.key)===C.key,J=kt[C.key]?"★".repeat(kt[C.key])+"☆".repeat(3-kt[C.key]):"";return`<li class="${O?"now":""}"><button type="button" data-mission="${C.key}">${C.emoji} ${C.title}<span class="stars">${O?"진행 중":J||"시작점 →"}</span></button></li>`}).join("")}wt("coin-count").textContent=`🪙 ${ae.size}/${xo}`}wt("quest-list").addEventListener("click",S=>{const C=S.target.closest("button[data-go]");C&&Qt(C.dataset.go)}),wt("side-list").addEventListener("click",S=>{const C=S.target.closest("button[data-chapter]");if(C&&!R){const mt=Qn(C.dataset.chapter);xe(mt.start[0],mt.start[1],`${mt.emoji} ${cs(mt)} ${mt.title}`);return}const O=S.target.closest("button[data-mission]");if(!O||yt)return;const J=ti.find(mt=>mt.key===O.dataset.mission);xe(J.start[0],J.start[1],`${J.emoji} ${J.title}`)});function Ot(S){S!==Ut&&(yt&&Ho(),R&&lc(!1),Ut=S,$i(Bt,S),document.querySelectorAll(".mode-item").forEach(C=>C.setAttribute("aria-checked",String(C.dataset.mode===S))),U=null,S==="story"&&Ht(),Tt())}function Ht(){var O;const S=uh(ft)??((O=Pi.find(J=>!ft.includes(J.key)))==null?void 0:O.key);if(!S)return;const C=Qn(S);U={x:C.start[0],z:C.start[1],label:`${C.emoji} ${cs(C)} ${C.title}`}}wt("mode-switch").addEventListener("click",()=>{Ot(Ut==="story"?"tour":"story"),wt("intro").hidden&&(Ut==="story"?fe("story","이야기 여정","📖 여덟 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요."):Wt("🗺️ 미니 미션으로 바꿨어요",1500),i.focus())}),wt("quest").addEventListener("click",S=>{innerWidth<=760&&!S.target.closest("button")&&wt("quest").classList.toggle("open")});function oe(S,C){return zu(v.x,v.z,S,C)}function ue(S,C){return ts(S,C)>0||C>60}function Qt(S){const C=Ce.find(O=>O.key===S);C&&(Ne!==null&&_n(),D=ue(v.x,v.z)?[...zu(v.x,v.z,0,24),...Lu(0,24,S)]:Lu(v.x,v.z,S),b=D.shift()??null,U={x:C.door[0],z:C.door[1],label:`${C.emoji} ${C.place}`},z=!0,H=0,i.focus())}function xe(S,C,O){Ne!==null&&_n(),D=oe(S,C),b=D.shift()??null,U={x:S,z:C,label:O},z=!0,H=0,i.focus()}function Wt(S,C=3500){const O=wt("toast");O.textContent=S,O.hidden=!1,clearTimeout(O._h),O._h=window.setTimeout(()=>O.hidden=!0,C)}let Ze=0;function fe(S,C,O,J="",mt=2900){const lt=wt("banner");lt.className=`banner ${S}`,wt("banner-kicker").textContent=C,wt("banner-title").textContent=O,wt("banner-sub").textContent=J,lt.hidden=!0,lt.offsetWidth,lt.hidden=!1,clearTimeout(Ze),Ze=window.setTimeout(()=>lt.hidden=!0,mt)}function Te(S){var le;const C=wt("card");if(!S){C.hidden=!0,C.innerHTML="";return}const O=S.href.includes("duduri97.github.io"),J=yo.find(Yt=>Yt.key===S.key),mt=J&&!xt.has(S.key),lt=J?`<button type="button" class="${mt?"btn-primary":"btn-ghost"}" data-try>${J.emoji} 30초 체험${mt?"":" 다시"}</button>`:"";C.innerHTML=`
      <div class="card-top"><span class="emoji" aria-hidden="true">${S.emoji}</span><div><span class="d-label">${S.no} · ${S.place}</span><h2>${S.name}</h2></div></div>
      <p>${S.line}</p>
      <span class="stat">${S.stat}</span>
      <div class="actions">
        ${mt?lt:""}
        <a class="${mt?"btn-ghost":"btn-primary"}" href="${S.href}" target="_blank" rel="noreferrer" data-open>${O?"데모 열기 ↗":"저장소 열기 ↗"}</a>
        ${O?`<a class="btn-ghost" href="https://github.com/duduri97/${S.repo}" target="_blank" rel="noreferrer">GitHub</a>`:""}
        ${mt?"":lt}
      </div>
      ${Yi?"":`<span class="hint">${J?"<kbd>E</kbd> 체험 · ":""}<kbd>Enter</kbd> ${O?"데모":"저장소"} 열기 · 계속 걸으면 닫혀요</span>`}`,C.hidden=!1,ls("world_card_opened",S.key),U&&Math.hypot(U.x-S.door[0],U.z-S.door[1])<2&&(U=null),ht.has(S.key)||(ht.add(S.key),$i(g,[...ht]),Tt(),(le=window.portalBeacon)==null||le.trackAction(),!Xt&&ht.size>=Ce.length?(Xt=!0,Wt("🎉 프로젝트 5곳을 모두 둘러봤어요! 고마워요.",5e3)):Wt(`${S.emoji} ${S.place} 발견! (${ht.size}/${Ce.length})`,2200))}wt("card").addEventListener("click",S=>{k&&S.target.closest("[data-open]")&&ls("world_project_opened",k.key),k&&S.target.closest("[data-try]")&&hn(k.key)});const jt=wS(wt("room"),{started:S=>ls("world_try_started",S),solved:S=>{ls("world_try_completed",S),xt.add(S),$i(zt,[...xt]),Tt()},project:S=>ls("world_project_opened",S),closed:()=>{k&&Te(k),i.focus(),xt.size===yo.length&&!Xi(zt+"-all",0)&&($i(zt+"-all",1),Wt("🏅 체험 세 곳을 모두 풀었어요! 고마워요.",5e3))}});function hn(S){!Ra(S)||jt.current||(It.clear(),Y.x=Y.y=0,b=null,D=[],jt.open(S))}function Pe(S){ut&&(ut=null,Ft=null,$i(_e,1),wt("guide").hidden=!0,S&&(ls("world_guide_completed",Ut),Ut==="tour"&&Wt("👍 이제 자유롭게 다녀요. 남쪽 돌다리를 건너면 한옥 마을이에요 🏯",4500)))}function jn(){if(!ut||wt("intro").hidden===!1)return;const S=uS(ut,Ut,{x:v.x,z:v.z,yaw:A,nearBuilding:!!k,riding:Ne!==null,inStory:!!R});if(!S)return Pe(!0);const C=!yt&&!R;if(S!==Ft||wt("guide").hidden===C){Ft=S;const O=up[Ut];wt("guide-n").textContent=`${O.indexOf(S)+1}/${O.length}`,wt("guide-text").textContent=dS(S,Yi,ut.building),wt("guide").hidden=!C}}function Oi(){var C;if(!ut||yt||R)return null;if(Ft==="building")return((C=ut.building)==null?void 0:C.door)??null;if(Ft!=="scooter")return null;const S=[...ri].sort((O,J)=>Math.hypot(O.x-v.x,O.z-v.z)-Math.hypot(J.x-v.x,J.z-v.z))[0];return[S.x,S.z]}wt("guide-skip").addEventListener("click",()=>{Pe(!1),i.focus()});function Fn(S){en={npc:S,line:0},wt("talk-name").textContent=S.name,wt("talk-line").textContent=S.lines[0],wt("talk").hidden=!1,wt("card").hidden=!0}function ws(){if(en){if(en.line+=1,en.line>=en.npc.lines.length)return He();wt("talk-line").textContent=en.npc.lines[en.line]}}function He(){en=null,wt("talk").hidden=!0,k&&(wt("card").hidden=!1)}function Gn(S){Ne=S.id,b=null,D=[],Z=0,v={...v,x:S.x,z:S.z,y:S.y,vy:0,grounded:!0,heading:S.heading},A=S.heading+Math.PI,Wt("🛴 스쿠터 탑승! W 가속 · S 브레이크 · A/D 방향 · H 경적",2600)}function _n(){if(Ne===null)return;const S=ri[Ne];ri[Ne]={...S,speed:0};const[C,O]=ZM(S,m);v=ao(C,O),v.heading=S.heading,Ne=null}function Sn(){if(en)return{label:"다음",run:ws};if(R){const S=Ne===null?N1(R,v.x,v.z):null;if(S)return{label:S,run:()=>Qh(!0)}}else if(Ut==="story"&&!yt&&Ne===null){const S=L1(v.x,v.z,ft);if(S)return{label:`${S.emoji} ${cs(S)} 시작`,run:()=>xp(S.key)}}if(!yt&&!R&&Ut==="tour"){const S=c1(v.x,v.z);if(S)return{label:`${S.emoji} ${S.title} 시작`,run:()=>mp(S.key)}}if(Ne===null){const S=EM(v.x,v.z);if(S)return{label:`💬 ${S.name}`,run:()=>Fn(S)};if(k&&!R&&!yt&&Ra(k.key)){const{key:O}=k;return{label:`${yo.find(J=>J.key===O).emoji} 체험`,run:()=>hn(O)}}const C=jM(ri,v.x,v.z);return C?{label:"🛴 타기",run:()=>Gn(C)}:null}return{label:"내리기",run:_n}}function bn(){var S;(S=Sn())==null||S.run()}let Cn=null;function bi(){try{Cn??(Cn=new AudioContext);const S=Cn.currentTime;for(const[C,O]of[[660,0],[880,.14]]){const J=Cn.createOscillator(),mt=Cn.createGain();J.type="square",J.frequency.value=C,mt.gain.setValueAtTime(1e-4,S+O),mt.gain.exponentialRampToValueAtTime(.05,S+O+.02),mt.gain.exponentialRampToValueAtTime(1e-4,S+O+.12),J.connect(mt).connect(Cn.destination),J.start(S+O),J.stop(S+O+.13)}}catch{}Wt("빵빵! 🛴",900)}function Yr(S){Ne===null&&(Z=S,K=st+(S===2?3.2:2))}function mp(S){const C=ti.find(O=>O.key===S);yt=r1(S,st),U=null,b=null,D=[],S==="delivery"&&(Nt.visible=!0),S==="lanterns"&&(n.lanterns.forEach((O,J)=>u.setLantern(J,!1)),sl(rt).night<.6&&(L=h1(rt)+li*.06,Wt("🌇 해가 지는 중이에요…",2200))),fe("start","MISSION",`${C.emoji} ${C.title}`,C.brief),Tt(),Vo()}function Ho(){(yt==null?void 0:yt.key)==="delivery"&&(Nt.visible=!1),(yt==null?void 0:yt.key)==="lanterns"&&!kt.lanterns&&n.lanterns.forEach((S,C)=>u.setLantern(C,!1)),(yt==null?void 0:yt.key)==="lanterns"&&kt.lanterns&&n.lanterns.forEach((S,C)=>u.setLantern(C,!0)),yt=null,Tt(),Vo()}function Vo(){const S=wt("run");if(S.classList.toggle("story",!!R),R){const O=Qn(R.key);S.hidden=!1,S.innerHTML=`<span>${O.emoji} ${O.extra?"":`${cs(O)} `}${O.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,wt("run-p").textContent=Jh(),wt("run-stop").addEventListener("click",()=>{Wt("이야기를 멈췄어요. 보라색 표시에서 다시 시작할 수 있어요.",2200),lc(!1),i.focus()});return}if(!yt){S.hidden=!0,S.innerHTML="";return}const C=ti.find(O=>O.key===yt.key);S.hidden=!1,S.innerHTML=`<span>${C.emoji} ${C.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,wt("run-stop").addEventListener("click",()=>{Wt("미션을 멈췄어요.",1500),Ho(),i.focus()})}function gp(){var le;if(!yt)return;const S=ti.find(Yt=>Yt.key===yt.key),C=new Set(yt.done),O=a1(yt,n,v.x,v.z,st),J=st-yt.startedAt,mt=wt("run-t");if(mt){const Yt=S.limit?Math.max(0,S.limit-J):J;mt.textContent=`${Math.floor(Yt/60)}:${String(Math.floor(Yt%60)).padStart(2,"0")}`,mt.classList.toggle("low",!!S.limit&&Yt<15)}const lt=wt("run-p");if(lt&&(lt.textContent=yt.key==="delivery"?"→ 전망대":`${yt.done.size}/${yt.key==="errors"?5:n.lanterns.length}`),yt.key==="lanterns")for(const Yt of yt.done)C.has(Yt)||u.setLantern(Yt,!0);if(O)if(O.kind==="progress")Wt(yt.key==="errors"?`🧩 꼬인 도형을 고쳤어요 (${O.done}/${O.total})`:`🏮 청사초롱을 켰어요 (${O.done}/${O.total})`,1600);else if(O.kind==="success"){const Yt=kt[O.key]??0;kt[O.key]=Math.max(Yt,O.stars),$i(y,kt),fe("ok","MISSION CLEAR",`${"★".repeat(O.stars)}${"☆".repeat(3-O.stars)}`,`${S.title} 성공! ${Math.round(O.seconds)}초`),(le=window.portalBeacon)==null||le.trackAction(),Ho()}else fe("fail","MISSION FAILED","아쉬워요!",`${O.reason}. 시작점에서 다시 도전해요.`),Ho()}function _p(){ee.remove(Le,V,Pt,Q),bt.lost.parent===ee&&bt.setLostAt(ft.includes("sheep")?"fold":"hill")}function Go(S,C,O){v=ao(S,C),b=null,D=[],It.clear(),O&&(A=ka([S,C],O),v.heading=A+Math.PI),qo=!0}function Yh(S,C){Qc()!==C&&(Oy(C),tt=0,C?Go(...us[C].spawn,C==="water"?ds:[us[C].x+200,us[C].z]):Go(...S.start,[0,S.start[1]]))}function jh(S){if(S==="sea")Jc(!1),at.setOpen(!1);else if(S==="bread"){const C=ft.includes("bread");hs.forEach((O,J)=>At.setShared(J,C)),At.setBaskets(C)}else if(S==="sheep")bt.setLostAt(ft.includes("sheep")?"fold":"hill");else if(S!=="home")mi(S,ft.includes(S));else{const C=ft.includes("home");Fe.visible=C,$=C?"feast":"wait",T=[...Dr]}}function xp(S){var J;const C=Qn(S);Ne!==null&&_n(),Jt&&mi(Jt.key,!0),Jt=null,R=D1(S,st),U=null,b=null,D=[],jh(S),S==="bread"&&(hs.forEach((mt,lt)=>At.setShared(lt,!1)),At.setBaskets(!1),ee.add(Le)),S==="sheep"&&(bt.setLostAt("hill"),ee.add(V)),(S==="creation"||S==="cana")&&mi(S,!1),C.extra&&mi(S,!1),S==="zacchaeus"&&Hn.setActive(!0),S==="jonah"&&Nn.setActive(!0),S==="noah"&&(mi("noah",!1),Oe.setRain(!0)),S==="samaritan"&&(mi("samaritan",!1),zn=[v.x-1.6,v.z-1.6],si.startPassers()),S==="home"&&(Fe.visible=!1,$="wait",T=[...Dr]);const O=sl(rt);C.time==="night"&&O.night<.6?(L=Aa(rt,.86,li),Wt("🌙 밤이 되는 중이에요…",2200)):C.time==="dusk"&&!(O.dusk>.4&&O.phase>.5)?(L=Aa(rt,.73,li),Wt("🌇 해가 지는 중이에요…",2200)):C.time==="before-dawn"&&!(O.phase>.05&&O.phase<.18)&&(L=Aa(rt,.1,li),Wt("🌌 새벽이 오기 전, 어두운 밤이에요…",2200)),nt=st+1.5,fe("story",`${cs(C)} · 이야기 여정`,`${C.emoji} ${C.title}`,C.intro,4200),(J=window.portalBeacon)==null||J.trackAction(),ls("world_story_started",S),Tt(),Vo()}function lc(S){if(!R)return;const C=R.key;R=null,S&&ls("world_story_completed",C),_p(),Yh(Qn(C),null),!S||C==="water"?jh(C):Qn(C).extra&&(Jt={key:C,until:st+9}),Tt(),Vo()}function Zh(S){try{Cn??(Cn=new AudioContext);const C=Cn.currentTime,O=Cn.createOscillator(),J=Cn.createGain();O.type="sawtooth",O.frequency.setValueAtTime(520,C),O.frequency.linearRampToValueAtTime(430,C+.45);const mt=Cn.createOscillator(),lt=Cn.createGain();mt.frequency.value=22,lt.gain.value=30,mt.connect(lt).connect(O.frequency),J.gain.setValueAtTime(1e-4,C),J.gain.exponentialRampToValueAtTime(Math.max(2e-4,.05*S),C+.05),J.gain.exponentialRampToValueAtTime(1e-4,C+.5),O.connect(J).connect(Cn.destination),O.start(C),mt.start(C),O.stop(C+.52),mt.stop(C+.52)}catch{}}function Kh(){if(!R||ot!==null)return null;const S=Tr(R);return S.hidden?null:S.targets.includes("father")?T:Gu(R,v.x,v.z)}function Jh(){if(!R)return"";const S=Tr(R);if(R.key==="sheep"&&R.step===0){const C=Wu(Math.hypot(wr[0]-v.x,wr[1]-v.z));return C>.88?"바로 옆이에요!":C>.7?"메에— 아주 가까워요":C>.45?"메에— 소리가 커져요":C>.2?"메에… 멀리서 들려요":"소리가 안 들려요"}if(R.key==="creation")return`${S.hint} (${R.done.size}/7일)`;if(R.key==="noah"&&R.step===0)return`${S.hint} (${R.done.size}/7쌍)`;if(R.key==="cana"&&R.step<6){const C=Math.floor(R.step/2)*2+(R.step%2===1?R.done.size:0);return`${S.hint} · 항아리 ${C}/6`}return R.key==="bread"&&R.step===0?`${S.hint} (${R.done.size}/${S.targets.length}) · 떡 5 · 물고기 2`:R.key==="water"&&R.step===1?tt>.05?"가라앉고 있어요! 불빛 쪽으로 눈을 돌려요":S.hint:S.targets.length>1?`${S.hint} (${R.done.size}/${S.targets.length})`:S.hint}function vp(S){var O;const C=Qn(S.key);switch(S.effect){case"create":case"rest":{const J=S.kind==="step"?S.done:7;Ee.setDay(J),J===1&&(L=Aa(rt,.3,li));const mt=[["💡 빛이 생겼어요","깜깜한 어둠 속에 첫 빛이 비쳐요"],["☁️ 하늘과 물","위로는 구름, 아래로는 물이 나뉘어요"],["🌱 땅과 풀과 나무","분수 둘레에 풀꽃과 나무가 자라요"],["☀️ 해와 달","낮과 밤을 비출 빛이 걸렸어요"],["🐟 물고기와 새","물에는 물고기, 하늘에는 새가 날아요"],["🐄 들짐승과 사람","동물들이 모이고, 사람도 함께 있어요"]];J<7?fe("story",`${["첫","둘","셋","넷","다섯","여섯"][J-1]}째 날`,mt[J-1][0],mt[J-1][1],2400):Yr(1);break}case"gather":{const J=vo.findIndex(mt=>mt===S.at);if(J>=0&&!Yn.includes(J)){Yn.push(J);const mt=Oe.pairs[J].position;pi.push([mt.x,mt.z]),Wt(`🐾 ${Y1[lp[J]]} 한 쌍이 따라와요 (${Yn.length}/${vo.length})`,2e3)}Yn.length===vo.length&&fe("story","노아의 방주","🐾 일곱 쌍이 다 모였어요","서쪽 바닷가의 방주로 데려가요.",2800);break}case"rainbow":Yn.forEach(J=>Oe.resetPair(J,!0)),Yn=[],pi=[],Oe.setRain(!1),Oe.setRainbow(!0);break;case"draw":ee.add(Pt),Wt("🪣 물을 길었어요",1400);break;case"pour":case"wine":{const J=Lr.findIndex(mt=>mt===S.at);J>=0&&gn.setFilled(J,!0),(S.effect==="wine"||S.kind==="step"&&S.done===S.total)&&ee.remove(Pt),S.effect==="wine"&&(gn.setWine(!0),ee.add(Q),fe("story","가나의 혼인잔치","🍷 물이 포도주가 되었어요","한 잔 떠서 잔치를 맡은 이에게 가져가요."));break}case"wedding":ee.remove(Q),gn.setFeast(!0);break;case"bandage":si.setStage("bandaged"),Wt("🩹 상처를 씻고 싸맸어요",1800);break;case"mount":si.setStage("riding"),Wt("🫏 나그네를 나귀에 태웠어요. 천천히 걸어요",2400);break;case"inn":si.setStage("inn"),zn=null;break;case"sea-open":Jc(!0),at.setOpen(!0),fe("story","홍해를 건너다","🌊 바다가 갈라졌어요!","양옆에 물이 벽처럼 섰어요. 마른 땅을 밟고 건너요.");break;case"sea-close":Jc(!1),at.setOpen(!1);break;case"share":{let J=0;hs.forEach(([mt,lt],le)=>{Math.hypot(mt-v.x,lt-v.z)<Math.hypot(hs[J][0]-v.x,hs[J][1]-v.z)&&(J=le)}),At.setShared(J,!0),S.kind==="step"&&Wt(`🍞 나눴어요 (${S.done}/${S.total}) · 바구니는 그대로 떡 5개, 물고기 2마리`,2200);break}case"baskets":At.setBaskets(!0),ee.remove(Le);break;case"carry":ee.add(bt.lost),bt.lost.position.set(0,1.55,-.35),bt.lost.rotation.set(0,Math.PI/2,0),bt.lost.scale.setScalar(.62),Zh(1),fe("story","잃은 양 한 마리","🐑 찾았다!","어깨에 메고 우리로 돌아가요.");break;case"fold":ee.remove(V),bt.setLostAt("fold");break;case"father-run":$="run",Wt("🏮 저 멀리 대문에서 누군가 달려와요",2600);break;case"embrace":$="walk",Yr(1),fe("story","돌아온 아들","🤗 아버지가 꼭 안아 줘요",'"어서 오너라. 잔치를 열자꾸나."');break;case"feast":$="feast",Fe.visible=!0,n.lanterns.forEach((J,mt)=>u.setLantern(mt,!0));break;case"blocked":Wt("👀 키 큰 이웃들에 가려 하나도 안 보여요. 저 느티나무라면…",3200);break;case"climb":case"see":ot=S.kind==="step"?S.done-1:null,b=null,D=[],S.effect==="climb"?Wt(`🌳 영차! (${(ot??0)+1}/3)`,1e3):(Hn.setStage("passing"),A=ka([Oa[2][0],Oa[2][2]],[22,606]),I=.42,fe("story","삭개오","🏮 등불 행렬이 보여요!","환한 빛이 마을 길을 따라 다가와요."));break;case"down":ot=null,Go(16.8,596.3,[40,597.5]),Hn.setStage("stopped"),fe("story","삭개오",'"어서 내려오너라"','"오늘은 네 집에 머물고 싶구나."');break;case"welcome":Hn.setStage("home"),Wt("🍚 손님을 맞아 밥상을 차렸어요. 이제 이웃에게 갚을 차례예요",2800);break;case"repay":case"fourfold":{const J=Gs.findIndex(mt=>mt===S.at);J>=0&&Hn.setRepaid(J,!0),S.kind==="step"&&Wt(`🪙 한 닢은 네 닢으로 (${S.done}/${S.total})`,1600);break}case"sail":Vn.setStage("sea"),Gt=st,Ct=!1,fe("story","물 위를 걷다","✨ 물 위에 빛이 있어요","불빛을 화면 가운데 두고 걸어요. 눈을 돌리면 가라앉아요.",4200);break;case"calm":tt=0,Vn.setStage("calm"),fe("story","물 위를 걷다","🤝 두려워하지 않아도 돼요","바람이 멎었어요. 함께 배로 돌아가요.");break;case"ashore":break;case"storm":Nn.setStage("storm"),Oe.setRain(!0),fe("story","요나와 큰 물고기","⛈️ 폭풍이 몰아쳐요!","뱃머리 앞으로 커다란 물고기가 떠올라요.");break;case"swallow":Nn.setStage("belly"),Oe.setRain(!1),fe("story","요나와 큰 물고기","🐋 물고기 뱃속","깜깜하지만 다친 데는 없어요. 등불을 켜 볼까요?");break;case"lamp":case"three-days":{const J=Gh.findIndex(mt=>mt===S.at);J>=0&&Nn.setLamp(J,!0),Wt(S.effect==="three-days"?"🏮 셋째 날. 안쪽에서 따뜻한 빛이 비쳐요":`🏮 ${S.kind==="step"&&S.done===2?"둘째":"첫째"} 날이 지나요`,2e3);break}case"spit":Nn.setStage("ashore"),fe("story","요나와 큰 물고기","🏖️ 다시 땅을 밟았어요","물고기가 바닷가에 내려 주고 돌아가요.");break;case"city":Nn.setStage("city");break}if(S.kind==="step"&&R&&C.extra&&Yh(C,Tr(R).zone??null),S.kind==="done"){ft.includes(S.key)||ft.push(S.key),$i(Mt,ft),lc(!0);const J=!C.extra&&uh(ft)===null;fe("ok",`${cs(C)} 끝 · 모티브: ${C.motif}`,`${C.emoji} ${C.title}`,C.outro,5200),(O=window.portalBeacon)==null||O.trackAction(),J?window.setTimeout(()=>Wt("📖 처음 이레부터 잔치까지, 이야기 여정을 모두 마쳤어요. 함께 걸어 줘서 고마워요!",6e3),5400):Pi.every(mt=>ft.includes(mt.key))&&C.extra?window.setTimeout(()=>Wt("📖 덧붙인 이야기 세 편도 모두 만났어요. 고마워요!",5e3),5400):Ht()}}function Qh(S=!1){if(!R)return;const C=U1(R,v.x,v.z,st,{act:S,father:T});if(C&&vp(C),!R)return;const O=wt("run-p");O&&(O.textContent=Jh());const J=wt("run-t");if(J){const mt=st-R.startedAt;J.textContent=`${Math.floor(mt/60)}:${String(Math.floor(mt%60)).padStart(2,"0")}`}if(R.key==="sheep"&&R.step===0&&st>nt){const mt=Wu(Math.hypot(wr[0]-v.x,wr[1]-v.z));nt=st+2.6-mt*1.4,mt>.15&&Zh(mt*mt)}}function yp(S){if((R==null?void 0:R.key)!=="water"||R.step!==1)return;const C=[v.x,v.z],O=st-Gt,J=Pa?0:k1(O);A+=J*S,J&&!Ct&&(Ct=!0,Wt(Yi?"💨 바람이 불어요! 화면을 끌어 불빛을 다시 봐요":"💨 바람이 불어요! 마우스로 끌어 불빛을 다시 봐요",3e3)),tt=O1(tt,F1(A,C,ds),S,Yi?1.05:ap),tt>=1&&(tt=0,Gt=st,Go(...us.water.spawn,ds),Wt("🤝 손을 내밀어 건져 주었어요. 불빛을 보며 다시 걸어 봐요",3400))}const tf={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyQ:"q",KeyZ:"q",KeyC:"c"};addEventListener("keydown",S=>{var O;if(wt("intro").hidden===!1||jt.current||S.target.closest("input, textarea, summary, a, button")&&S.code!=="Escape"&&(S.code==="Space"||S.code==="Enter")||!wt("bigmap").hidden&&S.code!=="KeyM"&&S.code!=="Escape")return;const C=tf[S.code];C?(It.add(C),C!=="q"&&C!=="c"&&(b=null,D=[],Z&&(Z=0)),S.preventDefault()):S.code==="Space"?(F=!0,S.preventDefault()):S.code==="KeyE"&&!S.repeat?bn():S.code==="KeyH"&&!S.repeat?bi():S.code==="Digit1"&&!S.repeat?Yr(1):S.code==="Digit2"&&!S.repeat?Yr(2):S.code==="KeyM"&&!S.repeat?Qs():S.code==="KeyR"&&!S.repeat?(X=!X,wt("btn-run").setAttribute("aria-pressed",String(X)),Wt(X?"🏃 달리기 켜짐":"🚶 걷기",1200)):S.code==="Enter"&&k?(O=wt("card").querySelector("[data-open]"))==null||O.click():S.code==="Escape"&&(Ha.open=!1,wt("bigmap").hidden||Qs(!1),en&&He()),S.shiftKey&&It.add("shift")}),addEventListener("keyup",S=>{const C=tf[S.code];C&&It.delete(C),S.shiftKey||It.delete("shift")}),addEventListener("blur",()=>It.clear());const ef=new tu;let Zn=null,hc=!1;if(i.addEventListener("pointerdown",S=>{i.setPointerCapture(S.pointerId),Zn={id:S.pointerId,x:S.clientX,y:S.clientY,moved:!1}}),i.addEventListener("pointermove",S=>{if(!Zn||Zn.id!==S.pointerId)return;const C=S.clientX-Zn.x,O=S.clientY-Zn.y;!Zn.moved&&Math.hypot(C,O)<5||(Zn.moved=!0,hc=!0,i.classList.add("dragging"),A-=C*.006,I=Math.min(1.25,Math.max(.08,I+O*.004)),Zn.x=S.clientX,Zn.y=S.clientY)}),i.addEventListener("pointerup",S=>{if(!Zn||Zn.id!==S.pointerId)return;const C=!Zn.moved;if(Zn=null,hc=!1,i.classList.remove("dragging"),!C||Ne!==null)return;const O=i.getBoundingClientRect();ef.setFromCamera(new dt((S.clientX-O.left)/O.width*2-1,-((S.clientY-O.top)/O.height)*2+1),x);const J=ef.intersectObjects(f,!1)[0];J&&(D=[],b=[J.point.x,J.point.z],z=!1,H=0)}),i.addEventListener("wheel",S=>{S.preventDefault(),w=Math.min(40,Math.max(5,w*(1+Math.sign(S.deltaY)*.1)))},{passive:!1}),Yi){document.querySelector(".intro-keys").innerHTML="<li>왼쪽 원으로 이동</li><li>노란 버튼: 타기·대화</li><li>끌어서 시점</li><li>지도 눌러 크게</li>";const S=wt("joy"),C=wt("joy-knob");let O=null;const J=lt=>{const le=S.getBoundingClientRect();let Yt=(lt.clientX-(le.left+le.width/2))/(le.width/2),Ke=(lt.clientY-(le.top+le.height/2))/(le.height/2);const We=Math.hypot(Yt,Ke);We>1&&(Yt/=We,Ke/=We),Y.x=Yt,Y.y=-Ke,C.style.transform=`translate(${Yt*34}px, ${Ke*34}px)`,b=null,Z=0};S.addEventListener("pointerdown",lt=>{O=lt.pointerId,S.setPointerCapture(lt.pointerId),J(lt)}),S.addEventListener("pointermove",lt=>lt.pointerId===O&&J(lt));const mt=()=>{O=null,Y.x=Y.y=0,C.style.transform=""};S.addEventListener("pointerup",mt),S.addEventListener("pointercancel",mt),wt("btn-jump").addEventListener("click",()=>Ne!==null?bi():F=!0),wt("btn-run").addEventListener("click",()=>{X=!X,wt("btn-run").setAttribute("aria-pressed",String(X))}),wt("btn-act").addEventListener("click",bn),wt("btn-emote").addEventListener("click",()=>Yr(Z===1?2:1))}const Wo=-580,Xo=-580,nf=1160,Mp=1450,Ye=Ds?1:1.4,Es=document.createElement("canvas");Es.width=Math.round(nf*Ye),Es.height=Math.round(Mp*Ye),(function(){const C=Es.getContext("2d"),O=lt=>(lt-Wo)*Ye,J=lt=>(lt-Xo)*Ye;C.fillStyle="#9ed8e6",C.fillRect(0,0,Es.width,Es.height);const mt=(lt,le,Yt,Ke)=>{C.beginPath();for(let We=0;We<=160;We++){const nn=We/160*Math.PI*2,wi=Yt(nn)-Ke,Ei=lt+wi*Math.cos(nn),Ti=le-wi*Math.sin(nn);We?C.lineTo(O(Ei),J(Ti)):C.moveTo(O(Ei),J(Ti))}C.closePath()};for(const[lt,le]of[[0,"#efe0bd"],[8,"#cfe7b5"]])mt(0,0,Yt=>Fo(Yt)/Wn,lt),C.fillStyle=le,C.fill(),mt(Dn.x,Dn.z,Nh,lt),C.fillStyle=le,C.fill();C.fillStyle="#bfe0a2";for(const lt of e.parks)C.fillRect(O(lt.x-lt.hx),J(lt.z-lt.hz),lt.hx*2*Ye,lt.hz*2*Ye);C.strokeStyle="#ffffff";for(const lt of e.roads)C.lineWidth=Math.max(2,lt.width*Ye),C.beginPath(),lt.horizontal?(C.moveTo(O(lt.from),J(lt.at)),C.lineTo(O(lt.to),J(lt.at))):(C.moveTo(O(lt.at),J(lt.from)),C.lineTo(O(lt.at),J(lt.to))),C.stroke();C.fillStyle="rgba(113, 113, 122, 0.4)";for(const lt of e.buildings)C.fillRect(O(lt.x-lt.hx),J(lt.z-lt.hz),lt.hx*2*Ye,lt.hz*2*Ye);C.strokeStyle="#f8f5ee",C.lineCap="round",C.lineWidth=4*Ye;for(const lt of Ce)C.beginPath(),C.moveTo(O(0),J(0)),C.lineTo(O(lt.door[0]),J(lt.door[1])),C.stroke();C.lineWidth=6*Ye,C.beginPath(),C.moveTo(O(0),J(0)),C.lineTo(O(0),J(Zt.z0)),C.stroke(),C.fillStyle="#d6cdbb",C.fillRect(O(Zt.x-Zt.half),J(Zt.z0),Zt.half*2*Ye,(Zt.z1-Zt.z0)*Ye),C.beginPath(),C.arc(O(0),J(0),Li*Ye,0,Math.PI*2),C.fillStyle="#f8f5ee",C.fill(),C.strokeStyle="#e2cfa8";for(const lt of n.lanes)C.lineWidth=lt.width*Ye,C.beginPath(),C.moveTo(O(lt.a[0]),J(lt.a[1])),C.lineTo(O(lt.b[0]),J(lt.b[1])),C.stroke();C.fillStyle="#4b5563";for(const lt of n.houses)C.fillRect(O(lt.x-lt.hx),J(lt.z-lt.hz),lt.hx*2*Ye,lt.hz*2*Ye);C.fillStyle="#6fb7c4",C.beginPath(),C.ellipse(O(Ue.x),J(Ue.z),Ue.rx*Ye,Ue.rz*Ye,0,0,Math.PI*2),C.fill(),C.fillStyle="#b4432f",C.fillRect(O(n.pavilion.x-4),J(n.pavilion.z-4),8*Ye,8*Ye)})();const fc=wt("minimap"),Vt=fc.getContext("2d"),Ts=120;function Sp(){if(yt){const C=Hu(yt,n,v.x,v.z);if(C)return{pts:oe(C[0],C[1]),label:""}}if(R){const C=Kh();return C?{pts:R.key==="sea"?[C]:oe(C[0],C[1]),label:""}:null}if(U)return b?{pts:[b,...D],label:U.label}:{pts:oe(U.x,U.z),label:U.label};const S=Oi();return S&&{pts:oe(S[0],S[1]),label:""}}function bp(){const S=fc.width,C=S/2/Ts,O=Math.cos(A),J=Math.sin(A),mt=(ne,De)=>{const xn=(ne-v.x)*C,vt=(De-v.z)*C;return[S/2+xn*O-vt*J,S/2+xn*J+vt*O]},lt=([ne,De],xn)=>{const vt=ne-S/2,de=De-S/2,pe=Math.hypot(vt,de),ke=S/2-xn;return pe>ke?[S/2+vt/pe*ke,S/2+de/pe*ke]:[ne,De]};Vt.setTransform(1,0,0,1,0,0),Vt.fillStyle="#9ed8e6",Vt.fillRect(0,0,S,S),Vt.save(),Vt.translate(S/2,S/2),Vt.rotate(A),Vt.scale(C/Ye,C/Ye),Vt.translate(-(v.x-Wo)*Ye,-(v.z-Xo)*Ye),Vt.drawImage(Es,0,0),Vt.restore();const le=Sp();if(le){const ne=[mt(v.x,v.z),...le.pts.map(([xn,vt])=>mt(xn,vt))];for(const[xn,vt]of[[9,"rgba(66, 32, 6, 0.55)"],[5,"#facc15"]])Vt.lineWidth=xn,Vt.strokeStyle=vt,Vt.lineJoin="round",Vt.lineCap="round",Vt.beginPath(),ne.forEach(([de,pe],ke)=>ke?Vt.lineTo(de,pe):Vt.moveTo(de,pe)),Vt.stroke();const De=lt(ne[ne.length-1],14);Vt.beginPath(),Vt.arc(De[0],De[1],9,0,Math.PI*2),Vt.fillStyle="#facc15",Vt.fill(),Vt.lineWidth=3,Vt.strokeStyle="#422006",Vt.stroke()}Vt.fillStyle="#eab308",P.forEach((ne,De)=>{if(ae.has(De)||Math.hypot(ne.x-v.x,ne.z-v.z)>Ts)return;const[xn,vt]=mt(ne.x,ne.z);Vt.beginPath(),Vt.arc(xn,vt,4.5,0,Math.PI*2),Vt.fill()});for(const ne of ri){if(ne.id===Ne||Math.hypot(ne.x-v.x,ne.z-v.z)>Ts)continue;const[De,xn]=mt(ne.x,ne.z);Vt.fillStyle="#0d9488",Vt.fillRect(De-5,xn-5,10,10)}for(const ne of ks){if(Math.hypot(ne.x-v.x,ne.z-v.z)>Ts)continue;const[De,xn]=mt(ne.x,ne.z);Vt.beginPath(),Vt.arc(De,xn,5,0,Math.PI*2),Vt.fillStyle="#ffffff",Vt.fill(),Vt.lineWidth=2.5,Vt.strokeStyle="#7c3aed",Vt.stroke()}const Yt=(ne,De,xn,vt=16)=>{Vt.beginPath(),Vt.arc(ne[0],ne[1],vt,0,Math.PI*2),Vt.fillStyle=De,Vt.fill(),Vt.lineWidth=3,Vt.strokeStyle="#ffffff",Vt.stroke(),Vt.fillStyle="#ffffff",Vt.font=`bold ${vt+1}px sans-serif`,Vt.textAlign="center",Vt.textBaseline="middle",Vt.fillText(xn,ne[0],ne[1]+1)};if(!yt&&Ut==="tour")for(const ne of ti)Math.hypot(ne.start[0]-v.x,ne.start[1]-v.z)<Ts*1.6&&Yt(lt(mt(...ne.start),18),"#eab308",ne.emoji,13);if(!R&&Ut==="story")for(const ne of Ta(ft)){const De=Qn(ne);Math.hypot(De.start[0]-v.x,De.start[1]-v.z)<Ts*(De.extra?1:2.5)&&Yt(lt(mt(...De.start),18),"#7c3aed",De.emoji,13)}(R==null?void 0:R.key)==="home"&&$!=="wait"&&Yt(lt(mt(...T),14),"#78716c","🏠",10);for(const ne of Ce)Yt(lt(mt(ne.x,ne.z),20),ht.has(ne.key)?"#059669":"#4f46e5",String(ne.no));const Ke=lt(mt(v.x,v.z-Ts*3),13),We=wt("map-n");We.style.left=`${Ke[0]/S*100}%`,We.style.top=`${Ke[1]/S*100}%`;const nn=Math.sin(v.heading),wi=Math.cos(v.heading),Ei=nn*O-wi*J,Ti=nn*J+wi*O;Vt.save(),Vt.translate(S/2,S/2),Vt.rotate(Math.atan2(Ei,-Ti)),Vt.beginPath(),Vt.moveTo(0,-17),Vt.lineTo(12,12),Vt.lineTo(0,6),Vt.lineTo(-12,12),Vt.closePath(),Vt.fillStyle=Ne!==null?"#0d9488":"#18181b",Vt.fill(),Vt.strokeStyle="#ffffff",Vt.lineWidth=3,Vt.stroke(),Vt.restore()}fc.addEventListener("click",()=>Qs(!0));const es=wt("bigmap-canvas"),je=es.getContext("2d"),$o=es.width/nf,ki=(S,C)=>[(S-Wo)*$o,(C-Xo)*$o];function wp(){je.drawImage(Es,0,0,es.width,es.height),je.font="700 16px Pretendard, sans-serif",je.textAlign="center",je.fillStyle="rgba(24, 24, 27, 0.75)";const[S,C]=ki(Dn.x+95,Dn.z-150);je.fillText("🏯 한옥 마을",S,C);const[O,J]=ki(Zt.x+30,(Zt.z0+Zt.z1)/2);je.fillText("돌다리",O,J);const mt=(Yt,Ke,We,nn)=>{je.beginPath(),je.arc(Yt[0],Yt[1],nn,0,Math.PI*2),je.fillStyle=Ke,je.fill(),je.lineWidth=3,je.strokeStyle="#fff",je.stroke(),je.fillStyle="#fff",je.font=`bold ${nn}px sans-serif`,je.textBaseline="middle",je.fillText(We,Yt[0],Yt[1]+1)};if(Ut==="tour")for(const Yt of ti)mt(ki(...Yt.start),"#eab308",Yt.emoji,15);else for(const Yt of Ta(ft))mt(ki(...Qn(Yt).start),"#7c3aed",Qn(Yt).emoji,15);for(const Yt of Ce)mt(ki(Yt.x,Yt.z),ht.has(Yt.key)?"#059669":"#4f46e5",String(Yt.no),15);const[lt,le]=ki(v.x,v.z);je.beginPath(),je.arc(lt,le,8,0,Math.PI*2),je.fillStyle="#18181b",je.fill(),je.lineWidth=3,je.strokeStyle="#facc15",je.stroke()}function Qs(S=wt("bigmap").hidden){wt("bigmap").hidden=!S,S?wp():i.focus()}wt("bigmap-close").addEventListener("click",()=>Qs(!1)),wt("bigmap").addEventListener("click",S=>{S.target===wt("bigmap")&&Qs(!1)}),es.addEventListener("click",S=>{const C=es.getBoundingClientRect(),O=(S.clientX-C.left)/C.width*es.width,J=(S.clientY-C.top)/C.height*es.height;Qs(!1);for(const le of Ce){const[Yt,Ke]=ki(le.x,le.z);if(Math.hypot(O-Yt,J-Ke)<22)return Qt(le.key)}if(Ut==="story")for(const le of Ta(ft)){const Yt=Qn(le),[Ke,We]=ki(...Yt.start);if(Math.hypot(O-Ke,J-We)<22&&!R)return xe(Yt.start[0],Yt.start[1],`${Yt.emoji} ${cs(Yt)} ${Yt.title}`)}for(const le of ti){const[Yt,Ke]=ki(...le.start);if(Ut==="tour"&&Math.hypot(O-Yt,J-Ke)<22&&!yt)return xe(le.start[0],le.start[1],`${le.emoji} ${le.title}`)}const mt=O/$o+Wo,lt=J/$o+Xo;Po(mt,lt,m)||xe(mt,lt,"📍 고른 곳")});const Ep=new se("#d4eaf7"),Tp=new se("#f7c59f"),Ap=new se("#1b2140"),uc=new se,Rp=h.material,Cp=new se("#7cc6e2"),Pp=new se("#1e3a5f"),Ip=new se("#4b5563");let sf="";function Lp(){const S=sl(rt);uc.copy(Ep).lerp(Tp,S.dusk*.85).lerp(Ap,S.night).lerp(Ip,Dt*.8*(1-S.night)),o.background.copy(uc),o.fog.color.copy(uc),c.intensity=.15+2.3*S.sun*(1-.65*Dt),c.color.set("#fff6e8").lerp(new se("#ffb070"),S.dusk),l.intensity=.5+1.4*S.sun*(1-.35*Dt),l.color.set("#ffffff").lerp(new se("#7d8ad6"),S.night),l.groundColor.set("#a9c99a").lerp(new se("#2b3350"),S.night),Rp.color.copy(Cp).lerp(Pp,S.night),u.setNight(S.night),d.setNight(S.night);for(const O of Bo)O.setHeadlight(S.night);const C=S.night>.5?"🌙 밤":S.dusk>.4?S.phase<.5?"🌅 새벽":"🌇 노을":"☀️ 낮";return C!==sf&&(sf=C,wt("clock").textContent=C),S.night}function rf(){const S=i.getBoundingClientRect();t.setSize(S.width,S.height,!1),x.aspect=S.width/Math.max(1,S.height),x.fov=x.aspect<.8?70:55,x.updateProjectionMatrix()}addEventListener("resize",()=>{rf(),jt.current&&t.render(o,x)}),rf();const of=new N,af=new N,oi=new N;let qo=!0,dc=0,cf=0;const lf=new $0;Ir.far=Ds?95:150;const pc=new tu,hf=[];o.traverse(S=>{["buildings","landmark","houses","gate","pavilion","belly"].includes(S.name)&&hf.push(S)});function Dp(S){const C=Ne!==null?Math.max(w,16):ot!==null?Math.min(w,9):Qc()==="belly"?Math.min(w,11):w,O=Ne!==null?Math.min(I,.32):I,J=v.x+Math.sin(A)*Math.cos(O)*C,mt=v.z+Math.cos(A)*Math.cos(O)*C;let lt=v.y+1.7+Math.sin(O)*C;const le=new N(v.x,v.y+1.6,v.z),Yt=new N(J,lt,mt),Ke=Yt.distanceTo(le);pc.set(le,Yt.sub(le).normalize()),pc.far=Ke;const We=pc.intersectObjects(hf,!0)[0],nn=We?Math.max(2.2,We.distance-.7)/Ke:1,wi=v.x+(J-v.x)*nn,Ei=v.z+(mt-v.z)*nn;lt=v.y+1.7+(lt-v.y-1.7)*nn,lt=Math.max(lt,te(wi,Ei)+1.2),oi.set(wi,lt,Ei);const Ti=qo||Pa?1:1-Math.exp(-S*10);of.lerp(oi,Ti),af.lerp(oi.set(v.x,v.y+1.6,v.z),qo?1:1-Math.exp(-S*14)),x.position.copy(of),x.lookAt(af),qo=!1}function ff(S,C,O,J){oi.set(S,C,O);const mt=oi.distanceTo(x.position);return oi.project(x),oi.z<1&&mt<J&&Math.abs(oi.x)<1.1&&Math.abs(oi.y)<1.1?[(oi.x+1)/2*i.clientWidth,(1-oi.y)/2*i.clientHeight]:null}let uf="";function mc(){const S=lf.getDelta();if(jt.current){requestAnimationFrame(mc);return}const C=Math.min(.05,S),O=lf.elapsedTime;st+=C,L!==null?(rt=Math.min(L,rt+Math.min(1,S)*li*.12),rt>=L&&(L=null)):Pa||(rt+=C),Dt+=(((R==null?void 0:R.key)==="jonah"&&Qc()==="ship"?1:0)-Dt)*Math.min(1,C*1.5),cf=Lp(),It.has("q")&&(A+=C*1.8),It.has("c")&&(A-=C*1.8);const J=(It.has("f")?1:0)-(It.has("b")?1:0)+Y.y,mt=(It.has("r")?1:0)-(It.has("l")?1:0)+Y.x;let lt=0;if(Ne!==null){const vt=YM(ri[Ne],{throttle:Math.max(-1,Math.min(1,J)),steer:Math.max(-1,Math.min(1,mt))},C,m);if(ri[Ne]=vt,vt.bumped&&Math.abs(vt.speed)>2&&Wt("쿵! 💥",700),v={...v,x:vt.x,z:vt.z,y:vt.y,heading:vt.heading,moving:Math.abs(vt.speed)>.2,grounded:!0,vy:0},lt=Math.abs(vt.speed),qr+=(mt-qr)*Math.min(1,C*8),!hc&&!It.has("q")&&!It.has("c")&&Math.abs(vt.speed)>1){const de=vt.heading+Math.PI,pe=Math.atan2(Math.sin(de-A),Math.cos(de-A));A+=pe*Math.min(1,C*2.5)}}else if(ot!==null){const[vt,de,pe]=Oa[ot],ke=1-Math.exp(-C*9),Tn=te(Er[0],Er[1])+de;v={...v,x:v.x+(vt-v.x)*ke,z:v.z+(pe-v.z)*ke,y:v.y+(Tn-v.y)*ke,vy:0,grounded:!0,moving:!1},ot===2&&(v.heading=.35),F=!1,b=null}else{const vt=X||It.has("shift")||Math.hypot(Y.x,Y.y)>.95;let[de,pe]=tM({forward:J,right:mt,run:vt,yaw:A});if(de===0&&pe===0&&b){const Tn=nM(v,b,vt||z);Tn?[de,pe]=Tn:b=D.shift()??null}tt>0&&(de*=1-.7*tt,pe*=1-.7*tt);const ke=[v.x,v.z];v=eM(v,de,pe,F&&!Z,C,m),F=!1,b&&Math.hypot(v.x-ke[0],v.z-ke[1])<.01?(H+=C,H>.6&&(b=null,D=[])):H=0,lt=Math.hypot(de,pe)*(v.moving?1:0),lt>.5&&Z&&(Z=0)}Z&&st>K&&(Z=0),v.grounded&&!gt&&(et=O),gt=v.grounded;const le=Ne!==null?ri[Ne]:null;qt.position.set(v.x,v.y+(le?.55:0)-tt*1.5,v.z);const Yt=v.heading-qt.rotation.y;qt.rotation.y+=Math.atan2(Math.sin(Yt),Math.cos(Yt))*Math.min(1,C*(le?20:12)),le&&qt.position.add(oi.set(-Math.sin(le.heading)*.25,0,-Math.cos(le.heading)*.25)),qt.animate(O,{speed:lt,grounded:v.grounded,emote:Z,riding:!!le,landed:O-et}),ri.forEach((vt,de)=>{const pe=Bo[de];pe.position.set(vt.x,vt.y,vt.z),pe.rotation.y=vt.heading,pe.setSpeed(vt.speed*C*20,de===Ne?qr:0)}),Ir.x=v.x,Ir.z=v.z,ks.forEach((vt,de)=>{const pe=ko[de],Tn=Math.hypot(v.x-vt.x,v.z-vt.z)<6?Math.atan2(v.x-vt.x,v.z-vt.z):vt.heading,Yo=Math.atan2(Math.sin(Tn-pe.rotation.y),Math.cos(Tn-pe.rotation.y));pe.rotation.y+=Yo*Math.min(1,C*4),pe.animate(O+de*1.7,{speed:0,grounded:!0,emote:(en==null?void 0:en.npc)===vt?1:0,riding:!1,landed:9})}),en&&Math.hypot(v.x-en.npc.x,v.z-en.npc.z)>Jd+2&&He();const Ke=t1(P,ae,v.x,v.z);if(Ke.length){for(const de of Ke)ae.add(de),G.pop(de);$i(M,[...ae]),Tt();const vt=wt("coin-count");vt.classList.remove("bump"),vt.offsetWidth,vt.classList.add("bump"),ae.size>=xo?fe("ok","COLLECTION","🪙 엽전 30개 완성!","섬 구석구석을 다 돌아봤네요. 고마워요!"):Wt(`🪙 엽전 ${ae.size}/${xo}`,900)}gp(),Qh(),yp(C),G.update(O,ae),q.visible=Ut==="tour",q.update(O,(yt==null?void 0:yt.key)??(R?"delivery":null)),j.update(O,(yt==null?void 0:yt.key)==="errors"?yt.done:kt.errors?new Set([0,1,2,3,4]):new Set,(yt==null?void 0:yt.key)==="errors");const We=yt?Hu(yt,n,v.x,v.z):Kh()??Oi();W.place((We==null?void 0:We[0])??0,(We==null?void 0:We[1])??0,!!We&&(yt==null?void 0:yt.key)!=="errors",O);const nn=Ut==="story";if(At.visible=bt.visible=nn,Fe.visible=nn&&($==="feast"||ft.includes("home")),mn.update(O,R||!nn?new Set:Ta(ft)),at.update(O,C),Ee.visible=Oe.visible=gn.visible=si.visible=nn,nn)if(Ee.update(O),gn.update(O),Oe.update(O,C,qt.position),Yn.length&&(pi=$u(pi,[v.x,v.z],2.6),Yn.forEach((vt,de)=>{const pe=Oe.pairs[vt],[ke,Tn]=pi[de],Yo=Math.hypot(ke-pe.position.x,Tn-pe.position.z);Yo>.001&&(pe.rotation.y=Math.atan2(ke-pe.position.x,Tn-pe.position.z)),pe.position.set(ke,te(ke,Tn),Tn),pe.animals.forEach(Up=>Up.animate(O,Yo/Math.max(C,.001)/4))})),Oe.pairs.forEach((vt,de)=>{Yn.includes(de)||vt.animals.forEach(pe=>pe.animate(O,0))}),(R==null?void 0:R.key)==="samaritan"&&zn){const vt=zn;zn=$u([zn],[v.x,v.z],2.2)[0];const de=Math.hypot(zn[0]-vt[0],zn[1]-vt[1]);de>.001&&(bs=Math.atan2(zn[0]-vt[0],zn[1]-vt[1])),si.update(O,zn,bs,de/Math.max(C,.001)/4)}else si.update(O,null,0,0);Hn.visible=Vn.visible=Nn.visible=nn,Jt&&st>Jt.until&&(mi(Jt.key,!0),Jt=null);const wi=ot!==null?.12:(R==null?void 0:R.key)==="zacchaeus"&&R.step>=3?.3:1;for(const vt of Js){vt.opacity+=(wi-vt.opacity)*Math.min(1,C*6);const de=vt.opacity<.98;vt.transparent!==de&&(vt.transparent=de,vt.depthWrite=!de,vt.needsUpdate=!0)}nn&&(Hn.update(O,C),Vn.update(O,C,qt.position,tt),Nn.update(O,C),At.update(O),bt.update(O));const Ei=nn&&((R==null?void 0:R.key)==="home"||$==="feast");if(ce.visible=Ei,Ei){const vt=T;let de=0;const pe=Math.min(.5,S);$==="run"?T=Xu(T,[v.x,v.z],pe):$==="walk"&&Math.hypot(T[0]-v.x,T[1]-v.z)>2.4?T=Xu(T,[v.x,v.z],pe,8):$==="feast"&&(T=[Ya[0]-2.5,Ya[1]+2]),de=Math.hypot(T[0]-vt[0],T[1]-vt[1])/Math.max(pe,.001),ce.position.set(T[0],te(T[0],T[1]),T[1]);const ke=de>.3?Math.atan2(T[0]-vt[0],T[1]-vt[1]):$==="wait"?Math.PI:Math.atan2(v.x-T[0],v.z-T[1]),Tn=Math.atan2(Math.sin(ke-ce.rotation.y),Math.cos(ke-ce.rotation.y));ce.rotation.y+=Tn*Math.min(1,C*8),ce.animate(O,{speed:de,grounded:!0,emote:(R==null?void 0:R.key)==="home"&&R.step===2&&de<.3?1:0,riding:!1,landed:9})}if(c.position.set(v.x+60,v.y+110,v.z+40),c.target.position.set(v.x,v.y,v.z),!Pa){for(const vt of r.animated)vt.update(O,C);for(const vt of u.animated)vt.update(O,C)}Dp(C);const Ti=en?null:Xy(v.x,v.z);Ti!==k&&(k=Ti,Te(Ti)),jn();const ne=tl(v.x,v.z);ne!==$t&&ne!=="바다"&&($t=ne,wt("region").textContent=ne,st-pt>6&&(ne==="한옥 마을"||ne==="돌다리"||ne==="전망 언덕"||ne==="프로젝트 캠퍼스"||ne==="바닷길")&&(pt=st,!yt&&!R?fe("region","AREA",ne,ne==="한옥 마을"?"기와지붕 사이로 청사초롱이 걸린 마을":""):ne==="바닷길"&&fe("region","AREA","🌊 바닷길","양옆으로 바닷물이 벽처럼 섰어요")));const De=Sn(),xn=De?De.label:"";if(xn!==uf){uf=xn,wt("prompt").hidden=!De||Yi,wt("prompt").innerHTML=De?`<kbd>E</kbd>${De.label}`:"";const vt=wt("btn-act");vt.hidden=!De,vt.textContent=De?De.label.replace(/^\S+\s/,"").slice(0,6)||De.label:""}t.render(o,x),Ce.forEach((vt,de)=>{const pe=ff(vt.x,te(vt.x,vt.z)+(vt.key==="map"?23:13),vt.z,460),ke=_t[de];ke.style.display=pe?"":"none",pe&&(ke.style.transform=`translate(${pe[0]}px, ${pe[1]}px) translate(-50%, -100%)`)}),ks.forEach((vt,de)=>{const ke=Math.hypot(v.x-vt.x,v.z-vt.z)<16?ff(vt.x,te(vt.x,vt.z)+3,vt.z,60):null,Tn=cc[de];Tn.style.display=ke&&(en==null?void 0:en.npc)!==vt?"":"none",ke&&(Tn.style.transform=`translate(${ke[0]}px, ${ke[1]}px) translate(-50%, -100%)`)}),dc+=C,dc>.06&&(dc=0,bp()),requestAnimationFrame(mc)}window.__world={ready:!1,player:()=>({x:v.x,z:v.z,y:v.y}),nearby:()=>(k==null?void 0:k.key)??null,visited:()=>[...ht],go:Qt,warp:S=>{const C=Ce.find(O=>O.key===S);C&&(Ne!==null&&_n(),v=ao(C.door[0],C.door[1]),b=null,D=[],A=Math.atan2(C.door[0]-C.x,C.door[1]-C.z))},warpTo:(S,C)=>{Ne!==null&&_n(),v=ao(S,C),b=null,D=[]},character:()=>B,riding:()=>Ne!==null,act:bn,coins:()=>ae.size,mission:()=>(yt==null?void 0:yt.key)??null,region:()=>tl(v.x,v.z),night:()=>cf,camera:()=>({x:x.position.x,y:x.position.y,z:x.position.z}),nextCoin:()=>{const S=P.findIndex((C,O)=>!ae.has(O));return S<0?null:[P[S].x,P[S].z]},mode:()=>Ut,setMode:Ot,story:()=>R?{key:R.key,step:R.step}:null,storyDone:()=>[...ft],storyTarget:()=>R?Tr(R).targets.includes("father")?T:Gu(R,v.x,v.z):null,father:()=>T,lookAt:(S,C)=>{A=ka([v.x,v.z],[S,C])},sunk:()=>tt,trial:()=>jt.current,trialsDone:()=>[...xt].filter(Ra)},document.querySelectorAll(".mode-item").forEach(S=>{S.setAttribute("aria-checked",String(S.dataset.mode===Ut)),S.addEventListener("click",()=>Ot(S.dataset.mode))}),document.querySelectorAll(".pick-item").forEach(S=>{S.addEventListener("click",()=>Me(S.dataset.char))}),Me(B),Tt(),requestAnimationFrame(mc);const jr=wt("enter");jr.disabled=!1,jr.textContent="들어가기",jr.focus(),jr.addEventListener("click",()=>{var S;wt("intro").hidden=!0;for(const C of["quest","minimap-wrap"])wt(C).hidden=!1;Yi?wt("touch").hidden=!1:wt("help").hidden=!1,i.focus(),window.__world.ready=!0,(S=window.portalBeacon)==null||S.trackAction(),Ut==="story"?(Ht(),fe("story","이야기 여정","📖 여덟 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요.",4e3)):E||fe("region","WELCOME","프로젝트 캠퍼스","스쿠터를 타고 섬을 둘러보세요 🛴")}),E&&jr.click()}
