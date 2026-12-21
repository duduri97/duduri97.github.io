var H0=Object.defineProperty;var V0=(n,t,e)=>t in n?H0(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var su=(n,t,e)=>V0(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kh="174",G0=0,ou=1,W0=2,jd=1,Zd=2,es=3,Rs=0,Gn=1,qe=2,ws=0,Zo=1,ki=2,ru=3,au=4,X0=5,Zs=100,$0=101,q0=102,Y0=103,j0=104,Z0=200,K0=201,J0=202,Q0=203,Bl=204,Hl=205,tm=206,em=207,nm=208,im=209,sm=210,om=211,rm=212,am=213,cm=214,Vl=0,Gl=1,Wl=2,ir=3,Xl=4,$l=5,ql=6,Yl=7,Sc=0,lm=1,hm=2,Es=0,fm=1,um=2,dm=3,pm=4,mm=5,gm=6,xm=7,Kd=300,sr=301,or=302,jl=303,Zl=304,bc=306,Xr=1e3,Qs=1001,Kl=1002,ri=1003,_m=1004,ga=1005,Fi=1006,qc=1007,to=1008,rs=1009,Jd=1010,Qd=1011,$r=1012,Jh=1013,ao=1014,Oi=1015,na=1016,Qh=1017,tf=1018,rr=1020,tp=35902,ep=1021,np=1022,Ai=1023,ip=1024,sp=1025,Ko=1026,ar=1027,ef=1028,nf=1029,op=1030,sf=1031,of=1033,Ka=33776,Ja=33777,Qa=33778,tc=33779,Jl=35840,Ql=35841,th=35842,eh=35843,nh=36196,ih=37492,sh=37496,oh=37808,rh=37809,ah=37810,ch=37811,lh=37812,hh=37813,fh=37814,uh=37815,dh=37816,ph=37817,mh=37818,gh=37819,xh=37820,_h=37821,ec=36492,vh=36494,yh=36495,rp=36283,Mh=36284,Sh=36285,bh=36286,vm=3200,ym=3201,rf=0,Mm=1,Ms="",$e="srgb",cr="srgb-linear",ac="linear",Ge="srgb",yo=7680,cu=519,Sm=512,bm=513,wm=514,ap=515,Em=516,Tm=517,Am=518,Rm=519,wh=35044,lu="300 es",is=2e3,cc=2001;class dr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yc=Math.PI/180,Eh=180/Math.PI;function ss(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function we(n,t,e){return Math.max(t,Math.min(e,n))}function Cm(n,t){return(n%t+t)%t}function jc(n,t,e){return(1-e)*n+e*t}function Ni(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function We(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class _t{constructor(t=0,e=0){_t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xe{constructor(t,e,i,s,o,r,a,c,l){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l)}set(t,e,i,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],p=i[2],f=i[5],g=i[8],v=s[0],m=s[3],d=s[6],y=s[1],M=s[4],x=s[7],E=s[2],w=s[5],T=s[8];return o[0]=r*v+a*y+c*E,o[3]=r*m+a*M+c*w,o[6]=r*d+a*x+c*T,o[1]=l*v+h*y+u*E,o[4]=l*m+h*M+u*w,o[7]=l*d+h*x+u*T,o[2]=p*v+f*y+g*E,o[5]=p*m+f*M+g*w,o[8]=p*d+f*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-i*o*h+i*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,p=a*c-h*o,f=l*o-r*c,g=e*u+i*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*r)*v,t[3]=p*v,t[4]=(h*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zc.makeScale(t,e)),this}rotate(t){return this.premultiply(Zc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Zc=new xe;function cp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function lc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pm(){const n=lc("canvas");return n.style.display="block",n}const hu={};function $s(n){n in hu||(hu[n]=!0,console.warn(n))}function Im(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Lm(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Dm(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const fu=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){const n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ge&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ge&&(s.r=Jo(s.r),s.g=Jo(s.g),s.b=Jo(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?ac:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:t,whitePoint:i,transfer:ac,toXYZ:fu,fromXYZ:uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:Ge,toXYZ:fu,fromXYZ:uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}const Ne=Um();function os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Mo;class Nm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mo===void 0&&(Mo=lc("canvas")),Mo.width=t.width,Mo.height=t.height;const i=Mo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Mo}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=os(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(os(e[i]/255)*255):e[i]=os(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let zm=0;class af{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Kc(s[r].image)):o.push(Kc(s[r]))}else o=Kc(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fm=0;class kn extends dr{constructor(t=kn.DEFAULT_IMAGE,e=kn.DEFAULT_MAPPING,i=Qs,s=Qs,o=Fi,r=to,a=Ai,c=rs,l=kn.DEFAULT_ANISOTROPY,h=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=ss(),this.name="",this.source=new af(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case Qs:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case Qs:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Kd;kn.DEFAULT_ANISOTROPY=1;class cn{constructor(t=0,e=0,i=0,s=1){cn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],f=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(f+1)/2,E=(d+1)/2,w=(h+p)/4,T=(u+v)/4,I=(g+m)/4;return M>x&&M>E?M<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(M),s=w/i,o=T/i):x>E?x<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),i=w/s,o=I/s):E<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(E),i=T/o,s=I/o),this.set(i,s,o,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(p-h)/y,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Om extends dr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new cn(0,0,t,e),this.scissorTest=!1,this.viewport=new cn(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new kn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new af(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class co extends Om{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class lp extends kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class km extends kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const p=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==p||l!==f||h!==g){let m=1-a;const d=c*p+l*f+h*g+u*v,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const E=Math.sqrt(M),w=Math.atan2(E,d*y);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}const x=a*y;if(c=c*m+p*x,l=l*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=o[r],p=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+c*f-l*p,t[e+1]=c*g+h*p+l*u-a*f,t[e+2]=l*g+h*f+a*p-c*u,t[e+3]=h*g-a*u-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(o/2),p=c(i/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=p*h*u+l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u+p*f*g;break;case"YZX":this._x=p*h*u+l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u-p*f*g;break;case"XZY":this._x=p*h*u-l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-i*l,this._z=o*h+r*l+i*c-s*a,this._w=r*h-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=r*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=o*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*i),h=2*(a*e-o*s),u=2*(o*i-r*e);return this.x=e+c*l+r*u-a*h,this.y=i+c*h+a*l-o*u,this.z=s+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jc.copy(this).projectOnVector(t),this.sub(Jc)}reflect(t){return this.sub(Jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jc=new F,du=new cs;class ho{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Si):Si.fromBufferAttribute(o,r),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),_a.subVectors(this.max,_r),So.subVectors(t.a,_r),bo.subVectors(t.b,_r),wo.subVectors(t.c,_r),us.subVectors(bo,So),ds.subVectors(wo,bo),ks.subVectors(So,wo);let e=[0,-us.z,us.y,0,-ds.z,ds.y,0,-ks.z,ks.y,us.z,0,-us.x,ds.z,0,-ds.x,ks.z,0,-ks.x,-us.y,us.x,0,-ds.y,ds.x,0,-ks.y,ks.x,0];return!Qc(e,So,bo,wo,_a)||(e=[1,0,0,0,1,0,0,0,1],!Qc(e,So,bo,wo,_a))?!1:(va.crossVectors(us,ds),e=[va.x,va.y,va.z],Qc(e,So,bo,wo,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Yi=[new F,new F,new F,new F,new F,new F,new F,new F],Si=new F,xa=new ho,So=new F,bo=new F,wo=new F,us=new F,ds=new F,ks=new F,_r=new F,_a=new F,va=new F,Bs=new F;function Qc(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Bs.fromArray(n,o);const a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=t.dot(Bs),l=e.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Bm=new ho,vr=new F,tl=new F;class pr{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Bm.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);const e=vr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(tl)),this.expandByPoint(vr.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ji=new F,el=new F,ya=new F,ps=new F,nl=new F,Ma=new F,il=new F;class cf{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){el.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),ps.copy(this.origin).sub(el);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ya),a=ps.dot(this.direction),c=-ps.dot(ya),l=ps.lengthSq(),h=Math.abs(1-r*r);let u,p,f,g;if(h>0)if(u=r*c-a,p=r*a-c,g=o*h,u>=0)if(p>=-g)if(p<=g){const v=1/h;u*=v,p*=v,f=u*(u+r*p+2*a)+p*(r*u+p+2*c)+l}else p=o,u=Math.max(0,-(r*p+a)),f=-u*u+p*(p+2*c)+l;else p=-o,u=Math.max(0,-(r*p+a)),f=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-r*o+a)),p=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-o,-c),o),f=p*(p+2*c)+l):(u=Math.max(0,-(r*o+a)),p=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+p*(p+2*c)+l);else p=r>0?-o:o,u=Math.max(0,-(r*p+a)),f=-u*u+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(el).addScaledVector(ya,p),f}intersectSphere(t,e){ji.subVectors(t.center,this.origin);const i=ji.dot(this.direction),s=ji.dot(ji)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(o=(t.min.y-p.y)*h,r=(t.max.y-p.y)*h):(o=(t.max.y-p.y)*h,r=(t.min.y-p.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,s,o){nl.subVectors(e,t),Ma.subVectors(i,t),il.crossVectors(nl,Ma);let r=this.direction.dot(il),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ps.subVectors(this.origin,t);const c=a*this.direction.dot(Ma.crossVectors(ps,Ma));if(c<0)return null;const l=a*this.direction.dot(nl.cross(ps));if(l<0||c+l>r)return null;const h=-a*ps.dot(il);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,i,s,o,r,a,c,l,h,u,p,f,g,v,m){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l,h,u,p,f,g,v,m)}set(t,e,i,s,o,r,a,c,l,h,u,p,f,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=o,d[5]=r,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Eo.setFromMatrixColumn(t,0).length(),o=1/Eo.setFromMatrixColumn(t,1).length(),r=1/Eo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const p=r*h,f=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*h,f=c*u,g=l*h,v=l*u;e[0]=p+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=v+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*h,f=c*u,g=l*h,v=l*u;e[0]=p-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=v-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*h,f=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=p*l+v,e[1]=c*u,e[5]=v*l+p,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-p*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=p-v*u}else if(t.order==="XZY"){const p=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hm,t,Vm)}lookAt(t,e,i){const s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ms.crossVectors(i,ni),ms.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ms.crossVectors(i,ni)),ms.normalize(),Sa.crossVectors(ni,ms),s[0]=ms.x,s[4]=Sa.x,s[8]=ni.x,s[1]=ms.y,s[5]=Sa.y,s[9]=ni.y,s[2]=ms.z,s[6]=Sa.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],p=i[9],f=i[13],g=i[2],v=i[6],m=i[10],d=i[14],y=i[3],M=i[7],x=i[11],E=i[15],w=s[0],T=s[4],I=s[8],_=s[12],b=s[1],U=s[5],N=s[9],L=s[13],O=s[2],H=s[6],z=s[10],G=s[14],V=s[3],et=s[7],Y=s[11],ot=s[15];return o[0]=r*w+a*b+c*O+l*V,o[4]=r*T+a*U+c*H+l*et,o[8]=r*I+a*N+c*z+l*Y,o[12]=r*_+a*L+c*G+l*ot,o[1]=h*w+u*b+p*O+f*V,o[5]=h*T+u*U+p*H+f*et,o[9]=h*I+u*N+p*z+f*Y,o[13]=h*_+u*L+p*G+f*ot,o[2]=g*w+v*b+m*O+d*V,o[6]=g*T+v*U+m*H+d*et,o[10]=g*I+v*N+m*z+d*Y,o[14]=g*_+v*L+m*G+d*ot,o[3]=y*w+M*b+x*O+E*V,o[7]=y*T+M*U+x*H+E*et,o[11]=y*I+M*N+x*z+E*Y,o[15]=y*_+M*L+x*G+E*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+o*c*u-s*l*u-o*a*p+i*l*p+s*a*f-i*c*f)+v*(+e*c*f-e*l*p+o*r*p-s*r*f+s*l*h-o*c*h)+m*(+e*l*u-e*a*f-o*r*u+i*r*f+o*a*h-i*l*h)+d*(-s*a*h-e*c*u+e*a*p+s*r*u-i*r*p+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],v=t[13],m=t[14],d=t[15],y=u*m*l-v*p*l+v*c*f-a*m*f-u*c*d+a*p*d,M=g*p*l-h*m*l-g*c*f+r*m*f+h*c*d-r*p*d,x=h*v*l-g*u*l+g*a*f-r*v*f-h*a*d+r*u*d,E=g*u*c-h*v*c-g*a*p+r*v*p+h*a*m-r*u*m,w=e*y+i*M+s*x+o*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=y*T,t[1]=(v*p*o-u*m*o-v*s*f+i*m*f+u*s*d-i*p*d)*T,t[2]=(a*m*o-v*c*o+v*s*l-i*m*l-a*s*d+i*c*d)*T,t[3]=(u*c*o-a*p*o-u*s*l+i*p*l+a*s*f-i*c*f)*T,t[4]=M*T,t[5]=(h*m*o-g*p*o+g*s*f-e*m*f-h*s*d+e*p*d)*T,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*d-e*c*d)*T,t[7]=(r*p*o-h*c*o+h*s*l-e*p*l-r*s*f+e*c*f)*T,t[8]=x*T,t[9]=(g*u*o-h*v*o-g*i*f+e*v*f+h*i*d-e*u*d)*T,t[10]=(r*v*o-g*a*o+g*i*l-e*v*l-r*i*d+e*a*d)*T,t[11]=(h*a*o-r*u*o-h*i*l+e*u*l+r*i*f-e*a*f)*T,t[12]=E*T,t[13]=(h*v*s-g*u*s+g*i*p-e*v*p-h*i*m+e*u*m)*T,t[14]=(g*a*s-r*v*s-g*i*c+e*v*c+r*i*m-e*a*m)*T,t[15]=(r*u*s-h*a*s+h*i*c-e*u*c-r*i*p+e*a*p)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,p=o*l,f=o*h,g=o*u,v=r*h,m=r*u,d=a*u,y=c*l,M=c*h,x=c*u,E=i.x,w=i.y,T=i.z;return s[0]=(1-(v+d))*E,s[1]=(f+x)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(p+d))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+M)*T,s[9]=(m-y)*T,s[10]=(1-(p+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=Eo.set(s[0],s[1],s[2]).length();const r=Eo.set(s[4],s[5],s[6]).length(),a=Eo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);const l=1/o,h=1/r,u=1/a;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=is){const c=this.elements,l=2*o/(e-t),h=2*o/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s);let f,g;if(a===is)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===cc)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=is){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(r-o),p=(e+t)*l,f=(i+s)*h;let g,v;if(a===is)g=(r+o)*u,v=-2*u;else if(a===cc)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Eo=new F,bi=new Me,Hm=new F(0,0,0),Vm=new F(1,1,1),ms=new F,Sa=new F,ni=new F,pu=new Me,mu=new cs;class vi{constructor(t=0,e=0,i=0,s=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(we(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-we(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class lf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gm=0;const gu=new F,To=new cs,Zi=new Me,ba=new F,yr=new F,Wm=new F,Xm=new cs,xu=new F(1,0,0),_u=new F(0,1,0),vu=new F(0,0,1),yu={type:"added"},$m={type:"removed"},Ao={type:"childadded",child:null},sl={type:"childremoved",child:null};class vn extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const t=new F,e=new vi,i=new cs,s=new F(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new xe}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.multiply(To),this}rotateOnWorldAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.premultiply(To),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ba.copy(t):ba.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(yr,ba,this.up):Zi.lookAt(ba,yr,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),To.setFromRotationMatrix(Zi),this.quaternion.premultiply(To.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($m),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,Wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Xm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),p=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}vn.DEFAULT_UP=new F(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new F,Ki=new F,ol=new F,Ji=new F,Ro=new F,Co=new F,Mu=new F,rl=new F,al=new F,cl=new F,ll=new cn,hl=new cn,fl=new cn;class mi{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wi.subVectors(t,e),s.cross(wi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){wi.subVectors(s,e),Ki.subVectors(i,e),ol.subVectors(t,e);const r=wi.dot(wi),a=wi.dot(Ki),c=wi.dot(ol),l=Ki.dot(Ki),h=Ki.dot(ol),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const p=1/u,f=(l*c-a*h)*p,g=(r*h-a*c)*p;return o.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,i,s,o,r,a,c){return this.getBarycoord(t,e,i,s,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ji.x),c.addScaledVector(r,Ji.y),c.addScaledVector(a,Ji.z),c)}static getInterpolatedAttribute(t,e,i,s,o,r){return ll.setScalar(0),hl.setScalar(0),fl.setScalar(0),ll.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,i),fl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ll,o.x),r.addScaledVector(hl,o.y),r.addScaledVector(fl,o.z),r}static isFrontFacing(t,e,i,s){return wi.subVectors(i,e),Ki.subVectors(t,e),wi.cross(Ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),wi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return mi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;Ro.subVectors(s,i),Co.subVectors(o,i),rl.subVectors(t,i);const c=Ro.dot(rl),l=Co.dot(rl);if(c<=0&&l<=0)return e.copy(i);al.subVectors(t,s);const h=Ro.dot(al),u=Co.dot(al);if(h>=0&&u<=h)return e.copy(s);const p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(i).addScaledVector(Ro,r);cl.subVectors(t,o);const f=Ro.dot(cl),g=Co.dot(cl);if(g>=0&&f<=g)return e.copy(o);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Co,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Mu.subVectors(o,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Mu,a);const d=1/(m+v+p);return r=v*d,a=p*d,e.copy(i).addScaledVector(Ro,r).addScaledVector(Co,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},wa={h:0,s:0,l:0};function ul(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ne.workingColorSpace){if(t=Cm(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=ul(r,o,t+1/3),this.g=ul(r,o,t),this.b=ul(r,o,t-1/3)}return Ne.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const i=hp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=Jo(t.r),this.g=Jo(t.g),this.b=Jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Ne.fromWorkingColorSpace(Un.copy(this),t),Math.round(we(Un.r*255,0,255))*65536+Math.round(we(Un.g*255,0,255))*256+Math.round(we(Un.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Un.copy(this),e);const i=Un.r,s=Un.g,o=Un.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case i:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-i)/u+2;break;case o:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=$e){Ne.fromWorkingColorSpace(Un.copy(this),t);const e=Un.r,i=Un.g,s=Un.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(wa);const i=jc(gs.h,wa.h,e),s=jc(gs.s,wa.s,e),o=jc(gs.l,wa.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new Kt;Kt.NAMES=hp;let qm=0;class Is extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Zo,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=Hl,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zo&&(i.blending=this.blending),this.side!==Rs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Hl&&(i.blendDst=this.blendDst),this.blendEquation!==Zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==yo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==yo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rn extends Is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _n=new F,Ea=new _t;let Ym=0;class An{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wh,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix3(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=We(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array),o=We(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wh&&(t.usage=this.usage),t}}class fp extends An{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class up extends An{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Se extends An{constructor(t,e,i){super(new Float32Array(t),e,i)}}let jm=0;const ui=new Me,dl=new vn,Po=new F,ii=new ho,Mr=new ho,Tn=new F;class hn extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cp(t)?up:fp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new xe().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Se(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];ii.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(ii.min,Mr.min),ii.expandByPoint(Tn),Tn.addVectors(ii.max,Mr.max),ii.expandByPoint(Tn)):(ii.expandByPoint(Mr.min),ii.expandByPoint(Mr.max))}ii.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Tn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Tn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Tn.fromBufferAttribute(a,l),c&&(Po.fromBufferAttribute(t,l),Tn.add(Po)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new F,c[I]=new F;const l=new F,h=new F,u=new F,p=new _t,f=new _t,g=new _t,v=new F,m=new F;function d(I,_,b){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,b),p.fromBufferAttribute(o,I),f.fromBufferAttribute(o,_),g.fromBufferAttribute(o,b),h.sub(l),u.sub(l),f.sub(p),g.sub(p);const U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(U),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(U),a[I].add(v),a[_].add(v),a[b].add(v),c[I].add(m),c[_].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,_=y.length;I<_;++I){const b=y[I],U=b.start,N=b.count;for(let L=U,O=U+N;L<O;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new F,x=new F,E=new F,w=new F;function T(I){E.fromBufferAttribute(s,I),w.copy(E);const _=a[I];M.copy(_),M.sub(E.multiplyScalar(E.dot(_))).normalize(),x.crossVectors(w,_);const U=x.dot(c[I])<0?-1:1;r.setXYZW(I,M.x,M.y,M.z,U)}for(let I=0,_=y.length;I<_;++I){const b=y[I],U=b.start,N=b.count;for(let L=U,O=U+N;L<O;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const s=new F,o=new F,r=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(t)for(let p=0,f=t.count;p<f;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let d=0;d<h;d++)p[g++]=l[f++]}return new An(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new hn,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const p=l[h],f=t(p,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Su=new Me,Hs=new cf,Ta=new pr,bu=new F,Aa=new F,Ra=new F,Ca=new F,pl=new F,Pa=new F,wu=new F,Ia=new F;class re extends vn{constructor(t=new hn,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Pa.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(pl.fromBufferAttribute(u,t),r?Pa.addScaledVector(pl,h):Pa.addScaledVector(pl.sub(e),h))}e.add(Pa)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(o),Hs.copy(t.ray).recast(t.near),!(Ta.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Ta,bu)===null||Hs.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(Su.copy(o).invert(),Hs.copy(t.ray).applyMatrix4(Su),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,p=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=r[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,E=M;x<E;x+=3){const w=a.getX(x),T=a.getX(x+1),I=a.getX(x+2);s=La(this,d,t,i,l,h,u,w,T,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const y=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=La(this,r,t,i,l,h,u,y,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=r[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,E=M;x<E;x+=3){const w=x,T=x+1,I=x+2;s=La(this,d,t,i,l,h,u,w,T,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const y=m,M=m+1,x=m+2;s=La(this,r,t,i,l,h,u,y,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Zm(n,t,e,i,s,o,r,a){let c;if(t.side===Gn?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,t.side===Rs,a),c===null)return null;Ia.copy(a),Ia.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ia);return l<e.near||l>e.far?null:{distance:l,point:Ia.clone(),object:n}}function La(n,t,e,i,s,o,r,a,c,l){n.getVertexPosition(a,Aa),n.getVertexPosition(c,Ra),n.getVertexPosition(l,Ca);const h=Zm(n,t,e,i,Aa,Ra,Ca,wu);if(h){const u=new F;mi.getBarycoord(wu,Aa,Ra,Ca,u),s&&(h.uv=mi.getInterpolatedAttribute(s,a,c,l,u,new _t)),o&&(h.uv1=mi.getInterpolatedAttribute(o,a,c,l,u,new _t)),r&&(h.normal=mi.getInterpolatedAttribute(r,a,c,l,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new F,materialIndex:0};mi.getNormal(Aa,Ra,Ca,p.normal),h.face=p,h.barycoord=u}return h}class xt extends hn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let p=0,f=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function g(v,m,d,y,M,x,E,w,T,I,_){const b=x/T,U=E/I,N=x/2,L=E/2,O=w/2,H=T+1,z=I+1;let G=0,V=0;const et=new F;for(let Y=0;Y<z;Y++){const ot=Y*U-L;for(let dt=0;dt<H;dt++){const $t=dt*b-N;et[v]=$t*y,et[m]=ot*M,et[d]=O,l.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[d]=w>0?1:-1,h.push(et.x,et.y,et.z),u.push(dt/T),u.push(1-Y/I),G+=1}}for(let Y=0;Y<I;Y++)for(let ot=0;ot<T;ot++){const dt=p+ot+H*Y,$t=p+ot+H*(Y+1),J=p+(ot+1)+H*(Y+1),vt=p+(ot+1)+H*Y;c.push(dt,$t,vt),c.push($t,J,vt),V+=6}a.addGroup(f,V,_),f+=V,p+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function lr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Hn(n){const t={};for(let e=0;e<n.length;e++){const i=lr(n[e]);for(const s in i)t[s]=i[s]}return t}function Km(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function dp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}const Jm={clone:lr,merge:Hn};var Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Cs extends Is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class pp extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=is}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xs=new F,Eu=new _t,Tu=new _t;class di extends pp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Eh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eh*2*Math.atan(Math.tan(Yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Tu),e.subVectors(Tu,Eu)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Yc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Io=-90,Lo=1;class eg extends vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new di(Io,Lo,t,e);s.layers=this.layers,this.add(s);const o=new di(Io,Lo,t,e);o.layers=this.layers,this.add(o);const r=new di(Io,Lo,t,e);r.layers=this.layers,this.add(r);const a=new di(Io,Lo,t,e);a.layers=this.layers,this.add(a);const c=new di(Io,Lo,t,e);c.layers=this.layers,this.add(c);const l=new di(Io,Lo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===is)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===cc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class mp extends kn{constructor(t,e,i,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:sr,super(t,e,i,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ng extends co{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new mp(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xt(5,5,5),o=new Cs({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:ws});o.uniforms.tEquirect.value=e;const r=new re(s,o),a=e.minFilter;return e.minFilter===to&&(e.minFilter=Fi),new eg(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class it extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ig={type:"move"};class ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new it;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class hf{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=i}clone(){return new hf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sg extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class og{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wh,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bn=new F;class hc{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=We(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ni(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),i=We(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array),o=We(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new hc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ls extends Is{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Do;const Sr=new F,Uo=new F,No=new F,zo=new _t,br=new _t,gp=new Me,Da=new F,wr=new F,Ua=new F,Au=new _t,gl=new _t,Ru=new _t;class fo extends vn{constructor(t=new Ls){if(super(),this.isSprite=!0,this.type="Sprite",Do===void 0){Do=new hn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new og(e,5);Do.setIndex([0,1,2,0,2,3]),Do.setAttribute("position",new hc(i,3,0,!1)),Do.setAttribute("uv",new hc(i,2,3,!1))}this.geometry=Do,this.material=t,this.center=new _t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Uo.setFromMatrixScale(this.matrixWorld),gp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),No.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Uo.multiplyScalar(-No.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;Na(Da.set(-.5,-.5,0),No,r,Uo,s,o),Na(wr.set(.5,-.5,0),No,r,Uo,s,o),Na(Ua.set(.5,.5,0),No,r,Uo,s,o),Au.set(0,0),gl.set(1,0),Ru.set(1,1);let a=t.ray.intersectTriangle(Da,wr,Ua,!1,Sr);if(a===null&&(Na(wr.set(-.5,.5,0),No,r,Uo,s,o),gl.set(0,1),a=t.ray.intersectTriangle(Da,Ua,wr,!1,Sr),a===null))return;const c=t.ray.origin.distanceTo(Sr);c<t.near||c>t.far||e.push({distance:c,point:Sr.clone(),uv:mi.getInterpolation(Sr,Da,wr,Ua,Au,gl,Ru,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Na(n,t,e,i,s,o){zo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(br.x=o*zo.x-s*zo.y,br.y=s*zo.x+o*zo.y):br.copy(zo),n.copy(t),n.x+=br.x,n.y+=br.y,n.applyMatrix4(gp)}class rg extends kn{constructor(t=null,e=1,i=1,s,o,r,a,c,l=ri,h=ri,u,p){super(null,r,a,c,l,h,s,o,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cu extends An{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fo=new Me,Pu=new Me,za=[],Iu=new ho,ag=new Me,Er=new re,Tr=new pr;class sn extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ho),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fo),Iu.copy(t.boundingBox).applyMatrix4(Fo),this.boundingBox.union(Iu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fo),Tr.copy(t.boundingSphere).applyMatrix4(Fo),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(i),t.ray.intersectsSphere(Tr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Fo),Pu.multiplyMatrices(i,Fo),Er.matrixWorld=Pu,Er.raycast(t,za);for(let r=0,a=za.length;r<a;r++){const c=za[r];c.instanceId=o,c.object=this,e.push(c)}za.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rg(new Float32Array(s*this.count),s,this.count,ef,Oi));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xl=new F,cg=new F,lg=new xe;class qs{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=xl.subVectors(i,e).cross(cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(xl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||lg.getNormalMatrix(t),s=this.coplanarPoint(xl).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vs=new pr,Fa=new F;class ff{constructor(t=new qs,e=new qs,i=new qs,s=new qs,o=new qs,r=new qs){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=is){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],p=s[7],f=s[8],g=s[9],v=s[10],m=s[11],d=s[12],y=s[13],M=s[14],x=s[15];if(i[0].setComponents(c-o,p-l,m-f,x-d).normalize(),i[1].setComponents(c+o,p+l,m+f,x+d).normalize(),i[2].setComponents(c+r,p+h,m+g,x+y).normalize(),i[3].setComponents(c-r,p-h,m-g,x-y).normalize(),i[4].setComponents(c-a,p-u,m-v,x-M).normalize(),e===is)i[5].setComponents(c+a,p+u,m+v,x+M).normalize();else if(e===cc)i[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class uf extends Is{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const fc=new F,uc=new F,Lu=new Me,Ar=new cf,Oa=new pr,_l=new F,Du=new F;class hg extends vn{constructor(t=new hn,e=new uf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)fc.fromBufferAttribute(e,s-1),uc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=fc.distanceTo(uc);t.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=o,t.ray.intersectsSphere(Oa)===!1)return;Lu.copy(s).invert(),Ar.copy(t.ray).applyMatrix4(Lu);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const d=h.getX(v),y=h.getX(v+1),M=ka(this,t,Ar,c,d,y,v);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),d=ka(this,t,Ar,c,v,m,g-1);d&&e.push(d)}}else{const f=Math.max(0,r.start),g=Math.min(p.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const d=ka(this,t,Ar,c,v,v+1,v);d&&e.push(d)}if(this.isLineLoop){const v=ka(this,t,Ar,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ka(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(fc.fromBufferAttribute(a,s),uc.fromBufferAttribute(a,o),e.distanceSqToSegment(fc,uc,_l,Du)>i)return;_l.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(_l);if(!(l<t.near||l>t.far))return{distance:l,point:Du.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Uu=new F,Nu=new F;class xp extends hg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)Uu.fromBufferAttribute(e,s),Nu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Uu.distanceTo(Nu);t.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jn extends kn{constructor(t,e,i,s,o,r,a,c,l){super(t,e,i,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _p extends kn{constructor(t,e,i,s,o,r,a,c,l,h=Ko){if(h!==Ko&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ko&&(i=ao),i===void 0&&h===ar&&(i=rr),super(null,s,o,r,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ri,this.minFilter=c!==void 0?c:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new af(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);const h=i[s],p=i[s+1]-h,f=(r-h)/p;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new _t:new F);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new F,s=[],o=[],r=[],a=new F,c=new Me;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new F)}o[0]=new F,r[0]=new F;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(we(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(we(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class df extends Bi{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new _t){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*u+this.aX,l=p*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class fg extends df{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function pf(){let n=0,t=0,e=0,i=0;function s(o,r,a,c){n=o,t=a,e=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let p=(r-o)/l-(a-o)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;p*=h,f*=h,s(r,a,p,f)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Ba=new F,vl=new pf,yl=new pf,Ml=new pf;class ug extends Bi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Ba.subVectors(s[0],s[1]).add(s[0]),l=Ba);const u=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Ba.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Ba),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),vl.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,v,m),yl.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,v,m),Ml.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),yl.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),Ml.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return i.set(vl.calc(c),yl.calc(c),Ml.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zu(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+o+r)*c+(-3*e+3*i-2*o-r)*a+o*n+e}function dg(n,t){const e=1-n;return e*e*t}function pg(n,t){return 2*(1-n)*n*t}function mg(n,t){return n*n*t}function zr(n,t,e,i){return dg(n,t)+pg(n,e)+mg(n,i)}function gg(n,t){const e=1-n;return e*e*e*t}function xg(n,t){const e=1-n;return 3*e*e*n*t}function _g(n,t){return 3*(1-n)*n*n*t}function vg(n,t){return n*n*n*t}function Fr(n,t,e,i,s){return gg(n,t)+xg(n,e)+_g(n,i)+vg(n,s)}class vp extends Bi{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Fr(t,s.x,o.x,r.x,a.x),Fr(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yg extends Bi{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Fr(t,s.x,o.x,r.x,a.x),Fr(t,s.y,o.y,r.y,a.y),Fr(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yp extends Bi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mg extends Bi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mp extends Bi{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(zr(t,s.x,o.x,r.x),zr(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sg extends Bi{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(zr(t,s.x,o.x,r.x),zr(t,s.y,o.y,r.y),zr(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sp extends Bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(zu(a,c.x,l.x,h.x,u.x),zu(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new _t().fromArray(s))}return this}}var Th=Object.freeze({__proto__:null,ArcCurve:fg,CatmullRomCurve3:ug,CubicBezierCurve:vp,CubicBezierCurve3:yg,EllipseCurve:df,LineCurve:yp,LineCurve3:Mg,QuadraticBezierCurve:Mp,QuadraticBezierCurve3:Sg,SplineCurve:Sp});class bg extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Th[s.type]().fromJSON(s))}return this}}class Ah extends bg{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new yp(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new Mp(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new vp(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Sp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,o,r,a,c),this}absellipse(t,e,i,s,o,r,a,c){const l=new df(t,e,i,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class wc extends hn{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new F,p=new _t,f=new F,g=new F,v=new F;let m=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,f.x=d*1,f.y=-m,f.z=d*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const M=i+y*h*s,x=Math.sin(M),E=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*x,u.y=t[w].y,u.z=t[w].x*E,r.push(u.x,u.y,u.z),p.x=y/e,p.y=w/(t.length-1),a.push(p.x,p.y);const T=c[3*w+0]*x,I=c[3*w+1],_=c[3*w+0]*E;l.push(T,I,_)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const x=M+y*t.length,E=x,w=x+t.length,T=x+t.length+1,I=x+1;o.push(E,w,I),o.push(T,I,w)}this.setIndex(o),this.setAttribute("position",new Se(r,3)),this.setAttribute("uv",new Se(a,2)),this.setAttribute("normal",new Se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wc(t.points,t.segments,t.phiStart,t.phiLength)}}class eo extends wc{constructor(t=1,e=1,i=4,s=8){const o=new Ah;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new eo(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ri extends hn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new F,h=new _t;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[p]/t+1)/2,h.y=(r[p+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wt extends hn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],p=[],f=[];let g=0;const v=[],m=i/2;let d=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(p,3)),this.setAttribute("uv",new Se(f,2));function y(){const x=new F,E=new F;let w=0;const T=(e-t)/i;for(let I=0;I<=o;I++){const _=[],b=I/o,U=b*(e-t)+t;for(let N=0;N<=s;N++){const L=N/s,O=L*c+a,H=Math.sin(O),z=Math.cos(O);E.x=U*H,E.y=-b*i+m,E.z=U*z,u.push(E.x,E.y,E.z),x.set(H,T,z).normalize(),p.push(x.x,x.y,x.z),f.push(L,1-b),_.push(g++)}v.push(_)}for(let I=0;I<s;I++)for(let _=0;_<o;_++){const b=v[_][I],U=v[_+1][I],N=v[_+1][I+1],L=v[_][I+1];(t>0||_!==0)&&(h.push(b,U,L),w+=3),(e>0||_!==o-1)&&(h.push(U,N,L),w+=3)}l.addGroup(d,w,0),d+=w}function M(x){const E=g,w=new _t,T=new F;let I=0;const _=x===!0?t:e,b=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*b,0),p.push(0,b,0),f.push(.5,.5),g++;const U=g;for(let N=0;N<=s;N++){const O=N/s*c+a,H=Math.cos(O),z=Math.sin(O);T.x=_*z,T.y=m*b,T.z=_*H,u.push(T.x,T.y,T.z),p.push(0,b,0),w.x=H*.5+.5,w.y=z*.5*b+.5,f.push(w.x,w.y),g++}for(let N=0;N<s;N++){const L=E+N,O=U+N;x===!0?h.push(O,O+1,L):h.push(O+1,O,L),I+=3}l.addGroup(d,I,x===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Je extends wt{constructor(t=1,e=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Je(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ec extends hn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),l(i),h(),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(o.slice(),3)),this.setAttribute("uv",new Se(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new F,x=new F,E=new F;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],x),f(e[w+2],E),c(M,x,E,y)}function c(y,M,x,E){const w=E+1,T=[];for(let I=0;I<=w;I++){T[I]=[];const _=y.clone().lerp(x,I/w),b=M.clone().lerp(x,I/w),U=w-I;for(let N=0;N<=U;N++)N===0&&I===w?T[I][N]=_:T[I][N]=_.clone().lerp(b,N/U)}for(let I=0;I<w;I++)for(let _=0;_<2*(w-I)-1;_++){const b=Math.floor(_/2);_%2===0?(p(T[I][b+1]),p(T[I+1][b]),p(T[I][b])):(p(T[I][b+1]),p(T[I+1][b+1]),p(T[I+1][b]))}}function l(y){const M=new F;for(let x=0;x<o.length;x+=3)M.x=o[x+0],M.y=o[x+1],M.z=o[x+2],M.normalize().multiplyScalar(y),o[x+0]=M.x,o[x+1]=M.y,o[x+2]=M.z}function h(){const y=new F;for(let M=0;M<o.length;M+=3){y.x=o[M+0],y.y=o[M+1],y.z=o[M+2];const x=m(y)/2/Math.PI+.5,E=d(y)/Math.PI+.5;r.push(x,1-E)}g(),u()}function u(){for(let y=0;y<r.length;y+=6){const M=r[y+0],x=r[y+2],E=r[y+4],w=Math.max(M,x,E),T=Math.min(M,x,E);w>.9&&T<.1&&(M<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),E<.2&&(r[y+4]+=1))}}function p(y){o.push(y.x,y.y,y.z)}function f(y,M){const x=y*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const y=new F,M=new F,x=new F,E=new F,w=new _t,T=new _t,I=new _t;for(let _=0,b=0;_<o.length;_+=9,b+=6){y.set(o[_+0],o[_+1],o[_+2]),M.set(o[_+3],o[_+4],o[_+5]),x.set(o[_+6],o[_+7],o[_+8]),w.set(r[b+0],r[b+1]),T.set(r[b+2],r[b+3]),I.set(r[b+4],r[b+5]),E.copy(y).add(M).add(x).divideScalar(3);const U=m(E);v(w,b+0,y,U),v(T,b+2,M,U),v(I,b+4,x,U)}}function v(y,M,x,E){E<0&&y.x===1&&(r[M]=y.x-1),x.x===0&&x.z===0&&(r[M]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ec(t.vertices,t.indices,t.radius,t.details)}}class mf extends Ec{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mf(t.radius,t.detail)}}class ia extends Ah{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Ah().fromJSON(s))}return this}}class wg{static triangulate(t,e,i=2){const s=e&&e.length,o=s?e[0]*i:t.length;let r=bp(t,0,o,i,!0);const a=[];if(!r||r.next===r.prev)return a;let c,l,h,u,p,f,g;if(s&&(r=Cg(t,e,r,i)),t.length>80*i){c=h=t[0],l=u=t[1];for(let v=i;v<o;v+=i)p=t[v],f=t[v+1],p<c&&(c=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f);g=Math.max(h-c,u-l),g=g!==0?32767/g:0}return qr(r,a,i,c,l,g,0),a}}function bp(n,t,e,i,s){let o,r;if(s===Bg(n,t,e,i)>0)for(o=t;o<e;o+=i)r=Fu(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=Fu(o,n[o],n[o+1],r);return r&&Tc(r,r.next)&&(jr(r),r=r.next),r}function lo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Tc(e,e.next)||on(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function qr(n,t,e,i,s,o,r){if(!n)return;!r&&o&&Ug(n,i,s,o);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,o?Tg(n,i,s,o):Eg(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),jr(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=Ag(lo(n),t,e),qr(n,t,e,i,s,o,2)):r===2&&Rg(n,t,e,i,s,o):qr(lo(n),t,e,i,s,o,1);break}}}function Eg(n){const t=n.prev,e=n,i=n.next;if(on(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,c=e.y,l=i.y,h=s<o?s<r?s:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,p=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&Wo(s,a,o,c,r,l,g.x,g.y)&&on(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tg(n,t,e,i){const s=n.prev,o=n,r=n.next;if(on(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,u=o.y,p=r.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<p?h:p:u<p?u:p,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>p?h:p:u>p?u:p,d=Rh(f,g,t,e,i),y=Rh(v,m,t,e,i);let M=n.prevZ,x=n.nextZ;for(;M&&M.z>=d&&x&&x.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Wo(a,h,c,u,l,p,M.x,M.y)&&on(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&Wo(a,h,c,u,l,p,x.x,x.y)&&on(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=d;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Wo(a,h,c,u,l,p,M.x,M.y)&&on(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&Wo(a,h,c,u,l,p,x.x,x.y)&&on(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ag(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!Tc(s,o)&&wp(s,i,i.next,o)&&Yr(s,o)&&Yr(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),jr(i),jr(i.next),i=n=o),i=i.next}while(i!==n);return lo(i)}function Rg(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Fg(r,a)){let c=Ep(r,a);r=lo(r,r.next),c=lo(c,c.next),qr(r,t,e,i,s,o,0),qr(c,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Cg(n,t,e,i){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*i,c=o<r-1?t[o+1]*i:n.length,l=bp(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(zg(l));for(s.sort(Pg),o=0;o<s.length;o++)e=Ig(s[o],e);return e}function Pg(n,t){return n.x-t.x}function Ig(n,t){const e=Lg(n,t);if(!e)return t;const i=Ep(e,n);return lo(i,i.next),lo(e,e.next)}function Lg(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=o&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Wo(r<l?o:i,r,c,l,r<l?i:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Yr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Dg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Dg(n,t){return on(n.prev,n,t.prev)<0&&on(t.next,n,n.next)<0}function Ug(n,t,e,i){let s=n;do s.z===0&&(s.z=Rh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ng(s)}function Ng(n){let t,e,i,s,o,r,a,c,l=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,l*=2}while(r>1);return n}function Rh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function zg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Wo(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function Fg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Og(n,t)&&(Yr(n,t)&&Yr(t,n)&&kg(n,t)&&(on(n.prev,n,t.prev)||on(n,t.prev,t))||Tc(n,t)&&on(n.prev,n,n.next)>0&&on(t.prev,t,t.next)>0)}function on(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Tc(n,t){return n.x===t.x&&n.y===t.y}function wp(n,t,e,i){const s=Va(on(n,t,e)),o=Va(on(n,t,i)),r=Va(on(e,i,n)),a=Va(on(e,i,t));return!!(s!==o&&r!==a||s===0&&Ha(n,e,t)||o===0&&Ha(n,i,t)||r===0&&Ha(e,n,i)||a===0&&Ha(e,t,i))}function Ha(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Va(n){return n>0?1:n<0?-1:0}function Og(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Yr(n,t){return on(n.prev,n,n.next)<0?on(n,t,n.next)>=0&&on(n,n.prev,t)>=0:on(n,t,n.prev)<0||on(n,n.next,t)<0}function kg(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ep(n,t){const e=new Ch(n.i,n.x,n.y),i=new Ch(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Fu(n,t,e,i){const s=new Ch(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ch(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Bg(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class Ts{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Ts.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];Ou(t),ku(i,t);let r=t.length;e.forEach(Ou);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,ku(i,e[c]);const a=wg.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Ou(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ku(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class sa extends hn{constructor(t=new ia([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Hg;let M,x=!1,E,w,T,I;d&&(M=d.getSpacedPoints(h),x=!0,p=!1,E=d.computeFrenetFrames(h,!1),w=new F,T=new F,I=new F),p||(m=0,f=0,g=0,v=0);const _=a.extractPoints(l);let b=_.shape;const U=_.holes;if(!Ts.isClockWise(b)){b=b.reverse();for(let ht=0,ct=U.length;ht<ct;ht++){const P=U[ht];Ts.isClockWise(P)&&(U[ht]=P.reverse())}}const L=Ts.triangulateShape(b,U),O=b;for(let ht=0,ct=U.length;ht<ct;ht++){const P=U[ht];b=b.concat(P)}function H(ht,ct,P){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(ct,P)}const z=b.length,G=L.length;function V(ht,ct,P){let At,gt,Ct;const Mt=ht.x-ct.x,ie=ht.y-ct.y,Ot=P.x-ht.x,D=P.y-ht.y,R=Mt*Mt+ie*ie,q=Mt*D-ie*Ot;if(Math.abs(q)>Number.EPSILON){const Q=Math.sqrt(R),k=Math.sqrt(Ot*Ot+D*D),nt=ct.x-ie/Q,kt=ct.y+Mt/Q,Pt=P.x-D/k,It=P.y+Ot/k,se=((Pt-nt)*D-(It-kt)*Ot)/(Mt*D-ie*Ot);At=nt+Mt*se-ht.x,gt=kt+ie*se-ht.y;const St=At*At+gt*gt;if(St<=2)return new _t(At,gt);Ct=Math.sqrt(St/2)}else{let Q=!1;Mt>Number.EPSILON?Ot>Number.EPSILON&&(Q=!0):Mt<-Number.EPSILON?Ot<-Number.EPSILON&&(Q=!0):Math.sign(ie)===Math.sign(D)&&(Q=!0),Q?(At=-ie,gt=Mt,Ct=Math.sqrt(R)):(At=Mt,gt=ie,Ct=Math.sqrt(R/2))}return new _t(At/Ct,gt/Ct)}const et=[];for(let ht=0,ct=O.length,P=ct-1,At=ht+1;ht<ct;ht++,P++,At++)P===ct&&(P=0),At===ct&&(At=0),et[ht]=V(O[ht],O[P],O[At]);const Y=[];let ot,dt=et.concat();for(let ht=0,ct=U.length;ht<ct;ht++){const P=U[ht];ot=[];for(let At=0,gt=P.length,Ct=gt-1,Mt=At+1;At<gt;At++,Ct++,Mt++)Ct===gt&&(Ct=0),Mt===gt&&(Mt=0),ot[At]=V(P[At],P[Ct],P[Mt]);Y.push(ot),dt=dt.concat(ot)}for(let ht=0;ht<m;ht++){const ct=ht/m,P=f*Math.cos(ct*Math.PI/2),At=g*Math.sin(ct*Math.PI/2)+v;for(let gt=0,Ct=O.length;gt<Ct;gt++){const Mt=H(O[gt],et[gt],At);tt(Mt.x,Mt.y,-P)}for(let gt=0,Ct=U.length;gt<Ct;gt++){const Mt=U[gt];ot=Y[gt];for(let ie=0,Ot=Mt.length;ie<Ot;ie++){const D=H(Mt[ie],ot[ie],At);tt(D.x,D.y,-P)}}}const $t=g+v;for(let ht=0;ht<z;ht++){const ct=p?H(b[ht],dt[ht],$t):b[ht];x?(T.copy(E.normals[0]).multiplyScalar(ct.x),w.copy(E.binormals[0]).multiplyScalar(ct.y),I.copy(M[0]).add(T).add(w),tt(I.x,I.y,I.z)):tt(ct.x,ct.y,0)}for(let ht=1;ht<=h;ht++)for(let ct=0;ct<z;ct++){const P=p?H(b[ct],dt[ct],$t):b[ct];x?(T.copy(E.normals[ht]).multiplyScalar(P.x),w.copy(E.binormals[ht]).multiplyScalar(P.y),I.copy(M[ht]).add(T).add(w),tt(I.x,I.y,I.z)):tt(P.x,P.y,u/h*ht)}for(let ht=m-1;ht>=0;ht--){const ct=ht/m,P=f*Math.cos(ct*Math.PI/2),At=g*Math.sin(ct*Math.PI/2)+v;for(let gt=0,Ct=O.length;gt<Ct;gt++){const Mt=H(O[gt],et[gt],At);tt(Mt.x,Mt.y,u+P)}for(let gt=0,Ct=U.length;gt<Ct;gt++){const Mt=U[gt];ot=Y[gt];for(let ie=0,Ot=Mt.length;ie<Ot;ie++){const D=H(Mt[ie],ot[ie],At);x?tt(D.x,D.y+M[h-1].y,M[h-1].x+P):tt(D.x,D.y,u+P)}}}J(),vt();function J(){const ht=s.length/3;if(p){let ct=0,P=z*ct;for(let At=0;At<G;At++){const gt=L[At];lt(gt[2]+P,gt[1]+P,gt[0]+P)}ct=h+m*2,P=z*ct;for(let At=0;At<G;At++){const gt=L[At];lt(gt[0]+P,gt[1]+P,gt[2]+P)}}else{for(let ct=0;ct<G;ct++){const P=L[ct];lt(P[2],P[1],P[0])}for(let ct=0;ct<G;ct++){const P=L[ct];lt(P[0]+z*h,P[1]+z*h,P[2]+z*h)}}i.addGroup(ht,s.length/3-ht,0)}function vt(){const ht=s.length/3;let ct=0;Tt(O,ct),ct+=O.length;for(let P=0,At=U.length;P<At;P++){const gt=U[P];Tt(gt,ct),ct+=gt.length}i.addGroup(ht,s.length/3-ht,1)}function Tt(ht,ct){let P=ht.length;for(;--P>=0;){const At=P;let gt=P-1;gt<0&&(gt=ht.length-1);for(let Ct=0,Mt=h+m*2;Ct<Mt;Ct++){const ie=z*Ct,Ot=z*(Ct+1),D=ct+At+ie,R=ct+gt+ie,q=ct+gt+Ot,Q=ct+At+Ot;bt(D,R,q,Q)}}}function tt(ht,ct,P){c.push(ht),c.push(ct),c.push(P)}function lt(ht,ct,P){yt(ht),yt(ct),yt(P);const At=s.length/3,gt=y.generateTopUV(i,s,At-3,At-2,At-1);fe(gt[0]),fe(gt[1]),fe(gt[2])}function bt(ht,ct,P,At){yt(ht),yt(ct),yt(At),yt(ct),yt(P),yt(At);const gt=s.length/3,Ct=y.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);fe(Ct[0]),fe(Ct[1]),fe(Ct[3]),fe(Ct[1]),fe(Ct[2]),fe(Ct[3])}function yt(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function fe(ht){o.push(ht.x),o.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Vg(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Th[s.type]().fromJSON(s)),new sa(i,t.options)}}const Hg={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new _t(o,r),new _t(a,c),new _t(l,h)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[o*3],m=t[o*3+1],d=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new _t(r,1-c),new _t(l,1-u),new _t(p,1-g),new _t(v,1-d)]:[new _t(a,1-c),new _t(h,1-u),new _t(f,1-g),new _t(m,1-d)]}};function Vg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class uo extends Ec{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new uo(t.radius,t.detail)}}class ln extends hn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,p=e/c,f=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const y=d*p-r;for(let M=0;M<l;M++){const x=M*u-o;g.push(x,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){const M=y+l*d,x=y+l*(d+1),E=y+1+l*(d+1),w=y+1+l*d;f.push(M,x,w),f.push(x,E,w)}this.setIndex(f),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class po extends hn{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const p=(e-t)/s,f=new F,g=new _t;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const d=o+m/i*r;f.x=u*Math.cos(d),f.y=u*Math.sin(d),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let v=0;v<s;v++){const m=v*(i+1);for(let d=0;d<i;d++){const y=d+m,M=y,x=y+i+1,E=y+i+2,w=y+1;a.push(M,x,w),a.push(x,E,w)}}this.setIndex(a),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new po(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ac extends hn{constructor(t=new ia([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(r,2));function l(h){const u=s.length/3,p=h.extractPoints(e);let f=p.shape;const g=p.holes;Ts.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,d=g.length;m<d;m++){const y=g[m];Ts.isClockWise(y)===!0&&(g[m]=y.reverse())}const v=Ts.triangulateShape(f,g);for(let m=0,d=g.length;m<d;m++){const y=g[m];f=f.concat(y)}for(let m=0,d=f.length;m<d;m++){const y=f[m];s.push(y.x,y.y,0),o.push(0,0,1),r.push(y.x,y.y)}for(let m=0,d=v.length;m<d;m++){const y=v[m],M=y[0]+u,x=y[1]+u,E=y[2]+u;i.push(M,x,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Gg(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new Ac(i,t.curveSegments)}}function Gg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class jt extends hn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new F,p=new F,f=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){const y=[],M=d/i;let x=0;d===0&&r===0?x=.5/e:d===i&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const w=E/e;u.x=-t*Math.cos(s+w*o)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(s+w*o)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(w+x,1-M),y.push(l++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){const M=h[d][y+1],x=h[d][y],E=h[d+1][y],w=h[d+1][y+1];(d!==0||r>0)&&f.push(M,x,w),(d!==i-1||c<Math.PI)&&f.push(x,E,w)}this.setIndex(f),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wn extends hn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new F,u=new F,p=new F;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const v=g/s*o,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,d=(s+1)*(f-1)+g,y=(s+1)*f+g;r.push(v,m,y),r.push(m,d,y)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class gf extends hn{constructor(t=1,e=.4,i=64,s=8,o=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:s,p:o,q:r},i=Math.floor(i),s=Math.floor(s);const a=[],c=[],l=[],h=[],u=new F,p=new F,f=new F,g=new F,v=new F,m=new F,d=new F;for(let M=0;M<=i;++M){const x=M/i*o*Math.PI*2;y(x,o,r,t,f),y(x+.01,o,r,t,g),m.subVectors(g,f),d.addVectors(g,f),v.crossVectors(m,d),d.crossVectors(v,m),v.normalize(),d.normalize();for(let E=0;E<=s;++E){const w=E/s*Math.PI*2,T=-e*Math.cos(w),I=e*Math.sin(w);u.x=f.x+(T*d.x+I*v.x),u.y=f.y+(T*d.y+I*v.y),u.z=f.z+(T*d.z+I*v.z),c.push(u.x,u.y,u.z),p.subVectors(u,f).normalize(),l.push(p.x,p.y,p.z),h.push(M/i),h.push(E/s)}}for(let M=1;M<=i;M++)for(let x=1;x<=s;x++){const E=(s+1)*(M-1)+(x-1),w=(s+1)*M+(x-1),T=(s+1)*M+x,I=(s+1)*(M-1)+x;a.push(E,w,I),a.push(w,T,I)}this.setIndex(a),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2));function y(M,x,E,w,T){const I=Math.cos(M),_=Math.sin(M),b=E/x*M,U=Math.cos(b);T.x=w*(2+U)*.5*I,T.y=w*(2+U)*_*.5,T.z=w*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gf(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Wg extends hn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new F,o=new F;if(t.index!==null){const r=t.attributes.position,a=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){const u=c[l],p=u.start,f=u.count;for(let g=p,v=p+f;g<v;g+=3)for(let m=0;m<3;m++){const d=a.getX(g+m),y=a.getX(g+(m+1)%3);s.fromBufferAttribute(r,d),o.fromBufferAttribute(r,y),Bu(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,c=r.count/3;a<c;a++)for(let l=0;l<3;l++){const h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(r,h),o.fromBufferAttribute(r,u),Bu(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new Se(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Bu(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}class hr extends Is{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Kt(16777215),this.specular=new Kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rf,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Be extends Is{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rf,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xg extends Is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $g extends Is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Tp extends vn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qg extends Tp{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Sl=new Me,Hu=new F,Vu=new F;class Yg{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ff,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vu),e.updateMatrixWorld(),Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ap extends pp{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jg extends Yg{constructor(){super(new Ap(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zg extends Tp{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new jg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Kg extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Jg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Gu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Gu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Gu(){return performance.now()}const Wu=new Me;class Xu{constructor(t,e,i=0,s=1/0){this.ray=new cf(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new lf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(t,e=!0,i=[]){return Ph(t,this,i,e),i.sort($u),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Ph(t[s],this,i,e);return i.sort($u),i}}function $u(n,t){return n.distance-t.distance}function Ph(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Ph(o[r],t,e,!0)}}function qu(n,t,e,i){const s=Qg(i);switch(e){case ep:return n*t;case ip:return n*t;case sp:return n*t*2;case ef:return n*t/s.components*s.byteLength;case nf:return n*t/s.components*s.byteLength;case op:return n*t*2/s.components*s.byteLength;case sf:return n*t*2/s.components*s.byteLength;case np:return n*t*3/s.components*s.byteLength;case Ai:return n*t*4/s.components*s.byteLength;case of:return n*t*4/s.components*s.byteLength;case Ka:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qa:case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:case eh:return Math.max(n,16)*Math.max(t,8)/4;case Jl:case th:return Math.max(n,8)*Math.max(t,8)/2;case nh:case ih:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ah:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ch:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case hh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _h:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ec:case vh:case yh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rp:case Mh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Sh:case bh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(n){switch(n){case rs:case Jd:return{byteLength:1,components:1};case $r:case Qd:case na:return{byteLength:2,components:1};case Qh:case tf:return{byteLength:2,components:4};case ao:case Jh:case Oi:return{byteLength:4,components:1};case tp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rp(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function tx(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){const g=u[p],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wx=`#define PI 3.141592653589793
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,Qx=`struct PhysicalMaterial {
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
}`,t_=`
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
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
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h_=`#if defined( USE_POINTS_UV )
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
#endif`,f_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`#ifdef USE_MORPHTARGETS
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
#endif`,x_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,w_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k_=`float getShadowMask() {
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
}`,B_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,V_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,W_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ev=`uniform sampler2D t2D;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,av=`#if DEPTH_PACKING == 3200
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
}`,cv=`#define DISTANCE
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
}`,lv=`#define DISTANCE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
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
}`,dv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
}`,_v=`#define MATCAP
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
}`,vv=`#define MATCAP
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
}`,yv=`#define NORMAL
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
}`,Mv=`#define NORMAL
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
}`,Sv=`#define PHONG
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
}`,bv=`#define PHONG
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
}`,wv=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,Tv=`#define TOON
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
}`,Av=`#define TOON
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
}`,Rv=`uniform float size;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 color;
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
}`,Lv=`uniform float rotation;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:ex,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:sx,alphatest_fragment:ox,alphatest_pars_fragment:rx,aomap_fragment:ax,aomap_pars_fragment:cx,batching_pars_vertex:lx,batching_vertex:hx,begin_vertex:fx,beginnormal_vertex:ux,bsdfs:dx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:vx,color_fragment:yx,color_pars_fragment:Mx,color_pars_vertex:Sx,color_vertex:bx,common:wx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ax,displacementmap_vertex:Rx,emissivemap_fragment:Cx,emissivemap_pars_fragment:Px,colorspace_fragment:Ix,colorspace_pars_fragment:Lx,envmap_fragment:Dx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Nx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:qx,envmap_vertex:Fx,fog_vertex:Ox,fog_pars_vertex:kx,fog_fragment:Bx,fog_pars_fragment:Hx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Gx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:Xx,lights_pars_begin:$x,lights_toon_fragment:Yx,lights_toon_pars_fragment:jx,lights_phong_fragment:Zx,lights_phong_pars_fragment:Kx,lights_physical_fragment:Jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:t_,lights_fragment_maps:e_,lights_fragment_end:n_,logdepthbuf_fragment:i_,logdepthbuf_pars_fragment:s_,logdepthbuf_pars_vertex:o_,logdepthbuf_vertex:r_,map_fragment:a_,map_pars_fragment:c_,map_particle_fragment:l_,map_particle_pars_fragment:h_,metalnessmap_fragment:f_,metalnessmap_pars_fragment:u_,morphinstance_vertex:d_,morphcolor_vertex:p_,morphnormal_vertex:m_,morphtarget_pars_vertex:g_,morphtarget_vertex:x_,normal_fragment_begin:__,normal_fragment_maps:v_,normal_pars_fragment:y_,normal_pars_vertex:M_,normal_vertex:S_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:w_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:A_,opaque_fragment:R_,packing:C_,premultiplied_alpha_fragment:P_,project_vertex:I_,dithering_fragment:L_,dithering_pars_fragment:D_,roughnessmap_fragment:U_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:F_,shadowmap_vertex:O_,shadowmask_pars_fragment:k_,skinbase_vertex:B_,skinning_pars_vertex:H_,skinning_vertex:V_,skinnormal_vertex:G_,specularmap_fragment:W_,specularmap_pars_fragment:X_,tonemapping_fragment:$_,tonemapping_pars_fragment:q_,transmission_fragment:Y_,transmission_pars_fragment:j_,uv_pars_fragment:Z_,uv_pars_vertex:K_,uv_vertex:J_,worldpos_vertex:Q_,background_vert:tv,background_frag:ev,backgroundCube_vert:nv,backgroundCube_frag:iv,cube_vert:sv,cube_frag:ov,depth_vert:rv,depth_frag:av,distanceRGBA_vert:cv,distanceRGBA_frag:lv,equirect_vert:hv,equirect_frag:fv,linedashed_vert:uv,linedashed_frag:dv,meshbasic_vert:pv,meshbasic_frag:mv,meshlambert_vert:gv,meshlambert_frag:xv,meshmatcap_vert:_v,meshmatcap_frag:vv,meshnormal_vert:yv,meshnormal_frag:Mv,meshphong_vert:Sv,meshphong_frag:bv,meshphysical_vert:wv,meshphysical_frag:Ev,meshtoon_vert:Tv,meshtoon_frag:Av,points_vert:Rv,points_frag:Cv,shadow_vert:Pv,shadow_frag:Iv,sprite_vert:Lv,sprite_frag:Dv},zt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Di={basic:{uniforms:Hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Hn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Hn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Hn([zt.points,zt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Hn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Hn([zt.common,zt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Hn([zt.sprite,zt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Hn([zt.common,zt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Hn([zt.lights,zt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Di.physical={uniforms:Hn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Ga={r:0,b:0,g:0},Gs=new vi,Uv=new Me;function Nv(n,t,e,i,s,o,r){const a=new Kt(0);let c=o===!0?0:1,l,h,u=null,p=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const E=g(M);E===null?d(a,c):E&&E.isColor&&(d(E,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,x){const E=g(x);E&&(E.isCubeTexture||E.mapping===bc)?(h===void 0&&(h=new re(new xt(1,1,1),new Cs({name:"BackgroundCubeMaterial",uniforms:lr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gs.copy(x.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(Gs)),h.material.toneMapped=Ne.getTransfer(E.colorSpace)!==Ge,(u!==E||p!==E.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,p=E.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new re(new ln(2,2),new Cs({name:"BackgroundMaterial",uniforms:lr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(E.colorSpace)!==Ge,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||p!==E.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,p=E.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,x){M.getRGB(Ga,dp(n)),i.buffers.color.setClear(Ga.r,Ga.g,Ga.b,x,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:v,addToRenderList:m,dispose:y}}function zv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let o=s,r=!1;function a(b,U,N,L,O){let H=!1;const z=u(L,N,U);o!==z&&(o=z,l(o.object)),H=f(b,L,N,O),H&&g(b,L,N,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,x(b,U,N,L),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,U,N){const L=N.wireframe===!0;let O=i[b.id];O===void 0&&(O={},i[b.id]=O);let H=O[U.id];H===void 0&&(H={},O[U.id]=H);let z=H[L];return z===void 0&&(z=p(c()),H[L]=z),z}function p(b){const U=[],N=[],L=[];for(let O=0;O<e;O++)U[O]=0,N[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:L,object:b,attributes:{},index:null}}function f(b,U,N,L){const O=o.attributes,H=U.attributes;let z=0;const G=N.getAttributes();for(const V in G)if(G[V].location>=0){const Y=O[V];let ot=H[V];if(ot===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),Y===void 0||Y.attribute!==ot||ot&&Y.data!==ot.data)return!0;z++}return o.attributesNum!==z||o.index!==L}function g(b,U,N,L){const O={},H=U.attributes;let z=0;const G=N.getAttributes();for(const V in G)if(G[V].location>=0){let Y=H[V];Y===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor));const ot={};ot.attribute=Y,Y&&Y.data&&(ot.data=Y.data),O[V]=ot,z++}o.attributes=O,o.attributesNum=z,o.index=L}function v(){const b=o.newAttributes;for(let U=0,N=b.length;U<N;U++)b[U]=0}function m(b){d(b,0)}function d(b,U){const N=o.newAttributes,L=o.enabledAttributes,O=o.attributeDivisors;N[b]=1,L[b]===0&&(n.enableVertexAttribArray(b),L[b]=1),O[b]!==U&&(n.vertexAttribDivisor(b,U),O[b]=U)}function y(){const b=o.newAttributes,U=o.enabledAttributes;for(let N=0,L=U.length;N<L;N++)U[N]!==b[N]&&(n.disableVertexAttribArray(N),U[N]=0)}function M(b,U,N,L,O,H,z){z===!0?n.vertexAttribIPointer(b,U,N,O,H):n.vertexAttribPointer(b,U,N,L,O,H)}function x(b,U,N,L){v();const O=L.attributes,H=N.getAttributes(),z=U.defaultAttributeValues;for(const G in H){const V=H[G];if(V.location>=0){let et=O[G];if(et===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),et!==void 0){const Y=et.normalized,ot=et.itemSize,dt=t.get(et);if(dt===void 0)continue;const $t=dt.buffer,J=dt.type,vt=dt.bytesPerElement,Tt=J===n.INT||J===n.UNSIGNED_INT||et.gpuType===Jh;if(et.isInterleavedBufferAttribute){const tt=et.data,lt=tt.stride,bt=et.offset;if(tt.isInstancedInterleavedBuffer){for(let yt=0;yt<V.locationSize;yt++)d(V.location+yt,tt.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let yt=0;yt<V.locationSize;yt++)m(V.location+yt);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let yt=0;yt<V.locationSize;yt++)M(V.location+yt,ot/V.locationSize,J,Y,lt*vt,(bt+ot/V.locationSize*yt)*vt,Tt)}else{if(et.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)d(V.location+tt,et.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let tt=0;tt<V.locationSize;tt++)m(V.location+tt);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let tt=0;tt<V.locationSize;tt++)M(V.location+tt,ot/V.locationSize,J,Y,ot*vt,ot/V.locationSize*tt*vt,Tt)}}else if(z!==void 0){const Y=z[G];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(V.location,Y);break;case 3:n.vertexAttrib3fv(V.location,Y);break;case 4:n.vertexAttrib4fv(V.location,Y);break;default:n.vertexAttrib1fv(V.location,Y)}}}}y()}function E(){I();for(const b in i){const U=i[b];for(const N in U){const L=U[N];for(const O in L)h(L[O].object),delete L[O];delete U[N]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;const U=i[b.id];for(const N in U){const L=U[N];for(const O in L)h(L[O].object),delete L[O];delete U[N]}delete i[b.id]}function T(b){for(const U in i){const N=i[U];if(N[b.id]===void 0)continue;const L=N[b.id];for(const O in L)h(L[O].object),delete L[O];delete N[b.id]}}function I(){_(),r=!0,o!==s&&(o=s,l(o.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Fv(n,t,e){let i;function s(l){i=l}function o(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,p){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*p[v];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ov(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==Ai&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const I=T===na&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==rs&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Oi&&!I)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function kv(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new qs,a=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const f=u.length!==0||p||i!==0||s;return s=p,i=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||o&&!m)o?h(null):l();else{const y=o?0:i,M=y*4;let x=d.clippingState||null;c.value=x,x=h(g,p,M,f);for(let E=0;E!==M;++E)x[E]=e[E];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const d=f+v*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,x=f;M!==v;++M,x+=4)r.copy(u[M]).applyMatrix4(y,a),r.normal.toArray(m,x),m[x+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Bv(n){let t=new WeakMap;function e(r,a){return a===jl?r.mapping=sr:a===Zl&&(r.mapping=or),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===jl||a===Zl)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new ng(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const Xo=4,Yu=[.125,.215,.35,.446,.526,.582],Ks=20,bl=new Ap,ju=new Kt;let wl=null,El=0,Tl=0,Al=!1;const Ys=(1+Math.sqrt(5))/2,Oo=1/Ys,Zu=[new F(-Ys,Oo,0),new F(Ys,Oo,0),new F(-Oo,0,Ys),new F(Oo,0,Ys),new F(0,Ys,-Oo),new F(0,Ys,Oo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Hv=new F;class Ku{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=Hv}=o;wl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wl,El,Tl),this._renderer.xr.enabled=Al,t.scissorTest=!1,Wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:na,format:Ai,colorSpace:cr,depthBuffer:!1},s=Ju(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vv(o)),this._blurMaterial=Gv(o,t,e)}return s}_compileMaterial(t){const e=new re(this._lodPlanes[0],t);this._renderer.compile(e,bl)}_sceneToCubeUV(t,e,i,s,o){const c=new di(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(ju),u.toneMapping=Es,u.autoClear=!1;const g=new rn({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),v=new re(new xt,g);let m=!1;const d=t.background;d?d.isColor&&(g.color.copy(d),t.background=null,m=!0):(g.color.copy(ju),m=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[y],o.y,o.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[y],o.z)):(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[y]));const x=this._cubeSize;Wa(s,M*x,y>2?x:0,x,x),u.setRenderTarget(s),m&&u.render(v,c),u.render(t,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=d}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===sr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qu());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new re(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Wa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,bl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Zu[(s-o-1)%Zu.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new re(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Ks-1),v=o/g,m=isFinite(o)?1+Math.floor(h*v):Ks;m>Ks&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ks}`);const d=[];let y=0;for(let T=0;T<Ks;++T){const I=T/v,_=Math.exp(-I*I/2);d.push(_),T===0?y+=_:T<m&&(y+=2*_)}for(let T=0;T<d.length;T++)d[T]=d[T]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-i;const x=this._sizeLods[s],E=3*x*(s>M-Xo?s-M+Xo:0),w=4*(this._cubeSize-x);Wa(e,E,w,3*x,2*x),c.setRenderTarget(e),c.render(u,bl)}}function Vv(n){const t=[],e=[],i=[];let s=n;const o=n-Xo+1+Yu.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>n-Xo?c=Yu[r-n+Xo-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,d=1,y=new Float32Array(v*g*f),M=new Float32Array(m*g*f),x=new Float32Array(d*g*f);for(let w=0;w<f;w++){const T=w%3*2/3-1,I=w>2?0:-1,_=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];y.set(_,v*g*w),M.set(p,m*g*w);const b=[w,w,w,w,w,w];x.set(b,d*g*w)}const E=new hn;E.setAttribute("position",new An(y,v)),E.setAttribute("uv",new An(M,m)),E.setAttribute("faceIndex",new An(x,d)),t.push(E),s>Xo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ju(n,t,e){const i=new co(n,t,e);return i.texture.mapping=bc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Gv(n,t,e){const i=new Float32Array(Ks),s=new F(0,1,0);return new Cs({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xf(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function Qu(){return new Cs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xf(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function td(){return new Cs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ws,depthTest:!1,depthWrite:!1})}function xf(){return`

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
	`}function Wv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===jl||c===Zl,h=c===sr||c===or;if(l||h){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Ku(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ku(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Xv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&$s("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $v(n,t,e,i){const s={},o=new WeakMap;function r(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",r),delete s[p.id];const f=o.get(p);f&&(t.remove(f),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(u){const p=u.attributes;for(const f in p)t.update(p[f],n.ARRAY_BUFFER)}function l(u){const p=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let M=0,x=y.length;M<x;M+=3){const E=y[M+0],w=y[M+1],T=y[M+2];p.push(E,w,w,T,T,E)}}else if(g!==void 0){const y=g.array;v=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const E=M+0,w=M+1,T=M+2;p.push(E,w,w,T,T,E)}}else return;const m=new(cp(p)?up:fp)(p,1);m.version=v;const d=o.get(u);d&&t.remove(d),o.set(u,m)}function h(u){const p=o.get(u);if(p){const f=u.index;f!==null&&p.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function qv(n,t,e){let i;function s(p){i=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,f){n.drawElements(i,f,o,p*r),e.update(f,i,1)}function l(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,o,p*r,g),e.update(f,i,g))}function h(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,i,1)}function u(p,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/r,f[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,o,p,0,v,0,g);let d=0;for(let y=0;y<g;y++)d+=f[y]*v[y];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function jv(n,t,e){const i=new WeakMap,s=new cn;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let p=i.get(a);if(p===void 0||p.count!==u){let b=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var f=b;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let E=a.attributes.position.count*x,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const T=new Float32Array(E*w*4*u),I=new lp(T,E,w,u);I.type=Oi,I.needsUpdate=!0;const _=x*4;for(let U=0;U<u;U++){const N=d[U],L=y[U],O=M[U],H=E*w*4*U;for(let z=0;z<N.count;z++){const G=z*_;g===!0&&(s.fromBufferAttribute(N,z),T[H+G+0]=s.x,T[H+G+1]=s.y,T[H+G+2]=s.z,T[H+G+3]=0),v===!0&&(s.fromBufferAttribute(L,z),T[H+G+4]=s.x,T[H+G+5]=s.y,T[H+G+6]=s.z,T[H+G+7]=0),m===!0&&(s.fromBufferAttribute(O,z),T[H+G+8]=s.x,T[H+G+9]=s.y,T[H+G+10]=s.z,T[H+G+11]=O.itemSize===4?s.w:1)}}p={count:u,texture:I,size:new _t(E,w)},i.set(a,p),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function Zv(n,t,e,i){let s=new WeakMap;function o(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Cp=new kn,ed=new _p(1,1),Pp=new lp,Ip=new km,Lp=new mp,nd=[],id=[],sd=new Float32Array(16),od=new Float32Array(9),rd=new Float32Array(4);function mr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=nd[s];if(o===void 0&&(o=new Float32Array(s),nd[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function Sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rc(n,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Kv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2fv(this.addr,t),bn(e,t)}}function Qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;n.uniform3fv(this.addr,t),bn(e,t)}}function t1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4fv(this.addr,t),bn(e,t)}}function e1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,i))return;rd.set(i),n.uniformMatrix2fv(this.addr,!1,rd),bn(e,i)}}function n1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,i))return;od.set(i),n.uniformMatrix3fv(this.addr,!1,od),bn(e,i)}}function i1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,i))return;sd.set(i),n.uniformMatrix4fv(this.addr,!1,sd),bn(e,i)}}function s1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function o1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2iv(this.addr,t),bn(e,t)}}function r1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;n.uniform3iv(this.addr,t),bn(e,t)}}function a1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4iv(this.addr,t),bn(e,t)}}function c1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function l1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2uiv(this.addr,t),bn(e,t)}}function h1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;n.uniform3uiv(this.addr,t),bn(e,t)}}function f1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4uiv(this.addr,t),bn(e,t)}}function u1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(ed.compareFunction=ap,o=ed):o=Cp,e.setTexture2D(t||o,s)}function d1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ip,s)}function p1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Lp,s)}function m1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pp,s)}function g1(n){switch(n){case 5126:return Kv;case 35664:return Jv;case 35665:return Qv;case 35666:return t1;case 35674:return e1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return o1;case 35668:case 35672:return r1;case 35669:case 35673:return a1;case 5125:return c1;case 36294:return l1;case 36295:return h1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}function x1(n,t){n.uniform1fv(this.addr,t)}function _1(n,t){const e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function v1(n,t){const e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function y1(n,t){const e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function M1(n,t){const e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function S1(n,t){const e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function b1(n,t){const e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function w1(n,t){n.uniform1iv(this.addr,t)}function E1(n,t){n.uniform2iv(this.addr,t)}function T1(n,t){n.uniform3iv(this.addr,t)}function A1(n,t){n.uniform4iv(this.addr,t)}function R1(n,t){n.uniform1uiv(this.addr,t)}function C1(n,t){n.uniform2uiv(this.addr,t)}function P1(n,t){n.uniform3uiv(this.addr,t)}function I1(n,t){n.uniform4uiv(this.addr,t)}function L1(n,t,e){const i=this.cache,s=t.length,o=Rc(e,s);Sn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Cp,o[r])}function D1(n,t,e){const i=this.cache,s=t.length,o=Rc(e,s);Sn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Ip,o[r])}function U1(n,t,e){const i=this.cache,s=t.length,o=Rc(e,s);Sn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Lp,o[r])}function N1(n,t,e){const i=this.cache,s=t.length,o=Rc(e,s);Sn(i,o)||(n.uniform1iv(this.addr,o),bn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Pp,o[r])}function z1(n){switch(n){case 5126:return x1;case 35664:return _1;case 35665:return v1;case 35666:return y1;case 35674:return M1;case 35675:return S1;case 35676:return b1;case 5124:case 35670:return w1;case 35667:case 35671:return E1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return R1;case 36294:return C1;case 36295:return P1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return N1}}class F1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=g1(e.type)}}class O1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z1(e.type)}}class k1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Rl=/(\w+)(\])?(\[|\.)?/g;function ad(n,t){n.seq.push(t),n.map[t.id]=t}function B1(n,t,e){const i=n.name,s=i.length;for(Rl.lastIndex=0;;){const o=Rl.exec(i),r=Rl.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){ad(e,l===void 0?new F1(a,n,t):new O1(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new k1(a),ad(e,u)),e=u}}}class nc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);B1(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function cd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const H1=37297;let V1=0;function G1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const ld=new xe;function W1(n){Ne._getMatrix(ld,Ne.workingColorSpace,n);const t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(n)){case ac:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+G1(n.getShaderSource(t),r)}else return s}function X1(n,t){const e=W1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $1(n,t){let e;switch(t){case fm:e="Linear";break;case um:e="Reinhard";break;case dm:e="Cineon";break;case pm:e="ACESFilmic";break;case gm:e="AgX";break;case xm:e="Neutral";break;case mm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xa=new F;function q1(){Ne.getLuminanceCoefficients(Xa);const n=Xa.x.toFixed(4),t=Xa.y.toFixed(4),e=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function j1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Z1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Ir(n){return n!==""}function fd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ud(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const K1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(n){return n.replace(K1,Q1)}const J1=new Map;function Q1(n,t){let e=_e[t];if(e===void 0){const i=J1.get(t);if(i!==void 0)e=_e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ih(e)}const ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(n){return n.replace(ty,ey)}function ey(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function pd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ny(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===es&&(t="SHADOWMAP_TYPE_VSM"),t}function iy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case sr:case or:t="ENVMAP_TYPE_CUBE";break;case bc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case or:t="ENVMAP_MODE_REFRACTION";break}return t}function oy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sc:t="ENVMAP_BLENDING_MULTIPLY";break;case lm:t="ENVMAP_BLENDING_MIX";break;case hm:t="ENVMAP_BLENDING_ADD";break}return t}function ry(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ay(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=ny(e),l=iy(e),h=sy(e),u=oy(e),p=ry(e),f=Y1(e),g=j1(o),v=s.createProgram();let m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),d.length>0&&(d+=`
`)):(m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),d=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Es?"#define TONE_MAPPING":"",e.toneMapping!==Es?_e.tonemapping_pars_fragment:"",e.toneMapping!==Es?$1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,X1("linearToOutputTexel",e.outputColorSpace),q1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),r=Ih(r),r=fd(r,e),r=ud(r,e),a=Ih(a),a=fd(a,e),a=ud(a,e),r=dd(r),a=dd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=y+m+r,x=y+d+a,E=cd(s,s.VERTEX_SHADER,M),w=cd(s,s.FRAGMENT_SHADER,x);s.attachShader(v,E),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(U){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(E).trim(),O=s.getShaderInfoLog(w).trim();let H=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,E,w);else{const G=hd(s,E,"vertex"),V=hd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+N+`
`+G+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(L===""||O==="")&&(z=!1);z&&(U.diagnostics={runnable:H,programLog:N,vertexShader:{log:L,prefix:m},fragmentShader:{log:O,prefix:d}})}s.deleteShader(E),s.deleteShader(w),I=new nc(s,v),_=Z1(s,v)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,H1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}let cy=0;class ly{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new hy(t),e.set(t,i)),i}}class hy{constructor(t){this.id=cy++,this.code=t,this.usedTimes=0}}function fy(n,t,e,i,s,o,r){const a=new lf,c=new ly,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,U,N,L){const O=N.fog,H=L.geometry,z=_.isMeshStandardMaterial?N.environment:null,G=(_.isMeshStandardMaterial?e:t).get(_.envMap||z),V=G&&G.mapping===bc?G.image.height:null,et=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const Y=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ot=Y!==void 0?Y.length:0;let dt=0;H.morphAttributes.position!==void 0&&(dt=1),H.morphAttributes.normal!==void 0&&(dt=2),H.morphAttributes.color!==void 0&&(dt=3);let $t,J,vt,Tt;if(et){const Ue=Di[et];$t=Ue.vertexShader,J=Ue.fragmentShader}else $t=_.vertexShader,J=_.fragmentShader,c.update(_),vt=c.getVertexShaderID(_),Tt=c.getFragmentShaderID(_);const tt=n.getRenderTarget(),lt=n.state.buffers.depth.getReversed(),bt=L.isInstancedMesh===!0,yt=L.isBatchedMesh===!0,fe=!!_.map,ht=!!_.matcap,ct=!!G,P=!!_.aoMap,At=!!_.lightMap,gt=!!_.bumpMap,Ct=!!_.normalMap,Mt=!!_.displacementMap,ie=!!_.emissiveMap,Ot=!!_.metalnessMap,D=!!_.roughnessMap,R=_.anisotropy>0,q=_.clearcoat>0,Q=_.dispersion>0,k=_.iridescence>0,nt=_.sheen>0,kt=_.transmission>0,Pt=R&&!!_.anisotropyMap,It=q&&!!_.clearcoatMap,se=q&&!!_.clearcoatNormalMap,St=q&&!!_.clearcoatRoughnessMap,Xt=k&&!!_.iridescenceMap,te=k&&!!_.iridescenceThicknessMap,oe=nt&&!!_.sheenColorMap,Wt=nt&&!!_.sheenRoughnessMap,ve=!!_.specularMap,pe=!!_.specularColorMap,be=!!_.specularIntensityMap,X=kt&&!!_.transmissionMap,Dt=kt&&!!_.thicknessMap,st=!!_.gradientMap,pt=!!_.alphaMap,Lt=_.alphaTest>0,Ut=!!_.alphaHash,ee=!!_.extensions;let Ee=Es;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ee=n.toneMapping);const Qe={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:$t,fragmentShader:J,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:Tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:yt,batchingColor:yt&&L._colorsTexture!==null,instancing:bt,instancingColor:bt&&L.instanceColor!==null,instancingMorph:bt&&L.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:cr,alphaToCoverage:!!_.alphaToCoverage,map:fe,matcap:ht,envMap:ct,envMapMode:ct&&G.mapping,envMapCubeUVHeight:V,aoMap:P,lightMap:At,bumpMap:gt,normalMap:Ct,displacementMap:p&&Mt,emissiveMap:ie,normalMapObjectSpace:Ct&&_.normalMapType===Mm,normalMapTangentSpace:Ct&&_.normalMapType===rf,metalnessMap:Ot,roughnessMap:D,anisotropy:R,anisotropyMap:Pt,clearcoat:q,clearcoatMap:It,clearcoatNormalMap:se,clearcoatRoughnessMap:St,dispersion:Q,iridescence:k,iridescenceMap:Xt,iridescenceThicknessMap:te,sheen:nt,sheenColorMap:oe,sheenRoughnessMap:Wt,specularMap:ve,specularColorMap:pe,specularIntensityMap:be,transmission:kt,transmissionMap:X,thicknessMap:Dt,gradientMap:st,opaque:_.transparent===!1&&_.blending===Zo&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:Lt,alphaHash:Ut,combine:_.combine,mapUv:fe&&v(_.map.channel),aoMapUv:P&&v(_.aoMap.channel),lightMapUv:At&&v(_.lightMap.channel),bumpMapUv:gt&&v(_.bumpMap.channel),normalMapUv:Ct&&v(_.normalMap.channel),displacementMapUv:Mt&&v(_.displacementMap.channel),emissiveMapUv:ie&&v(_.emissiveMap.channel),metalnessMapUv:Ot&&v(_.metalnessMap.channel),roughnessMapUv:D&&v(_.roughnessMap.channel),anisotropyMapUv:Pt&&v(_.anisotropyMap.channel),clearcoatMapUv:It&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&v(_.sheenRoughnessMap.channel),specularMapUv:ve&&v(_.specularMap.channel),specularColorMapUv:pe&&v(_.specularColorMap.channel),specularIntensityMapUv:be&&v(_.specularIntensityMap.channel),transmissionMapUv:X&&v(_.transmissionMap.channel),thicknessMapUv:Dt&&v(_.thicknessMap.channel),alphaMapUv:pt&&v(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ct||R),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(fe||pt),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:lt,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ee,decodeVideoTexture:fe&&_.map.isVideoTexture===!0&&Ne.getTransfer(_.map.colorSpace)===Ge,decodeVideoTextureEmissive:ie&&_.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(_.emissiveMap.colorSpace)===Ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qe,flipSided:_.side===Gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ee&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&_.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function d(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)b.push(U),b.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(y(b,_),M(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function y(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function M(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){const b=g[_.type];let U;if(b){const N=Di[b];U=Jm.clone(N.uniforms)}else U=_.uniforms;return U}function E(_,b){let U;for(let N=0,L=h.length;N<L;N++){const O=h[N];if(O.cacheKey===b){U=O,++U.usedTimes;break}}return U===void 0&&(U=new ay(n,b,_,o),h.push(U)),U}function w(_){if(--_.usedTimes===0){const b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),_.destroy()}}function T(_){c.remove(_)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:I}}function uy(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function dy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function md(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gd(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(u,p,f,g,v,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function a(u,p,f,g,v,m){const d=r(u,p,f,g,v,m);f.transmission>0?i.push(d):f.transparent===!0?s.push(d):e.push(d)}function c(u,p,f,g,v,m){const d=r(u,p,f,g,v,m);f.transmission>0?i.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,p){e.length>1&&e.sort(u||dy),i.length>1&&i.sort(p||md),s.length>1&&s.sort(p||md)}function h(){for(let u=t,p=n.length;u<p;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function py(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new gd,n.set(i,[r])):s>=o.length?(r=new gd,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function my(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Kt};break;case"SpotLight":e={position:new F,direction:new F,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function gy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let xy=0;function _y(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function vy(n){const t=new my,e=gy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const s=new F,o=new Me,r=new Me;function a(l){let h=0,u=0,p=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,g=0,v=0,m=0,d=0,y=0,M=0,x=0,E=0,w=0,T=0;l.sort(_y);for(let _=0,b=l.length;_<b;_++){const U=l[_],N=U.color,L=U.intensity,O=U.distance,H=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=N.r*L,u+=N.g*L,p+=N.b*L;else if(U.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(U.sh.coefficients[z],L);T++}else if(U.isDirectionalLight){const z=t.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const G=U.shadow,V=e.get(U);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=U.shadow.matrix,y++}i.directional[f]=z,f++}else if(U.isSpotLight){const z=t.get(U);z.position.setFromMatrixPosition(U.matrixWorld),z.color.copy(N).multiplyScalar(L),z.distance=O,z.coneCos=Math.cos(U.angle),z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),z.decay=U.decay,i.spot[v]=z;const G=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,G.updateMatrices(U),U.castShadow&&w++),i.spotLightMatrix[v]=G.matrix,U.castShadow){const V=e.get(U);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=H,x++}v++}else if(U.isRectAreaLight){const z=t.get(U);z.color.copy(N).multiplyScalar(L),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),i.rectArea[m]=z,m++}else if(U.isPointLight){const z=t.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),z.distance=U.distance,z.decay=U.decay,U.castShadow){const G=U.shadow,V=e.get(U);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=U.shadow.matrix,M++}i.point[g]=z,g++}else if(U.isHemisphereLight){const z=t.get(U);z.skyColor.copy(U.color).multiplyScalar(L),z.groundColor.copy(U.groundColor).multiplyScalar(L),i.hemi[d]=z,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;const I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==y||I.numPointShadows!==M||I.numSpotShadows!==x||I.numSpotMaps!==E||I.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+E-w,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=y,I.numPointShadows=M,I.numSpotShadows=x,I.numSpotMaps=E,I.numLightProbes=T,i.version=xy++)}function c(l,h){let u=0,p=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){const M=l[d];if(M.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function xd(n){const t=new vy(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function o(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function yy(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new xd(n),t.set(s,[a])):o>=r.length?(a=new xd(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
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
}`;function by(n,t,e){let i=new ff;const s=new _t,o=new _t,r=new cn,a=new Xg({depthPacking:ym}),c=new $g,l={},h=e.maxTextureSize,u={[Rs]:Gn,[Gn]:Rs,[qe]:qe},p=new Cs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:My,fragmentShader:Sy}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new hn;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new re(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jd;let d=this.type;this.render=function(w,T,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const _=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ws),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const L=d!==es&&this.type===es,O=d===es&&this.type!==es;for(let H=0,z=w.length;H<z;H++){const G=w[H],V=G.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const et=V.getFrameExtents();if(s.multiply(et),o.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/et.x),s.x=o.x*et.x,V.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/et.y),s.y=o.y*et.y,V.mapSize.y=o.y)),V.map===null||L===!0||O===!0){const ot=this.type!==es?{minFilter:ri,magFilter:ri}:{};V.map!==null&&V.map.dispose(),V.map=new co(s.x,s.y,ot),V.map.texture.name=G.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const Y=V.getViewportCount();for(let ot=0;ot<Y;ot++){const dt=V.getViewport(ot);r.set(o.x*dt.x,o.y*dt.y,o.x*dt.z,o.y*dt.w),N.viewport(r),V.updateMatrices(G,ot),i=V.getFrustum(),x(T,I,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===es&&y(V,I),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(_,b,U)};function y(w,T){const I=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new co(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,I,p,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,I,f,v,null)}function M(w,T,I,_){let b=null;const U=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)b=U;else if(b=I.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=b.uuid,L=T.uuid;let O=l[N];O===void 0&&(O={},l[N]=O);let H=O[L];H===void 0&&(H=b.clone(),O[L]=H,T.addEventListener("dispose",E)),b=H}if(b.visible=T.visible,b.wireframe=T.wireframe,_===es?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=n.properties.get(b);N.light=I}return b}function x(w,T,I,_,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===es)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const L=t.update(w),O=w.material;if(Array.isArray(O)){const H=L.groups;for(let z=0,G=H.length;z<G;z++){const V=H[z],et=O[V.materialIndex];if(et&&et.visible){const Y=M(w,et,_,b);w.onBeforeShadow(n,w,T,I,L,Y,V),n.renderBufferDirect(I,null,L,Y,w,V),w.onAfterShadow(n,w,T,I,L,Y,V)}}}else if(O.visible){const H=M(w,O,_,b);w.onBeforeShadow(n,w,T,I,L,H,null),n.renderBufferDirect(I,null,L,H,w,null),w.onAfterShadow(n,w,T,I,L,H,null)}}const N=w.children;for(let L=0,O=N.length;L<O;L++)x(N[L],T,I,_,b)}function E(w){w.target.removeEventListener("dispose",E);for(const I in l){const _=l[I],b=w.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}const wy={[Vl]:Gl,[Wl]:ql,[Xl]:Yl,[ir]:$l,[Gl]:Vl,[ql]:Wl,[Yl]:Xl,[$l]:ir};function Ey(n,t){function e(){let X=!1;const Dt=new cn;let st=null;const pt=new cn(0,0,0,0);return{setMask:function(Lt){st!==Lt&&!X&&(n.colorMask(Lt,Lt,Lt,Lt),st=Lt)},setLocked:function(Lt){X=Lt},setClear:function(Lt,Ut,ee,Ee,Qe){Qe===!0&&(Lt*=Ee,Ut*=Ee,ee*=Ee),Dt.set(Lt,Ut,ee,Ee),pt.equals(Dt)===!1&&(n.clearColor(Lt,Ut,ee,Ee),pt.copy(Dt))},reset:function(){X=!1,st=null,pt.set(-1,0,0,0)}}}function i(){let X=!1,Dt=!1,st=null,pt=null,Lt=null;return{setReversed:function(Ut){if(Dt!==Ut){const ee=t.get("EXT_clip_control");Dt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const Ee=Lt;Lt=null,this.setClear(Ee)}Dt=Ut},getReversed:function(){return Dt},setTest:function(Ut){Ut?tt(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(Ut){st!==Ut&&!X&&(n.depthMask(Ut),st=Ut)},setFunc:function(Ut){if(Dt&&(Ut=wy[Ut]),pt!==Ut){switch(Ut){case Vl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case Wl:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case Xl:n.depthFunc(n.EQUAL);break;case $l:n.depthFunc(n.GEQUAL);break;case ql:n.depthFunc(n.GREATER);break;case Yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=Ut}},setLocked:function(Ut){X=Ut},setClear:function(Ut){Lt!==Ut&&(Dt&&(Ut=1-Ut),n.clearDepth(Ut),Lt=Ut)},reset:function(){X=!1,st=null,pt=null,Lt=null,Dt=!1}}}function s(){let X=!1,Dt=null,st=null,pt=null,Lt=null,Ut=null,ee=null,Ee=null,Qe=null;return{setTest:function(Ue){X||(Ue?tt(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(Ue){Dt!==Ue&&!X&&(n.stencilMask(Ue),Dt=Ue)},setFunc:function(Ue,Ye,Xn){(st!==Ue||pt!==Ye||Lt!==Xn)&&(n.stencilFunc(Ue,Ye,Xn),st=Ue,pt=Ye,Lt=Xn)},setOp:function(Ue,Ye,Xn){(Ut!==Ue||ee!==Ye||Ee!==Xn)&&(n.stencilOp(Ue,Ye,Xn),Ut=Ue,ee=Ye,Ee=Xn)},setLocked:function(Ue){X=Ue},setClear:function(Ue){Qe!==Ue&&(n.clearStencil(Ue),Qe=Ue)},reset:function(){X=!1,Dt=null,st=null,pt=null,Lt=null,Ut=null,ee=null,Ee=null,Qe=null}}}const o=new e,r=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,y=null,M=null,x=null,E=null,w=null,T=new Kt(0,0,0),I=0,_=!1,b=null,U=null,N=null,L=null,O=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,G=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=G>=2);let et=null,Y={};const ot=n.getParameter(n.SCISSOR_BOX),dt=n.getParameter(n.VIEWPORT),$t=new cn().fromArray(ot),J=new cn().fromArray(dt);function vt(X,Dt,st,pt){const Lt=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(X,Ut),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<st;ee++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Dt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(Dt+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return Ut}const Tt={};Tt[n.TEXTURE_2D]=vt(n.TEXTURE_2D,n.TEXTURE_2D,1),Tt[n.TEXTURE_CUBE_MAP]=vt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[n.TEXTURE_2D_ARRAY]=vt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Tt[n.TEXTURE_3D]=vt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),r.setFunc(ir),gt(!1),Ct(ou),tt(n.CULL_FACE),P(ws);function tt(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function lt(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function bt(X,Dt){return u[X]!==Dt?(n.bindFramebuffer(X,Dt),u[X]=Dt,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Dt),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Dt),!0):!1}function yt(X,Dt){let st=f,pt=!1;if(X){st=p.get(Dt),st===void 0&&(st=[],p.set(Dt,st));const Lt=X.textures;if(st.length!==Lt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,ee=Lt.length;Ut<ee;Ut++)st[Ut]=n.COLOR_ATTACHMENT0+Ut;st.length=Lt.length,pt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,pt=!0);pt&&n.drawBuffers(st)}function fe(X){return g!==X?(n.useProgram(X),g=X,!0):!1}const ht={[Zs]:n.FUNC_ADD,[$0]:n.FUNC_SUBTRACT,[q0]:n.FUNC_REVERSE_SUBTRACT};ht[Y0]=n.MIN,ht[j0]=n.MAX;const ct={[Z0]:n.ZERO,[K0]:n.ONE,[J0]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[sm]:n.SRC_ALPHA_SATURATE,[nm]:n.DST_COLOR,[tm]:n.DST_ALPHA,[Q0]:n.ONE_MINUS_SRC_COLOR,[Hl]:n.ONE_MINUS_SRC_ALPHA,[im]:n.ONE_MINUS_DST_COLOR,[em]:n.ONE_MINUS_DST_ALPHA,[om]:n.CONSTANT_COLOR,[rm]:n.ONE_MINUS_CONSTANT_COLOR,[am]:n.CONSTANT_ALPHA,[cm]:n.ONE_MINUS_CONSTANT_ALPHA};function P(X,Dt,st,pt,Lt,Ut,ee,Ee,Qe,Ue){if(X===ws){v===!0&&(lt(n.BLEND),v=!1);return}if(v===!1&&(tt(n.BLEND),v=!0),X!==X0){if(X!==m||Ue!==_){if((d!==Zs||x!==Zs)&&(n.blendEquation(n.FUNC_ADD),d=Zs,x=Zs),Ue)switch(X){case Zo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ki:n.blendFunc(n.ONE,n.ONE);break;case ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ki:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}y=null,M=null,E=null,w=null,T.set(0,0,0),I=0,m=X,_=Ue}return}Lt=Lt||Dt,Ut=Ut||st,ee=ee||pt,(Dt!==d||Lt!==x)&&(n.blendEquationSeparate(ht[Dt],ht[Lt]),d=Dt,x=Lt),(st!==y||pt!==M||Ut!==E||ee!==w)&&(n.blendFuncSeparate(ct[st],ct[pt],ct[Ut],ct[ee]),y=st,M=pt,E=Ut,w=ee),(Ee.equals(T)===!1||Qe!==I)&&(n.blendColor(Ee.r,Ee.g,Ee.b,Qe),T.copy(Ee),I=Qe),m=X,_=!1}function At(X,Dt){X.side===qe?lt(n.CULL_FACE):tt(n.CULL_FACE);let st=X.side===Gn;Dt&&(st=!st),gt(st),X.blending===Zo&&X.transparent===!1?P(ws):P(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),o.setMask(X.colorWrite);const pt=X.stencilWrite;a.setTest(pt),pt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ie(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(X){b!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),b=X)}function Ct(X){X!==G0?(tt(n.CULL_FACE),X!==U&&(X===ou?n.cullFace(n.BACK):X===W0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),U=X}function Mt(X){X!==N&&(z&&n.lineWidth(X),N=X)}function ie(X,Dt,st){X?(tt(n.POLYGON_OFFSET_FILL),(L!==Dt||O!==st)&&(n.polygonOffset(Dt,st),L=Dt,O=st)):lt(n.POLYGON_OFFSET_FILL)}function Ot(X){X?tt(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function D(X){X===void 0&&(X=n.TEXTURE0+H-1),et!==X&&(n.activeTexture(X),et=X)}function R(X,Dt,st){st===void 0&&(et===null?st=n.TEXTURE0+H-1:st=et);let pt=Y[st];pt===void 0&&(pt={type:void 0,texture:void 0},Y[st]=pt),(pt.type!==X||pt.texture!==Dt)&&(et!==st&&(n.activeTexture(st),et=st),n.bindTexture(X,Dt||Tt[X]),pt.type=X,pt.texture=Dt)}function q(){const X=Y[et];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Q(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function te(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function oe(X){$t.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),$t.copy(X))}function Wt(X){J.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function ve(X,Dt){let st=l.get(Dt);st===void 0&&(st=new WeakMap,l.set(Dt,st));let pt=st.get(X);pt===void 0&&(pt=n.getUniformBlockIndex(Dt,X.name),st.set(X,pt))}function pe(X,Dt){const pt=l.get(Dt).get(X);c.get(Dt)!==pt&&(n.uniformBlockBinding(Dt,pt,X.__bindingPointIndex),c.set(Dt,pt))}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},et=null,Y={},u={},p=new WeakMap,f=[],g=null,v=!1,m=null,d=null,y=null,M=null,x=null,E=null,w=null,T=new Kt(0,0,0),I=0,_=!1,b=null,U=null,N=null,L=null,O=null,$t.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:tt,disable:lt,bindFramebuffer:bt,drawBuffers:yt,useProgram:fe,setBlending:P,setMaterial:At,setFlipSided:gt,setCullFace:Ct,setLineWidth:Mt,setPolygonOffset:ie,setScissorTest:Ot,activeTexture:D,bindTexture:R,unbindTexture:q,compressedTexImage2D:Q,compressedTexImage3D:k,texImage2D:Xt,texImage3D:te,updateUBOMapping:ve,uniformBlockBinding:pe,texStorage2D:se,texStorage3D:St,texSubImage2D:nt,texSubImage3D:kt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:It,scissor:oe,viewport:Wt,reset:be}}function Ty(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _t,h=new WeakMap;let u;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return f?new OffscreenCanvas(D,R):lc("canvas")}function v(D,R,q){let Q=1;const k=Ot(D);if((k.width>q||k.height>q)&&(Q=q/Math.max(k.width,k.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const nt=Math.floor(Q*k.width),kt=Math.floor(Q*k.height);u===void 0&&(u=g(nt,kt));const Pt=R?g(nt,kt):u;return Pt.width=nt,Pt.height=kt,Pt.getContext("2d").drawImage(D,0,0,nt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+nt+"x"+kt+")."),Pt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){n.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(D,R,q,Q,k=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let nt=R;if(R===n.RED&&(q===n.FLOAT&&(nt=n.R32F),q===n.HALF_FLOAT&&(nt=n.R16F),q===n.UNSIGNED_BYTE&&(nt=n.R8)),R===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.R8UI),q===n.UNSIGNED_SHORT&&(nt=n.R16UI),q===n.UNSIGNED_INT&&(nt=n.R32UI),q===n.BYTE&&(nt=n.R8I),q===n.SHORT&&(nt=n.R16I),q===n.INT&&(nt=n.R32I)),R===n.RG&&(q===n.FLOAT&&(nt=n.RG32F),q===n.HALF_FLOAT&&(nt=n.RG16F),q===n.UNSIGNED_BYTE&&(nt=n.RG8)),R===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RG8UI),q===n.UNSIGNED_SHORT&&(nt=n.RG16UI),q===n.UNSIGNED_INT&&(nt=n.RG32UI),q===n.BYTE&&(nt=n.RG8I),q===n.SHORT&&(nt=n.RG16I),q===n.INT&&(nt=n.RG32I)),R===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),q===n.UNSIGNED_INT&&(nt=n.RGB32UI),q===n.BYTE&&(nt=n.RGB8I),q===n.SHORT&&(nt=n.RGB16I),q===n.INT&&(nt=n.RGB32I)),R===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),q===n.UNSIGNED_INT&&(nt=n.RGBA32UI),q===n.BYTE&&(nt=n.RGBA8I),q===n.SHORT&&(nt=n.RGBA16I),q===n.INT&&(nt=n.RGBA32I)),R===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),R===n.RGBA){const kt=k?ac:Ne.getTransfer(Q);q===n.FLOAT&&(nt=n.RGBA32F),q===n.HALF_FLOAT&&(nt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(nt=kt===Ge?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(D,R){let q;return D?R===null||R===ao||R===rr?q=n.DEPTH24_STENCIL8:R===Oi?q=n.DEPTH32F_STENCIL8:R===$r&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ao||R===rr?q=n.DEPTH_COMPONENT24:R===Oi?q=n.DEPTH_COMPONENT32F:R===$r&&(q=n.DEPTH_COMPONENT16),q}function E(D,R){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==ri&&D.minFilter!==Fi?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function w(D){const R=D.target;R.removeEventListener("dispose",w),I(R),R.isVideoTexture&&h.delete(R)}function T(D){const R=D.target;R.removeEventListener("dispose",T),b(R)}function I(D){const R=i.get(D);if(R.__webglInit===void 0)return;const q=D.source,Q=p.get(q);if(Q){const k=Q[R.__cacheKey];k.usedTimes--,k.usedTimes===0&&_(D),Object.keys(Q).length===0&&p.delete(q)}i.remove(D)}function _(D){const R=i.get(D);n.deleteTexture(R.__webglTexture);const q=D.source,Q=p.get(q);delete Q[R.__cacheKey],r.memory.textures--}function b(D){const R=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(R.__webglFramebuffer[Q]))for(let k=0;k<R.__webglFramebuffer[Q].length;k++)n.deleteFramebuffer(R.__webglFramebuffer[Q][k]);else n.deleteFramebuffer(R.__webglFramebuffer[Q]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[Q])}else{if(Array.isArray(R.__webglFramebuffer))for(let Q=0;Q<R.__webglFramebuffer.length;Q++)n.deleteFramebuffer(R.__webglFramebuffer[Q]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Q=0;Q<R.__webglColorRenderbuffer.length;Q++)R.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[Q]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const q=D.textures;for(let Q=0,k=q.length;Q<k;Q++){const nt=i.get(q[Q]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),r.memory.textures--),i.remove(q[Q])}i.remove(D)}let U=0;function N(){U=0}function L(){const D=U;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),U+=1,D}function O(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function H(D,R){const q=i.get(D);if(D.isVideoTexture&&Mt(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){const Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(q,D,R);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+R)}function z(D,R){const q=i.get(D);if(D.version>0&&q.__version!==D.version){J(q,D,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+R)}function G(D,R){const q=i.get(D);if(D.version>0&&q.__version!==D.version){J(q,D,R);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+R)}function V(D,R){const q=i.get(D);if(D.version>0&&q.__version!==D.version){vt(q,D,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+R)}const et={[Xr]:n.REPEAT,[Qs]:n.CLAMP_TO_EDGE,[Kl]:n.MIRRORED_REPEAT},Y={[ri]:n.NEAREST,[_m]:n.NEAREST_MIPMAP_NEAREST,[ga]:n.NEAREST_MIPMAP_LINEAR,[Fi]:n.LINEAR,[qc]:n.LINEAR_MIPMAP_NEAREST,[to]:n.LINEAR_MIPMAP_LINEAR},ot={[Sm]:n.NEVER,[Rm]:n.ALWAYS,[bm]:n.LESS,[ap]:n.LEQUAL,[wm]:n.EQUAL,[Am]:n.GEQUAL,[Em]:n.GREATER,[Tm]:n.NOTEQUAL};function dt(D,R){if(R.type===Oi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Fi||R.magFilter===qc||R.magFilter===ga||R.magFilter===to||R.minFilter===Fi||R.minFilter===qc||R.minFilter===ga||R.minFilter===to)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,et[R.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,et[R.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,et[R.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Y[R.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Y[R.minFilter]),R.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ot[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ri||R.minFilter!==ga&&R.minFilter!==to||R.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function $t(D,R){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",w));const Q=R.source;let k=p.get(Q);k===void 0&&(k={},p.set(Q,k));const nt=O(R);if(nt!==D.__cacheKey){k[nt]===void 0&&(k[nt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,q=!0),k[nt].usedTimes++;const kt=k[D.__cacheKey];kt!==void 0&&(k[D.__cacheKey].usedTimes--,kt.usedTimes===0&&_(R)),D.__cacheKey=nt,D.__webglTexture=k[nt].texture}return q}function J(D,R,q){let Q=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Q=n.TEXTURE_3D);const k=$t(D,R),nt=R.source;e.bindTexture(Q,D.__webglTexture,n.TEXTURE0+q);const kt=i.get(nt);if(nt.version!==kt.__version||k===!0){e.activeTexture(n.TEXTURE0+q);const Pt=Ne.getPrimaries(Ne.workingColorSpace),It=R.colorSpace===Ms?null:Ne.getPrimaries(R.colorSpace),se=R.colorSpace===Ms||Pt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let St=v(R.image,!1,s.maxTextureSize);St=ie(R,St);const Xt=o.convert(R.format,R.colorSpace),te=o.convert(R.type);let oe=M(R.internalFormat,Xt,te,R.colorSpace,R.isVideoTexture);dt(Q,R);let Wt;const ve=R.mipmaps,pe=R.isVideoTexture!==!0,be=kt.__version===void 0||k===!0,X=nt.dataReady,Dt=E(R,St);if(R.isDepthTexture)oe=x(R.format===ar,R.type),be&&(pe?e.texStorage2D(n.TEXTURE_2D,1,oe,St.width,St.height):e.texImage2D(n.TEXTURE_2D,0,oe,St.width,St.height,0,Xt,te,null));else if(R.isDataTexture)if(ve.length>0){pe&&be&&e.texStorage2D(n.TEXTURE_2D,Dt,oe,ve[0].width,ve[0].height);for(let st=0,pt=ve.length;st<pt;st++)Wt=ve[st],pe?X&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Wt.width,Wt.height,Xt,te,Wt.data):e.texImage2D(n.TEXTURE_2D,st,oe,Wt.width,Wt.height,0,Xt,te,Wt.data);R.generateMipmaps=!1}else pe?(be&&e.texStorage2D(n.TEXTURE_2D,Dt,oe,St.width,St.height),X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St.width,St.height,Xt,te,St.data)):e.texImage2D(n.TEXTURE_2D,0,oe,St.width,St.height,0,Xt,te,St.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){pe&&be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,oe,ve[0].width,ve[0].height,St.depth);for(let st=0,pt=ve.length;st<pt;st++)if(Wt=ve[st],R.format!==Ai)if(Xt!==null)if(pe){if(X)if(R.layerUpdates.size>0){const Lt=qu(Wt.width,Wt.height,R.format,R.type);for(const Ut of R.layerUpdates){const ee=Wt.data.subarray(Ut*Lt/Wt.data.BYTES_PER_ELEMENT,(Ut+1)*Lt/Wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Ut,Wt.width,Wt.height,1,Xt,ee)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Wt.width,Wt.height,St.depth,Xt,Wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,oe,Wt.width,Wt.height,St.depth,0,Wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?X&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Wt.width,Wt.height,St.depth,Xt,te,Wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,oe,Wt.width,Wt.height,St.depth,0,Xt,te,Wt.data)}else{pe&&be&&e.texStorage2D(n.TEXTURE_2D,Dt,oe,ve[0].width,ve[0].height);for(let st=0,pt=ve.length;st<pt;st++)Wt=ve[st],R.format!==Ai?Xt!==null?pe?X&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Wt.width,Wt.height,Xt,Wt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,oe,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?X&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Wt.width,Wt.height,Xt,te,Wt.data):e.texImage2D(n.TEXTURE_2D,st,oe,Wt.width,Wt.height,0,Xt,te,Wt.data)}else if(R.isDataArrayTexture)if(pe){if(be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,oe,St.width,St.height,St.depth),X)if(R.layerUpdates.size>0){const st=qu(St.width,St.height,R.format,R.type);for(const pt of R.layerUpdates){const Lt=St.data.subarray(pt*st/St.data.BYTES_PER_ELEMENT,(pt+1)*st/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,St.width,St.height,1,Xt,te,Lt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Xt,te,St.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,St.width,St.height,St.depth,0,Xt,te,St.data);else if(R.isData3DTexture)pe?(be&&e.texStorage3D(n.TEXTURE_3D,Dt,oe,St.width,St.height,St.depth),X&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Xt,te,St.data)):e.texImage3D(n.TEXTURE_3D,0,oe,St.width,St.height,St.depth,0,Xt,te,St.data);else if(R.isFramebufferTexture){if(be)if(pe)e.texStorage2D(n.TEXTURE_2D,Dt,oe,St.width,St.height);else{let st=St.width,pt=St.height;for(let Lt=0;Lt<Dt;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,oe,st,pt,0,Xt,te,null),st>>=1,pt>>=1}}else if(ve.length>0){if(pe&&be){const st=Ot(ve[0]);e.texStorage2D(n.TEXTURE_2D,Dt,oe,st.width,st.height)}for(let st=0,pt=ve.length;st<pt;st++)Wt=ve[st],pe?X&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Xt,te,Wt):e.texImage2D(n.TEXTURE_2D,st,oe,Xt,te,Wt);R.generateMipmaps=!1}else if(pe){if(be){const st=Ot(St);e.texStorage2D(n.TEXTURE_2D,Dt,oe,st.width,st.height)}X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Xt,te,St)}else e.texImage2D(n.TEXTURE_2D,0,oe,Xt,te,St);m(R)&&d(Q),kt.__version=nt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function vt(D,R,q){if(R.image.length!==6)return;const Q=$t(D,R),k=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);const nt=i.get(k);if(k.version!==nt.__version||Q===!0){e.activeTexture(n.TEXTURE0+q);const kt=Ne.getPrimaries(Ne.workingColorSpace),Pt=R.colorSpace===Ms?null:Ne.getPrimaries(R.colorSpace),It=R.colorSpace===Ms||kt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const se=R.isCompressedTexture||R.image[0].isCompressedTexture,St=R.image[0]&&R.image[0].isDataTexture,Xt=[];for(let pt=0;pt<6;pt++)!se&&!St?Xt[pt]=v(R.image[pt],!0,s.maxCubemapSize):Xt[pt]=St?R.image[pt].image:R.image[pt],Xt[pt]=ie(R,Xt[pt]);const te=Xt[0],oe=o.convert(R.format,R.colorSpace),Wt=o.convert(R.type),ve=M(R.internalFormat,oe,Wt,R.colorSpace),pe=R.isVideoTexture!==!0,be=nt.__version===void 0||Q===!0,X=k.dataReady;let Dt=E(R,te);dt(n.TEXTURE_CUBE_MAP,R);let st;if(se){pe&&be&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,ve,te.width,te.height);for(let pt=0;pt<6;pt++){st=Xt[pt].mipmaps;for(let Lt=0;Lt<st.length;Lt++){const Ut=st[Lt];R.format!==Ai?oe!==null?pe?X&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Lt,0,0,Ut.width,Ut.height,oe,Ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Lt,ve,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Lt,0,0,Ut.width,Ut.height,oe,Wt,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Lt,ve,Ut.width,Ut.height,0,oe,Wt,Ut.data)}}}else{if(st=R.mipmaps,pe&&be){st.length>0&&Dt++;const pt=Ot(Xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,ve,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(St){pe?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Xt[pt].width,Xt[pt].height,oe,Wt,Xt[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ve,Xt[pt].width,Xt[pt].height,0,oe,Wt,Xt[pt].data);for(let Lt=0;Lt<st.length;Lt++){const ee=st[Lt].image[pt].image;pe?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Lt+1,0,0,ee.width,ee.height,oe,Wt,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Lt+1,ve,ee.width,ee.height,0,oe,Wt,ee.data)}}else{pe?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,oe,Wt,Xt[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ve,oe,Wt,Xt[pt]);for(let Lt=0;Lt<st.length;Lt++){const Ut=st[Lt];pe?X&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Lt+1,0,0,oe,Wt,Ut.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Lt+1,ve,oe,Wt,Ut.image[pt])}}}m(R)&&d(n.TEXTURE_CUBE_MAP),nt.__version=k.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Tt(D,R,q,Q,k,nt){const kt=o.convert(q.format,q.colorSpace),Pt=o.convert(q.type),It=M(q.internalFormat,kt,Pt,q.colorSpace),se=i.get(R),St=i.get(q);if(St.__renderTarget=R,!se.__hasExternalTextures){const Xt=Math.max(1,R.width>>nt),te=Math.max(1,R.height>>nt);k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?e.texImage3D(k,nt,It,Xt,te,R.depth,0,kt,Pt,null):e.texImage2D(k,nt,It,Xt,te,0,kt,Pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Ct(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,k,St.__webglTexture,0,gt(R)):(k===n.TEXTURE_2D||k>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,k,St.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(D,R,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),R.depthBuffer){const Q=R.depthTexture,k=Q&&Q.isDepthTexture?Q.type:null,nt=x(R.stencilBuffer,k),kt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=gt(R);Ct(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,nt,R.width,R.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,nt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,nt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,D)}else{const Q=R.textures;for(let k=0;k<Q.length;k++){const nt=Q[k],kt=o.convert(nt.format,nt.colorSpace),Pt=o.convert(nt.type),It=M(nt.internalFormat,kt,Pt,nt.colorSpace),se=gt(R);q&&Ct(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,It,R.width,R.height):Ct(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,It,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,It,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function lt(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(R.depthTexture);Q.__renderTarget=R,(!Q.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);const k=Q.__webglTexture,nt=gt(R);if(R.depthTexture.format===Ko)Ct(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,k,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,k,0);else if(R.depthTexture.format===ar)Ct(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,k,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function bt(D){const R=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const Q=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Q){const k=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Q.removeEventListener("dispose",k)};Q.addEventListener("dispose",k),R.__depthDisposeCallback=k}R.__boundDepthTexture=Q}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");lt(R.__webglFramebuffer,D)}else if(q){R.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Q]),R.__webglDepthbuffer[Q]===void 0)R.__webglDepthbuffer[Q]=n.createRenderbuffer(),tt(R.__webglDepthbuffer[Q],D,!1);else{const k=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=R.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),tt(R.__webglDepthbuffer,D,!1);else{const Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,k)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(D,R,q){const Q=i.get(D);R!==void 0&&Tt(Q.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&bt(D)}function fe(D){const R=D.texture,q=i.get(D),Q=i.get(R);D.addEventListener("dispose",T);const k=D.textures,nt=D.isWebGLCubeRenderTarget===!0,kt=k.length>1;if(kt||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=R.version,r.memory.textures++),nt){q.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer[Pt]=[];for(let It=0;It<R.mipmaps.length;It++)q.__webglFramebuffer[Pt][It]=n.createFramebuffer()}else q.__webglFramebuffer[Pt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer=[];for(let Pt=0;Pt<R.mipmaps.length;Pt++)q.__webglFramebuffer[Pt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(kt)for(let Pt=0,It=k.length;Pt<It;Pt++){const se=i.get(k[Pt]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&Ct(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Pt=0;Pt<k.length;Pt++){const It=k[Pt];q.__webglColorRenderbuffer[Pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Pt]);const se=o.convert(It.format,It.colorSpace),St=o.convert(It.type),Xt=M(It.internalFormat,se,St,It.colorSpace,D.isXRRenderTarget===!0),te=gt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Xt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,q.__webglColorRenderbuffer[Pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),dt(n.TEXTURE_CUBE_MAP,R);for(let Pt=0;Pt<6;Pt++)if(R.mipmaps&&R.mipmaps.length>0)for(let It=0;It<R.mipmaps.length;It++)Tt(q.__webglFramebuffer[Pt][It],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,It);else Tt(q.__webglFramebuffer[Pt],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);m(R)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Pt=0,It=k.length;Pt<It;Pt++){const se=k[Pt],St=i.get(se);e.bindTexture(n.TEXTURE_2D,St.__webglTexture),dt(n.TEXTURE_2D,se),Tt(q.__webglFramebuffer,D,se,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,0),m(se)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let Pt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Pt,Q.__webglTexture),dt(Pt,R),R.mipmaps&&R.mipmaps.length>0)for(let It=0;It<R.mipmaps.length;It++)Tt(q.__webglFramebuffer[It],D,R,n.COLOR_ATTACHMENT0,Pt,It);else Tt(q.__webglFramebuffer,D,R,n.COLOR_ATTACHMENT0,Pt,0);m(R)&&d(Pt),e.unbindTexture()}D.depthBuffer&&bt(D)}function ht(D){const R=D.textures;for(let q=0,Q=R.length;q<Q;q++){const k=R[q];if(m(k)){const nt=y(D),kt=i.get(k).__webglTexture;e.bindTexture(nt,kt),d(nt),e.unbindTexture()}}}const ct=[],P=[];function At(D){if(D.samples>0){if(Ct(D)===!1){const R=D.textures,q=D.width,Q=D.height;let k=n.COLOR_BUFFER_BIT;const nt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(D),Pt=R.length>1;if(Pt)for(let It=0;It<R.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let It=0;It<R.length;It++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(k|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(k|=n.STENCIL_BUFFER_BIT)),Pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[It]);const se=i.get(R[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,q,Q,0,0,q,Q,k,n.NEAREST),c===!0&&(ct.length=0,P.length=0,ct.push(n.COLOR_ATTACHMENT0+It),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ct.push(nt),P.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pt)for(let It=0;It<R.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,kt.__webglColorRenderbuffer[It]);const se=i.get(R[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,se,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const R=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function gt(D){return Math.min(s.maxSamples,D.samples)}function Ct(D){const R=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Mt(D){const R=r.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function ie(D,R){const q=D.colorSpace,Q=D.format,k=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==cr&&q!==Ms&&(Ne.getTransfer(q)===Ge?(Q!==Ai||k!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),R}function Ot(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=z,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=yt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Ct}function Ay(n,t){function e(i,s=Ms){let o;const r=Ne.getTransfer(s);if(i===rs)return n.UNSIGNED_BYTE;if(i===Qh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jd)return n.BYTE;if(i===Qd)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===Jh)return n.INT;if(i===ao)return n.UNSIGNED_INT;if(i===Oi)return n.FLOAT;if(i===na)return n.HALF_FLOAT;if(i===ep)return n.ALPHA;if(i===np)return n.RGB;if(i===Ai)return n.RGBA;if(i===ip)return n.LUMINANCE;if(i===sp)return n.LUMINANCE_ALPHA;if(i===Ko)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===ef)return n.RED;if(i===nf)return n.RED_INTEGER;if(i===op)return n.RG;if(i===sf)return n.RG_INTEGER;if(i===of)return n.RGBA_INTEGER;if(i===Ka||i===Ja||i===Qa||i===tc)if(r===Ge)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ka)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ka)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===Ql||i===th||i===eh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Jl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===th)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nh||i===ih||i===sh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===nh||i===ih)return r===Ge?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===sh)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oh||i===rh||i===ah||i===ch||i===lh||i===hh||i===fh||i===uh||i===dh||i===ph||i===mh||i===gh||i===xh||i===_h)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===oh)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rh)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ah)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ch)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lh)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hh)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fh)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uh)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dh)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ph)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mh)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gh)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xh)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_h)return r===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ec||i===vh||i===yh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===ec)return r===Ge?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rp||i===Mh||i===Sh||i===bh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===ec)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Mh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`;class Py{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new kn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Cs({vertexShader:Ry,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iy extends dr{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,f=null,g=null;const v=new Py,m=e.getContextAttributes();let d=null,y=null;const M=[],x=[],E=new _t;let w=null;const T=new di;T.viewport=new cn;const I=new di;I.viewport=new cn;const _=[T,I],b=new Kg;let U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let vt=M[J];return vt===void 0&&(vt=new ml,M[J]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(J){let vt=M[J];return vt===void 0&&(vt=new ml,M[J]=vt),vt.getGripSpace()},this.getHand=function(J){let vt=M[J];return vt===void 0&&(vt=new ml,M[J]=vt),vt.getHandSpace()};function L(J){const vt=x.indexOf(J.inputSource);if(vt===-1)return;const Tt=M[vt];Tt!==void 0&&(Tt.update(J.inputSource,J.frame,l||r),Tt.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",H);for(let J=0;J<M.length;J++){const vt=x[J];vt!==null&&(x[J]=null,M[J].disconnect(vt))}U=null,N=null,v.reset(),t.setRenderTarget(d),f=null,p=null,u=null,s=null,y=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",O),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,tt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=m.stencil?ar:Ko,tt=m.stencil?rr:ao);const bt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:o};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(bt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new co(p.textureWidth,p.textureHeight,{format:Ai,type:rs,depthTexture:new _p(p.textureWidth,p.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const Tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new co(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:rs,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(J){for(let vt=0;vt<J.removed.length;vt++){const Tt=J.removed[vt],tt=x.indexOf(Tt);tt>=0&&(x[tt]=null,M[tt].disconnect(Tt))}for(let vt=0;vt<J.added.length;vt++){const Tt=J.added[vt];let tt=x.indexOf(Tt);if(tt===-1){for(let bt=0;bt<M.length;bt++)if(bt>=x.length){x.push(Tt),tt=bt;break}else if(x[bt]===null){x[bt]=Tt,tt=bt;break}if(tt===-1)break}const lt=M[tt];lt&&lt.connect(Tt)}}const z=new F,G=new F;function V(J,vt,Tt){z.setFromMatrixPosition(vt.matrixWorld),G.setFromMatrixPosition(Tt.matrixWorld);const tt=z.distanceTo(G),lt=vt.projectionMatrix.elements,bt=Tt.projectionMatrix.elements,yt=lt[14]/(lt[10]-1),fe=lt[14]/(lt[10]+1),ht=(lt[9]+1)/lt[5],ct=(lt[9]-1)/lt[5],P=(lt[8]-1)/lt[0],At=(bt[8]+1)/bt[0],gt=yt*P,Ct=yt*At,Mt=tt/(-P+At),ie=Mt*-P;if(vt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ie),J.translateZ(Mt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),lt[10]===-1)J.projectionMatrix.copy(vt.projectionMatrix),J.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{const Ot=yt+Mt,D=fe+Mt,R=gt-ie,q=Ct+(tt-ie),Q=ht*fe/D*Ot,k=ct*fe/D*Ot;J.projectionMatrix.makePerspective(R,q,Q,k,Ot,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function et(J,vt){vt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(vt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let vt=J.near,Tt=J.far;v.texture!==null&&(v.depthNear>0&&(vt=v.depthNear),v.depthFar>0&&(Tt=v.depthFar)),b.near=I.near=T.near=vt,b.far=I.far=T.far=Tt,(U!==b.near||N!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,N=b.far),T.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,b.layers.mask=T.layers.mask|I.layers.mask;const tt=J.parent,lt=b.cameras;et(b,tt);for(let bt=0;bt<lt.length;bt++)et(lt[bt],tt);lt.length===2?V(b,T,I):b.projectionMatrix.copy(T.projectionMatrix),Y(J,b,tt)};function Y(J,vt,Tt){Tt===null?J.matrix.copy(vt.matrixWorld):(J.matrix.copy(Tt.matrixWorld),J.matrix.invert(),J.matrix.multiply(vt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(vt.projectionMatrix),J.projectionMatrixInverse.copy(vt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Eh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ot=null;function dt(J,vt){if(h=vt.getViewerPose(l||r),g=vt,h!==null){const Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let tt=!1;Tt.length!==b.cameras.length&&(b.cameras.length=0,tt=!0);for(let yt=0;yt<Tt.length;yt++){const fe=Tt[yt];let ht=null;if(f!==null)ht=f.getViewport(fe);else{const P=u.getViewSubImage(p,fe);ht=P.viewport,yt===0&&(t.setRenderTargetTextures(y,P.colorTexture,p.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(y))}let ct=_[yt];ct===void 0&&(ct=new di,ct.layers.enable(yt),ct.viewport=new cn,_[yt]=ct),ct.matrix.fromArray(fe.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(fe.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ht.x,ht.y,ht.width,ht.height),yt===0&&(b.matrix.copy(ct.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),tt===!0&&b.cameras.push(ct)}const lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const yt=u.getDepthInformation(Tt[0]);yt&&yt.isValid&&yt.texture&&v.init(t,yt,s.renderState)}}for(let Tt=0;Tt<M.length;Tt++){const tt=x[Tt],lt=M[Tt];tt!==null&&lt!==void 0&&lt.update(tt,vt,l||r)}ot&&ot(J,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),g=null}const $t=new Rp;$t.setAnimationLoop(dt),this.setAnimationLoop=function(J){ot=J},this.dispose=function(){}}}const Ws=new vi,Ly=new Me;function Dy(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,dp(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,M,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(m,d):d.isMeshToonMaterial?(o(m,d),u(m,d)):d.isMeshPhongMaterial?(o(m,d),h(m,d)):d.isMeshStandardMaterial?(o(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,x)):d.isMeshMatcapMaterial?(o(m,d),g(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),v(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Gn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Gn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const y=t.get(d),M=y.envMap,x=y.envMapRotation;M&&(m.envMap.value=M,Ws.copy(x),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),m.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(Ws)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Gn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uy(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const x=M.program;i.uniformBlockBinding(y,x)}function l(y,M){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));const E=M.program;i.updateUBOMapping(y,E);const w=t.render.frame;o[y.id]!==w&&(p(y),o[y.id]=w)}function h(y){const M=u();y.__bindingPointIndex=M;const x=n.createBuffer(),E=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,E,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const M=s[y.id],x=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,T=x.length;w<T;w++){const I=Array.isArray(x[w])?x[w]:[x[w]];for(let _=0,b=I.length;_<b;_++){const U=I[_];if(f(U,w,_,E)===!0){const N=U.__offset,L=Array.isArray(U.value)?U.value:[U.value];let O=0;for(let H=0;H<L.length;H++){const z=L[H],G=v(z);typeof z=="number"||typeof z=="boolean"?(U.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,N+O,U.__data)):z.isMatrix3?(U.__data[0]=z.elements[0],U.__data[1]=z.elements[1],U.__data[2]=z.elements[2],U.__data[3]=0,U.__data[4]=z.elements[3],U.__data[5]=z.elements[4],U.__data[6]=z.elements[5],U.__data[7]=0,U.__data[8]=z.elements[6],U.__data[9]=z.elements[7],U.__data[10]=z.elements[8],U.__data[11]=0):(z.toArray(U.__data,O),O+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,M,x,E){const w=y.value,T=M+"_"+x;if(E[T]===void 0)return typeof w=="number"||typeof w=="boolean"?E[T]=w:E[T]=w.clone(),!0;{const I=E[T];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return E[T]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(y){const M=y.uniforms;let x=0;const E=16;for(let T=0,I=M.length;T<I;T++){const _=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,U=_.length;b<U;b++){const N=_[b],L=Array.isArray(N.value)?N.value:[N.value];for(let O=0,H=L.length;O<H;O++){const z=L[O],G=v(z),V=x%E,et=V%G.boundary,Y=V+et;x+=et,Y!==0&&E-Y<G.storage&&(x+=E-Y),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=G.storage}}}const w=x%E;return w>0&&(x+=E-w),y.__size=x,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function d(){for(const y in s)n.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:d}}class Ny{constructor(t={}){const{canvas:e=Pm(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=Es,this.toneMappingExposure=1;const x=this;let E=!1,w=0,T=0,I=null,_=-1,b=null;const U=new cn,N=new cn;let L=null;const O=new Kt(0);let H=0,z=e.width,G=e.height,V=1,et=null,Y=null;const ot=new cn(0,0,z,G),dt=new cn(0,0,z,G);let $t=!1;const J=new ff;let vt=!1,Tt=!1;this.transmissionResolutionScale=1;const tt=new Me,lt=new Me,bt=new F,yt=new cn,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function ct(){return I===null?V:1}let P=i;function At(C,W){return e.getContext(C,W)}try{const C={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kh}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),P===null){const W="webgl2";if(P=At(W,C),P===null)throw At(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let gt,Ct,Mt,ie,Ot,D,R,q,Q,k,nt,kt,Pt,It,se,St,Xt,te,oe,Wt,ve,pe,be,X;function Dt(){gt=new Xv(P),gt.init(),pe=new Ay(P,gt),Ct=new Ov(P,gt,t,pe),Mt=new Ey(P,gt),Ct.reverseDepthBuffer&&p&&Mt.buffers.depth.setReversed(!0),ie=new Yv(P),Ot=new uy,D=new Ty(P,gt,Mt,Ot,Ct,pe,ie),R=new Bv(x),q=new Wv(x),Q=new tx(P),be=new zv(P,Q),k=new $v(P,Q,ie,be),nt=new Zv(P,k,Q,ie),oe=new jv(P,Ct,D),St=new kv(Ot),kt=new fy(x,R,q,gt,Ct,be,St),Pt=new Dy(x,Ot),It=new py,se=new yy(gt),te=new Nv(x,R,q,Mt,nt,f,c),Xt=new by(x,nt,Ct),X=new Uy(P,ie,Ct,Mt),Wt=new Fv(P,gt,ie),ve=new qv(P,gt,ie),ie.programs=kt.programs,x.capabilities=Ct,x.extensions=gt,x.properties=Ot,x.renderLists=It,x.shadowMap=Xt,x.state=Mt,x.info=ie}Dt();const st=new Iy(x,P);this.xr=st,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const C=gt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=gt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(z,G,!1))},this.getSize=function(C){return C.set(z,G)},this.setSize=function(C,W,Z=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,G=W,e.width=Math.floor(C*V),e.height=Math.floor(W*V),Z===!0&&(e.style.width=C+"px",e.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(z*V,G*V).floor()},this.setDrawingBufferSize=function(C,W,Z){z=C,G=W,V=Z,e.width=Math.floor(C*Z),e.height=Math.floor(W*Z),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(ot)},this.setViewport=function(C,W,Z,j){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,W,Z,j),Mt.viewport(U.copy(ot).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(dt)},this.setScissor=function(C,W,Z,j){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,W,Z,j),Mt.scissor(N.copy(dt).multiplyScalar(V).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(C){Mt.setScissorTest($t=C)},this.setOpaqueSort=function(C){et=C},this.setTransparentSort=function(C){Y=C},this.getClearColor=function(C){return C.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,Z=!0){let j=0;if(C){let $=!1;if(I!==null){const mt=I.texture.format;$=mt===of||mt===sf||mt===nf}if($){const mt=I.texture.type,Nt=mt===rs||mt===ao||mt===$r||mt===rr||mt===Qh||mt===tf,Ft=te.getClearColor(),qt=te.getClearAlpha(),le=Ft.r,ue=Ft.g,Bt=Ft.b;Nt?(g[0]=le,g[1]=ue,g[2]=Bt,g[3]=qt,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=le,v[1]=ue,v[2]=Bt,v[3]=qt,P.clearBufferiv(P.COLOR,0,v))}else j|=P.COLOR_BUFFER_BIT}W&&(j|=P.DEPTH_BUFFER_BIT),Z&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),te.dispose(),It.dispose(),se.dispose(),Ot.dispose(),R.dispose(),q.dispose(),nt.dispose(),be.dispose(),X.dispose(),kt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ds),st.removeEventListener("sessionend",Us),ci.stop()};function pt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=ie.autoReset,W=Xt.enabled,Z=Xt.autoUpdate,j=Xt.needsUpdate,$=Xt.type;Dt(),ie.autoReset=C,Xt.enabled=W,Xt.autoUpdate=Z,Xt.needsUpdate=j,Xt.type=$}function Ut(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ee(C){const W=C.target;W.removeEventListener("dispose",ee),Ee(W)}function Ee(C){Qe(C),Ot.remove(C)}function Qe(C){const W=Ot.get(C).programs;W!==void 0&&(W.forEach(function(Z){kt.releaseProgram(Z)}),C.isShaderMaterial&&kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,Z,j,$,mt){W===null&&(W=fe);const Nt=$.isMesh&&$.matrixWorld.determinant()<0,Ft=yi(C,W,Z,j,$);Mt.setMaterial(j,Nt);let qt=Z.index,le=1;if(j.wireframe===!0){if(qt=k.getWireframeAttribute(Z),qt===void 0)return;le=2}const ue=Z.drawRange,Bt=Z.attributes.position;let me=ue.start*le,Le=(ue.start+ue.count)*le;mt!==null&&(me=Math.max(me,mt.start*le),Le=Math.min(Le,(mt.start+mt.count)*le)),qt!==null?(me=Math.max(me,0),Le=Math.min(Le,qt.count)):Bt!=null&&(me=Math.max(me,0),Le=Math.min(Le,Bt.count));const ae=Le-me;if(ae<0||ae===1/0)return;be.setup($,j,Ft,Z,qt);let Xe,ye=Wt;if(qt!==null&&(Xe=Q.get(qt),ye=ve,ye.setIndex(Xe)),$.isMesh)j.wireframe===!0?(Mt.setLineWidth(j.wireframeLinewidth*ct()),ye.setMode(P.LINES)):ye.setMode(P.TRIANGLES);else if($.isLine){let Jt=j.linewidth;Jt===void 0&&(Jt=1),Mt.setLineWidth(Jt*ct()),$.isLineSegments?ye.setMode(P.LINES):$.isLineLoop?ye.setMode(P.LINE_LOOP):ye.setMode(P.LINE_STRIP)}else $.isPoints?ye.setMode(P.POINTS):$.isSprite&&ye.setMode(P.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)$s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))ye.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Jt=$._multiDrawStarts,fn=$._multiDrawCounts,De=$._multiDrawCount,qn=qt?Q.get(qt).bytesPerElement:1,Wi=Ot.get(j).currentProgram.getUniforms();for(let tn=0;tn<De;tn++)Wi.setValue(P,"_gl_DrawID",tn),ye.render(Jt[tn]/qn,fn[tn])}else if($.isInstancedMesh)ye.renderInstances(me,ae,$.count);else if(Z.isInstancedBufferGeometry){const Jt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,fn=Math.min(Z.instanceCount,Jt);ye.renderInstances(me,ae,fn)}else ye.render(me,ae)};function Ue(C,W,Z){C.transparent===!0&&C.side===qe&&C.forceSinglePass===!1?(C.side=Gn,C.needsUpdate=!0,Ns(C,W,Z),C.side=Rs,C.needsUpdate=!0,Ns(C,W,Z),C.side=qe):Ns(C,W,Z)}this.compile=function(C,W,Z=null){Z===null&&(Z=C),d=se.get(Z),d.init(W),M.push(d),Z.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),C!==Z&&C.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),d.setupLights();const j=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const mt=$.material;if(mt)if(Array.isArray(mt))for(let Nt=0;Nt<mt.length;Nt++){const Ft=mt[Nt];Ue(Ft,Z,$),j.add(Ft)}else Ue(mt,Z,$),j.add(mt)}),d=M.pop(),j},this.compileAsync=function(C,W,Z=null){const j=this.compile(C,W,Z);return new Promise($=>{function mt(){if(j.forEach(function(Nt){Ot.get(Nt).currentProgram.isReady()&&j.delete(Nt)}),j.size===0){$(C);return}setTimeout(mt,10)}gt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ye=null;function Xn(C){Ye&&Ye(C)}function Ds(){ci.stop()}function Us(){ci.start()}const ci=new Rp;ci.setAnimationLoop(Xn),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(C){Ye=C,st.setAnimationLoop(C),C===null?ci.stop():ci.start()},st.addEventListener("sessionstart",Ds),st.addEventListener("sessionend",Us),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(W),W=st.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,W,I),d=se.get(C,M.length),d.init(W),M.push(d),lt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),J.setFromProjectionMatrix(lt),Tt=this.localClippingEnabled,vt=St.init(this.clippingPlanes,Tt),m=It.get(C,y.length),m.init(),y.push(m),st.enabled===!0&&st.isPresenting===!0){const mt=x.xr.getDepthSensingMesh();mt!==null&&Hi(mt,W,-1/0,x.sortObjects)}Hi(C,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(et,Y),ht=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ht&&te.addToRenderList(m,C),this.info.render.frame++,vt===!0&&St.beginShadows();const Z=d.state.shadowsArray;Xt.render(Z,C,W),vt===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,$=m.transmissive;if(d.setupLights(),W.isArrayCamera){const mt=W.cameras;if($.length>0)for(let Nt=0,Ft=mt.length;Nt<Ft;Nt++){const qt=mt[Nt];Ln(j,$,C,qt)}ht&&te.render(C);for(let Nt=0,Ft=mt.length;Nt<Ft;Nt++){const qt=mt[Nt];$n(m,C,qt,qt.viewport)}}else $.length>0&&Ln(j,$,C,W),ht&&te.render(C),$n(m,C,W);I!==null&&T===0&&(D.updateMultisampleRenderTarget(I),D.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(x,C,W),be.resetDefaultState(),_=-1,b=null,M.pop(),M.length>0?(d=M[M.length-1],vt===!0&&St.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Hi(C,W,Z,j){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){j&&yt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(lt);const Nt=nt.update(C),Ft=C.material;Ft.visible&&m.push(C,Nt,Ft,Z,yt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){const Nt=nt.update(C),Ft=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),yt.copy(C.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),yt.copy(Nt.boundingSphere.center)),yt.applyMatrix4(C.matrixWorld).applyMatrix4(lt)),Array.isArray(Ft)){const qt=Nt.groups;for(let le=0,ue=qt.length;le<ue;le++){const Bt=qt[le],me=Ft[Bt.materialIndex];me&&me.visible&&m.push(C,Nt,me,Z,yt.z,Bt)}}else Ft.visible&&m.push(C,Nt,Ft,Z,yt.z,null)}}const mt=C.children;for(let Nt=0,Ft=mt.length;Nt<Ft;Nt++)Hi(mt[Nt],W,Z,j)}function $n(C,W,Z,j){const $=C.opaque,mt=C.transmissive,Nt=C.transparent;d.setupLightsView(Z),vt===!0&&St.setGlobalState(x.clippingPlanes,Z),j&&Mt.viewport(U.copy(j)),$.length>0&&li($,W,Z),mt.length>0&&li(mt,W,Z),Nt.length>0&&li(Nt,W,Z),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Ln(C,W,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new co(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?na:rs,minFilter:to,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const mt=d.state.transmissionRenderTarget[j.id],Nt=j.viewport||U;mt.setSize(Nt.z*x.transmissionResolutionScale,Nt.w*x.transmissionResolutionScale);const Ft=x.getRenderTarget();x.setRenderTarget(mt),x.getClearColor(O),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),ht&&te.render(Z);const qt=x.toneMapping;x.toneMapping=Es;const le=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),vt===!0&&St.setGlobalState(x.clippingPlanes,j),li(C,Z,j),D.updateMultisampleRenderTarget(mt),D.updateRenderTargetMipmap(mt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Bt=0,me=W.length;Bt<me;Bt++){const Le=W[Bt],ae=Le.object,Xe=Le.geometry,ye=Le.material,Jt=Le.group;if(ye.side===qe&&ae.layers.test(j.layers)){const fn=ye.side;ye.side=Gn,ye.needsUpdate=!0,Vi(ae,Z,j,Xe,ye,Jt),ye.side=fn,ye.needsUpdate=!0,ue=!0}}ue===!0&&(D.updateMultisampleRenderTarget(mt),D.updateRenderTargetMipmap(mt))}x.setRenderTarget(Ft),x.setClearColor(O,H),le!==void 0&&(j.viewport=le),x.toneMapping=qt}function li(C,W,Z){const j=W.isScene===!0?W.overrideMaterial:null;for(let $=0,mt=C.length;$<mt;$++){const Nt=C[$],Ft=Nt.object,qt=Nt.geometry,le=j===null?Nt.material:j,ue=Nt.group;Ft.layers.test(Z.layers)&&Vi(Ft,W,Z,qt,le,ue)}}function Vi(C,W,Z,j,$,mt){C.onBeforeRender(x,W,Z,j,$,mt),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(x,W,Z,j,C,mt),$.transparent===!0&&$.side===qe&&$.forceSinglePass===!1?($.side=Gn,$.needsUpdate=!0,x.renderBufferDirect(Z,W,j,$,C,mt),$.side=Rs,$.needsUpdate=!0,x.renderBufferDirect(Z,W,j,$,C,mt),$.side=qe):x.renderBufferDirect(Z,W,j,$,C,mt),C.onAfterRender(x,W,Z,j,$,mt)}function Ns(C,W,Z){W.isScene!==!0&&(W=fe);const j=Ot.get(C),$=d.state.lights,mt=d.state.shadowsArray,Nt=$.state.version,Ft=kt.getParameters(C,$.state,mt,W,Z),qt=kt.getProgramCacheKey(Ft);let le=j.programs;j.environment=C.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(C.isMeshStandardMaterial?q:R).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,le===void 0&&(C.addEventListener("dispose",ee),le=new Map,j.programs=le);let ue=le.get(qt);if(ue!==void 0){if(j.currentProgram===ue&&j.lightsStateVersion===Nt)return mn(C,Ft),ue}else Ft.uniforms=kt.getUniforms(C),C.onBeforeCompile(Ft,x),ue=kt.acquireProgram(Ft,qt),le.set(qt,ue),j.uniforms=Ft.uniforms;const Bt=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=St.uniform),mn(C,Ft),j.needsLights=Qn(C),j.lightsStateVersion=Nt,j.needsLights&&(Bt.ambientLightColor.value=$.state.ambient,Bt.lightProbe.value=$.state.probe,Bt.directionalLights.value=$.state.directional,Bt.directionalLightShadows.value=$.state.directionalShadow,Bt.spotLights.value=$.state.spot,Bt.spotLightShadows.value=$.state.spotShadow,Bt.rectAreaLights.value=$.state.rectArea,Bt.ltc_1.value=$.state.rectAreaLTC1,Bt.ltc_2.value=$.state.rectAreaLTC2,Bt.pointLights.value=$.state.point,Bt.pointLightShadows.value=$.state.pointShadow,Bt.hemisphereLights.value=$.state.hemi,Bt.directionalShadowMap.value=$.state.directionalShadowMap,Bt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Bt.spotShadowMap.value=$.state.spotShadowMap,Bt.spotLightMatrix.value=$.state.spotLightMatrix,Bt.spotLightMap.value=$.state.spotLightMap,Bt.pointShadowMap.value=$.state.pointShadowMap,Bt.pointShadowMatrix.value=$.state.pointShadowMatrix),j.currentProgram=ue,j.uniformsList=null,ue}function ls(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=nc.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function mn(C,W){const Z=Ot.get(C);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function yi(C,W,Z,j,$){W.isScene!==!0&&(W=fe),D.resetTextureUnits();const mt=W.fog,Nt=j.isMeshStandardMaterial?W.environment:null,Ft=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:cr,qt=(j.isMeshStandardMaterial?q:R).get(j.envMap||Nt),le=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ue=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Bt=!!Z.morphAttributes.position,me=!!Z.morphAttributes.normal,Le=!!Z.morphAttributes.color;let ae=Es;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ae=x.toneMapping);const Xe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ye=Xe!==void 0?Xe.length:0,Jt=Ot.get(j),fn=d.state.lights;if(vt===!0&&(Tt===!0||C!==b)){const yn=C===b&&j.id===_;St.setState(j,C,yn)}let De=!1;j.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==fn.state.version||Jt.outputColorSpace!==Ft||$.isBatchedMesh&&Jt.batching===!1||!$.isBatchedMesh&&Jt.batching===!0||$.isBatchedMesh&&Jt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Jt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Jt.instancing===!1||!$.isInstancedMesh&&Jt.instancing===!0||$.isSkinnedMesh&&Jt.skinning===!1||!$.isSkinnedMesh&&Jt.skinning===!0||$.isInstancedMesh&&Jt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Jt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Jt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Jt.instancingMorph===!1&&$.morphTexture!==null||Jt.envMap!==qt||j.fog===!0&&Jt.fog!==mt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==St.numPlanes||Jt.numIntersection!==St.numIntersection)||Jt.vertexAlphas!==le||Jt.vertexTangents!==ue||Jt.morphTargets!==Bt||Jt.morphNormals!==me||Jt.morphColors!==Le||Jt.toneMapping!==ae||Jt.morphTargetsCount!==ye)&&(De=!0):(De=!0,Jt.__version=j.version);let qn=Jt.currentProgram;De===!0&&(qn=Ns(j,W,$));let Wi=!1,tn=!1,Xi=!1;const He=qn.getUniforms(),wn=Jt.uniforms;if(Mt.useProgram(qn.program)&&(Wi=!0,tn=!0,Xi=!0),j.id!==_&&(_=j.id,tn=!0),Wi||b!==C){Mt.buffers.depth.getReversed()?(tt.copy(C.projectionMatrix),Lm(tt),Dm(tt),He.setValue(P,"projectionMatrix",tt)):He.setValue(P,"projectionMatrix",C.projectionMatrix),He.setValue(P,"viewMatrix",C.matrixWorldInverse);const gn=He.map.cameraPosition;gn!==void 0&&gn.setValue(P,bt.setFromMatrixPosition(C.matrixWorld)),Ct.logarithmicDepthBuffer&&He.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&He.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,tn=!0,Xi=!0)}if($.isSkinnedMesh){He.setOptional(P,$,"bindMatrix"),He.setOptional(P,$,"bindMatrixInverse");const yn=$.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),He.setValue(P,"boneTexture",yn.boneTexture,D))}$.isBatchedMesh&&(He.setOptional(P,$,"batchingTexture"),He.setValue(P,"batchingTexture",$._matricesTexture,D),He.setOptional(P,$,"batchingIdTexture"),He.setValue(P,"batchingIdTexture",$._indirectTexture,D),He.setOptional(P,$,"batchingColorTexture"),$._colorsTexture!==null&&He.setValue(P,"batchingColorTexture",$._colorsTexture,D));const Yn=Z.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&oe.update($,Z,qn),(tn||Jt.receiveShadow!==$.receiveShadow)&&(Jt.receiveShadow=$.receiveShadow,He.setValue(P,"receiveShadow",$.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(wn.envMap.value=qt,wn.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(wn.envMapIntensity.value=W.environmentIntensity),tn&&(He.setValue(P,"toneMappingExposure",x.toneMappingExposure),Jt.needsLights&&Mi(wn,Xi),mt&&j.fog===!0&&Pt.refreshFogUniforms(wn,mt),Pt.refreshMaterialUniforms(wn,j,V,G,d.state.transmissionRenderTarget[C.id]),nc.upload(P,ls(Jt),wn,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(nc.upload(P,ls(Jt),wn,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&He.setValue(P,"center",$.center),He.setValue(P,"modelViewMatrix",$.modelViewMatrix),He.setValue(P,"normalMatrix",$.normalMatrix),He.setValue(P,"modelMatrix",$.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const yn=j.uniformsGroups;for(let gn=0,gr=yn.length;gn<gr;gn++){const ce=yn[gn];X.update(ce,qn),X.bind(ce,qn)}}return qn}function Mi(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Qn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,W,Z){Ot.get(C.texture).__webglTexture=W,Ot.get(C.depthTexture).__webglTexture=Z;const j=Ot.get(C);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,W){const Z=Ot.get(C);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};const hs=P.createFramebuffer();this.setRenderTarget=function(C,W=0,Z=0){I=C,w=W,T=Z;let j=!0,$=null,mt=!1,Nt=!1;if(C){const qt=Ot.get(C);if(qt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(P.FRAMEBUFFER,null),j=!1;else if(qt.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(qt.__hasExternalTextures)D.rebindTextures(C,Ot.get(C.texture).__webglTexture,Ot.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Bt=C.depthTexture;if(qt.__boundDepthTexture!==Bt){if(Bt!==null&&Ot.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const le=C.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Nt=!0);const ue=Ot.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ue[W])?$=ue[W][Z]:$=ue[W],mt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?$=Ot.get(C).__webglMultisampledFramebuffer:Array.isArray(ue)?$=ue[Z]:$=ue,U.copy(C.viewport),N.copy(C.scissor),L=C.scissorTest}else U.copy(ot).multiplyScalar(V).floor(),N.copy(dt).multiplyScalar(V).floor(),L=$t;if(Z!==0&&($=hs),Mt.bindFramebuffer(P.FRAMEBUFFER,$)&&j&&Mt.drawBuffers(C,$),Mt.viewport(U),Mt.scissor(N),Mt.setScissorTest(L),mt){const qt=Ot.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+W,qt.__webglTexture,Z)}else if(Nt){const qt=Ot.get(C.texture),le=W;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,qt.__webglTexture,Z,le)}else if(C!==null&&Z!==0){const qt=Ot.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qt.__webglTexture,Z)}_=-1},this.readRenderTargetPixels=function(C,W,Z,j,$,mt,Nt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ft=Ft[Nt]),Ft){Mt.bindFramebuffer(P.FRAMEBUFFER,Ft);try{const qt=C.texture,le=qt.format,ue=qt.type;if(!Ct.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-j&&Z>=0&&Z<=C.height-$&&P.readPixels(W,Z,j,$,pe.convert(le),pe.convert(ue),mt)}finally{const qt=I!==null?Ot.get(I).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(C,W,Z,j,$,mt,Nt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ft=Ft[Nt]),Ft){const qt=C.texture,le=qt.format,ue=qt.type;if(!Ct.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=C.width-j&&Z>=0&&Z<=C.height-$){Mt.bindFramebuffer(P.FRAMEBUFFER,Ft);const Bt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Bt),P.bufferData(P.PIXEL_PACK_BUFFER,mt.byteLength,P.STREAM_READ),P.readPixels(W,Z,j,$,pe.convert(le),pe.convert(ue),0);const me=I!==null?Ot.get(I).__webglFramebuffer:null;Mt.bindFramebuffer(P.FRAMEBUFFER,me);const Le=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Im(P,Le,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Bt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,mt),P.deleteBuffer(Bt),P.deleteSync(Le),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,W=null,Z=0){C.isTexture!==!0&&($s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1]);const j=Math.pow(2,-Z),$=Math.floor(C.image.width*j),mt=Math.floor(C.image.height*j),Nt=W!==null?W.x:0,Ft=W!==null?W.y:0;D.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,Nt,Ft,$,mt),Mt.unbindTexture()};const ti=P.createFramebuffer(),Gi=P.createFramebuffer();this.copyTextureToTexture=function(C,W,Z=null,j=null,$=0,mt=null){C.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,C=arguments[1],W=arguments[2],mt=arguments[3]||0,Z=null),mt===null&&($!==0?($s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=$,$=0):mt=0);let Nt,Ft,qt,le,ue,Bt,me,Le,ae;const Xe=C.isCompressedTexture?C.mipmaps[mt]:C.image;if(Z!==null)Nt=Z.max.x-Z.min.x,Ft=Z.max.y-Z.min.y,qt=Z.isBox3?Z.max.z-Z.min.z:1,le=Z.min.x,ue=Z.min.y,Bt=Z.isBox3?Z.min.z:0;else{const Yn=Math.pow(2,-$);Nt=Math.floor(Xe.width*Yn),Ft=Math.floor(Xe.height*Yn),C.isDataArrayTexture?qt=Xe.depth:C.isData3DTexture?qt=Math.floor(Xe.depth*Yn):qt=1,le=0,ue=0,Bt=0}j!==null?(me=j.x,Le=j.y,ae=j.z):(me=0,Le=0,ae=0);const ye=pe.convert(W.format),Jt=pe.convert(W.type);let fn;W.isData3DTexture?(D.setTexture3D(W,0),fn=P.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(D.setTexture2DArray(W,0),fn=P.TEXTURE_2D_ARRAY):(D.setTexture2D(W,0),fn=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,W.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,W.unpackAlignment);const De=P.getParameter(P.UNPACK_ROW_LENGTH),qn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Wi=P.getParameter(P.UNPACK_SKIP_PIXELS),tn=P.getParameter(P.UNPACK_SKIP_ROWS),Xi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Xe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Xe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,le),P.pixelStorei(P.UNPACK_SKIP_ROWS,ue),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Bt);const He=C.isDataArrayTexture||C.isData3DTexture,wn=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const Yn=Ot.get(C),yn=Ot.get(W),gn=Ot.get(Yn.__renderTarget),gr=Ot.get(yn.__renderTarget);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,gn.__webglFramebuffer),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,gr.__webglFramebuffer);for(let ce=0;ce<qt;ce++)He&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.get(C).__webglTexture,$,Bt+ce),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.get(W).__webglTexture,mt,ae+ce)),P.blitFramebuffer(le,ue,Nt,Ft,me,Le,Nt,Ft,P.DEPTH_BUFFER_BIT,P.NEAREST);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||Ot.has(C)){const Yn=Ot.get(C),yn=Ot.get(W);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,ti),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Gi);for(let gn=0;gn<qt;gn++)He?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yn.__webglTexture,$,Bt+gn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yn.__webglTexture,$),wn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yn.__webglTexture,mt,ae+gn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yn.__webglTexture,mt),$!==0?P.blitFramebuffer(le,ue,Nt,Ft,me,Le,Nt,Ft,P.COLOR_BUFFER_BIT,P.NEAREST):wn?P.copyTexSubImage3D(fn,mt,me,Le,ae+gn,le,ue,Nt,Ft):P.copyTexSubImage2D(fn,mt,me,Le,le,ue,Nt,Ft);Mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else wn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(fn,mt,me,Le,ae,Nt,Ft,qt,ye,Jt,Xe.data):W.isCompressedArrayTexture?P.compressedTexSubImage3D(fn,mt,me,Le,ae,Nt,Ft,qt,ye,Xe.data):P.texSubImage3D(fn,mt,me,Le,ae,Nt,Ft,qt,ye,Jt,Xe):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,mt,me,Le,Nt,Ft,ye,Jt,Xe.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,mt,me,Le,Xe.width,Xe.height,ye,Xe.data):P.texSubImage2D(P.TEXTURE_2D,mt,me,Le,Nt,Ft,ye,Jt,Xe);P.pixelStorei(P.UNPACK_ROW_LENGTH,De),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Wi),P.pixelStorei(P.UNPACK_SKIP_ROWS,tn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xi),mt===0&&W.generateMipmaps&&P.generateMipmap(fn),Mt.unbindTexture()},this.copyTextureToTexture3D=function(C,W,Z=null,j=null,$=0){return C.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,C=arguments[2],W=arguments[3],$=arguments[4]||0),$s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,W,Z,j,$)},this.initRenderTarget=function(C){Ot.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),Mt.unbindTexture()},this.resetState=function(){w=0,T=0,I=null,Mt.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}}const Zr=[125.6,36.2],nn=1200,Ei=600,Nn=3,gi=nn*Nn,Lh="샘플시",Dp=["가람구","나래구","다온구","라온구","마루구","바름구","새솔구","아라구","자람구"],Or=8,_d=2019,zy=2025,Up=110574,Np=111320*Math.cos(Zr[1]*Math.PI/180);function dn(n,t){return[Number((Zr[0]+n/Np).toFixed(7)),Number((Zr[1]+t/Up).toFixed(7))]}function zp(n,t){return[(n-Zr[0])*Np,(t-Zr[1])*Up]}function Cc(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Rr(n,t,e,i){return[[dn(n,t),dn(e,t),dn(e,i),dn(n,i),dn(n,t)]]}function $a(n){return Dp[n]}function Fy(n,t){return`${Dp[n].slice(0,2)}${t+1}동`}const vd=400,Oy=760;function ky(n,t){const[e,i]=zp(n,t),s=[{e:3e3,n:3e3,h:140,r:380},{e:2650,n:2700,h:85,r:260}];let o=6+.0022*(e+i);for(const c of s){const l=(e-c.e)**2+(i-c.n)**2;o+=c.h*Math.exp(-l/(2*c.r*c.r))}const r=Math.max(0,-e,e-gi,-i,i-gi),a=r>=vd?0:.5+.5*Math.cos(Math.PI*r/vd);return Math.max(0,o*a)}const yd=["주거","주거","주거","상업","업무","공공"];function By(n=20261218){const t=Cc(n),e=[],i=[],s=[],o=[],r=[];for(let m=0;m<Nn;m++)for(let d=0;d<Nn;d++){const y=m*Nn+d,M=d*nn,x=m*nn;e.push({type:"Feature",id:`GU-${y+1}`,geometry:{type:"Polygon",coordinates:Rr(M,x,M+nn,x+nn)},properties:{kind:"gu",name:$a(y),city:Lh,areaKm2:(nn/1e3)**2}});const E=dn(M+nn/2,x+nn/2);r.push({name:`${$a(y)} 중심`,kind:"행정구역",lon:E[0],lat:E[1]});for(let w=0;w<2;w++)for(let T=0;T<2;T++){const I=w*2+T,_=M+T*Ei,b=x+w*Ei,U=Fy(y,I);i.push({type:"Feature",id:`DONG-${y+1}-${I+1}`,geometry:{type:"Polygon",coordinates:Rr(_,b,_+Ei,b+Ei)},properties:{kind:"dong",name:U,gu:$a(y),city:Lh}});const N=dn(_+Ei/2,b+Ei/2);if(r.push({name:U,kind:"행정구역",lon:N[0],lat:N[1]}),y!==Or)for(let L=0;L<5;L++)for(let O=0;O<5;O++){if(t()<.42)continue;const H=104,z=_+40+O*H,G=b+40+L*H,V=22+t()*52,et=18+t()*48,Y=yd[Math.floor(t()*yd.length)],ot=Y==="업무"?8+Math.floor(t()*22):Y==="상업"?3+Math.floor(t()*10):2+Math.floor(t()*18),dt=t()<.72?1985+Math.floor(t()*34):_d+Math.floor(t()*(zy-_d+1)),$t=String(o.length+1).padStart(4,"0");o.push({type:"Feature",id:`BLD-${$t}`,geometry:{type:"Polygon",coordinates:Rr(z,G,z+V,G+et)},properties:{kind:"building",name:`샘플 건물 ${$t}`,use:Y,floors:ot,heightM:Number((ot*3.3).toFixed(1)),builtYear:dt,gu:$a(y),dong:U}})}}}const a=Or%Nn*nn,c=Math.floor(Or/Nn)*nn;s.push({type:"Feature",id:"PARK-1",geometry:{type:"Polygon",coordinates:Rr(a+30,c+30,a+nn-30,c+nn-30)},properties:{kind:"park",name:"샘플산 근린공원",areaM2:(nn-60)**2}});for(const[m,d,y]of[[2,1500,300],[3,300,1500]])s.push({type:"Feature",id:`PARK-${m}`,geometry:{type:"Polygon",coordinates:Rr(d,y,d+160,y+120)},properties:{kind:"park",name:`샘플 소공원 ${m-1}`,areaM2:19200}});const l=dn(3e3,3e3);r.push({name:"샘플산 정상",kind:"지형",lon:l[0],lat:l[1]});const h=[],u=[];for(let m=0;m<=Nn*2;m++){const d=m*Ei,y=m%2===0,M=y?h:u,x=E=>({kind:"road",name:`${y?"샘플대로":"샘플로"} ${E}${m+1}`,roadClass:y?"대로":"중로",widthM:y?30:15});M.push({type:"Feature",id:`ROAD-EW-${m+1}`,geometry:{type:"LineString",coordinates:[dn(0,d),dn(gi,d)]},properties:x("동서")}),M.push({type:"Feature",id:`ROAD-NS-${m+1}`,geometry:{type:"LineString",coordinates:[dn(d,0),dn(d,gi)]},properties:x("남북")})}const p=[],f=[],g=[];for(let m=0;m<=Nn*2;m++)for(let d=0;d<=Nn*2;d++){if(t()<.45)continue;const y=String(p.length+1).padStart(3,"0");p.push({type:"Feature",id:`CCTV-${y}`,geometry:{type:"Point",coordinates:dn(m*Ei+8,d*Ei+8)},properties:{kind:"cctv",name:`샘플 CCTV ${y}`,purpose:t()<.5?"방범":"교통",installedYear:2012+Math.floor(t()*13)}})}for(let m=0;m<70;m++){const d=t()<.5,y=Math.floor(t()*(Nn*2+1))*Ei,M=30+t()*(gi-60),x=String(m+1).padStart(3,"0");f.push({type:"Feature",id:`HYD-${x}`,geometry:{type:"Point",coordinates:d?dn(y+12,M):dn(M,y+12)},properties:{kind:"hydrant",name:`샘플 소화전 ${x}`,type:t()<.7?"지상식":"지하식"}})}for(let m=0;m<=Nn;m++)for(let d=300;d<gi;d+=600){const y=m*nn;for(const[M,x,E]of[[y+18,d,"남북"],[d,y+18,"동서"]]){const w=String(g.length+1).padStart(3,"0");g.push({type:"Feature",id:`BUS-${w}`,geometry:{type:"Point",coordinates:dn(M,x)},properties:{kind:"busStop",name:`샘플 정류장 ${w}`,road:`샘플대로 ${E}${m*2+1}`}}),g.length%6===1&&r.push({name:`샘플 정류장 ${w}`,kind:"정류장",lon:dn(M,x)[0],lat:dn(M,x)[1]})}}const v=m=>({type:"FeatureCollection",features:m});return{gu:v(e),dong:v(i),roadMajor:v(h),roadMinor:v(u),building:v(o),cctv:v(p),hydrant:v(f),busStop:v(g),park:v(s),land:v([Hy()]),places:r}}function oa(n){return(gi/2+Oy)/(Math.abs(Math.cos(n))**6+Math.abs(Math.sin(n))**6)**.16666666666666666+90*Math.sin(3*n+1)+60*Math.sin(7*n+2)+30*Math.sin(13*n)}function Hy(){const n=gi/2,t=[],e=144;for(let i=0;i<e;i++){const s=i/e*Math.PI*2,o=oa(s);t.push(dn(n+o*Math.cos(s),n+o*Math.sin(s)))}return t.push(t[0]),{type:"Feature",id:"LAND-1",geometry:{type:"Polygon",coordinates:[t]},properties:{kind:"land",name:`${Lh} 본섬`}}}dn(gi/2,gi/2);const jn=6,Kr=gi/2,Md=4,ke=-.35;function Pc(n,t){return[(n-Kr)/jn,-(t-Kr)/jn]}function Fp(n,t){return[n*jn+Kr,-t*jn+Kr]}function Vy(n,t){const e=Math.atan2(-t,n);return oa(e)/jn}function fr(n,t){return Vy(n,t)-Math.hypot(n,t)}function Op(n,t){const e=Math.min(1,Math.max(0,t/14)),i=.25+e*.35,s=Math.max(n,i)*e+(1-e)*i;return t>=0?s:Math.max(-4,ke-.1+t*.35)}function _f(n,t){const[e,i]=Fp(n,t),[s,o]=dn(e,i);return Op(ky(s,o)/jn,fr(n,t))}const On={x:0,z:668};function vf(n){return 152+16*Math.sin(3*n+1.1)+9*Math.sin(5*n+.4)}function as(n,t){const e=n-On.x,i=t-On.z;return vf(Math.atan2(-i,e))-Math.hypot(e,i)}const pn={x:30,z:770,h:13,r:38},ze={x:-60,z:665,rx:17,rz:12};function Ic(n,t){return(1-Math.hypot((n-ze.x)/ze.rx,(t-ze.z)/ze.rz))*Math.min(ze.rx,ze.rz)}function Jr(n,t){const e=(n-pn.x)**2+(t-pn.z)**2,i=1+pn.h*Math.exp(-e/(2*pn.r*pn.r)),s=Ic(n,t),o=s>-1?Math.min(1,(s+1)/3)*.9:0;return Op(i,as(n,t))-o}const Zt={x:0,z0:398,z1:532,half:6.5};function yf(n,t){return t<Zt.z0||t>Zt.z1?-1/0:Zt.half-Math.abs(n-Zt.x)}const Sd=_f(Zt.x,Zt.z0),Gy=Jr(Zt.x,Zt.z1);function Lr(n){const t=Math.min(1,Math.max(0,(n-Zt.z0)/(Zt.z1-Zt.z0)));return Sd+(Gy-Sd)*t+2.4*Math.sin(Math.PI*t)}const Pn={x:72,z0:404,z1:570,half:4.5};let kp=!1;function Cl(n){kp=n}function Mf(n,t){return!kp||t<Pn.z0||t>Pn.z1?-1/0:Pn.half-Math.abs(n-Pn.x)}const Bp=ke+.3,Ss={water:{name:"물 위",x:-206,z:668,hx:42,hz:26,y:ke+.05,spawn:[-171,668]},ship:{name:"배 위",x:230,z:668,hx:8.5,hz:4.6,y:ke+2,spawn:[226,668]},belly:{name:"물고기 뱃속",x:420,z:668,hx:21,hz:7.5,y:ke+.6,spawn:[404,668]}};let Ps=null;function Wy(n){Ps=n}function Pl(){return Ps}function Sf(n,t){if(!Ps)return-1/0;const e=Ss[Ps];return Math.min(e.hx-Math.abs(n-e.x),e.hz-Math.abs(t-e.z))}function Hp(n,t){return Math.max(fr(n,t),as(n,t),yf(n,t),Mf(n,t),Sf(n,t))}function Vt(n,t){if(yf(n,t)>-1.5)return Lr(t);const e=as(n,t)>fr(n,t)?Jr(n,t):_f(n,t);return Mf(n,t)>-1.5?Math.max(e,Bp):Ps&&Sf(n,t)>0?Ss[Ps].y:e}function Il(n,t){if(yf(n,t)>0)return"돌다리";if(Mf(n,t)>0&&fr(n,t)<=0&&as(n,t)<=0)return"바닷길";if(as(n,t)>0)return"한옥 마을";if(Ps&&Sf(n,t)>0)return Ss[Ps].name;if(fr(n,t)<=0)return"바다";if(Math.abs(n)<100&&Math.abs(t)<100)return"프로젝트 캠퍼스";const e=Pc(3e3,3e3);return Math.hypot(n-e[0],t-e[1])<85?"전망 언덕":Math.abs(n)<300&&Math.abs(t)<300?"샘플시 도심":"바닷가"}const Ll="https://duduri97.github.io/",$o=Pc(3e3,3e3),Ie=[{key:"twin",no:1,emoji:"🏙️",name:"3D 디지털 트윈",place:"관제센터",line:"설비 1만 대와 땅속 관로를 2D 지도와 3D로 함께 봐요.",stat:"설비 10,000대 · Draw Call 1회",href:`${Ll}realtime-3d-twin/?from=world#preset=subsurface`,repo:"realtime-3d-twin",x:-52,z:-50,hx:11,hz:8,door:[-52,-36]},{key:"qa",no:2,emoji:"✅",name:"공간데이터 QA",place:"검수소",line:"꼬인 도형을 찾아 고치고, 검사를 통과한 버전만 배포해요.",stat:"면적 왜곡 +59.1% 보정",href:`${Ll}spatial-data-qa/?from=world`,repo:"spatial-data-qa",x:52,z:-50,hx:9,hz:7,door:[52,-37]},{key:"api",no:3,emoji:"⚡",name:"공간 OpenAPI",place:"타일 공장",line:"지도 타일과 공간분석을 API로 내주는 게이트웨이예요.",stat:"벡터 타일 11,182 TPS",href:"https://github.com/duduri97/spatial-openapi-sdk",repo:"spatial-openapi-sdk",x:-52,z:52,hx:10,hz:8,door:[-52,38]},{key:"sql",no:4,emoji:"🐘",name:"SQL 튜닝 실험실",place:"도서관",line:"느린 조회를 실행계획으로 찾아 인덱스로 줄여요.",stat:"읽은 버퍼 281 → 23",href:"https://github.com/duduri97/sql-tuning-lab",repo:"sql-tuning-lab",x:52,z:52,hx:10,hz:7,door:[52,39]},{key:"map",no:5,emoji:"🗺️",name:"2D·3D 지도 뷰어",place:"언덕 위 전망대",line:"이 섬을 2D 지도와 3D 지형으로 오가며 봐요. 같은 섬이에요!",stat:"2D ↔ 3D 전환 · 위치 그대로",href:`${Ll}spatial-map-viewer/?from=world`,repo:"spatial-map-viewer",x:$o[0],z:$o[1],hx:3.2,hz:3.2,door:[$o[0]-7,$o[1]+7]}],Xy=[0,26],zi=16,$y=4.5;function Dh(n,t,e,i){const s=i[0]-e[0],o=i[1]-e[1],r=Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*o)/(s*s+o*o)));return Math.hypot(n-(e[0]+r*s),t-(e[1]+r*o))}function qy(n,t){return Math.min(...Ie.map(e=>Dh(n,t,[0,0],e.door)))}function bd(n,t,e){const i=Ie.find(r=>r.key===e);if(!i)return[];if(Dh(n,t,[0,0],i.door)<3||Math.hypot(n-i.door[0],t-i.door[1])<12)return[i.door];const s=Ie.find(r=>Dh(n,t,[0,0],r.door)<3),o=[];return!s&&Math.hypot(n,t)>zi&&o.push(Yy(n,t)),o.push([0,0],i.door),o}function Yy(n,t){let e=[0,0],i=1/0;for(const s of Ie){const[o,r]=s.door,a=Math.max(0,Math.min(1,(n*o+t*r)/(o*o+r*r))),c=[a*o,a*r],l=Math.hypot(n-c[0],t-c[1]);l<i&&(i=l,e=c)}return e}function jy(n,t,e=0){const[i,s]=Fp(n,t),o=Md%Nn,r=Math.floor(Md/Nn);return i>o*nn-e&&i<(o+1)*nn+e&&s>r*nn-e&&s<(r+1)*nn+e}function wd(n){const t=n.map(([c,l])=>Pc(...zp(c,l))),e=t.map(c=>c[0]),i=t.map(c=>c[1]),s=Math.min(...e),o=Math.max(...e),r=Math.min(...i),a=Math.max(...i);return{x:(s+o)/2,z:(r+a)/2,hx:(o-s)/2,hz:(a-r)/2}}function Ed(n,t,e,i=0){return e.some(s=>{const o=s.horizontal?t:n,r=s.horizontal?n:t;return Math.abs(o-s.at)<s.width/2+i&&r>s.from-i&&r<s.to+i})}function Zy(n=20261218){const t=By(n),e=[];for(const f of t.building.features){if(f.geometry.type!=="Polygon")continue;const g=wd(f.geometry.coordinates[0]);if(jy(g.x,g.z,0))continue;const v=Math.max(1.2,f.properties.heightM/jn);e.push({...g,height:v,base:Vt(g.x,g.z)-.2,use:f.properties.use})}const i=[],s=gi/jn/2;for(let f=0;f<=Nn*2;f++){const g=(f*Ei-Kr)/jn,v=f%2===0,m=(v?30:15)/jn,d=nn/2/jn,y=Math.abs(g)<1?[[-s,-d],[d,s]]:[[-s,s]];for(const[M,x]of y)i.push({horizontal:!0,at:-g,from:M,to:x,width:m,major:v}),i.push({horizontal:!1,at:g,from:M,to:x,width:m,major:v})}const o=t.park.features.filter(f=>f.geometry.type==="Polygon").map(f=>wd(f.geometry.coordinates[0])),r=[],a=Cc(n+7),c=(f,g)=>Ed(f,g,i,1.2)||Math.hypot(f,g)<zi+3||Math.abs(f)<7&&g>0&&g<48||qy(f,g)<$y||Ie.some(v=>Math.abs(f-v.x)<v.hx+4&&Math.abs(g-v.z)<v.hz+4)||e.some(v=>Math.abs(f-v.x)<v.hx+1.2&&Math.abs(g-v.z)<v.hz+1.2),l=(f,g,v)=>{fr(f,g)<3||c(f,g)||r.push({x:f,z:g,y:Vt(f,g),scale:v,kind:a()<.6?0:1})},h=Or%Nn*nn,u=Math.floor(Or/Nn)*nn;for(let f=0;f<900;f++){const[g,v]=Pc(h+40+a()*(nn-80),u+40+a()*(nn-80));Math.hypot(g-$o[0],v-$o[1])<12||l(g,v,.8+a()*.9)}for(let f=0;f<260;f++){const g=(a()-.5)*190,v=(a()-.5)*190;l(g,v,.7+a()*.6)}for(let f=0;f<900;f++){const g=a()*Math.PI*2,v=oa(g)/jn*(.62+a()*.33),m=v*Math.cos(g),d=-v*Math.sin(g);Math.abs(m)<s+4&&Math.abs(d)<s+4||l(m,d,.8+a()*.8)}for(const f of i.filter(g=>g.major))for(let g=f.from+6;g<f.to-6;g+=9){const v=f.width/2+1.6;for(const m of[-1,1]){const d=f.horizontal?g:f.at+m*v,y=f.horizontal?f.at+m*v:g;Ed(d,y,i,.4)||l(d,y,.55+a()*.25)}}const p=(f,g,v)=>Math.abs(f-Zt.x)<7+v&&g>40&&g<Zt.z0+6;return{buildings:e.filter(f=>!p(f.x,f.z,f.hx+1)),trees:r.filter(f=>!p(f.x,f.z,1)),roads:i,parks:o}}function Ky(n,t,e=9){let i=null,s=1/0;for(const o of Ie){const r=Math.max(0,Math.abs(n-o.x)-o.hx),a=Math.max(0,Math.abs(t-o.z)-o.hz),c=Math.hypot(r,a);c<e&&c<s&&(i=o,s=c)}return i}const Vp=9,Gp=19,Jy=9.5,Qy=26,tM=.65,eM=2.5,nM=1.6;class Td{constructor(t,e=20){su(this,"cells",new Map);this.boxes=t,this.cell=e;for(const i of t)for(const s of this.keysFor(i.x-i.hx,i.z-i.hz,i.x+i.hx,i.z+i.hz)){const o=this.cells.get(s);o?o.push(i):this.cells.set(s,[i])}}keysFor(t,e,i,s){const o=[];for(let r=Math.floor(t/this.cell);r<=Math.floor(i/this.cell);r++)for(let a=Math.floor(e/this.cell);a<=Math.floor(s/this.cell);a++)o.push(`${r},${a}`);return o}near(t,e,i){const s=new Set;for(const o of this.keysFor(t-i,e-i,t+i,e+i))for(const r of this.cells.get(o)??[])s.add(r);return[...s]}get size(){return this.boxes.length}}function iM(n,t,e,i){const s=Math.max(0,Math.abs(n-i.x)-i.hx),o=Math.max(0,Math.abs(t-i.z)-i.hz);return s*s+o*o<e*e}function sM(n,t){return Hp(n,t)<eM||Ic(n,t)>-.8}function no(n,t,e,i=tM){return sM(n,t)?!0:e.near(n,t,i+1).some(s=>iM(n,t,i,s))}function ko(n,t){return{x:n,z:t,y:Vt(n,t),vy:0,heading:Math.PI,grounded:!0,moving:!1,running:!1}}function oM(n){let t=n.forward,e=n.right;const i=Math.hypot(t,e);if(i<.05)return[0,0];i>1&&(t/=i,e/=i);const s=n.run?Gp:Vp,o=-Math.sin(n.yaw),r=-Math.cos(n.yaw),a=Math.cos(n.yaw),c=-Math.sin(n.yaw);return[(o*t+a*e)*s,(r*t+c*e)*s]}function rM(n,t,e,i,s,o){const r={...n},a=(u,p)=>{if(no(u,p,o))return!1;const f=Math.hypot(u-r.x,p-r.z),g=Vt(u,p)-Vt(r.x,r.z);return r.grounded&&f>0&&g/f>nM?!1:(r.x=u,r.z=p,!0)},c=t!==0&&a(r.x+t*s,r.z),l=e!==0&&a(r.x,r.z+e*s);r.moving=c||l,Math.hypot(t,e)>.1&&(r.heading=Math.atan2(t,e));const h=Vt(r.x,r.z);return i&&r.grounded&&(r.vy=Jy,r.grounded=!1),r.grounded?r.y-h>.6?r.grounded=!1:r.y=h:(r.vy-=Qy*s,r.y+=r.vy*s,r.y<=h&&(r.y=h,r.vy=0,r.grounded=!0)),r}function aM(n,t,e){const i=t[0]-n.x,s=t[1]-n.z,o=Math.hypot(i,s);if(o<.8)return null;const r=Math.min(e?Gp:Vp,o*4);return[i/o*r,s/o*r]}const Uh=new Map;function cM(n){const t=String(n);let e=Uh.get(t);return e||Uh.set(t,e=new Be({vertexColors:!0,side:n})),e}const Wp=n=>Uh.get(String(n.side))===n;function Nh(n){return Wp(n)?!0:n.type==="MeshLambertMaterial"&&!n.name&&!n.map&&!n.transparent&&!n.flatShading&&!n.vertexColors&&n.alphaTest===0&&!n.emissiveMap&&(n.emissive.getHex()===0||n.emissiveIntensity===0)}function lM(n){return Nh(n)?`plain|${n.side}`:n.type!=="MeshLambertMaterial"||n.name||n.map||n.emissiveMap||n.vertexColors?n.uuid:[n.color.getHex(),n.emissive.getHex(),n.emissiveIntensity,n.side,n.transparent,n.opacity,n.depthWrite,n.flatShading].join("|")}function hM(n){var g,v;let t=0,e=0;for(const{mesh:m}of n.parts){const{position:d}=m.geometry.attributes;t+=d.count,e+=((g=m.geometry.index)==null?void 0:g.count)??d.count}const i=!n.plain&&!!n.material.map,s=new Float32Array(t*3),o=new Float32Array(t*3),r=n.plain?new Float32Array(t*3):null,a=i?new Float32Array(t*2):null,c=t>65535?new Uint32Array(e):new Uint16Array(e),l=new F,h=new xe;let u=0,p=0;for(const{mesh:m,matrix:d}of n.parts){const y=m.geometry,M=y.attributes.position,x=y.attributes.normal;h.getNormalMatrix(d);const E=m.material.color,w=Wp(m.material)?y.attributes.color:null;for(let _=0;_<M.count;_++)l.fromBufferAttribute(M,_).applyMatrix4(d).toArray(s,(u+_)*3),l.fromBufferAttribute(x,_).applyMatrix3(h).normalize().toArray(o,(u+_)*3),r&&w?r.set([w.getX(_),w.getY(_),w.getZ(_)],(u+_)*3):r&&E.toArray(r,(u+_)*3),a&&a.set([y.attributes.uv.getX(_),y.attributes.uv.getY(_)],(u+_)*2);const T=d.determinant()<0,I=((v=y.index)==null?void 0:v.count)??M.count;for(let _=0;_<I;_++){const b=T?_-_%3+(2-_%3):_;c[p+_]=u+(y.index?y.index.getX(b):b)}u+=M.count,p+=I}const f=new hn;return f.setAttribute("position",new An(s,3)),f.setAttribute("normal",new An(o,3)),r&&f.setAttribute("color",new An(r,3)),a&&f.setAttribute("uv",new An(a,2)),f.setIndex(new An(c,1)),f}const Ad=new Map;function Ht(n,{keep:t=[],key:e}={}){const i=new Set(t),s=new Map,o=[],r=(c,l)=>{for(const h of c.children){if(i.has(h))continue;if(!h.visible)throw new Error("bake: a hidden part would be shown for good, keep it instead");h.updateMatrix();const u=l.clone().multiply(h.matrix);r(h,u);const p=h;if(!p.isMesh||h.isInstancedMesh)continue;const f=p.material,g=`${lM(f)}|${p.castShadow}|${p.receiveShadow}|${p.renderOrder}`;let v=s.get(g);v||s.set(g,v={plain:Nh(f),material:Nh(f)?cM(f.side):f,parts:[]}),v.parts.push({mesh:p,matrix:u}),o.push(h)}};r(n,new Me);let a=e?Ad.get(e):void 0;a||(a=[...s.values()].map(hM),e&&Ad.set(e,a));for(const c of o){if(fM(c,i))throw new Error("bake: a kept part hangs below a merged one");c.removeFromParent()}return[...s.values()].forEach((c,l)=>{const h=c.parts[0].mesh,u=new re(a[l],c.material);u.castShadow=h.castShadow,u.receiveShadow=h.receiveShadow,u.renderOrder=h.renderOrder,n.add(u)}),Xp(n,i),n}function fM(n,t){let e=!1;return n.traverse(i=>e||(e=t.has(i))),e}function Xp(n,t){for(const e of[...n.children])t.has(e)||(Xp(e,t),e.type==="Group"&&!e.children.length&&e.removeFromParent())}const zh=540,Fh="#4f46e5",uM={주거:"#f6efe4",상업:"#fde3cc",업무:"#dfe5ff",공공:"#d6f3e4"};function Ae(n,t={}){return new Be({color:n,flatShading:!0,...t})}function Te(n,t,e=!0){const i=new re(n,t);return i.castShadow=e,i.receiveShadow=!0,i}function ai(n,t,e,i){return n.position.set(t,e,i),n}function $p(n,t,e=0,i=0,s=zh){const o=document.createElement("canvas");o.width=o.height=t;const r=o.getContext("2d"),a=t/(s*2),c=g=>(g-e+s)*a,l=g=>(g-i+s)*a,h=g=>{r.beginPath();for(let v=0;v<=180;v++){const m=v/180*Math.PI*2,d=oa(m)/jn-g,y=d*Math.cos(m),M=-d*Math.sin(m);v===0?r.moveTo(c(y),l(M)):r.lineTo(c(y),l(M))}r.closePath()};r.fillStyle="#9ed8e6",r.fillRect(0,0,t,t),h(-10),r.fillStyle="#bfe6e6",r.fill(),h(0),r.fillStyle="#f1e3c2",r.fill(),h(9),r.fillStyle="#bfe0a2",r.fill();const u=Ie.find(g=>g.key==="map"),p=r.createRadialGradient(c(u.x),l(u.z),0,c(u.x),l(u.z),110*a);p.addColorStop(0,"#9cc98a"),p.addColorStop(1,"rgba(156, 201, 138, 0)"),r.fillStyle=p,r.fillRect(0,0,t,t),r.fillStyle="#cdeab0";for(const g of n.parks)r.fillRect(c(g.x-g.hx),l(g.z-g.hz),g.hx*2*a,g.hz*2*a);for(const g of n.roads){const v=g.width*a,m=(g.to-g.from)*a,d=g.horizontal?c(g.from):c(g.at)-v/2,y=g.horizontal?l(g.at)-v/2:l(g.from);r.fillStyle="#e7e2d8",g.horizontal?r.fillRect(d,y-2,m,v+4):r.fillRect(d-2,y,v+4,m),r.fillStyle=g.major?"#8d8f99":"#a3a5ad",g.horizontal?r.fillRect(d,y,m,v):r.fillRect(d,y,v,m),g.major&&(r.strokeStyle="#f5f5f4",r.lineWidth=Math.max(1,a*.25),r.setLineDash([a*3,a*3]),r.beginPath(),g.horizontal?(r.moveTo(c(g.from),l(g.at)),r.lineTo(c(g.to),l(g.at))):(r.moveTo(c(g.at),l(g.from)),r.lineTo(c(g.at),l(g.to))),r.stroke(),r.setLineDash([]))}const f="#f1eee8";r.lineCap="round";for(const[g,v]of[[5.2,"#ddd7cc"],[4,f]]){r.strokeStyle=v,r.lineWidth=a*g;for(const m of[...Ie.map(d=>d.door),[Zt.x,Zt.z0+2]])r.beginPath(),r.moveTo(c(0),l(0)),r.lineTo(c(m[0]),l(m[1])),r.stroke()}for(const g of Ie)r.fillStyle="#ddd7cc",r.fillRect(c(g.x-g.hx-3.6),l(g.z-g.hz-3.6),(g.hx+3.6)*2*a,(g.hz+3.6)*2*a),r.fillStyle=f,r.fillRect(c(g.x-g.hx-3),l(g.z-g.hz-3),(g.hx+3)*2*a,(g.hz+3)*2*a);r.fillStyle="#ddd7cc",r.beginPath(),r.arc(c(0),l(0),(zi+.6)*a,0,Math.PI*2),r.fill(),r.fillStyle=f,r.beginPath(),r.arc(c(0),l(0),zi*a,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(79, 70, 229, 0.35)",r.lineWidth=a*.35;for(const g of[zi*.62,zi-1.4])r.beginPath(),r.arc(c(0),l(0),g*a,0,Math.PI*2),r.stroke();r.fillStyle="rgba(79, 70, 229, 0.22)";for(let g=0;g<4;g++){const v=g*Math.PI/2,m=zi-1.4;r.beginPath(),r.moveTo(c(Math.cos(v)*m),l(Math.sin(v)*m)),r.lineTo(c(Math.cos(v+.5)*5.5),l(Math.sin(v+.5)*5.5)),r.lineTo(c(Math.cos(v-.5)*5.5),l(Math.sin(v-.5)*5.5)),r.closePath(),r.fill()}return o}function dM(n,t){const i=new ln(zh*2,zh*2,360,360);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,_f(s.getX(a),s.getZ(a)));i.computeVertexNormals();const o=new Jn($p(n,2048));o.colorSpace=$e,o.anisotropy=t;const r=new re(i,new Be({map:o}));return r.receiveShadow=!0,r.name="ground",r}const Dl=115;function pM(n,t,e){const i=new ln(Dl*2,Dl*2,92,92);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,Vt(s.getX(a),s.getZ(a))+.05);i.computeVertexNormals();const o=new Jn($p(n,e,0,0,Dl));o.colorSpace=$e,o.anisotropy=t;const r=new re(i,new Be({map:o,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return r.receiveShadow=!0,r.name="campus",r}function mM(n){const t=new it;t.name="buildings";const e=n.buildings.length,i=new sn(new xt(1,1,1).translate(0,.5,0),Ae("#ffffff"),e),s=new sn(new xt(1,1,1).translate(0,.5,0),Ae("#ffffff"),e),o=new Me,r=new Kt;n.buildings.forEach((a,c)=>{o.makeScale(a.hx*2,a.height,a.hz*2).setPosition(a.x,a.base,a.z),i.setMatrixAt(c,o),r.set(uM[a.use]??"#f4f4f5"),i.setColorAt(c,r),o.makeScale(a.hx*2+.35,.35,a.hz*2+.35).setPosition(a.x,a.base+a.height,a.z),s.setMatrixAt(c,o),s.setColorAt(c,r.multiplyScalar(.86))});for(const a of[i,s])a.castShadow=!0,a.receiveShadow=!0,t.add(a);return t}function gM(n){const t=new it,e=n.trees,i=e.filter(g=>g.kind===0),s=e.filter(g=>g.kind===1),o=new sn(new wt(.18,.26,1.4,5).translate(0,.7,0),Ae("#9a7458"),e.length),r=new sn(new Je(1.25,3,7).translate(0,2.7,0),Ae("#ffffff"),i.length),a=new sn(new uo(1.25,0).translate(0,2.3,0),Ae("#ffffff"),s.length),c=new Me,l=new cs,h=new F,u=new F,p=new Kt,f=["#6fb36a","#5ea860","#86c27a","#4f9a5c","#9ccc7e"];e.forEach((g,v)=>{l.setFromAxisAngle(new F(0,1,0),(g.x*13+g.z*7)%6.28),c.compose(u.set(g.x,g.y-.1,g.z),l,h.setScalar(g.scale)),o.setMatrixAt(v,c)}),i.forEach((g,v)=>{l.setFromAxisAngle(new F(0,1,0),g.x*5%6.28),c.compose(u.set(g.x,g.y-.1,g.z),l,h.setScalar(g.scale)),r.setMatrixAt(v,c),r.setColorAt(v,p.set(f[v%f.length]))}),s.forEach((g,v)=>{l.setFromAxisAngle(new F(0,1,0),g.z*5%6.28),c.compose(u.set(g.x,g.y-.1,g.z),l,h.set(g.scale,g.scale*.9,g.scale)),a.setMatrixAt(v,c),a.setColorAt(v,p.set(f[(v+2)%f.length]))});for(const g of[o,r,a])g.castShadow=!0,g.receiveShadow=!0,t.add(g);return t}function xM(){const n=new it,t=new Be({color:"#ffffff",flatShading:!0,transparent:!0,opacity:.94}),e=new uo(1,1);for(let i=0;i<16;i++){const s=new it,o=4+i%3;for(let c=0;c<o;c++){const l=new re(e,t),h=5+(i*7+c*3)%5;l.scale.set(h*1.3,h*.75,h),l.position.set(c*6-o*3,c*5%3*1.5,c*7%5-2),s.add(l)}const r=i/16*Math.PI*2,a=140+i*53%260;s.position.set(Math.cos(r)*a,70+i*17%35,Math.sin(r)*a),n.add(s)}for(const i of[...n.children])Ht(i);return n.update=(i,s)=>{for(const o of n.children)o.position.x+=s*2.2,o.position.x>520&&(o.position.x=-520)},n}function _M(n){var s;const t=document.createElement("canvas");t.width=640,t.height=144;const e=new Jn(t);e.colorSpace=$e,e.anisotropy=4;const i=()=>{const o=t.getContext("2d");o.clearRect(0,0,t.width,t.height),o.fillStyle="#ffffff",o.beginPath(),o.roundRect(4,4,t.width-8,t.height-8,30),o.fill(),o.lineWidth=6,o.strokeStyle="#e4e4e7",o.stroke(),o.fillStyle=Fh,o.beginPath(),o.arc(78,72,42,0,Math.PI*2),o.fill(),o.fillStyle="#ffffff",o.font="700 50px 'Pretendard Variable', Pretendard, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(String(n.no),78,75),o.fillStyle="#18181b",o.textAlign="left",o.font="800 60px 'Pretendard Variable', Pretendard, sans-serif",o.fillText(n.place.replace("언덕 위 ",""),140,76),e.needsUpdate=!0};return i(),(s=document.fonts)==null||s.ready.then(i).catch(()=>{}),e}function ra(n,t,e,i={}){const s=new re(new ln(7,1.575),new rn({map:_M(t),transparent:!0}));s.position.set(0,i.signY??4,(i.signZ??e)+.08),n.add(s),i.door&&(n.add(ai(Te(new xt(2.4,2.8,.3),Ae(i.door),!1),0,1.4,e)),n.add(ai(Te(new xt(3.2,.25,1.4),Ae("#d4d4d8"),!1),0,3,e+.6)));const o=new Be({color:"#c7d2fe",emissive:"#818cf8",emissiveIntensity:.25});for(const r of i.windows??[])for(let a=-t.hx+1.8;a<=t.hx-1.8+.01;a+=2.6)Math.abs(a)<2.2&&r<5||n.add(ai(Te(new xt(1.5,1.1,.2),o,!1),a,r,e))}function bf(n,t,e="#f4f2fb"){return Te(new xt(n.hx*2,t,n.hz*2).translate(0,t/2,0),Ae(e))}function vM(n){const t=new it;t.add(bf(n,9,"#383d52")),ra(t,n,n.hz,{door:"#a5b4fc",signY:3.9});const e=Te(new xt(n.hx*2+.1,1.6,n.hz*2+.1).translate(0,6.2,0),new Be({color:"#6366f1",emissive:"#4f46e5",emissiveIntensity:.9}),!1);t.add(e);const i=Te(new jt(2,12,8,0,Math.PI*2,0,Math.PI/2.4),Ae("#e4e4e7"));i.rotation.x=Math.PI*.75,i.position.set(n.hx-4,10.5,-n.hz+3),t.add(i),t.add(ai(Te(new wt(.2,.2,2),Ae("#a1a1aa")),n.hx-4,9.8,-n.hz+3));const s=new it;s.position.set(-n.hx-7,0,6);const o=Ae("#e9d8b4");for(const[a,c,l,h]of[[12,.6,0,-4],[12,.6,0,4],[.6,8,-6,0],[.6,8,6,0]])s.add(ai(Te(new xt(a,.9,c),o),l,.45,h));return s.add(ai(Te(new xt(11.4,.1,7.4),Ae("#5b4636"),!1),0,.12,0)),["#ef4444","#f59e0b","#3b82f6","#10b981","#a855f7","#64748b"].forEach((a,c)=>{const l=Te(new wt(.32,.32,13,10),Ae(a));l.rotation.z=Math.PI/2,l.position.set(0,.45+c%2*.2,-3+c*1.2),s.add(l)}),t.add(s),Ht(t,{keep:[e,i]}),t.update=a=>{e.material.emissiveIntensity=.75+Math.sin(a*2.4)*.2,i.rotation.y=a*.4},t}function yM(n){const t=new it;t.add(bf(n,6.5,"#f0fdf4")),ra(t,n,n.hz,{door:"#10b981",windows:[1.6,5.4]}),t.add(ai(Te(new xt(n.hx*2+.6,.6,n.hz*2+.6),Ae("#d9d5ee")),0,6.8,0));const e=new it,i=new Be({color:"#10b981",emissive:"#059669",emissiveIntensity:.35}),s=Te(new xt(1.2,3.2,.8),i);s.position.set(-1.1,1.4,0),s.rotation.z=Math.PI/4;const o=Te(new xt(1.2,6,.8),i);o.position.set(1.4,2.5,0),o.rotation.z=-Math.PI/6,e.add(s,o),e.position.set(0,7.2,0),t.add(e);const r=Te(new xt(2.6,.7,16),Ae("#3f3f46"));r.position.set(n.hx+3.4,.35,0),t.add(r);const a=[],c=new wt(.9,.9,.9,6);for(let l=0;l<5;l++){const h=Te(c,Ae("#f97316"));h.position.set(n.hx+3.4,1.2,-7+l*3.5),t.add(h),a.push(h)}return Ht(e),Ht(t,{keep:[e,...a]}),t.update=l=>{e.rotation.y=Math.sin(l*.8)*.4,a.forEach((h,u)=>{const p=((l*2.2+u*3.5)%17.5+17.5)%17.5-8.75;h.position.z=p;const f=p>0;h.rotation.z=f?0:.6,h.material.color.set(f?"#10b981":"#f97316")})},t}function MM(n){const t=new it;t.add(bf(n,6,"#eef0f7")),ra(t,n,n.hz,{door:"#4f46e5",windows:[1.6]});const e=new ia([new _t(0,0),new _t(5,0),new _t(5,2.6)]),i=new sa(e,{depth:n.hz*2,bevelEnabled:!1}).translate(0,0,-n.hz);for(let l=0;l<4;l++)t.add(ai(Te(i,Ae("#c7cbe0")),-n.hx+l*5,6,0));const s=Te(new wt(1.1,1.4,9,10),Ae("#4f46e5"));s.position.set(n.hx-3,10,-n.hz+3),t.add(s),Ht(t);const o=["#818cf8","#a5b4fc","#6366f1","#c7d2fe"],r=14,a=new sn(new xt(1.5,.18,1.5),Ae("#ffffff"),r);a.receiveShadow=!0,a.frustumCulled=!1;for(let l=0;l<r;l++)a.setColorAt(l,new Kt(o[l%o.length]));t.add(a);const c=new vn;return t.update=l=>{for(let h=0;h<r;h++){const u=((l*.35+h/r)%1+1)%1;c.position.set(n.hx-3+Math.sin(h*2.1+u*3)*u*3,15+u*16,-n.hz+3+Math.cos(h*1.3)*u*3),c.rotation.set(u*2+h,u*3,0),c.scale.setScalar(1-u*.6),c.updateMatrix(),a.setMatrixAt(h,c.matrix)}a.instanceMatrix.needsUpdate=!0},t}function SM(n){const t=new it;t.add(ai(Te(new xt(n.hx*2+2,.8,n.hz*2+2),Ae("#e7e2d8")),0,.4,0)),t.add(ai(Te(new xt(n.hx*2-3,6.5,n.hz*2-3),Ae("#faf7f0")),0,4,-.8)),ra(t,n,n.hz-2.3,{door:"#7c6a58",signY:4.6,signZ:n.hz});for(let c=0;c<6;c++){if(c===2||c===3)continue;const l=Te(new wt(.45,.5,6.2,10),Ae("#ffffff"));l.position.set(-n.hx+2+c*((n.hx*2-4)/5),3.9,n.hz-.6),t.add(l)}const e=Te(new wt(.01,n.hx+1.6,3,4,1).rotateY(Math.PI/4).scale(1,1,(n.hz+1.6)/(n.hx+1.6)),Ae("#d9d5ee"));e.position.set(0,8.5,0),t.add(e);const i=new it,s=new Be({color:"#4f46e5",emissive:"#4338ca",emissiveIntensity:.25}),o=Ae("#a5b4fc"),r=Ae("#d4d4d8"),a=[[0,6,!0],[-2.6,3.6,!0],[2.6,3.6,!0],[-3.6,1.2,!1],[-1.6,1.2,!1],[1.6,1.2,!1],[3.6,1.2,!1]];for(const[c,l,h]of a)i.add(ai(Te(new xt(h?1.6:1.1,.7,.7),h?s:o),c,l,0));for(const[c,l]of[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]){const h=new F(a[c][0],a[c][1],0),u=new F(a[l][0],a[l][1],0),p=h.distanceTo(u),f=Te(new wt(.08,.08,p,5),r,!1);f.position.copy(h.clone().add(u).multiplyScalar(.5)),f.quaternion.setFromUnitVectors(new F(0,1,0),u.clone().sub(h).normalize()),i.add(f)}return Ht(i),i.position.set(n.hx+5,.8,n.hz-1),t.add(i),Ht(t,{keep:[i]}),t.update=c=>{i.rotation.y=Math.sin(c*.5)*.6},t}function bM(n){const t=new it,e=Te(new wt(.7,1.3,16,10),Ae("#f4f2fb"));e.position.y=8,t.add(e);const i=Te(new wt(3.2,2.6,1.2,16),Ae("#4f46e5"));i.position.y=16.2,t.add(i);const s=Te(new Wn(3.1,.12,6,24),Ae("#e4e4e7"));s.rotation.x=Math.PI/2,s.position.y=17.4,t.add(s);const o=Te(new jt(1.7,16,12),new Be({color:"#a5b4fc",wireframe:!1}));o.position.y=19;const r=new xp(new Wg(new jt(1.75,10,8)),new uf({color:"#4338ca"}));o.add(r),t.add(o);const a=Te(new wt(.25,.35,2.2,8),Ae("#3f3f46"));a.rotation.z=Math.PI/2.6,a.position.set(-5,1.4,4);const c=new it;ra(c,n,0,{signY:2.6});for(const l of[-2.6,2.6])c.add(ai(Te(new wt(.12,.12,2.2,6),Ae("#a1a1aa")),l,1.1,-.05));return c.position.set(-1.5,0,8.5),c.rotation.y=-Math.PI/4,t.add(c),t.add(a,ai(Te(new wt(.08,.08,1.4,5),Ae("#71717a")),-5,.7,4)),Ht(t,{keep:[o]}),t.update=l=>{o.rotation.y=l*.5},t}function wM(){const n={twin:vM,qa:yM,api:MM,sql:SM,map:bM};return Ie.map(t=>{const e=n[t.key](t);return e.position.set(t.x,Vt(t.x,t.z)-.15,t.z),t.key!=="map"&&t.z>0&&(e.rotation.y=Math.PI),e.name=`landmark-${t.key}`,e})}function EM(){const n=new it,t=Vt(0,0),e=Te(new wt(4.2,4.6,.8,24),Ae("#e7e2d8"));e.position.set(0,t+.4,0);const i=Te(new wt(3.7,3.7,.2,24),new Be({color:"#8fd0ea"}),!1);i.position.set(0,t+.75,0);const s=new it,o=Te(new jt(1.1,16,12),Ae(Fh));o.position.y=2.6;const r=Te(new Je(.8,1.8,16).rotateX(Math.PI),Ae(Fh));r.position.y=1.4;const a=Te(new jt(.42,12,8),Ae("#ffffff"),!1);a.position.set(0,2.6,.85),s.add(o,r,a),s.position.set(0,t+.6,0),n.add(e,i,s);for(let c=0;c<6;c++){const l=c/6*Math.PI*2,h=Te(new xt(2.6,.5,.9),Ae("#b08a6a"));h.position.set(Math.cos(l)*11,Vt(Math.cos(l)*11,Math.sin(l)*11)+.45,Math.sin(l)*11),h.rotation.y=-l+Math.PI/2,n.add(h)}return Ht(s),Ht(n,{keep:[s]}),n.update=c=>{s.position.y=t+.8+Math.sin(c*1.6)*.25,s.rotation.y=c*.6},n}function TM(n,t){const e=new sg;e.background=new Kt("#d4eaf7"),e.fog=new hf("#d4eaf7",280,1e3);const i=new qg("#ffffff","#a9c99a",1.9);e.add(i);const s=new Zg("#fff6e8",2.4);s.position.set(60,110,40),s.castShadow=!t.lowPower,s.shadow.mapSize.set(2048,2048);const o=s.shadow.camera;o.left=-70,o.right=70,o.top=70,o.bottom=-70,o.near=10,o.far=320,s.shadow.bias=-6e-4,s.shadow.normalBias=.04,e.add(s,s.target);const r=dM(n,t.anisotropy);e.add(r,pM(n,t.anisotropy,t.lowPower?1024:2048));const a=new re(new ln(6e3,6e3).rotateX(-Math.PI/2),new hr({color:"#7cc6e2",shininess:80,specular:"#ffffff",transparent:!0,opacity:.82}));a.position.y=ke,e.add(a),e.add(mM(n)),e.add(gM(n));const c=[],l=xM();e.add(l),c.push(l);const h=EM();e.add(h),c.push(h);for(const u of wM())u.name="landmark",e.add(u),c.push(u);return{scene:e,ground:r,sun:s,hemi:i,sea:a,animated:c}}const Oh=8,kh=5.5,AM=.35,Ti=535;function RM(n,t,e,i){const s=i[0]-e[0],o=i[1]-e[1],r=Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*o)/(s*s+o*o)));return Math.hypot(n-(e[0]+r*s),t-(e[1]+r*o))}function CM(n=20261218){const t=[],e=(x,E,w)=>t.push({x,z:E,hx:Oh,hz:kh,facing:w,tint:t.length%3});for(const x of[-78,-52,-26,26,52,78])e(x,592,1);for(const x of[-78,-52,-26,26,52,78])e(x,618,-1);for(const x of[26,52,78])e(x,667,1);for(const x of[-52,-26,26,52,78])e(x,693,-1);e(-30,560,-1),e(30,560,-1);const i=[],s=(x,E,w)=>i.push({x:(x+E)/2,z:w,hx:(E-x)/2,hz:AM});for(const x of t){const E=x.z+x.facing*(x.hz+2.2);s(x.x-x.hx-1,x.x-2,E),s(x.x+2,x.x+x.hx+1,E),s(x.x-x.hx-1,x.x+x.hx+1,x.z-x.facing*(x.hz+1.5))}const o={x:0,z:Ti,opening:3.2,width:9};s(o.width,50,Ti),s(-50,-o.width,Ti);const r=[{x:(o.opening+o.width)/2,z:Ti,hx:(o.width-o.opening)/2,hz:1.2},{x:-(o.opening+o.width)/2,z:Ti,hx:(o.width-o.opening)/2,hz:1.2}],a={x:-36,z:664,hx:4.5,hz:4.5},c=[{x:4.8,z:552},{x:-4.8,z:578},{x:39,z:608.5},{x:-39,z:601.5},{x:4.8,z:640},{x:-4.8,z:700},{x:39,z:676.5},{x:-4.8,z:735}],l=[{x:65,z:620,hx:2,hz:1.5},{x:-65,z:620,hx:2,hz:1.5},{x:65,z:594,hx:2,hz:1.5}],h=[{x:-13,z:526},{x:13,z:526},{x:pn.x-3,z:pn.z+2},{x:pn.x+3,z:pn.z-1},{x:pn.x,z:pn.z+4}],u={x:13,z:590},p={x:0,z:590,r:14},f=[{a:[0,528],b:[0,748],width:7},{a:[-96,605],b:[96,605],width:7},{a:[-40,680],b:[100,680],width:7},{a:[0,748],b:[pn.x,pn.z],width:4}],g=[...t.map(x=>({x:x.x,z:x.z,hx:x.hx+.5,hz:x.hz+.5})),...i,...r,a,...l,...c.map(x=>({x:x.x,z:x.z,hx:.25,hz:.25})),...h.map(x=>({x:x.x,z:x.z,hx:.2,hz:.2})),{x:u.x,z:u.z,hx:1,hz:1}],v=Cc(n+31),m=(x,E,w)=>as(x,E)<4||Ic(x,E)>-3||f.some(T=>RM(x,E,T.a,T.b)<T.width/2+w)||Math.hypot(x-p.x,E-p.z)<p.r+w||g.some(T=>Math.abs(x-T.x)<T.hx+w+1&&Math.abs(E-T.z)<T.hz+w+1)||Math.abs(x)<12&&E<Ti+4,d=[],y=[];for(let x=0;x<700&&d.length<150;x++){const E=x%2===0,w=v()*Math.PI*2,T=E?Math.sqrt(v())*52:95+v()*55,I=E?pn.x+Math.cos(w)*T:On.x+Math.cos(w)*T,_=E?pn.z+Math.sin(w)*T:On.z+Math.sin(w)*T;m(I,_,1.5)||d.push({x:I,z:_,y:Jr(I,_),scale:.8+v()*.6,kind:0})}const M=[[-80,645],[-45,648],[-82,684],[-62,686],[-30,648],[92,600],[-92,612],[96,686],[18,742],[-18,742],[44,640],[-44,632]];for(const[x,E]of M)m(x,E,.8)||y.push({x,z:E,y:Jr(x,E),scale:.9+v()*.3,kind:1});return g.push(...[...d,...y].map(x=>({x:x.x,z:x.z,hx:.35*x.scale,hz:.35*x.scale}))),{houses:t,walls:i,gate:o,pavilion:a,lanterns:c,jars:l,sotdae:h,bigTree:u,yard:p,lanes:f,pines:d,cherries:y,colliders:g}}const Js=[{id:"guide",name:"안내 로봇 또롱",x:9,z:22,heading:Math.PI,look:6,lines:["어서 와요! 이 섬에는 프로젝트 건물 5곳이 있어요.","길바닥에 반짝이는 엽전 30개가 숨어 있어요. 🪙","스쿠터 옆에서 E 를 누르면 탈 수 있어요. 🛴","남쪽 산책로 끝 돌다리를 건너면 한옥 마을이에요."]},{id:"tile",name:"타일 공장 반장",x:-36,z:31,heading:Math.PI/2,look:5,lines:["타일 상자가 잔뜩 쌓였어요. 📦","옆의 노란 표시에서 E 를 누르면 배달 미션이 시작돼요.","언덕 위 전망대까지 90초! 스쿠터를 타면 금방이에요."]},{id:"qa",name:"검수 고양이 냥검",x:67,z:-31,heading:-Math.PI/2,look:3,lines:["큰일이에요, 도형이 꼬였어요! 🧩","주황색으로 빙글빙글 도는 도형 5개를 찾아 주세요.","미니맵의 노란 길을 따라가면 가장 가까운 곳이 보여요."]},{id:"fisher",name:"낚시 할아버지",x:11,z:388,heading:Math.PI/2,look:2,lines:["허허, 이 돌다리를 건너면 한옥 마을이라네.","마을 뒷산에는 솟대가 있지. 새가 마을을 지켜 준다네."]},{id:"gate",name:"문지기 달이",x:-8,z:550,heading:Math.PI,look:0,lines:["한옥 마을에 온 걸 환영해요! 🏯","해가 지면 청사초롱을 켜 줄래요? 옆의 표시에서 E 를 눌러요.","밤에는 등불 덕분에 길이 환하답니다. 🏮"]},{id:"poet",name:"정자 선비",x:-36,z:674,heading:0,look:1,lines:["연못에 연꽃이 피었구려. 🪷","정자에 앉아 바람을 맞으면 시가 절로 나온다오."]},{id:"kid",name:"마을 꼬마 별이",x:-9,z:597,heading:Math.PI/2,look:4,lines:["느티나무 아래에서 춤춰 볼래? 2번 키를 눌러 봐! 💃","1번 키를 누르면 손을 흔들 수 있어. 👋"]}],qp=3.4;function PM(n,t){let e=null,i=qp;for(const s of Js){const o=Math.hypot(s.x-n,s.z-t);o<i&&(e=s,i=o)}return e}function Rd(n,t,e=!0){const i=n.trees.map(o=>({x:o.x,z:o.z,hx:.3*o.scale,hz:.3*o.scale})),s=e?Js.map(o=>({x:o.x,z:o.z,hx:.55,hz:.55})):[];return[...n.buildings,...Ie,...i,...t.colliders,...s]}function Cd(n,t,e,i){const s=as(n,t)>0||t>Zt.z1,o=as(e,i)>0||i>Zt.z1;if(Math.abs(n-Zt.x)<Zt.half&&t>=Zt.z0&&t<=Zt.z1)return[[Zt.x,o?Ti+8:Zt.z0-8],[e,i]];if(s===o)return[[e,i]];const a=s?[Zt.x,Ti+8]:[Zt.x,Zt.z0-8],c=s?[Zt.x,Zt.z0-8]:[Zt.x,Ti+8];return[a,c,[e,i]]}const kr=205,IM="#3f4650",wf="#8a5a35",Yp="#f6f0e2",Ef="#cbbfa8";function ne(n,t={}){return new Be({color:n,...t})}function Ce(n,t,e=!0){const i=new re(n,t);return i.castShadow=e,i.receiveShadow=!0,i}const _i=(n,t)=>Jr(n,t);function LM(n,t){const e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d"),s=t/(kr*2),o=l=>(l-On.x+kr)*s,r=l=>(l-On.z+kr)*s,a=l=>{i.beginPath();for(let h=0;h<=120;h++){const u=h/120*Math.PI*2,p=vf(u)-l,f=On.x+p*Math.cos(u),g=On.z-p*Math.sin(u);h===0?i.moveTo(o(f),r(g)):i.lineTo(o(f),r(g))}i.closePath()};i.fillStyle="#9ed8e6",i.fillRect(0,0,t,t),a(-10),i.fillStyle="#bfe6e6",i.fill(),a(0),i.fillStyle="#f1e3c2",i.fill(),a(9),i.fillStyle="#b9dc9c",i.fill();const c=i.createRadialGradient(o(pn.x),r(pn.z),0,o(pn.x),r(pn.z),70*s);c.addColorStop(0,"#86b978"),c.addColorStop(1,"rgba(134, 185, 120, 0)"),i.fillStyle=c,i.fillRect(0,0,t,t),i.lineCap="round";for(const[l,h]of[[1.4,"#cdb68e"],[0,"#e2cfa8"]]){i.strokeStyle=h;for(const u of n.lanes)i.lineWidth=(u.width+l)*s,i.beginPath(),i.moveTo(o(u.a[0]),r(u.a[1])),i.lineTo(o(u.b[0]),r(u.b[1])),i.stroke()}i.fillStyle="#e8d9b8";for(const l of n.houses)i.fillRect(o(l.x-l.hx-1),r(l.z-l.hz-1.5),(l.hx+1)*2*s,(l.hz+3.7)*s*2-4.4*s);i.fillStyle="#dcc79f",i.beginPath(),i.arc(o(n.yard.x),r(n.yard.z),n.yard.r*s,0,Math.PI*2),i.fill(),i.fillStyle="#a89c86",i.beginPath(),i.ellipse(o(ze.x),r(ze.z),(ze.rx+1.2)*s,(ze.rz+1.2)*s,0,0,Math.PI*2),i.fill(),i.fillStyle="#6fb7c4",i.beginPath(),i.ellipse(o(ze.x),r(ze.z),ze.rx*s,ze.rz*s,0,0,Math.PI*2),i.fill(),i.fillStyle="#d6cdbb";for(let l=520;l<534;l+=3)i.fillRect(o(-2.5),r(l),5*s,1.6*s);return e}function DM(n,t,e){const i=e?150:220,s=new ln(kr*2,kr*2,i,i);s.rotateX(-Math.PI/2),s.translate(On.x,0,On.z);const o=s.attributes.position;for(let c=0;c<o.count;c++){const l=_i(o.getX(c),o.getZ(c));o.setY(c,l<ke?l-.3:l)}s.computeVertexNormals();const r=new Jn(LM(n,e?1024:2048));r.colorSpace=$e,r.anisotropy=t;const a=new re(s,new Be({map:r}));return a.receiveShadow=!0,a.name="village-ground",a}function Lc(n,t,e){const o=new ln(2,2,24,12),r=o.attributes.position;for(let a=0;a<r.count;a++){const c=r.getX(a),l=r.getY(a),h=1-Math.abs(l),u=1-.06*(1-c*c);let p=e*Math.pow(h,1.6)*u;const f=Math.max(0,Math.abs(c)-.72)/.28;p*=1-f*f*.55*h;const g=Math.pow(Math.abs(c),6)*.55+Math.pow(Math.abs(l),6)*.12*Math.pow(Math.abs(c),2);p+=g*e*.32,r.setXYZ(a,c*n,p,-l*t)}return o.computeVertexNormals(),o}function Tf(){const n=document.createElement("canvas");n.width=128,n.height=128;const t=n.getContext("2d");t.fillStyle="#555c66",t.fillRect(0,0,128,128);for(let i=0;i<128;i+=16){const s=t.createLinearGradient(i,0,i+16,0);s.addColorStop(0,"#3a4048"),s.addColorStop(.5,"#6b737e"),s.addColorStop(1,"#3a4048"),t.fillStyle=s,t.fillRect(i+1,0,14,128)}const e=new Jn(n);return e.colorSpace=$e,e.wrapS=e.wrapT=Xr,e.repeat.set(6,3),e}function UM(){const n=document.createElement("canvas");n.width=256,n.height=96;const t=n.getContext("2d");t.fillStyle=Yp,t.fillRect(0,0,256,96),t.fillStyle=wf,t.fillRect(0,0,256,7),t.fillRect(0,89,256,7);for(const i of[0,62,125,188,250])t.fillRect(i,0,7,96);for(const i of[72,135,198]){t.fillStyle="#fbf4dc",t.fillRect(i,14,44,70),t.strokeStyle="#9a6a42",t.lineWidth=2,t.strokeRect(i,14,44,70),t.lineWidth=1.2;for(let s=i+7;s<i+44;s+=7.3)t.beginPath(),t.moveTo(s,14),t.lineTo(s,84),t.stroke();for(let s=22;s<84;s+=9)t.beginPath(),t.moveTo(i,s),t.lineTo(i+44,s),t.stroke()}const e=new Jn(n);return e.colorSpace=$e,e}function NM(){const n=document.createElement("canvas");n.width=256,n.height=96;const t=n.getContext("2d");t.fillStyle="#000000",t.fillRect(0,0,256,96),t.fillStyle="#ffffff";for(const i of[72,135,198])t.fillRect(i+2,16,40,66);const e=new Jn(n);return e.colorSpace=$e,e}function zM(n){const t=new it;t.name="houses";const e=n.houses.length,i=Oh*2-3,s=kh*2-3,o=ne("#ffffff",{map:UM(),emissiveMap:NM(),emissive:"#ffb347",emissiveIntensity:0}),r=new sn(new xt(i+1.4,.9,s+1.4).translate(0,.45,0),ne(Ef),e),a=new sn(new xt(i,2.6,s).translate(0,.9+1.3,0),o,e),c=ne("#ffffff",{map:Tf(),side:qe}),l=new sn(Lc(Oh+.6,kh+.8,3.1).translate(0,3.35,0),c,e),h=new sn(new xt(i-1,.45,.6).translate(0,3.35+3,0),ne("#2f343b"),e),u=new sn(new wt(.2,.22,2.6,8).translate(0,.9+1.3,0),ne(wf),e*4),p=new Me,f=new Me,g=new Kt,v=["#ffffff","#f4efe6","#ece6da"];n.houses.forEach((m,d)=>{const y=_i(m.x,m.z)-.1;p.makeRotationY(m.facing===1?0:Math.PI).setPosition(m.x,y,m.z),r.setMatrixAt(d,p),a.setMatrixAt(d,p),a.setColorAt(d,g.set(v[m.tint])),l.setMatrixAt(d,p),l.setColorAt(d,g.set(m.tint===1?"#e2e6ea":"#ffffff")),h.setMatrixAt(d,p),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([M,x],E)=>{f.makeTranslation(M*(i/2+.5),0,x*(s/2+.5)),u.setMatrixAt(d*4+E,p.clone().multiply(f))})});for(const m of[r,a,l,h,u])m.castShadow=!0,m.receiveShadow=!0,t.add(m);return{group:t,windows:o}}function FM(n){const t=new it,e=n.walls.length,i=new sn(new xt(1,1.25,1).translate(0,.62,0),ne("#d9cfbc"),e),s=new sn(new xt(1,.3,1).translate(0,1.38,0),ne(IM),e),o=new Me;n.walls.forEach((r,a)=>{const c=Math.min(_i(r.x-r.hx,r.z),_i(r.x+r.hx,r.z),_i(r.x,r.z))-.15;o.makeScale(r.hx*2,1,Math.max(.5,r.hz*2)).setPosition(r.x,c,r.z),i.setMatrixAt(a,o),o.makeScale(r.hx*2+.3,1,Math.max(.5,r.hz*2)+.5).setPosition(r.x,c,r.z),s.setMatrixAt(a,o)});for(const r of[i,s])r.castShadow=!0,r.receiveShadow=!0,t.add(r);return t}function OM(n){const t=new it,e=_i(n.gate.x,n.gate.z),i=ne(wf);for(const c of[-1,1]){const l=Ce(new xt(.6,4.4,.6),i);l.position.set(c*(n.gate.opening+.3),2.2,0);const h=Ce(new xt(n.gate.width-n.gate.opening-.6,2.8,2),ne(Yp));h.position.set(c*((n.gate.width+n.gate.opening)/2+.3),1.4,0);const u=Ce(new xt(n.gate.opening-.3,3.2,.15),ne("#9b6b43"));u.position.set(c*(n.gate.opening+.25),1.6,1.2),u.rotation.y=c*1.4,u.position.x=c*(n.gate.opening+.05)-c*.1,t.add(l,h,u)}const s=Ce(new xt(n.gate.opening*2+1.6,.5,.7),i);s.position.y=4.2;const o=Ce(Lc(n.gate.width+1.2,2.4,1.9),ne("#ffffff",{map:Tf(),side:qe}));o.position.y=4.45;const r=Ce(new xt(2.4,.8,.12),ne("#1f2a44"));r.position.set(0,3.55,.42);const a=new re(new ln(2.2,.7),new rn({map:kM("한옥 마을","#fcd34d","#1f2a44"),transparent:!0}));return a.position.set(0,3.55,.49),t.add(s,o,r,a),Ht(t),t.name="gate",t.position.set(n.gate.x,e-.05,n.gate.z),t}function kM(n,t,e){const i=document.createElement("canvas");i.width=256,i.height=80;const s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,80),s.fillStyle=t,s.font='700 44px Pretendard, "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,42);const o=new Jn(i);return o.colorSpace=$e,o}function BM(n){const t=new it,e=n.pavilion,i=_i(e.x,e.z),s=Ce(new xt(e.hx*2,.4,e.hz*2),ne("#a87b52"));s.position.y=1;const o=Ce(new xt(e.hx*2+.6,.8,e.hz*2+.6),ne(Ef));o.position.y=.4,t.add(s,o);for(const l of[-1,1]){for(const u of[-1,1]){const p=Ce(new wt(.25,.28,3.4,10),ne("#b4432f"));p.position.set(l*(e.hx-.5),2.9,u*(e.hz-.5)),t.add(p)}const h=Ce(new xt(.15,.6,e.hz*2-1),ne("#b4432f"));h.position.set(l*(e.hx-.5),1.5,0),t.add(h)}const r=Ce(new xt(e.hx*2,.4,e.hz*2),ne("#2f6b5e"));r.position.y=4.6;const a=Ce(Lc(e.hx+1.8,e.hz+1.8,2.8),ne("#ffffff",{map:Tf(),side:qe}));a.position.y=4.8;const c=Ce(new jt(.4,10,8),ne("#2f343b"));return c.position.y=7.6,t.add(r,a,c),Ht(t),t.name="pavilion",t.position.set(e.x,i-.05,e.z),t}function HM(){const n=new it,t=new re(new Ri(1,40).rotateX(-Math.PI/2),new hr({color:"#5fb2c2",shininess:90,specular:"#ffffff",transparent:!0,opacity:.88}));t.scale.set(ze.rx+.2,1,ze.rz+.2),t.position.set(ze.x,_i(ze.x+ze.rx+2,ze.z)-.35,ze.z),t.receiveShadow=!0,n.add(t);const e=new Ri(.8,10).rotateX(-Math.PI/2),i=ne("#3f9b4f",{side:qe}),s=ne("#f9a8d4"),o=[];for(let a=0;a<16;a++){const c=a*2.4,l=.35+a*37%10/16,h=ze.x+Math.cos(c)*ze.rx*l*.85,u=ze.z+Math.sin(c)*ze.rz*l*.85;if(Ic(h,u)<1.2)continue;const p=new re(e,i);if(p.position.set(h,t.position.y+.03,u),p.scale.setScalar(.7+a%3*.25),n.add(p),a%3===0){const f=new re(new uo(.32,0),s);f.position.set(h,t.position.y+.3,u),o.push(f),n.add(f)}}const r=new re(new Wn(3.2,.5,6,18,Math.PI),ne("#d6cdbb"));return r.scale.set(1,.55,2.6),r.position.set(ze.x,t.position.y-.1,ze.z),r.castShadow=!0,n.add(r),Ht(n,{keep:o}),n.update=a=>o.forEach((c,l)=>c.position.y=t.position.y+.3+Math.sin(a*1.5+l)*.04),n}function VM(n){const t=new it,e=new jt(.55,12,10),i=new wt(.32,.4,.14,12),s=ne("#6b3f22"),o=ne("#4a2a16");for(const r of n.jars){const a=_i(r.x,r.z),c=Ce(new xt(r.hx*2,.35,r.hz*2),ne(Ef));c.position.set(r.x,a+.1,r.z),t.add(c);for(let l=0;l<5;l++){const h=[1,.8,1.15,.7,.9][l],u=r.x-r.hx+.6+l%3*((r.hx*2-1.2)/2),p=r.z+(l<3?-.5:.55),f=Ce(e,s);f.scale.set(h,h*1.1,h),f.position.set(u,a+.3+.55*h,p);const g=Ce(i,o);g.scale.setScalar(h),g.position.set(u,a+.3+1.15*h,p),t.add(f,g)}}return Ht(t)}function GM(n){const t=new it,e=[];for(const i of n.sotdae){const s=_i(i.x,i.z),o=6+(i.x*7+i.z)%3,r=Ce(new wt(.1,.14,o,6),ne("#9a7b5c"));r.position.set(i.x,s+o/2,i.z);const a=new it,c=Ce(new eo(.18,.5,4,8).rotateX(Math.PI/2),ne("#c9a77c")),l=Ce(new jt(.17,8,6),ne("#c9a77c"));l.position.set(0,.12,.42);const h=Ce(new Je(.06,.2,5).rotateX(Math.PI/2),ne("#e9b949"));h.position.set(0,.1,.6),a.add(c,l,h),a.position.set(i.x,s+o+.15,i.z),a.rotation.y=i.x*3%6.28,e.push(Ht(a)),t.add(r,a)}return Ht(t,{keep:e}),t.update=i=>e.forEach((s,o)=>s.rotation.z=Math.sin(i*.8+o)*.05),t}function WM(n){const t=new it,e=_i(n.bigTree.x,n.bigTree.z),i=Ce(new wt(.7,1.1,5,8),ne("#7a5a3f"));i.position.y=2.5,t.add(i);const s=ne("#5f9f55",{flatShading:!0});s.name="big-tree-leaf";for(const[r,a,c,l]of[[0,7,0,4.2],[2.6,6,1.2,2.8],[-2.4,6.3,-1,3],[.6,8.6,-1.4,2.6],[-1,6,2.4,2.4]]){const h=Ce(new uo(l,1),s);h.position.set(r,a,c),t.add(h)}const o=Ce(new Wn(1.15,.08,5,18).rotateX(Math.PI/2),ne("#f5e7c6"));return o.position.y=2.2,t.add(o),Ht(t),t.position.set(n.bigTree.x,e-.1,n.bigTree.z),t}function XM(n){const t=new it,e=new Me,i=new cs,s=new F,o=new F,r=new F(0,1,0),a=new sn(new wt(.18,.3,3.4,6).translate(0,1.7,0),ne("#a4573a"),n.pines.length),c=[new sn(new Je(1.9,1.3,7).translate(.4,3.1,0),ne("#3d7a4a",{flatShading:!0}),n.pines.length),new sn(new Je(1.5,1.2,7).translate(-.3,4,.2),ne("#468a52",{flatShading:!0}),n.pines.length),new sn(new Je(1,1.1,7).translate(.1,4.8,0),ne("#52985c",{flatShading:!0}),n.pines.length)];n.pines.forEach((f,g)=>{i.setFromAxisAngle(r,(f.x*11+f.z*5)%6.28),e.compose(o.set(f.x,f.y-.1,f.z),i,s.setScalar(f.scale)),a.setMatrixAt(g,e);for(const v of c)v.setMatrixAt(g,e)});const l=n.cherries,h=new sn(new wt(.16,.24,2,6).translate(0,1,0),ne("#6e4b3a"),l.length),u=new sn(new uo(1.6,1).translate(0,2.9,0),ne("#ffffff",{flatShading:!0}),l.length*2),p=new Kt;l.forEach((f,g)=>{i.setFromAxisAngle(r,f.z*3%6.28),e.compose(o.set(f.x,f.y-.1,f.z),i,s.setScalar(f.scale)),h.setMatrixAt(g,e),u.setMatrixAt(g*2,e),u.setColorAt(g*2,p.set("#f9c5d8")),e.compose(o.set(f.x+.9*f.scale,f.y+.5,f.z+.4),i,s.setScalar(f.scale*.65)),u.setMatrixAt(g*2+1,e),u.setColorAt(g*2+1,p.set("#fbd7e4"))});for(const f of[a,...c,h,u])f.castShadow=!0,f.receiveShadow=!0,t.add(f);return t}function $M(n){const t=new it,e=[],i=[],s=mo(),o=new wt(.1,.13,3.2,6),r=new xt(.9,.1,.1),a=new wt(.36,.36,.42,10),c=new wt(.36,.3,.4,10),l=[],h=new it;for(const u of n.lanterns){const p=new it,f=_i(u.x,u.z),g=Ce(o,ne("#6b4a32"));g.position.y=1.6;const v=Ce(r,ne("#6b4a32"));v.position.set(.4,3.1,0);const m=new it,d=ne("#d33a2c",{emissive:"#ff5a3c",emissiveIntensity:0}),y=ne("#2f5bb7",{emissive:"#5b8cff",emissiveIntensity:0});e.push(d,y);const M=Ce(a,d,!1);M.position.y=.2;const x=Ce(c,y,!1);x.position.y=-.2;const E=Ce(new Je(.08,.35,5),ne("#f59e0b"),!1);E.position.y=-.58,E.rotation.x=Math.PI,m.add(M,x,E),m.position.set(.8,2.6,0);const w=new fo(new Ls({map:s,color:"#ffb36b",transparent:!0,opacity:0,depthWrite:!1,blending:ki}));w.scale.setScalar(4.5),w.position.set(.8,2.6,0),w.visible=!1,i.push(w),p.add(m,w),p.position.set(u.x,f-.05,u.z),p.rotation.y=u.x>0?0:Math.PI,l.push(m);const T=new it;T.add(g,v),T.position.copy(p.position),T.rotation.copy(p.rotation),h.add(T),t.add(p)}return t.add(Ht(h)),t.update=u=>l.forEach((p,f)=>p.rotation.z=Math.sin(u*1.2+f)*.06),{group:t,mats:e,glows:i}}function mo(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Jn(n)}function qM(){const n=new it,t=Zt.z1-Zt.z0,e=40,i=new ln(Zt.half*2,t,2,e);i.rotateX(-Math.PI/2);const s=i.attributes.position;for(let h=0;h<s.count;h++){const u=s.getZ(h)+Zt.z0+t/2;s.setXYZ(h,s.getX(h)+Zt.x,Lr(u)+.02,u)}i.computeVertexNormals();const o=(()=>{const h=document.createElement("canvas");h.width=64,h.height=64;const u=h.getContext("2d");u.fillStyle="#d8cfbf",u.fillRect(0,0,64,64),u.strokeStyle="#b9ae99",u.lineWidth=2;for(let f=0;f<=64;f+=16)u.beginPath(),u.moveTo(0,f),u.lineTo(64,f),u.stroke();u.beginPath(),u.moveTo(32,0),u.lineTo(32,64),u.stroke();const p=new Jn(u.canvas);return p.colorSpace=$e,p.wrapS=p.wrapT=Xr,p.repeat.set(3,40),p})(),r=new re(i,ne("#ffffff",{map:o}));r.receiveShadow=!0,r.name="bridge-deck",n.add(r);const a=i.clone();a.translate(0,-.9,0),n.add(new re(a,ne("#a99f8d",{side:qe})));const c=ne("#cfc5b2"),l=ne("#8c8170");for(const h of[-1,1])for(let u=0;u<e;u++){const p=Zt.z0+u/e*t,f=Zt.z0+(u+1)/e*t,g=Lr(p),v=Lr(f),m=Ce(new xt(.5,.9,f-p+.05),c);if(m.position.set(Zt.x+h*(Zt.half-.25),(g+v)/2+.45,(p+f)/2),m.rotation.x=-Math.atan2(v-g,f-p),n.add(m),u%4===0){const d=Ce(new xt(.75,1.5,.75),l);d.position.set(Zt.x+h*(Zt.half-.25),g+.75,p),n.add(d)}}for(let h=1;h<8;h++){const u=Zt.z0+h/8*t,p=Lr(u)-.9,f=p+4,g=Ce(new xt(Zt.half*1.6,f,2.2),ne("#b7ad9a"));g.position.set(Zt.x,p-f/2,u),n.add(g)}return Ht(n,{keep:[r]})}function YM(){const n=new it,t=[],e=[[-28,455,.4,"#c2410c"],[-36,480,-.3,"#0e7490"],[30,470,2.6,"#a16207"],[44,448,2.9,"#be123c"],[-52,500,.9,"#4d7c0f"]];for(const[i,s,o,r]of e){const a=new it,c=Ce(new wt(1.2,.8,5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),ne(r));c.rotation.z=Math.PI,c.scale.set(1,.7,1);const l=Ce(new xt(2,.15,.6),ne("#e7d3b0"));l.position.y=.05;const h=Ce(new wt(.06,.06,3,5),ne("#6b4a32"));h.position.y=1.5;const u=Ce(new ln(1.4,2),ne("#fdf6e3",{side:qe}));u.position.set(0,1.8,.7),u.rotation.y=Math.PI/2,a.add(c,l,h,u),Ht(a),a.position.set(i,ke+.1,s),a.rotation.y=o,t.push(a),n.add(a)}return n.update=i=>t.forEach((s,o)=>{s.position.y=ke+.1+Math.sin(i*1.3+o*1.7)*.12,s.rotation.z=Math.sin(i*1.1+o)*.05}),n}function jM(n,t){const e=new it;e.name="village";const i=DM(n,t.anisotropy,t.lowPower),s=zM(n),o=$M(n),r=HM(),a=GM(n),c=YM();e.add(i,s.group,FM(n),OM(n),BM(n),r,VM(n),a,WM(n),XM(n),o.group,qM(),c);const l=n.lanterns.map(()=>!1);let h=0;const u=p=>{const f=l[p]?.4+h*1.6:0;o.mats[p*2].emissiveIntensity=f,o.mats[p*2+1].emissiveIntensity=f*.8,o.glows[p].material.opacity=l[p]?h*.85:0,o.glows[p].visible=o.glows[p].material.opacity>.01};return{group:e,ground:i,animated:[r,a,c,o.group],setNight(p){h=p,s.windows.emissiveIntensity=p*1.2,l.forEach((f,g)=>u(g))},setLantern(p,f){l[p]=f,u(p)}}}const jp={hanbok:{top:"#fde68a",bottom:"#f472b6",accent:"#ef4444",skin:"#ffe4cf",hair:"#2b2118"},robot:{top:"#fafafa",bottom:"#d4d4d8",accent:"#4f46e5",skin:"#fafafa",hair:"#1e1b4b"},cat:{top:"#60a5fa",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#fdba74",hair:"#fdba74"}},Vn=[{kind:"hanbok",palette:{top:"#bbf7d0",bottom:"#1d4ed8",accent:"#7c3aed",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"hanbok",palette:{top:"#fbcfe8",bottom:"#7c3aed",accent:"#f59e0b",skin:"#f9d7bf",hair:"#3f2d20"}},{kind:"hanbok",palette:{top:"#ffffff",bottom:"#94a3b8",accent:"#0ea5e9",skin:"#f6d2b8",hair:"#d4d4d8"}},{kind:"cat",palette:{top:"#fca5a5",bottom:"#7f1d1d",accent:"#fef3c7",skin:"#e5e7eb",hair:"#e5e7eb"}},{kind:"cat",palette:{top:"#a7f3d0",bottom:"#065f46",accent:"#fde68a",skin:"#57534e",hair:"#57534e"}},{kind:"hanbok",palette:{top:"#fed7aa",bottom:"#15803d",accent:"#dc2626",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"robot",palette:{top:"#e0f2fe",bottom:"#bae6fd",accent:"#0d9488",skin:"#e0f2fe",hair:"#134e4a"}}],Qo={x:0,z:0,far:1/0};function Zp(n){const t=n.matrixWorld.elements;return Math.hypot(t[12]-Qo.x,t[14]-Qo.z)>Qo.far}const Pd=new Map;function Kp(n,t={}){const e=n+JSON.stringify(t);let i=Pd.get(e);return i||(i=new Be({color:n,...t}),Pd.set(e,i)),i}function Re(n,t,e=0,i=0,s=0,o){const r=new re(n,Kp(t,o));return r.position.set(e,i,s),r.castShadow=!0,r}const ZM=1.72,Mn=.62;function Id(n,t="#1f1a17",e="#fda4af"){for(const s of[-1,1]){const o=Re(new jt(.09,10,8),t,s*.21,.04,Mn-.06);o.scale.set(1,1.25,.6);const r=Re(new jt(.03,6,5),"#ffffff",s*.21+.03,.08,Mn-.01),a=Re(new jt(.09,10,6),e,s*.36,-.12,Mn-.14);a.scale.set(1.3,.7,.4),n.add(o,r,a)}const i=Re(new Wn(.06,.018,5,10,Math.PI),"#7c2d12",0,-.14,Mn-.03);i.rotation.z=Math.PI,n.add(i)}function Kn(n,t=jp[n]){const e=new it;e.kind=n;const i=new it,s=new it;s.position.y=ZM;const o=Re(new eo(.36,.28,6,14),t.top,0,.98,0);i.add(o);const r=[-.17,.17].map(p=>{const f=new it;f.add(Re(new eo(.12,.2,4,8),t.bottom,0,-.2,0));const g=Re(new jt(.15,10,8),n==="robot"?t.accent:"#3f3f46",0,-.4,.05);return g.scale.set(1,.6,1.35),f.add(g),f.position.set(p,.62,0),f}),a=[-1,1].map(p=>{const f=new it;return f.add(Re(new eo(.1,.26,4,8),t.top,0,-.2,0)),f.add(Re(new jt(.11,8,6),t.skin,0,-.42,0)),f.position.set(p*.44,1.18,0),f});if(n==="hanbok"){const p=Re(new wt(.3,.55,.62,16),t.bottom,0,.62,0);i.add(p);const f=Re(new xt(.08,.34,.05),t.accent,.1,.98,.37);f.rotation.z=.25,i.add(f);const g=["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7"];a.forEach(x=>{g.forEach((E,w)=>x.add(Re(new wt(.112,.112,.055,10),E,0,-.08-w*.055,0)))});const v=Re(new jt(Mn,22,18),t.skin),m=Re(new jt(Mn+.03,22,14,0,Math.PI*2,0,Math.PI*.55),t.hair);m.rotation.x=-.25;const d=Re(new jt(Mn+.035,18,8,-Math.PI*.42,Math.PI*.84,Math.PI*.18,Math.PI*.18),t.hair),y=Re(new eo(.1,.4,4,8),t.hair,0,-.35,-.55);y.rotation.x=.4;const M=Re(new xt(.22,.1,.04),t.accent,0,-.62,-.66);s.add(v,m,d,y,M),Id(s)}else if(n==="robot"){const p=Re(new wt(.38,.38,.12,16),t.accent,0,.88,0),f=Re(new xt(.5,.45,.24),t.accent,0,1.05,-.42);i.add(p,f);const g=Re(new jt(Mn,22,18),t.skin),v=Re(new jt(Mn-.04,22,12,-Math.PI/2.4,Math.PI/1.2,Math.PI/3.4,Math.PI/3),t.hair);v.position.z=.08;const m=Kp("#a5b4fc",{emissive:"#818cf8",emissiveIntensity:.9});for(const M of[-1,1]){const x=new re(new jt(.09,10,8),m);x.position.set(M*.2,.04,Mn-.02),x.scale.set(1,1.3,.5),s.add(x)}const d=Re(new wt(.03,.03,.4,6),"#71717a",0,Mn+.15,0),y=Re(new jt(.1,10,8),t.accent,0,Mn+.38,0,{emissive:t.accent,emissiveIntensity:.6});y.name="bulb";for(const M of[-1,1])s.add(Re(new wt(.12,.12,.1,12).rotateZ(Math.PI/2),t.accent,M*(Mn+.02),0,0));s.add(g,v,d,y)}else{const p=Re(new wt(.38,.4,.42,14),t.bottom,0,1,0),f=Re(new xt(.46,.36,.3),"#b45309",0,1.02,-.44),g=Re(new xt(.06,.8,.06),"#78350f",.1,1.05,.36);g.rotation.z=.6;const v=Re(new Wn(.28,.07,6,12,Math.PI*1.2),t.skin,0,.75,-.42);v.rotation.y=Math.PI/2,v.name="tail",i.add(p,f,g,v);const m=Re(new jt(Mn,22,18),t.skin);m.scale.set(1.06,.95,1);const d=Re(new jt(.2,12,10),"#ffffff",0,-.16,Mn-.12);d.scale.set(1.3,.8,.8);const y=Re(new jt(.05,8,6),"#f472b6",0,-.09,Mn+.02);for(const E of[-1,1]){const w=Re(new Je(.18,.32,4),t.skin,E*.36,Mn-.02,0);w.rotation.z=-E*.35;const T=Re(new Je(.1,.2,4),"#fda4af",E*.36,Mn-.04,.07);T.rotation.z=-E*.35,s.add(w,T)}const M=Re(new jt(Mn+.03,20,10,0,Math.PI*2,0,Math.PI*.32),t.top),x=Re(new wt(.34,.34,.04,16,1,!1,-Math.PI/2,Math.PI),t.top,0,.44,.32);s.add(m,d,y,M,x),Id(s,"#1f1a17","#fecdd3")}const c=s.getObjectByName("bulb"),l=i.getObjectByName("tail"),h=`${n}|${Object.values(t).join()}`;Ht(i,{keep:l?[l]:[],key:`${h}|body`}),Ht(s,{keep:c?[c]:[],key:`${h}|head`}),r.forEach(p=>Ht(p,{key:`${h}|leg`})),a.forEach(p=>Ht(p,{key:`${h}|arm`})),i.add(s),e.head=s;const u=new it;return u.add(i,...r,...a),e.add(u),e.animate=(p,f)=>{if(u.visible=!Zp(e),!u.visible)return;const g=Math.min(1,f.speed/9),v=7+f.speed*.5;let m=f.grounded?Math.sin(p*v)*.75*g:.4,d=-m*.8,y=m*.8,M=0,x=0,E=f.grounded?Math.abs(Math.sin(p*v))*.1*g:0,w=0;f.riding?(m=0,r[0].rotation.x=r[1].rotation.x=-.25,d=y=-1.1,E=Math.sin(p*18)*.015*Math.min(1,f.speed/10)):(r[0].rotation.x=m,r[1].rotation.x=-m),f.emote===1&&f.speed<.5?(y=Math.PI*.95,x=-.35+Math.sin(p*10)*.35):f.emote===2&&f.speed<.5?(w=p*5,d=Math.PI*.85+Math.sin(p*8)*.3,y=Math.PI*.85-Math.sin(p*8)*.3,E=Math.abs(Math.sin(p*8))*.25):f.speed<.3&&f.grounded&&!f.riding&&(s.rotation.y=Math.sin(p*.7)*.35,E=Math.sin(p*2.2)*.025),(f.speed>=.3||f.emote)&&(s.rotation.y*=.85),a[0].rotation.x=d,a[1].rotation.x=y,a[0].rotation.z=M,a[1].rotation.z=x,i.position.y=E,u.rotation.y=w,s.rotation.z=f.grounded?Math.sin(p*v*.5)*.05*g:0;const T=f.landed<.18?Math.sin(f.landed/.18*Math.PI)*.22:0,I=f.grounded?0:.08;e.scale.set(1+T*.6,1-T+I,1+T*.6),c&&c.scale.setScalar(1+Math.sin(p*5)*.15),l&&(l.rotation.z=Math.sin(p*3)*.3)},e}const Pi={max:30,accel:20,brake:42,drag:1.4,turn:2.3,radius:1.05,maxSlope:.9,reach:3.2};function KM(n,t,e,i=0){return{id:n,x:t,z:e,y:Vt(t,e),heading:i,speed:0,bumped:!1}}function JM(n,t,e,i){const s={...n,bumped:!1},o=Math.max(-1,Math.min(1,t.throttle));o>0?s.speed=s.speed<0?Ul(s.speed,0,Pi.brake*e):Math.min(Pi.max,s.speed+Pi.accel*o*e):o<0?s.speed=s.speed>0?Ul(s.speed,0,Pi.brake*e):Math.max(-7,s.speed+Pi.accel*.6*o*e):s.speed=Ul(s.speed,0,(Pi.drag+Math.abs(s.speed)*.05)*e*4);const r=Math.min(1,Math.abs(s.speed)/6)*Math.sign(s.speed);s.heading-=Math.max(-1,Math.min(1,t.steer))*Pi.turn*r*e;const a=Math.sin(s.heading)*s.speed*e,c=Math.cos(s.heading)*s.speed*e,l=(h,u)=>{if(no(h,u,i,Pi.radius))return!1;const p=Math.hypot(h-s.x,u-s.z),f=Vt(h,u)-Vt(s.x,s.z);return!(p>0&&f/p>Pi.maxSlope)};return(a!==0||c!==0)&&(l(s.x+a,s.z+c)?(s.x+=a,s.z+=c):Math.abs(a)>Math.abs(c)*.35&&l(s.x+a,s.z)?(s.x+=a,s.speed*=.9):Math.abs(c)>Math.abs(a)*.35&&l(s.x,s.z+c)?(s.z+=c,s.speed*=.9):(s.speed*=-.25,s.bumped=!0)),s.y=Vt(s.x,s.z),s}function Ul(n,t,e){return n>t?Math.max(t,n-e):Math.min(t,n+e)}function QM(n,t,e,i=Pi.reach){let s=null,o=i;for(const r of n){const a=Math.hypot(r.x-t,r.z-e);a<o&&(s=r,o=a)}return s}function tS(n,t){const e=Math.cos(n.heading),i=-Math.sin(n.heading);return[[n.x+e*1.8,n.z+i*1.8],[n.x-e*1.8,n.z-i*1.8],[n.x-Math.sin(n.heading)*2.2,n.z-Math.cos(n.heading)*2.2]].find(([o,r])=>!no(o,r,t))??[n.x,n.z]}const eS=[[-7,30,0],[-64,44,Math.PI/2],[44,-26,-Math.PI/2],[-10,560,Math.PI]],Br=30,nS=1.7;function iS(n,t,e=20261218){const i=Cc(e+101),s=[];for(let c=0;c<6;c++){const l=c/6*Math.PI*2+.3;s.push([Math.cos(l)*(zi-3),Math.sin(l)*(zi-3)])}for(const c of Ie){const[l,h]=c.door;s.push([l*.55,h*.55])}for(const c of[120,220,330])s.push([2.5,c]);for(const c of[.3,.55,.8])s.push([0,Zt.z0+(Zt.z1-Zt.z0)*c]);const o=Ie.find(c=>c.key==="map");s.push([o.door[0]-6,o.door[1]+6]);for(const c of n.lanes)for(const l of[.2,.5,.85])s.push([c.a[0]+(c.b[0]-c.a[0])*l+1.5,c.a[1]+(c.b[1]-c.a[1])*l+1.5]);s.push([pn.x-6,pn.z-2]),s.push([n.yard.x-6,n.yard.z+6]);const r=[],a=(c,l)=>r.every(h=>Math.hypot(h.x-c,h.z-l)>6);for(const[c,l]of s){if(r.length>=Br)break;for(let h=0;h<24;h++){const u=h===0?0:1+h*.4,p=i()*Math.PI*2,f=c+Math.cos(p)*u,g=l+Math.sin(p)*u;if(t(f,g)&&a(f,g)){r.push({x:f,z:g});break}}}for(let c=0;r.length<Br&&c<4e3;c++){const l=c%3===0,h=i()*Math.PI*2,u=l?40+i()*100:150+i()*260,p=(l?On.x:0)+Math.cos(h)*u,f=(l?On.z:0)+Math.sin(h)*u;Hp(p,f)>6&&t(p,f)&&a(p,f)&&r.push({x:p,z:f})}return r}function sS(n,t,e,i){const s=[];return n.forEach((o,r)=>{!t.has(r)&&Math.hypot(o.x-e,o.z-i)<nS&&s.push(r)}),s}const Ld=Ie.find(n=>n.key==="api"),Dd=Ie.find(n=>n.key==="qa"),oS=Ie.find(n=>n.key==="map"),rS=oS.door,Jp=[[-120,20],[140,110],[-40,390],[88,640],[-70,718]],oi=[{key:"delivery",emoji:"📦",title:"타일 배달",start:[Ld.door[0]+9,Ld.door[1]-2],brief:"타일 공장에서 지도 타일 상자를 받아 언덕 위 전망대까지 배달해요. 스쿠터를 타면 빨라요!",stars:[40,60],limit:90},{key:"errors",emoji:"🧩",title:"꼬인 도형 찾기",start:[Dd.door[0]+9,Dd.door[1]+1],brief:"섬 곳곳에 숨은 주황색 꼬인 도형 5개를 찾아 고쳐 주세요. 미니맵에 가장 가까운 곳이 보여요.",stars:[150,260]},{key:"lanterns",emoji:"🏮",title:"청사초롱 켜기",start:[6,546],brief:"해가 지면 한옥 마을에 청사초롱 8개를 켜 주세요. 등 가까이 가면 켜져요.",stars:[60,100]}],aS=3,cS=2.6;function lS(n,t){return{key:n,startedAt:t,done:new Set}}function Qp(n,t){return n==="delivery"?[rS]:n==="errors"?Jp:t.lanterns.map(e=>[e.x,e.z])}function hS(n,t){return t<=n.stars[0]?3:t<=n.stars[1]?2:1}function fS(n,t,e,i,s){const o=oi.find(l=>l.key===n.key),r=s-n.startedAt;if(o.limit&&r>o.limit)return{kind:"fail",key:n.key,reason:"시간이 다 됐어요"};const a=Qp(n.key,t);let c=!1;return a.forEach(([l,h],u)=>{!n.done.has(u)&&Math.hypot(l-e,h-i)<(n.key==="delivery"?5:cS)&&(n.done.add(u),c=!0)}),n.done.size>=a.length?{kind:"success",key:n.key,seconds:r,stars:hS(o,r)}:c?{kind:"progress",key:n.key,done:n.done.size,total:a.length}:null}function Ud(n,t,e,i){let s=null,o=1/0;return Qp(n.key,t).forEach((r,a)=>{if(n.done.has(a))return;const c=Math.hypot(r[0]-e,r[1]-i);c<o&&(s=r,o=c)}),s}function uS(n,t){return oi.find(e=>Math.hypot(e.start[0]-n,e.start[1]-t)<aS)??null}const pi=360;function Nl(n){const t=(n/pi%1+1)%1,e=-Math.cos(t*Math.PI*2),i=Math.min(1,Math.max(0,(e+.15)/.75)),s=Math.min(1,Math.max(0,(.1-e)/.35)),o=Math.max(0,1-Math.abs(e-.05)/.3);return{phase:t,sun:i,night:s,dusk:o}}const dS=pi*.36;function pS(n){const t=pi*.8,i=Math.floor(n/pi)*pi+t;return i>n?i:i+pi}function xi(n,t={}){return new Be({color:n,...t})}function In(n,t,e=!0){const i=new re(n,t);return i.castShadow=e,i.receiveShadow=!0,i}function mS(n="#4f46e5"){const t=new it,e=xi(n),i=xi("#5eead4"),s=xi("#27272a"),o=In(new xt(.7,.18,2),e);o.position.y=.42;const r=In(new xt(.6,.04,1.5),s);r.position.set(0,.53,-.1);const a=In(new wt(.42,.42,.5,12,1,!0,-Math.PI/2,Math.PI).rotateZ(Math.PI/2),e);a.position.set(0,.36,-.85);const c=new it,l=In(new wt(.07,.08,1.4,8),e);l.position.y=.95,l.rotation.x=-.18;const h=In(new wt(.05,.05,1,8).rotateZ(Math.PI/2),s);h.position.set(0,1.62,.12);const u=xi("#fff7d6",{emissive:"#fff2b3",emissiveIntensity:.2}),p=In(new jt(.14,10,8),u,!1);p.position.set(0,1.25,.2);const f=In(new xt(.55,.35,.4),i);f.position.set(0,1.18,.4),c.add(l,h,p,f),c.position.z=.85;const g=new wt(.3,.3,.2,14).rotateZ(Math.PI/2),v=[.85,-.85].map(y=>{const M=new it;M.add(In(g,s)),M.position.set(0,.3,y);const x=In(new wt(.12,.12,.22,8).rotateZ(Math.PI/2),i);return M.add(x),Ht(M)});Ht(c,{keep:[p]}),c.add(v[0]),v[0].position.set(0,.3,0);const m=new it;m.add(o,r,a),t.add(Ht(m),c,v[1]);const d=new fo(new Ls({map:mo(),color:"#fff1b8",transparent:!0,opacity:0,depthWrite:!1,blending:ki}));return d.scale.setScalar(2.4),d.position.set(0,1.25,1.2),t.add(d),t.setSpeed=(y,M)=>{for(const x of v)x.rotation.x+=y*.05;c.rotation.y=-M*.35,t.rotation.z=-M*Math.min(1,Math.abs(y)/20)*.12},t.setHeadlight=y=>{u.emissiveIntensity=.2+y*1.5,d.material.opacity=y*.9,d.visible=y>.01},t}function gS(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(54,50,6,64,64,64);e.addColorStop(0,"#fff3b0"),e.addColorStop(.6,"#f5c242"),e.addColorStop(1,"#b8860b"),t.fillStyle=e,t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#a16207",t.lineWidth=5,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.lineWidth=4,t.strokeRect(46,46,36,36),t.clearRect(50,50,28,28);for(const[s,o]of[[64,28],[100,64],[64,100],[28,64]])t.fillStyle="#b07d10",t.fillRect(s-5,o-5,10,10);const i=new Jn(n);return i.colorSpace=$e,i}function xS(n){const t=gS(),e=new Be({map:t,alphaTest:.5,side:qe,emissive:"#7a5600",emissiveIntensity:.35}),i=new sn(new ln(1.1,1.1),e,n.length);i.castShadow=!0;const s=new Me,o=new cs,r=new F,a=new F,c=new F(0,1,0),l=n.map(p=>Vt(p.x,p.z)),h=new Map;let u=0;return{mesh:i,update(p,f){const g=p-u;u=p,n.forEach((v,m)=>{let d=1,y=0;if(f.has(m)){const M=h.get(m);M===void 0||M<=0?d=0:(h.set(m,M-g),d=M/.35,y=(1-d)*2.2)}o.setFromAxisAngle(c,p*2.4+m),s.compose(r.set(v.x,l[m]+1.1+Math.sin(p*2+m)*.15+y,v.z),o,a.setScalar(d)),i.setMatrixAt(m,s)}),i.instanceMatrix.needsUpdate=!0},pop(p){h.set(p,.35)}}}function _S(){const n=new it,t=[];for(const e of oi){const i=Vt(...e.start),s=new re(new po(1.6,2.2,32).rotateX(-Math.PI/2),new rn({color:"#facc15",transparent:!0,opacity:.85,depthWrite:!1}));s.position.set(e.start[0],i+.08,e.start[1]);const o=new fo(new Ls({map:vS(e.emoji),transparent:!0,depthWrite:!1}));o.scale.set(2.2,2.2,1),o.position.set(e.start[0],i+3.2,e.start[1]);const r=new re(new wt(1.6,1.6,6,20,1,!0),new rn({color:"#fde68a",transparent:!0,opacity:.18,side:qe,depthWrite:!1}));r.position.set(e.start[0],i+3,e.start[1]),s.add(r),r.position.set(0,3,0),n.add(s,o),t.push({key:e.key,ring:s,badge:o,y:i})}return n.update=(e,i)=>{for(const s of t){const o=i===null;s.ring.visible=s.badge.visible=o,s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.y=s.y+3.2+Math.sin(e*2)*.25}},n}function vS(n){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#facc15",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,64);const i=new Jn(t);return i.colorSpace=$e,i}function yS(){const n=new it,t=new re(new Je(.7,1.4,4).rotateX(Math.PI),new rn({color:"#facc15"})),e=new re(new wt(.5,.5,30,10,1,!0),new rn({color:"#fde047",transparent:!0,opacity:.22,side:qe,depthWrite:!1}));return e.position.y=15,n.add(t,e),n.place=(i,s,o,r)=>{if(n.visible=o,!o)return;const a=Vt(i,s);n.position.set(i,a+4+Math.sin(r*3)*.3,s),t.rotation.y=r*2,e.position.y=11},n}function MS(){const n=new it,t=xi("#f97316",{emissive:"#c2410c",emissiveIntensity:.5,flatShading:!0}),e=xi("#4f46e5",{emissive:"#312e81",emissiveIntensity:.4}),i=new it,s=Jp.map(([o,r])=>{const a=Vt(o,r),c=In(new wt(.08,.1,1.4,6),xi("#71717a"));c.position.set(o,a+.7,r);const l=In(new gf(.45,.16,60,8,2,3),t);l.position.set(o,a+2,r);const h=In(new xt(.8,.8,.8),e);return h.position.set(o,a+2,r),h.visible=!1,i.add(c),n.add(l,h),{knot:l,cube:h,y:a}});return n.add(Ht(i)),n.update=(o,r,a)=>{s.forEach((c,l)=>{const h=r.has(l);c.knot.visible=!h,c.cube.visible=h,c.knot.rotation.set(o*1.7+l,o*2.3,0);const u=a&&!h?1.25+Math.sin(o*6)*.12:1;c.knot.scale.setScalar(u),c.cube.rotation.y=o*.8,c.knot.position.y=c.y+2+Math.sin(o*2+l)*.15})},n}function SS(){const n=new it,t=In(new xt(.75,.55,.75),xi("#d6a565")),e=In(new xt(.77,.08,.2),xi("#4f46e5"));e.position.y=.24;const i=In(new xt(.5,.06,.5),xi("#a5b4fc"));return i.position.y=.31,n.add(t,e,i),Ht(n)}function bS(){const n=new it,t=mo(),e=xi("#fef3c7",{emissive:"#ffd27a",emissiveIntensity:1}),i=[];for(let s=60;s<Zt.z0-4;s+=34)for(const o of[-1,1]){const r=o*8.2,a=Vt(r,s),c=In(new wt(.09,.12,4,6),xi("#3f3f46"));c.position.set(r,a+2,s);const l=In(new jt(.32,10,8),e,!1);l.position.set(r,a+4.1,s);const h=new fo(new Ls({map:t,color:"#ffd27a",transparent:!0,opacity:0,depthWrite:!1,blending:ki}));h.scale.setScalar(5),h.position.copy(l.position),i.push(h),n.add(c,l,h)}return Ht(n),n.setNight=s=>{e.emissiveIntensity=s*1.8;for(const o of i)o.material.opacity=s*.75,o.visible=s>.01},n}const Nd=[0,-8],wS=[18,384],Hr=[[-120,320],[-80,260],[-40,360],[-20,240],[20,300],[60,340],[100,280]],ES=[-100,468],TS=[-100,447],zl=[-60,649],tr=[0,1,2,3,4,5].map(n=>[-76+n*3,640]),AS=[-68,631.5],ic=[-55,634],Bh=[2.5,450],RS=[30,Ti+12.5],CS=[30,Ti+15.5],PS=[Pn.x,412],IS=[Pn.x,Pn.z1+5],ys=[[-12,589],[-7,580],[8,580],[9,599],[-2,600]],Hh=[-9,594.5],t0=[-22,768],qo=[62,784],LS=[Zt.x,470],dc=[0,586],er=[0,545],As=[{key:"creation",no:0,emoji:"✨",title:"처음 이레",motif:"창세기 1장",time:"night",start:Nd,intro:"아무것도 없는 깜깜한 밤. 분수 앞에서 E를 일곱 번 눌러 하루씩 채워 보세요.",outro:"보기에 참 좋았어요. 일곱째 날에는 모두 쉬었어요.",steps:[{targets:[0,1,2,3,4,5,6].map(()=>Nd),reach:3,act:"✨ 다음 날",hint:"분수 앞에서 하루씩 채워요",each:"create",effect:"rest"}]},{key:"noah",no:1,emoji:"🌈",title:"노아의 방주",motif:"창세기 6~9장",time:"any",start:wS,intro:"하늘이 어두워지고 비가 오기 시작해요. 섬 곳곳의 동물을 한 쌍씩 찾아 서쪽 바닷가의 큰 배로 데려가요.",outro:"비가 그치고 하늘에 무지개가 떴어요. 다시는 물로 땅을 덮지 않겠다는 약속이에요.",steps:[{targets:Hr,reach:3.5,hint:"동물을 한 쌍씩 찾아요",each:"gather"},{targets:[TS],reach:4,act:"🚪 방주에 태우기",hint:"서쪽 바닷가의 방주로 데려가요",effect:"rainbow"}]},{key:"sea",no:2,emoji:"🌊",title:"홍해를 건너다",motif:"출애굽기 14장",time:"any",start:[Pn.x,394],intro:"앞은 바다, 뒤로는 쫓아오는 사람들. 바닷가 끝에서 지팡이를 높이 들어 보세요.",outro:"모두 마른 땅을 밟고 건넜어요. 뒤에서 바다가 다시 닫혀요.",steps:[{targets:[PS],reach:3,act:"🪄 지팡이 들기",hint:"바닷가 끝에서 지팡이를 들어요",effect:"sea-open"},{targets:[IS],reach:4,hint:"갈라진 바닷길로 건너편 마을까지",effect:"sea-close"}]},{key:"cana",no:3,emoji:"🫙",title:"가나의 혼인잔치",motif:"요한복음 2장",time:"any",start:[-52,645],intro:"연못가에서 혼례 잔치가 한창인데 마실 것이 떨어졌어요. 연못에서 물을 길어 돌항아리 여섯 개를 채워요.",outro:'잔치를 맡은 이가 놀라요. "가장 좋은 것을 이제야 내놓다니!"',steps:[{targets:[zl],reach:2.6,act:"🪣 물 긷기",hint:"연못에서 물을 길어요",effect:"draw"},{targets:tr.slice(0,2),reach:1.9,act:"🫙 물 붓기",hint:"항아리에 물을 부어요",each:"pour"},{targets:[zl],reach:2.6,act:"🪣 물 긷기",hint:"연못에서 물을 더 길어요",effect:"draw"},{targets:tr.slice(2,4),reach:1.9,act:"🫙 물 붓기",hint:"항아리에 물을 부어요",each:"pour"},{targets:[zl],reach:2.6,act:"🪣 물 긷기",hint:"마지막으로 물을 길어요",effect:"draw"},{targets:tr.slice(4,6),reach:1.9,act:"🫙 물 붓기",hint:"항아리를 가득 채워요",each:"pour",effect:"wine"},{targets:[ic],reach:2.8,act:"🍷 맛보게 하기",hint:"잔치를 맡은 이에게 한 잔 떠다 줘요",effect:"wedding"}]},{key:"bread",no:4,emoji:"🍞",title:"오병이어",motif:"요한복음 6장",time:"any",start:[-6,584],intro:"마당에 배고픈 이웃이 가득해요. 꼬마 별이가 도시락을 내밀어요. 떡 다섯 개와 물고기 두 마리.",outro:"모두 배불리 먹고도 열두 바구니가 남았어요.",steps:[{targets:ys,reach:2.6,act:"🍞 나누기",hint:"돗자리마다 떡과 물고기를 나눠요",each:"share"},{targets:[Hh],reach:3,act:"🧺 남은 것 모으기",hint:"별이에게 돌아가 남은 것을 모아요",effect:"baskets"}]},{key:"samaritan",no:5,emoji:"🫏",title:"선한 사마리아인",motif:"누가복음 10장",time:"dusk",start:[-8,386],intro:"해 질 녘 돌다리 위에 다친 나그네가 쓰러져 있어요. 먼저 지나간 두 사람은 못 본 척 건너갔어요. 나귀와 함께 가 볼까요?",outro:'주막 주인에게 엽전 두 닢을 맡겼어요. "모자라면 돌아올 때 더 갚을게요."',steps:[{targets:[Bh],reach:2.8,act:"🩹 상처 싸매기",hint:"돌다리 위 나그네에게 가요",effect:"bandage"},{targets:[Bh],reach:2.8,act:"🫏 나귀에 태우기",hint:"나그네를 나귀에 태워요",effect:"mount"},{targets:[RS],reach:2.8,act:"🪙 주막에 맡기기",hint:"천천히 걸어 대문 안 주막까지",effect:"inn"}]},{key:"sheep",no:6,emoji:"🐑",title:"잃은 양 한 마리",motif:"누가복음 15장",time:"night",start:[-7,744],intro:"우리에 양이 아흔아홉 마리. 한 마리가 보이지 않아요. 등불을 들고 울음소리를 따라가 보세요.",outro:"한 마리를 찾았어요. 온 마을이 함께 기뻐해요.",steps:[{targets:[qo],reach:3,hidden:!0,hint:"메에 소리가 커지는 쪽으로",effect:"carry"},{targets:[t0],reach:4.5,hint:"양을 안고 우리로 돌아가요",effect:"fold"}]},{key:"home",no:7,emoji:"🏮",title:"돌아온 아들",motif:"누가복음 15장",time:"before-dawn",start:[-3,300],intro:"멀리 떠났던 아들이 집으로 돌아가요. 무슨 말을 해야 할지 몰라 걸음이 무거워요.",outro:"아버지는 아무것도 묻지 않고 잔치를 열었어요.",steps:[{targets:[LS],reach:6,hint:"돌다리를 건너 집으로",effect:"father-run"},{targets:["father"],reach:2.6,hint:"아버지가 달려와요",effect:"embrace"},{targets:[dc],reach:4,hint:"아버지와 함께 마당으로",effect:"feast"}]}],DS=[14.6,598],Yo=[13,592.4],sc=[[15.1,1.5,590.6],[11.2,3,591.2],[13.2,4.6,593.6]],Bo=[26,602.4],io=[[12.5,602.6],[16,602.9],[19.5,602.6],[31.5,602.8]],Vh=[-127.5,668],bs=[-240,668],Gh=[-172,668],Dr=[163,668],US=[235,668],Af=[[410,671.5],[420,664.5],[430,671.5]],e0=[436,668],Ur=[72,680],zn=[{key:"path",at:[-60,727],act:"🌱 길가에 심기",fate:"🐦 단단한 길이라 씨가 묻히지 않아요. 새들이 와서 먹어 버렸어요"},{key:"rock",at:[-36,727],act:"🌱 돌밭에 심기",fate:"🪨 싹은 금방 나지만 흙이 얕아요. 해가 뜨자 말라 버려요"},{key:"good",at:[-60,744],act:"🌱 흙밭에 심기",fate:"🌱 부드럽고 깊은 흙이에요. 천천히, 튼튼하게 자라요"},{key:"thorn",at:[-36,744],act:"🌱 덤불에 심기",fate:"🌿 가시덤불이 함께 자라 싹을 덮어 버려요"}],Vr=zn[2],Wh=4.5,Xh=[[-63,742.5],[-60,746.5],[-57,742.5]],Ho=[-150,402],js=[-150,416],ns=6,nr=[{at:[-165,411],hello:"안녕!"},{at:[-150,422],hello:"Hello!"},{at:[-135,409],hello:"¡Hola!"}],NS=[{x:-150,z:402,hx:4.9,hz:4.9},{x:120,z:382,hx:5.6,hz:3.2}],zS=[120,382],$h=[115,394],pc=[125,394],mc=[[106,400],[109,404],[113,407]],Ui=[{key:"zacchaeus",no:9,emoji:"🌳",title:"삭개오",motif:"누가복음 19장",time:"dusk",extra:!0,start:[15,578],intro:"귀한 손님이 등불 행렬과 함께 마을을 지나간대요. 키 작은 삭개오도 꼭 보고 싶어요.",outro:"가진 것을 나누고, 속여 받은 것은 네 배로 갚았어요. 온 집에 웃음이 돌아왔어요.",steps:[{targets:[DS],reach:2.4,hint:"구경꾼들 뒤로 가 봐요",effect:"blocked"},{targets:[Yo,Yo,Yo],reach:4,act:"🌳 가지 딛고 오르기",hint:"느티나무에 올라가요",each:"climb",effect:"see"},{targets:[Yo],reach:4,act:"👇 내려가기",hint:"행렬이 나무 아래 멈췄어요",effect:"down"},{targets:[Bo],reach:2.8,act:"🚪 집으로 모시기",hint:"손님을 집으로 모셔요",effect:"welcome"},{targets:io,reach:2,act:"🪙 네 배로 갚기",hint:"이웃에게 엽전을 돌려줘요",each:"repay",effect:"fourfold"}]},{key:"water",no:10,emoji:"🌊",title:"물 위를 걷다",motif:"마태복음 14장",time:"night",extra:!0,start:[-116,668],intro:"바람 부는 밤, 배를 타고 호수로 나가요. 저 멀리 물 위에 빛이 보여요.",outro:"바람이 멎고 물결이 잔잔해졌어요. 모두 무사히 뭍으로 돌아왔어요.",steps:[{targets:[Vh],reach:3,act:"⛵ 배에 타기",hint:"서쪽 바닷가의 배로 가요",effect:"sail"},{targets:[bs],reach:4,hint:"불빛을 바라보며 물 위를 걸어요",effect:"calm",zone:"water"},{targets:[Gh],reach:5,act:"⛵ 배에 오르기",hint:"바람이 멎었어요. 함께 배로 돌아가요",effect:"ashore",zone:"water"}]},{key:"jonah",no:11,emoji:"🐋",title:"요나와 큰 물고기",motif:"요나 1~3장",time:"any",extra:!0,start:[150,668],intro:"가라는 곳 말고 반대쪽으로 가는 배를 탔어요. 그런데 하늘이 심상치 않아요.",outro:"도시 사람들이 귀를 기울이고 마음을 돌이켰어요. 멀리 돌아왔지만 늦지 않았어요.",steps:[{targets:[Dr],reach:3,act:"⛵ 배에 타기",hint:"동쪽 바닷가의 배로 가요",effect:"storm"},{targets:[US],reach:2.6,act:"🐋 물고기 입속으로",hint:"폭풍이 몰아쳐요! 뱃머리로 가요",effect:"swallow",zone:"ship"},{targets:Af,reach:2.4,act:"🏮 등불 켜기",hint:"깜깜한 뱃속, 하루에 하나씩 등불을 켜요",each:"lamp",effect:"three-days",zone:"belly"},{targets:[e0],reach:2.8,act:"🙏 마음 돌이키기",hint:"가장 안쪽 빛으로 가요",effect:"spit",zone:"belly"},{targets:[Ur],reach:4,hint:"이번에는 가라는 도시로 걸어가요",effect:"city"}]},{key:"sower",no:12,emoji:"🌱",title:"씨 뿌리는 사람",motif:"마태복음 13장",time:"any",extra:!0,start:[-48,718],intro:"마을 뒤 들판에 네 가지 땅이 있어요. 씨앗을 골고루 뿌리고 어떻게 되는지 지켜보세요.",outro:"좋은 땅에 떨어진 씨는 백 배나 되는 열매를 맺었어요. 마음도 땅과 같대요.",steps:[{targets:zn.map(n=>n.at),reach:Wh,act:"🌱 심기",acts:zn.map(n=>n.act),hint:"네 땅에 씨를 뿌려요",each:"sow",effect:"sown"},{targets:[Vr.at],reach:Wh,act:Vr.act,hidden:!0,wait:6,effect:"field",others:zn.filter(n=>n!==Vr).map(({at:n,act:t})=>({at:n,act:t})),hint:"남은 씨앗 한 줌, 어느 땅에 심을까요?"},{targets:Xh,reach:2.2,act:"🌾 거두기",wait:4.5,hint:"이삭이 누렇게 익으면 거둬요",each:"reap",effect:"harvest"}]},{key:"babel",no:13,emoji:"🧱",title:"바벨탑",motif:"창세기 11장",time:"any",extra:!0,start:[-128,412],intro:"사람들이 모여 하늘에 닿는 탑을 쌓고 있어요. 흔들리는 벽돌이 탑 위에 올 때 E를 눌러 놓아 보세요.",outro:"탑은 멈췄고, 사람들은 온 땅으로 흩어져 저마다의 말로 살아갔어요.",steps:[{targets:Array.from({length:ns},()=>js),reach:3,act:"🧱 벽돌 놓기",hint:"벽돌이 초록빛일 때 놓아요",each:"brick",effect:"babble"},{targets:[nr[0].at],reach:3.2,act:"👋 인사하기",hidden:!0,wait:3.5,effect:"scatter",others:nr.slice(1).map(n=>({at:n.at,act:"👋 인사하기"})),hint:"말이 통하는 이웃을 찾아요"}]},{key:"joseph",no:14,emoji:"🏺",title:"요셉의 창고",motif:"창세기 41~45장",time:"any",extra:!0,start:[120,403],intro:"일곱 해는 풍년, 그다음 일곱 해는 흉년이래요. 해마다 몇 자루를 모을지 저울에서 정하고 종을 쳐 보세요.",outro:"창고 덕분에 모두 배고픈 해를 넘겼어요. 멀어졌던 형제들도 다시 만났어요.",steps:[{targets:[pc],reach:2.6,act:"🔔 종 치기",others:[{at:$h,act:"⚖️ 한 자루 더"}],hint:"저울에서 양을 정하고 종을 쳐요",effect:"stored"},{targets:[pc],reach:2.6,act:"🔔 종 치기",others:[{at:$h,act:"⚖️ 한 자루 더"}],hint:"나눌 양을 정하고 종을 쳐요",effect:"shared"},{targets:mc,reach:2.3,act:"🌾 나눠 주기",wait:3,hint:"멀리서 온 형제들에게 곡식을 줘요",each:"give",effect:"reunion"}]}],Dc=[...As,...Ui],FS=3;function _s(n){return n.extra?"덧붙인 이야기":n.no===0?"여는 장":`${n.no}장`}function si(n){return Dc.find(t=>t.key===n)}function Rf(n,t){if(Ui.some(i=>i.key===n))return!0;const e=As.findIndex(i=>i.key===n);return As.slice(0,e).every(i=>t.includes(i.key))}function qh(n){var t;return((t=As.find(e=>!n.includes(e.key)))==null?void 0:t.key)??null}function qa(n){const t=s=>{const o=s.filter(r=>Rf(r.key,n)&&!n.includes(r.key));return(o.length?o:s).map(r=>r.key)},e=Ui.some(s=>!n.includes(s.key)),i=!e&&qh(n)===null;return new Set([...t(As),...e||i?t(Ui):[]])}function OS(n,t,e){return Dc.find(i=>Rf(i.key,e)&&Math.hypot(i.start[0]-n,i.start[1]-t)<FS)??null}function kS(n,t){return{key:n,startedAt:t,step:0,done:new Set,since:t}}function so(n){return si(n.key).steps[n.step]}function BS(n,t,e,i,s){const o=si(n.key),r=o.steps[n.step];if(r.act&&!s.act)return null;if(r.act&&(r.others||s.ok===!1)){const u=n0(n,t,e);if(!u||gc(n,i))return null;if(u.other!==void 0)return{kind:"other",key:n.key,step:n.step,index:u.other,at:r.others[u.other].at};if(s.ok===!1)return{kind:"miss",key:n.key,step:n.step}}if(r.act&&gc(n,i))return null;let a=!1,c;if(r.targets.forEach((u,p)=>{if(a&&r.act||n.done.has(p))return;const f=u==="father"?s.father:u;f&&Math.hypot(f[0]-t,f[1]-e)<r.reach&&(n.done.add(p),a=!0,c=u==="father"?void 0:u)}),!a)return null;const l=r.targets.length;if(n.done.size<l)return{kind:"step",key:n.key,step:n.step,effect:r.each,done:n.done.size,total:l,at:c};if(n.step===o.steps.length-1)return{kind:"done",key:n.key,seconds:i-n.startedAt,effect:r.effect??r.each,at:c};const h={kind:"step",key:n.key,step:n.step,effect:r.effect??r.each,done:l,total:l,at:c};return n.step+=1,n.done=new Set,n.since=i,h}function zd(n,t,e){const i=so(n);let s=null,o=1/0;return i.targets.forEach((r,a)=>{if(n.done.has(a)||r==="father")return;const c=t===void 0||e===void 0?a:Math.hypot(r[0]-t,r[1]-e);c<o&&(s=r,o=c)}),s}function gc(n,t){const{wait:e}=so(n);return!!e&&t-n.since<e}function n0(n,t,e){var a;const i=so(n);if(!i.act)return null;let s=null,o=i.reach;const r=(c,l)=>{const h=Math.hypot(c[0]-t,c[1]-e);h<o&&(o=h,s=l)};return i.targets.forEach((c,l)=>{var h;return c!=="father"&&!n.done.has(l)&&r(c,{act:((h=i.acts)==null?void 0:h[l])??i.act})}),(a=i.others)==null||a.forEach((c,l)=>r(c.at,{act:c.act,other:l})),s}function HS(n,t,e,i=1/0){var s;return gc(n,i)?null:((s=n0(n,t,e))==null?void 0:s.act)??null}function Fd(n){return Math.min(1,Math.max(0,1-n/120))}const VS=11;function Od(n,t,e,i=VS){const s=t[0]-n[0],o=t[1]-n[1],r=Math.hypot(s,o),a=1.6;if(r<=a)return n;const c=Math.min(r-a,i*e);return[n[0]+s/r*c,n[1]+o/r*c]}function kd(n,t,e=2.4){const i=[];let s=t;for(const o of n){const r=o[0]-s[0],a=o[1]-s[1],c=Math.hypot(r,a),l=c>e?[s[0]+r/c*e,s[1]+a/c*e]:o;i.push(l),s=l}return i}function Ya(n,t,e){const s=Math.floor(n/e)*e+t*e;return s>n?s:s+e}function Nr(n,t){return Math.atan2(n[0]-t[0],n[1]-t[1])}function GS(n,t,e){const i=n-Nr(t,e);return Math.abs(Math.atan2(Math.sin(i),Math.cos(i)))}const i0=.78;function WS(n,t,e,i=i0){const s=t>i?n+e/3.2:n-e/1.6;return Math.min(1,Math.max(0,s))}function XS(n){const t=(n%8-4)/2.2;return t<=0||t>=1?0:(Math.floor(n/8)%2?-1:1)*.6*Math.sin(Math.PI*t)}function at(n,t={}){return new Be({color:n,...t})}function K(n,t,e=!0){const i=new re(n,t);return i.castShadow=e,i.receiveShadow=!0,i}const ur=n=>n*n*(3-2*n);function $S(){const n=new it,t=Pn.z1-Pn.z0+8,e=(Pn.z0+Pn.z1)/2,i=new it;i.add(K(new ln(Pn.half*2+1.5,t).rotateX(-Math.PI/2),at("#cdb98f"),!1)),i.position.set(Pn.x,Bp+.02,e);for(let f=0;f<18;f++){const g=K(new ln(Pn.half*2,.5).rotateX(-Math.PI/2),at("#b59f74"),!1);g.position.set(0,.01,-t/2+(f+.5)*(t/18)),i.add(g)}Ht(i);const s=7,o=new hr({color:"#1f6fae",transparent:!0,opacity:.82,shininess:90,specular:"#bfe6ff"}),r=new hr({color:"#4fa3d9",transparent:!0,opacity:.85,shininess:60}),a=[-1,1].map(f=>{const g=new it,v=K(new xt(3,s,t).translate(0,s/2,0),o,!1),m=K(new xt(3.1,.25,t).translate(0,s,0),r,!1),d=K(new xt(.35,.4,t).translate(-f*1.45,s+.05,0),at("#f0f9ff"),!1);return g.add(d),g.add(v,m),Ht(g),g.position.set(Pn.x+f*(Pn.half+1.6),ke,e),g}),c=at("#f59e0b"),l=Array.from({length:12},(f,g)=>{const v=K(new Je(.35,1.1,6).rotateX(Math.PI/2),g%3?c:at("#f472b6"),!1);return a[g%2].add(v),{f:v,z:-t/2+g*37%100/100*t,y:1.5+g%4*1.2,speed:2+g%5}});n.add(i,...a);let h=0,u=0;const p=()=>{const f=ur(u);for(const g of a)g.scale.y=Math.max(.001,f);i.scale.x=Math.max(.001,f),n.visible=u>.002};return p(),n.setOpen=f=>h=f?1:0,n.update=(f,g)=>{if(u!==h&&(u=h>u?Math.min(1,u+g/2.4):Math.max(0,u-g/1.6),p()),!!n.visible)for(const v of l)v.z+=v.speed*g,v.z>t/2&&(v.z=-t/2),v.f.position.set(Math.sin(f+v.y)*.6,v.y,v.z)},n}function s0(){const n=new it,t=K(new wt(.42,.3,.4,12,1,!0),at("#a16207",{side:qe}));t.position.y=.2;const e=K(new Wn(.42,.05,6,16).rotateX(Math.PI/2),at("#854d0e"));e.position.y=.4;const i=K(new jt(.36,10,6,0,Math.PI*2,0,Math.PI/2),at("#fef3c7"));return i.position.y=.3,i.scale.y=.5,n.add(t,e,i),Ht(n,{key:"basket"})}function qS(){const n=s0();return n.scale.setScalar(.8),n}function YS(){const n=new it,t=[],e=[],i=new it;ys.forEach(([r,a],c)=>{const l=Vt(r,a),h=K(new xt(3.4,.06,2.4),at("#e3cf98"));h.position.set(r,l+.03,a);const u=K(new xt(3.5,.05,2.5),at("#b45309"),!1);u.position.set(r,l+.01,a),i.add(u,h);for(const d of[-1,1]){const y=Vn[(c*2+(d>0?1:0))%Vn.length],M=Kn(y.kind,y.palette);M.scale.setScalar(.85),M.position.set(r+d*1.05,l-.25,a),M.rotation.y=d>0?-Math.PI/2:Math.PI/2,n.add(M),e.push({c:M,i:c})}const p=new it,f=K(new wt(.45,.45,.06,14),at("#fafaf9")),g=K(new xt(.5,.16,.3),at("#f5f5f4"));g.position.y=.11;const v=K(new wt(.4,.4,.05,14),at("#e7e5e4"));v.position.set(.7,0,.2);const m=K(new Je(.15,.6,6).rotateZ(Math.PI/2),at("#d97706"));m.position.set(.7,.1,.2),p.add(f,g,v,m),Ht(p,{key:"meal"}),p.position.set(r-.2,l+.08,a),p.visible=!1,n.add(p),t.push(p)}),n.add(Ht(i));const s=new it;for(let r=0;r<12;r++){const a=Math.PI*.15+r/11*Math.PI*.7,c=s0(),l=Hh[0]-3.2*Math.cos(a)-1.5,h=Hh[1]-3.2*Math.sin(a)+1.5;c.position.set(l,Vt(l,h),h),s.add(c)}Ht(s),s.visible=!1,n.add(s);const o=new Set;return n.setShared=(r,a)=>{t[r].visible=a,a?o.add(r):o.delete(r)},n.setBaskets=r=>s.visible=r,n.update=r=>{e.forEach(({c:a,i:c},l)=>a.animate(r+l*.9,{speed:0,grounded:!0,emote:o.has(c)&&Math.sin(r*.7+l)>.6?1:0,riding:!1,landed:9}))},n}function Bd(){const n=new it,t=at("#f5f5f4"),e=at("#3f3f46");for(const[s,o,r,a]of[[0,.75,0,.55],[.3,.8,.3,.38],[-.3,.8,.3,.38],[.28,.78,-.32,.38],[-.28,.78,-.32,.38],[0,1.08,0,.4]]){const c=K(new jt(a,10,8),t);c.position.set(s,o,r),n.add(c)}const i=K(new jt(.26,10,8),e);i.position.set(0,.95,.62),i.scale.set(.9,1,1.2);for(const s of[-1,1]){const o=K(new jt(.1,6,4),e);o.position.set(s*.24,1.02,.56),o.scale.set(1.6,.6,.8),n.add(o)}for(const[s,o]of[[.25,.3],[-.25,.3],[.25,-.3],[-.25,-.3]]){const r=K(new wt(.07,.07,.45,6),e);r.position.set(s,.22,o),n.add(r)}return Ht(n,{key:"flock-sheep"}),n.add(i),n}function jS(){const n=new it,[t,e]=t0,i=Vt(t,e),s=at("#8b5e34"),o=6.5;for(let c=0;c<18;c++){const l=c/18*Math.PI*2;if(c===16)continue;const h=t+Math.cos(l)*o,u=e+Math.sin(l)*o,p=K(new wt(.12,.14,1.4,6),s);if(p.position.set(h,Vt(h,u)+.7,u),n.add(p),c===15)continue;const f=(c+1)%18/18*Math.PI*2,g=t+Math.cos(f)*o,v=e+Math.sin(f)*o;for(const m of[.55,1.05]){const d=K(new xt(.08,.1,Math.hypot(g-h,v-u)),s);d.position.set((h+g)/2,(Vt(h,u)+Vt(g,v))/2+m,(u+v)/2),d.lookAt(g,d.position.y,v),n.add(d)}}Ht(n);const r=[];for(let c=0;c<14;c++){const l=Bd(),h=c*2.4,u=1.2+c%4*1.1;l.position.set(t+Math.cos(h)*u,i,e+Math.sin(h)*u),l.rotation.y=h*1.7,l.scale.setScalar(.85+c%3*.08),n.add(l),r.push(l)}const a=Bd();return n.add(a),n.lost=a,n.setLostAt=c=>{a.parent!==n&&n.add(a),a.scale.setScalar(1),a.rotation.set(0,c==="hill"?2.2:.4,0);const[l,h]=c==="hill"?qo:[t+2.2,e-1.5];a.position.set(l,Vt(l,h),h)},n.setLostAt("hill"),n.update=c=>{r.forEach((l,h)=>{l.position.y=i+Math.max(0,Math.sin(c*2+h))*.05,l.children[l.children.length-1].position.y=.95-Math.max(0,Math.sin(c*.8+h*1.3))*.35}),a.parent===n&&(a.rotation.z=Math.sin(c*6)*.04)},n}function Cf(){const n=new it,t=K(new wt(.03,.03,.9,5),at("#6b4a32"),!1);t.rotation.z=Math.PI/2.6,t.position.set(.25,.3,0);const e=K(new wt(.2,.2,.4,10),at("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.2}),!1);e.position.set(.6,.05,0);const i=K(new wt(.205,.205,.12,10),at("#2563eb",{emissive:"#1d4ed8",emissiveIntensity:.6}),!1);return i.position.set(.6,.18,0),n.add(t,e,i),Ht(n,{key:"hand-lantern"})}function ZS(){const n=Kn("hanbok",{top:"#f8fafc",bottom:"#e2e8f0",accent:"#78716c",skin:"#f3d2b5",hair:"#a8a29e"}),t=new it,e=new Be({color:"#18181b",transparent:!0,opacity:.88}),i=new re(new wt(1,1,.03,24),e);i.position.y=.36;const s=new re(new wt(.3,.36,.55,16),e);return s.position.y=.66,t.add(i,s),n.head.add(t),n.position.set(er[0],Vt(...er),er[1]),n.rotation.y=Math.PI,n}function KS(){const n=new it,[t,e]=dc,i=Vt(t,e),s=K(new xt(7,.18,2),at("#9a3412"));s.position.set(t,i+.55,e+4),n.add(s);for(const[a,c]of[[-3.2,-.8],[3.2,-.8],[-3.2,.8],[3.2,.8]]){const l=K(new xt(.2,.5,.2),at("#7c2d12"));l.position.set(t+a,i+.25,e+4+c),n.add(l)}const o=["#fef3c7","#fecaca","#bbf7d0","#fde68a","#e0e7ff","#fed7aa"];for(let a=0;a<12;a++){const c=K(new jt(.28,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),at("#fafaf9",{side:qe}));c.position.set(t-3+a%6*1.2,i+.92,e+4+(a<6?-.45:.45));const l=K(new jt(.22,8,6),at(o[a%o.length]));l.scale.y=.45,l.position.copy(c.position).add(new F(0,-.04,0)),n.add(c,l)}const r=K(new wt(.02,.02,9,4).rotateZ(Math.PI/2),at("#57534e"),!1);r.position.set(t,i+3.6,e+4),n.add(r);for(let a=0;a<7;a++){const c=K(new jt(.25,10,8),at("#dc2626",{emissive:"#f97316",emissiveIntensity:1}),!1);c.scale.y=1.3,c.position.set(t-3.6+a*1.2,i+3.25,e+4),n.add(c)}return Ht(n),n.visible=!1,n}function JS(n){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#7c3aed",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n,64,64);const i=new Jn(t);return i.colorSpace=$e,i}function QS(){const n=new it,t=Dc.map(e=>{const i=Vt(...e.start),s=new re(new po(1.6,2.2,32).rotateX(-Math.PI/2),new rn({color:"#a78bfa",transparent:!0,opacity:.9,depthWrite:!1}));s.position.set(e.start[0],i+.08,e.start[1]);const o=new re(new wt(1.6,1.6,8,20,1,!0),new rn({color:"#c4b5fd",transparent:!0,opacity:.2,side:qe,depthWrite:!1}));o.position.y=4,s.add(o);const r=new fo(new Ls({map:JS(e.emoji),transparent:!0,depthWrite:!1}));return r.scale.set(2.4,2.4,1),n.add(s,r),{key:e.key,ring:s,badge:r,x:e.start[0],z:e.start[1],y:i}});return n.update=(e,i)=>{for(const s of t){const o=i.has(s.key);s.ring.visible=s.badge.visible=o,o&&(s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.set(s.x,s.y+3.4+Math.sin(e*2)*.25,s.z))}},n}const o0=["cow","sheep","deer","rabbit","dog","hen","duck"],tb={sheep:"양",cow:"소",hen:"닭",rabbit:"토끼",deer:"사슴",duck:"오리",dog:"강아지",donkey:"나귀"},Hd=new Map;function xc(n){let t=Hd.get(n);return t||(t=new Be({color:n}),Hd.set(n,t)),t}function an(n,t,e,i,s,o=1,r=1,a=1){const c=new re(new jt(n,12,9),xc(t));return c.position.set(e,i,s),c.scale.set(o,r,a),c.castShadow=!0,c}function Cr(n,t,e,i,s,o){const r=new re(new wt(n,n,t,6),xc(e));return r.position.set(i,s,o),r.castShadow=!0,r}const eb={sheep:{body:"#f5f5f4",head:"#3f3f46",leg:"#3f3f46",size:1},cow:{body:"#fafaf9",head:"#fafaf9",leg:"#57534e",size:1.25},hen:{body:"#fafaf9",head:"#fafaf9",leg:"#f59e0b",size:.6,bird:!0},rabbit:{body:"#e7e5e4",head:"#e7e5e4",leg:"#d6d3d1",size:.6},deer:{body:"#b45309",head:"#b45309",leg:"#78350f",size:1.05},duck:{body:"#fde047",head:"#fde047",leg:"#f97316",size:.6,bird:!0},dog:{body:"#d6a76c",head:"#d6a76c",leg:"#b07d45",size:.8},donkey:{body:"#a8a29e",head:"#a8a29e",leg:"#57534e",size:1.2}};function _c(n){const t=new it;t.kind=n;const e=eb[n],i=new it,s=new it,o=[];if(e.bird){i.add(an(.42,e.body,0,.62,0,1,.9,1.15)),i.add(an(.2,e.body,0,.75,-.42,.8,1.1,1)),s.add(an(.26,e.head,0,0,0));const c=new re(new Je(.09,.24,6).rotateX(Math.PI/2),xc(n==="duck"?"#f97316":"#f59e0b"));c.position.set(0,-.03,.27),c.castShadow=!0,n==="duck"&&c.scale.set(1.8,.6,1),s.add(c),n==="hen"&&s.add(an(.08,"#dc2626",0,.24,.02,.8,1.2,1.6)),s.position.set(0,1.08,.3);for(const l of[-.15,.15])o.push(Cr(.04,.35,e.leg,l,.18,0))}else{i.add(an(.55,e.body,0,.78,0,.95,.85,1.3)),s.add(an(.36,e.head,0,0,0)),s.position.set(0,1.12,.68);for(const[c,l]of[[.28,.38],[-.28,.38],[.28,-.38],[-.28,-.38]])o.push(Cr(.08,.5,e.leg,c,.25,l));if(n==="sheep"){for(const[c,l,h]of[[.3,.85,.3],[-.3,.85,.3],[.3,.85,-.32],[-.3,.85,-.32],[0,1.1,0]])i.add(an(.38,"#f5f5f4",c,l,h));s.add(an(.12,"#3f3f46",.27,.06,-.05,1.6,.6,.8),an(.12,"#3f3f46",-.27,.06,-.05,1.6,.6,.8))}if(n==="cow"){i.add(an(.22,"#292524",.36,.92,.1,.5,1,1.2),an(.2,"#292524",-.3,.8,-.3,.5,1,1)),s.add(an(.2,"#fda4af",0,-.12,.28,1.3,.8,.8));for(const c of[-1,1]){const l=new re(new Je(.06,.22,6),xc("#fef3c7"));l.position.set(c*.22,.32,-.05),l.rotation.z=-c*.5,l.castShadow=!0,s.add(l)}}if(n==="rabbit"){for(const c of[-1,1])s.add(an(.09,"#e7e5e4",c*.12,.42,-.05,.9,3.2,.7));i.add(an(.14,"#fafaf9",0,.85,-.68))}if(n==="deer"){for(const c of[-1,1]){const l=Cr(.03,.45,"#78350f",c*.18,.45,-.05);l.rotation.z=-c*.35;const h=Cr(.025,.2,"#78350f",c*.3,.6,.05);h.rotation.x=.6,s.add(l,h)}for(const[c,l]of[[.25,.1],[-.2,-.2],[.1,-.4],[-.3,.25]])i.add(an(.06,"#fef3c7",c,1.18,l))}if(n==="dog"){for(const l of[-1,1])s.add(an(.12,"#92400e",l*.3,.02,-.02,.6,1.5,.9));s.add(an(.08,"#18181b",0,-.02,.36));const c=Cr(.05,.4,e.body,0,1.05,-.75);c.rotation.x=-.6,i.add(c)}if(n==="donkey"){for(const c of[-1,1])s.add(an(.08,"#78716c",c*.14,.45,-.08,.9,3,.7));s.add(an(.2,"#d6d3d1",0,-.1,.3,1.1,.8,.9)),i.add(an(.12,"#44403c",0,1.25,.25,.6,.8,2.6))}if(n!=="sheep")for(const c of[-1,1])s.add(an(.05,"#18181b",c*.16,.08,.3))}if(e.bird)for(const c of[-1,1])s.add(an(.04,"#18181b",c*.13,.06,.2));Ht(i,{key:`${n}|body`}),Ht(s,{key:`${n}|head`}),i.add(s);const r=new it;r.add(i,...o),t.add(r),t.scale.setScalar(e.size);const a=Math.random()*6;return t.animate=(c,l)=>{if(r.visible=!Zp(t),!r.visible)return;const h=Math.min(1,l);i.position.y=Math.abs(Math.sin(c*9+a))*.08*h+Math.sin(c*1.5+a)*.015,s.rotation.x=Math.sin(c*.9+a)*.12*(1-h),o.forEach((u,p)=>u.rotation.x=Math.sin(c*9+a+(p%2?Math.PI:0)+(p>1?Math.PI:0))*.5*h)},t}function nb(n){const t=new it;return t.animals=[_c(n),_c(n)],t.animals[0].position.x=-.65,t.animals[1].position.set(.65,0,-.35),t.add(...t.animals),t}const jo=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function oc(n,t){const e=new fo(new Ls({map:mo(),color:n,transparent:!0,depthWrite:!1,blending:ki}));return e.scale.set(t,t,1),e}function ib(n,t,e){const i=document.createElement("canvas");i.width=128,i.height=256;const s=i.getContext("2d");s.fillStyle=t,s.fillRect(0,0,128,256),s.strokeStyle="#b91c1c",s.lineWidth=12,s.strokeRect(6,6,116,244),s.fillStyle=e,s.font='bold 76px "Pretendard", "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",[...n].forEach((r,a,c)=>s.fillText(r,64,128+(a-(c.length-1)/2)*92));const o=new Jn(i);return o.colorSpace=$e,o}function sb(){const n=new it,t=Vt(0,0),e=[],i=()=>{const N=new it;return N.visible=!1,e.push(N),n.add(N),N},s=(N,L,O,H,z,G=1)=>(L.position.set(O,H,z),L.userData.s=G,L.scale.setScalar(G),N.add(L),L),o=i(),r=new it;r.add(oc("#fff7d6",9),K(new jt(.55,16,12),new rn({color:"#fffbeb"}),!1)),s(o,r,0,t+9,0);const a=i(),c=new it;for(let N=0;N<4;N++){const L=N/4*Math.PI*2+.4,O=new it;for(const[H,z,G,V]of[[0,0,0,1.3],[1.2,-.2,.2,.95],[-1.2,-.25,-.1,.9],[.3,.5,-.4,.85]]){const et=K(new jt(V,12,9),at("#ffffff",{emissive:"#e0f2fe",emissiveIntensity:.35}),!1);et.position.set(H,z,G),O.add(et)}O.position.set(Math.cos(L)*9,0,Math.sin(L)*9),c.add(O)}Ht(c),s(a,c,0,t+12.5,0);const l=K(new wt(.25,1.3,3.6,18,1,!0),new Be({color:"#7dd3fc",transparent:!0,opacity:.55,side:qe,depthWrite:!1}),!1);s(a,l,0,t+2.6,0);const h=i(),u=Ie.map(N=>Math.atan2(N.door[1],N.door[0])),p=N=>u.some(L=>Math.abs(Math.atan2(Math.sin(N-L),Math.cos(N-L)))<.22)||Math.abs(Math.atan2(Math.sin(N-Math.PI/2),Math.cos(N-Math.PI/2)))<.2,f=["#f472b6","#facc15","#a78bfa","#fb7185","#ffffff","#fb923c"];for(let N=0;N<40;N++){const L=N/40*Math.PI*2;if(p(L))continue;const O=N%3===0?14.6:13.4+N%2*.9,H=Math.cos(L)*O,z=Math.sin(L)*O,G=new it;if(N%3===0){const V=K(new wt(.12,.16,1.2,6),at("#8b5e34"));V.position.y=.6;const et=K(new jt(.85,10,8),at(N%2?"#4ade80":"#22c55e"));et.position.y=1.6,G.add(V,et)}else{const V=K(new wt(.03,.03,.5,4),at("#16a34a"),!1);V.position.y=.25;const et=K(new jt(.2,8,6),at(f[N%f.length]),!1);et.position.y=.55,G.add(V,et)}Ht(G,{key:`day3|${N%3===0?`tree${N%2}`:`flower${N%f.length}`}`}),s(h,G,H,Vt(H,z),z,N%3===0?1:1.3)}const g=i(),v=new it,m=new it;m.add(K(new jt(1.2,16,12),new rn({color:"#fbbf24"}),!1),oc("#fde68a",6)),m.position.x=7;const d=new it;d.add(K(new jt(.85,16,12),new rn({color:"#e0e7ff"}),!1),oc("#c7d2fe",3.5)),d.position.x=-7,v.add(m,d),s(g,v,0,t+14,0);const y=i(),M=[];for(let N=0;N<3;N++){const L=K(new Je(.22,.8,6).rotateZ(-Math.PI/2),at(["#f97316","#38bdf8","#facc15"][N]));s(y,L,0,t+1,0),M.push(L)}const x=[];for(let N=0;N<6;N++){const L=new it;L.add(K(new jt(.22,8,6),at("#fafaf9"),!1));for(const O of[-1,1]){const H=K(new xt(.6,.04,.26),at("#f5f5f4"),!1);H.position.x=O*.35,L.add(H)}s(y,L,0,t+8,0),x.push(L)}const E=i(),w=[],T=["cow","sheep","rabbit","deer","dog","hen","duck","donkey"];T.forEach((N,L)=>{const O=-Math.PI/2+.75+L/(T.length-1)*(Math.PI*2-1.5),H=Math.cos(O)*7.6,z=Math.sin(O)*7.6,G=_c(N);G.rotation.y=Math.atan2(-H,-z)+Math.PI,s(E,G,H,Vt(H,z),z,G.scale.x),w.push(G)});const I=i(),_=K(new po(5.4,6.2,48).rotateX(-Math.PI/2),new rn({color:"#fcd34d",transparent:!0,opacity:.5,depthWrite:!1}),!1);s(I,_,0,t+.06,0);const b=new Array(7).fill(-99);let U=0;return n.setDay=(N,L=!1)=>{e.forEach((O,H)=>{const z=H<N;z&&!O.visible&&(b[H]=L?-99:U),O.visible=z}),r.visible=N<4},n.update=N=>{U=N,e.forEach((L,O)=>{if(!L.visible)return;const H=ur(Math.min(1,(N-b[O])/1.4));L.children.forEach((z,G)=>z.scale.setScalar(Math.max(.001,(z.userData.s??1)*ur(Math.min(1,Math.max(0,H*1.6-G/Math.max(1,L.children.length)*.6))))))}),c.rotation.y=N*.05,l.scale.y=(l.userData.s??1)*(.9+Math.sin(N*5)*.08)*Math.min(1,l.scale.x),v.rotation.z=N*.25,M.forEach((L,O)=>{const H=(N*.45+O/3)%1*Math.PI,z=O*2.1+Math.floor(N*.45+O/3)*1.3;L.position.set(Math.cos(z)*(Math.cos(H)*2.4),t+.9+Math.sin(H)*1.6,Math.sin(z)*(Math.cos(H)*2.4)),L.rotation.set(0,-z,Math.cos(H)*.9)}),x.forEach((L,O)=>{const H=N*.5+O/x.length*Math.PI*2;L.position.set(Math.cos(H)*10,t+8+Math.sin(N+O)*.6,Math.sin(H)*10),L.rotation.y=-H,L.children[1].rotation.z=Math.sin(N*10+O)*.5,L.children[2].rotation.z=-Math.sin(N*10+O)*.5}),w.forEach(L=>L.animate(N,0)),_.material.opacity=.35+Math.sin(N*1.5)*.15},n.setDay(0),n}function ob(){const n=new it,[t,e]=ES,i=new it,s=at("#7c4a26"),o=K(new xt(20,1.4,6.4),at("#5b3418"));o.position.y=.4;const r=K(new xt(22,1.6,7.6),s);r.position.y=1.9;const a=K(new xt(22.2,.35,7.8),at("#a16207"));a.position.y=2.85;const c=K(new xt(11,2.6,3.6),at("#b45309"));c.position.set(0,4.1,1.6);const l=K(Lc(6.6,2.6,1.6),at("#57534e",{side:qe}));l.position.set(0,5.4,1.6);const h=K(new xt(8,.7,.05),at("#292524"),!1);h.position.set(0,4.4,-.22),i.add(o,r,a,c,l,h),Ht(i),i.position.set(t,ke-.3,e),n.add(i);const u=ke-.3+2.7,p=e-17,f=Vt(t,p),g=Math.hypot(e-3.8-p,u-f),v=K(new xt(2.6,.2,g),at("#a16207"));v.position.set(t,(u+f)/2,(e-3.8+p)/2),v.rotation.x=-Math.atan2(u-f,e-3.8-p),n.add(v),n.pairs=o0.map(N=>nb(N)),n.add(...n.pairs),n.deck=N=>new F(t-8.4+N*2.8,u,e-1.8),n.resetPair=(N,L)=>{const O=n.pairs[N];if(L)O.position.copy(n.deck(N)),O.rotation.y=Math.PI;else{const[H,z]=Hr[N];O.position.set(H,Vt(H,z),z),O.rotation.y=N*1.3}},n.pairs.forEach((N,L)=>n.resetPair(L,!1));const m=900,d=new Float32Array(m*6),y=(N,L)=>N+Math.random()*(L-N);for(let N=0;N<m;N++){const L=y(-35,35),O=y(0,30),H=y(-35,35);d.set([L,O,H,L+.05,O-.9,H],N*6)}const M=new hn;M.setAttribute("position",new An(d,3));const x=new xp(M,new uf({color:"#c7d2fe",transparent:!0,opacity:.55}));x.frustumCulled=!1,x.visible=!1,n.add(x);const E=new it,w=["#ef4444","#f97316","#facc15","#22c55e","#3b82f6","#6366f1","#a855f7"],T=w.map(N=>new rn({color:N,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));w.forEach((N,L)=>{const O=new re(new Wn(62-L*1.5,.75,6,96,Math.PI),T[L]);E.add(O)}),E.position.set(0,ke-8,500),E.visible=!1,n.add(E);let I=-99;const _=new it;_.add(K(new jt(.35,10,8),at("#ffffff"),!1));const b=K(new xt(.05,.05,.5),at("#65a30d"),!1);b.position.set(0,-.05,.45),_.add(b);for(const N of[-1,1]){const L=K(new xt(.9,.05,.35),at("#fafaf9"),!1);L.position.x=N*.5,_.add(L)}_.visible=!1,n.add(_);let U=0;return n.setRain=N=>x.visible=N,n.setRainbow=(N,L=!1)=>{E.visible=_.visible=N,I=L?-99:U},n.update=(N,L,O)=>{if(U=N,i.rotation.z=Math.sin(N*.6)*.012,i.position.y=ke-.3+Math.sin(N*.8)*.06,x.visible){x.position.set(O.x,O.y-6,O.z);const H=M.attributes.position,z=H.array,G=26*Math.min(L,.1);for(let V=0;V<m;V++){let et=z[V*6+1]-G;et<0&&(et+=30),z[V*6+1]=et,z[V*6+4]=et-.9}H.needsUpdate=!0}if(E.visible){const H=ur(Math.min(1,(N-I)/3));T.forEach(G=>G.opacity=.42*H);const z=N*.6;_.position.set(t+Math.cos(z)*7,u+7+Math.sin(N*1.3)*.5,e+Math.sin(z)*7),_.rotation.y=-z,_.children[2].rotation.z=Math.sin(N*9)*.5,_.children[3].rotation.z=-Math.sin(N*9)*.5}},n}function rb(){const n=[[0,0],[.38,0],[.55,.25],[.62,.7],[.55,1.15],[.4,1.35],[.44,1.48],[.4,1.5]].map(([i,s])=>new _t(i,s)),t=new it;t.add(K(new wc(n,16),at("#a8a29e")));const e=K(new Wn(.6,.04,6,18).rotateX(Math.PI/2),at("#78716c"),!1);return e.position.y=.85,t.add(e),Ht(t,{key:"stone-jar"}),t.surface=K(new Ri(.38,16).rotateX(-Math.PI/2),new Be({color:"#60a5fa"}),!1),t.surface.position.y=1.4,t.surface.visible=!1,t.add(t.surface),t}function ab(){const n=new it;n.add(K(new wt(.28,.22,.4,10),at("#92400e")));const t=K(new Ri(.25,10).rotateX(-Math.PI/2),at("#60a5fa"),!1);t.position.y=.17;const e=K(new Wn(.27,.02,4,12,Math.PI),at("#57534e"),!1);return e.position.y=.2,n.add(t,e),Ht(n,{key:"bucket"})}function r0(){const n=new it;n.add(K(new wt(.14,.09,.2,10),at("#f5f5f4")));const t=K(new Ri(.12,10).rotateX(-Math.PI/2),at("#9f1239"),!1);return t.position.y=.09,n.add(t),Ht(n,{key:"cup"})}function cb(){const n=new it,t=tr.map(([x,E])=>{const w=rb();return w.position.set(x,Vt(x,E),E+1),n.add(w),w}),e=new Be({color:"#60a5fa"}),i=new Be({color:"#881337"});t.forEach(x=>x.surface.material=e);const[s,o]=AS,r=Vt(s,o),a=new it;for(const[x,E]of[[-1.1,"#dc2626"],[1.1,"#1d4ed8"]]){const w=K(new xt(2.2,.7,1.4),at(E));w.position.set(x,.35,0),a.add(w)}const c=K(new xt(4.6,.12,1.6),at("#7c2d12"));c.position.y=.76,a.add(c);for(const[x,E]of[[-1.9,"#ef4444"],[1.9,"#3b82f6"]]){const w=K(new wt(.08,.08,.6,8),at(E),!1);w.position.set(x,1.12,-.4);const T=oc("#fdba74",.9);T.position.set(x,1.55,-.4),a.add(w,T)}const l=new it,h=["#b91c1c","#fbbf24","#fef3c7","#16a34a","#f97316"];for(let x=0;x<5;x++){const E=K(new wt(.28,.2,.18,10),at("#f5f5f4"));E.position.set(-1.4+x*.7,.92,.15);const w=K(new Je(.22,.35,8),at(h[x]));w.position.set(-1.4+x*.7,1.15,.15),l.add(E,w)}for(const x of[-.5,.5]){const E=r0();E.position.set(x,.92,-.35),l.add(E)}Ht(a),Ht(l),l.visible=!1,a.add(l),a.position.set(s,r,o),n.add(a);const u={top:"#15803d",bottom:"#dc2626",accent:"#facc15",skin:"#f6d7bf",hair:"#1f2937"},p={top:"#1e40af",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#f1cfb1",hair:"#111827"},f=Kn("hanbok",u),g=Kn("hanbok",p);f.position.set(s-.9,r,o-1.6),g.position.set(s+.9,r,o-1.6),(x=>{for(const E of[-1,1]){const w=K(new Ri(.09,10),new rn({color:"#ef4444"}),!1);w.position.set(E*.2,.05,.43),x.head.add(w)}})(f);const m=[2,5,7].map((x,E)=>{const w=Vn[x%Vn.length],T=Kn(w.kind,w.palette);return T.position.set(s-3.4+E*3.4+0,r,o+(E===1?-3.2:1.6)),T.rotation.y=E===1?0:Math.PI,E!==1&&(T.position.x=s+(E===0?-3.2:3.2)),T}),d=Vn[3%Vn.length],y=Kn(d.kind,d.palette);y.position.set(ic[0]+.8,Vt(...ic),ic[1]),y.rotation.y=-Math.PI/2,n.add(f,g,y,...m);let M=!1;return n.setFilled=(x,E)=>t[x].surface.visible=E,n.setWine=x=>t.forEach(E=>E.surface.material=x?i:e),n.setFeast=x=>{M=x,l.visible=x},n.update=x=>{jo(f,x,M&&Math.sin(x*.6)>.4?2:0),jo(g,x+1,M&&Math.sin(x*.6+1)>.4?2:0),jo(y,x+2,M&&Math.sin(x*.8)>.7?1:0),m.forEach((E,w)=>jo(E,x+w*1.7,M&&Math.sin(x*.7+w*2)>.5?1:0))},n}function lb(){const n=new it,t=Vn[1%Vn.length],e=Kn("hanbok",{...t.palette,top:"#d6d3d1",bottom:"#a8a29e"}),i=K(new Wn(.42,.07,6,18).rotateX(Math.PI/2),at("#ffffff"),!1);i.position.y=.12,e.head.add(i),n.add(e),n.donkey=_c("donkey");const s=K(new xt(.9,.18,1),at("#b91c1c"));s.position.y=1.32,n.donkey.add(s),n.add(n.donkey);const o=[0,4].map(d=>{const y=Vn[d%Vn.length],M=Kn(y.kind,y.palette);return M.visible=!1,n.add(M),M});let r=-99;const[a,c]=CS,l=Vt(a,c),h=K(new wt(.08,.1,4.6,6),at("#6b4a32"));h.position.set(a+4.5,l+2.3,c);const u=K(new ln(1.1,2.2),new Be({map:ib("주막","#fafaf9","#1c1917"),side:qe}),!1);u.position.set(a+4.5+.65,l+3.3,c),u.rotation.y=Math.PI/2;const p=K(new xt(3.2,.45,2),at("#a16207"));p.position.set(a-5,l+.22,c-1.5),n.add(h,u,p);const f=Vn[6%Vn.length],g=Kn(f.kind==="robot"?"hanbok":f.kind,{...f.palette,top:"#fef3c7",bottom:"#78716c"});g.position.set(a,l,c),g.rotation.y=Math.PI,n.add(g);let v="lying",m=0;return n.setStage=d=>{if(v=d,i.visible=d!=="lying",e.rotation.set(0,0,0),d==="lying"||d==="bandaged"){const[y,M]=Bh,x=Vt(y,M);e.position.set(y,x+(d==="lying"?.35:-.25),M),d==="lying"?e.rotation.set(-Math.PI/2,0,.3):e.rotation.y=-.6}d==="inn"&&(e.position.set(p.position.x,l+.1,p.position.z),e.rotation.y=Math.PI,n.donkey.position.set(h.position.x+1.2,l,c+1.5),n.donkey.rotation.y=-Math.PI/2,m=1),n.donkey.visible=d==="riding"||d==="inn"},n.startPassers=()=>r=-1,n.setStage("lying"),n.update=(d,y,M,x)=>{r===-1&&(r=d),o.forEach((E,w)=>{const T=(d-r-w*1.2)/13;if(E.visible=T>0&&T<1,!E.visible)return;const I=444+T*86;E.position.set(-4+w*.8,Vt(-4,I),I),E.rotation.y=0,jo(E,d,0,4)}),y&&v!=="inn"?(n.donkey.visible=!0,n.donkey.position.set(y[0],Vt(y[0],y[1]),y[1]),n.donkey.rotation.y=M,n.donkey.animate(d,x)):n.donkey.animate(d,0),v==="riding"&&(e.position.copy(n.donkey.position).add(new F(0,1.05,0)),e.rotation.set(0,n.donkey.rotation.y,0)),e.animate(d,{speed:0,grounded:!0,emote:m&&Math.sin(d*.7)>.6?1:0,riding:v==="riding"||v==="bandaged"||v==="inn",landed:9}),jo(g,d+3,v==="inn"&&Math.sin(d*.5)>.7?1:0)},n}const Qr=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function ta(n){const t=Vn[n%6];return Kn(t.kind,t.palette)}function ro(n,t,e=1){const i=new fo(new Ls({map:mo(),color:n,transparent:!0,opacity:e,depthWrite:!1,blending:ki}));return i.scale.set(t,t,1),i}const hb=new hr({color:"#3a7ba6",emissive:"#143a57",shininess:70,specular:"#9fc7e6"}),fb=new Be({color:"#e0f2fe",emissive:"#5b7f97"});function a0(n){const t=new it,e=K(new jt(1,16,10),hb,!1);e.scale.set(1.5*n,.95*n,4.6*n);const i=K(new jt(1,12,6),fb,!1);return i.scale.set(.34*n,.13*n,2.3*n),i.position.set(.25*n,.88*n,0),t.add(e,i),t}const Vd=606.6;function ub(){const n=new it,[t,e]=[13,590],i=Vt(t,e),s=at("#8a6748");for(const[y,M,x]of sc){const E=y-t,w=x-e,T=Math.hypot(E,w)+.5,I=K(new wt(.3,.42,T,7).rotateX(Math.PI/2).translate(0,0,T/2),s);I.position.set(t,i+M-.42,e),I.rotation.y=Math.atan2(E,w);const _=K(new wt(.75,.6,.24,9),at("#a17c56"));_.position.set(y,i+M-.12,x),n.add(I,_)}Ht(n);const o=new it,a=[...io.slice(0,3),[14.3,601.4],[22,603.2],[io[3][0],io[3][1]]].map(([y,M],x)=>{const E=ta(x);return E.scale.setScalar(1.25),E.position.set(y,Vt(y,M),M),o.add(E),E}),c=Array.from({length:6},(y,M)=>{const x=ta(M+2),E=Cf();return E.position.set(.35,.85,.2),x.add(E),o.add(x),{c:x,stop:9.5+Math.floor(M/2)*5+M%2*1.2,z:Vd+(M%2?1.3:-.7)}}),l=new it,h=ro("#fff3c4",5.5);h.position.y=2;const u=ro("#fbbf24",13,.45);u.position.y=2.2,l.add(u,h),o.add(l),n.add(o);const p=new it,f=K(new xt(2.6,.14,1.1),at("#9a3412"));f.position.y=.5,p.add(f);for(const y of[-1.1,1.1]){const M=K(new xt(.16,.45,.9),at("#7c2d12"));M.position.set(y,.22,0),p.add(M)}for(let y=0;y<5;y++){const M=K(new jt(.22,10,6),at(["#fef3c7","#fecaca","#bbf7d0","#fde68a","#fed7aa"][y]));M.scale.y=.5,M.position.set(-1+y*.5,.64,y%2?.2:-.2),p.add(M)}Ht(p),p.position.set(Bo[0],Vt(...Bo),Bo[1]-1.1),n.add(p);const g=at("#eab308",{emissive:"#a16207",emissiveIntensity:.35}),v=io.map(([y,M])=>{const x=new it;for(let E=0;E<4;E++){const w=K(new wt(.3,.3,.09,14),g);w.position.set(E%2*.12,.06+E*.1,E%3*.05),x.add(w)}return Ht(x,{key:"coin-pile"}),x.position.set(y+.7,Vt(y,M),M+.5),x.visible=!1,n.add(x),x});let m="before",d=0;return n.setActive=y=>o.visible=y,n.setRepaid=(y,M)=>v[y].visible=M,n.setStage=y=>{m=y,y==="before"&&(d=0),(y==="stopped"||y==="home")&&(d=1),p.visible=y==="home"},n.setActive(!1),n.setStage("before"),n.update=(y,M)=>{if(!o.visible)return;m==="passing"&&(d=Math.min(1,d+M/9));const x=m==="passing"&&d<1;c.forEach(({c:I,stop:_,z:b},U)=>{const N=_+(1-d)*48;I.visible=m!=="before",I.position.set(N,Vt(N,b),b),I.rotation.y=x?-Math.PI/2:Math.PI,Qr(I,y+U*.4,!x&&Math.sin(y*.8+U)>.6?1:0,x?5:0)}),l.visible=m!=="before";const E=m==="home"?Bo[0]+1.8:17+(1-d)*48,w=m==="home"?Bo[1]+.4:Vd,T=1-Math.exp(-M*3);x?l.position.set(E,Vt(E,w),w):l.position.lerp(new F(E,Vt(E,w),w),T),h.scale.setScalar(5.5+Math.sin(y*2.4)*.4),a.forEach((I,_)=>{const b=_<3?v[_].visible:_===5?v[3].visible:!1,U=m==="before"||m==="passing";I.rotation.y=U?0:Math.PI,Qr(I,y+_*1.3,b||m==="passing"&&Math.sin(y*1.2+_)>.5?1:0)})},n}function Yh(n,t=1){const e=new it,i=new ia;i.moveTo(-3,1.1),i.quadraticCurveTo(.5,1.7,4.2,0),i.quadraticCurveTo(.5,-1.7,-3,-1.1),i.closePath();const s=K(new sa(i,{depth:1.1,bevelEnabled:!1}).rotateX(-Math.PI/2),at(n));s.position.y=-.35;const o=K(new Ac(i).rotateX(-Math.PI/2),at("#e7d3b0"));o.scale.set(.88,1,.8),o.position.y=.77;const r=K(new wt(.1,.13,6,7),at("#6b4a32"));r.position.set(.2,3.7,0);const a=K(new ln(2.6,3.4,6,1),at("#fdf6e3",{side:qe})),c=a.geometry.attributes.position;for(let l=0;l<c.count;l++)c.setZ(l,.45*Math.cos(c.getX(l)/2.6*Math.PI));return a.geometry.computeVertexNormals(),a.rotation.y=Math.PI/2,a.position.set(.35,4.3,0),e.add(s,o,r,a),Ht(e),e.scale.setScalar(t),e}function db(){const n=new it,t=Yh("#0e7490");t.position.set(Vh[0]-12,ke,Vh[1]+2),t.rotation.y=Math.PI,n.add(t);const e=new it,i=Yh("#0e7490");i.position.set(Gh[0]+5,ke,Gh[1]),i.rotation.y=Math.PI;const s=[0,5].map((d,y)=>{const M=ta(d);return M.position.set(-1.4+y*2.6,.77,y?.35:-.3),M.rotation.y=Math.PI/2,M.scale.setScalar(.85),i.add(M),M}),o=Cf();o.position.set(.3,.9,.2),s[1].add(o),e.add(i);const r=new it,a=ro("#ffffff",8),c=ro("#fde68a",17,.4);a.position.y=3.4,c.position.y=5;const l=new re(new ln(22,22).rotateX(-Math.PI/2),new rn({map:mo(),color:"#fff1c2",transparent:!0,opacity:.55,depthWrite:!1,blending:ki}));l.position.y=.06;const h=new re(new wt(.7,1.5,9,18,1,!0),new rn({color:"#fff7d6",transparent:!0,opacity:.12,side:qe,depthWrite:!1,blending:ki}));h.position.y=4.2,r.add(l,c,a,h),r.position.set(bs[0]-2.5,ke,bs[1]),e.add(r);const u=Array.from({length:22},(d,y)=>{const M=new re(new ln(1.7,.5).rotateX(-Math.PI/2),new rn({color:"#fde68a",transparent:!0,opacity:.5,depthWrite:!1}));return M.position.set(bs[0]+3+y*2.8,ke+.07,bs[1]+Math.sin(y*2.3)*.9),e.add(M),M}),p=Array.from({length:26},(d,y)=>{const M=a0(.9+y%3*.2),x=y%2?1:-1;return M.position.set(-250+y%13*7.2+y%3,ke,668+x*(8.5+y*7%5*4)),e.add(M),M}),f=[0,1].map(()=>{const d=new re(new po(.75,.9,28).rotateX(-Math.PI/2),new rn({color:"#e0f2fe",transparent:!0,depthWrite:!1}));return e.add(d),d});e.traverse(d=>{const y=d.material;y!=null&&y.transparent&&(d.renderOrder=2)}),n.add(e);let g=0,v=0,m=!1;return n.setActive=d=>{t.visible=d&&!m,e.visible=d&&m},n.setStage=d=>{m=d!=="shore",v=d==="calm"?1:0,d!=="calm"&&(g=0),n.setActive(!0)},n.setStage("shore"),n.update=(d,y,M,x)=>{if(t.position.y=ke+Math.sin(d*1.2)*.1,!e.visible)return;g+=(v-g)*Math.min(1,y*1.2);const E=1-.85*g;i.position.y=ke+Math.sin(d*1.6)*.28*E,i.rotation.x=Math.sin(d*1.3)*.14*E,s.forEach((w,T)=>Qr(w,d+T,g>.5?1:0)),a.scale.setScalar(7.4+Math.sin(d*2)*.4),h.scale.x=h.scale.z=1+Math.sin(d*1.7)*.07,u.forEach((w,T)=>{w.material.opacity=.22+.3*(.5+.5*Math.sin(d*3-T*.7))+g*.2,w.scale.x=.7+.4*Math.sin(d*2+T)}),p.forEach((w,T)=>{const I=.5+.5*Math.sin(d*1.5+T*1.9);w.scale.y=Math.max(.02,(.25+I*1.15)*E),w.position.y=ke-.35*(1-I)}),f.forEach((w,T)=>{const I=(d*.8+T*.5)%1;w.position.set(M.x,ke+.09,M.z),w.scale.setScalar(.7+I*(1.6+x*1.6)),w.material.opacity=(1-I)*(.55+x*.4)})},n}function pb(){const n=new it,t=at("#3f6f94"),e=at("#dbe7ee"),i=K(new jt(1,26,18),t);i.scale.set(9.5,4.6,4.8);const s=K(new jt(1,22,12,0,Math.PI*2,Math.PI/2,Math.PI/2),e);s.scale.set(9.2,4.75,4.6),s.position.set(-.4,.15,0);const o=K(new jt(1,20,14),new rn({color:"#3b0d1c"}),!1);o.scale.set(1.5,2.1,3),o.position.set(-8.3,.9,0);const r=K(new Wn(1,.13,8,30).rotateY(Math.PI/2),e,!1);r.scale.set(1,2.3,3.2),r.position.set(-8.6,.9,0),n.add(i,s,o,r);for(const a of[-1,1]){const c=K(new jt(.75,14,10),at("#ffffff"),!1);c.position.set(-6.1,2.7,a*3.15);const l=K(new jt(.4,12,8),new rn({color:"#111827"}),!1);l.position.set(-6.55,2.8,a*3.6);const h=K(new Je(1.5,4.4,5),t);h.scale.z=.3,h.position.set(-1.5,-.2,a*5.4),h.rotation.x=a*1.9,n.add(c,l,h)}n.tail=new it,Ht(n);for(const a of[-1,1]){const c=K(new Je(1.6,5.4,5),t);c.scale.z=.35,c.rotation.set(a*.95,0,-.95),c.position.set(2,1.4,a*1.9),n.tail.add(c)}return Ht(n.tail),n.tail.position.set(8.6,.8,0),n.add(n.tail),n}function mb(){const n=new it,t=Yh("#7c2d12",1.15);t.position.set(Dr[0]+12.5,ke,Dr[1]+2),n.add(t);const{ship:e,belly:i}=Ss,s=new it,o=at("#8b5a34"),r=new ia;r.moveTo(-8.4,2.9),r.lineTo(4,3.3),r.quadraticCurveTo(8,2.6,9.6,0),r.quadraticCurveTo(8,-2.6,4,-3.3),r.lineTo(-8.4,-2.9),r.closePath();const a=K(new sa(r,{depth:2.6,bevelEnabled:!1}).rotateX(-Math.PI/2),o);a.position.y=e.y-2.65;const c=K(new Ac(r).rotateX(-Math.PI/2),at("#d9b98a"));c.position.y=e.y,s.add(a,c);for(let Y=0;Y<9;Y++){const ot=K(new xt(.07,.02,5.6),at("#b48d5c"),!1);ot.position.set(-7.6+Y*1.55,e.y+.01,0),s.add(ot)}for(const Y of[-1,1]){const ot=K(new xt(12.4,.16,.16),o);ot.position.set(-2.2,e.y+.95,Y*3.05),ot.rotation.y=Y*-.03,s.add(ot);for(let dt=0;dt<6;dt++){const $t=K(new xt(.14,.95,.14),o);$t.position.set(-8.2+dt*2.4,e.y+.47,Y*(2.9+dt*.07)),s.add($t)}}const l=K(new wt(.16,.22,10,8),at("#6b4a32"));l.position.set(1.4,e.y+5,-2.5);const h=K(new wt(.3,.3,4.6,8).rotateZ(Math.PI/2),at("#f5ead0"));h.position.set(1.4,e.y+8.6,-2.5),s.add(l),Ht(s),s.add(h);const u=[2,1].map((Y,ot)=>{const dt=ta(Y);return dt.position.set(-5.2,e.y,ot?1.9:-1.9),dt.rotation.y=Math.PI/2,s.add(dt),dt});s.position.set(e.x,0,e.z);const p=pb(),f=Array.from({length:22},(Y,ot)=>{const dt=a0(1.4+ot%3*.35),$t=ot/22*Math.PI*2,J=15+ot*5%4*6;return dt.position.set(e.x+Math.cos($t)*J*1.2,ke,e.z+Math.sin($t)*J),dt.rotation.y=.3*Math.sin(ot),dt}),g=new it;g.add(s,...f),n.add(g,p);const v=new it,m=new Be({color:"#8f3f58",emissive:"#4a1a2c",emissiveIntensity:.9,side:Gn}),d=9,y=36,M=K(new wt(d,d,y,26,1,!0).rotateZ(Math.PI/2),m,!1);v.add(M);for(const Y of[-1,1]){const ot=K(new jt(d,26,16),m,!1);ot.position.x=Y*(y/2),v.add(ot)}v.children.slice(1).forEach((Y,ot)=>{const dt=ot?1:-1;Y.geometry.dispose(),Y.geometry=new jt(d,26,12,0,Math.PI*2,0,Math.PI/2).rotateZ(-dt*(Math.PI/2))}),v.name="belly";const x=4;v.position.set(i.x,i.y+x,i.z);const E=new it,w=at("#e7c3b4",{emissive:"#5b3a35",emissiveIntensity:.8});for(let Y=0;Y<7;Y++){const ot=K(new Wn(d-.25,.32,7,34,Math.PI*1.3).rotateZ(-Math.PI*.15).rotateY(Math.PI/2),w,!1);ot.position.set(-18+Y*6,x,0),E.add(ot)}const T=K(new ln(y+13,16.2).rotateX(-Math.PI/2),at("#7a3349",{emissive:"#3b1523",emissiveIntensity:.9}),!1);T.position.y=0,E.add(T);for(let Y=0;Y<9;Y++){const ot=K(new Ri(.9+Y%3*.5,18).rotateX(-Math.PI/2),new hr({color:"#4a7fa0",emissive:"#16303f",shininess:90,transparent:!0,opacity:.75}),!1);ot.position.set(-17+Y*4.2,.02,Math.sin(Y*2.1)*5.4),E.add(ot)}const I=K(new wt(.75,.75,1.7,12).rotateX(Math.PI/2),at("#a16207",{emissive:"#3f2606",emissiveIntensity:.6}));I.position.set(-9.5,.75,-5.4);const _=K(new xt(4,.12,.3),at("#d6b27a",{emissive:"#4a3820",emissiveIntensity:.6}));_.position.set(3.5,.12,4.9),_.rotation.y=.5,E.add(I,_),Ht(E),E.position.set(i.x,i.y,i.z);const b=Af.map(([Y,ot])=>{const dt=ot>i.z?1:-1,$t=new it,J=K(new wt(.09,.12,2.6,7),at("#6b4a32",{emissive:"#2a1c12",emissiveIntensity:.8}),!1);J.position.y=1.3;const vt=at("#6b7280",{emissive:"#1f2937",emissiveIntensity:.6}),Tt=at("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.3}),tt=K(new wt(.42,.42,.85,12),vt,!1);tt.position.y=2.7;const lt=ro("#ffb347",9,.8);lt.position.y=2.7,lt.visible=!1;const bt=new re(new Ri(4.2,28).rotateX(-Math.PI/2),new rn({map:mo(),color:"#f59e0b",transparent:!0,opacity:.55,depthWrite:!1,blending:ki}));return bt.position.set(0,.05,-dt*.9),bt.visible=!1,$t.add(J,tt,lt,bt),$t.position.set(Y-i.x,0,ot-i.z+dt*1.1),E.add($t),{shade:tt,off:vt,on:Tt,shine:lt,pool:bt}}),U=new it,N=ro("#fff3c4",4),L=ro("#fbbf24",12,.5);U.add(L,N),U.position.set(e0[0]-i.x+3,2.4,0),E.add(U),n.add(v,E);const O=new it,H=Array.from({length:5},(Y,ot)=>{const dt=ta(ot+1),$t=Math.PI*(.62+ot*.19),J=Ur[0]+Math.cos($t)*4.6,vt=Ur[1]+Math.sin($t)*2.9*(ot%2?-1:1);return dt.position.set(J,Vt(J,vt),vt),dt.rotation.y=Math.atan2(Ur[0]-J,Ur[1]-vt),O.add(dt),dt});n.add(O);let z="pier",G=!1,V=0;const et=()=>{t.visible=G&&z==="pier",g.visible=G&&z==="storm",p.visible=G&&(z==="storm"||z==="ashore"),v.visible=E.visible=G&&z==="belly",O.visible=G&&(z==="ashore"||z==="city")};return n.setActive=Y=>{G=Y,et()},n.setStage=Y=>{z=Y,V=0,(Y==="pier"||Y==="storm")&&b.forEach((ot,dt)=>n.setLamp(dt,!1)),et()},n.setLamp=(Y,ot)=>{const dt=b[Y];dt.shade.material=ot?dt.on:dt.off,dt.shine.visible=dt.pool.visible=ot},n.setActive(!1),n.update=(Y,ot)=>{if(G){if(z==="pier"&&(t.position.y=ke+Math.sin(Y*1.2)*.12),z==="storm"&&(V=Math.min(1,V+ot/3.5),p.position.set(e.x+20,ke-6*(1-ur(V))+.6+Math.sin(Y*1.1)*.35,e.z),p.rotation.set(0,0,0),h.rotation.z=Math.sin(Y*2.3)*.08,u.forEach((dt,$t)=>Qr(dt,Y+$t*.7,1)),f.forEach((dt,$t)=>{const J=.5+.5*Math.sin(Y*1.9+$t*2.1);dt.scale.y=.3+J*1.1,dt.position.y=ke-.5*(1-J)})),z==="ashore"&&(V=Math.min(1,V+ot/14),p.position.set(Dr[0]+26+V*60,ke+.3-V*5+Math.sin(Y*1.4)*.3,Dr[1]-4),p.rotation.y=Math.min(1,V*5)*Math.PI),p.tail.rotation.z=Math.sin(Y*2)*.25,v.visible){const dt=1+Math.sin(Y*1.3)*.015;v.scale.set(1,dt,dt),N.scale.setScalar(4+Math.sin(Y*2.6)*.6),b.forEach(($t,J)=>$t.shine.visible&&$t.shine.scale.setScalar(9+Math.sin(Y*5+J*2)*.5))}O.visible&&H.forEach((dt,$t)=>Qr(dt,Y+$t*.9,z==="city"||Math.sin(Y*.7+$t)>.7?1:0))}},n}const vc=(n,t,e=0,i=0)=>n.animate(t,{speed:i,grounded:!0,emote:e,riding:!1,landed:9});function jh(n){const t=Vn[n%6],e=Kn(t.kind,t.palette);return e.scale.setScalar(1.2),e}function c0(n,t,e,i,s=3.4){const o=t[0]-n.position.x,r=t[1]-n.position.z,a=Math.hypot(o,r);if(a<.1)return!1;const c=Math.min(a,s*i);return n.position.x+=o/a*c,n.position.z+=r/a*c,n.position.y=Vt(n.position.x,n.position.z),n.rotation.y=Math.atan2(o,r),vc(n,e,0,s),!0}const ea=(n,[t,e])=>n.position.set(t,Vt(t,e),e),Zn=(n,t)=>(Math.sin(n*127.1+t*311.7)*43758.5453%1+1)%1;function gb(n,t,e,i){const s=new po(.01,e,28,4).rotateX(-Math.PI/2),o=s.attributes.position;for(let a=0;a<o.count;a++)o.setY(a,Vt(n+o.getX(a),t+o.getZ(a))+.07);s.computeVertexNormals();const r=K(s,at(i),!1);return r.position.set(n,0,t),r}function Vo(n,t,e,i){const s=new Be({color:"#4d9a45"}),o=new Be({color:"#7cb342"}),r=new sn(new Je(.09,1,5).translate(0,.5,0),s,t.length),a=new sn(new jt(.15,6,5).scale(1,2.1,1),o,t.length),c=[s.color.clone(),o.color.clone()],l=[new Kt(i).multiplyScalar(.85),new Kt(i)];r.castShadow=a.castShadow=!0,n.add(r,a);const h=new Set,u=new Me,p=new cs,f=new vi,g=new F,v=new F;let m="";const d={set(y,M,x=0){const E=`${y.toFixed(3)}|${M.toFixed(2)}|${x.toFixed(2)}|${h.size}`;if(E!==m){m=E,r.visible=y>.01,a.visible=y>.55,s.color.copy(c[0]).lerp(l[0],M),o.color.copy(c[1]).lerp(l[1],M),t.forEach(([w,T],I)=>{const _=h.has(I)?.12:Math.max(.001,y*e*(.8+Zn(I,5)*.4));f.set(x*(.9+Zn(I,6)*.5)+(Zn(I,7)-.5)*.16,Zn(I,8)*6,(Zn(I,9)-.5)*.16),p.setFromEuler(f),g.set(w,Vt(w,T)+.05,T),r.setMatrixAt(I,u.compose(g,p,v.set(1,_,1)));const b=new F(0,_,0).applyQuaternion(p).add(g),U=h.has(I)?.001:Math.max(.001,(y-.5)*2);a.setMatrixAt(I,u.compose(b,p,v.set(U,U,U)))});for(const w of[r,a])w.instanceMatrix.needsUpdate=!0,w.computeBoundingSphere()}},setCut(y,M=!1){y||h.clear(),t.forEach(([x,E],w)=>(M||y&&Math.hypot(y[0]-x,y[1]-E)<2.2)&&h.add(w)),m=""}};return d.set(0,0),d}function xb(){const n=new it,t=K(new jt(.2,8,6),at("#57534e"));t.scale.set(.8,.85,1.4),t.position.y=.26;const e=K(new jt(.13,8,6),at("#44403c"));e.position.set(0,.42,.24);const i=K(new Je(.05,.16,5).rotateX(Math.PI/2),at("#f59e0b"));i.position.set(0,.41,.42);const s=K(new xt(.16,.04,.3),at("#292524"));return s.position.set(0,.3,-.36),n.add(t,e,i,s),Ht(n,{key:"field-bird"})}function _b(){const n=new it,t=new it,e={path:"#d6c3a0",rock:"#b8b0a3",thorn:"#8a7a52",good:"#6b4a2f"},i=Wh+.6,s=(m,d,y,M=i-1)=>Array.from({length:d},(x,E)=>{const w=E*2.39996+y,T=M*Math.sqrt((E+.6)/d);return[m[0]+Math.cos(w)*T,m[1]+Math.sin(w)*T]});for(const m of zn){const[d,y]=m.at;if(t.add(gb(d,y,i,e[m.key])),m.key==="path")for(let M=0;M<10;M++){const[x,E]=[d-4+M*.9,y+(M%2?.35:-.35)],w=K(new Ri(.22,8).rotateX(-Math.PI/2),at("#bfa77d"),!1);w.scale.x=1.5,w.position.set(x,Vt(x,E)+.1,E),t.add(w)}if(m.key==="rock"&&s(m.at,26,1.1,i-.4).forEach(([M,x],E)=>{const w=.22+Zn(E,1)*.4,T=K(new mf(w,0),at(E%3?"#8d8880":"#a8a29e"));T.position.set(M,Vt(M,x)+w*.45,x),T.rotation.set(E,E*2,0),t.add(T)}),m.key==="good")for(let M=-3;M<=3;M++){const x=Math.sqrt(Math.max(0,(i-.5)**2-(M*1.25)**2))*2,E=K(new wt(.2,.2,x,6).rotateZ(Math.PI/2),at("#59391f"),!1);E.position.set(d,Vt(d,y+M*1.25)+.02,y+M*1.25),t.add(E)}}Ht(t),n.add(t);const o=new it,[r,a]=zn.find(m=>m.key==="thorn").at;s([0,0],34,.4,i-.5).forEach(([m,d],y)=>{for(let M=0;M<3;M++){const x=K(new Je(.09,1.2,4).translate(0,.6,0),at(y%2?"#3f5d2a":"#55652f"));x.position.set(m,Vt(r+m,a+d),d),x.rotation.set((Zn(y,M)-.5)*1.8,0,(Zn(M,y)-.5)*1.8),o.add(x)}}),Ht(o),o.position.set(r,0,a),n.add(o);const c={path:Vo(n,s(zn[0].at,14,2),.3,"#d6b25e"),rock:Vo(n,s(zn[1].at,18,2),.8,"#a98a4f"),good:Vo(n,s(Vr.at,26,2),1.5,"#e8b93a"),thorn:Vo(n,s(zn[3].at,18,2),1,"#8a8a4a")},l=Vo(n,s(Vr.at,80,4),1.6,"#eec04a"),h=new it;for(const[m,d]of s(zn[0].at,24,3,i-1.6)){const y=K(new jt(.09,6,4),at("#e9c46a"),!1);y.position.set(m,Vt(m,d)+.12,d),h.add(y)}Ht(h),n.add(h);const u=Array.from({length:4},()=>xb());n.add(...u);const p=Xh.map(m=>{const d=new it;for(let M=0;M<9;M++){const x=K(new wt(.05,.05,1.5,5).translate(0,.75,0),at("#e3b341"));x.rotation.set((Zn(M,3)-.5)*.6,0,(Zn(M,4)-.5)*.6),d.add(x)}const y=K(new wt(.26,.26,.16,10),at("#b45309"));return y.position.y=.72,d.add(y),Ht(d,{key:"sheaf"}),ea(d,m),n.add(d),d}),f={path:-1,rock:-1,thorn:-1,good:-1};let g=-1;n.reset=m=>{for(const d of zn)f[d.key]=m?99:-1;g=m?99:-1,l.setCut(null),c.good.setCut(null),p.forEach(d=>d.visible=!1)},n.sow=m=>{const d=zn.find(y=>y.at===m);d&&f[d.key]<0&&(f[d.key]=0)},n.ripen=()=>g=0,n.reap=m=>{const d=Xh.indexOf(m);d<0||(p[d].visible=!0,l.setCut(m),c.good.setCut(m))},n.reset(!1);const v=(m,d,y)=>ur(Math.min(1,Math.max(0,(m-d)/y)));return n.update=(m,d)=>{for(const b of zn)f[b.key]>=0&&(f[b.key]+=d);g>=0&&(g+=d);const y=f.path;h.visible=y>=0&&y<3.4;const[M,x]=zn[0].at;u.forEach((b,U)=>{const N=v(y,.8+U*.15,1),L=v(y,4+U*.12,1.3);if(b.visible=y>.8&&L<1,!b.visible)return;const O=U*1.7+.4,H=(1-N)*9+L*14,z=M+Math.cos(O)*(1.7+H),G=x+Math.sin(O)*(1.7+H);b.position.set(z,Vt(M,x)+.1+(1-N)*6+L*8,G),b.rotation.set(N===1&&L===0?Math.max(0,Math.sin(m*9+U))*.7:0,-O-Math.PI/2+(L?Math.PI:0),0)}),c.path.set(0,0);const E=f.rock;c.rock.set(v(E,.2,1.4),v(E,2.4,1.6),v(E,2.8,1.8)*1.1);const w=f.thorn;c.thorn.set(v(w,.4,2)*.6*(1-.35*v(w,3,2)),v(w,3,2),v(w,3,2)*.5),o.scale.y=.55+1.1*v(w,1.2,3.2);const T=v(f.good,.6,5),I=v(g,.2,3),_=v(g,1.6,2.6);c.good.set(T*(.5+.5*I),_),l.set(I,_)},n}const oo=1.35,Zh=n=>6.6-n*.62;function vb(n){const t=Zh(n),e=new it,i=K(new xt(t,oo-.08,t),at(n%2?"#c9774a":"#b9653c"));i.position.y=oo/2,e.add(i);for(const o of[.36,.72,1.08]){const r=K(new xt(t+.04,.05,t+.04),at("#8a4526"),!1);r.position.y=o,e.add(r)}for(const o of[0,1,2,3]){const r=Math.round(t/1.3);for(let a=0;a<r;a++){const c=K(new xt(.05,.32,.05),at("#8a4526"),!1),l=(a+.5-r/2)*1.3,[h,u]=o<2?[l,(o?1:-1)*t*.502]:[(o===2?1:-1)*t*.502,l];c.position.set(h,[.2,.54,.9][a%3],u),e.add(c)}}const s=K(new xt(t+.22,.12,t+.22),at("#e2b48b"));return s.position.y=oo-.06,e.add(s),Ht(e,{key:`babel-${n}`})}function yb(){const n=new it,t=Vt(...Ho),e=new it;e.position.set(Ho[0],t,Ho[1]),n.add(e);const i=K(new xt(9.5,.9,9.5),at("#d6c6a8"));i.position.y=.05;const s=new it;s.add(i);for(let L=0;L<24;L++){const O=K(new xt(.8,.36,.42),at(L%3?"#c06a3e":"#a95730"));O.position.set(7+L%4*.86,.2+Math.floor(L/8)*.38,2+Math.floor(L/4)%2*.5),s.add(O)}const o=K(new jt(1.5,14,8,0,Math.PI*2,0,Math.PI/2),at("#a8623c"));o.position.set(-8,0,2);const r=K(new wt(.55,.55,.3,12).rotateX(Math.PI/2),at("#3b1d10"),!1);r.position.set(-8,.45,3.35),s.add(o,r);const a=K(new xt(.5,17,.5),at("#7c5a3a"));a.position.set(-5.8,8.2,-1),s.add(a),Ht(s),e.add(s);const c=Array.from({length:ns},(L,O)=>{const H=vb(O);return e.add(H),H}),l=L=>.5+L*oo;let h=0,u=[];const p=()=>c.forEach((L,O)=>{L.visible=O<h,L.position.set(u[O]??0,l(O),0),L.rotation.set(0,0,0)}),f=new it,g=K(new xt(12,.36,.36),at("#8b6843"));g.position.set(-.4,0,-1);const v=K(new xt(.2,.2,1.4),at("#8b6843"));v.position.set(0,0,-.4),f.add(Ht(new it().add(g))),e.add(f);const m=new it;m.add(v);const d=K(new wt(.05,.05,2,6),at("#d6c6a8"),!1);d.position.y=-1,m.add(d),f.add(m);const y=new re(new xt(1,oo-.1,1),new Be({color:"#c9774a"}));y.castShadow=!0,y.position.y=-2-oo/2,m.add(y);const M=new Kt("#c9774a"),x=new Kt("#4ade80"),E=new it;n.add(E);const w=[[-157,410.5],[-143.5,410],[-155,413],[-145,413.5],[-160,405],[-140,405]],T=w.map((L,O)=>{const H=jh(O);return ea(H,L),E.add(H),H}),I=L=>{const{at:O}=nr[L%3];return[O[0]+(L<3?-.9:.9),O[1]-1.6]};let _=!1,b=null,U=l(0)+4.4;n.setActive=L=>{E.visible=f.visible=L},n.reset=L=>{h=L?ns:0,u=L?[.1,-.25,.2,-.1,.35,.1]:[],_=!1,b=null,U=l(h)+4.4,T.forEach((O,H)=>{ea(O,w[H]),O.rotation.y=Math.atan2(Ho[0]-w[H][0],Ho[1]-w[H][1])}),p()},n.aim=(L,O)=>{m.position.x=L,y.material.color.copy(O?x:M)},n.drop=(L,O)=>{const H=c[h];H&&(b={f:H,t:0,from:f.position.y-2-oo,x:L,landed:O,y0:l(h)},H.visible=!0,O&&(u[h]=L*.4,h+=1))},n.scatter=()=>_=!0;const N=[new F,new F,new F];return Object.defineProperty(n,"speakers",{value:N}),n.setActive(!1),n.reset(!1),n.update=(L,O)=>{if(b){const z=b;z.t+=O;const G=14*z.t*z.t;if(z.landed){const V=Math.max(z.y0,z.from-G),et=Math.min(1,z.t/.45);z.f.position.set(z.x+((u[h-1]??0)-z.x)*et,V,0),V===z.y0&&et===1&&(b=null)}else{const V=Math.sign(z.x)||1;z.f.position.set(z.x+V*z.t*5,z.from-G,0),z.f.rotation.z=-V*z.t*3,z.f.position.y<-3&&(b=null)}b||p()}if(!E.visible)return;U+=(l(Math.min(h,ns-1))+4.4-U)*Math.min(1,O*2.5),f.position.y=U;const H=Math.min(h,ns-1);y.visible=h<ns&&(!b||b.t>.7),y.scale.set(Zh(H),1,Zh(H)),T.forEach((z,G)=>{_&&c0(z,I(G),L,O)||(_&&(z.rotation.y=0),vc(z,L+G*.7,!_&&Math.sin(L*1.4+G*2)>.3||_&&G<3&&Math.sin(L*1.6+G)>0?1:0))}),N.forEach((z,G)=>z.set(T[G].position.x,T[G].position.y+3,T[G].position.z))},n}function Fl(){const n=new it,t=K(new jt(.5,10,7),at("#d8b984"));t.scale.set(1,.82,.8),t.position.y=.4;const e=K(new Je(.2,.28,8),at("#c9a56b"));e.position.y=.88;const i=K(new Wn(.15,.04,5,10).rotateX(Math.PI/2),at("#92400e"));return i.position.y=.8,n.add(t,e,i),Ht(n,{key:"grain-sack"})}function Mb(){const n=new it,[t,e]=zS,i=Vt(t,e),s=new it;s.position.set(t,i,e);const o=at("#e7d3a8"),r=(tt,lt,bt,yt,fe,ht,ct=o)=>{const P=K(new xt(tt,lt,bt),ct);P.position.set(yt,fe,ht),s.add(P)};r(11,5,6,0,2.5,0),r(11.8,.5,6.8,0,5.2,0,at("#c79a5b")),r(2.6,3.2,.2,0,1.6,3.05,at("#5b3a21")),r(3.2,.4,.4,0,3.4,3.1,at("#a16207"));for(const tt of[-3.7,3.7])r(1.2,1.2,.2,tt,3.1,3.02,at("#7c5a3a"));for(const tt of[-3.6,0,3.6]){const lt=K(new wt(1.6,1.7,3,16),at("#f0dfb8"));lt.position.set(tt,6.8,0);const bt=K(new jt(1.65,16,8,0,Math.PI*2,0,Math.PI/2),at("#b7793a"));bt.position.set(tt,8.3,0),s.add(lt,bt)}Ht(s),n.add(s);const[a,c]=$h,l=new it;l.position.set(a,Vt(a,c),c-1.8);const h=new it,u=K(new wt(.6,.75,.22,14),at("#7c5a3a"));u.position.y=.11;const p=K(new wt(.1,.13,2.9,8),at("#8b6843"));p.position.y=1.5,h.add(u,p),Ht(h);const f=new it;f.position.y=2.9;const g=K(new xt(4.4,.14,.14),at("#a16207"));f.add(g);const v=[-2.1,2.1].map(tt=>{const lt=new it;lt.position.x=tt;const bt=K(new wt(.03,.03,1.5,5),at("#d6c6a8"),!1);bt.position.y=-.75;const yt=K(new wt(.95,.7,.16,16),at("#d4a24a"));return yt.position.y=-1.55,lt.add(bt,yt),Ht(lt,{key:"scale-pan"}),f.add(lt),lt});l.add(h,f),n.add(l);const m=[[-.4,0,.2],[.4,0,.2],[0,0,-.4],[-.2,.6,0],[.3,.62,.05]].map(([tt,lt,bt])=>{const yt=Fl();return yt.scale.setScalar(.72),yt.position.set(tt,-1.5+lt,bt),v[0].add(yt),yt}),[d,y]=pc,M=new it;for(const tt of[-1,1]){const lt=K(new xt(.24,3,.24),at("#7c2d12"));lt.position.set(tt,1.5,0),M.add(lt)}const x=K(new xt(2.7,.26,.4),at("#9a3412"));x.position.y=3,M.add(x),Ht(M),M.position.set(d,Vt(d,y),y-1.8);const E=new it,w=K(new wt(.42,.62,1,16),at("#ca8a04",{emissive:"#713f12",emissiveIntensity:.3}));w.position.y=-.8,E.add(w),E.position.y=2.95,M.add(E),n.add(M);const T=28,I=new it;I.position.set(t+7.2,i,e+2),n.add(I);const b=Fl().children.map(tt=>tt).map(tt=>{const lt=new sn(tt.geometry,tt.material,T);return lt.castShadow=lt.receiveShadow=!0,lt.count=0,I.add(lt),lt}),U=tt=>Array.from({length:70},(lt,bt)=>[tt+bt%7*1.05+Zn(bt,1)*.3,378+Math.floor(bt/7)*1.5+Zn(bt,2)*.3]),N=new it,L=[U(100),U(137)].map(tt=>{const[lt,bt]=[tt[0][0]+3.2,385],yt=new ln(8.6,16.5,4,8).rotateX(-Math.PI/2),fe=yt.attributes.position;for(let ct=0;ct<fe.count;ct++)fe.setY(ct,Vt(lt+fe.getX(ct),bt+fe.getZ(ct))+.06);const ht=K(yt,at("#8a6a42"),!1);return ht.position.set(lt,0,bt),N.add(ht),Vo(n,tt,1.4,"#e8b93a")});Ht(N),n.add(N);const O=new it;n.add(O);const z=[[130,398.5],[133,399.5],[136,398.5]].map((tt,lt)=>{const bt=jh(lt+1);return ea(bt,tt),bt.rotation.y=-Math.PI/2-.5,O.add(bt),bt}),G=[[86,408],[84,411],[87,414]],V=mc.map((tt,lt)=>{const bt=jh(lt+3);O.add(bt);const yt=Fl();return yt.scale.setScalar(.8),yt.position.set(0,1.75,-.1),yt.visible=!1,bt.add(yt),{c:bt,s:yt}});let et=!1,Y=!1,ot=0,dt=!1,$t=!1,J=0,vt=0,Tt=1;return n.setScale=tt=>{Tt=tt,m.forEach((lt,bt)=>lt.visible=bt<tt)},n.setStock=(tt,lt)=>{const bt=new Me,yt=Math.min(T,Math.max(0,tt));for(const fe of b){fe.count=yt;for(let ht=0;ht<yt;ht++){const ct=Math.floor(ht/lt);fe.setMatrixAt(ht,bt.makeRotationY(Zn(ht,3)*.8).setPosition(ct*1.12,ht%lt*.72,(Zn(ht,2)-.5)*.16))}fe.instanceMatrix.needsUpdate=!0,fe.computeBoundingSphere()}},n.setLean=tt=>Y=tt,n.setMood=tt=>et=tt,n.ring=()=>J=1,n.callBrothers=()=>dt=!0,n.give=(tt,lt)=>{const bt=mc.indexOf(tt);bt>=0&&(V[bt].s.visible=!0),$t=lt},n.setActive=tt=>O.visible=tt,n.reset=tt=>{et=!1,Y=!1,ot=0,dt=$t=!1,n.setScale(1),n.setStock(tt?7:0,1),V.forEach(({c:lt,s:bt},yt)=>{ea(lt,G[yt]),bt.visible=!1})},n.setActive(!1),n.reset(!1),n.update=(tt,lt)=>{ot+=((Y?1:0)-ot)*Math.min(1,lt*1.6),Math.abs(ot-(Y?1:0))<.01&&(ot=Y?1:0);for(const bt of L)bt.set(1-.72*ot,1-.35*ot,ot*.7);vt+=(Tt*.05-vt)*Math.min(1,lt*5),f.rotation.z=vt;for(const bt of v)bt.rotation.z=-vt;J=Math.max(0,J-lt*.45),E.rotation.x=Math.sin(tt*9)*.5*J,O.visible&&(z.forEach((bt,yt)=>{vc(bt,tt+yt,et?0:Math.sin(tt*1.1+yt*2)>.4?1:0),bt.rotation.x=et?.22:0}),V.forEach(({c:bt},yt)=>{bt.visible=dt,!(!dt||c0(bt,Sb[yt],tt,lt,6))&&(bt.rotation.y=Math.PI/2+.4,vc(bt,tt+yt*.8,$t?2:0))}))},n}const Sb=mc.map(([n,t])=>[n-1.3,t]),bb=3.6;function Gd(n,t){return bb*Math.sin(Math.PI*2*n/(4.4-.2*t))}function wb(n,t=!1){return Math.min(2.6,(t?1.5:1.2)+.3*n)}const Wd=44032;function Eb(n,t){if(t<=0)return n;const e=[...n].map((i,s)=>{const o=i.charCodeAt(0)-Wd;if(o<0||o>11171||(s*7+3)%10/10>=t)return i;const a=(Math.floor(o/588)+5+s)%19,c=(Math.floor(o%588/28)+4+s*3)%21;return String.fromCharCode(Wd+a*588+c*28+(o%28&&t>.6?0:o%28))});return t>=.8?e.join("").split(" ").reverse().join(" "):e.join("")}const Fn={good:10,lean:3,eaten:6},yc=7,Tb=5,Ab=(Fn.eaten-Fn.lean)*yc;function Rb(n){if(Fn.good-n<Fn.eaten)return{stock:[n],end:"hungry",say:`한 해에 ${Fn.good-n}자루만 남아 이웃이 배고파요. ${Fn.eaten}자루는 먹어야 해요`};const t=Array.from({length:yc},(i,s)=>n*(s+1)),e=n*yc;return e<Ab?{stock:t,end:"short",say:`${e}자루로는 모자라요. 흉년에는 해마다 ${Fn.eaten-Fn.lean}자루씩, 일곱 해가 부족해요`}:{stock:t,end:"ok",say:`창고에 ${e}자루가 모였어요`}}function Cb(n,t){if(Fn.lean+n<Fn.eaten)return{stock:[t-n],end:"little",say:`거둔 ${Fn.lean}자루에 ${n}자루를 더해도 모자라요. ${Fn.eaten}자루는 있어야 해요`};const e=[];let i=t;for(let s=1;s<=yc;s++){if(i<n)return{stock:[...e,0],end:"out",say:`${s}년째에 창고가 비었어요. 조금씩 아껴서 나눠야 해요`};i-=n,e.push(i)}return{stock:e,end:"ok",say:"일곱 해를 모두 넘겼어요"}}const l0={tour:["walk","building","scooter"],story:["walk","chapter"]},Pb=6;function Ib(n,t){return{done:new Set,walked:0,last:[n,t],building:null}}function Lb(n,t,e){const i=Math.hypot(e.x-n.last[0],e.z-n.last[1]);n.last=[e.x,e.z],i<3&&(n.walked+=i),n.walked>=Pb&&n.done.add("walk"),e.nearBuilding&&n.done.add("building"),e.riding&&n.done.add("scooter"),e.inStory&&n.done.add("chapter");const s=l0[t].find(o=>!n.done.has(o))??null;if(s==="building"&&!n.building){const o=r=>{const a=r.door[0]-e.x,c=r.door[1]-e.z,l=-a*Math.sin(e.yaw)-c*Math.cos(e.yaw),h=a*Math.cos(e.yaw)-c*Math.sin(e.yaw);return Math.hypot(a,c)-.1*h+(l>0?0:1e3)};n.building=[...Ie].sort((r,a)=>o(r)-o(a))[0]}return s}function Db(n,t,e){return n==="walk"?t?"왼쪽 원을 밀어서 걸어 보세요":"W를 눌러 앞으로 걸어 보세요":n==="building"?`노란 표시를 따라 ${(e==null?void 0:e.place)??"건물"} 앞으로 가 보세요`:n==="scooter"?t?"스쿠터 옆에서 타기를 눌러 보세요":"스쿠터 옆에서 E를 눌러 타 보세요":t?"보라색 표시에서 시작 버튼을 눌러요":"보라색 표시로 가서 E로 시작해요"}const Gr=[{key:"qa",emoji:"🧩",place:"검수소",title:"꼬인 도형 풀기",brief:"꼭짓점을 끌어 꼬인 선을 풀고 검수 도장을 받아 보세요.",stamp:`검수
통과`,real:"실제 프로젝트는 PostGIS가 꼬인 자리를 찾아 주고(ST_IsValidDetail), 버튼 한 번으로 고쳐요(ST_MakeValid). 검사를 통과한 버전만 배포할 수 있어요."},{key:"sql",emoji:"📚",place:"도서관",title:"빨리 찾기",brief:"한 계정의 최근 발송 이력 20건을 두 가지 방법으로 찾아 보세요.",stamp:`281
→ 23`,real:"PostgreSQL 16에 합성 데이터 3만 건을 넣고 잰 값이에요. 조회 조건도 함께 고쳤고, 두 방법의 결과 20건은 순서까지 같았어요."},{key:"twin",emoji:"🔧",place:"관제센터",title:"터진 관 막기",brief:"물이 새는 관을 보고 잠글 밸브를 골라 보세요. 단수되는 집은 적을수록 좋아요.",stamp:`누수
차단`,real:"실제 데모에서는 관을 고르면 잠글 밸브와 단수되는 건물을 바로 계산해 보여줘요. 상수·가스·전력 세 가지 망이 있어요."}],ja=n=>Gr.some(t=>t.key===n),Li=[640,360],Xd=24,Ub=6,Nb=6e3,Za=[{name:"창고 건물",points:[[170,90],[470,270],[470,90],[170,270]]},{name:"길모퉁이 땅",points:[[150,130],[330,60],[500,130],[230,300],[430,290]]}];function zb(n,t,e,i){const s=t[0]-n[0],o=t[1]-n[1],r=i[0]-e[0],a=i[1]-e[1],c=s*a-o*r;if(Math.abs(c)<1e-9)return null;const l=((e[0]-n[0])*a-(e[1]-n[1])*r)/c,h=((e[0]-n[0])*o-(e[1]-n[1])*s)/c;return l>=0&&l<=1&&h>=0&&h<=1?[n[0]+s*l,n[1]+o*l]:null}function Fb(n,t,e){const i=e[0]-t[0],s=e[1]-t[1],o=i*i+s*s,r=o?Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/o)):0;return Math.hypot(n[0]-t[0]-i*r,n[1]-t[1]-s*r)}function $d(n){const t=n.length,e=s=>n[(s+1)%t];for(let s=0;s<t;s++)for(let o=s+2;o<t;o++){if(s===0&&o===t-1)continue;const r=zb(n[s],e(s),n[o],e(o));if(r)return{ok:!1,reason:"cross",at:r}}for(let s=0;s<t;s++)for(let o=0;o<t;o++)if(o!==s&&(o+1)%t!==s&&Fb(n[s],n[o],e(o))<Ub)return{ok:!1,reason:"touch",at:n[s]};const i=Math.abs(n.reduce((s,o,r)=>s+o[0]*e(r)[1]-e(r)[0]*o[1],0))/2;return i<Nb?{ok:!1,reason:"flat",at:[n.reduce((s,o)=>s+o[0],0)/t,n.reduce((s,o)=>s+o[1],0)/t]}:{ok:!0,area:i}}function qd(n,t,e){const i=(s,o)=>Math.max(Xd,Math.min(o-Xd,s));return n.map((s,o)=>o===t?[i(e[0],Li[0]),i(e[1],Li[1])]:s)}const Go=281,Ol=23,Ob=47,kb=n=>Math.min(Go,n+Ob),Bb=[{title:"상태",columns:"status",right:!1,note:"‘발송 완료’만 모으면 모든 계정의 이력이 섞여 있어요. 우리 계정을 또 골라내야 해요."},{title:"계정 → 상태 → 최신순",columns:"account_no, status, sent_at DESC, id DESC",right:!0,note:"우리 계정의 ‘발송 완료’ 자리로 바로 가서, 최신순으로 20건만 읽고 멈췄어요. 따로 정렬할 일도 없어요."},{title:"최신순",columns:"sent_at DESC",right:!1,note:"최신순이지만 다른 계정 이력이 사이사이 끼어 있어요. 우리 것 20건이 나올 때까지 계속 넘겨야 해요."}],Pf=[{id:"W-SRC",label:"배수지",kind:"source"},{id:"V-W1",label:"간선밸브",kind:"valve"},{id:"W-J1",label:"분기 맨홀",kind:"junction"},{id:"V-W2",label:"북측밸브",kind:"valve"},{id:"V-W3",label:"남측밸브",kind:"valve"},{id:"W-B1",label:"시청 별관",kind:"building",homes:180},{id:"W-B2",label:"복합문화센터",kind:"building",homes:120},{id:"W-B3",label:"중앙오피스텔",kind:"building",homes:310},{id:"W-B4",label:"남부주상복합",kind:"building",homes:240}],Wr=[{id:"PW-1",from:"W-SRC",to:"V-W1"},{id:"PW-2",from:"V-W1",to:"W-J1"},{id:"PW-3",from:"W-J1",to:"V-W2"},{id:"PW-4",from:"W-J1",to:"V-W3"},{id:"PW-5",from:"V-W2",to:"W-B1"},{id:"PW-6",from:"V-W2",to:"W-B2"},{id:"PW-7",from:"V-W3",to:"W-B3"},{id:"PW-8",from:"V-W3",to:"W-B4"}],kl=[{pipe:"PW-5",brief:"시청 별관으로 가는 관이 터졌어요. 어느 밸브를 잠글까요?"},{pipe:"PW-2",brief:"이번에는 가운데 굵은 관이 터졌어요. 물은 양쪽에서 새요."}],Yd=n=>Pf.find(t=>t.id===n).kind,h0=n=>Wr.find(t=>t.id===n);function f0(n,t,e){const i=new Set(n),s=new Set,o=n.filter(r=>!t(r));for(;o.length;){const r=o.shift();for(const a of Wr){if(a.id===e||a.from!==r&&a.to!==r)continue;s.add(a.id);const c=a.from===r?a.to:a.from;i.has(c)||(i.add(c),t(c)||o.push(c))}}return{nodes:i,pipes:s}}function Hb(n){const{from:t,to:e}=h0(n),i=f0([t,e],s=>Yd(s)==="valve").nodes;return new Set([...i].filter(s=>Yd(s)==="valve"))}function Mc(n,t){const{from:e,to:i}=h0(n),s=f0(["W-SRC"],a=>t.has(a),n),o=new Set(s.pipes);[e,i].some(a=>s.nodes.has(a)&&!t.has(a))&&o.add(n);const r=Pf.filter(a=>a.kind==="building"&&!s.nodes.has(a.id));return{wet:o,dry:r.map(a=>a.id),homes:r.reduce((a,c)=>a+c.homes,0)}}function Vb(n,t){const e=Hb(n),i=Mc(n,t),s=Mc(n,e).homes;return{verdict:i.wet.has(n)?"leak":i.homes>s?"wide":[...e].some(r=>!t.has(r))?"back":"ok",homes:i.homes,best:s}}const Gb="http://www.w3.org/2000/svg";function Fe(n,t,e,i){const s=document.createElementNS(Gb,n);for(const[o,r]of Object.entries(t))s.setAttribute(o,String(r));return i!==void 0&&(s.textContent=i),e==null||e.append(s),s}function Wb(n,t){let e=null;n.innerHTML=`
    <div class="room-head"><span class="emoji" aria-hidden="true"></span><div><span class="d-label"></span><h2 id="room-title" tabindex="-1"></h2></div>
      <button type="button" class="room-close" data-close aria-label="체험 닫기">✕</button></div>
    <p class="room-brief"></p>
    <div class="room-stage"></div>
    <p class="room-say" role="status"></p>
    <div class="room-acts"></div>`;const i=M=>n.querySelector(M),s=i(".room-stage"),o=i(".room-acts"),r=(M,x="")=>{i(".room-say").textContent=M,i(".room-say").className=`room-say ${x}`};function a(M,x,E="btn-primary",w=o){const T=document.createElement("button");return T.type="button",T.className=E,T.textContent=M,T.addEventListener("click",x),w.append(T),T}function c(M){i(".room-brief").textContent=M,s.replaceChildren(),o.replaceChildren(),i("h2").focus()}function l(M=0){const x=Za[M];c(`${M+1}/${Za.length} · ${x.name} — 꼭짓점을 끌어서 꼬인 선을 풀어 주세요.`);let E=x.points;const w=Fe("svg",{viewBox:`0 0 ${Li[0]} ${Li[1]}`,class:"floor",role:"group","aria-label":`꼬인 도형: ${x.name}`}),T=Fe("g",{class:"grid"},w);for(let G=40;G<Li[0];G+=40)Fe("line",{x1:G,y1:0,x2:G,y2:Li[1]},T);for(let G=40;G<Li[1];G+=40)Fe("line",{x1:0,y1:G,x2:Li[0],y2:G},T);const I=Fe("polygon",{"fill-rule":"evenodd"},w),_=Fe("g",{class:"mark"},w);Fe("circle",{r:20},_),Fe("path",{d:"M-7 -7L7 7M7 -7L-7 7"},_);const b=E.map((G,V)=>{const et=Fe("g",{class:"dot",tabindex:0,role:"button","aria-label":`꼭짓점 ${V+1}. 방향키로 옮겨요`},w);return Fe("circle",{r:15},et),Fe("text",{"text-anchor":"middle",dy:6},et,String(V+1)),et.addEventListener("keydown",Y=>{const ot={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]};ot[Y.key]&&(Y.preventDefault(),E=qd(E,V,[E[V][0]+ot[Y.key][0],E[V][1]+ot[Y.key][1]]),N())}),et}),U=a("도장 받기",()=>{if($d(E).ok){if(M+1<Za.length)return l(M+1);d("두 도형 모두 검수를 통과했어요!")}});function N(){const G=$d(E);I.setAttribute("points",E.map(V=>V.join(",")).join(" ")),w.classList.toggle("good",G.ok),b.forEach((V,et)=>V.setAttribute("transform",`translate(${E[et].join(" ")})`)),_.style.display=G.ok?"none":"",G.ok||_.setAttribute("transform",`translate(${G.at.map(Math.round).join(" ")})`),U.disabled=!G.ok,U.textContent=G.ok?M+1<Za.length?"통과! 다음 도형 →":"검수 도장 받기":"선을 풀면 통과",G.ok?r("선이 풀렸어요. 이제 면적을 제대로 잴 수 있어요.","ok"):r({cross:"빨간 표시에서 선이 서로 지나가요. 이대로는 면적도 틀리게 나와요.",touch:"꼭짓점이 다른 선에 붙어 있어요. 조금 더 떼어 주세요.",flat:"너무 납작해요. 조금 더 펼쳐 주세요."}[G.reason],"bad")}let L=null;const O=G=>{const V=w.getBoundingClientRect();return[(G.clientX-V.left)/V.width*Li[0],(G.clientY-V.top)/V.height*Li[1]]},H=(G,V)=>Math.hypot(E[V][0]-G[0],E[V][1]-G[1]);w.addEventListener("pointerdown",G=>{const V=O(G),et=E.map((Y,ot)=>ot).sort((Y,ot)=>H(V,Y)-H(V,ot))[0];H(V,et)>60||(L=et,w.setPointerCapture(G.pointerId),b[et].classList.add("held"))}),w.addEventListener("pointermove",G=>{L!==null&&(E=qd(E,L,O(G)),N())});const z=()=>{L=null,b.forEach(G=>G.classList.remove("held"))};w.addEventListener("pointerup",z),w.addEventListener("pointercancel",z),s.append(w),N()}const h=40;function u(M){const x=Math.ceil(M/h),E=Fe("svg",{viewBox:`0 0 ${h*16} ${x*16}`,class:"shelf","aria-hidden":"true"}),w=Array.from({length:M},(T,I)=>Fe("rect",{x:I%h*16+1.5,y:Math.floor(I/h)*16+1.5,width:13,height:13,rx:2.5},E));return{svg:E,fill:T=>w.forEach((I,_)=>I.classList.toggle("read",_<T))}}function p(M,x){const E=document.createElement("div");E.className="lane",E.innerHTML=`<div class="lane-top"><b>${M}</b><span class="n"></span></div>`;const w=u(x);return E.append(w.svg),s.append(E),{fill(T){w.fill(T),E.querySelector(".n").textContent=`${T}칸 읽음`}}}function f(){c("도서관에 이력 3만 건이 있어요. ACC-00001 계정의 ‘발송 완료’ 중 가장 최근 20건을 찾아 주세요. (한 칸 = 읽은 버퍼 1개)");let M=0;const x=p("① 책장을 처음부터 넘기기",Go);x.fill(0),r("먼저 색인 없이 찾아 봐요. 버튼을 눌러 책장을 넘기세요.");const E=a("📖 넘기기",()=>{if(M=kb(M),x.fill(M),M<Go){r(M>Go/2?"20건쯤은 이미 봤지만 멈출 수 없어요. 더 최근 것이 뒤에 있을지도 몰라요.":"아직이에요. 다른 계정 이력이 잔뜩 섞여 있어요.");return}E.remove(),r(`${Go}칸을 다 읽고, 모은 것을 최신순으로 정렬하고서야 20건을 골랐어요. 이번엔 색인 카드를 골라 보세요.`,"bad"),w()});function w(){const T=document.createElement("div");T.className="cards",T.setAttribute("role","group"),T.setAttribute("aria-label","색인 카드 고르기");for(const I of Bb){const _=a("",()=>{if(r(I.note,I.right?"ok":"bad"),!I.right)return _.classList.add("wrong");T.remove(),p("② 색인 카드로 찾기",Ol).fill(Ol),a("결과 보기",()=>d(`같은 20건인데 읽은 양이 ${Go}칸에서 ${Ol}칸으로 줄었어요!`)).focus()},"index-card",T);_.innerHTML=`<small>색인</small><b>${I.title}</b><code>${I.columns}</code>`}s.append(T),T.firstElementChild.focus()}}const g={"W-SRC":[52,140],"V-W1":[160,140],"W-J1":[262,140],"V-W2":[370,72],"V-W3":[370,208],"W-B1":[560,36],"W-B2":[560,106],"W-B3":[560,176],"W-B4":[560,246]},v={"W-SRC":[180,30],"V-W1":[180,98],"W-J1":[180,164],"V-W2":[92,224],"V-W3":[268,224],"W-B1":[47,316],"W-B2":[136,316],"W-B3":[224,316],"W-B4":[313,316]};function m(M=0){const{pipe:x,brief:E}=kl[M];c(`${M+1}/${kl.length} · ${E}`);const w=innerWidth<620,T=w?v:g,I=new Set,_=Fe("svg",{viewBox:w?"0 0 360 350":"0 0 640 282",class:"pipes",role:"group","aria-label":"상수관 그림. 밸브를 누르면 잠기고 열려요"}),b=Wr.map(z=>Fe("line",{x1:T[z.from][0],y1:T[z.from][1],x2:T[z.to][0],y2:T[z.to][1],class:z.id===x?"pipe broken":"pipe"},_)),U=Wr.find(z=>z.id===x),N=Fe("g",{class:"burst",transform:`translate(${(T[U.from][0]+T[U.to][0])/2} ${(T[U.from][1]+T[U.to][1])/2})`},_);Fe("circle",{r:15},N),Fe("text",{"text-anchor":"middle",dy:6},N,"💥");const L=[];for(const z of Pf){const[G,V]=T[z.id],et=Fe("g",{class:`node ${z.kind}`,transform:`translate(${G} ${V})`},_);if(z.kind==="building"){const Y=w?82:124;Fe("rect",{x:-Y/2,y:-26,width:Y,height:52,rx:9},et),Fe("text",{"text-anchor":"middle",dy:-4,class:"name"},et,z.label);const ot=Fe("text",{"text-anchor":"middle",dy:15,class:"state"},et);L.push(()=>{const dt=Mc(x,I).dry.includes(z.id);et.classList.toggle("dry",dt),ot.textContent=dt?`단수 ${z.homes}세대`:`${z.homes}세대`})}else if(z.kind==="valve"){et.setAttribute("tabindex","0"),et.setAttribute("role","switch"),et.setAttribute("aria-label",`${z.label} 잠그기`),Fe("circle",{r:30,class:"hit"},et),Fe("circle",{r:19},et);const Y=Fe("path",{d:"M-9 0H9M0 -9V9",class:"wheel"},et),ot=w&&z.id!=="V-W1"?G<180?-26:26:0,dt=w?Fe("text",{class:"name","text-anchor":ot<0?"end":"start",x:ot||26,dy:5},et):Fe("text",{class:"name","text-anchor":"middle",dy:z.id==="V-W3"?38:-28},et),$t=()=>{I.delete(z.id)||I.add(z.id),O()};et.addEventListener("click",$t),et.addEventListener("keydown",J=>{J.key!=="Enter"&&J.key!==" "||(J.preventDefault(),$t())}),L.push(()=>{const J=I.has(z.id);et.classList.toggle("shut",J),et.setAttribute("aria-checked",String(J)),Y.setAttribute("transform",J?"rotate(45)":""),dt.textContent=J?`${z.label} 잠금`:z.label})}else Fe("circle",{r:z.kind==="source"?22:9},et),z.kind==="source"&&(Fe("text",{"text-anchor":"middle",dy:7,class:"pic"},et,"💧"),Fe("text",{class:"name","text-anchor":w?"start":"middle",x:w?30:0,dy:w?5:-30},et,z.label))}function O(){const{wet:z,homes:G}=Mc(x,I);Wr.forEach((V,et)=>b[et].classList.toggle("wet",z.has(V.id))),N.classList.toggle("leaking",z.has(x));for(const V of L)V();r(I.size?`지금 ${G?`${G}세대가 단수예요`:"단수된 집은 없어요"}. ${z.has(x)?"물은 아직 새고 있어요.":"새던 물은 멈췄어요."}`:"밸브를 눌러 잠가 보세요.")}const H=a("이대로 수리 시작",()=>{const z=Vb(x,I);if(z.verdict==="leak")return r("아직 물이 새고 있어요. 배수지에서 터진 곳까지 오는 길을 막아야 해요.","bad");if(z.verdict==="wide")return r(`물은 멈췄지만 ${z.homes}세대가 단수예요. 터진 곳에 더 가까운 밸브만 잠그면 ${z.best}세대로 줄어요.`,"bad");if(z.verdict==="back")return r("위쪽 물은 멈췄지만, 아래쪽 관에 남은 물이 거꾸로 흘러나와요. 양쪽을 모두 막아 주세요.","bad");if(M+1<kl.length){r(`딱 맞아요! 단수를 ${z.best}세대로 막았어요.`,"ok"),_.classList.add("done"),H.remove(),a("다음 관 →",()=>m(M+1)).focus();return}d("두 곳 모두 막았어요! 굵은 관은 네 건물이 다 단수라 우회 급수가 필요해요.")});s.append(_),O()}function d(M){const x=e,E=Ie.find(I=>I.key===x.key);c("");const w=document.createElement("div");w.className="room-end",w.innerHTML='<span class="stamp" aria-hidden="true"></span><div><strong></strong><p></p></div>',w.querySelector(".stamp").textContent=x.stamp,w.querySelector("strong").textContent=M,w.querySelector("p").textContent=x.real,s.append(w),r("");const T=document.createElement("a");T.className="btn-primary",T.href=E.href,T.target="_blank",T.rel="noreferrer",T.textContent=E.href.includes("duduri97.github.io")?"진짜 데모 열기 ↗":"진짜 저장소 열기 ↗",T.addEventListener("click",()=>t.project(x.key)),o.append(T),a("다시 해 보기",()=>y(x),"btn-ghost"),a("섬으로 돌아가기",()=>n.close(),"btn-ghost"),T.focus(),t.solved(x.key)}function y(M){({qa:l,sql:f,twin:m})[M.key]()}return i("[data-close]").addEventListener("click",()=>n.close()),n.addEventListener("close",()=>{e=null,s.replaceChildren(),o.replaceChildren(),t.closed()}),{open(M){e||(e=Gr.find(x=>x.key===M),i(".emoji").textContent=e.emoji,i(".d-label").textContent=`${e.place} · 30초 체험`,i("h2").textContent=e.title,y(e),n.showModal(),i("h2").focus(),t.started(M))},get current(){return(e==null?void 0:e.key)??null}}}const vs=(n,t)=>{var e,i;return(i=(e=window.portalBeacon)==null?void 0:e.trackWorld)==null?void 0:i.call(e,n,t)},Et=n=>document.getElementById(n),Pr=matchMedia("(prefers-reduced-motion: reduce)").matches,Ii=matchMedia("(pointer: coarse)").matches,Xs=Ii||Math.min(innerWidth,innerHeight)<600,rc=Et("d-menu");document.addEventListener("click",n=>{rc.open&&!rc.contains(n.target)&&(rc.open=!1)});function Xb(){try{const n=document.createElement("canvas");return!!(n.getContext("webgl2")||n.getContext("webgl"))}catch{return!1}}Xb()?$b():(Et("intro").hidden=!0,Et("nogl").hidden=!1);function Qi(n,t){try{const e=localStorage.getItem(n);return e?JSON.parse(e):t}catch{return t}}function ts(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}function $b(){const n=Et("world"),t=new Ny({canvas:n,antialias:!Xs,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,Xs?1.25:1.75)),t.shadowMap.enabled=!Xs,t.shadowMap.type=Zd,t.outputColorSpace=$e;const e=Zy(),i=CM(),s=Math.min(8,t.capabilities.getMaxAnisotropy()),o=TM(e,{anisotropy:s,lowPower:Xs}),{scene:r,ground:a,sun:c,hemi:l,sea:h}=o,u=jM(i,{anisotropy:s,lowPower:Xs});r.add(u.group);const p=bS();r.add(p);const f=[a,u.ground,u.group.getObjectByName("bridge-deck")],g=new Td(Rd(e,i)),v=new Td([...Rd(e,i),...NS]);let m=g;function d(){m=q==="story"?v:g,no(_.x,_.z,m)&&!no(_.x,_.z,g)&&(_=ko(..._.x<0?js:pc))}const y=new di(55,1,.3,2e3),M="duduri97-world-visited",x="duduri97-world-char",E="duduri97-world-coins",w="duduri97-world-missions",T=new URLSearchParams(location.hash.slice(1)).get("at"),I=Ie.find(S=>S.key===T);let _=ko(...I?I.door:Xy),b=0,U=.36,N=Ii?17:15,L=null,O=[],H=null,z=!1,G=0,V=!1,et=!1,Y=null,ot=Qi(x,"hanbok");ot in jp||(ot="hanbok");let dt=0,$t=0,J=-1,vt=!0;const Tt=new Set,tt={x:0,y:0},lt=new Set(Qi(M,[])),bt="duduri97-world-trials",yt=new Set(Qi(bt,[]).filter(ja));let fe=lt.size>=Ie.length;const ht=new Set(Qi(E,[])),ct=Qi(w,{});let P=null,At=0,gt=0,Ct=dS,Mt=null,ie=Il(_.x,_.z),Ot=-10;const D="duduri97-world-mode",R="duduri97-world-story";let q=Qi(D,"tour")==="story"?"story":"tour";const Q=Qi(R,[]).filter(S=>Dc.some(A=>A.key===S));let k=null,nt=[...er],kt="wait",Pt=0,It=null,se=0,St=0,Xt=!1,te=0,oe=0,Wt=0,ve=0,pe=!1,be=1,X=0,Dt=1,st=null;const pt="duduri97-world-guide";let Lt=!I&&!lt.size&&!Q.length&&!Qi(pt,0)?Ib(_.x,_.z):null,Ut=null,ee=null,Ee=Kn(ot);r.add(Ee);const Qe=SS();Qe.visible=!1;function Ue(S){ot=S,ts(x,S),r.remove(Ee),Ee=Kn(S),r.add(Ee),Ee.add(Qe,Ye),document.querySelectorAll(".pick-item").forEach(A=>A.setAttribute("aria-checked",String(A.dataset.char===S)))}Ee.add(Qe),Qe.position.set(0,1.25,-.62);const Ye=new it;Ee.add(Ye);const Xn=qS();Xn.position.set(.55,.55,.25);const Ds=Cf();Ds.position.set(.35,.85,.2);const Us=ab();Us.position.set(.55,.45,.25);const ci=r0();ci.position.set(.45,.9,.35);const Hi=$S(),$n=YS(),Ln=jS(),li=ZS(),Vi=KS(),Ns=QS(),ls=sb(),mn=ob(),yi=cb(),Mi=lb(),Qn=ub(),hs=db(),ti=mb(),Gi=_b(),C=yb(),W=Mb();r.add(Hi,$n,Ln,li,Vi,Ns,ls,mn,yi,Mi,Qn,hs,ti,Gi,C,W);const Z=[];u.group.traverse(S=>{const A=S.material;(A==null?void 0:A.name)==="big-tree-leaf"&&!Z.includes(A)&&Z.push(A)});let j=[],$=[],mt=null,Nt=0;function Ft(S,A){S==="creation"&&ls.setDay(A?7:0,!0),S==="noah"&&(j=[],$=[],mn.pairs.forEach((B,ut)=>mn.resetPair(ut,A)),mn.setRain(!1),mn.setRainbow(A,!0)),S==="cana"&&(tr.forEach((B,ut)=>yi.setFilled(ut,A)),yi.setWine(A),yi.setFeast(A)),S==="samaritan"&&(Mi.setStage(A?"inn":"lying"),mt=null),S==="zacchaeus"&&(Qn.setActive(!1),Qn.setStage(A?"home":"before"),io.forEach((B,ut)=>Qn.setRepaid(ut,A)),It=null),S==="water"&&(hs.setStage("shore"),se=0),S==="jonah"&&(ti.setActive(!1),ti.setStage("pier"),mn.setRain(!1)),S==="sower"&&Gi.reset(A),S==="babel"&&(C.setActive(!1),C.reset(A),oe=At,Wt=ve=0,pe=!1),S==="joseph"&&(W.setActive(!1),W.reset(A),be=1,X=0,st=null)}for(const S of["creation","noah","cana","samaritan",...Ui.map(A=>A.key)])Ft(S,Q.includes(S));Q.includes("bread")&&(ys.forEach((S,A)=>$n.setShared(A,!0)),$n.setBaskets(!0)),Q.includes("sheep")&&Ln.setLostAt("fold"),Q.includes("home")&&(Vi.visible=!0,kt="feast");const qt=Js.map(S=>{const A=Vn[S.look],B=Kn(A.kind,A.palette);return B.position.set(S.x,Vt(S.x,S.z),S.z),B.rotation.y=S.heading,r.add(B),B}),le=Js.map(S=>{const A=document.createElement("div");return A.className="lm-label npc",A.innerHTML=`<b>💬</b>${S.name}`,Et("labels").appendChild(A),A}),ue=nr.map(()=>{const S=document.createElement("div");return S.className="lm-label npc say",S.style.display="none",Et("labels").appendChild(S),S});let Bt=null,me=eS.map(([S,A,B],ut)=>KM(ut,S,A,B));const Le=me.map((S,A)=>{const B=mS(["#4f46e5","#0d9488","#e11d48","#d97706"][A%4]);return r.add(B),B});let ae=null,Xe=0;const ye=iS(i,(S,A)=>!no(S,A,g));d();const Jt=xS(ye);r.add(Jt.mesh);const fn=_S();r.add(fn);const De=MS();r.add(De);const qn=yS();r.add(qn),ct.lanterns&&i.lanterns.forEach((S,A)=>u.setLantern(A,!0));const Wi=Ie.map(S=>{const A=document.createElement("div");return A.className="lm-label",A.innerHTML=`<b>${S.no}</b>${S.place} <small>${S.name}</small>`,Et("labels").appendChild(A),A});function tn(){if(Et("quest-count").textContent=`${lt.size}/${Ie.length}`,Et("quest-list").innerHTML=Ie.map(S=>`<li class="${lt.has(S.key)?"done":""}"><button type="button" data-go="${S.key}"><span class="n">${lt.has(S.key)?"✓":S.no}</span>${S.emoji} ${S.place}<span class="go">${yt.has(S.key)?"🏅 체험":lt.has(S.key)?"봤어요":"가기 →"}</span></button></li>`).join(""),Wi.forEach((S,A)=>S.classList.toggle("done",lt.has(Ie[A].key))),Et("mode-switch").textContent=q==="story"?"🗺️ 미니 미션":"📖 이야기 여정",q==="story"){Et("side-title").textContent="📖 이야기 여정",Et("side-count").textContent=`${As.filter(ft=>Q.includes(ft.key)).length}/${As.length}`;const S=ft=>{const rt=(k==null?void 0:k.key)===ft.key,Qt=Q.includes(ft.key),Gt=Rf(ft.key,Q),Ze=rt?"진행 중":Qt?ft.motif:Gt?"시작점 →":"🔒";return`<li class="story ${rt?"now":""} ${Qt?"done":""} ${Gt?"":"locked"}"><button type="button" data-chapter="${ft.key}" ${Gt?"":"disabled"}>${Qt?"✓":ft.emoji} ${ft.extra?"":`${_s(ft)} `}${ft.title}<span class="stars">${Ze}</span></button></li>`},A=Ui.filter(ft=>Q.includes(ft.key)).length;Et("side-list").innerHTML=`${As.map(S).join("")}<li class="story-more"><span>덧붙인 이야기</span><small>${A}/${Ui.length} · 순서 없이</small></li>${Ui.map(S).join("")}`;const B=Et("side-list").querySelector(".now"),ut=Et("quest");B&&(ut.scrollTop+=Math.max(0,B.getBoundingClientRect().bottom-ut.getBoundingClientRect().bottom+12))}else{const S=oi.filter(A=>ct[A.key]).length;Et("side-title").textContent="미니 미션",Et("side-count").textContent=`${S}/${oi.length}`,Et("side-list").innerHTML=oi.map(A=>{const B=(P==null?void 0:P.key)===A.key,ut=ct[A.key]?"★".repeat(ct[A.key])+"☆".repeat(3-ct[A.key]):"";return`<li class="${B?"now":""}"><button type="button" data-mission="${A.key}">${A.emoji} ${A.title}<span class="stars">${B?"진행 중":ut||"시작점 →"}</span></button></li>`}).join("")}Et("coin-count").textContent=`🪙 ${ht.size}/${Br}`}Et("quest-list").addEventListener("click",S=>{const A=S.target.closest("button[data-go]");A&&yn(A.dataset.go)}),Et("side-list").addEventListener("click",S=>{const A=S.target.closest("button[data-chapter]");if(A&&!k){const ft=si(A.dataset.chapter);gn(ft.start[0],ft.start[1],`${ft.emoji} ${_s(ft)} ${ft.title}`);return}const B=S.target.closest("button[data-mission]");if(!B||P)return;const ut=oi.find(ft=>ft.key===B.dataset.mission);gn(ut.start[0],ut.start[1],`${ut.emoji} ${ut.title}`)});function Xi(S){S!==q&&(P&&aa(),k&&zc(!1),q=S,d(),ts(D,S),document.querySelectorAll(".mode-item").forEach(A=>A.setAttribute("aria-checked",String(A.dataset.mode===S))),H=null,S==="story"&&He(),tn())}function He(){var B;const S=qh(Q)??((B=Ui.find(ut=>!Q.includes(ut.key)))==null?void 0:B.key);if(!S)return;const A=si(S);H={x:A.start[0],z:A.start[1],label:`${A.emoji} ${_s(A)} ${A.title}`}}Et("mode-switch").addEventListener("click",()=>{Xi(q==="story"?"tour":"story"),Et("intro").hidden&&(q==="story"?Ve("story","이야기 여정","📖 여덟 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요."):ce("🗺️ 미니 미션으로 바꿨어요",1500),n.focus())}),Et("quest").addEventListener("click",S=>{innerWidth<=760&&!S.target.closest("button")&&Et("quest").classList.toggle("open")});function wn(S,A){return Cd(_.x,_.z,S,A)}function Yn(S,A){return as(S,A)>0||A>60}function yn(S){const A=Ie.find(B=>B.key===S);A&&(ae!==null&&xo(),O=Yn(_.x,_.z)?[...Cd(_.x,_.z,0,24),...bd(0,24,S)]:bd(_.x,_.z,S),L=O.shift()??null,H={x:A.door[0],z:A.door[1],label:`${A.emoji} ${A.place}`},z=!0,G=0,n.focus())}function gn(S,A,B){ae!==null&&xo(),O=wn(S,A),L=O.shift()??null,H={x:S,z:A,label:B},z=!0,G=0,n.focus()}const gr=()=>Et("toast").hidden=!0;function ce(S,A=3500){const B=Et("toast");B.textContent=S,B.hidden=!1,clearTimeout(B._h),B._h=window.setTimeout(()=>B.hidden=!0,A)}let If=0;function Ve(S,A,B,ut="",ft=2900){const rt=Et("banner");rt.className=`banner ${S}`,Et("banner-kicker").textContent=A,Et("banner-title").textContent=B,Et("banner-sub").textContent=ut,rt.hidden=!0,rt.offsetWidth,rt.hidden=!1,clearTimeout(If),If=window.setTimeout(()=>rt.hidden=!0,ft)}function Lf(S){var Qt;const A=Et("card");if(!S){A.hidden=!0,A.innerHTML="";return}const B=S.href.includes("duduri97.github.io"),ut=Gr.find(Gt=>Gt.key===S.key),ft=ut&&!yt.has(S.key),rt=ut?`<button type="button" class="${ft?"btn-primary":"btn-ghost"}" data-try>${ut.emoji} 30초 체험${ft?"":" 다시"}</button>`:"";A.innerHTML=`
      <div class="card-top"><span class="emoji" aria-hidden="true">${S.emoji}</span><div><span class="d-label">${S.no} · ${S.place}</span><h2>${S.name}</h2></div></div>
      <p>${S.line}</p>
      <span class="stat">${S.stat}</span>
      <div class="actions">
        ${ft?rt:""}
        <a class="${ft?"btn-ghost":"btn-primary"}" href="${S.href}" target="_blank" rel="noreferrer" data-open>${B?"데모 열기 ↗":"저장소 열기 ↗"}</a>
        ${B?`<a class="btn-ghost" href="https://github.com/duduri97/${S.repo}" target="_blank" rel="noreferrer">GitHub</a>`:""}
        ${ft?"":rt}
      </div>
      ${Ii?"":`<span class="hint">${ut?"<kbd>E</kbd> 체험 · ":""}<kbd>Enter</kbd> ${B?"데모":"저장소"} 열기 · 계속 걸으면 닫혀요</span>`}`,A.hidden=!1,vs("world_card_opened",S.key),H&&Math.hypot(H.x-S.door[0],H.z-S.door[1])<2&&(H=null),lt.has(S.key)||(lt.add(S.key),ts(M,[...lt]),tn(),(Qt=window.portalBeacon)==null||Qt.trackAction(),!fe&&lt.size>=Ie.length?(fe=!0,ce("🎉 프로젝트 5곳을 모두 둘러봤어요! 고마워요.",5e3)):ce(`${S.emoji} ${S.place} 발견! (${lt.size}/${Ie.length})`,2200))}Et("card").addEventListener("click",S=>{Y&&S.target.closest("[data-open]")&&vs("world_project_opened",Y.key),Y&&S.target.closest("[data-try]")&&Df(Y.key)});const go=Wb(Et("room"),{started:S=>vs("world_try_started",S),solved:S=>{vs("world_try_completed",S),yt.add(S),ts(bt,[...yt]),tn()},project:S=>vs("world_project_opened",S),closed:()=>{Y&&Lf(Y),n.focus(),yt.size===Gr.length&&!Qi(bt+"-all",0)&&(ts(bt+"-all",1),ce("🏅 체험 세 곳을 모두 풀었어요! 고마워요.",5e3))}});function Df(S){!ja(S)||go.current||(Tt.clear(),tt.x=tt.y=0,L=null,O=[],go.open(S))}function Uf(S){Lt&&(Lt=null,Ut=null,ts(pt,1),Et("guide").hidden=!0,S&&(vs("world_guide_completed",q),q==="tour"&&ce("👍 이제 자유롭게 다녀요. 남쪽 돌다리를 건너면 한옥 마을이에요 🏯",4500)))}function u0(){if(!Lt||Et("intro").hidden===!1)return;const S=Lb(Lt,q,{x:_.x,z:_.z,yaw:b,nearBuilding:!!Y,riding:ae!==null,inStory:!!k});if(!S)return Uf(!0);const A=!P&&!k;if(S!==Ut||Et("guide").hidden===A){Ut=S;const B=l0[q];Et("guide-n").textContent=`${B.indexOf(S)+1}/${B.length}`,Et("guide-text").textContent=Db(S,Ii,Lt.building),Et("guide").hidden=!A}}function Nf(){var A;if(!Lt||P||k)return null;if(Ut==="building")return((A=Lt.building)==null?void 0:A.door)??null;if(Ut!=="scooter")return null;const S=[...me].sort((B,ut)=>Math.hypot(B.x-_.x,B.z-_.z)-Math.hypot(ut.x-_.x,ut.z-_.z))[0];return[S.x,S.z]}Et("guide-skip").addEventListener("click",()=>{Uf(!1),n.focus()});function d0(S){Bt={npc:S,line:0},Et("talk-name").textContent=S.name,Et("talk-line").textContent=S.lines[0],Et("talk").hidden=!1,Et("card").hidden=!0}function p0(){if(Bt){if(Bt.line+=1,Bt.line>=Bt.npc.lines.length)return Uc();Et("talk-line").textContent=Bt.npc.lines[Bt.line]}}function Uc(){Bt=null,Et("talk").hidden=!0,Y&&(Et("card").hidden=!1)}function m0(S){ae=S.id,L=null,O=[],dt=0,_={..._,x:S.x,z:S.z,y:S.y,vy:0,grounded:!0,heading:S.heading},b=S.heading+Math.PI,ce("🛴 스쿠터 탑승! W 가속 · S 브레이크 · A/D 방향 · H 경적",2600)}function xo(){if(ae===null)return;const S=me[ae];me[ae]={...S,speed:0};const[A,B]=tS(S,m);_=ko(A,B),_.heading=S.heading,ae=null}function zf(){if(Bt)return{label:"다음",run:p0};if(k){const S=ae===null&&!st&&At>=Wt?HS(k,_.x,_.z,gt):null;if(S)return{label:S,run:()=>$f(!0)}}else if(q==="story"&&!P&&ae===null){const S=OS(_.x,_.z,Q);if(S)return{label:`${S.emoji} ${S.extra?S.title:_s(S)} 시작`,run:()=>v0(S.key)}}if(!P&&!k&&q==="tour"){const S=uS(_.x,_.z);if(S)return{label:`${S.emoji} ${S.title} 시작`,run:()=>g0(S.key)}}if(ae===null){const S=PM(_.x,_.z);if(S)return{label:`💬 ${S.name}`,run:()=>d0(S)};if(Y&&!k&&!P&&ja(Y.key)){const{key:B}=Y;return{label:`${Gr.find(ut=>ut.key===B).emoji} 체험`,run:()=>Df(B)}}const A=QM(me,_.x,_.z);return A?{label:"🛴 타기",run:()=>m0(A)}:null}return{label:"내리기",run:xo}}function Nc(){var S;(S=zf())==null||S.run()}let hi=null;function Ff(){try{hi??(hi=new AudioContext);const S=hi.currentTime;for(const[A,B]of[[660,0],[880,.14]]){const ut=hi.createOscillator(),ft=hi.createGain();ut.type="square",ut.frequency.value=A,ft.gain.setValueAtTime(1e-4,S+B),ft.gain.exponentialRampToValueAtTime(.05,S+B+.02),ft.gain.exponentialRampToValueAtTime(1e-4,S+B+.12),ut.connect(ft).connect(hi.destination),ut.start(S+B),ut.stop(S+B+.13)}}catch{}ce("빵빵! 🛴",900)}function zs(S){ae===null&&(dt=S,$t=At+(S===2?3.2:2))}function g0(S){const A=oi.find(B=>B.key===S);P=lS(S,At),H=null,L=null,O=[],S==="delivery"&&(Qe.visible=!0),S==="lanterns"&&(i.lanterns.forEach((B,ut)=>u.setLantern(ut,!1)),Nl(Ct).night<.6&&(Mt=pS(Ct)+pi*.06,ce("🌇 해가 지는 중이에요…",2200))),Ve("start","MISSION",`${A.emoji} ${A.title}`,A.brief),tn(),ca()}function aa(){(P==null?void 0:P.key)==="delivery"&&(Qe.visible=!1),(P==null?void 0:P.key)==="lanterns"&&!ct.lanterns&&i.lanterns.forEach((S,A)=>u.setLantern(A,!1)),(P==null?void 0:P.key)==="lanterns"&&ct.lanterns&&i.lanterns.forEach((S,A)=>u.setLantern(A,!0)),P=null,tn(),ca()}function ca(){const S=Et("run");if(S.classList.toggle("story",!!k),k){const B=si(k.key);S.hidden=!1,S.innerHTML=`<span>${B.emoji} ${B.extra?"":`${_s(B)} `}${B.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,Et("run-p").textContent=Vf(),Et("run-stop").addEventListener("click",()=>{ce("이야기를 멈췄어요. 보라색 표시에서 다시 시작할 수 있어요.",2200),zc(!1),n.focus()});return}if(!P){S.hidden=!0,S.innerHTML="";return}const A=oi.find(B=>B.key===P.key);S.hidden=!1,S.innerHTML=`<span>${A.emoji} ${A.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,Et("run-stop").addEventListener("click",()=>{ce("미션을 멈췄어요.",1500),aa(),n.focus()})}function x0(){var Qt;if(!P)return;const S=oi.find(Gt=>Gt.key===P.key),A=new Set(P.done),B=fS(P,i,_.x,_.z,At),ut=At-P.startedAt,ft=Et("run-t");if(ft){const Gt=S.limit?Math.max(0,S.limit-ut):ut;ft.textContent=`${Math.floor(Gt/60)}:${String(Math.floor(Gt%60)).padStart(2,"0")}`,ft.classList.toggle("low",!!S.limit&&Gt<15)}const rt=Et("run-p");if(rt&&(rt.textContent=P.key==="delivery"?"→ 전망대":`${P.done.size}/${P.key==="errors"?5:i.lanterns.length}`),P.key==="lanterns")for(const Gt of P.done)A.has(Gt)||u.setLantern(Gt,!0);if(B)if(B.kind==="progress")ce(P.key==="errors"?`🧩 꼬인 도형을 고쳤어요 (${B.done}/${B.total})`:`🏮 청사초롱을 켰어요 (${B.done}/${B.total})`,1600);else if(B.kind==="success"){const Gt=ct[B.key]??0;ct[B.key]=Math.max(Gt,B.stars),ts(w,ct),Ve("ok","MISSION CLEAR",`${"★".repeat(B.stars)}${"☆".repeat(3-B.stars)}`,`${S.title} 성공! ${Math.round(B.seconds)}초`),(Qt=window.portalBeacon)==null||Qt.trackAction(),aa()}else Ve("fail","MISSION FAILED","아쉬워요!",`${B.reason}. 시작점에서 다시 도전해요.`),aa()}function _0(){Ye.remove(Xn,Ds,Us,ci),Ln.lost.parent===Ye&&Ln.setLostAt(Q.includes("sheep")?"fold":"hill")}function la(S,A,B){_=ko(S,A),L=null,O=[],Tt.clear(),B&&(b=Nr([S,A],B),_.heading=b+Math.PI),pa=!0}function Of(S,A){Pl()!==A&&(Wy(A),se=0,A?la(...Ss[A].spawn,A==="water"?bs:[Ss[A].x+200,Ss[A].z]):la(...S.start,[0,S.start[1]]))}function kf(S){if(S==="sea")Cl(!1),Hi.setOpen(!1);else if(S==="bread"){const A=Q.includes("bread");ys.forEach((B,ut)=>$n.setShared(ut,A)),$n.setBaskets(A)}else if(S==="sheep")Ln.setLostAt(Q.includes("sheep")?"fold":"hill");else if(S!=="home")Ft(S,Q.includes(S));else{const A=Q.includes("home");Vi.visible=A,kt=A?"feast":"wait",nt=[...er]}}function v0(S){var ut;const A=si(S);ae!==null&&xo(),ee&&Ft(ee.key,!0),ee=null,k=kS(S,gt),H=null,L=null,O=[],kf(S),S==="bread"&&(ys.forEach((ft,rt)=>$n.setShared(rt,!1)),$n.setBaskets(!1),Ye.add(Xn)),S==="sheep"&&(Ln.setLostAt("hill"),Ye.add(Ds)),(S==="creation"||S==="cana")&&Ft(S,!1),A.extra&&Ft(S,!1),S==="zacchaeus"&&Qn.setActive(!0),S==="jonah"&&ti.setActive(!0),S==="babel"&&C.setActive(!0),S==="joseph"&&W.setActive(!0),S==="noah"&&(Ft("noah",!1),mn.setRain(!0)),S==="samaritan"&&(Ft("samaritan",!1),mt=[_.x-1.6,_.z-1.6],Mi.startPassers()),S==="home"&&(Vi.visible=!1,kt="wait",nt=[...er]);const B=Nl(Ct);A.time==="night"&&B.night<.6?(Mt=Ya(Ct,.86,pi),ce("🌙 밤이 되는 중이에요…",2200)):A.time==="dusk"&&!(B.dusk>.4&&B.phase>.5)?(Mt=Ya(Ct,.73,pi),ce("🌇 해가 지는 중이에요…",2200)):A.time==="before-dawn"&&!(B.phase>.05&&B.phase<.18)&&(Mt=Ya(Ct,.1,pi),ce("🌌 새벽이 오기 전, 어두운 밤이에요…",2200)),Pt=At+1.5,Ve("story",`${_s(A)} · 이야기 여정`,`${A.emoji} ${A.title}`,A.intro,4200),(ut=window.portalBeacon)==null||ut.trackAction(),vs("world_story_started",S),tn(),ca()}function zc(S){if(!k)return;const A=k.key;k=null,S&&vs("world_story_completed",A),_0(),Of(si(A),null),!S||A==="water"?kf(A):si(A).extra&&(ee={key:A,until:At+9}),tn(),ca()}function Bf(S){try{hi??(hi=new AudioContext);const A=hi.currentTime,B=hi.createOscillator(),ut=hi.createGain();B.type="sawtooth",B.frequency.setValueAtTime(520,A),B.frequency.linearRampToValueAtTime(430,A+.45);const ft=hi.createOscillator(),rt=hi.createGain();ft.frequency.value=22,rt.gain.value=30,ft.connect(rt).connect(B.frequency),ut.gain.setValueAtTime(1e-4,A),ut.gain.exponentialRampToValueAtTime(Math.max(2e-4,.05*S),A+.05),ut.gain.exponentialRampToValueAtTime(1e-4,A+.5),B.connect(ut).connect(hi.destination),B.start(A),ft.start(A),B.stop(A+.52),ft.stop(A+.52)}catch{}}function Hf(){if(!k||It!==null)return null;const S=so(k);return S.hidden||Fc()?null:S.targets.includes("father")?nt:zd(k,_.x,_.z)}const Fc=()=>(k==null?void 0:k.key)==="babel"&&k.step===0&&Math.hypot(_.x-js[0],_.z-js[1])<4;let _o=0;function Vf(){if(!k)return"";const S=so(k);if(k.key==="sheep"&&k.step===0){const A=Fd(Math.hypot(qo[0]-_.x,qo[1]-_.z));return A>.88?"바로 옆이에요!":A>.7?"메에— 아주 가까워요":A>.45?"메에— 소리가 커져요":A>.2?"메에… 멀리서 들려요":"소리가 안 들려요"}if(k.key==="creation")return`${S.hint} (${k.done.size}/7일)`;if(k.key==="noah"&&k.step===0)return`${S.hint} (${k.done.size}/7쌍)`;if(k.key==="cana"&&k.step<6){const A=Math.floor(k.step/2)*2+(k.step%2===1?k.done.size:0);return`${S.hint} · 항아리 ${A}/6`}if(k.key==="bread"&&k.step===0)return`${S.hint} (${k.done.size}/${S.targets.length}) · 떡 5 · 물고기 2`;if(k.key==="water"&&k.step===1)return se>.05?"가라앉고 있어요! 불빛 쪽으로 눈을 돌려요":S.hint;if(k.key==="sower"&&gc(k,gt))return k.step===1?"🌱 씨앗마다 어떻게 되는지 지켜봐요":"🌾 이삭이 익어 가요…";if(k.key==="babel"&&k.step===0)return`${S.hint} (${k.done.size}/${ns}층)`;if(k.key==="joseph"&&k.step<2){if(st){const A=Math.min(st.run.stock.length,Math.floor((gt-st.from)/kc)+1);return`${st.lean?"🍂 흉년":"🌾 풍년"} ${A}년째 · 창고 ${Math.max(0,st.run.stock[A-1])}자루`}return k.step===0?`거둔 ${Fn.good}자루 중 ${be}자루 모으기 · 한 해에 ${Fn.eaten}자루는 먹어요`:`거둔 ${Fn.lean}자루에 ${be}자루 보태기 · 한 해에 ${Fn.eaten}자루 필요 · 창고 ${X}`}return S.targets.length>1?`${S.hint} (${k.done.size}/${S.targets.length})`:S.hint}function y0(S){if(S.kind==="other"){if(S.key==="sower"&&ce(zn.find(A=>A.at===S.at).fate,3400),S.key==="babel"){const{hello:A}=nr.find(B=>B.at===S.at);zs(1),ce(`${A} 👋 말은 달라도 반갑게 손을 흔들어요. 말이 통하는 이웃은 어디 있을까요?`,3200)}S.key==="joseph"&&(be=be%Tb+1,W.setScale(be));return}S.key==="babel"&&(C.drop(ha(),!1),ve+=1,Wt=At+.9,ce("🧱 앗, 비껴갔어요. 초록빛일 때 다시 놓아 봐요",1800)),S.key==="joseph"&&Xf(S.step===1)}const Gf=()=>(k==null?void 0:k.key)==="babel"&&k.step===0?k.done.size:0,ha=()=>Gd(At-oe,Gf()),Oc=()=>Math.abs(ha())<wb(ve,Ii),kc=.55,Wf=S=>S?Cb(be,X):Rb(be);function Xf(S){st={run:Wf(S),lean:S,from:gt},gr(),S||(Dt=be),W.ring(),W.setMood(st.run.end==="hungry"||st.run.end==="little")}function M0(){if(!st)return;const{run:S,lean:A,from:B}=st,ut=Math.floor((gt-B)/kc);W.setStock(S.stock[Math.min(ut,S.stock.length-1)],Dt),!(gt-B<Math.max(3,S.stock.length)*kc+.4)&&(st=null,S.end!=="ok"?(ce(`🏺 ${S.say}. 저울을 바꾸고 다시 종을 쳐 봐요`,4600),W.setMood(!1),W.setStock(A?X:0,Dt)):A?(W.callBrothers(),Ve("story","요셉의 창고","👣 먼 길을 온 사람들","흉년을 피해 곡식을 구하러 왔어요. 그런데… 낯익은 얼굴이에요.")):(X=S.stock[S.stock.length-1],be=1,W.setScale(1),W.setLean(!0),Ve("story","요셉의 창고","🍂 흉년이 왔어요",`창고에 ${X}자루가 있어요. 이제 해마다 얼마씩 나눌까요?`)))}function S0(S){var B,ut;if(S.kind==="other"||S.kind==="miss")return y0(S);const A=si(S.key);switch(S.effect){case"create":case"rest":{const ft=S.kind==="step"?S.done:7;ls.setDay(ft),ft===1&&(Mt=Ya(Ct,.3,pi));const rt=[["💡 빛이 생겼어요","깜깜한 어둠 속에 첫 빛이 비쳐요"],["☁️ 하늘과 물","위로는 구름, 아래로는 물이 나뉘어요"],["🌱 땅과 풀과 나무","분수 둘레에 풀꽃과 나무가 자라요"],["☀️ 해와 달","낮과 밤을 비출 빛이 걸렸어요"],["🐟 물고기와 새","물에는 물고기, 하늘에는 새가 날아요"],["🐄 들짐승과 사람","동물들이 모이고, 사람도 함께 있어요"]];ft<7?Ve("story",`${["첫","둘","셋","넷","다섯","여섯"][ft-1]}째 날`,rt[ft-1][0],rt[ft-1][1],2400):zs(1);break}case"gather":{const ft=Hr.findIndex(rt=>rt===S.at);if(ft>=0&&!j.includes(ft)){j.push(ft);const rt=mn.pairs[ft].position;$.push([rt.x,rt.z]),ce(`🐾 ${tb[o0[ft]]} 한 쌍이 따라와요 (${j.length}/${Hr.length})`,2e3)}j.length===Hr.length&&Ve("story","노아의 방주","🐾 일곱 쌍이 다 모였어요","서쪽 바닷가의 방주로 데려가요.",2800);break}case"rainbow":j.forEach(ft=>mn.resetPair(ft,!0)),j=[],$=[],mn.setRain(!1),mn.setRainbow(!0);break;case"draw":Ye.add(Us),ce("🪣 물을 길었어요",1400);break;case"pour":case"wine":{const ft=tr.findIndex(rt=>rt===S.at);ft>=0&&yi.setFilled(ft,!0),(S.effect==="wine"||S.kind==="step"&&S.done===S.total)&&Ye.remove(Us),S.effect==="wine"&&(yi.setWine(!0),Ye.add(ci),Ve("story","가나의 혼인잔치","🍷 물이 포도주가 되었어요","한 잔 떠서 잔치를 맡은 이에게 가져가요."));break}case"wedding":Ye.remove(ci),yi.setFeast(!0);break;case"bandage":Mi.setStage("bandaged"),ce("🩹 상처를 씻고 싸맸어요",1800);break;case"mount":Mi.setStage("riding"),ce("🫏 나그네를 나귀에 태웠어요. 천천히 걸어요",2400);break;case"inn":Mi.setStage("inn"),mt=null;break;case"sea-open":Cl(!0),Hi.setOpen(!0),Ve("story","홍해를 건너다","🌊 바다가 갈라졌어요!","양옆에 물이 벽처럼 섰어요. 마른 땅을 밟고 건너요.");break;case"sea-close":Cl(!1),Hi.setOpen(!1);break;case"share":{let ft=0;ys.forEach(([rt,Qt],Gt)=>{Math.hypot(rt-_.x,Qt-_.z)<Math.hypot(ys[ft][0]-_.x,ys[ft][1]-_.z)&&(ft=Gt)}),$n.setShared(ft,!0),S.kind==="step"&&ce(`🍞 나눴어요 (${S.done}/${S.total}) · 바구니는 그대로 떡 5개, 물고기 2마리`,2200);break}case"baskets":$n.setBaskets(!0),Ye.remove(Xn);break;case"carry":Ye.add(Ln.lost),Ln.lost.position.set(0,1.55,-.35),Ln.lost.rotation.set(0,Math.PI/2,0),Ln.lost.scale.setScalar(.62),Bf(1),Ve("story","잃은 양 한 마리","🐑 찾았다!","어깨에 메고 우리로 돌아가요.");break;case"fold":Ye.remove(Ds),Ln.setLostAt("fold");break;case"father-run":kt="run",ce("🏮 저 멀리 대문에서 누군가 달려와요",2600);break;case"embrace":kt="walk",zs(1),Ve("story","돌아온 아들","🤗 아버지가 꼭 안아 줘요",'"어서 오너라. 잔치를 열자꾸나."');break;case"feast":kt="feast",Vi.visible=!0,i.lanterns.forEach((ft,rt)=>u.setLantern(rt,!0));break;case"blocked":ce("👀 키 큰 이웃들에 가려 하나도 안 보여요. 저 느티나무라면…",3200);break;case"climb":case"see":It=S.kind==="step"?S.done-1:null,L=null,O=[],S.effect==="climb"?ce(`🌳 영차! (${(It??0)+1}/3)`,1e3):(Qn.setStage("passing"),b=Nr([sc[2][0],sc[2][2]],[22,606]),U=.42,Ve("story","삭개오","🏮 등불 행렬이 보여요!","환한 빛이 마을 길을 따라 다가와요."));break;case"down":It=null,la(16.8,596.3,[40,597.5]),Qn.setStage("stopped"),Ve("story","삭개오",'"어서 내려오너라"','"오늘은 네 집에 머물고 싶구나."');break;case"welcome":Qn.setStage("home"),ce("🍚 손님을 맞아 밥상을 차렸어요. 이제 이웃에게 갚을 차례예요",2800);break;case"repay":case"fourfold":{const ft=io.findIndex(rt=>rt===S.at);ft>=0&&Qn.setRepaid(ft,!0),S.kind==="step"&&ce(`🪙 한 닢은 네 닢으로 (${S.done}/${S.total})`,1600);break}case"sail":hs.setStage("sea"),St=At,Xt=!1,Ve("story","물 위를 걷다","✨ 물 위에 빛이 있어요","불빛을 화면 가운데 두고 걸어요. 눈을 돌리면 가라앉아요.",4200);break;case"calm":se=0,hs.setStage("calm"),Ve("story","물 위를 걷다","🤝 두려워하지 않아도 돼요","바람이 멎었어요. 함께 배로 돌아가요.");break;case"ashore":break;case"storm":ti.setStage("storm"),mn.setRain(!0),Ve("story","요나와 큰 물고기","⛈️ 폭풍이 몰아쳐요!","뱃머리 앞으로 커다란 물고기가 떠올라요.");break;case"swallow":ti.setStage("belly"),mn.setRain(!1),Ve("story","요나와 큰 물고기","🐋 물고기 뱃속","깜깜하지만 다친 데는 없어요. 등불을 켜 볼까요?");break;case"lamp":case"three-days":{const ft=Af.findIndex(rt=>rt===S.at);ft>=0&&ti.setLamp(ft,!0),ce(S.effect==="three-days"?"🏮 셋째 날. 안쪽에서 따뜻한 빛이 비쳐요":`🏮 ${S.kind==="step"&&S.done===2?"둘째":"첫째"} 날이 지나요`,2e3);break}case"spit":ti.setStage("ashore"),Ve("story","요나와 큰 물고기","🏖️ 다시 땅을 밟았어요","물고기가 바닷가에 내려 주고 돌아가요.");break;case"city":ti.setStage("city");break;case"sow":case"sown":S.at&&Gi.sow(S.at),S.kind==="step"&&ce(((B=zn.find(ft=>ft.at===S.at))==null?void 0:B.fate)??"",3400);break;case"field":Gi.ripen(),Ve("story","씨 뿌리는 사람","🌱 부드럽고 깊은 흙이에요","뿌리가 깊이 내리고, 이삭이 자라요.",3e3);break;case"reap":case"harvest":S.at&&Gi.reap(S.at),S.kind==="step"&&ce(`🌾 ${["서른","예순"][S.done-1]} 배! (${S.done}/${S.total})`,1500);break;case"brick":case"babble":C.drop(Gd(At-oe,S.kind==="step"&&S.effect==="brick"?S.done-1:ns-1),!0),oe=At,Wt=At+.9,ve=0,S.effect==="babble"?(C.scatter(),Ve("story","바벨탑","🗣️ 서로 말이 안 통해요!","벽돌을 달라는 말도 못 알아들어 일이 멈췄어요. 말이 통하는 이웃을 찾아봐요.",3400)):S.kind==="step"&&S.done===3&&ce("👂 어? 이웃들 말이 조금 이상하게 들려요",2600);break;case"scatter":zs(1);break;case"stored":case"shared":Xf(S.effect==="shared");break;case"give":case"reunion":S.at&&W.give(S.at,S.effect==="reunion"),S.kind==="step"&&ce(`🌾 곡식을 나눠 줬어요 (${S.done}/${S.total})`,1500);break}if(S.kind==="step"&&k&&A.extra&&Of(A,so(k).zone??null),S.kind==="done"){Q.includes(S.key)||Q.push(S.key),ts(R,Q),zc(!0);const ft=!A.extra&&qh(Q)===null;Ve("ok",`${_s(A)} 끝 · 모티브: ${A.motif}`,`${A.emoji} ${A.title}`,A.outro,5200),(ut=window.portalBeacon)==null||ut.trackAction(),ft?window.setTimeout(()=>ce("📖 처음 이레부터 잔치까지, 이야기 여정을 모두 마쳤어요. 함께 걸어 줘서 고마워요!",6e3),5400):Ui.every(rt=>Q.includes(rt.key))&&A.extra?window.setTimeout(()=>ce("📖 덧붙인 이야기 여섯 편도 모두 만났어요. 고마워요!",5e3),5400):He()}}function $f(S=!1){if(!k)return;const A=k.key==="babel"&&k.step===0?Oc():k.key==="joseph"&&k.step<2?Wf(k.step===1).end==="ok":void 0,B=BS(k,_.x,_.z,gt,{act:S,father:nt,ok:A});if(B&&S0(B),!k)return;const ut=Et("run-p");ut&&(ut.textContent=Vf());const ft=Et("run-t");if(ft){const rt=gt-k.startedAt;ft.textContent=`${Math.floor(rt/60)}:${String(Math.floor(rt%60)).padStart(2,"0")}`}if(k.key==="sheep"&&k.step===0&&At>Pt){const rt=Fd(Math.hypot(qo[0]-_.x,qo[1]-_.z));Pt=At+2.6-rt*1.4,rt>.15&&Bf(rt*rt)}}function b0(){M0(),!((k==null?void 0:k.key)!=="babel"||k.step>0)&&(C.aim(ha(),Oc()),!pe&&Math.hypot(_.x-js[0],_.z-js[1])<3&&(pe=!0,b=Nr(js,Ho)))}const w0=["벽돌 좀 주세요!","더 높이 올려요!","여기로 가져와요!"];function E0(){const S=(k==null?void 0:k.key)??(ee==null?void 0:ee.key);ue.forEach((A,B)=>{const ut=C.speakers[B],ft=q==="story"&&S==="babel"?Xc(ut.x,ut.y,ut.z,60):null;if(A.style.display=ft?"":"none",!ft)return;const rt=(k==null?void 0:k.key)==="babel"&&k.step===0,Qt=rt?Eb(w0[B],k.done.size/ns):nr[B].hello;A.textContent!==Qt&&(A.textContent=Qt),A.style.transform=`translate(${ft[0]}px, ${ft[1]-(rt&&B===2?34:0)}px) translate(-50%, -100%)`})}function T0(S){if((k==null?void 0:k.key)!=="water"||k.step!==1)return;const A=[_.x,_.z],B=At-St,ut=Pr?0:XS(B);b+=ut*S,ut&&!Xt&&(Xt=!0,ce(Ii?"💨 바람이 불어요! 화면을 끌어 불빛을 다시 봐요":"💨 바람이 불어요! 마우스로 끌어 불빛을 다시 봐요",3e3)),se=WS(se,GS(b,A,bs),S,Ii?1.05:i0),se>=1&&(se=0,St=At,la(...Ss.water.spawn,bs),ce("🤝 손을 내밀어 건져 주었어요. 불빛을 보며 다시 걸어 봐요",3400))}const qf={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyQ:"q",KeyZ:"q",KeyC:"c"};addEventListener("keydown",S=>{var B;if(Et("intro").hidden===!1||go.current||S.target.closest("input, textarea, summary, a, button")&&S.code!=="Escape"&&(S.code==="Space"||S.code==="Enter")||!Et("bigmap").hidden&&S.code!=="KeyM"&&S.code!=="Escape")return;const A=qf[S.code];A?(Tt.add(A),A!=="q"&&A!=="c"&&(L=null,O=[],dt&&(dt=0)),S.preventDefault()):S.code==="Space"?(et=!0,S.preventDefault()):S.code==="KeyE"&&!S.repeat?Nc():S.code==="KeyH"&&!S.repeat?Ff():S.code==="Digit1"&&!S.repeat?zs(1):S.code==="Digit2"&&!S.repeat?zs(2):S.code==="KeyM"&&!S.repeat?vo():S.code==="KeyR"&&!S.repeat?(V=!V,Et("btn-run").setAttribute("aria-pressed",String(V)),ce(V?"🏃 달리기 켜짐":"🚶 걷기",1200)):S.code==="Enter"&&Y?(B=Et("card").querySelector("[data-open]"))==null||B.click():S.code==="Escape"&&(rc.open=!1,Et("bigmap").hidden||vo(!1),Bt&&Uc()),S.shiftKey&&Tt.add("shift")}),addEventListener("keyup",S=>{const A=qf[S.code];A&&Tt.delete(A),S.shiftKey||Tt.delete("shift")}),addEventListener("blur",()=>Tt.clear());const Yf=new Xu;let ei=null,Bc=!1;if(n.addEventListener("pointerdown",S=>{n.setPointerCapture(S.pointerId),ei={id:S.pointerId,x:S.clientX,y:S.clientY,moved:!1}}),n.addEventListener("pointermove",S=>{if(!ei||ei.id!==S.pointerId)return;const A=S.clientX-ei.x,B=S.clientY-ei.y;!ei.moved&&Math.hypot(A,B)<5||(ei.moved=!0,Bc=!0,n.classList.add("dragging"),b-=A*.006,U=Math.min(1.25,Math.max(.08,U+B*.004)),ei.x=S.clientX,ei.y=S.clientY)}),n.addEventListener("pointerup",S=>{if(!ei||ei.id!==S.pointerId)return;const A=!ei.moved;if(ei=null,Bc=!1,n.classList.remove("dragging"),!A||ae!==null)return;const B=n.getBoundingClientRect();Yf.setFromCamera(new _t((S.clientX-B.left)/B.width*2-1,-((S.clientY-B.top)/B.height)*2+1),y);const ut=Yf.intersectObjects(f,!1)[0];ut&&(O=[],L=[ut.point.x,ut.point.z],z=!1,G=0)}),n.addEventListener("wheel",S=>{S.preventDefault(),N=Math.min(40,Math.max(5,N*(1+Math.sign(S.deltaY)*.1)))},{passive:!1}),Ii){document.querySelector(".intro-keys").innerHTML="<li>왼쪽 원으로 이동</li><li>노란 버튼: 타기·대화</li><li>끌어서 시점</li><li>지도 눌러 크게</li>";const S=Et("joy"),A=Et("joy-knob");let B=null;const ut=rt=>{const Qt=S.getBoundingClientRect();let Gt=(rt.clientX-(Qt.left+Qt.width/2))/(Qt.width/2),Ze=(rt.clientY-(Qt.top+Qt.height/2))/(Qt.height/2);const un=Math.hypot(Gt,Ze);un>1&&(Gt/=un,Ze/=un),tt.x=Gt,tt.y=-Ze,A.style.transform=`translate(${Gt*34}px, ${Ze*34}px)`,L=null,dt=0};S.addEventListener("pointerdown",rt=>{B=rt.pointerId,S.setPointerCapture(rt.pointerId),ut(rt)}),S.addEventListener("pointermove",rt=>rt.pointerId===B&&ut(rt));const ft=()=>{B=null,tt.x=tt.y=0,A.style.transform=""};S.addEventListener("pointerup",ft),S.addEventListener("pointercancel",ft),Et("btn-jump").addEventListener("click",()=>ae!==null?Ff():et=!0),Et("btn-run").addEventListener("click",()=>{V=!V,Et("btn-run").setAttribute("aria-pressed",String(V))}),Et("btn-act").addEventListener("click",Nc),Et("btn-emote").addEventListener("click",()=>zs(dt===1?2:1))}const fa=-580,ua=-580,jf=1160,A0=1450,je=Xs?1:1.4,Fs=document.createElement("canvas");Fs.width=Math.round(jf*je),Fs.height=Math.round(A0*je),(function(){const A=Fs.getContext("2d"),B=rt=>(rt-fa)*je,ut=rt=>(rt-ua)*je;A.fillStyle="#9ed8e6",A.fillRect(0,0,Fs.width,Fs.height);const ft=(rt,Qt,Gt,Ze)=>{A.beginPath();for(let un=0;un<=160;un++){const xn=un/160*Math.PI*2,En=Gt(xn)-Ze,qi=rt+En*Math.cos(xn),Ci=Qt-En*Math.sin(xn);un?A.lineTo(B(qi),ut(Ci)):A.moveTo(B(qi),ut(Ci))}A.closePath()};for(const[rt,Qt]of[[0,"#efe0bd"],[8,"#cfe7b5"]])ft(0,0,Gt=>oa(Gt)/jn,rt),A.fillStyle=Qt,A.fill(),ft(On.x,On.z,vf,rt),A.fillStyle=Qt,A.fill();A.fillStyle="#bfe0a2";for(const rt of e.parks)A.fillRect(B(rt.x-rt.hx),ut(rt.z-rt.hz),rt.hx*2*je,rt.hz*2*je);A.strokeStyle="#ffffff";for(const rt of e.roads)A.lineWidth=Math.max(2,rt.width*je),A.beginPath(),rt.horizontal?(A.moveTo(B(rt.from),ut(rt.at)),A.lineTo(B(rt.to),ut(rt.at))):(A.moveTo(B(rt.at),ut(rt.from)),A.lineTo(B(rt.at),ut(rt.to))),A.stroke();A.fillStyle="rgba(113, 113, 122, 0.4)";for(const rt of e.buildings)A.fillRect(B(rt.x-rt.hx),ut(rt.z-rt.hz),rt.hx*2*je,rt.hz*2*je);A.strokeStyle="#f8f5ee",A.lineCap="round",A.lineWidth=4*je;for(const rt of Ie)A.beginPath(),A.moveTo(B(0),ut(0)),A.lineTo(B(rt.door[0]),ut(rt.door[1])),A.stroke();A.lineWidth=6*je,A.beginPath(),A.moveTo(B(0),ut(0)),A.lineTo(B(0),ut(Zt.z0)),A.stroke(),A.fillStyle="#d6cdbb",A.fillRect(B(Zt.x-Zt.half),ut(Zt.z0),Zt.half*2*je,(Zt.z1-Zt.z0)*je),A.beginPath(),A.arc(B(0),ut(0),zi*je,0,Math.PI*2),A.fillStyle="#f8f5ee",A.fill(),A.strokeStyle="#e2cfa8";for(const rt of i.lanes)A.lineWidth=rt.width*je,A.beginPath(),A.moveTo(B(rt.a[0]),ut(rt.a[1])),A.lineTo(B(rt.b[0]),ut(rt.b[1])),A.stroke();A.fillStyle="#4b5563";for(const rt of i.houses)A.fillRect(B(rt.x-rt.hx),ut(rt.z-rt.hz),rt.hx*2*je,rt.hz*2*je);A.fillStyle="#6fb7c4",A.beginPath(),A.ellipse(B(ze.x),ut(ze.z),ze.rx*je,ze.rz*je,0,0,Math.PI*2),A.fill(),A.fillStyle="#b4432f",A.fillRect(B(i.pavilion.x-4),ut(i.pavilion.z-4),8*je,8*je)})();const Hc=Et("minimap"),Yt=Hc.getContext("2d"),Os=120;function R0(){if(P){const A=Ud(P,i,_.x,_.z);if(A)return{pts:wn(A[0],A[1]),label:""}}if(k){const A=Hf();return A?{pts:k.key==="sea"?[A]:wn(A[0],A[1]),label:""}:null}if(H)return L?{pts:[L,...O],label:H.label}:{pts:wn(H.x,H.z),label:H.label};const S=Nf();return S&&{pts:wn(S[0],S[1]),label:""}}function C0(){const S=Hc.width,A=S/2/Os,B=Math.cos(b),ut=Math.sin(b),ft=(he,Pe)=>{const Oe=(he-_.x)*A,Rn=(Pe-_.z)*A;return[S/2+Oe*B-Rn*ut,S/2+Oe*ut+Rn*B]},rt=([he,Pe],Oe)=>{const Rn=he-S/2,Rt=Pe-S/2,de=Math.hypot(Rn,Rt),ge=S/2-Oe;return de>ge?[S/2+Rn/de*ge,S/2+Rt/de*ge]:[he,Pe]};Yt.setTransform(1,0,0,1,0,0),Yt.fillStyle="#9ed8e6",Yt.fillRect(0,0,S,S),Yt.save(),Yt.translate(S/2,S/2),Yt.rotate(b),Yt.scale(A/je,A/je),Yt.translate(-(_.x-fa)*je,-(_.z-ua)*je),Yt.drawImage(Fs,0,0),Yt.restore();const Qt=R0();if(Qt){const he=[ft(_.x,_.z),...Qt.pts.map(([Oe,Rn])=>ft(Oe,Rn))];for(const[Oe,Rn]of[[9,"rgba(66, 32, 6, 0.55)"],[5,"#facc15"]])Yt.lineWidth=Oe,Yt.strokeStyle=Rn,Yt.lineJoin="round",Yt.lineCap="round",Yt.beginPath(),he.forEach(([Rt,de],ge)=>ge?Yt.lineTo(Rt,de):Yt.moveTo(Rt,de)),Yt.stroke();const Pe=rt(he[he.length-1],14);Yt.beginPath(),Yt.arc(Pe[0],Pe[1],9,0,Math.PI*2),Yt.fillStyle="#facc15",Yt.fill(),Yt.lineWidth=3,Yt.strokeStyle="#422006",Yt.stroke()}Yt.fillStyle="#eab308",ye.forEach((he,Pe)=>{if(ht.has(Pe)||Math.hypot(he.x-_.x,he.z-_.z)>Os)return;const[Oe,Rn]=ft(he.x,he.z);Yt.beginPath(),Yt.arc(Oe,Rn,4.5,0,Math.PI*2),Yt.fill()});for(const he of me){if(he.id===ae||Math.hypot(he.x-_.x,he.z-_.z)>Os)continue;const[Pe,Oe]=ft(he.x,he.z);Yt.fillStyle="#0d9488",Yt.fillRect(Pe-5,Oe-5,10,10)}for(const he of Js){if(Math.hypot(he.x-_.x,he.z-_.z)>Os)continue;const[Pe,Oe]=ft(he.x,he.z);Yt.beginPath(),Yt.arc(Pe,Oe,5,0,Math.PI*2),Yt.fillStyle="#ffffff",Yt.fill(),Yt.lineWidth=2.5,Yt.strokeStyle="#7c3aed",Yt.stroke()}const Gt=(he,Pe,Oe,Rn=16)=>{Yt.beginPath(),Yt.arc(he[0],he[1],Rn,0,Math.PI*2),Yt.fillStyle=Pe,Yt.fill(),Yt.lineWidth=3,Yt.strokeStyle="#ffffff",Yt.stroke(),Yt.fillStyle="#ffffff",Yt.font=`bold ${Rn+1}px sans-serif`,Yt.textAlign="center",Yt.textBaseline="middle",Yt.fillText(Oe,he[0],he[1]+1)};if(!P&&q==="tour")for(const he of oi)Math.hypot(he.start[0]-_.x,he.start[1]-_.z)<Os*1.6&&Gt(rt(ft(...he.start),18),"#eab308",he.emoji,13);if(!k&&q==="story")for(const he of qa(Q)){const Pe=si(he);Math.hypot(Pe.start[0]-_.x,Pe.start[1]-_.z)<Os*(Pe.extra?1:2.5)&&Gt(rt(ft(...Pe.start),18),"#7c3aed",Pe.emoji,13)}(k==null?void 0:k.key)==="home"&&kt!=="wait"&&Gt(rt(ft(...nt),14),"#78716c","🏠",10);for(const he of Ie)Gt(rt(ft(he.x,he.z),20),lt.has(he.key)?"#059669":"#4f46e5",String(he.no));const Ze=rt(ft(_.x,_.z-Os*3),13),un=Et("map-n");un.style.left=`${Ze[0]/S*100}%`,un.style.top=`${Ze[1]/S*100}%`;const xn=Math.sin(_.heading),En=Math.cos(_.heading),qi=xn*B-En*ut,Ci=xn*ut+En*B;Yt.save(),Yt.translate(S/2,S/2),Yt.rotate(Math.atan2(qi,-Ci)),Yt.beginPath(),Yt.moveTo(0,-17),Yt.lineTo(12,12),Yt.lineTo(0,6),Yt.lineTo(-12,12),Yt.closePath(),Yt.fillStyle=ae!==null?"#0d9488":"#18181b",Yt.fill(),Yt.strokeStyle="#ffffff",Yt.lineWidth=3,Yt.stroke(),Yt.restore()}Hc.addEventListener("click",()=>vo(!0));const fs=Et("bigmap-canvas"),Ke=fs.getContext("2d"),da=fs.width/jf,$i=(S,A)=>[(S-fa)*da,(A-ua)*da];function P0(){Ke.drawImage(Fs,0,0,fs.width,fs.height),Ke.font="700 16px Pretendard, sans-serif",Ke.textAlign="center",Ke.fillStyle="rgba(24, 24, 27, 0.75)";const[S,A]=$i(On.x+95,On.z-150);Ke.fillText("🏯 한옥 마을",S,A);const[B,ut]=$i(Zt.x+30,(Zt.z0+Zt.z1)/2);Ke.fillText("돌다리",B,ut);const ft=(Gt,Ze,un,xn)=>{Ke.beginPath(),Ke.arc(Gt[0],Gt[1],xn,0,Math.PI*2),Ke.fillStyle=Ze,Ke.fill(),Ke.lineWidth=3,Ke.strokeStyle="#fff",Ke.stroke(),Ke.fillStyle="#fff",Ke.font=`bold ${xn}px sans-serif`,Ke.textBaseline="middle",Ke.fillText(un,Gt[0],Gt[1]+1)};if(q==="tour")for(const Gt of oi)ft($i(...Gt.start),"#eab308",Gt.emoji,15);else for(const Gt of qa(Q))ft($i(...si(Gt).start),"#7c3aed",si(Gt).emoji,15);for(const Gt of Ie)ft($i(Gt.x,Gt.z),lt.has(Gt.key)?"#059669":"#4f46e5",String(Gt.no),15);const[rt,Qt]=$i(_.x,_.z);Ke.beginPath(),Ke.arc(rt,Qt,8,0,Math.PI*2),Ke.fillStyle="#18181b",Ke.fill(),Ke.lineWidth=3,Ke.strokeStyle="#facc15",Ke.stroke()}function vo(S=Et("bigmap").hidden){Et("bigmap").hidden=!S,S?P0():n.focus()}Et("bigmap-close").addEventListener("click",()=>vo(!1)),Et("bigmap").addEventListener("click",S=>{S.target===Et("bigmap")&&vo(!1)}),fs.addEventListener("click",S=>{const A=fs.getBoundingClientRect(),B=(S.clientX-A.left)/A.width*fs.width,ut=(S.clientY-A.top)/A.height*fs.height;vo(!1);for(const Qt of Ie){const[Gt,Ze]=$i(Qt.x,Qt.z);if(Math.hypot(B-Gt,ut-Ze)<22)return yn(Qt.key)}if(q==="story")for(const Qt of qa(Q)){const Gt=si(Qt),[Ze,un]=$i(...Gt.start);if(Math.hypot(B-Ze,ut-un)<22&&!k)return gn(Gt.start[0],Gt.start[1],`${Gt.emoji} ${_s(Gt)} ${Gt.title}`)}for(const Qt of oi){const[Gt,Ze]=$i(...Qt.start);if(q==="tour"&&Math.hypot(B-Gt,ut-Ze)<22&&!P)return gn(Qt.start[0],Qt.start[1],`${Qt.emoji} ${Qt.title}`)}const ft=B/da+fa,rt=ut/da+ua;no(ft,rt,m)||gn(ft,rt,"📍 고른 곳")});const I0=new Kt("#d4eaf7"),L0=new Kt("#f7c59f"),D0=new Kt("#1b2140"),Vc=new Kt,U0=h.material,N0=new Kt("#7cc6e2"),z0=new Kt("#1e3a5f"),F0=new Kt("#4b5563");let Zf="";function O0(){const S=Nl(Ct);Vc.copy(I0).lerp(L0,S.dusk*.85).lerp(D0,S.night).lerp(F0,te*.8*(1-S.night)),r.background.copy(Vc),r.fog.color.copy(Vc),c.intensity=.15+2.3*S.sun*(1-.65*te),c.color.set("#fff6e8").lerp(new Kt("#ffb070"),S.dusk),l.intensity=.5+1.4*S.sun*(1-.35*te),l.color.set("#ffffff").lerp(new Kt("#7d8ad6"),S.night),l.groundColor.set("#a9c99a").lerp(new Kt("#2b3350"),S.night),U0.color.copy(N0).lerp(z0,S.night),u.setNight(S.night),p.setNight(S.night);for(const B of Le)B.setHeadlight(S.night);const A=S.night>.5?"🌙 밤":S.dusk>.4?S.phase<.5?"🌅 새벽":"🌇 노을":"☀️ 낮";return A!==Zf&&(Zf=A,Et("clock").textContent=A),S.night}function Kf(){const S=n.getBoundingClientRect();t.setSize(S.width,S.height,!1),y.aspect=S.width/Math.max(1,S.height),y.fov=y.aspect<.8?70:55,y.updateProjectionMatrix()}addEventListener("resize",()=>{Kf(),go.current&&t.render(r,y)}),Kf();const Jf=new F,Qf=new F,fi=new F;let pa=!0,Gc=0,tu=0;const eu=new Jg;Qo.far=Xs?95:150;const Wc=new Xu,nu=[];r.traverse(S=>{["buildings","landmark","houses","gate","pavilion","belly"].includes(S.name)&&nu.push(S)});function k0(S){_o+=((Fc()?1:0)-_o)*(Pr?1:Math.min(1,S*2.5));const A=_o>.01?N+(Math.max(N,21)-N)*_o:ae!==null?Math.max(N,16):It!==null?Math.min(N,9):Pl()==="belly"?Math.min(N,11):N,B=ae!==null?Math.min(U,.32):U+(Math.min(U,.12)-U)*_o,ut=_o*(2.4+Gf()*.75),ft=_.x+Math.sin(b)*Math.cos(B)*A,rt=_.z+Math.cos(b)*Math.cos(B)*A;let Qt=_.y+1.7+Math.sin(B)*A;const Gt=new F(_.x,_.y+1.6,_.z),Ze=new F(ft,Qt,rt),un=Ze.distanceTo(Gt);Wc.set(Gt,Ze.sub(Gt).normalize()),Wc.far=un;const xn=Wc.intersectObjects(nu,!0)[0],En=xn?Math.max(2.2,xn.distance-.7)/un:1,qi=_.x+(ft-_.x)*En,Ci=_.z+(rt-_.z)*En;Qt=_.y+1.7+(Qt-_.y-1.7)*En,Qt=Math.max(Qt,Vt(qi,Ci)+1.2),fi.set(qi,Qt,Ci);const he=pa||Pr?1:1-Math.exp(-S*10);Jf.lerp(fi,he),Qf.lerp(fi.set(_.x,_.y+1.6+ut,_.z),pa?1:1-Math.exp(-S*14)),y.position.copy(Jf),y.lookAt(Qf),pa=!1}function Xc(S,A,B,ut){fi.set(S,A,B);const ft=fi.distanceTo(y.position);return fi.project(y),fi.z<1&&ft<ut&&Math.abs(fi.x)<1.1&&Math.abs(fi.y)<1.1?[(fi.x+1)/2*n.clientWidth,(1-fi.y)/2*n.clientHeight]:null}let iu="";function $c(){const S=eu.getDelta();if(go.current){requestAnimationFrame($c);return}const A=Math.min(.05,S),B=eu.elapsedTime;At+=A;const ut=Math.min(.5,S);gt+=ut,Mt!==null?(Ct=Math.min(Mt,Ct+Math.min(1,S)*pi*.12),Ct>=Mt&&(Mt=null)):Pr||(Ct+=A),te+=(((k==null?void 0:k.key)==="jonah"&&Pl()==="ship"?1:0)-te)*Math.min(1,A*1.5),tu=O0(),Tt.has("q")&&(b+=A*1.8),Tt.has("c")&&(b-=A*1.8);const ft=(Tt.has("f")?1:0)-(Tt.has("b")?1:0)+tt.y,rt=(Tt.has("r")?1:0)-(Tt.has("l")?1:0)+tt.x;let Qt=0;if(ae!==null){const Rt=JM(me[ae],{throttle:Math.max(-1,Math.min(1,ft)),steer:Math.max(-1,Math.min(1,rt))},A,m);if(me[ae]=Rt,Rt.bumped&&Math.abs(Rt.speed)>2&&ce("쿵! 💥",700),_={..._,x:Rt.x,z:Rt.z,y:Rt.y,heading:Rt.heading,moving:Math.abs(Rt.speed)>.2,grounded:!0,vy:0},Qt=Math.abs(Rt.speed),Xe+=(rt-Xe)*Math.min(1,A*8),!Bc&&!Tt.has("q")&&!Tt.has("c")&&Math.abs(Rt.speed)>1){const de=Rt.heading+Math.PI,ge=Math.atan2(Math.sin(de-b),Math.cos(de-b));b+=ge*Math.min(1,A*2.5)}}else if(It!==null){const[Rt,de,ge]=sc[It],en=1-Math.exp(-A*9),Cn=Vt(Yo[0],Yo[1])+de;_={..._,x:_.x+(Rt-_.x)*en,z:_.z+(ge-_.z)*en,y:_.y+(Cn-_.y)*en,vy:0,grounded:!0,moving:!1},It===2&&(_.heading=.35),et=!1,L=null}else{const Rt=V||Tt.has("shift")||Math.hypot(tt.x,tt.y)>.95;let[de,ge]=oM({forward:ft,right:rt,run:Rt,yaw:b});if(de===0&&ge===0&&L){const Cn=aM(_,L,Rt||z);Cn?[de,ge]=Cn:L=O.shift()??null}se>0&&(de*=1-.7*se,ge*=1-.7*se);const en=[_.x,_.z];_=rM(_,de,ge,et&&!dt,A,m),et=!1,L&&Math.hypot(_.x-en[0],_.z-en[1])<.01?(G+=A,G>.6&&(L=null,O=[])):G=0,Qt=Math.hypot(de,ge)*(_.moving?1:0),Qt>.5&&dt&&(dt=0)}dt&&At>$t&&(dt=0),_.grounded&&!vt&&(J=B),vt=_.grounded;const Gt=ae!==null?me[ae]:null;Ee.position.set(_.x,_.y+(Gt?.55:0)-se*1.5,_.z);const Ze=_.heading-Ee.rotation.y;Ee.rotation.y+=Math.atan2(Math.sin(Ze),Math.cos(Ze))*Math.min(1,A*(Gt?20:12)),Gt&&Ee.position.add(fi.set(-Math.sin(Gt.heading)*.25,0,-Math.cos(Gt.heading)*.25)),Ee.animate(B,{speed:Qt,grounded:_.grounded,emote:dt,riding:!!Gt,landed:B-J}),me.forEach((Rt,de)=>{const ge=Le[de];ge.position.set(Rt.x,Rt.y,Rt.z),ge.rotation.y=Rt.heading,ge.setSpeed(Rt.speed*A*20,de===ae?Xe:0)}),Qo.x=_.x,Qo.z=_.z,Js.forEach((Rt,de)=>{const ge=qt[de],Cn=Math.hypot(_.x-Rt.x,_.z-Rt.z)<6?Math.atan2(_.x-Rt.x,_.z-Rt.z):Rt.heading,ma=Math.atan2(Math.sin(Cn-ge.rotation.y),Math.cos(Cn-ge.rotation.y));ge.rotation.y+=ma*Math.min(1,A*4),ge.animate(B+de*1.7,{speed:0,grounded:!0,emote:(Bt==null?void 0:Bt.npc)===Rt?1:0,riding:!1,landed:9})}),Bt&&Math.hypot(_.x-Bt.npc.x,_.z-Bt.npc.z)>qp+2&&Uc();const un=sS(ye,ht,_.x,_.z);if(un.length){for(const de of un)ht.add(de),Jt.pop(de);ts(E,[...ht]),tn();const Rt=Et("coin-count");Rt.classList.remove("bump"),Rt.offsetWidth,Rt.classList.add("bump"),ht.size>=Br?Ve("ok","COLLECTION","🪙 엽전 30개 완성!","섬 구석구석을 다 돌아봤네요. 고마워요!"):ce(`🪙 엽전 ${ht.size}/${Br}`,900)}x0(),$f(),T0(A),b0(),Jt.update(B,ht),fn.visible=q==="tour",fn.update(B,(P==null?void 0:P.key)??(k?"delivery":null)),De.update(B,(P==null?void 0:P.key)==="errors"?P.done:ct.errors?new Set([0,1,2,3,4]):new Set,(P==null?void 0:P.key)==="errors");const xn=P?Ud(P,i,_.x,_.z):Hf()??Nf();qn.place((xn==null?void 0:xn[0])??0,(xn==null?void 0:xn[1])??0,!!xn&&(P==null?void 0:P.key)!=="errors",B);const En=q==="story";if($n.visible=Ln.visible=En,Vi.visible=En&&(kt==="feast"||Q.includes("home")),Ns.update(B,k||!En?new Set:qa(Q)),Hi.update(B,A),ls.visible=mn.visible=yi.visible=Mi.visible=En,En)if(ls.update(B),yi.update(B),mn.update(B,A,Ee.position),j.length&&($=kd($,[_.x,_.z],2.6),j.forEach((Rt,de)=>{const ge=mn.pairs[Rt],[en,Cn]=$[de],ma=Math.hypot(en-ge.position.x,Cn-ge.position.z);ma>.001&&(ge.rotation.y=Math.atan2(en-ge.position.x,Cn-ge.position.z)),ge.position.set(en,Vt(en,Cn),Cn),ge.animals.forEach(B0=>B0.animate(B,ma/Math.max(A,.001)/4))})),mn.pairs.forEach((Rt,de)=>{j.includes(de)||Rt.animals.forEach(ge=>ge.animate(B,0))}),(k==null?void 0:k.key)==="samaritan"&&mt){const Rt=mt;mt=kd([mt],[_.x,_.z],2.2)[0];const de=Math.hypot(mt[0]-Rt[0],mt[1]-Rt[1]);de>.001&&(Nt=Math.atan2(mt[0]-Rt[0],mt[1]-Rt[1])),Mi.update(B,mt,Nt,de/Math.max(A,.001)/4)}else Mi.update(B,null,0,0);Qn.visible=hs.visible=ti.visible=Gi.visible=C.visible=W.visible=En,ee&&At>ee.until&&(Ft(ee.key,!0),ee=null);const qi=It!==null?.12:(k==null?void 0:k.key)==="zacchaeus"&&k.step>=3?.3:1;for(const Rt of Z){Rt.opacity+=(qi-Rt.opacity)*Math.min(1,A*6);const de=Rt.opacity<.98;Rt.transparent!==de&&(Rt.transparent=de,Rt.depthWrite=!de,Rt.needsUpdate=!0)}En&&(Qn.update(B,A),hs.update(B,A,Ee.position,se),ti.update(B,A),Gi.update(B,ut),C.update(B,ut),W.update(B,ut),$n.update(B),Ln.update(B));const Ci=En&&((k==null?void 0:k.key)==="home"||kt==="feast");if(li.visible=Ci,Ci){const Rt=nt;let de=0;const ge=Math.min(.5,S);kt==="run"?nt=Od(nt,[_.x,_.z],ge):kt==="walk"&&Math.hypot(nt[0]-_.x,nt[1]-_.z)>2.4?nt=Od(nt,[_.x,_.z],ge,8):kt==="feast"&&(nt=[dc[0]-2.5,dc[1]+2]),de=Math.hypot(nt[0]-Rt[0],nt[1]-Rt[1])/Math.max(ge,.001),li.position.set(nt[0],Vt(nt[0],nt[1]),nt[1]);const en=de>.3?Math.atan2(nt[0]-Rt[0],nt[1]-Rt[1]):kt==="wait"?Math.PI:Math.atan2(_.x-nt[0],_.z-nt[1]),Cn=Math.atan2(Math.sin(en-li.rotation.y),Math.cos(en-li.rotation.y));li.rotation.y+=Cn*Math.min(1,A*8),li.animate(B,{speed:de,grounded:!0,emote:(k==null?void 0:k.key)==="home"&&k.step===2&&de<.3?1:0,riding:!1,landed:9})}if(c.position.set(_.x+60,_.y+110,_.z+40),c.target.position.set(_.x,_.y,_.z),!Pr){for(const Rt of o.animated)Rt.update(B,A);for(const Rt of u.animated)Rt.update(B,A)}k0(A);const he=Bt?null:Ky(_.x,_.z);he!==Y&&(Y=he,Lf(he)),u0();const Pe=Il(_.x,_.z);Pe!==ie&&Pe!=="바다"&&(ie=Pe,Et("region").textContent=Pe,At-Ot>6&&(Pe==="한옥 마을"||Pe==="돌다리"||Pe==="전망 언덕"||Pe==="프로젝트 캠퍼스"||Pe==="바닷길")&&(Ot=At,!P&&!k?Ve("region","AREA",Pe,Pe==="한옥 마을"?"기와지붕 사이로 청사초롱이 걸린 마을":""):Pe==="바닷길"&&Ve("region","AREA","🌊 바닷길","양옆으로 바닷물이 벽처럼 섰어요")));const Oe=zf(),Rn=Oe?Oe.label:"";if(Rn!==iu){iu=Rn,Et("prompt").hidden=!Oe||Ii,Et("prompt").innerHTML=Oe?`<kbd>E</kbd>${Oe.label}`:"";const Rt=Et("btn-act");Rt.hidden=!Oe,Rt.textContent=Oe!=null&&Oe.label.endsWith(" 시작")?"시작":Oe?Oe.label.replace(/^\S+\s/,"").slice(0,6)||Oe.label:""}t.render(r,y),Ie.forEach((Rt,de)=>{const ge=Fc()?null:Xc(Rt.x,Vt(Rt.x,Rt.z)+(Rt.key==="map"?23:13),Rt.z,460),en=Wi[de];en.style.display=ge?"":"none",ge&&(en.style.transform=`translate(${ge[0]}px, ${ge[1]}px) translate(-50%, -100%)`)}),Js.forEach((Rt,de)=>{const en=Math.hypot(_.x-Rt.x,_.z-Rt.z)<16?Xc(Rt.x,Vt(Rt.x,Rt.z)+3,Rt.z,60):null,Cn=le[de];Cn.style.display=en&&(Bt==null?void 0:Bt.npc)!==Rt?"":"none",en&&(Cn.style.transform=`translate(${en[0]}px, ${en[1]}px) translate(-50%, -100%)`)}),E0(),Gc+=A,Gc>.06&&(Gc=0,C0()),requestAnimationFrame($c)}window.__world={ready:!1,player:()=>({x:_.x,z:_.z,y:_.y}),nearby:()=>(Y==null?void 0:Y.key)??null,visited:()=>[...lt],go:yn,warp:S=>{const A=Ie.find(B=>B.key===S);A&&(ae!==null&&xo(),_=ko(A.door[0],A.door[1]),L=null,O=[],b=Math.atan2(A.door[0]-A.x,A.door[1]-A.z))},warpTo:(S,A)=>{ae!==null&&xo(),_=ko(S,A),L=null,O=[]},character:()=>ot,riding:()=>ae!==null,act:Nc,coins:()=>ht.size,mission:()=>(P==null?void 0:P.key)??null,region:()=>Il(_.x,_.z),night:()=>tu,camera:()=>({x:y.position.x,y:y.position.y,z:y.position.z}),nextCoin:()=>{const S=ye.findIndex((A,B)=>!ht.has(B));return S<0?null:[ye[S].x,ye[S].z]},mode:()=>q,setMode:Xi,story:()=>k?{key:k.key,step:k.step}:null,storyDone:()=>[...Q],storyTarget:()=>k?so(k).targets.includes("father")?nt:zd(k,_.x,_.z):null,father:()=>nt,lookAt:(S,A)=>{b=Nr([_.x,_.z],[S,A])},sunk:()=>se,crane:()=>({off:ha(),good:At>=Wt&&Oc()}),sacks:()=>be,trial:()=>go.current,trialsDone:()=>[...yt].filter(ja)},document.querySelectorAll(".mode-item").forEach(S=>{S.setAttribute("aria-checked",String(S.dataset.mode===q)),S.addEventListener("click",()=>Xi(S.dataset.mode))}),document.querySelectorAll(".pick-item").forEach(S=>{S.addEventListener("click",()=>Ue(S.dataset.char))}),Ue(ot),tn(),requestAnimationFrame($c);const xr=Et("enter");xr.disabled=!1,xr.textContent="들어가기",xr.focus(),xr.addEventListener("click",()=>{var S;Et("intro").hidden=!0;for(const A of["quest","minimap-wrap"])Et(A).hidden=!1;Ii?Et("touch").hidden=!1:Et("help").hidden=!1,n.focus(),window.__world.ready=!0,(S=window.portalBeacon)==null||S.trackAction(),q==="story"?(He(),Ve("story","이야기 여정","📖 여덟 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요.",4e3)):I||Ve("region","WELCOME","프로젝트 캠퍼스","스쿠터를 타고 섬을 둘러보세요 🛴")}),I&&xr.click()}
