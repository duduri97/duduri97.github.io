var Jd=Object.defineProperty;var Qd=(i,t,e)=>t in i?Jd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Wh=(i,t,e)=>Qd(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yl="174",tp=0,Xh=1,ep=2,Au=1,Ru=2,Oi=3,cs=0,Dn=1,Ge=2,rs=0,Mr=1,Ai=2,qh=3,$h=4,np=5,Es=100,ip=101,sp=102,rp=103,op=104,ap=200,cp=201,lp=202,hp=203,Wc=204,Xc=205,fp=206,up=207,dp=208,pp=209,mp=210,gp=211,_p=212,xp=213,vp=214,qc=0,$c=1,Yc=2,Er=3,Zc=4,jc=5,Kc=6,Jc=7,Oa=0,Mp=1,yp=2,os=0,Sp=1,bp=2,wp=3,Ep=4,Tp=5,Ap=6,Rp=7,Cu=300,Tr=301,Ar=302,Qc=303,tl=304,Ba=306,uo=1e3,Rs=1001,el=1002,jn=1003,Cp=1004,Oo=1005,Ei=1006,tc=1007,Cs=1008,Gi=1009,Pu=1010,Iu=1011,po=1012,Zl=1013,Ds=1014,Ti=1015,Eo=1016,jl=1017,Kl=1018,Rr=1020,Lu=35902,Du=1021,Uu=1022,pi=1023,Nu=1024,zu=1025,yr=1026,Cr=1027,Jl=1028,Ql=1029,Fu=1030,th=1031,eh=1033,xa=33776,va=33777,Ma=33778,ya=33779,nl=35840,il=35841,sl=35842,rl=35843,ol=36196,al=37492,cl=37496,ll=37808,hl=37809,fl=37810,ul=37811,dl=37812,pl=37813,ml=37814,gl=37815,_l=37816,xl=37817,vl=37818,Ml=37819,yl=37820,Sl=37821,Sa=36492,bl=36494,wl=36495,Ou=36283,El=36284,Tl=36285,Al=36286,Pp=3200,Ip=3201,nh=0,Lp=1,ns="",Ve="srgb",Pr="srgb-linear",Ca="linear",Be="srgb",Ws=7680,Yh=519,Dp=512,Up=513,Np=514,Bu=515,zp=516,Fp=517,Op=518,Bp=519,Rl=35044,Zh="300 es",Bi=2e3,Pa=2001;class Ur{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ec=Math.PI/180,Cl=180/Math.PI;function ki(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function kp(i,t){return(i%t+t)%t}function nc(i,t,e){return(1-e)*i+e*t}function bi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pe{constructor(t,e,n,s,r,o,a,c,l){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],p=n[2],u=n[5],m=n[8],_=s[0],g=s[3],d=s[6],M=s[1],y=s[4],x=s[7],T=s[2],v=s[5],C=s[8];return r[0]=o*_+a*M+c*T,r[3]=o*g+a*y+c*v,r[6]=o*d+a*x+c*C,r[1]=l*_+h*M+f*T,r[4]=l*g+h*y+f*v,r[7]=l*d+h*x+f*C,r[2]=p*_+u*M+m*T,r[5]=p*g+u*y+m*v,r[8]=p*d+u*x+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,p=a*c-h*r,u=l*r-o*c,m=e*f+n*p+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=p*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ic.makeScale(t,e)),this}rotate(t){return this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ic=new pe;function ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){const i=Ia("canvas");return i.style.display="block",i}const jh={};function Ss(i){i in jh||(jh[i]=!0,console.warn(i))}function Vp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Kh=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){const i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Ca:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:t,whitePoint:n,transfer:Ca,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}const Ie=Xp();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Xs;class qp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xs===void 0&&(Xs=Ia("canvas")),Xs.width=t.width,Xs.height=t.height;const n=Xs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Xs}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ia("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $p=0;class ih{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sc(s[o].image)):r.push(sc(s[o]))}else r=sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yp=0;class Cn extends Ur{constructor(t=Cn.DEFAULT_IMAGE,e=Cn.DEFAULT_MAPPING,n=Rs,s=Rs,r=Ei,o=Cs,a=pi,c=Gi,l=Cn.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ki(),this.name="",this.source=new ih(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case uo:t.x=t.x-Math.floor(t.x);break;case Rs:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case uo:t.y=t.y-Math.floor(t.y);break;case Rs:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Cu;Cn.DEFAULT_ANISOTROPY=1;class sn{constructor(t=0,e=0,n=0,s=1){sn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],u=c[5],m=c[9],_=c[2],g=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(u+1)/2,T=(d+1)/2,v=(h+p)/4,C=(f+_)/4,L=(m+g)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=v/n,r=C/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=L/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-_)/M,this.z=(p-h)/M,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zp extends Ur{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ih(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends Zp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Hu extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jp extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const p=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=m,t[e+3]=_;return}if(f!==_||c!==p||l!==u||h!==m){let g=1-a;const d=c*p+l*u+h*m+f*_,M=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const T=Math.sqrt(y),v=Math.atan2(T,d*M);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T}const x=a*M;if(c=c*g+p*x,l=l*g+u*x,h=h*g+m*x,f=f*g+_*x,g===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],p=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+c*u-l*p,t[e+1]=c*m+h*p+l*f-a*u,t[e+2]=l*m+h*u+a*p-c*f,t[e+3]=h*m-a*f-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),p=c(n/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=p*h*f+l*u*m,this._y=l*u*f-p*h*m,this._z=l*h*m+p*u*f,this._w=l*h*f-p*u*m;break;case"YXZ":this._x=p*h*f+l*u*m,this._y=l*u*f-p*h*m,this._z=l*h*m-p*u*f,this._w=l*h*f+p*u*m;break;case"ZXY":this._x=p*h*f-l*u*m,this._y=l*u*f+p*h*m,this._z=l*h*m+p*u*f,this._w=l*h*f-p*u*m;break;case"ZYX":this._x=p*h*f-l*u*m,this._y=l*u*f+p*h*m,this._z=l*h*m-p*u*f,this._w=l*h*f+p*u*m;break;case"YZX":this._x=p*h*f+l*u*m,this._y=l*u*f+p*h*m,this._z=l*h*m-p*u*f,this._w=l*h*f-p*u*m;break;case"XZY":this._x=p*h*f-l*u*m,this._y=l*u*f-p*h*m,this._z=l*h*m+p*u*f,this._w=l*h*f+p*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){const u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rc=new N,Qh=new fs;class zs{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),ko.subVectors(this.max,Gr),qs.subVectors(t.a,Gr),$s.subVectors(t.b,Gr),Ys.subVectors(t.c,Gr),$i.subVectors($s,qs),Yi.subVectors(Ys,$s),gs.subVectors(qs,Ys);let e=[0,-$i.z,$i.y,0,-Yi.z,Yi.y,0,-gs.z,gs.y,$i.z,0,-$i.x,Yi.z,0,-Yi.x,gs.z,0,-gs.x,-$i.y,$i.x,0,-Yi.y,Yi.x,0,-gs.y,gs.x,0];return!oc(e,qs,$s,Ys,ko)||(e=[1,0,0,0,1,0,0,0,1],!oc(e,qs,$s,Ys,ko))?!1:(Ho.crossVectors($i,Yi),e=[Ho.x,Ho.y,Ho.z],oc(e,qs,$s,Ys,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Di=[new N,new N,new N,new N,new N,new N,new N,new N],li=new N,Bo=new zs,qs=new N,$s=new N,Ys=new N,$i=new N,Yi=new N,gs=new N,Gr=new N,ko=new N,Ho=new N,_s=new N;function oc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);const a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),c=t.dot(_s),l=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Kp=new zs,Wr=new N,ac=new N;class Nr{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);const e=Wr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(ac)),this.expandByPoint(Wr.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ui=new N,cc=new N,Vo=new N,Zi=new N,lc=new N,Go=new N,hc=new N;class sh{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cc.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(cc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=Zi.dot(this.direction),c=-Zi.dot(Vo),l=Zi.lengthSq(),h=Math.abs(1-o*o);let f,p,u,m;if(h>0)if(f=o*c-a,p=o*a-c,m=r*h,f>=0)if(p>=-m)if(p<=m){const _=1/h;f*=_,p*=_,u=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;else p<=-m?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l):p<=m?(f=0,p=Math.min(Math.max(-r,-c),r),u=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(cc).addScaledVector(Vo,p),u}intersectSphere(t,e){Ui.subVectors(t.center,this.origin);const n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){lc.subVectors(e,t),Go.subVectors(n,t),hc.crossVectors(lc,Go);let o=this.direction.dot(hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,t);const c=a*this.direction.dot(Go.crossVectors(Zi,Go));if(c<0)return null;const l=a*this.direction.dot(lc.cross(Zi));if(l<0||c+l>o)return null;const h=-a*Zi.dot(hc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,n,s,r,o,a,c,l,h,f,p,u,m,_,g){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,p,u,m,_,g)}set(t,e,n,s,r,o,a,c,l,h,f,p,u,m,_,g){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),o=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const p=o*h,u=o*f,m=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+m*l,e[5]=p-_*l,e[9]=-a*c,e[2]=_-p*l,e[6]=m+u*l,e[10]=o*c}else if(t.order==="YXZ"){const p=c*h,u=c*f,m=l*h,_=l*f;e[0]=p+_*a,e[4]=m*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=_+p*a,e[10]=o*c}else if(t.order==="ZXY"){const p=c*h,u=c*f,m=l*h,_=l*f;e[0]=p-_*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=_-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const p=o*h,u=o*f,m=a*h,_=a*f;e[0]=c*h,e[4]=m*l-u,e[8]=p*l+_,e[1]=c*f,e[5]=_*l+p,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const p=o*c,u=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-p*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+m,e[10]=p-_*f}else if(t.order==="XZY"){const p=o*c,u=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+_,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=_*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jp,t,Qp)}lookAt(t,e,n){const s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ji.crossVectors(n,Xn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ji.crossVectors(n,Xn)),ji.normalize(),Wo.crossVectors(Xn,ji),s[0]=ji.x,s[4]=Wo.x,s[8]=Xn.x,s[1]=ji.y,s[5]=Wo.y,s[9]=Xn.y,s[2]=ji.z,s[6]=Wo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],p=n[9],u=n[13],m=n[2],_=n[6],g=n[10],d=n[14],M=n[3],y=n[7],x=n[11],T=n[15],v=s[0],C=s[4],L=s[8],E=s[12],b=s[1],D=s[5],U=s[9],z=s[13],k=s[2],G=s[6],H=s[10],Y=s[14],X=s[3],st=s[7],tt=s[11],ot=s[15];return r[0]=o*v+a*b+c*k+l*X,r[4]=o*C+a*D+c*G+l*st,r[8]=o*L+a*U+c*H+l*tt,r[12]=o*E+a*z+c*Y+l*ot,r[1]=h*v+f*b+p*k+u*X,r[5]=h*C+f*D+p*G+u*st,r[9]=h*L+f*U+p*H+u*tt,r[13]=h*E+f*z+p*Y+u*ot,r[2]=m*v+_*b+g*k+d*X,r[6]=m*C+_*D+g*G+d*st,r[10]=m*L+_*U+g*H+d*tt,r[14]=m*E+_*z+g*Y+d*ot,r[3]=M*v+y*b+x*k+T*X,r[7]=M*C+y*D+x*G+T*st,r[11]=M*L+y*U+x*H+T*tt,r[15]=M*E+y*z+x*Y+T*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],m=t[3],_=t[7],g=t[11],d=t[15];return m*(+r*c*f-s*l*f-r*a*p+n*l*p+s*a*u-n*c*u)+_*(+e*c*u-e*l*p+r*o*p-s*o*u+s*l*h-r*c*h)+g*(+e*l*f-e*a*u-r*o*f+n*o*u+r*a*h-n*l*h)+d*(-s*a*h-e*c*f+e*a*p+s*o*f-n*o*p+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],m=t[12],_=t[13],g=t[14],d=t[15],M=f*g*l-_*p*l+_*c*u-a*g*u-f*c*d+a*p*d,y=m*p*l-h*g*l-m*c*u+o*g*u+h*c*d-o*p*d,x=h*_*l-m*f*l+m*a*u-o*_*u-h*a*d+o*f*d,T=m*f*c-h*_*c-m*a*p+o*_*p+h*a*g-o*f*g,v=e*M+n*y+s*x+r*T;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/v;return t[0]=M*C,t[1]=(_*p*r-f*g*r-_*s*u+n*g*u+f*s*d-n*p*d)*C,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*d+n*c*d)*C,t[3]=(f*c*r-a*p*r-f*s*l+n*p*l+a*s*u-n*c*u)*C,t[4]=y*C,t[5]=(h*g*r-m*p*r+m*s*u-e*g*u-h*s*d+e*p*d)*C,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*d-e*c*d)*C,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*u+e*c*u)*C,t[8]=x*C,t[9]=(m*f*r-h*_*r-m*n*u+e*_*u+h*n*d-e*f*d)*C,t[10]=(o*_*r-m*a*r+m*n*l-e*_*l-o*n*d+e*a*d)*C,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*u-e*a*u)*C,t[12]=T*C,t[13]=(h*_*s-m*f*s+m*n*p-e*_*p-h*n*g+e*f*g)*C,t[14]=(m*a*s-o*_*s-m*n*c+e*_*c+o*n*g-e*a*g)*C,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*p+e*a*p)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,p=r*l,u=r*h,m=r*f,_=o*h,g=o*f,d=a*f,M=c*l,y=c*h,x=c*f,T=n.x,v=n.y,C=n.z;return s[0]=(1-(_+d))*T,s[1]=(u+x)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(u-x)*v,s[5]=(1-(p+d))*v,s[6]=(g+M)*v,s[7]=0,s[8]=(m+y)*C,s[9]=(g-M)*C,s[10]=(1-(p+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Zs.set(s[0],s[1],s[2]).length();const o=Zs.set(s[4],s[5],s[6]).length(),a=Zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hi.copy(this);const l=1/r,h=1/o,f=1/a;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=f,hi.elements[9]*=f,hi.elements[10]*=f,e.setFromRotationMatrix(hi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Bi){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s);let u,m;if(a===Bi)u=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Pa)u=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bi){const c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),p=(e+t)*l,u=(n+s)*h;let m,_;if(a===Bi)m=(o+r)*f,_=-2*f;else if(a===Pa)m=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Zs=new N,hi=new we,Jp=new N(0,0,0),Qp=new N(1,1,1),ji=new N,Wo=new N,Xn=new N,tf=new we,ef=new fs;class mi{constructor(t=0,e=0,n=0,s=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ef.setFromEuler(this),this.setFromQuaternion(ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class rh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tm=0;const nf=new N,js=new fs,Ni=new we,Xo=new N,Xr=new N,em=new N,nm=new fs,sf=new N(1,0,0),rf=new N(0,1,0),of=new N(0,0,1),af={type:"added"},im={type:"removed"},Ks={type:"childadded",child:null},fc={type:"childremoved",child:null};class _n extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const t=new N,e=new mi,n=new fs,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new pe}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(sf,t)}rotateY(t){return this.rotateOnAxis(rf,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return nf.copy(t).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sf,t)}translateY(t){return this.translateOnAxis(rf,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xo.copy(t):Xo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Xr,Xo,this.up):Ni.lookAt(Xo,Xr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Ni),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(af),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(im),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(af),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_n.DEFAULT_UP=new N(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new N,zi=new N,uc=new N,Fi=new N,Js=new N,Qs=new N,cf=new N,dc=new N,pc=new N,mc=new N,gc=new sn,_c=new sn,xc=new sn;class si{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),zi.subVectors(n,e),uc.subVectors(t,e);const o=fi.dot(fi),a=fi.dot(zi),c=fi.dot(uc),l=zi.dot(zi),h=zi.dot(uc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const p=1/f,u=(l*c-a*h)*p,m=(o*h-a*c)*p;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return gc.setScalar(0),_c.setScalar(0),xc.setScalar(0),gc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gc,r.x),o.addScaledVector(_c,r.y),o.addScaledVector(xc,r.z),o}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),zi.subVectors(t,e),fi.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),fi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return si.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Js.subVectors(s,n),Qs.subVectors(r,n),dc.subVectors(t,n);const c=Js.dot(dc),l=Qs.dot(dc);if(c<=0&&l<=0)return e.copy(n);pc.subVectors(t,s);const h=Js.dot(pc),f=Qs.dot(pc);if(h>=0&&f<=h)return e.copy(s);const p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Js,o);mc.subVectors(t,r);const u=Js.dot(mc),m=Qs.dot(mc);if(m>=0&&u<=m)return e.copy(r);const _=u*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Qs,a);const g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return cf.subVectors(r,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(cf,a);const d=1/(g+_+p);return o=_*d,a=p*d,e.copy(n).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},qo={h:0,s:0,l:0};function vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=kp(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vc(o,r,t+1/3),this.g=vc(o,r,t),this.b=vc(o,r,t-1/3)}return Ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Ie.fromWorkingColorSpace(Tn.copy(this),t),Math.round(Me(Tn.r*255,0,255))*65536+Math.round(Me(Tn.g*255,0,255))*256+Math.round(Me(Tn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.fromWorkingColorSpace(Tn.copy(this),e);const n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Ve){Ie.fromWorkingColorSpace(Tn.copy(this),t);const e=Tn.r,n=Tn.g,s=Tn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(qo);const n=nc(Ki.h,qo.h,e),s=nc(Ki.s,qo.s,e),r=nc(Ki.l,qo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new te;te.NAMES=Vu;let sm=0;class us extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Mr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wc&&(n.blendSrc=this.blendSrc),this.blendDst!==Xc&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const un=new N,$o=new dt;let rm=0;class Kn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rl&&(t.usage=this.usage),t}}class Gu extends Kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wu extends Kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends Kn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let om=0;const ei=new we,Mc=new _n,tr=new N,qn=new zs,qr=new zs,Mn=new N;class ln extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ku(t)?Wu:Gu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(qn.min,qr.min),qn.expandByPoint(Mn),Mn.addVectors(qn.max,qr.max),qn.expandByPoint(Mn)):(qn.expandByPoint(qr.min),qn.expandByPoint(qr.max))}qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Mn.fromBufferAttribute(a,l),c&&(tr.fromBufferAttribute(t,l),Mn.add(tr)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new N,c[L]=new N;const l=new N,h=new N,f=new N,p=new dt,u=new dt,m=new dt,_=new N,g=new N;function d(L,E,b){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,b),p.fromBufferAttribute(r,L),u.fromBufferAttribute(r,E),m.fromBufferAttribute(r,b),h.sub(l),f.sub(l),u.sub(p),m.sub(p);const D=1/(u.x*m.y-m.x*u.y);isFinite(D)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(D),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(D),a[L].add(_),a[E].add(_),a[b].add(_),c[L].add(g),c[E].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,E=M.length;L<E;++L){const b=M[L],D=b.start,U=b.count;for(let z=D,k=D+U;z<k;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const y=new N,x=new N,T=new N,v=new N;function C(L){T.fromBufferAttribute(s,L),v.copy(T);const E=a[L];y.copy(E),y.sub(T.multiplyScalar(T.dot(E))).normalize(),x.crossVectors(v,E);const D=x.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,D)}for(let L=0,E=M.length;L<E;++L){const b=M[L],D=b.start,U=b.count;for(let z=D,k=D+U;z<k;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,f=new N;if(t)for(let p=0,u=t.count;p<u;p+=3){const m=t.getX(p+0),_=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h);let u=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*h;for(let d=0;d<h;d++)p[m++]=l[u++]}return new Kn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ln,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const p=l[h],u=t(p,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lf=new we,xs=new sh,Yo=new Nr,hf=new N,Zo=new N,jo=new N,Ko=new N,yc=new N,Jo=new N,ff=new N,Qo=new N;class oe extends _n{constructor(t=new ln,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(yc.fromBufferAttribute(f,t),o?Jo.addScaledVector(yc,h):Jo.addScaledVector(yc.sub(e),h))}e.add(Jo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Yo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Yo,hf)===null||xs.origin.distanceToSquared(hf)>(t.far-t.near)**2))&&(lf.copy(r).invert(),xs.copy(t.ray).applyMatrix4(lf),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){const g=p[m],d=o[g.materialIndex],M=Math.max(g.start,u.start),y=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,T=y;x<T;x+=3){const v=a.getX(x),C=a.getX(x+1),L=a.getX(x+2);s=ta(this,d,t,n,l,h,f,v,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=m,d=_;g<d;g+=3){const M=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=ta(this,o,t,n,l,h,f,M,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){const g=p[m],d=o[g.materialIndex],M=Math.max(g.start,u.start),y=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,T=y;x<T;x+=3){const v=x,C=x+1,L=x+2;s=ta(this,d,t,n,l,h,f,v,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let g=m,d=_;g<d;g+=3){const M=g,y=g+1,x=g+2;s=ta(this,o,t,n,l,h,f,M,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function am(i,t,e,n,s,r,o,a){let c;if(t.side===Dn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===cs,a),c===null)return null;Qo.copy(a),Qo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Qo);return l<e.near||l>e.far?null:{distance:l,point:Qo.clone(),object:i}}function ta(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Zo),i.getVertexPosition(c,jo),i.getVertexPosition(l,Ko);const h=am(i,t,e,n,Zo,jo,Ko,ff);if(h){const f=new N;si.getBarycoord(ff,Zo,jo,Ko,f),s&&(h.uv=si.getInterpolatedAttribute(s,a,c,l,f,new dt)),r&&(h.uv1=si.getInterpolatedAttribute(r,a,c,l,f,new dt)),o&&(h.normal=si.getInterpolatedAttribute(o,a,c,l,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new N,materialIndex:0};si.getNormal(Zo,jo,Ko,p.normal),h.face=p,h.barycoord=f}return h}class At extends ln{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let p=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2));function m(_,g,d,M,y,x,T,v,C,L,E){const b=x/C,D=T/L,U=x/2,z=T/2,k=v/2,G=C+1,H=L+1;let Y=0,X=0;const st=new N;for(let tt=0;tt<H;tt++){const ot=tt*D-z;for(let St=0;St<G;St++){const Ot=St*b-U;st[_]=Ot*M,st[g]=ot*y,st[d]=k,l.push(st.x,st.y,st.z),st[_]=0,st[g]=0,st[d]=v>0?1:-1,h.push(st.x,st.y,st.z),f.push(St/C),f.push(1-tt/L),Y+=1}}for(let tt=0;tt<L;tt++)for(let ot=0;ot<C;ot++){const St=p+ot+G*tt,Ot=p+ot+G*(tt+1),Z=p+(ot+1)+G*(tt+1),ht=p+(ot+1)+G*tt;c.push(St,Ot,ht),c.push(Ot,Z,ht),X+=6}a.addGroup(u,X,E),u+=X,p+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new At(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ir(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ln(i){const t={};for(let e=0;e<i.length;e++){const n=Ir(i[e]);for(const s in n)t[s]=n[s]}return t}function cm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const lm={clone:Ir,merge:Ln};var hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ls extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class qu extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new N,uf=new dt,df=new dt;class ni extends qu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,uf,df),e.subVectors(df,uf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const er=-90,nr=1;class um extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ni(er,nr,t,e);s.layers=this.layers,this.add(s);const r=new ni(er,nr,t,e);r.layers=this.layers,this.add(r);const o=new ni(er,nr,t,e);o.layers=this.layers,this.add(o);const a=new ni(er,nr,t,e);a.layers=this.layers,this.add(a);const c=new ni(er,nr,t,e);c.layers=this.layers,this.add(c);const l=new ni(er,nr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class $u extends Cn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Tr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dm extends Us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $u(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new At(5,5,5),r=new ls({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:rs});r.uniforms.tEquirect.value=e;const o=new oe(s,r),a=e.minFilter;return e.minFilter===Cs&&(e.minFilter=Ei),new um(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class at extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pm={type:"move"};class Sc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),d=this._getHandJoint(l,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&p>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new at;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class oh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new te(t),this.near=e,this.far=n}clone(){return new oh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class mm extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const In=new N;class La{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Kn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new La(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ds extends us{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ir;const $r=new N,sr=new N,rr=new N,or=new dt,Yr=new dt,Yu=new we,ea=new N,Zr=new N,na=new N,pf=new dt,bc=new dt,mf=new dt;class Fs extends _n{constructor(t=new ds){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new ln;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gm(e,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new La(n,3,0,!1)),ir.setAttribute("uv",new La(n,2,3,!1))}this.geometry=ir,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;ia(ea.set(-.5,-.5,0),rr,o,sr,s,r),ia(Zr.set(.5,-.5,0),rr,o,sr,s,r),ia(na.set(.5,.5,0),rr,o,sr,s,r),pf.set(0,0),bc.set(1,0),mf.set(1,1);let a=t.ray.intersectTriangle(ea,Zr,na,!1,$r);if(a===null&&(ia(Zr.set(-.5,.5,0),rr,o,sr,s,r),bc.set(0,1),a=t.ray.intersectTriangle(ea,na,Zr,!1,$r),a===null))return;const c=t.ray.origin.distanceTo($r);c<t.near||c>t.far||e.push({distance:c,point:$r.clone(),uv:si.getInterpolation($r,ea,Zr,na,pf,bc,mf,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ia(i,t,e,n,s,r){or.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Yr.x=r*or.x-s*or.y,Yr.y=s*or.x+r*or.y):Yr.copy(or),i.copy(t),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4(Yu)}class _m extends Cn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=jn,h=jn,f,p){super(null,o,a,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gf extends Kn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ar=new we,_f=new we,sa=[],xf=new zs,xm=new we,jr=new oe,Kr=new Nr;class gn extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),xf.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(xf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Kr.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),_f.multiplyMatrices(n,ar),jr.matrixWorld=_f,jr.raycast(t,sa);for(let o=0,a=sa.length;o<a;o++){const c=sa[o];c.instanceId=r,c.object=this,e.push(c)}sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _m(new Float32Array(s*this.count),s,this.count,Jl,Ti));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wc=new N,vm=new N,Mm=new pe;class bs{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=wc.subVectors(n,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Mm.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vs=new Nr,ra=new N;class ah{constructor(t=new bs,e=new bs,n=new bs,s=new bs,r=new bs,o=new bs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],p=s[7],u=s[8],m=s[9],_=s[10],g=s[11],d=s[12],M=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-r,p-l,g-u,x-d).normalize(),n[1].setComponents(c+r,p+l,g+u,x+d).normalize(),n[2].setComponents(c+o,p+h,g+m,x+M).normalize(),n[3].setComponents(c-o,p-h,g-m,x-M).normalize(),n[4].setComponents(c-a,p-f,g-_,x-y).normalize(),e===Bi)n[5].setComponents(c+a,p+f,g+_,x+y).normalize();else if(e===Pa)n[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ch extends us{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Da=new N,Ua=new N,vf=new we,Jr=new sh,oa=new Nr,Ec=new N,Mf=new N;class ym extends _n{constructor(t=new ln,e=new ch){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Da.fromBufferAttribute(e,s-1),Ua.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Da.distanceTo(Ua);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;vf.copy(s).invert(),Jr.copy(t.ray).applyMatrix4(vf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=l){const d=h.getX(_),M=h.getX(_+1),y=aa(this,t,Jr,c,d,M,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(u),d=aa(this,t,Jr,c,_,g,m-1);d&&e.push(d)}}else{const u=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=l){const d=aa(this,t,Jr,c,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){const _=aa(this,t,Jr,c,m-1,u,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function aa(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Da.fromBufferAttribute(a,s),Ua.fromBufferAttribute(a,r),e.distanceSqToSegment(Da,Ua,Ec,Mf)>n)return;Ec.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ec);if(!(l<t.near||l>t.far))return{distance:l,point:Mf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const yf=new N,Sf=new N;class Zu extends ym{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yf.fromBufferAttribute(e,s),Sf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yf.distanceTo(Sf);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class kn extends Cn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ju extends Cn{constructor(t,e,n,s,r,o,a,c,l,h=yr){if(h!==yr&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===yr&&(n=Ds),n===void 0&&h===Cr&&(n=Rr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:jn,this.minFilter=c!==void 0?c:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ih(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],p=n[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],r=[],o=[],a=new N,c=new we;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Me(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Me(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class lh extends Ci{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*f+this.aX,l=p*f+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sm extends lh{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;p*=h,u*=h,s(o,a,p,u)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const ca=new N,Tc=new hh,Ac=new hh,Rc=new hh;class bm extends Ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),l=ca);const f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Tc.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,m,_,g),Ac.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,m,_,g),Rc.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),Ac.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),Rc.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return n.set(Tc.calc(c),Ac.calc(c),Rc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bf(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function wm(i,t){const e=1-i;return e*e*t}function Em(i,t){return 2*(1-i)*i*t}function Tm(i,t){return i*i*t}function oo(i,t,e,n){return wm(i,t)+Em(i,e)+Tm(i,n)}function Am(i,t){const e=1-i;return e*e*e*t}function Rm(i,t){const e=1-i;return 3*e*e*i*t}function Cm(i,t){return 3*(1-i)*i*i*t}function Pm(i,t){return i*i*i*t}function ao(i,t,e,n,s){return Am(i,t)+Rm(i,e)+Cm(i,n)+Pm(i,s)}class Ku extends Ci{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Im extends Ci{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y),ao(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ju extends Ci{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lm extends Ci{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends Ci{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dm extends Ci{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y),oo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class td extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(bf(a,c.x,l.x,h.x,f.x),bf(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var Pl=Object.freeze({__proto__:null,ArcCurve:Sm,CatmullRomCurve3:bm,CubicBezierCurve:Ku,CubicBezierCurve3:Im,EllipseCurve:lh,LineCurve:Ju,LineCurve3:Lm,QuadraticBezierCurve:Qu,QuadraticBezierCurve3:Dm,SplineCurve:td});class Um extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Pl[s.type]().fromJSON(s))}return this}}class Il extends Um{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ju(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Qu(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Ku(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new td(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new lh(t,e,n,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ka extends ln{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Me(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new N,p=new dt,u=new N,m=new N,_=new N;let g=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,u.x=d*1,u.y=-g,u.z=d*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,u.x=d*1,u.y=-g,u.z=d*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(m)}for(let M=0;M<=e;M++){const y=n+M*h*s,x=Math.sin(y),T=Math.cos(y);for(let v=0;v<=t.length-1;v++){f.x=t[v].x*x,f.y=t[v].y,f.z=t[v].x*T,o.push(f.x,f.y,f.z),p.x=M/e,p.y=v/(t.length-1),a.push(p.x,p.y);const C=c[3*v+0]*x,L=c[3*v+1],E=c[3*v+0]*T;l.push(C,L,E)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const x=y+M*t.length,T=x,v=x+t.length,C=x+t.length+1,L=x+1;r.push(T,v,L),r.push(C,L,v)}this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("uv",new xe(a,2)),this.setAttribute("normal",new xe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.points,t.segments,t.phiStart,t.phiLength)}}class Ps extends ka{constructor(t=1,e=1,n=4,s=8){const r=new Il;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Ps(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ri extends ln{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,h=new dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const u=n+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class It extends ln{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],p=[],u=[];let m=0;const _=[],g=n/2;let d=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(u,2));function M(){const x=new N,T=new N;let v=0;const C=(e-t)/n;for(let L=0;L<=r;L++){const E=[],b=L/r,D=b*(e-t)+t;for(let U=0;U<=s;U++){const z=U/s,k=z*c+a,G=Math.sin(k),H=Math.cos(k);T.x=D*G,T.y=-b*n+g,T.z=D*H,f.push(T.x,T.y,T.z),x.set(G,C,H).normalize(),p.push(x.x,x.y,x.z),u.push(z,1-b),E.push(m++)}_.push(E)}for(let L=0;L<s;L++)for(let E=0;E<r;E++){const b=_[E][L],D=_[E+1][L],U=_[E+1][L+1],z=_[E][L+1];(t>0||E!==0)&&(h.push(b,D,z),v+=3),(e>0||E!==r-1)&&(h.push(D,U,z),v+=3)}l.addGroup(d,v,0),d+=v}function y(x){const T=m,v=new dt,C=new N;let L=0;const E=x===!0?t:e,b=x===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*b,0),p.push(0,b,0),u.push(.5,.5),m++;const D=m;for(let U=0;U<=s;U++){const k=U/s*c+a,G=Math.cos(k),H=Math.sin(k);C.x=E*H,C.y=g*b,C.z=E*G,f.push(C.x,C.y,C.z),p.push(0,b,0),v.x=G*.5+.5,v.y=H*.5*b+.5,u.push(v.x,v.y),m++}for(let U=0;U<s;U++){const z=T+U,k=D+U;x===!0?h.push(k,k+1,z):h.push(k+1,k,z),L+=3}l.addGroup(d,L,x===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new It(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dn extends It{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new dn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fh extends ln{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new N,x=new N,T=new N;for(let v=0;v<e.length;v+=3)u(e[v+0],y),u(e[v+1],x),u(e[v+2],T),c(y,x,T,M)}function c(M,y,x,T){const v=T+1,C=[];for(let L=0;L<=v;L++){C[L]=[];const E=M.clone().lerp(x,L/v),b=y.clone().lerp(x,L/v),D=v-L;for(let U=0;U<=D;U++)U===0&&L===v?C[L][U]=E:C[L][U]=E.clone().lerp(b,U/D)}for(let L=0;L<v;L++)for(let E=0;E<2*(v-L)-1;E++){const b=Math.floor(E/2);E%2===0?(p(C[L][b+1]),p(C[L+1][b]),p(C[L][b])):(p(C[L][b+1]),p(C[L+1][b+1]),p(C[L+1][b]))}}function l(M){const y=new N;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const M=new N;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const x=g(M)/2/Math.PI+.5,T=d(M)/Math.PI+.5;o.push(x,1-T)}m(),f()}function f(){for(let M=0;M<o.length;M+=6){const y=o[M+0],x=o[M+2],T=o[M+4],v=Math.max(y,x,T),C=Math.min(y,x,T);v>.9&&C<.1&&(y<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function u(M,y){const x=M*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){const M=new N,y=new N,x=new N,T=new N,v=new dt,C=new dt,L=new dt;for(let E=0,b=0;E<r.length;E+=9,b+=6){M.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),v.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),T.copy(M).add(y).add(x).divideScalar(3);const D=g(T);_(v,b+0,M,D),_(C,b+2,y,D),_(L,b+4,x,D)}}function _(M,y,x,T){T<0&&M.x===1&&(o[y]=M.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fh(t.vertices,t.indices,t.radius,t.details)}}class To extends Il{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Il().fromJSON(s))}return this}}class Nm{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=ed(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let c,l,h,f,p,u,m;if(s&&(o=km(t,e,o,n)),t.length>80*n){c=h=t[0],l=f=t[1];for(let _=n;_<r;_+=n)p=t[_],u=t[_+1],p<c&&(c=p),u<l&&(l=u),p>h&&(h=p),u>f&&(f=u);m=Math.max(h-c,f-l),m=m!==0?32767/m:0}return mo(o,a,n,c,l,m,0),a}}function ed(i,t,e,n,s){let r,o;if(s===Km(i,t,e,n)>0)for(r=t;r<e;r+=n)o=wf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=wf(r,i[r],i[r+1],o);return o&&Ha(o,o.next)&&(_o(o),o=o.next),o}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ha(e,e.next)||Qe(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function mo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Xm(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Fm(i,n,s,r):zm(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),_o(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Om(Ns(i),t,e),mo(i,t,e,n,s,r,2)):o===2&&Bm(i,t,e,n,s,r):mo(Ns(i),t,e,n,s,r,1);break}}}function zm(i){const t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,p=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=f&&m.y<=u&&dr(s,a,r,c,o,l,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fm(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Qe(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,p=o.y,u=a<c?a<l?a:l:c<l?c:l,m=h<f?h<p?h:p:f<p?f:p,_=a>c?a>l?a:l:c>l?c:l,g=h>f?h>p?h:p:f>p?f:p,d=Ll(u,m,t,e,n),M=Ll(_,g,t,e,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=d&&x&&x.z<=M;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&dr(a,h,c,f,l,p,y.x,y.y)&&Qe(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=u&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&dr(a,h,c,f,l,p,x.x,x.y)&&Qe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&dr(a,h,c,f,l,p,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=u&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&dr(a,h,c,f,l,p,x.x,x.y)&&Qe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Om(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Ha(s,r)&&nd(s,n,n.next,r)&&go(s,r)&&go(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),_o(n),_o(n.next),n=i=r),n=n.next}while(n!==i);return Ns(n)}function Bm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ym(o,a)){let c=id(o,a);o=Ns(o,o.next),c=Ns(c,c.next),mo(o,t,e,n,s,r,0),mo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function km(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ed(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push($m(l));for(s.sort(Hm),r=0;r<s.length;r++)e=Vm(s[r],e);return e}function Hm(i,t){return i.x-t.x}function Vm(i,t){const e=Gm(i,t);if(!e)return t;const n=id(e,i);return Ns(n,n.next),Ns(e,e.next)}function Gm(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&dr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),go(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Wm(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Wm(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function Xm(i,t,e,n){let s=i;do s.z===0&&(s.z=Ll(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qm(s)}function qm(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Ll(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $m(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function dr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ym(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zm(i,t)&&(go(i,t)&&go(t,i)&&jm(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||Ha(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ha(i,t){return i.x===t.x&&i.y===t.y}function nd(i,t,e,n){const s=ha(Qe(i,t,e)),r=ha(Qe(i,t,n)),o=ha(Qe(e,n,i)),a=ha(Qe(e,n,t));return!!(s!==r&&o!==a||s===0&&la(i,e,t)||r===0&&la(i,n,t)||o===0&&la(e,i,n)||a===0&&la(e,t,n))}function la(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ha(i){return i>0?1:i<0?-1:0}function Zm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&nd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function go(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function jm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function id(i,t){const e=new Dl(i.i,i.x,i.y),n=new Dl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wf(i,t,e,n){const s=new Dl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Km(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class as{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return as.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ef(t),Tf(n,t);let o=t.length;e.forEach(Ef);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Tf(n,e[c]);const a=Nm.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ef(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Tf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ao extends ln{constructor(t=new To([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Jm;let y,x=!1,T,v,C,L;d&&(y=d.getSpacedPoints(h),x=!0,p=!1,T=d.computeFrenetFrames(h,!1),v=new N,C=new N,L=new N),p||(g=0,u=0,m=0,_=0);const E=a.extractPoints(l);let b=E.shape;const D=E.holes;if(!as.isClockWise(b)){b=b.reverse();for(let lt=0,ut=D.length;lt<ut;lt++){const I=D[lt];as.isClockWise(I)&&(D[lt]=I.reverse())}}const z=as.triangulateShape(b,D),k=b;for(let lt=0,ut=D.length;lt<ut;lt++){const I=D[lt];b=b.concat(I)}function G(lt,ut,I){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(ut,I)}const H=b.length,Y=z.length;function X(lt,ut,I){let qt,gt,Tt;const nt=lt.x-ut.x,K=lt.y-ut.y,mt=I.x-lt.x,P=I.y-lt.y,w=nt*nt+K*K,W=nt*P-K*mt;if(Math.abs(W)>Number.EPSILON){const J=Math.sqrt(w),ct=Math.sqrt(mt*mt+P*P),et=ut.x-K/J,Wt=ut.y+nt/J,Rt=I.x-P/ct,Ct=I.y+mt/ct,ue=((Rt-et)*P-(Ct-Wt)*mt)/(nt*P-K*mt);qt=et+nt*ue-lt.x,gt=Wt+K*ue-lt.y;const Mt=qt*qt+gt*gt;if(Mt<=2)return new dt(qt,gt);Tt=Math.sqrt(Mt/2)}else{let J=!1;nt>Number.EPSILON?mt>Number.EPSILON&&(J=!0):nt<-Number.EPSILON?mt<-Number.EPSILON&&(J=!0):Math.sign(K)===Math.sign(P)&&(J=!0),J?(qt=-K,gt=nt,Tt=Math.sqrt(w)):(qt=nt,gt=K,Tt=Math.sqrt(w/2))}return new dt(qt/Tt,gt/Tt)}const st=[];for(let lt=0,ut=k.length,I=ut-1,qt=lt+1;lt<ut;lt++,I++,qt++)I===ut&&(I=0),qt===ut&&(qt=0),st[lt]=X(k[lt],k[I],k[qt]);const tt=[];let ot,St=st.concat();for(let lt=0,ut=D.length;lt<ut;lt++){const I=D[lt];ot=[];for(let qt=0,gt=I.length,Tt=gt-1,nt=qt+1;qt<gt;qt++,Tt++,nt++)Tt===gt&&(Tt=0),nt===gt&&(nt=0),ot[qt]=X(I[qt],I[Tt],I[nt]);tt.push(ot),St=St.concat(ot)}for(let lt=0;lt<g;lt++){const ut=lt/g,I=u*Math.cos(ut*Math.PI/2),qt=m*Math.sin(ut*Math.PI/2)+_;for(let gt=0,Tt=k.length;gt<Tt;gt++){const nt=G(k[gt],st[gt],qt);pt(nt.x,nt.y,-I)}for(let gt=0,Tt=D.length;gt<Tt;gt++){const nt=D[gt];ot=tt[gt];for(let K=0,mt=nt.length;K<mt;K++){const P=G(nt[K],ot[K],qt);pt(P.x,P.y,-I)}}}const Ot=m+_;for(let lt=0;lt<H;lt++){const ut=p?G(b[lt],St[lt],Ot):b[lt];x?(C.copy(T.normals[0]).multiplyScalar(ut.x),v.copy(T.binormals[0]).multiplyScalar(ut.y),L.copy(y[0]).add(C).add(v),pt(L.x,L.y,L.z)):pt(ut.x,ut.y,0)}for(let lt=1;lt<=h;lt++)for(let ut=0;ut<H;ut++){const I=p?G(b[ut],St[ut],Ot):b[ut];x?(C.copy(T.normals[lt]).multiplyScalar(I.x),v.copy(T.binormals[lt]).multiplyScalar(I.y),L.copy(y[lt]).add(C).add(v),pt(L.x,L.y,L.z)):pt(I.x,I.y,f/h*lt)}for(let lt=g-1;lt>=0;lt--){const ut=lt/g,I=u*Math.cos(ut*Math.PI/2),qt=m*Math.sin(ut*Math.PI/2)+_;for(let gt=0,Tt=k.length;gt<Tt;gt++){const nt=G(k[gt],st[gt],qt);pt(nt.x,nt.y,f+I)}for(let gt=0,Tt=D.length;gt<Tt;gt++){const nt=D[gt];ot=tt[gt];for(let K=0,mt=nt.length;K<mt;K++){const P=G(nt[K],ot[K],qt);x?pt(P.x,P.y+y[h-1].y,y[h-1].x+I):pt(P.x,P.y,f+I)}}}Z(),ht();function Z(){const lt=s.length/3;if(p){let ut=0,I=H*ut;for(let qt=0;qt<Y;qt++){const gt=z[qt];kt(gt[2]+I,gt[1]+I,gt[0]+I)}ut=h+g*2,I=H*ut;for(let qt=0;qt<Y;qt++){const gt=z[qt];kt(gt[0]+I,gt[1]+I,gt[2]+I)}}else{for(let ut=0;ut<Y;ut++){const I=z[ut];kt(I[2],I[1],I[0])}for(let ut=0;ut<Y;ut++){const I=z[ut];kt(I[0]+H*h,I[1]+H*h,I[2]+H*h)}}n.addGroup(lt,s.length/3-lt,0)}function ht(){const lt=s.length/3;let ut=0;Gt(k,ut),ut+=k.length;for(let I=0,qt=D.length;I<qt;I++){const gt=D[I];Gt(gt,ut),ut+=gt.length}n.addGroup(lt,s.length/3-lt,1)}function Gt(lt,ut){let I=lt.length;for(;--I>=0;){const qt=I;let gt=I-1;gt<0&&(gt=lt.length-1);for(let Tt=0,nt=h+g*2;Tt<nt;Tt++){const K=H*Tt,mt=H*(Tt+1),P=ut+qt+K,w=ut+gt+K,W=ut+gt+mt,J=ut+qt+mt;xt(P,w,W,J)}}}function pt(lt,ut,I){c.push(lt),c.push(ut),c.push(I)}function kt(lt,ut,I){Dt(lt),Dt(ut),Dt(I);const qt=s.length/3,gt=M.generateTopUV(n,s,qt-3,qt-2,qt-1);fe(gt[0]),fe(gt[1]),fe(gt[2])}function xt(lt,ut,I,qt){Dt(lt),Dt(ut),Dt(qt),Dt(ut),Dt(I),Dt(qt);const gt=s.length/3,Tt=M.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);fe(Tt[0]),fe(Tt[1]),fe(Tt[3]),fe(Tt[1]),fe(Tt[2]),fe(Tt[3])}function Dt(lt){s.push(c[lt*3+0]),s.push(c[lt*3+1]),s.push(c[lt*3+2])}function fe(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qm(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pl[s.type]().fromJSON(s)),new Ao(n,t.options)}}const Jm={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],p=t[s*3],u=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-f),new dt(p,1-m),new dt(_,1-d)]:[new dt(a,1-c),new dt(h,1-f),new dt(u,1-m),new dt(g,1-d)]}};function Qm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Os extends fh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Os(t.radius,t.detail)}}class cn extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,u=[],m=[],_=[],g=[];for(let d=0;d<h;d++){const M=d*p-o;for(let y=0;y<l;y++){const x=y*f-r;m.push(x,-M,0),_.push(0,0,1),g.push(y/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){const y=M+l*d,x=M+l*(d+1),T=M+1+l*(d+1),v=M+1+l*d;u.push(y,x,v),u.push(x,T,v)}this.setIndex(u),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.width,t.height,t.widthSegments,t.heightSegments)}}class zr extends ln{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const p=(e-t)/s,u=new N,m=new dt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const d=r+g/n*o;u.x=f*Math.cos(d),u.y=f*Math.sin(d),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=p}for(let _=0;_<s;_++){const g=_*(n+1);for(let d=0;d<n;d++){const M=d+g,y=M,x=M+n+1,T=M+n+2,v=M+1;a.push(y,x,v),a.push(x,T,v)}}this.setIndex(a),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Va extends ln{constructor(t=new To([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(o,2));function l(h){const f=s.length/3,p=h.extractPoints(e);let u=p.shape;const m=p.holes;as.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,d=m.length;g<d;g++){const M=m[g];as.isClockWise(M)===!0&&(m[g]=M.reverse())}const _=as.triangulateShape(u,m);for(let g=0,d=m.length;g<d;g++){const M=m[g];u=u.concat(M)}for(let g=0,d=u.length;g<d;g++){const M=u[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,d=_.length;g<d;g++){const M=_[g],y=M[0]+f,x=M[1]+f,T=M[2]+f;n.push(y,x,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return t0(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Va(n,t.curveSegments)}}function t0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Qt extends ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new N,p=new N,u=[],m=[],_=[],g=[];for(let d=0;d<=n;d++){const M=[],y=d/n;let x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const v=T/e;f.x=-t*Math.cos(s+v*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+v*r)*Math.sin(o+y*a),m.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),g.push(v+x,1-y),M.push(l++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){const y=h[d][M+1],x=h[d][M],T=h[d+1][M],v=h[d+1][M+1];(d!==0||o>0)&&u.push(y,x,v),(d!==n-1||c<Math.PI)&&u.push(x,T,v)}this.setIndex(u),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hn extends ln{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new N,f=new N,p=new N;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){const _=m/s*r,g=u/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(m/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){const _=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,d=(s+1)*(u-1)+m,M=(s+1)*u+m;o.push(_,g,M),o.push(g,d,M)}this.setIndex(o),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class uh extends ln{constructor(t=1,e=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);const a=[],c=[],l=[],h=[],f=new N,p=new N,u=new N,m=new N,_=new N,g=new N,d=new N;for(let y=0;y<=n;++y){const x=y/n*r*Math.PI*2;M(x,r,o,t,u),M(x+.01,r,o,t,m),g.subVectors(m,u),d.addVectors(m,u),_.crossVectors(g,d),d.crossVectors(_,g),_.normalize(),d.normalize();for(let T=0;T<=s;++T){const v=T/s*Math.PI*2,C=-e*Math.cos(v),L=e*Math.sin(v);f.x=u.x+(C*d.x+L*_.x),f.y=u.y+(C*d.y+L*_.y),f.z=u.z+(C*d.z+L*_.z),c.push(f.x,f.y,f.z),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),h.push(y/n),h.push(T/s)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){const T=(s+1)*(y-1)+(x-1),v=(s+1)*y+(x-1),C=(s+1)*y+x,L=(s+1)*(y-1)+x;a.push(T,v,L),a.push(v,C,L)}this.setIndex(a),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(h,2));function M(y,x,T,v,C){const L=Math.cos(y),E=Math.sin(y),b=T/x*y,D=Math.cos(b);C.x=v*(2+D)*.5*L,C.y=v*(2+D)*E*.5,C.z=v*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uh(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class e0 extends ln{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],n=new Set,s=new N,r=new N;if(t.index!==null){const o=t.attributes.position,a=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){const f=c[l],p=f.start,u=f.count;for(let m=p,_=p+u;m<_;m+=3)for(let g=0;g<3;g++){const d=a.getX(m+g),M=a.getX(m+(g+1)%3);s.fromBufferAttribute(o,d),r.fromBufferAttribute(o,M),Af(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{const o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const h=3*a+l,f=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,f),Af(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new xe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Af(i,t,e){const n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}class Lr extends us{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new te(16777215),this.specular=new te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xe extends us{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class n0 extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class i0 extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class sd extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class s0 extends sd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Cc=new we,Rf=new N,Cf=new N;class r0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ah,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rf),Cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cf),e.updateMatrixWorld(),Cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class rd extends qu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class o0 extends r0{constructor(){super(new rd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class a0 extends sd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new o0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class c0 extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class l0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Pf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Pf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Pf(){return performance.now()}const If=new we;class Lf{constructor(t,e,n=0,s=1/0){this.ray=new sh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new rh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return If.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(If),this}intersectObject(t,e=!0,n=[]){return Ul(t,this,n,e),n.sort(Df),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ul(t[s],this,n,e);return n.sort(Df),n}}function Df(i,t){return i.distance-t.distance}function Ul(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ul(r[o],t,e,!0)}}function Uf(i,t,e,n){const s=h0(n);switch(e){case Du:return i*t;case Nu:return i*t;case zu:return i*t*2;case Jl:return i*t/s.components*s.byteLength;case Ql:return i*t/s.components*s.byteLength;case Fu:return i*t*2/s.components*s.byteLength;case th:return i*t*2/s.components*s.byteLength;case Uu:return i*t*3/s.components*s.byteLength;case pi:return i*t*4/s.components*s.byteLength;case eh:return i*t*4/s.components*s.byteLength;case xa:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(t,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(t,8)/2;case ol:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sa:case bl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ou:case El:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h0(i){switch(i){case Gi:case Pu:return{byteLength:1,components:1};case po:case Iu:case Eo:return{byteLength:2,components:1};case jl:case Kl:return{byteLength:2,components:4};case Ds:case Zl:case Ti:return{byteLength:4,components:1};case Lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function od(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function f0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let p=0;for(let u=1;u<f.length;u++){const m=f[p],_=f[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++p,f[p]=_)}f.length=p+1;for(let u=0,m=f.length;u<m;u++){const _=f[u];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d0=`#ifdef USE_ALPHAHASH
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
#endif`,p0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,T0=`#ifdef USE_BUMPMAP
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,N0=`#define PI 3.141592653589793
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
} // validated`,z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",G0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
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
#endif`,hg=`struct PhysicalMaterial {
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
}`,fg=`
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u_=`uniform sampler2D t2D;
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`#include <common>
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
}`,x_=`#if DEPTH_PACKING == 3200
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
}`,v_=`#define DISTANCE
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
}`,M_=`#define DISTANCE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,T_=`uniform vec3 diffuse;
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
}`,A_=`#define LAMBERT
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,P_=`#define MATCAP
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
}`,I_=`#define NORMAL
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
}`,L_=`#define NORMAL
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
}`,D_=`#define PHONG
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
}`,U_=`#define PHONG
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
}`,N_=`#define STANDARD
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
}`,z_=`#define STANDARD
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
}`,F_=`#define TOON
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
}`,O_=`#define TOON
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
}`,B_=`uniform float size;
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
}`,k_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,G_=`uniform float rotation;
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
}`,W_=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:u0,alphahash_pars_fragment:d0,alphamap_fragment:p0,alphamap_pars_fragment:m0,alphatest_fragment:g0,alphatest_pars_fragment:_0,aomap_fragment:x0,aomap_pars_fragment:v0,batching_pars_vertex:M0,batching_vertex:y0,begin_vertex:S0,beginnormal_vertex:b0,bsdfs:w0,iridescence_fragment:E0,bumpmap_pars_fragment:T0,clipping_planes_fragment:A0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:P0,color_fragment:I0,color_pars_fragment:L0,color_pars_vertex:D0,color_vertex:U0,common:N0,cube_uv_reflection_fragment:z0,defaultnormal_vertex:F0,displacementmap_pars_vertex:O0,displacementmap_vertex:B0,emissivemap_fragment:k0,emissivemap_pars_fragment:H0,colorspace_fragment:V0,colorspace_pars_fragment:G0,envmap_fragment:W0,envmap_common_pars_fragment:X0,envmap_pars_fragment:q0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:sg,envmap_vertex:Y0,fog_vertex:Z0,fog_pars_vertex:j0,fog_fragment:K0,fog_pars_fragment:J0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:tg,lights_lambert_fragment:eg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ag,lights_phong_pars_fragment:cg,lights_physical_fragment:lg,lights_physical_pars_fragment:hg,lights_fragment_begin:fg,lights_fragment_maps:ug,lights_fragment_end:dg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:_g,map_fragment:xg,map_pars_fragment:vg,map_particle_fragment:Mg,map_particle_pars_fragment:yg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:bg,morphinstance_vertex:wg,morphcolor_vertex:Eg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Rg,normal_fragment_begin:Cg,normal_fragment_maps:Pg,normal_pars_fragment:Ig,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Og,opaque_fragment:Bg,packing:kg,premultiplied_alpha_fragment:Hg,project_vertex:Vg,dithering_fragment:Gg,dithering_pars_fragment:Wg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:qg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Yg,shadowmap_vertex:Zg,shadowmask_pars_fragment:jg,skinbase_vertex:Kg,skinning_pars_vertex:Jg,skinning_vertex:Qg,skinnormal_vertex:t_,specularmap_fragment:e_,specularmap_pars_fragment:n_,tonemapping_fragment:i_,tonemapping_pars_fragment:s_,transmission_fragment:r_,transmission_pars_fragment:o_,uv_pars_fragment:a_,uv_pars_vertex:c_,uv_vertex:l_,worldpos_vertex:h_,background_vert:f_,background_frag:u_,backgroundCube_vert:d_,backgroundCube_frag:p_,cube_vert:m_,cube_frag:g_,depth_vert:__,depth_frag:x_,distanceRGBA_vert:v_,distanceRGBA_frag:M_,equirect_vert:y_,equirect_frag:S_,linedashed_vert:b_,linedashed_frag:w_,meshbasic_vert:E_,meshbasic_frag:T_,meshlambert_vert:A_,meshlambert_frag:R_,meshmatcap_vert:C_,meshmatcap_frag:P_,meshnormal_vert:I_,meshnormal_frag:L_,meshphong_vert:D_,meshphong_frag:U_,meshphysical_vert:N_,meshphysical_frag:z_,meshtoon_vert:F_,meshtoon_frag:O_,points_vert:B_,points_frag:k_,shadow_vert:H_,shadow_frag:V_,sprite_vert:G_,sprite_frag:W_},zt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},yi={basic:{uniforms:Ln([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Ln([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new te(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Ln([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Ln([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Ln([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new te(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Ln([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Ln([zt.points,zt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Ln([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Ln([zt.common,zt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Ln([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Ln([zt.sprite,zt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Ln([zt.common,zt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Ln([zt.lights,zt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};yi.physical={uniforms:Ln([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const fa={r:0,b:0,g:0},Ms=new mi,X_=new we;function q_(i,t,e,n,s,r,o){const a=new te(0);let c=r===!0?0:1,l,h,f=null,p=0,u=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const T=m(y);T===null?d(a,c):T&&T.isColor&&(d(T,1),x=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){const T=m(x);T&&(T.isCubeTexture||T.mapping===Ba)?(h===void 0&&(h=new oe(new At(1,1,1),new ls({name:"BackgroundCubeMaterial",uniforms:Ir(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(x.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(X_.makeRotationFromEuler(Ms)),h.material.toneMapped=Ie.getTransfer(T.colorSpace)!==Be,(f!==T||p!==T.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,p=T.version,u=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new oe(new cn(2,2),new ls({name:"BackgroundMaterial",uniforms:Ir(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(T.colorSpace)!==Be,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||p!==T.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=T,p=T.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,x){y.getRGB(fa,Xu(i)),n.buffers.color.setClear(fa.r,fa.g,fa.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:_,addToRenderList:g,dispose:M}}function $_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(b,D,U,z,k){let G=!1;const H=f(z,U,D);r!==H&&(r=H,l(r.object)),G=u(b,z,U,k),G&&m(b,z,U,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(b,D,U,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,D,U){const z=U.wireframe===!0;let k=n[b.id];k===void 0&&(k={},n[b.id]=k);let G=k[D.id];G===void 0&&(G={},k[D.id]=G);let H=G[z];return H===void 0&&(H=p(c()),G[z]=H),H}function p(b){const D=[],U=[],z=[];for(let k=0;k<e;k++)D[k]=0,U[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:z,object:b,attributes:{},index:null}}function u(b,D,U,z){const k=r.attributes,G=D.attributes;let H=0;const Y=U.getAttributes();for(const X in Y)if(Y[X].location>=0){const tt=k[X];let ot=G[X];if(ot===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),tt===void 0||tt.attribute!==ot||ot&&tt.data!==ot.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function m(b,D,U,z){const k={},G=D.attributes;let H=0;const Y=U.getAttributes();for(const X in Y)if(Y[X].location>=0){let tt=G[X];tt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));const ot={};ot.attribute=tt,tt&&tt.data&&(ot.data=tt.data),k[X]=ot,H++}r.attributes=k,r.attributesNum=H,r.index=z}function _(){const b=r.newAttributes;for(let D=0,U=b.length;D<U;D++)b[D]=0}function g(b){d(b,0)}function d(b,D){const U=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;U[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),k[b]!==D&&(i.vertexAttribDivisor(b,D),k[b]=D)}function M(){const b=r.newAttributes,D=r.enabledAttributes;for(let U=0,z=D.length;U<z;U++)D[U]!==b[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function y(b,D,U,z,k,G,H){H===!0?i.vertexAttribIPointer(b,D,U,k,G):i.vertexAttribPointer(b,D,U,z,k,G)}function x(b,D,U,z){_();const k=z.attributes,G=U.getAttributes(),H=D.defaultAttributeValues;for(const Y in G){const X=G[Y];if(X.location>=0){let st=k[Y];if(st===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),st!==void 0){const tt=st.normalized,ot=st.itemSize,St=t.get(st);if(St===void 0)continue;const Ot=St.buffer,Z=St.type,ht=St.bytesPerElement,Gt=Z===i.INT||Z===i.UNSIGNED_INT||st.gpuType===Zl;if(st.isInterleavedBufferAttribute){const pt=st.data,kt=pt.stride,xt=st.offset;if(pt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<X.locationSize;Dt++)d(X.location+Dt,pt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Dt=0;Dt<X.locationSize;Dt++)g(X.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let Dt=0;Dt<X.locationSize;Dt++)y(X.location+Dt,ot/X.locationSize,Z,tt,kt*ht,(xt+ot/X.locationSize*Dt)*ht,Gt)}else{if(st.isInstancedBufferAttribute){for(let pt=0;pt<X.locationSize;pt++)d(X.location+pt,st.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let pt=0;pt<X.locationSize;pt++)g(X.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let pt=0;pt<X.locationSize;pt++)y(X.location+pt,ot/X.locationSize,Z,tt,ot*ht,ot/X.locationSize*pt*ht,Gt)}}else if(H!==void 0){const tt=H[Y];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(X.location,tt);break;case 3:i.vertexAttrib3fv(X.location,tt);break;case 4:i.vertexAttrib4fv(X.location,tt);break;default:i.vertexAttrib1fv(X.location,tt)}}}}M()}function T(){L();for(const b in n){const D=n[b];for(const U in D){const z=D[U];for(const k in z)h(z[k].object),delete z[k];delete D[U]}delete n[b]}}function v(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const U in D){const z=D[U];for(const k in z)h(z[k].object),delete z[k];delete D[U]}delete n[b.id]}function C(b){for(const D in n){const U=n[D];if(U[b.id]===void 0)continue;const z=U[b.id];for(const k in z)h(z[k].object),delete z[k];delete U[b.id]}}function L(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function Y_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}function c(l,h,f,p){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)o(l[m],h[m],p[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_]*p[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Z_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==pi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===Eo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Gi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ti&&!L)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:v}}function j_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new bs,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const u=f.length!==0||p||n!==0||s;return s=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){const m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,y=M*4;let x=d.clippingState||null;c.value=x,x=h(m,p,y,u);for(let T=0;T!==y;++T)x[T]=e[T];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,m){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const d=u+_*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,x=u;y!==_;++y,x+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function K_(i){let t=new WeakMap;function e(o,a){return a===Qc?o.mapping=Tr:a===tl&&(o.mapping=Ar),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Qc||a===tl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new dm(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const pr=4,Nf=[.125,.215,.35,.446,.526,.582],Ts=20,Pc=new rd,zf=new te;let Ic=null,Lc=0,Dc=0,Uc=!1;const ws=(1+Math.sqrt(5))/2,cr=1/ws,Ff=[new N(-ws,cr,0),new N(ws,cr,0),new N(-cr,0,ws),new N(cr,0,ws),new N(0,ws,-cr),new N(0,ws,cr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],J_=new N;class Of{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=J_}=r;Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ic,Lc,Dc),this._renderer.xr.enabled=Uc,t.scissorTest=!1,ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:Eo,format:pi,colorSpace:Pr,depthBuffer:!1},s=Bf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bf(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q_(r)),this._blurMaterial=tx(r,t,e)}return s}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Pc)}_sceneToCubeUV(t,e,n,s,r){const c=new ni(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(zf),f.toneMapping=os,f.autoClear=!1;const m=new tn({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),_=new oe(new At,m);let g=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,g=!0):(m.color.copy(zf),g=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const x=this._cubeSize;ua(s,y*x,M>2?x:0,x,x),f.setRenderTarget(s),g&&f.render(_,c),f.render(t,c)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=u,f.autoClear=p,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Tr||t.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ua(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Pc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ff[(s-r-1)%Ff.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new oe(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ts-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ts;g>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);const d=[];let M=0;for(let C=0;C<Ts;++C){const L=C/_,E=Math.exp(-L*L/2);d.push(E),C===0?M+=E:C<g&&(M+=2*E)}for(let C=0;C<d.length;C++)d[C]=d[C]/M;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:y}=this;p.dTheta.value=m,p.mipInt.value=y-n;const x=this._sizeLods[s],T=3*x*(s>y-pr?s-y+pr:0),v=4*(this._cubeSize-x);ua(e,T,v,3*x,2*x),c.setRenderTarget(e),c.render(f,Pc)}}function Q_(i){const t=[],e=[],n=[];let s=i;const r=i-pr+1+Nf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-pr?c=Nf[o-i+pr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,_=3,g=2,d=1,M=new Float32Array(_*m*u),y=new Float32Array(g*m*u),x=new Float32Array(d*m*u);for(let v=0;v<u;v++){const C=v%3*2/3-1,L=v>2?0:-1,E=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];M.set(E,_*m*v),y.set(p,g*m*v);const b=[v,v,v,v,v,v];x.set(b,d*m*v)}const T=new ln;T.setAttribute("position",new Kn(M,_)),T.setAttribute("uv",new Kn(y,g)),T.setAttribute("faceIndex",new Kn(x,d)),t.push(T),s>pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bf(i,t,e){const n=new Us(i,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ua(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tx(i,t,e){const n=new Float32Array(Ts),s=new N(0,1,0);return new ls({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function kf(){return new ls({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Hf(){return new ls({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function dh(){return`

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
	`}function ex(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Qc||c===tl,h=c===Tr||c===Ar;if(l||h){let f=t.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Of(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Of(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function nx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ix(i,t,e,n){const s={},r=new WeakMap;function o(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id];const u=r.get(p);u&&(t.remove(u),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){const p=f.attributes;for(const u in p)t.update(p[u],i.ARRAY_BUFFER)}function l(f){const p=[],u=f.index,m=f.attributes.position;let _=0;if(u!==null){const M=u.array;_=u.version;for(let y=0,x=M.length;y<x;y+=3){const T=M[y+0],v=M[y+1],C=M[y+2];p.push(T,v,v,C,C,T)}}else if(m!==void 0){const M=m.array;_=m.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const T=y+0,v=y+1,C=y+2;p.push(T,v,v,C,C,T)}}else return;const g=new(ku(p)?Wu:Gu)(p,1);g.version=_;const d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){const p=r.get(f);if(p){const u=f.index;u!==null&&p.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function sx(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*o),e.update(u,n,1)}function l(p,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,p*o,m),e.update(u,n,m))}function h(p,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,m);let g=0;for(let d=0;d<m;d++)g+=u[d];e.update(g,n,1)}function f(p,u,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)l(p[d]/o,u[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,p,0,_,0,m);let d=0;for(let M=0;M<m;M++)d+=u[M]*_[M];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function rx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ox(i,t,e){const n=new WeakMap,s=new sn;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==f){let b=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var u=b;p!==void 0&&p.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let T=a.attributes.position.count*x,v=1;T>t.maxTextureSize&&(v=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*v*4*f),L=new Hu(C,T,v,f);L.type=Ti,L.needsUpdate=!0;const E=x*4;for(let D=0;D<f;D++){const U=d[D],z=M[D],k=y[D],G=T*v*4*D;for(let H=0;H<U.count;H++){const Y=H*E;m===!0&&(s.fromBufferAttribute(U,H),C[G+Y+0]=s.x,C[G+Y+1]=s.y,C[G+Y+2]=s.z,C[G+Y+3]=0),_===!0&&(s.fromBufferAttribute(z,H),C[G+Y+4]=s.x,C[G+Y+5]=s.y,C[G+Y+6]=s.z,C[G+Y+7]=0),g===!0&&(s.fromBufferAttribute(k,H),C[G+Y+8]=s.x,C[G+Y+9]=s.y,C[G+Y+10]=s.z,C[G+Y+11]=k.itemSize===4?s.w:1)}}p={count:f,texture:L,size:new dt(T,v)},n.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function ax(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const ad=new Cn,Vf=new ju(1,1),cd=new Hu,ld=new jp,hd=new $u,Gf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),$f=new Float32Array(4);function Fr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ga(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function hx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function fx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function ux(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;$f.set(n),i.uniformMatrix2fv(this.addr,!1,$f),vn(e,n)}}function dx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),vn(e,n)}}function px(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),vn(e,n)}}function mx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function _x(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function xx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function vx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function Sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function bx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vf.compareFunction=Bu,r=Vf):r=ad,e.setTexture2D(t||r,s)}function wx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ld,s)}function Ex(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hd,s)}function Tx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cd,s)}function Ax(i){switch(i){case 5126:return cx;case 35664:return lx;case 35665:return hx;case 35666:return fx;case 35674:return ux;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return _x;case 35669:case 35673:return xx;case 5125:return vx;case 36294:return Mx;case 36295:return yx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Tx}}function Rx(i,t){i.uniform1fv(this.addr,t)}function Cx(i,t){const e=Fr(t,this.size,2);i.uniform2fv(this.addr,e)}function Px(i,t){const e=Fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ix(i,t){const e=Fr(t,this.size,4);i.uniform4fv(this.addr,e)}function Lx(i,t){const e=Fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dx(i,t){const e=Fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ux(i,t){const e=Fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nx(i,t){i.uniform1iv(this.addr,t)}function zx(i,t){i.uniform2iv(this.addr,t)}function Fx(i,t){i.uniform3iv(this.addr,t)}function Ox(i,t){i.uniform4iv(this.addr,t)}function Bx(i,t){i.uniform1uiv(this.addr,t)}function kx(i,t){i.uniform2uiv(this.addr,t)}function Hx(i,t){i.uniform3uiv(this.addr,t)}function Vx(i,t){i.uniform4uiv(this.addr,t)}function Gx(i,t,e){const n=this.cache,s=t.length,r=Ga(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ad,r[o])}function Wx(i,t,e){const n=this.cache,s=t.length,r=Ga(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ld,r[o])}function Xx(i,t,e){const n=this.cache,s=t.length,r=Ga(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hd,r[o])}function qx(i,t,e){const n=this.cache,s=t.length,r=Ga(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cd,r[o])}function $x(i){switch(i){case 5126:return Rx;case 35664:return Cx;case 35665:return Px;case 35666:return Ix;case 35674:return Lx;case 35675:return Dx;case 35676:return Ux;case 5124:case 35670:return Nx;case 35667:case 35671:return zx;case 35668:case 35672:return Fx;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return kx;case 36295:return Hx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}class Yx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ax(e.type)}}class Zx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}}class jx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Nc=/(\w+)(\])?(\[|\.)?/g;function Yf(i,t){i.seq.push(t),i.map[t.id]=t}function Kx(i,t,e){const n=i.name,s=n.length;for(Nc.lastIndex=0;;){const r=Nc.exec(n),o=Nc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yf(e,l===void 0?new Yx(a,i,t):new Zx(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new jx(a),Yf(e,f)),e=f}}}class ba{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Kx(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Zf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Jx=37297;let Qx=0;function tv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const jf=new pe;function ev(i){Ie._getMatrix(jf,Ie.workingColorSpace,i);const t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Ca:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tv(i.getShaderSource(t),o)}else return s}function nv(i,t){const e=ev(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function iv(i,t){let e;switch(t){case Sp:e="Linear";break;case bp:e="Reinhard";break;case wp:e="Cineon";break;case Ep:e="ACESFilmic";break;case Ap:e="AgX";break;case Rp:e="Neutral";break;case Tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const da=new N;function sv(){Ie.getLuminanceCoefficients(da);const i=da.x.toFixed(4),t=da.y.toFixed(4),e=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function ov(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function av(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function no(i){return i!==""}function Jf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(cv,hv)}const lv=new Map;function hv(i,t){let e=me[t];if(e===void 0){const n=lv.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Nl(e)}const fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(fv,uv)}function uv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function dv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function pv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Tr:case Ar:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ar:t="ENVMAP_MODE_REFRACTION";break}return t}function gv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oa:t="ENVMAP_BLENDING_MULTIPLY";break;case Mp:t="ENVMAP_BLENDING_MIX";break;case yp:t="ENVMAP_BLENDING_ADD";break}return t}function _v(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=dv(e),l=pv(e),h=mv(e),f=gv(e),p=_v(e),u=rv(e),m=ov(r),_=s.createProgram();let g,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(no).join(`
`),d.length>0&&(d+=`
`)):(g=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),d=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?me.tonemapping_pars_fragment:"",e.toneMapping!==os?iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,nv("linearToOutputTexel",e.outputColorSpace),sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),o=Nl(o),o=Jf(o,e),o=Qf(o,e),a=Nl(a),a=Jf(a,e),a=Qf(a,e),o=tu(o),a=tu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=M+g+o,x=M+d+a,T=Zf(s,s.VERTEX_SHADER,y),v=Zf(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,v),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(D){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(T).trim(),k=s.getShaderInfoLog(v).trim();let G=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,v);else{const Y=Kf(s,T,"vertex"),X=Kf(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+Y+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(z===""||k==="")&&(H=!1);H&&(D.diagnostics={runnable:G,programLog:U,vertexShader:{log:z,prefix:g},fragmentShader:{log:k,prefix:d}})}s.deleteShader(T),s.deleteShader(v),L=new ba(s,_),E=av(s,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Jx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=v,this}let vv=0;class Mv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yv(t),e.set(t,n)),n}}class yv{constructor(t){this.id=vv++,this.code=t,this.usedTimes=0}}function Sv(i,t,e,n,s,r,o){const a=new rh,c=new Mv,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,b,D,U,z){const k=U.fog,G=z.geometry,H=E.isMeshStandardMaterial?U.environment:null,Y=(E.isMeshStandardMaterial?e:t).get(E.envMap||H),X=Y&&Y.mapping===Ba?Y.image.height:null,st=m[E.type];E.precision!==null&&(u=s.getMaxPrecision(E.precision),u!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));const tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ot=tt!==void 0?tt.length:0;let St=0;G.morphAttributes.position!==void 0&&(St=1),G.morphAttributes.normal!==void 0&&(St=2),G.morphAttributes.color!==void 0&&(St=3);let Ot,Z,ht,Gt;if(st){const Se=yi[st];Ot=Se.vertexShader,Z=Se.fragmentShader}else Ot=E.vertexShader,Z=E.fragmentShader,c.update(E),ht=c.getVertexShaderID(E),Gt=c.getFragmentShaderID(E);const pt=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),xt=z.isInstancedMesh===!0,Dt=z.isBatchedMesh===!0,fe=!!E.map,lt=!!E.matcap,ut=!!Y,I=!!E.aoMap,qt=!!E.lightMap,gt=!!E.bumpMap,Tt=!!E.normalMap,nt=!!E.displacementMap,K=!!E.emissiveMap,mt=!!E.metalnessMap,P=!!E.roughnessMap,w=E.anisotropy>0,W=E.clearcoat>0,J=E.dispersion>0,ct=E.iridescence>0,et=E.sheen>0,Wt=E.transmission>0,Rt=w&&!!E.anisotropyMap,Ct=W&&!!E.clearcoatMap,ue=W&&!!E.clearcoatNormalMap,Mt=W&&!!E.clearcoatRoughnessMap,Lt=ct&&!!E.iridescenceMap,ee=ct&&!!E.iridescenceThicknessMap,se=et&&!!E.sheenColorMap,Vt=et&&!!E.sheenRoughnessMap,ge=!!E.specularMap,ae=!!E.specularColorMap,ve=!!E.specularIntensityMap,F=Wt&&!!E.transmissionMap,Pt=Wt&&!!E.thicknessMap,j=!!E.gradientMap,it=!!E.alphaMap,Nt=E.alphaTest>0,wt=!!E.alphaHash,ie=!!E.extensions;let Re=os;E.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Re=i.toneMapping);const Oe={shaderID:st,shaderType:E.type,shaderName:E.name,vertexShader:Ot,fragmentShader:Z,defines:E.defines,customVertexShaderID:ht,customFragmentShaderID:Gt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:Dt,batchingColor:Dt&&z._colorsTexture!==null,instancing:xt,instancingColor:xt&&z.instanceColor!==null,instancingMorph:xt&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Pr,alphaToCoverage:!!E.alphaToCoverage,map:fe,matcap:lt,envMap:ut,envMapMode:ut&&Y.mapping,envMapCubeUVHeight:X,aoMap:I,lightMap:qt,bumpMap:gt,normalMap:Tt,displacementMap:p&&nt,emissiveMap:K,normalMapObjectSpace:Tt&&E.normalMapType===Lp,normalMapTangentSpace:Tt&&E.normalMapType===nh,metalnessMap:mt,roughnessMap:P,anisotropy:w,anisotropyMap:Rt,clearcoat:W,clearcoatMap:Ct,clearcoatNormalMap:ue,clearcoatRoughnessMap:Mt,dispersion:J,iridescence:ct,iridescenceMap:Lt,iridescenceThicknessMap:ee,sheen:et,sheenColorMap:se,sheenRoughnessMap:Vt,specularMap:ge,specularColorMap:ae,specularIntensityMap:ve,transmission:Wt,transmissionMap:F,thicknessMap:Pt,gradientMap:j,opaque:E.transparent===!1&&E.blending===Mr&&E.alphaToCoverage===!1,alphaMap:it,alphaTest:Nt,alphaHash:wt,combine:E.combine,mapUv:fe&&_(E.map.channel),aoMapUv:I&&_(E.aoMap.channel),lightMapUv:qt&&_(E.lightMap.channel),bumpMapUv:gt&&_(E.bumpMap.channel),normalMapUv:Tt&&_(E.normalMap.channel),displacementMapUv:nt&&_(E.displacementMap.channel),emissiveMapUv:K&&_(E.emissiveMap.channel),metalnessMapUv:mt&&_(E.metalnessMap.channel),roughnessMapUv:P&&_(E.roughnessMap.channel),anisotropyMapUv:Rt&&_(E.anisotropyMap.channel),clearcoatMapUv:Ct&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:se&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(E.sheenRoughnessMap.channel),specularMapUv:ge&&_(E.specularMap.channel),specularColorMapUv:ae&&_(E.specularColorMap.channel),specularIntensityMapUv:ve&&_(E.specularIntensityMap.channel),transmissionMapUv:F&&_(E.transmissionMap.channel),thicknessMapUv:Pt&&_(E.thicknessMap.channel),alphaMapUv:it&&_(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Tt||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(fe||it),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:kt,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:St,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:fe&&E.map.isVideoTexture===!0&&Ie.getTransfer(E.map.colorSpace)===Be,decodeVideoTextureEmissive:K&&E.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(E.emissiveMap.colorSpace)===Be,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ge,flipSided:E.side===Dn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ie&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&E.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function d(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const D in E.defines)b.push(D),b.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(M(b,E),y(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function M(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function y(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const b=m[E.type];let D;if(b){const U=yi[b];D=lm.clone(U.uniforms)}else D=E.uniforms;return D}function T(E,b){let D;for(let U=0,z=h.length;U<z;U++){const k=h[U];if(k.cacheKey===b){D=k,++D.usedTimes;break}}return D===void 0&&(D=new xv(i,b,E,r),h.push(D)),D}function v(E){if(--E.usedTimes===0){const b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function C(E){c.remove(E)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:T,releaseProgram:v,releaseShaderCache:C,programs:h,dispose:L}}function bv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function iu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,u,m,_,g){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},i[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=_,d.group=g),t++,d}function a(f,p,u,m,_,g){const d=o(f,p,u,m,_,g);u.transmission>0?n.push(d):u.transparent===!0?s.push(d):e.push(d)}function c(f,p,u,m,_,g){const d=o(f,p,u,m,_,g);u.transmission>0?n.unshift(d):u.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,p){e.length>1&&e.sort(f||wv),n.length>1&&n.sort(p||nu),s.length>1&&s.sort(p||nu)}function h(){for(let f=t,p=i.length;f<p;f++){const u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ev(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new iu,i.set(n,[o])):s>=r.length?(o=new iu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new te};break;case"SpotLight":e={position:new N,direction:new N,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Av(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Rv=0;function Cv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pv(i){const t=new Tv,e=Av(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,r=new we,o=new we;function a(l){let h=0,f=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let u=0,m=0,_=0,g=0,d=0,M=0,y=0,x=0,T=0,v=0,C=0;l.sort(Cv);for(let E=0,b=l.length;E<b;E++){const D=l[E],U=D.color,z=D.intensity,k=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=U.r*z,f+=U.g*z,p+=U.b*z;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],z);C++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,X=e.get(D);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.directionalShadow[u]=X,n.directionalShadowMap[u]=G,n.directionalShadowMatrix[u]=D.shadow.matrix,M++}n.directional[u]=H,u++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(U).multiplyScalar(z),H.distance=k,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[_]=H;const Y=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,Y.updateMatrices(D),D.castShadow&&v++),n.spotLightMatrix[_]=Y.matrix,D.castShadow){const X=e.get(D);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=G,x++}_++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(U).multiplyScalar(z),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=H,g++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const Y=D.shadow,X=e.get(D);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=D.shadow.matrix,y++}n.point[m]=H,m++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(z),H.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[d]=H,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;const L=n.hash;(L.directionalLength!==u||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==d||L.numDirectionalShadows!==M||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-v,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=C,L.directionalLength=u,L.pointLength=m,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=d,L.numDirectionalShadows=M,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=C,n.version=Rv++)}function c(l,h){let f=0,p=0,u=0,m=0,_=0;const g=h.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const y=l[d];if(y.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(y.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(y.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const x=n.point[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function su(i){const t=new Pv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Iv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new su(i),t.set(s,[a])):r>=o.length?(a=new su(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`;function Uv(i,t,e){let n=new ah;const s=new dt,r=new dt,o=new sn,a=new n0({depthPacking:Ip}),c=new i0,l={},h=e.maxTextureSize,f={[cs]:Dn,[Dn]:cs,[Ge]:Ge},p=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const m=new ln;m.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new oe(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let d=this.type;this.render=function(v,C,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;const E=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(rs),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=d!==Oi&&this.type===Oi,k=d===Oi&&this.type!==Oi;for(let G=0,H=v.length;G<H;G++){const Y=v[G],X=Y.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const st=X.getFrameExtents();if(s.multiply(st),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,X.mapSize.y=r.y)),X.map===null||z===!0||k===!0){const ot=this.type!==Oi?{minFilter:jn,magFilter:jn}:{};X.map!==null&&X.map.dispose(),X.map=new Us(s.x,s.y,ot),X.map.texture.name=Y.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const tt=X.getViewportCount();for(let ot=0;ot<tt;ot++){const St=X.getViewport(ot);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),U.viewport(o),X.updateMatrices(Y,ot),n=X.getFrustum(),x(C,L,X.camera,Y,this.type)}X.isPointLightShadow!==!0&&this.type===Oi&&M(X,L),X.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(E,b,D)};function M(v,C){const L=t.update(_);p.defines.VSM_SAMPLES!==v.blurSamples&&(p.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Us(s.x,s.y)),p.uniforms.shadow_pass.value=v.map.texture,p.uniforms.resolution.value=v.mapSize,p.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(C,null,L,p,_,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(C,null,L,u,_,null)}function y(v,C,L,E){let b=null;const D=L.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)b=D;else if(b=L.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const U=b.uuid,z=C.uuid;let k=l[U];k===void 0&&(k={},l[U]=k);let G=k[z];G===void 0&&(G=b.clone(),k[z]=G,C.addEventListener("dispose",T)),b=G}if(b.visible=C.visible,b.wireframe=C.wireframe,E===Oi?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:f[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=i.properties.get(b);U.light=L}return b}function x(v,C,L,E,b){if(v.visible===!1)return;if(v.layers.test(C.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===Oi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,v.matrixWorld);const z=t.update(v),k=v.material;if(Array.isArray(k)){const G=z.groups;for(let H=0,Y=G.length;H<Y;H++){const X=G[H],st=k[X.materialIndex];if(st&&st.visible){const tt=y(v,st,E,b);v.onBeforeShadow(i,v,C,L,z,tt,X),i.renderBufferDirect(L,null,z,tt,v,X),v.onAfterShadow(i,v,C,L,z,tt,X)}}}else if(k.visible){const G=y(v,k,E,b);v.onBeforeShadow(i,v,C,L,z,G,null),i.renderBufferDirect(L,null,z,G,v,null),v.onAfterShadow(i,v,C,L,z,G,null)}}const U=v.children;for(let z=0,k=U.length;z<k;z++)x(U[z],C,L,E,b)}function T(v){v.target.removeEventListener("dispose",T);for(const L in l){const E=l[L],b=v.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const Nv={[qc]:$c,[Yc]:Kc,[Zc]:Jc,[Er]:jc,[$c]:qc,[Kc]:Yc,[Jc]:Zc,[jc]:Er};function zv(i,t){function e(){let F=!1;const Pt=new sn;let j=null;const it=new sn(0,0,0,0);return{setMask:function(Nt){j!==Nt&&!F&&(i.colorMask(Nt,Nt,Nt,Nt),j=Nt)},setLocked:function(Nt){F=Nt},setClear:function(Nt,wt,ie,Re,Oe){Oe===!0&&(Nt*=Re,wt*=Re,ie*=Re),Pt.set(Nt,wt,ie,Re),it.equals(Pt)===!1&&(i.clearColor(Nt,wt,ie,Re),it.copy(Pt))},reset:function(){F=!1,j=null,it.set(-1,0,0,0)}}}function n(){let F=!1,Pt=!1,j=null,it=null,Nt=null;return{setReversed:function(wt){if(Pt!==wt){const ie=t.get("EXT_clip_control");Pt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);const Re=Nt;Nt=null,this.setClear(Re)}Pt=wt},getReversed:function(){return Pt},setTest:function(wt){wt?pt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(wt){j!==wt&&!F&&(i.depthMask(wt),j=wt)},setFunc:function(wt){if(Pt&&(wt=Nv[wt]),it!==wt){switch(wt){case qc:i.depthFunc(i.NEVER);break;case $c:i.depthFunc(i.ALWAYS);break;case Yc:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case Zc:i.depthFunc(i.EQUAL);break;case jc:i.depthFunc(i.GEQUAL);break;case Kc:i.depthFunc(i.GREATER);break;case Jc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=wt}},setLocked:function(wt){F=wt},setClear:function(wt){Nt!==wt&&(Pt&&(wt=1-wt),i.clearDepth(wt),Nt=wt)},reset:function(){F=!1,j=null,it=null,Nt=null,Pt=!1}}}function s(){let F=!1,Pt=null,j=null,it=null,Nt=null,wt=null,ie=null,Re=null,Oe=null;return{setTest:function(Se){F||(Se?pt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Se){Pt!==Se&&!F&&(i.stencilMask(Se),Pt=Se)},setFunc:function(Se,Ze,Vn){(j!==Se||it!==Ze||Nt!==Vn)&&(i.stencilFunc(Se,Ze,Vn),j=Se,it=Ze,Nt=Vn)},setOp:function(Se,Ze,Vn){(wt!==Se||ie!==Ze||Re!==Vn)&&(i.stencilOp(Se,Ze,Vn),wt=Se,ie=Ze,Re=Vn)},setLocked:function(Se){F=Se},setClear:function(Se){Oe!==Se&&(i.clearStencil(Se),Oe=Se)},reset:function(){F=!1,Pt=null,j=null,it=null,Nt=null,wt=null,ie=null,Re=null,Oe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},p=new WeakMap,u=[],m=null,_=!1,g=null,d=null,M=null,y=null,x=null,T=null,v=null,C=new te(0,0,0),L=0,E=!1,b=null,D=null,U=null,z=null,k=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Y=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=Y>=2);let st=null,tt={};const ot=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),Ot=new sn().fromArray(ot),Z=new sn().fromArray(St);function ht(F,Pt,j,it){const Nt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(F,wt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<j;ie++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Pt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(Pt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return wt}const Gt={};Gt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Er),gt(!1),Tt(Xh),pt(i.CULL_FACE),I(rs);function pt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function kt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function xt(F,Pt){return f[F]!==Pt?(i.bindFramebuffer(F,Pt),f[F]=Pt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Pt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Dt(F,Pt){let j=u,it=!1;if(F){j=p.get(Pt),j===void 0&&(j=[],p.set(Pt,j));const Nt=F.textures;if(j.length!==Nt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,ie=Nt.length;wt<ie;wt++)j[wt]=i.COLOR_ATTACHMENT0+wt;j.length=Nt.length,it=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,it=!0);it&&i.drawBuffers(j)}function fe(F){return m!==F?(i.useProgram(F),m=F,!0):!1}const lt={[Es]:i.FUNC_ADD,[ip]:i.FUNC_SUBTRACT,[sp]:i.FUNC_REVERSE_SUBTRACT};lt[rp]=i.MIN,lt[op]=i.MAX;const ut={[ap]:i.ZERO,[cp]:i.ONE,[lp]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[mp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[fp]:i.DST_ALPHA,[hp]:i.ONE_MINUS_SRC_COLOR,[Xc]:i.ONE_MINUS_SRC_ALPHA,[pp]:i.ONE_MINUS_DST_COLOR,[up]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[_p]:i.ONE_MINUS_CONSTANT_COLOR,[xp]:i.CONSTANT_ALPHA,[vp]:i.ONE_MINUS_CONSTANT_ALPHA};function I(F,Pt,j,it,Nt,wt,ie,Re,Oe,Se){if(F===rs){_===!0&&(kt(i.BLEND),_=!1);return}if(_===!1&&(pt(i.BLEND),_=!0),F!==np){if(F!==g||Se!==E){if((d!==Es||x!==Es)&&(i.blendEquation(i.FUNC_ADD),d=Es,x=Es),Se)switch(F){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFunc(i.ONE,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,y=null,T=null,v=null,C.set(0,0,0),L=0,g=F,E=Se}return}Nt=Nt||Pt,wt=wt||j,ie=ie||it,(Pt!==d||Nt!==x)&&(i.blendEquationSeparate(lt[Pt],lt[Nt]),d=Pt,x=Nt),(j!==M||it!==y||wt!==T||ie!==v)&&(i.blendFuncSeparate(ut[j],ut[it],ut[wt],ut[ie]),M=j,y=it,T=wt,v=ie),(Re.equals(C)===!1||Oe!==L)&&(i.blendColor(Re.r,Re.g,Re.b,Oe),C.copy(Re),L=Oe),g=F,E=!1}function qt(F,Pt){F.side===Ge?kt(i.CULL_FACE):pt(i.CULL_FACE);let j=F.side===Dn;Pt&&(j=!j),gt(j),F.blending===Mr&&F.transparent===!1?I(rs):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const it=F.stencilWrite;a.setTest(it),it&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),K(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function Tt(F){F!==tp?(pt(i.CULL_FACE),F!==D&&(F===Xh?i.cullFace(i.BACK):F===ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),D=F}function nt(F){F!==U&&(H&&i.lineWidth(F),U=F)}function K(F,Pt,j){F?(pt(i.POLYGON_OFFSET_FILL),(z!==Pt||k!==j)&&(i.polygonOffset(Pt,j),z=Pt,k=j)):kt(i.POLYGON_OFFSET_FILL)}function mt(F){F?pt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function P(F){F===void 0&&(F=i.TEXTURE0+G-1),st!==F&&(i.activeTexture(F),st=F)}function w(F,Pt,j){j===void 0&&(st===null?j=i.TEXTURE0+G-1:j=st);let it=tt[j];it===void 0&&(it={type:void 0,texture:void 0},tt[j]=it),(it.type!==F||it.texture!==Pt)&&(st!==j&&(i.activeTexture(j),st=j),i.bindTexture(F,Pt||Gt[F]),it.type=F,it.texture=Pt)}function W(){const F=tt[st];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(F){Ot.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ot.copy(F))}function Vt(F){Z.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function ge(F,Pt){let j=l.get(Pt);j===void 0&&(j=new WeakMap,l.set(Pt,j));let it=j.get(F);it===void 0&&(it=i.getUniformBlockIndex(Pt,F.name),j.set(F,it))}function ae(F,Pt){const it=l.get(Pt).get(F);c.get(Pt)!==it&&(i.uniformBlockBinding(Pt,it,F.__bindingPointIndex),c.set(Pt,it))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,tt={},f={},p=new WeakMap,u=[],m=null,_=!1,g=null,d=null,M=null,y=null,x=null,T=null,v=null,C=new te(0,0,0),L=0,E=!1,b=null,D=null,U=null,z=null,k=null,Ot.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:kt,bindFramebuffer:xt,drawBuffers:Dt,useProgram:fe,setBlending:I,setMaterial:qt,setFlipSided:gt,setCullFace:Tt,setLineWidth:nt,setPolygonOffset:K,setScissorTest:mt,activeTexture:P,bindTexture:w,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:ct,texImage2D:Lt,texImage3D:ee,updateUBOMapping:ge,uniformBlockBinding:ae,texStorage2D:ue,texStorage3D:Mt,texSubImage2D:et,texSubImage3D:Wt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ct,scissor:se,viewport:Vt,reset:ve}}function Fv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap;let f;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return u?new OffscreenCanvas(P,w):Ia("canvas")}function _(P,w,W){let J=1;const ct=mt(P);if((ct.width>W||ct.height>W)&&(J=W/Math.max(ct.width,ct.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const et=Math.floor(J*ct.width),Wt=Math.floor(J*ct.height);f===void 0&&(f=m(et,Wt));const Rt=w?m(et,Wt):f;return Rt.width=et,Rt.height=Wt,Rt.getContext("2d").drawImage(P,0,0,et,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+et+"x"+Wt+")."),Rt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function g(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,w,W,J,ct=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let et=w;if(w===i.RED&&(W===i.FLOAT&&(et=i.R32F),W===i.HALF_FLOAT&&(et=i.R16F),W===i.UNSIGNED_BYTE&&(et=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.R8UI),W===i.UNSIGNED_SHORT&&(et=i.R16UI),W===i.UNSIGNED_INT&&(et=i.R32UI),W===i.BYTE&&(et=i.R8I),W===i.SHORT&&(et=i.R16I),W===i.INT&&(et=i.R32I)),w===i.RG&&(W===i.FLOAT&&(et=i.RG32F),W===i.HALF_FLOAT&&(et=i.RG16F),W===i.UNSIGNED_BYTE&&(et=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RG8UI),W===i.UNSIGNED_SHORT&&(et=i.RG16UI),W===i.UNSIGNED_INT&&(et=i.RG32UI),W===i.BYTE&&(et=i.RG8I),W===i.SHORT&&(et=i.RG16I),W===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGB8UI),W===i.UNSIGNED_SHORT&&(et=i.RGB16UI),W===i.UNSIGNED_INT&&(et=i.RGB32UI),W===i.BYTE&&(et=i.RGB8I),W===i.SHORT&&(et=i.RGB16I),W===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),W===i.UNSIGNED_INT&&(et=i.RGBA32UI),W===i.BYTE&&(et=i.RGBA8I),W===i.SHORT&&(et=i.RGBA16I),W===i.INT&&(et=i.RGBA32I)),w===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),w===i.RGBA){const Wt=ct?Ca:Ie.getTransfer(J);W===i.FLOAT&&(et=i.RGBA32F),W===i.HALF_FLOAT&&(et=i.RGBA16F),W===i.UNSIGNED_BYTE&&(et=Wt===Be?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(P,w){let W;return P?w===null||w===Ds||w===Rr?W=i.DEPTH24_STENCIL8:w===Ti?W=i.DEPTH32F_STENCIL8:w===po&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ds||w===Rr?W=i.DEPTH_COMPONENT24:w===Ti?W=i.DEPTH_COMPONENT32F:w===po&&(W=i.DEPTH_COMPONENT16),W}function T(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==jn&&P.minFilter!==Ei?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function v(P){const w=P.target;w.removeEventListener("dispose",v),L(w),w.isVideoTexture&&h.delete(w)}function C(P){const w=P.target;w.removeEventListener("dispose",C),b(w)}function L(P){const w=n.get(P);if(w.__webglInit===void 0)return;const W=P.source,J=p.get(W);if(J){const ct=J[w.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&E(P),Object.keys(J).length===0&&p.delete(W)}n.remove(P)}function E(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const W=P.source,J=p.get(W);delete J[w.__cacheKey],o.memory.textures--}function b(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let ct=0;ct<w.__webglFramebuffer[J].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[J][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const W=P.textures;for(let J=0,ct=W.length;J<ct;J++){const et=n.get(W[J]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(W[J])}n.remove(P)}let D=0;function U(){D=0}function z(){const P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function k(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function G(P,w){const W=n.get(P);if(P.isVideoTexture&&nt(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,P,w);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function H(P,w){const W=n.get(P);if(P.version>0&&W.__version!==P.version){Z(W,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function Y(P,w){const W=n.get(P);if(P.version>0&&W.__version!==P.version){Z(W,P,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function X(P,w){const W=n.get(P);if(P.version>0&&W.__version!==P.version){ht(W,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}const st={[uo]:i.REPEAT,[Rs]:i.CLAMP_TO_EDGE,[el]:i.MIRRORED_REPEAT},tt={[jn]:i.NEAREST,[Cp]:i.NEAREST_MIPMAP_NEAREST,[Oo]:i.NEAREST_MIPMAP_LINEAR,[Ei]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},ot={[Dp]:i.NEVER,[Bp]:i.ALWAYS,[Up]:i.LESS,[Bu]:i.LEQUAL,[Np]:i.EQUAL,[Op]:i.GEQUAL,[zp]:i.GREATER,[Fp]:i.NOTEQUAL};function St(P,w){if(w.type===Ti&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ei||w.magFilter===tc||w.magFilter===Oo||w.magFilter===Cs||w.minFilter===Ei||w.minFilter===tc||w.minFilter===Oo||w.minFilter===Cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,st[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,st[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,st[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,tt[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,tt[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===jn||w.minFilter!==Oo&&w.minFilter!==Cs||w.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ot(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",v));const J=w.source;let ct=p.get(J);ct===void 0&&(ct={},p.set(J,ct));const et=k(w);if(et!==P.__cacheKey){ct[et]===void 0&&(ct[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ct[et].usedTimes++;const Wt=ct[P.__cacheKey];Wt!==void 0&&(ct[P.__cacheKey].usedTimes--,Wt.usedTimes===0&&E(w)),P.__cacheKey=et,P.__webglTexture=ct[et].texture}return W}function Z(P,w,W){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);const ct=Ot(P,w),et=w.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+W);const Wt=n.get(et);if(et.version!==Wt.__version||ct===!0){e.activeTexture(i.TEXTURE0+W);const Rt=Ie.getPrimaries(Ie.workingColorSpace),Ct=w.colorSpace===ns?null:Ie.getPrimaries(w.colorSpace),ue=w.colorSpace===ns||Rt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Mt=_(w.image,!1,s.maxTextureSize);Mt=K(w,Mt);const Lt=r.convert(w.format,w.colorSpace),ee=r.convert(w.type);let se=y(w.internalFormat,Lt,ee,w.colorSpace,w.isVideoTexture);St(J,w);let Vt;const ge=w.mipmaps,ae=w.isVideoTexture!==!0,ve=Wt.__version===void 0||ct===!0,F=et.dataReady,Pt=T(w,Mt);if(w.isDepthTexture)se=x(w.format===Cr,w.type),ve&&(ae?e.texStorage2D(i.TEXTURE_2D,1,se,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,se,Mt.width,Mt.height,0,Lt,ee,null));else if(w.isDataTexture)if(ge.length>0){ae&&ve&&e.texStorage2D(i.TEXTURE_2D,Pt,se,ge[0].width,ge[0].height);for(let j=0,it=ge.length;j<it;j++)Vt=ge[j],ae?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Vt.width,Vt.height,Lt,ee,Vt.data):e.texImage2D(i.TEXTURE_2D,j,se,Vt.width,Vt.height,0,Lt,ee,Vt.data);w.generateMipmaps=!1}else ae?(ve&&e.texStorage2D(i.TEXTURE_2D,Pt,se,Mt.width,Mt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Lt,ee,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,se,Mt.width,Mt.height,0,Lt,ee,Mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ae&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,se,ge[0].width,ge[0].height,Mt.depth);for(let j=0,it=ge.length;j<it;j++)if(Vt=ge[j],w.format!==pi)if(Lt!==null)if(ae){if(F)if(w.layerUpdates.size>0){const Nt=Uf(Vt.width,Vt.height,w.format,w.type);for(const wt of w.layerUpdates){const ie=Vt.data.subarray(wt*Nt/Vt.data.BYTES_PER_ELEMENT,(wt+1)*Nt/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,wt,Vt.width,Vt.height,1,Lt,ie)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Vt.width,Vt.height,Mt.depth,Lt,Vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,se,Vt.width,Vt.height,Mt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Vt.width,Vt.height,Mt.depth,Lt,ee,Vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,se,Vt.width,Vt.height,Mt.depth,0,Lt,ee,Vt.data)}else{ae&&ve&&e.texStorage2D(i.TEXTURE_2D,Pt,se,ge[0].width,ge[0].height);for(let j=0,it=ge.length;j<it;j++)Vt=ge[j],w.format!==pi?Lt!==null?ae?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Vt.width,Vt.height,Lt,Vt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,se,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Vt.width,Vt.height,Lt,ee,Vt.data):e.texImage2D(i.TEXTURE_2D,j,se,Vt.width,Vt.height,0,Lt,ee,Vt.data)}else if(w.isDataArrayTexture)if(ae){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,se,Mt.width,Mt.height,Mt.depth),F)if(w.layerUpdates.size>0){const j=Uf(Mt.width,Mt.height,w.format,w.type);for(const it of w.layerUpdates){const Nt=Mt.data.subarray(it*j/Mt.data.BYTES_PER_ELEMENT,(it+1)*j/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,Mt.width,Mt.height,1,Lt,ee,Nt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Lt,ee,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,se,Mt.width,Mt.height,Mt.depth,0,Lt,ee,Mt.data);else if(w.isData3DTexture)ae?(ve&&e.texStorage3D(i.TEXTURE_3D,Pt,se,Mt.width,Mt.height,Mt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Lt,ee,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,se,Mt.width,Mt.height,Mt.depth,0,Lt,ee,Mt.data);else if(w.isFramebufferTexture){if(ve)if(ae)e.texStorage2D(i.TEXTURE_2D,Pt,se,Mt.width,Mt.height);else{let j=Mt.width,it=Mt.height;for(let Nt=0;Nt<Pt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,se,j,it,0,Lt,ee,null),j>>=1,it>>=1}}else if(ge.length>0){if(ae&&ve){const j=mt(ge[0]);e.texStorage2D(i.TEXTURE_2D,Pt,se,j.width,j.height)}for(let j=0,it=ge.length;j<it;j++)Vt=ge[j],ae?F&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Lt,ee,Vt):e.texImage2D(i.TEXTURE_2D,j,se,Lt,ee,Vt);w.generateMipmaps=!1}else if(ae){if(ve){const j=mt(Mt);e.texStorage2D(i.TEXTURE_2D,Pt,se,j.width,j.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,ee,Mt)}else e.texImage2D(i.TEXTURE_2D,0,se,Lt,ee,Mt);g(w)&&d(J),Wt.__version=et.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ht(P,w,W){if(w.image.length!==6)return;const J=Ot(P,w),ct=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);const et=n.get(ct);if(ct.version!==et.__version||J===!0){e.activeTexture(i.TEXTURE0+W);const Wt=Ie.getPrimaries(Ie.workingColorSpace),Rt=w.colorSpace===ns?null:Ie.getPrimaries(w.colorSpace),Ct=w.colorSpace===ns||Wt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const ue=w.isCompressedTexture||w.image[0].isCompressedTexture,Mt=w.image[0]&&w.image[0].isDataTexture,Lt=[];for(let it=0;it<6;it++)!ue&&!Mt?Lt[it]=_(w.image[it],!0,s.maxCubemapSize):Lt[it]=Mt?w.image[it].image:w.image[it],Lt[it]=K(w,Lt[it]);const ee=Lt[0],se=r.convert(w.format,w.colorSpace),Vt=r.convert(w.type),ge=y(w.internalFormat,se,Vt,w.colorSpace),ae=w.isVideoTexture!==!0,ve=et.__version===void 0||J===!0,F=ct.dataReady;let Pt=T(w,ee);St(i.TEXTURE_CUBE_MAP,w);let j;if(ue){ae&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,ge,ee.width,ee.height);for(let it=0;it<6;it++){j=Lt[it].mipmaps;for(let Nt=0;Nt<j.length;Nt++){const wt=j[Nt];w.format!==pi?se!==null?ae?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,0,0,wt.width,wt.height,se,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,ge,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,0,0,wt.width,wt.height,se,Vt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,ge,wt.width,wt.height,0,se,Vt,wt.data)}}}else{if(j=w.mipmaps,ae&&ve){j.length>0&&Pt++;const it=mt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,ge,it.width,it.height)}for(let it=0;it<6;it++)if(Mt){ae?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Lt[it].width,Lt[it].height,se,Vt,Lt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ge,Lt[it].width,Lt[it].height,0,se,Vt,Lt[it].data);for(let Nt=0;Nt<j.length;Nt++){const ie=j[Nt].image[it].image;ae?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,0,0,ie.width,ie.height,se,Vt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,ge,ie.width,ie.height,0,se,Vt,ie.data)}}else{ae?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,se,Vt,Lt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ge,se,Vt,Lt[it]);for(let Nt=0;Nt<j.length;Nt++){const wt=j[Nt];ae?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,0,0,se,Vt,wt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,ge,se,Vt,wt.image[it])}}}g(w)&&d(i.TEXTURE_CUBE_MAP),et.__version=ct.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Gt(P,w,W,J,ct,et){const Wt=r.convert(W.format,W.colorSpace),Rt=r.convert(W.type),Ct=y(W.internalFormat,Wt,Rt,W.colorSpace),ue=n.get(w),Mt=n.get(W);if(Mt.__renderTarget=w,!ue.__hasExternalTextures){const Lt=Math.max(1,w.width>>et),ee=Math.max(1,w.height>>et);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,et,Ct,Lt,ee,w.depth,0,Wt,Rt,null):e.texImage2D(ct,et,Ct,Lt,ee,0,Wt,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ct,Mt.__webglTexture,0,gt(w)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ct,Mt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(P,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const J=w.depthTexture,ct=J&&J.isDepthTexture?J.type:null,et=x(w.stencilBuffer,ct),Wt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=gt(w);Tt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,et,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Wt,i.RENDERBUFFER,P)}else{const J=w.textures;for(let ct=0;ct<J.length;ct++){const et=J[ct],Wt=r.convert(et.format,et.colorSpace),Rt=r.convert(et.type),Ct=y(et.internalFormat,Wt,Rt,et.colorSpace),ue=gt(w);W&&Tt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Ct,w.width,w.height):Tt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,Ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);const ct=J.__webglTexture,et=gt(w);if(w.depthTexture.format===yr)Tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(w.depthTexture.format===Cr)Tt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function xt(P){const w=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const ct=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",ct)};J.addEventListener("dispose",ct),w.__depthDisposeCallback=ct}w.__boundDepthTexture=J}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");kt(w.__webglFramebuffer,P)}else if(W){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),pt(w.__webglDepthbuffer[J],P,!1);else{const ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),pt(w.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(P,w,W){const J=n.get(P);w!==void 0&&Gt(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&xt(P)}function fe(P){const w=P.texture,W=n.get(P),J=n.get(w);P.addEventListener("dispose",C);const ct=P.textures,et=P.isWebGLCubeRenderTarget===!0,Wt=ct.length>1;if(Wt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,o.memory.textures++),et){W.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[Rt]=[];for(let Ct=0;Ct<w.mipmaps.length;Ct++)W.__webglFramebuffer[Rt][Ct]=i.createFramebuffer()}else W.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let Rt=0;Rt<w.mipmaps.length;Rt++)W.__webglFramebuffer[Rt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Wt)for(let Rt=0,Ct=ct.length;Rt<Ct;Rt++){const ue=n.get(ct[Rt]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Tt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Rt=0;Rt<ct.length;Rt++){const Ct=ct[Rt];W.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Rt]);const ue=r.convert(Ct.format,Ct.colorSpace),Mt=r.convert(Ct.type),Lt=y(Ct.internalFormat,ue,Mt,Ct.colorSpace,P.isXRRenderTarget===!0),ee=gt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,W.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),St(i.TEXTURE_CUBE_MAP,w);for(let Rt=0;Rt<6;Rt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)Gt(W.__webglFramebuffer[Rt][Ct],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ct);else Gt(W.__webglFramebuffer[Rt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);g(w)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let Rt=0,Ct=ct.length;Rt<Ct;Rt++){const ue=ct[Rt],Mt=n.get(ue);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),St(i.TEXTURE_2D,ue),Gt(W.__webglFramebuffer,P,ue,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),g(ue)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Rt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,J.__webglTexture),St(Rt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)Gt(W.__webglFramebuffer[Ct],P,w,i.COLOR_ATTACHMENT0,Rt,Ct);else Gt(W.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,Rt,0);g(w)&&d(Rt),e.unbindTexture()}P.depthBuffer&&xt(P)}function lt(P){const w=P.textures;for(let W=0,J=w.length;W<J;W++){const ct=w[W];if(g(ct)){const et=M(P),Wt=n.get(ct).__webglTexture;e.bindTexture(et,Wt),d(et),e.unbindTexture()}}}const ut=[],I=[];function qt(P){if(P.samples>0){if(Tt(P)===!1){const w=P.textures,W=P.width,J=P.height;let ct=i.COLOR_BUFFER_BIT;const et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=n.get(P),Rt=w.length>1;if(Rt)for(let Ct=0;Ct<w.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Ct=0;Ct<w.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),Rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ct]);const ue=n.get(w[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,W,J,0,0,W,J,ct,i.NEAREST),c===!0&&(ut.length=0,I.length=0,ut.push(i.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ut.push(et),I.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let Ct=0;Ct<w.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ct]);const ue=n.get(w[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,ue,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function gt(P){return Math.min(s.maxSamples,P.samples)}function Tt(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function nt(P){const w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function K(P,w){const W=P.colorSpace,J=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Pr&&W!==ns&&(Ie.getTransfer(W)===Be?(J!==pi||ct!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=Y,this.setTextureCube=X,this.rebindTextures=Dt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=Tt}function Ov(i,t){function e(n,s=ns){let r;const o=Ie.getTransfer(s);if(n===Gi)return i.UNSIGNED_BYTE;if(n===jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return i.BYTE;if(n===Iu)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===Ds)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===Eo)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===Uu)return i.RGB;if(n===pi)return i.RGBA;if(n===Nu)return i.LUMINANCE;if(n===zu)return i.LUMINANCE_ALPHA;if(n===yr)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===Fu)return i.RG;if(n===th)return i.RG_INTEGER;if(n===eh)return i.RGBA_INTEGER;if(n===xa||n===va||n===Ma||n===ya)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===al||n===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===al)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===hl||n===fl||n===ul||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===Ml||n===yl||n===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===bl||n===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ou||n===El||n===Tl||n===Al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`;class Hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ls({vertexShader:Bv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vv extends Ur{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,u=null,m=null;const _=new Hv,g=e.getContextAttributes();let d=null,M=null;const y=[],x=[],T=new dt;let v=null;const C=new ni;C.viewport=new sn;const L=new ni;L.viewport=new sn;const E=[C,L],b=new c0;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ht=y[Z];return ht===void 0&&(ht=new Sc,y[Z]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Z){let ht=y[Z];return ht===void 0&&(ht=new Sc,y[Z]=ht),ht.getGripSpace()},this.getHand=function(Z){let ht=y[Z];return ht===void 0&&(ht=new Sc,y[Z]=ht),ht.getHandSpace()};function z(Z){const ht=x.indexOf(Z.inputSource);if(ht===-1)return;const Gt=y[ht];Gt!==void 0&&(Gt.update(Z.inputSource,Z.frame,l||o),Gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",G);for(let Z=0;Z<y.length;Z++){const ht=x[Z];ht!==null&&(x[Z]=null,y[Z].disconnect(ht))}D=null,U=null,_.reset(),t.setRenderTarget(d),u=null,p=null,f=null,s=null,M=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,pt=null,kt=null;g.depth&&(kt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=g.stencil?Cr:yr,pt=g.stencil?Rr:Ds);const xt={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(xt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Us(p.textureWidth,p.textureHeight,{format:pi,type:Gi,depthTexture:new ju(p.textureWidth,p.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const Gt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Gt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Us(u.framebufferWidth,u.framebufferHeight,{format:pi,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(Z){for(let ht=0;ht<Z.removed.length;ht++){const Gt=Z.removed[ht],pt=x.indexOf(Gt);pt>=0&&(x[pt]=null,y[pt].disconnect(Gt))}for(let ht=0;ht<Z.added.length;ht++){const Gt=Z.added[ht];let pt=x.indexOf(Gt);if(pt===-1){for(let xt=0;xt<y.length;xt++)if(xt>=x.length){x.push(Gt),pt=xt;break}else if(x[xt]===null){x[xt]=Gt,pt=xt;break}if(pt===-1)break}const kt=y[pt];kt&&kt.connect(Gt)}}const H=new N,Y=new N;function X(Z,ht,Gt){H.setFromMatrixPosition(ht.matrixWorld),Y.setFromMatrixPosition(Gt.matrixWorld);const pt=H.distanceTo(Y),kt=ht.projectionMatrix.elements,xt=Gt.projectionMatrix.elements,Dt=kt[14]/(kt[10]-1),fe=kt[14]/(kt[10]+1),lt=(kt[9]+1)/kt[5],ut=(kt[9]-1)/kt[5],I=(kt[8]-1)/kt[0],qt=(xt[8]+1)/xt[0],gt=Dt*I,Tt=Dt*qt,nt=pt/(-I+qt),K=nt*-I;if(ht.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(K),Z.translateZ(nt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),kt[10]===-1)Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const mt=Dt+nt,P=fe+nt,w=gt-K,W=Tt+(pt-K),J=lt*fe/P*mt,ct=ut*fe/P*mt;Z.projectionMatrix.makePerspective(w,W,J,ct,mt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function st(Z,ht){ht===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ht.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ht=Z.near,Gt=Z.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(Gt=_.depthFar)),b.near=L.near=C.near=ht,b.far=L.far=C.far=Gt,(D!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,U=b.far),C.layers.mask=Z.layers.mask|2,L.layers.mask=Z.layers.mask|4,b.layers.mask=C.layers.mask|L.layers.mask;const pt=Z.parent,kt=b.cameras;st(b,pt);for(let xt=0;xt<kt.length;xt++)st(kt[xt],pt);kt.length===2?X(b,C,L):b.projectionMatrix.copy(C.projectionMatrix),tt(Z,b,pt)};function tt(Z,ht,Gt){Gt===null?Z.matrix.copy(ht.matrixWorld):(Z.matrix.copy(Gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ht.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Cl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(Z){c=Z,p!==null&&(p.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let ot=null;function St(Z,ht){if(h=ht.getViewerPose(l||o),m=ht,h!==null){const Gt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let pt=!1;Gt.length!==b.cameras.length&&(b.cameras.length=0,pt=!0);for(let Dt=0;Dt<Gt.length;Dt++){const fe=Gt[Dt];let lt=null;if(u!==null)lt=u.getViewport(fe);else{const I=f.getViewSubImage(p,fe);lt=I.viewport,Dt===0&&(t.setRenderTargetTextures(M,I.colorTexture,p.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(M))}let ut=E[Dt];ut===void 0&&(ut=new ni,ut.layers.enable(Dt),ut.viewport=new sn,E[Dt]=ut),ut.matrix.fromArray(fe.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(fe.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(lt.x,lt.y,lt.width,lt.height),Dt===0&&(b.matrix.copy(ut.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),pt===!0&&b.cameras.push(ut)}const kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){const Dt=f.getDepthInformation(Gt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,s.renderState)}}for(let Gt=0;Gt<y.length;Gt++){const pt=x[Gt],kt=y[Gt];pt!==null&&kt!==void 0&&kt.update(pt,ht,l||o)}ot&&ot(Z,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}const Ot=new od;Ot.setAnimationLoop(St),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}}const ys=new mi,Gv=new we;function Wv(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Xu(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,M,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),p(g,d),d.isMeshPhysicalMaterial&&u(g,d,x)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,M,y):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Dn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Dn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const M=t.get(d),y=M.envMap,x=M.envMapRotation;y&&(g.envMap.value=y,ys.copy(x),ys.x*=-1,ys.y*=-1,ys.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),g.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(ys)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,M,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*M,g.scale.value=y*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function u(g,d,M){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){const M=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function l(M,y){let x=s[M.id];x===void 0&&(m(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",g));const T=y.program;n.updateUBOMapping(M,T);const v=t.render.frame;r[M.id]!==v&&(p(M),r[M.id]=v)}function h(M){const y=f();M.__bindingPointIndex=y;const x=i.createBuffer(),T=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const y=s[M.id],x=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,C=x.length;v<C;v++){const L=Array.isArray(x[v])?x[v]:[x[v]];for(let E=0,b=L.length;E<b;E++){const D=L[E];if(u(D,v,E,T)===!0){const U=D.__offset,z=Array.isArray(D.value)?D.value:[D.value];let k=0;for(let G=0;G<z.length;G++){const H=z[G],Y=_(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,U+k,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,y,x,T){const v=M.value,C=y+"_"+x;if(T[C]===void 0)return typeof v=="number"||typeof v=="boolean"?T[C]=v:T[C]=v.clone(),!0;{const L=T[C];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return T[C]=v,!0}else if(L.equals(v)===!1)return L.copy(v),!0}return!1}function m(M){const y=M.uniforms;let x=0;const T=16;for(let C=0,L=y.length;C<L;C++){const E=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,D=E.length;b<D;b++){const U=E[b],z=Array.isArray(U.value)?U.value:[U.value];for(let k=0,G=z.length;k<G;k++){const H=z[k],Y=_(H),X=x%T,st=X%Y.boundary,tt=X+st;x+=st,tt!==0&&T-tt<Y.storage&&(x+=T-tt),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=Y.storage}}}const v=x%T;return v>0&&(x+=T-v),M.__size=x,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}class qv{constructor(t={}){const{canvas:e=Hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,d=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=os,this.toneMappingExposure=1;const x=this;let T=!1,v=0,C=0,L=null,E=-1,b=null;const D=new sn,U=new sn;let z=null;const k=new te(0);let G=0,H=e.width,Y=e.height,X=1,st=null,tt=null;const ot=new sn(0,0,H,Y),St=new sn(0,0,H,Y);let Ot=!1;const Z=new ah;let ht=!1,Gt=!1;this.transmissionResolutionScale=1;const pt=new we,kt=new we,xt=new N,Dt=new sn,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function ut(){return L===null?X:1}let I=n;function qt(A,B){return e.getContext(A,B)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yl}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),I===null){const B="webgl2";if(I=qt(B,A),I===null)throw qt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let gt,Tt,nt,K,mt,P,w,W,J,ct,et,Wt,Rt,Ct,ue,Mt,Lt,ee,se,Vt,ge,ae,ve,F;function Pt(){gt=new nx(I),gt.init(),ae=new Ov(I,gt),Tt=new Z_(I,gt,t,ae),nt=new zv(I,gt),Tt.reverseDepthBuffer&&p&&nt.buffers.depth.setReversed(!0),K=new rx(I),mt=new bv,P=new Fv(I,gt,nt,mt,Tt,ae,K),w=new K_(x),W=new ex(x),J=new f0(I),ve=new $_(I,J),ct=new ix(I,J,K,ve),et=new ax(I,ct,J,K),se=new ox(I,Tt,P),Mt=new j_(mt),Wt=new Sv(x,w,W,gt,Tt,ve,Mt),Rt=new Wv(x,mt),Ct=new Ev,ue=new Iv(gt),ee=new q_(x,w,W,nt,et,u,c),Lt=new Uv(x,et,Tt),F=new Xv(I,K,Tt,nt),Vt=new Y_(I,gt,K),ge=new sx(I,gt,K),K.programs=Wt.programs,x.capabilities=Tt,x.extensions=gt,x.properties=mt,x.renderLists=Ct,x.shadowMap=Lt,x.state=nt,x.info=K}Pt();const j=new Vv(x,I);this.xr=j,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(A){A!==void 0&&(X=A,this.setSize(H,Y,!1))},this.getSize=function(A){return A.set(H,Y)},this.setSize=function(A,B,q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,Y=B,e.width=Math.floor(A*X),e.height=Math.floor(B*X),q===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(H*X,Y*X).floor()},this.setDrawingBufferSize=function(A,B,q){H=A,Y=B,X=q,e.width=Math.floor(A*q),e.height=Math.floor(B*q),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(ot)},this.setViewport=function(A,B,q,$){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,B,q,$),nt.viewport(D.copy(ot).multiplyScalar(X).round())},this.getScissor=function(A){return A.copy(St)},this.setScissor=function(A,B,q,$){A.isVector4?St.set(A.x,A.y,A.z,A.w):St.set(A,B,q,$),nt.scissor(U.copy(St).multiplyScalar(X).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(A){nt.setScissorTest(Ot=A)},this.setOpaqueSort=function(A){st=A},this.setTransparentSort=function(A){tt=A},this.getClearColor=function(A){return A.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,q=!0){let $=0;if(A){let V=!1;if(L!==null){const vt=L.texture.format;V=vt===eh||vt===th||vt===Ql}if(V){const vt=L.texture.type,Ut=vt===Gi||vt===Ds||vt===po||vt===Rr||vt===jl||vt===Kl,Bt=ee.getClearColor(),_t=ee.getClearAlpha(),re=Bt.r,Ht=Bt.g,jt=Bt.b;Ut?(m[0]=re,m[1]=Ht,m[2]=jt,m[3]=_t,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=re,_[1]=Ht,_[2]=jt,_[3]=_t,I.clearBufferiv(I.COLOR,0,_))}else $|=I.COLOR_BUFFER_BIT}B&&($|=I.DEPTH_BUFFER_BIT),q&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),ee.dispose(),Ct.dispose(),ue.dispose(),mt.dispose(),w.dispose(),W.dispose(),et.dispose(),ve.dispose(),F.dispose(),Wt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Gn),j.removeEventListener("sessionend",Pi),hn.stop()};function it(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=K.autoReset,B=Lt.enabled,q=Lt.autoUpdate,$=Lt.needsUpdate,V=Lt.type;Pt(),K.autoReset=A,Lt.enabled=B,Lt.autoUpdate=q,Lt.needsUpdate=$,Lt.type=V}function wt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){const B=A.target;B.removeEventListener("dispose",ie),Re(B)}function Re(A){Oe(A),mt.remove(A)}function Oe(A){const B=mt.get(A).programs;B!==void 0&&(B.forEach(function(q){Wt.releaseProgram(q)}),A.isShaderMaterial&&Wt.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,q,$,V,vt){B===null&&(B=fe);const Ut=V.isMesh&&V.matrixWorld.determinant()<0,Bt=Br(A,B,q,$,V);nt.setMaterial($,Ut);let _t=q.index,re=1;if($.wireframe===!0){if(_t=ct.getWireframeAttribute(q),_t===void 0)return;re=2}const Ht=q.drawRange,jt=q.attributes.position;let Ee=Ht.start*re,Ce=(Ht.start+Ht.count)*re;vt!==null&&(Ee=Math.max(Ee,vt.start*re),Ce=Math.min(Ce,(vt.start+vt.count)*re)),_t!==null?(Ee=Math.max(Ee,0),Ce=Math.min(Ce,_t.count)):jt!=null&&(Ee=Math.max(Ee,0),Ce=Math.min(Ce,jt.count));const qe=Ce-Ee;if(qe<0||qe===1/0)return;ve.setup(V,$,Bt,q,_t);let $e,_e=Vt;if(_t!==null&&($e=J.get(_t),_e=ge,_e.setIndex($e)),V.isMesh)$.wireframe===!0?(nt.setLineWidth($.wireframeLinewidth*ut()),_e.setMode(I.LINES)):_e.setMode(I.TRIANGLES);else if(V.isLine){let Kt=$.linewidth;Kt===void 0&&(Kt=1),nt.setLineWidth(Kt*ut()),V.isLineSegments?_e.setMode(I.LINES):V.isLineLoop?_e.setMode(I.LINE_LOOP):_e.setMode(I.LINE_STRIP)}else V.isPoints?_e.setMode(I.POINTS):V.isSprite&&_e.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))_e.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Kt=V._multiDrawStarts,rn=V._multiDrawCounts,de=V._multiDrawCount,Nn=_t?J.get(_t).bytesPerElement:1,Qn=mt.get($).currentProgram.getUniforms();for(let Pn=0;Pn<de;Pn++)Qn.setValue(I,"_gl_DrawID",Pn),_e.render(Kt[Pn]/Nn,rn[Pn])}else if(V.isInstancedMesh)_e.renderInstances(Ee,qe,V.count);else if(q.isInstancedBufferGeometry){const Kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,rn=Math.min(q.instanceCount,Kt);_e.renderInstances(Ee,qe,rn)}else _e.render(Ee,qe)};function Se(A,B,q){A.transparent===!0&&A.side===Ge&&A.forceSinglePass===!1?(A.side=Dn,A.needsUpdate=!0,Un(A,B,q),A.side=cs,A.needsUpdate=!0,Un(A,B,q),A.side=Ge):Un(A,B,q)}this.compile=function(A,B,q=null){q===null&&(q=A),d=ue.get(q),d.init(B),y.push(d),q.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),A!==q&&A.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();const $=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const vt=V.material;if(vt)if(Array.isArray(vt))for(let Ut=0;Ut<vt.length;Ut++){const Bt=vt[Ut];Se(Bt,q,V),$.add(Bt)}else Se(vt,q,V),$.add(vt)}),d=y.pop(),$},this.compileAsync=function(A,B,q=null){const $=this.compile(A,B,q);return new Promise(V=>{function vt(){if($.forEach(function(Ut){mt.get(Ut).currentProgram.isReady()&&$.delete(Ut)}),$.size===0){V(A);return}setTimeout(vt,10)}gt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ze=null;function Vn(A){Ze&&Ze(A)}function Gn(){hn.stop()}function Pi(){hn.start()}const hn=new od;hn.setAnimationLoop(Vn),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(A){Ze=A,j.setAnimationLoop(A),A===null?hn.stop():hn.start()},j.addEventListener("sessionstart",Gn),j.addEventListener("sessionend",Pi),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(B),B=j.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,B,L),d=ue.get(A,y.length),d.init(B),y.push(d),kt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(kt),Gt=this.localClippingEnabled,ht=Mt.init(this.clippingPlanes,Gt),g=Ct.get(A,M.length),g.init(),M.push(g),j.enabled===!0&&j.isPresenting===!0){const vt=x.xr.getDepthSensingMesh();vt!==null&&ks(vt,B,-1/0,x.sortObjects)}ks(A,B,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(st,tt),lt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,lt&&ee.addToRenderList(g,A),this.info.render.frame++,ht===!0&&Mt.beginShadows();const q=d.state.shadowsArray;Lt.render(q,A,B),ht===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,V=g.transmissive;if(d.setupLights(),B.isArrayCamera){const vt=B.cameras;if(V.length>0)for(let Ut=0,Bt=vt.length;Ut<Bt;Ut++){const _t=vt[Ut];Po($,V,A,_t)}lt&&ee.render(A);for(let Ut=0,Bt=vt.length;Ut<Bt;Ut++){const _t=vt[Ut];ci(g,A,_t,_t.viewport)}}else V.length>0&&Po($,V,A,B),lt&&ee.render(A),ci(g,A,B);L!==null&&C===0&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(x,A,B),ve.resetDefaultState(),E=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],ht===!0&&Mt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function ks(A,B,q,$){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){$&&Dt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(kt);const Ut=et.update(A),Bt=A.material;Bt.visible&&g.push(A,Ut,Bt,q,Dt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){const Ut=et.update(A),Bt=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Dt.copy(A.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Dt.copy(Ut.boundingSphere.center)),Dt.applyMatrix4(A.matrixWorld).applyMatrix4(kt)),Array.isArray(Bt)){const _t=Ut.groups;for(let re=0,Ht=_t.length;re<Ht;re++){const jt=_t[re],Ee=Bt[jt.materialIndex];Ee&&Ee.visible&&g.push(A,Ut,Ee,q,Dt.z,jt)}}else Bt.visible&&g.push(A,Ut,Bt,q,Dt.z,null)}}const vt=A.children;for(let Ut=0,Bt=vt.length;Ut<Bt;Ut++)ks(vt[Ut],B,q,$)}function ci(A,B,q,$){const V=A.opaque,vt=A.transmissive,Ut=A.transparent;d.setupLightsView(q),ht===!0&&Mt.setGlobalState(x.clippingPlanes,q),$&&nt.viewport(D.copy($)),V.length>0&&Hs(V,B,q),vt.length>0&&Hs(vt,B,q),Ut.length>0&&Hs(Ut,B,q),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Po(A,B,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new Us(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Eo:Gi,minFilter:Cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));const vt=d.state.transmissionRenderTarget[$.id],Ut=$.viewport||D;vt.setSize(Ut.z*x.transmissionResolutionScale,Ut.w*x.transmissionResolutionScale);const Bt=x.getRenderTarget();x.setRenderTarget(vt),x.getClearColor(k),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),lt&&ee.render(q);const _t=x.toneMapping;x.toneMapping=os;const re=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),ht===!0&&Mt.setGlobalState(x.clippingPlanes,$),Hs(A,q,$),P.updateMultisampleRenderTarget(vt),P.updateRenderTargetMipmap(vt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let jt=0,Ee=B.length;jt<Ee;jt++){const Ce=B[jt],qe=Ce.object,$e=Ce.geometry,_e=Ce.material,Kt=Ce.group;if(_e.side===Ge&&qe.layers.test($.layers)){const rn=_e.side;_e.side=Dn,_e.needsUpdate=!0,je(qe,q,$,$e,_e,Kt),_e.side=rn,_e.needsUpdate=!0,Ht=!0}}Ht===!0&&(P.updateMultisampleRenderTarget(vt),P.updateRenderTargetMipmap(vt))}x.setRenderTarget(Bt),x.setClearColor(k,G),re!==void 0&&($.viewport=re),x.toneMapping=_t}function Hs(A,B,q){const $=B.isScene===!0?B.overrideMaterial:null;for(let V=0,vt=A.length;V<vt;V++){const Ut=A[V],Bt=Ut.object,_t=Ut.geometry,re=$===null?Ut.material:$,Ht=Ut.group;Bt.layers.test(q.layers)&&je(Bt,B,q,_t,re,Ht)}}function je(A,B,q,$,V,vt){A.onBeforeRender(x,B,q,$,V,vt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(x,B,q,$,A,vt),V.transparent===!0&&V.side===Ge&&V.forceSinglePass===!1?(V.side=Dn,V.needsUpdate=!0,x.renderBufferDirect(q,B,$,V,A,vt),V.side=cs,V.needsUpdate=!0,x.renderBufferDirect(q,B,$,V,A,vt),V.side=Ge):x.renderBufferDirect(q,B,$,V,A,vt),A.onAfterRender(x,B,q,$,V,vt)}function Un(A,B,q){B.isScene!==!0&&(B=fe);const $=mt.get(A),V=d.state.lights,vt=d.state.shadowsArray,Ut=V.state.version,Bt=Wt.getParameters(A,V.state,vt,B,q),_t=Wt.getProgramCacheKey(Bt);let re=$.programs;$.environment=A.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(A.isMeshStandardMaterial?W:w).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",ie),re=new Map,$.programs=re);let Ht=re.get(_t);if(Ht!==void 0){if($.currentProgram===Ht&&$.lightsStateVersion===Ut)return Ue(A,Bt),Ht}else Bt.uniforms=Wt.getUniforms(A),A.onBeforeCompile(Bt,x),Ht=Wt.acquireProgram(Bt,_t),re.set(_t,Ht),$.uniforms=Bt.uniforms;const jt=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(jt.clippingPlanes=Mt.uniform),Ue(A,Bt),$.needsLights=kr(A),$.lightsStateVersion=Ut,$.needsLights&&(jt.ambientLightColor.value=V.state.ambient,jt.lightProbe.value=V.state.probe,jt.directionalLights.value=V.state.directional,jt.directionalLightShadows.value=V.state.directionalShadow,jt.spotLights.value=V.state.spot,jt.spotLightShadows.value=V.state.spotShadow,jt.rectAreaLights.value=V.state.rectArea,jt.ltc_1.value=V.state.rectAreaLTC1,jt.ltc_2.value=V.state.rectAreaLTC2,jt.pointLights.value=V.state.point,jt.pointLightShadows.value=V.state.pointShadow,jt.hemisphereLights.value=V.state.hemi,jt.directionalShadowMap.value=V.state.directionalShadowMap,jt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,jt.spotShadowMap.value=V.state.spotShadowMap,jt.spotLightMatrix.value=V.state.spotLightMatrix,jt.spotLightMap.value=V.state.spotLightMap,jt.pointShadowMap.value=V.state.pointShadowMap,jt.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Ht,$.uniformsList=null,Ht}function Or(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=ba.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Ue(A,B){const q=mt.get(A);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Br(A,B,q,$,V){B.isScene!==!0&&(B=fe),P.resetTextureUnits();const vt=B.fog,Ut=$.isMeshStandardMaterial?B.environment:null,Bt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Pr,_t=($.isMeshStandardMaterial?W:w).get($.envMap||Ut),re=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ht=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),jt=!!q.morphAttributes.position,Ee=!!q.morphAttributes.normal,Ce=!!q.morphAttributes.color;let qe=os;$.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(qe=x.toneMapping);const $e=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=$e!==void 0?$e.length:0,Kt=mt.get($),rn=d.state.lights;if(ht===!0&&(Gt===!0||A!==b)){const fn=A===b&&$.id===E;Mt.setState($,A,fn)}let de=!1;$.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==rn.state.version||Kt.outputColorSpace!==Bt||V.isBatchedMesh&&Kt.batching===!1||!V.isBatchedMesh&&Kt.batching===!0||V.isBatchedMesh&&Kt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Kt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Kt.instancing===!1||!V.isInstancedMesh&&Kt.instancing===!0||V.isSkinnedMesh&&Kt.skinning===!1||!V.isSkinnedMesh&&Kt.skinning===!0||V.isInstancedMesh&&Kt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Kt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Kt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Kt.instancingMorph===!1&&V.morphTexture!==null||Kt.envMap!==_t||$.fog===!0&&Kt.fog!==vt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Mt.numPlanes||Kt.numIntersection!==Mt.numIntersection)||Kt.vertexAlphas!==re||Kt.vertexTangents!==Ht||Kt.morphTargets!==jt||Kt.morphNormals!==Ee||Kt.morphColors!==Ce||Kt.toneMapping!==qe||Kt.morphTargetsCount!==_e)&&(de=!0):(de=!0,Kt.__version=$.version);let Nn=Kt.currentProgram;de===!0&&(Nn=Un($,B,V));let Qn=!1,Pn=!1,gi=!1;const Ne=Nn.getUniforms(),zn=Kt.uniforms;if(nt.useProgram(Nn.program)&&(Qn=!0,Pn=!0,gi=!0),$.id!==E&&(E=$.id,Pn=!0),Qn||b!==A){nt.buffers.depth.getReversed()?(pt.copy(A.projectionMatrix),Gp(pt),Wp(pt),Ne.setValue(I,"projectionMatrix",pt)):Ne.setValue(I,"projectionMatrix",A.projectionMatrix),Ne.setValue(I,"viewMatrix",A.matrixWorldInverse);const yn=Ne.map.cameraPosition;yn!==void 0&&yn.setValue(I,xt.setFromMatrixPosition(A.matrixWorld)),Tt.logarithmicDepthBuffer&&Ne.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ne.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Pn=!0,gi=!0)}if(V.isSkinnedMesh){Ne.setOptional(I,V,"bindMatrix"),Ne.setOptional(I,V,"bindMatrixInverse");const fn=V.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ne.setValue(I,"boneTexture",fn.boneTexture,P))}V.isBatchedMesh&&(Ne.setOptional(I,V,"batchingTexture"),Ne.setValue(I,"batchingTexture",V._matricesTexture,P),Ne.setOptional(I,V,"batchingIdTexture"),Ne.setValue(I,"batchingIdTexture",V._indirectTexture,P),Ne.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&Ne.setValue(I,"batchingColorTexture",V._colorsTexture,P));const Fn=q.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&se.update(V,q,Nn),(Pn||Kt.receiveShadow!==V.receiveShadow)&&(Kt.receiveShadow=V.receiveShadow,Ne.setValue(I,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(zn.envMap.value=_t,zn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(zn.envMapIntensity.value=B.environmentIntensity),Pn&&(Ne.setValue(I,"toneMappingExposure",x.toneMappingExposure),Kt.needsLights&&Xi(zn,gi),vt&&$.fog===!0&&Rt.refreshFogUniforms(zn,vt),Rt.refreshMaterialUniforms(zn,$,X,Y,d.state.transmissionRenderTarget[A.id]),ba.upload(I,Or(Kt),zn,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ba.upload(I,Or(Kt),zn,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ne.setValue(I,"center",V.center),Ne.setValue(I,"modelViewMatrix",V.modelViewMatrix),Ne.setValue(I,"normalMatrix",V.normalMatrix),Ne.setValue(I,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const fn=$.uniformsGroups;for(let yn=0,Vs=fn.length;yn<Vs;yn++){const Ii=fn[yn];F.update(Ii,Nn),F.bind(Ii,Nn)}}return Nn}function Xi(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function kr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,B,q){mt.get(A.texture).__webglTexture=B,mt.get(A.depthTexture).__webglTexture=q;const $=mt.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){const q=mt.get(A);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const Hr=I.createFramebuffer();this.setRenderTarget=function(A,B=0,q=0){L=A,v=B,C=q;let $=!0,V=null,vt=!1,Ut=!1;if(A){const _t=mt.get(A);if(_t.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(_t.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(_t.__hasExternalTextures)P.rebindTextures(A,mt.get(A.texture).__webglTexture,mt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const jt=A.depthTexture;if(_t.__boundDepthTexture!==jt){if(jt!==null&&mt.has(jt)&&(A.width!==jt.image.width||A.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const re=A.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Ut=!0);const Ht=mt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ht[B])?V=Ht[B][q]:V=Ht[B],vt=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?V=mt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ht)?V=Ht[q]:V=Ht,D.copy(A.viewport),U.copy(A.scissor),z=A.scissorTest}else D.copy(ot).multiplyScalar(X).floor(),U.copy(St).multiplyScalar(X).floor(),z=Ot;if(q!==0&&(V=Hr),nt.bindFramebuffer(I.FRAMEBUFFER,V)&&$&&nt.drawBuffers(A,V),nt.viewport(D),nt.scissor(U),nt.setScissorTest(z),vt){const _t=mt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,q)}else if(Ut){const _t=mt.get(A.texture),re=B;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.__webglTexture,q,re)}else if(A!==null&&q!==0){const _t=mt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,q)}E=-1},this.readRenderTargetPixels=function(A,B,q,$,V,vt,Ut){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt){nt.bindFramebuffer(I.FRAMEBUFFER,Bt);try{const _t=A.texture,re=_t.format,Ht=_t.type;if(!Tt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-$&&q>=0&&q<=A.height-V&&I.readPixels(B,q,$,V,ae.convert(re),ae.convert(Ht),vt)}finally{const _t=L!==null?mt.get(L).__webglFramebuffer:null;nt.bindFramebuffer(I.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(A,B,q,$,V,vt,Ut){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Bt=Bt[Ut]),Bt){const _t=A.texture,re=_t.format,Ht=_t.type;if(!Tt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-$&&q>=0&&q<=A.height-V){nt.bindFramebuffer(I.FRAMEBUFFER,Bt);const jt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,jt),I.bufferData(I.PIXEL_PACK_BUFFER,vt.byteLength,I.STREAM_READ),I.readPixels(B,q,$,V,ae.convert(re),ae.convert(Ht),0);const Ee=L!==null?mt.get(L).__webglFramebuffer:null;nt.bindFramebuffer(I.FRAMEBUFFER,Ee);const Ce=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Vp(I,Ce,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,jt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,vt),I.deleteBuffer(jt),I.deleteSync(Ce),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,q=0){A.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);const $=Math.pow(2,-q),V=Math.floor(A.image.width*$),vt=Math.floor(A.image.height*$),Ut=B!==null?B.x:0,Bt=B!==null?B.y:0;P.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Ut,Bt,V,vt),nt.unbindTexture()};const Io=I.createFramebuffer(),Lo=I.createFramebuffer();this.copyTextureToTexture=function(A,B,q=null,$=null,V=0,vt=null){A.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],B=arguments[2],vt=arguments[3]||0,q=null),vt===null&&(V!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=V,V=0):vt=0);let Ut,Bt,_t,re,Ht,jt,Ee,Ce,qe;const $e=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(q!==null)Ut=q.max.x-q.min.x,Bt=q.max.y-q.min.y,_t=q.isBox3?q.max.z-q.min.z:1,re=q.min.x,Ht=q.min.y,jt=q.isBox3?q.min.z:0;else{const Fn=Math.pow(2,-V);Ut=Math.floor($e.width*Fn),Bt=Math.floor($e.height*Fn),A.isDataArrayTexture?_t=$e.depth:A.isData3DTexture?_t=Math.floor($e.depth*Fn):_t=1,re=0,Ht=0,jt=0}$!==null?(Ee=$.x,Ce=$.y,qe=$.z):(Ee=0,Ce=0,qe=0);const _e=ae.convert(B.format),Kt=ae.convert(B.type);let rn;B.isData3DTexture?(P.setTexture3D(B,0),rn=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),rn=I.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),rn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const de=I.getParameter(I.UNPACK_ROW_LENGTH),Nn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Qn=I.getParameter(I.UNPACK_SKIP_PIXELS),Pn=I.getParameter(I.UNPACK_SKIP_ROWS),gi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,$e.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$e.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,re),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,jt);const Ne=A.isDataArrayTexture||A.isData3DTexture,zn=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const Fn=mt.get(A),fn=mt.get(B),yn=mt.get(Fn.__renderTarget),Vs=mt.get(fn.__renderTarget);nt.bindFramebuffer(I.READ_FRAMEBUFFER,yn.__webglFramebuffer),nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vs.__webglFramebuffer);for(let Ii=0;Ii<_t;Ii++)Ne&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(A).__webglTexture,V,jt+Ii),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(B).__webglTexture,vt,qe+Ii)),I.blitFramebuffer(re,Ht,Ut,Bt,Ee,Ce,Ut,Bt,I.DEPTH_BUFFER_BIT,I.NEAREST);nt.bindFramebuffer(I.READ_FRAMEBUFFER,null),nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||mt.has(A)){const Fn=mt.get(A),fn=mt.get(B);nt.bindFramebuffer(I.READ_FRAMEBUFFER,Io),nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Lo);for(let yn=0;yn<_t;yn++)Ne?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fn.__webglTexture,V,jt+yn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fn.__webglTexture,V),zn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fn.__webglTexture,vt,qe+yn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fn.__webglTexture,vt),V!==0?I.blitFramebuffer(re,Ht,Ut,Bt,Ee,Ce,Ut,Bt,I.COLOR_BUFFER_BIT,I.NEAREST):zn?I.copyTexSubImage3D(rn,vt,Ee,Ce,qe+yn,re,Ht,Ut,Bt):I.copyTexSubImage2D(rn,vt,Ee,Ce,re,Ht,Ut,Bt);nt.bindFramebuffer(I.READ_FRAMEBUFFER,null),nt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else zn?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(rn,vt,Ee,Ce,qe,Ut,Bt,_t,_e,Kt,$e.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(rn,vt,Ee,Ce,qe,Ut,Bt,_t,_e,$e.data):I.texSubImage3D(rn,vt,Ee,Ce,qe,Ut,Bt,_t,_e,Kt,$e):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,vt,Ee,Ce,Ut,Bt,_e,Kt,$e.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,vt,Ee,Ce,$e.width,$e.height,_e,$e.data):I.texSubImage2D(I.TEXTURE_2D,vt,Ee,Ce,Ut,Bt,_e,Kt,$e);I.pixelStorei(I.UNPACK_ROW_LENGTH,de),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Nn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,gi),vt===0&&B.generateMipmaps&&I.generateMipmap(rn),nt.unbindTexture()},this.copyTextureToTexture3D=function(A,B,q=null,$=null,V=0){return A.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,A=arguments[2],B=arguments[3],V=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,q,$,V)},this.initRenderTarget=function(A){mt.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),nt.unbindTexture()},this.resetState=function(){v=0,C=0,L=null,nt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}}const xo=[125.6,36.2],Je=1200,ui=600,An=3,ri=Je*An,zl="샘플시",fd=["가람구","나래구","다온구","라온구","마루구","바름구","새솔구","아라구","자람구"],co=8,ru=2019,$v=2025,ud=110574,dd=111320*Math.cos(xo[1]*Math.PI/180);function on(i,t){return[Number((xo[0]+i/dd).toFixed(7)),Number((xo[1]+t/ud).toFixed(7))]}function pd(i,t){return[(i-xo[0])*dd,(t-xo[1])*ud]}function Wa(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Qr(i,t,e,n){return[[on(i,t),on(e,t),on(e,n),on(i,n),on(i,t)]]}function pa(i){return fd[i]}function Yv(i,t){return`${fd[i].slice(0,2)}${t+1}동`}const ou=400,Zv=760;function jv(i,t){const[e,n]=pd(i,t),s=[{e:3e3,n:3e3,h:140,r:380},{e:2650,n:2700,h:85,r:260}];let r=6+.0022*(e+n);for(const c of s){const l=(e-c.e)**2+(n-c.n)**2;r+=c.h*Math.exp(-l/(2*c.r*c.r))}const o=Math.max(0,-e,e-ri,-n,n-ri),a=o>=ou?0:.5+.5*Math.cos(Math.PI*o/ou);return Math.max(0,r*a)}const au=["주거","주거","주거","상업","업무","공공"];function Kv(i=20261218){const t=Wa(i),e=[],n=[],s=[],r=[],o=[];for(let g=0;g<An;g++)for(let d=0;d<An;d++){const M=g*An+d,y=d*Je,x=g*Je;e.push({type:"Feature",id:`GU-${M+1}`,geometry:{type:"Polygon",coordinates:Qr(y,x,y+Je,x+Je)},properties:{kind:"gu",name:pa(M),city:zl,areaKm2:(Je/1e3)**2}});const T=on(y+Je/2,x+Je/2);o.push({name:`${pa(M)} 중심`,kind:"행정구역",lon:T[0],lat:T[1]});for(let v=0;v<2;v++)for(let C=0;C<2;C++){const L=v*2+C,E=y+C*ui,b=x+v*ui,D=Yv(M,L);n.push({type:"Feature",id:`DONG-${M+1}-${L+1}`,geometry:{type:"Polygon",coordinates:Qr(E,b,E+ui,b+ui)},properties:{kind:"dong",name:D,gu:pa(M),city:zl}});const U=on(E+ui/2,b+ui/2);if(o.push({name:D,kind:"행정구역",lon:U[0],lat:U[1]}),M!==co)for(let z=0;z<5;z++)for(let k=0;k<5;k++){if(t()<.42)continue;const G=104,H=E+40+k*G,Y=b+40+z*G,X=22+t()*52,st=18+t()*48,tt=au[Math.floor(t()*au.length)],ot=tt==="업무"?8+Math.floor(t()*22):tt==="상업"?3+Math.floor(t()*10):2+Math.floor(t()*18),St=t()<.72?1985+Math.floor(t()*34):ru+Math.floor(t()*($v-ru+1)),Ot=String(r.length+1).padStart(4,"0");r.push({type:"Feature",id:`BLD-${Ot}`,geometry:{type:"Polygon",coordinates:Qr(H,Y,H+X,Y+st)},properties:{kind:"building",name:`샘플 건물 ${Ot}`,use:tt,floors:ot,heightM:Number((ot*3.3).toFixed(1)),builtYear:St,gu:pa(M),dong:D}})}}}const a=co%An*Je,c=Math.floor(co/An)*Je;s.push({type:"Feature",id:"PARK-1",geometry:{type:"Polygon",coordinates:Qr(a+30,c+30,a+Je-30,c+Je-30)},properties:{kind:"park",name:"샘플산 근린공원",areaM2:(Je-60)**2}});for(const[g,d,M]of[[2,1500,300],[3,300,1500]])s.push({type:"Feature",id:`PARK-${g}`,geometry:{type:"Polygon",coordinates:Qr(d,M,d+160,M+120)},properties:{kind:"park",name:`샘플 소공원 ${g-1}`,areaM2:19200}});const l=on(3e3,3e3);o.push({name:"샘플산 정상",kind:"지형",lon:l[0],lat:l[1]});const h=[],f=[];for(let g=0;g<=An*2;g++){const d=g*ui,M=g%2===0,y=M?h:f,x=T=>({kind:"road",name:`${M?"샘플대로":"샘플로"} ${T}${g+1}`,roadClass:M?"대로":"중로",widthM:M?30:15});y.push({type:"Feature",id:`ROAD-EW-${g+1}`,geometry:{type:"LineString",coordinates:[on(0,d),on(ri,d)]},properties:x("동서")}),y.push({type:"Feature",id:`ROAD-NS-${g+1}`,geometry:{type:"LineString",coordinates:[on(d,0),on(d,ri)]},properties:x("남북")})}const p=[],u=[],m=[];for(let g=0;g<=An*2;g++)for(let d=0;d<=An*2;d++){if(t()<.45)continue;const M=String(p.length+1).padStart(3,"0");p.push({type:"Feature",id:`CCTV-${M}`,geometry:{type:"Point",coordinates:on(g*ui+8,d*ui+8)},properties:{kind:"cctv",name:`샘플 CCTV ${M}`,purpose:t()<.5?"방범":"교통",installedYear:2012+Math.floor(t()*13)}})}for(let g=0;g<70;g++){const d=t()<.5,M=Math.floor(t()*(An*2+1))*ui,y=30+t()*(ri-60),x=String(g+1).padStart(3,"0");u.push({type:"Feature",id:`HYD-${x}`,geometry:{type:"Point",coordinates:d?on(M+12,y):on(y,M+12)},properties:{kind:"hydrant",name:`샘플 소화전 ${x}`,type:t()<.7?"지상식":"지하식"}})}for(let g=0;g<=An;g++)for(let d=300;d<ri;d+=600){const M=g*Je;for(const[y,x,T]of[[M+18,d,"남북"],[d,M+18,"동서"]]){const v=String(m.length+1).padStart(3,"0");m.push({type:"Feature",id:`BUS-${v}`,geometry:{type:"Point",coordinates:on(y,x)},properties:{kind:"busStop",name:`샘플 정류장 ${v}`,road:`샘플대로 ${T}${g*2+1}`}}),m.length%6===1&&o.push({name:`샘플 정류장 ${v}`,kind:"정류장",lon:on(y,x)[0],lat:on(y,x)[1]})}}const _=g=>({type:"FeatureCollection",features:g});return{gu:_(e),dong:_(n),roadMajor:_(h),roadMinor:_(f),building:_(r),cctv:_(p),hydrant:_(u),busStop:_(m),park:_(s),land:_([Jv()]),places:o}}function Ro(i){return(ri/2+Zv)/(Math.abs(Math.cos(i))**6+Math.abs(Math.sin(i))**6)**.16666666666666666+90*Math.sin(3*i+1)+60*Math.sin(7*i+2)+30*Math.sin(13*i)}function Jv(){const i=ri/2,t=[],e=144;for(let n=0;n<e;n++){const s=n/e*Math.PI*2,r=Ro(s);t.push(on(i+r*Math.cos(s),i+r*Math.sin(s)))}return t.push(t[0]),{type:"Feature",id:"LAND-1",geometry:{type:"Polygon",coordinates:[t]},properties:{kind:"land",name:`${zl} 본섬`}}}on(ri/2,ri/2);const On=6,vo=ri/2,cu=4,Fe=-.35;function Xa(i,t){return[(i-vo)/On,-(t-vo)/On]}function md(i,t){return[i*On+vo,-t*On+vo]}function Qv(i,t){const e=Math.atan2(-t,i);return Ro(e)/On}function Dr(i,t){return Qv(i,t)-Math.hypot(i,t)}function gd(i,t){const e=Math.min(1,Math.max(0,t/14)),n=.25+e*.35,s=Math.max(i,n)*e+(1-e)*n;return t>=0?s:Math.max(-4,Fe-.1+t*.35)}function ph(i,t){const[e,n]=md(i,t),[s,r]=on(e,n);return gd(jv(s,r)/On,Dr(i,t))}const Rn={x:0,z:668};function mh(i){return 152+16*Math.sin(3*i+1.1)+9*Math.sin(5*i+.4)}function Wi(i,t){const e=i-Rn.x,n=t-Rn.z;return mh(Math.atan2(-n,e))-Math.hypot(e,n)}const an={x:30,z:770,h:13,r:38},De={x:-60,z:665,rx:17,rz:12};function qa(i,t){return(1-Math.hypot((i-De.x)/De.rx,(t-De.z)/De.rz))*Math.min(De.rx,De.rz)}function Mo(i,t){const e=(i-an.x)**2+(t-an.z)**2,n=1+an.h*Math.exp(-e/(2*an.r*an.r)),s=qa(i,t),r=s>-1?Math.min(1,(s+1)/3)*.9:0;return gd(n,Wi(i,t))-r}const $t={x:0,z0:398,z1:532,half:6.5};function gh(i,t){return t<$t.z0||t>$t.z1?-1/0:$t.half-Math.abs(i-$t.x)}const lu=ph($t.x,$t.z0),tM=Mo($t.x,$t.z1);function io(i){const t=Math.min(1,Math.max(0,(i-$t.z0)/($t.z1-$t.z0)));return lu+(tM-lu)*t+2.4*Math.sin(Math.PI*t)}const bn={x:72,z0:404,z1:570,half:4.5};let _d=!1;function zc(i){_d=i}function _h(i,t){return!_d||t<bn.z0||t>bn.z1?-1/0:bn.half-Math.abs(i-bn.x)}const xd=Fe+.3,is={water:{name:"물 위",x:-206,z:668,hx:42,hz:26,y:Fe+.05,spawn:[-171,668]},ship:{name:"배 위",x:230,z:668,hx:8.5,hz:4.6,y:Fe+2,spawn:[226,668]},belly:{name:"물고기 뱃속",x:420,z:668,hx:21,hz:7.5,y:Fe+.6,spawn:[404,668]}};let hs=null;function eM(i){hs=i}function Fc(){return hs}function xh(i,t){if(!hs)return-1/0;const e=is[hs];return Math.min(e.hx-Math.abs(i-e.x),e.hz-Math.abs(t-e.z))}function vd(i,t){return Math.max(Dr(i,t),Wi(i,t),gh(i,t),_h(i,t),xh(i,t))}function Zt(i,t){if(gh(i,t)>-1.5)return io(t);const e=Wi(i,t)>Dr(i,t)?Mo(i,t):ph(i,t);return _h(i,t)>-1.5?Math.max(e,xd):hs&&xh(i,t)>0?is[hs].y:e}function Oc(i,t){if(gh(i,t)>0)return"돌다리";if(_h(i,t)>0&&Dr(i,t)<=0&&Wi(i,t)<=0)return"바닷길";if(Wi(i,t)>0)return"한옥 마을";if(hs&&xh(i,t)>0)return is[hs].name;if(Dr(i,t)<=0)return"바다";if(Math.abs(i)<100&&Math.abs(t)<100)return"프로젝트 캠퍼스";const e=Xa(3e3,3e3);return Math.hypot(i-e[0],t-e[1])<85?"전망 언덕":Math.abs(i)<300&&Math.abs(t)<300?"샘플시 도심":"바닷가"}const Bc="https://duduri97.github.io/",mr=Xa(3e3,3e3),Pe=[{key:"twin",no:1,emoji:"🏙️",name:"3D 디지털 트윈",place:"관제센터",line:"설비 1만 대와 땅속 관로를 2D 지도와 3D로 함께 봐요.",stat:"설비 10,000대 · Draw Call 1회",href:`${Bc}realtime-3d-twin/?from=world#preset=subsurface`,repo:"realtime-3d-twin",x:-52,z:-50,hx:11,hz:8,door:[-52,-36]},{key:"qa",no:2,emoji:"✅",name:"공간데이터 QA",place:"검수소",line:"꼬인 도형을 찾아 고치고, 검사를 통과한 버전만 배포해요.",stat:"면적 왜곡 +59.1% 보정",href:`${Bc}spatial-data-qa/?from=world`,repo:"spatial-data-qa",x:52,z:-50,hx:9,hz:7,door:[52,-37]},{key:"api",no:3,emoji:"⚡",name:"공간 OpenAPI",place:"타일 공장",line:"지도 타일과 공간분석을 API로 내주는 게이트웨이예요.",stat:"벡터 타일 11,182 TPS",href:"https://github.com/duduri97/spatial-openapi-sdk",repo:"spatial-openapi-sdk",x:-52,z:52,hx:10,hz:8,door:[-52,38]},{key:"sql",no:4,emoji:"🐘",name:"SQL 튜닝 실험실",place:"도서관",line:"느린 조회를 실행계획으로 찾아 인덱스로 줄여요.",stat:"읽은 버퍼 281 → 23",href:"https://github.com/duduri97/sql-tuning-lab",repo:"sql-tuning-lab",x:52,z:52,hx:10,hz:7,door:[52,39]},{key:"map",no:5,emoji:"🗺️",name:"2D·3D 지도 뷰어",place:"언덕 위 전망대",line:"이 섬을 2D 지도와 3D 지형으로 오가며 봐요. 같은 섬이에요!",stat:"2D ↔ 3D 전환 · 위치 그대로",href:`${Bc}spatial-map-viewer/?from=world`,repo:"spatial-map-viewer",x:mr[0],z:mr[1],hx:3.2,hz:3.2,door:[mr[0]-7,mr[1]+7]}],nM=[0,26],wi=16,iM=4.5;function Fl(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return Math.hypot(i-(e[0]+o*s),t-(e[1]+o*r))}function sM(i,t){return Math.min(...Pe.map(e=>Fl(i,t,[0,0],e.door)))}function hu(i,t,e){const n=Pe.find(o=>o.key===e);if(!n)return[];if(Fl(i,t,[0,0],n.door)<3||Math.hypot(i-n.door[0],t-n.door[1])<12)return[n.door];const s=Pe.find(o=>Fl(i,t,[0,0],o.door)<3),r=[];return!s&&Math.hypot(i,t)>wi&&r.push(rM(i,t)),r.push([0,0],n.door),r}function rM(i,t){let e=[0,0],n=1/0;for(const s of Pe){const[r,o]=s.door,a=Math.max(0,Math.min(1,(i*r+t*o)/(r*r+o*o))),c=[a*r,a*o],l=Math.hypot(i-c[0],t-c[1]);l<n&&(n=l,e=c)}return e}function oM(i,t,e=0){const[n,s]=md(i,t),r=cu%An,o=Math.floor(cu/An);return n>r*Je-e&&n<(r+1)*Je+e&&s>o*Je-e&&s<(o+1)*Je+e}function fu(i){const t=i.map(([c,l])=>Xa(...pd(c,l))),e=t.map(c=>c[0]),n=t.map(c=>c[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n);return{x:(s+r)/2,z:(o+a)/2,hx:(r-s)/2,hz:(a-o)/2}}function uu(i,t,e,n=0){return e.some(s=>{const r=s.horizontal?t:i,o=s.horizontal?i:t;return Math.abs(r-s.at)<s.width/2+n&&o>s.from-n&&o<s.to+n})}function aM(i=20261218){const t=Kv(i),e=[];for(const u of t.building.features){if(u.geometry.type!=="Polygon")continue;const m=fu(u.geometry.coordinates[0]);if(oM(m.x,m.z,0))continue;const _=Math.max(1.2,u.properties.heightM/On);e.push({...m,height:_,base:Zt(m.x,m.z)-.2,use:u.properties.use})}const n=[],s=ri/On/2;for(let u=0;u<=An*2;u++){const m=(u*ui-vo)/On,_=u%2===0,g=(_?30:15)/On,d=Je/2/On,M=Math.abs(m)<1?[[-s,-d],[d,s]]:[[-s,s]];for(const[y,x]of M)n.push({horizontal:!0,at:-m,from:y,to:x,width:g,major:_}),n.push({horizontal:!1,at:m,from:y,to:x,width:g,major:_})}const r=t.park.features.filter(u=>u.geometry.type==="Polygon").map(u=>fu(u.geometry.coordinates[0])),o=[],a=Wa(i+7),c=(u,m)=>uu(u,m,n,1.2)||Math.hypot(u,m)<wi+3||Math.abs(u)<7&&m>0&&m<48||sM(u,m)<iM||Pe.some(_=>Math.abs(u-_.x)<_.hx+4&&Math.abs(m-_.z)<_.hz+4)||e.some(_=>Math.abs(u-_.x)<_.hx+1.2&&Math.abs(m-_.z)<_.hz+1.2),l=(u,m,_)=>{Dr(u,m)<3||c(u,m)||o.push({x:u,z:m,y:Zt(u,m),scale:_,kind:a()<.6?0:1})},h=co%An*Je,f=Math.floor(co/An)*Je;for(let u=0;u<900;u++){const[m,_]=Xa(h+40+a()*(Je-80),f+40+a()*(Je-80));Math.hypot(m-mr[0],_-mr[1])<12||l(m,_,.8+a()*.9)}for(let u=0;u<260;u++){const m=(a()-.5)*190,_=(a()-.5)*190;l(m,_,.7+a()*.6)}for(let u=0;u<900;u++){const m=a()*Math.PI*2,_=Ro(m)/On*(.62+a()*.33),g=_*Math.cos(m),d=-_*Math.sin(m);Math.abs(g)<s+4&&Math.abs(d)<s+4||l(g,d,.8+a()*.8)}for(const u of n.filter(m=>m.major))for(let m=u.from+6;m<u.to-6;m+=9){const _=u.width/2+1.6;for(const g of[-1,1]){const d=u.horizontal?m:u.at+g*_,M=u.horizontal?u.at+g*_:m;uu(d,M,n,.4)||l(d,M,.55+a()*.25)}}const p=(u,m,_)=>Math.abs(u-$t.x)<7+_&&m>40&&m<$t.z0+6;return{buildings:e.filter(u=>!p(u.x,u.z,u.hx+1)),trees:o.filter(u=>!p(u.x,u.z,1)),roads:n,parks:r}}function cM(i,t,e=9){let n=null,s=1/0;for(const r of Pe){const o=Math.max(0,Math.abs(i-r.x)-r.hx),a=Math.max(0,Math.abs(t-r.z)-r.hz),c=Math.hypot(o,a);c<e&&c<s&&(n=r,s=c)}return n}const Md=9,yd=19,lM=9.5,hM=26,fM=.65,uM=2.5,dM=1.6;class pM{constructor(t,e=20){Wh(this,"cells",new Map);this.boxes=t,this.cell=e;for(const n of t)for(const s of this.keysFor(n.x-n.hx,n.z-n.hz,n.x+n.hx,n.z+n.hz)){const r=this.cells.get(s);r?r.push(n):this.cells.set(s,[n])}}keysFor(t,e,n,s){const r=[];for(let o=Math.floor(t/this.cell);o<=Math.floor(n/this.cell);o++)for(let a=Math.floor(e/this.cell);a<=Math.floor(s/this.cell);a++)r.push(`${o},${a}`);return r}near(t,e,n){const s=new Set;for(const r of this.keysFor(t-n,e-n,t+n,e+n))for(const o of this.cells.get(r)??[])s.add(o);return[...s]}get size(){return this.boxes.length}}function mM(i,t,e,n){const s=Math.max(0,Math.abs(i-n.x)-n.hx),r=Math.max(0,Math.abs(t-n.z)-n.hz);return s*s+r*r<e*e}function gM(i,t){return vd(i,t)<uM||qa(i,t)>-.8}function yo(i,t,e,n=fM){return gM(i,t)?!0:e.near(i,t,n+1).some(s=>mM(i,t,n,s))}function to(i,t){return{x:i,z:t,y:Zt(i,t),vy:0,heading:Math.PI,grounded:!0,moving:!1,running:!1}}function _M(i){let t=i.forward,e=i.right;const n=Math.hypot(t,e);if(n<.05)return[0,0];n>1&&(t/=n,e/=n);const s=i.run?yd:Md,r=-Math.sin(i.yaw),o=-Math.cos(i.yaw),a=Math.cos(i.yaw),c=-Math.sin(i.yaw);return[(r*t+a*e)*s,(o*t+c*e)*s]}function xM(i,t,e,n,s,r){const o={...i},a=(f,p)=>{if(yo(f,p,r))return!1;const u=Math.hypot(f-o.x,p-o.z),m=Zt(f,p)-Zt(o.x,o.z);return o.grounded&&u>0&&m/u>dM?!1:(o.x=f,o.z=p,!0)},c=t!==0&&a(o.x+t*s,o.z),l=e!==0&&a(o.x,o.z+e*s);o.moving=c||l,Math.hypot(t,e)>.1&&(o.heading=Math.atan2(t,e));const h=Zt(o.x,o.z);return n&&o.grounded&&(o.vy=lM,o.grounded=!1),o.grounded?o.y-h>.6?o.grounded=!1:o.y=h:(o.vy-=hM*s,o.y+=o.vy*s,o.y<=h&&(o.y=h,o.vy=0,o.grounded=!0)),o}function vM(i,t,e){const n=t[0]-i.x,s=t[1]-i.z,r=Math.hypot(n,s);if(r<.8)return null;const o=Math.min(e?yd:Md,r*4);return[n/r*o,s/r*o]}const Ol=540,Bl="#4f46e5",MM={주거:"#f6efe4",상업:"#fde3cc",업무:"#dfe5ff",공공:"#d6f3e4"};function be(i,t={}){return new Xe({color:i,flatShading:!0,...t})}function ye(i,t,e=!0){const n=new oe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function Jn(i,t,e,n){return i.position.set(t,e,n),i}function Sd(i,t,e=0,n=0,s=Ol){const r=document.createElement("canvas");r.width=r.height=t;const o=r.getContext("2d"),a=t/(s*2),c=m=>(m-e+s)*a,l=m=>(m-n+s)*a,h=m=>{o.beginPath();for(let _=0;_<=180;_++){const g=_/180*Math.PI*2,d=Ro(g)/On-m,M=d*Math.cos(g),y=-d*Math.sin(g);_===0?o.moveTo(c(M),l(y)):o.lineTo(c(M),l(y))}o.closePath()};o.fillStyle="#9ed8e6",o.fillRect(0,0,t,t),h(-10),o.fillStyle="#bfe6e6",o.fill(),h(0),o.fillStyle="#f1e3c2",o.fill(),h(9),o.fillStyle="#bfe0a2",o.fill();const f=Pe.find(m=>m.key==="map"),p=o.createRadialGradient(c(f.x),l(f.z),0,c(f.x),l(f.z),110*a);p.addColorStop(0,"#9cc98a"),p.addColorStop(1,"rgba(156, 201, 138, 0)"),o.fillStyle=p,o.fillRect(0,0,t,t),o.fillStyle="#cdeab0";for(const m of i.parks)o.fillRect(c(m.x-m.hx),l(m.z-m.hz),m.hx*2*a,m.hz*2*a);for(const m of i.roads){const _=m.width*a,g=(m.to-m.from)*a,d=m.horizontal?c(m.from):c(m.at)-_/2,M=m.horizontal?l(m.at)-_/2:l(m.from);o.fillStyle="#e7e2d8",m.horizontal?o.fillRect(d,M-2,g,_+4):o.fillRect(d-2,M,_+4,g),o.fillStyle=m.major?"#8d8f99":"#a3a5ad",m.horizontal?o.fillRect(d,M,g,_):o.fillRect(d,M,_,g),m.major&&(o.strokeStyle="#f5f5f4",o.lineWidth=Math.max(1,a*.25),o.setLineDash([a*3,a*3]),o.beginPath(),m.horizontal?(o.moveTo(c(m.from),l(m.at)),o.lineTo(c(m.to),l(m.at))):(o.moveTo(c(m.at),l(m.from)),o.lineTo(c(m.at),l(m.to))),o.stroke(),o.setLineDash([]))}const u="#f1eee8";o.lineCap="round";for(const[m,_]of[[5.2,"#ddd7cc"],[4,u]]){o.strokeStyle=_,o.lineWidth=a*m;for(const g of[...Pe.map(d=>d.door),[$t.x,$t.z0+2]])o.beginPath(),o.moveTo(c(0),l(0)),o.lineTo(c(g[0]),l(g[1])),o.stroke()}for(const m of Pe)o.fillStyle="#ddd7cc",o.fillRect(c(m.x-m.hx-3.6),l(m.z-m.hz-3.6),(m.hx+3.6)*2*a,(m.hz+3.6)*2*a),o.fillStyle=u,o.fillRect(c(m.x-m.hx-3),l(m.z-m.hz-3),(m.hx+3)*2*a,(m.hz+3)*2*a);o.fillStyle="#ddd7cc",o.beginPath(),o.arc(c(0),l(0),(wi+.6)*a,0,Math.PI*2),o.fill(),o.fillStyle=u,o.beginPath(),o.arc(c(0),l(0),wi*a,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(79, 70, 229, 0.35)",o.lineWidth=a*.35;for(const m of[wi*.62,wi-1.4])o.beginPath(),o.arc(c(0),l(0),m*a,0,Math.PI*2),o.stroke();o.fillStyle="rgba(79, 70, 229, 0.22)";for(let m=0;m<4;m++){const _=m*Math.PI/2,g=wi-1.4;o.beginPath(),o.moveTo(c(Math.cos(_)*g),l(Math.sin(_)*g)),o.lineTo(c(Math.cos(_+.5)*5.5),l(Math.sin(_+.5)*5.5)),o.lineTo(c(Math.cos(_-.5)*5.5),l(Math.sin(_-.5)*5.5)),o.closePath(),o.fill()}return r}function yM(i,t){const n=new cn(Ol*2,Ol*2,360,360);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,ph(s.getX(a),s.getZ(a)));n.computeVertexNormals();const r=new kn(Sd(i,2048));r.colorSpace=Ve,r.anisotropy=t;const o=new oe(n,new Xe({map:r}));return o.receiveShadow=!0,o.name="ground",o}const kc=115;function SM(i,t,e){const n=new cn(kc*2,kc*2,92,92);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,Zt(s.getX(a),s.getZ(a))+.05);n.computeVertexNormals();const r=new kn(Sd(i,e,0,0,kc));r.colorSpace=Ve,r.anisotropy=t;const o=new oe(n,new Xe({map:r,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return o.receiveShadow=!0,o.name="campus",o}function bM(i){const t=new at;t.name="buildings";const e=i.buildings.length,n=new gn(new At(1,1,1).translate(0,.5,0),be("#ffffff"),e),s=new gn(new At(1,1,1).translate(0,.5,0),be("#ffffff"),e),r=new we,o=new te;i.buildings.forEach((a,c)=>{r.makeScale(a.hx*2,a.height,a.hz*2).setPosition(a.x,a.base,a.z),n.setMatrixAt(c,r),o.set(MM[a.use]??"#f4f4f5"),n.setColorAt(c,o),r.makeScale(a.hx*2+.35,.35,a.hz*2+.35).setPosition(a.x,a.base+a.height,a.z),s.setMatrixAt(c,r),s.setColorAt(c,o.multiplyScalar(.86))});for(const a of[n,s])a.castShadow=!0,a.receiveShadow=!0,t.add(a);return t}function wM(i){const t=new at,e=i.trees,n=e.filter(m=>m.kind===0),s=e.filter(m=>m.kind===1),r=new gn(new It(.18,.26,1.4,5).translate(0,.7,0),be("#9a7458"),e.length),o=new gn(new dn(1.25,3,7).translate(0,2.7,0),be("#ffffff"),n.length),a=new gn(new Os(1.25,0).translate(0,2.3,0),be("#ffffff"),s.length),c=new we,l=new fs,h=new N,f=new N,p=new te,u=["#6fb36a","#5ea860","#86c27a","#4f9a5c","#9ccc7e"];e.forEach((m,_)=>{l.setFromAxisAngle(new N(0,1,0),(m.x*13+m.z*7)%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),r.setMatrixAt(_,c)}),n.forEach((m,_)=>{l.setFromAxisAngle(new N(0,1,0),m.x*5%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),o.setMatrixAt(_,c),o.setColorAt(_,p.set(u[_%u.length]))}),s.forEach((m,_)=>{l.setFromAxisAngle(new N(0,1,0),m.z*5%6.28),c.compose(f.set(m.x,m.y-.1,m.z),l,h.set(m.scale,m.scale*.9,m.scale)),a.setMatrixAt(_,c),a.setColorAt(_,p.set(u[(_+2)%u.length]))});for(const m of[r,o,a])m.castShadow=!0,m.receiveShadow=!0,t.add(m);return t}function EM(){const i=new at,t=new Xe({color:"#ffffff",flatShading:!0,transparent:!0,opacity:.94}),e=new Os(1,1);for(let n=0;n<16;n++){const s=new at,r=4+n%3;for(let c=0;c<r;c++){const l=new oe(e,t),h=5+(n*7+c*3)%5;l.scale.set(h*1.3,h*.75,h),l.position.set(c*6-r*3,c*5%3*1.5,c*7%5-2),s.add(l)}const o=n/16*Math.PI*2,a=140+n*53%260;s.position.set(Math.cos(o)*a,70+n*17%35,Math.sin(o)*a),i.add(s)}return i.update=(n,s)=>{for(const r of i.children)r.position.x+=s*2.2,r.position.x>520&&(r.position.x=-520)},i}function TM(i){var s;const t=document.createElement("canvas");t.width=640,t.height=144;const e=new kn(t);e.colorSpace=Ve,e.anisotropy=4;const n=()=>{const r=t.getContext("2d");r.clearRect(0,0,t.width,t.height),r.fillStyle="#ffffff",r.beginPath(),r.roundRect(4,4,t.width-8,t.height-8,30),r.fill(),r.lineWidth=6,r.strokeStyle="#e4e4e7",r.stroke(),r.fillStyle=Bl,r.beginPath(),r.arc(78,72,42,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.font="700 50px 'Pretendard Variable', Pretendard, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(i.no),78,75),r.fillStyle="#18181b",r.textAlign="left",r.font="800 60px 'Pretendard Variable', Pretendard, sans-serif",r.fillText(i.place.replace("언덕 위 ",""),140,76),e.needsUpdate=!0};return n(),(s=document.fonts)==null||s.ready.then(n).catch(()=>{}),e}function Co(i,t,e,n={}){const s=new oe(new cn(7,1.575),new tn({map:TM(t),transparent:!0}));s.position.set(0,n.signY??4,(n.signZ??e)+.08),i.add(s),n.door&&(i.add(Jn(ye(new At(2.4,2.8,.3),be(n.door),!1),0,1.4,e)),i.add(Jn(ye(new At(3.2,.25,1.4),be("#d4d4d8"),!1),0,3,e+.6)));const r=new Xe({color:"#c7d2fe",emissive:"#818cf8",emissiveIntensity:.25});for(const o of n.windows??[])for(let a=-t.hx+1.8;a<=t.hx-1.8+.01;a+=2.6)Math.abs(a)<2.2&&o<5||i.add(Jn(ye(new At(1.5,1.1,.2),r,!1),a,o,e))}function vh(i,t,e="#f4f2fb"){return ye(new At(i.hx*2,t,i.hz*2).translate(0,t/2,0),be(e))}function AM(i){const t=new at;t.add(vh(i,9,"#383d52")),Co(t,i,i.hz,{door:"#a5b4fc",signY:3.9});const e=ye(new At(i.hx*2+.1,1.6,i.hz*2+.1).translate(0,6.2,0),new Xe({color:"#6366f1",emissive:"#4f46e5",emissiveIntensity:.9}),!1);t.add(e);const n=ye(new Qt(2,12,8,0,Math.PI*2,0,Math.PI/2.4),be("#e4e4e7"));n.rotation.x=Math.PI*.75,n.position.set(i.hx-4,10.5,-i.hz+3),t.add(n),t.add(Jn(ye(new It(.2,.2,2),be("#a1a1aa")),i.hx-4,9.8,-i.hz+3));const s=new at;s.position.set(-i.hx-7,0,6);const r=be("#e9d8b4");for(const[a,c,l,h]of[[12,.6,0,-4],[12,.6,0,4],[.6,8,-6,0],[.6,8,6,0]])s.add(Jn(ye(new At(a,.9,c),r),l,.45,h));return s.add(Jn(ye(new At(11.4,.1,7.4),be("#5b4636"),!1),0,.12,0)),["#ef4444","#f59e0b","#3b82f6","#10b981","#a855f7","#64748b"].forEach((a,c)=>{const l=ye(new It(.32,.32,13,10),be(a));l.rotation.z=Math.PI/2,l.position.set(0,.45+c%2*.2,-3+c*1.2),s.add(l)}),t.add(s),t.update=a=>{e.material.emissiveIntensity=.75+Math.sin(a*2.4)*.2,n.rotation.y=a*.4},t}function RM(i){const t=new at;t.add(vh(i,6.5,"#f0fdf4")),Co(t,i,i.hz,{door:"#10b981",windows:[1.6,5.4]}),t.add(Jn(ye(new At(i.hx*2+.6,.6,i.hz*2+.6),be("#d9d5ee")),0,6.8,0));const e=new at,n=new Xe({color:"#10b981",emissive:"#059669",emissiveIntensity:.35}),s=ye(new At(1.2,3.2,.8),n);s.position.set(-1.1,1.4,0),s.rotation.z=Math.PI/4;const r=ye(new At(1.2,6,.8),n);r.position.set(1.4,2.5,0),r.rotation.z=-Math.PI/6,e.add(s,r),e.position.set(0,7.2,0),t.add(e);const o=ye(new At(2.6,.7,16),be("#3f3f46"));o.position.set(i.hx+3.4,.35,0),t.add(o);const a=[],c=new It(.9,.9,.9,6);for(let l=0;l<5;l++){const h=ye(c,be("#f97316"));h.position.set(i.hx+3.4,1.2,-7+l*3.5),t.add(h),a.push(h)}return t.update=l=>{e.rotation.y=Math.sin(l*.8)*.4,a.forEach((h,f)=>{const p=((l*2.2+f*3.5)%17.5+17.5)%17.5-8.75;h.position.z=p;const u=p>0;h.rotation.z=u?0:.6,h.material.color.set(u?"#10b981":"#f97316")})},t}function CM(i){const t=new at;t.add(vh(i,6,"#eef0f7")),Co(t,i,i.hz,{door:"#4f46e5",windows:[1.6]});const e=new To([new dt(0,0),new dt(5,0),new dt(5,2.6)]),n=new Ao(e,{depth:i.hz*2,bevelEnabled:!1}).translate(0,0,-i.hz);for(let a=0;a<4;a++)t.add(Jn(ye(n,be("#c7cbe0")),-i.hx+a*5,6,0));const s=ye(new It(1.1,1.4,9,10),be("#4f46e5"));s.position.set(i.hx-3,10,-i.hz+3),t.add(s);const r=[],o=["#818cf8","#a5b4fc","#6366f1","#c7d2fe"];for(let a=0;a<14;a++){const c=ye(new At(1.5,.18,1.5),be(o[a%o.length]),!1);t.add(c),r.push(c)}return t.update=a=>{r.forEach((c,l)=>{const h=((a*.35+l/r.length)%1+1)%1;c.position.set(i.hx-3+Math.sin(l*2.1+h*3)*h*3,15+h*16,-i.hz+3+Math.cos(l*1.3)*h*3),c.rotation.set(h*2+l,h*3,0),c.scale.setScalar(1-h*.6)})},t}function PM(i){const t=new at;t.add(Jn(ye(new At(i.hx*2+2,.8,i.hz*2+2),be("#e7e2d8")),0,.4,0)),t.add(Jn(ye(new At(i.hx*2-3,6.5,i.hz*2-3),be("#faf7f0")),0,4,-.8)),Co(t,i,i.hz-2.3,{door:"#7c6a58",signY:4.6,signZ:i.hz});for(let c=0;c<6;c++){if(c===2||c===3)continue;const l=ye(new It(.45,.5,6.2,10),be("#ffffff"));l.position.set(-i.hx+2+c*((i.hx*2-4)/5),3.9,i.hz-.6),t.add(l)}const e=ye(new It(.01,i.hx+1.6,3,4,1).rotateY(Math.PI/4).scale(1,1,(i.hz+1.6)/(i.hx+1.6)),be("#d9d5ee"));e.position.set(0,8.5,0),t.add(e);const n=new at,s=new Xe({color:"#4f46e5",emissive:"#4338ca",emissiveIntensity:.25}),r=be("#a5b4fc"),o=be("#d4d4d8"),a=[[0,6,!0],[-2.6,3.6,!0],[2.6,3.6,!0],[-3.6,1.2,!1],[-1.6,1.2,!1],[1.6,1.2,!1],[3.6,1.2,!1]];for(const[c,l,h]of a)n.add(Jn(ye(new At(h?1.6:1.1,.7,.7),h?s:r),c,l,0));for(const[c,l]of[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]){const h=new N(a[c][0],a[c][1],0),f=new N(a[l][0],a[l][1],0),p=h.distanceTo(f),u=ye(new It(.08,.08,p,5),o,!1);u.position.copy(h.clone().add(f).multiplyScalar(.5)),u.quaternion.setFromUnitVectors(new N(0,1,0),f.clone().sub(h).normalize()),n.add(u)}return n.position.set(i.hx+5,.8,i.hz-1),t.add(n),t.update=c=>{n.rotation.y=Math.sin(c*.5)*.6},t}function IM(i){const t=new at,e=ye(new It(.7,1.3,16,10),be("#f4f2fb"));e.position.y=8,t.add(e);const n=ye(new It(3.2,2.6,1.2,16),be("#4f46e5"));n.position.y=16.2,t.add(n);const s=ye(new Hn(3.1,.12,6,24),be("#e4e4e7"));s.rotation.x=Math.PI/2,s.position.y=17.4,t.add(s);const r=ye(new Qt(1.7,16,12),new Xe({color:"#a5b4fc",wireframe:!1}));r.position.y=19;const o=new Zu(new e0(new Qt(1.75,10,8)),new ch({color:"#4338ca"}));r.add(o),t.add(r);const a=ye(new It(.25,.35,2.2,8),be("#3f3f46"));a.rotation.z=Math.PI/2.6,a.position.set(-5,1.4,4);const c=new at;Co(c,i,0,{signY:2.6});for(const l of[-2.6,2.6])c.add(Jn(ye(new It(.12,.12,2.2,6),be("#a1a1aa")),l,1.1,-.05));return c.position.set(-1.5,0,8.5),c.rotation.y=-Math.PI/4,t.add(c),t.add(a,Jn(ye(new It(.08,.08,1.4,5),be("#71717a")),-5,.7,4)),t.update=l=>{r.rotation.y=l*.5},t}function LM(){const i={twin:AM,qa:RM,api:CM,sql:PM,map:IM};return Pe.map(t=>{const e=i[t.key](t);return e.position.set(t.x,Zt(t.x,t.z)-.15,t.z),t.key!=="map"&&t.z>0&&(e.rotation.y=Math.PI),e.name=`landmark-${t.key}`,e})}function DM(){const i=new at,t=Zt(0,0),e=ye(new It(4.2,4.6,.8,24),be("#e7e2d8"));e.position.set(0,t+.4,0);const n=ye(new It(3.7,3.7,.2,24),new Xe({color:"#8fd0ea"}),!1);n.position.set(0,t+.75,0);const s=new at,r=ye(new Qt(1.1,16,12),be(Bl));r.position.y=2.6;const o=ye(new dn(.8,1.8,16).rotateX(Math.PI),be(Bl));o.position.y=1.4;const a=ye(new Qt(.42,12,8),be("#ffffff"),!1);a.position.set(0,2.6,.85),s.add(r,o,a),s.position.set(0,t+.6,0),i.add(e,n,s);for(let c=0;c<6;c++){const l=c/6*Math.PI*2,h=ye(new At(2.6,.5,.9),be("#b08a6a"));h.position.set(Math.cos(l)*11,Zt(Math.cos(l)*11,Math.sin(l)*11)+.45,Math.sin(l)*11),h.rotation.y=-l+Math.PI/2,i.add(h)}return i.update=c=>{s.position.y=t+.8+Math.sin(c*1.6)*.25,s.rotation.y=c*.6},i}function UM(i,t){const e=new mm;e.background=new te("#d4eaf7"),e.fog=new oh("#d4eaf7",280,1e3);const n=new s0("#ffffff","#a9c99a",1.9);e.add(n);const s=new a0("#fff6e8",2.4);s.position.set(60,110,40),s.castShadow=!t.lowPower,s.shadow.mapSize.set(2048,2048);const r=s.shadow.camera;r.left=-70,r.right=70,r.top=70,r.bottom=-70,r.near=10,r.far=320,s.shadow.bias=-6e-4,s.shadow.normalBias=.04,e.add(s,s.target);const o=yM(i,t.anisotropy);e.add(o,SM(i,t.anisotropy,t.lowPower?1024:2048));const a=new oe(new cn(6e3,6e3).rotateX(-Math.PI/2),new Lr({color:"#7cc6e2",shininess:80,specular:"#ffffff",transparent:!0,opacity:.82}));a.position.y=Fe,e.add(a),e.add(bM(i)),e.add(wM(i));const c=[],l=EM();e.add(l),c.push(l);const h=DM();e.add(h),c.push(h);for(const f of LM())f.name="landmark",e.add(f),c.push(f);return{scene:e,ground:o,sun:s,hemi:n,sea:a,animated:c}}const kl=8,Hl=5.5,NM=.35,di=535;function zM(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return Math.hypot(i-(e[0]+o*s),t-(e[1]+o*r))}function FM(i=20261218){const t=[],e=(x,T,v)=>t.push({x,z:T,hx:kl,hz:Hl,facing:v,tint:t.length%3});for(const x of[-78,-52,-26,26,52,78])e(x,592,1);for(const x of[-78,-52,-26,26,52,78])e(x,618,-1);for(const x of[26,52,78])e(x,667,1);for(const x of[-52,-26,26,52,78])e(x,693,-1);e(-30,560,-1),e(30,560,-1);const n=[],s=(x,T,v)=>n.push({x:(x+T)/2,z:v,hx:(T-x)/2,hz:NM});for(const x of t){const T=x.z+x.facing*(x.hz+2.2);s(x.x-x.hx-1,x.x-2,T),s(x.x+2,x.x+x.hx+1,T),s(x.x-x.hx-1,x.x+x.hx+1,x.z-x.facing*(x.hz+1.5))}const r={x:0,z:di,opening:3.2,width:9};s(r.width,50,di),s(-50,-r.width,di);const o=[{x:(r.opening+r.width)/2,z:di,hx:(r.width-r.opening)/2,hz:1.2},{x:-(r.opening+r.width)/2,z:di,hx:(r.width-r.opening)/2,hz:1.2}],a={x:-36,z:664,hx:4.5,hz:4.5},c=[{x:4.8,z:552},{x:-4.8,z:578},{x:39,z:608.5},{x:-39,z:601.5},{x:4.8,z:640},{x:-4.8,z:700},{x:39,z:676.5},{x:-4.8,z:735}],l=[{x:65,z:620,hx:2,hz:1.5},{x:-65,z:620,hx:2,hz:1.5},{x:65,z:594,hx:2,hz:1.5}],h=[{x:-13,z:526},{x:13,z:526},{x:an.x-3,z:an.z+2},{x:an.x+3,z:an.z-1},{x:an.x,z:an.z+4}],f={x:13,z:590},p={x:0,z:590,r:14},u=[{a:[0,528],b:[0,748],width:7},{a:[-96,605],b:[96,605],width:7},{a:[-40,680],b:[100,680],width:7},{a:[0,748],b:[an.x,an.z],width:4}],m=[...t.map(x=>({x:x.x,z:x.z,hx:x.hx+.5,hz:x.hz+.5})),...n,...o,a,...l,...c.map(x=>({x:x.x,z:x.z,hx:.25,hz:.25})),...h.map(x=>({x:x.x,z:x.z,hx:.2,hz:.2})),{x:f.x,z:f.z,hx:1,hz:1}],_=Wa(i+31),g=(x,T,v)=>Wi(x,T)<4||qa(x,T)>-3||u.some(C=>zM(x,T,C.a,C.b)<C.width/2+v)||Math.hypot(x-p.x,T-p.z)<p.r+v||m.some(C=>Math.abs(x-C.x)<C.hx+v+1&&Math.abs(T-C.z)<C.hz+v+1)||Math.abs(x)<12&&T<di+4,d=[],M=[];for(let x=0;x<700&&d.length<150;x++){const T=x%2===0,v=_()*Math.PI*2,C=T?Math.sqrt(_())*52:95+_()*55,L=T?an.x+Math.cos(v)*C:Rn.x+Math.cos(v)*C,E=T?an.z+Math.sin(v)*C:Rn.z+Math.sin(v)*C;g(L,E,1.5)||d.push({x:L,z:E,y:Mo(L,E),scale:.8+_()*.6,kind:0})}const y=[[-80,645],[-45,648],[-82,684],[-62,686],[-30,648],[92,600],[-92,612],[96,686],[18,742],[-18,742],[44,640],[-44,632]];for(const[x,T]of y)g(x,T,.8)||M.push({x,z:T,y:Mo(x,T),scale:.9+_()*.3,kind:1});return m.push(...[...d,...M].map(x=>({x:x.x,z:x.z,hx:.35*x.scale,hz:.35*x.scale}))),{houses:t,walls:n,gate:r,pavilion:a,lanterns:c,jars:l,sotdae:h,bigTree:f,yard:p,lanes:u,pines:d,cherries:M,colliders:m}}const As=[{id:"guide",name:"안내 로봇 또롱",x:9,z:22,heading:Math.PI,look:6,lines:["어서 와요! 이 섬에는 프로젝트 건물 5곳이 있어요.","길바닥에 반짝이는 엽전 30개가 숨어 있어요. 🪙","스쿠터 옆에서 E 를 누르면 탈 수 있어요. 🛴","남쪽 산책로 끝 돌다리를 건너면 한옥 마을이에요."]},{id:"tile",name:"타일 공장 반장",x:-36,z:31,heading:Math.PI/2,look:5,lines:["타일 상자가 잔뜩 쌓였어요. 📦","옆의 노란 표시에서 E 를 누르면 배달 미션이 시작돼요.","언덕 위 전망대까지 90초! 스쿠터를 타면 금방이에요."]},{id:"qa",name:"검수 고양이 냥검",x:67,z:-31,heading:-Math.PI/2,look:3,lines:["큰일이에요, 도형이 꼬였어요! 🧩","주황색으로 빙글빙글 도는 도형 5개를 찾아 주세요.","미니맵의 노란 길을 따라가면 가장 가까운 곳이 보여요."]},{id:"fisher",name:"낚시 할아버지",x:11,z:388,heading:Math.PI/2,look:2,lines:["허허, 이 돌다리를 건너면 한옥 마을이라네.","마을 뒷산에는 솟대가 있지. 새가 마을을 지켜 준다네."]},{id:"gate",name:"문지기 달이",x:-8,z:550,heading:Math.PI,look:0,lines:["한옥 마을에 온 걸 환영해요! 🏯","해가 지면 청사초롱을 켜 줄래요? 옆의 표시에서 E 를 눌러요.","밤에는 등불 덕분에 길이 환하답니다. 🏮"]},{id:"poet",name:"정자 선비",x:-36,z:674,heading:0,look:1,lines:["연못에 연꽃이 피었구려. 🪷","정자에 앉아 바람을 맞으면 시가 절로 나온다오."]},{id:"kid",name:"마을 꼬마 별이",x:-9,z:597,heading:Math.PI/2,look:4,lines:["느티나무 아래에서 춤춰 볼래? 2번 키를 눌러 봐! 💃","1번 키를 누르면 손을 흔들 수 있어. 👋"]}],bd=3.4;function OM(i,t){let e=null,n=bd;for(const s of As){const r=Math.hypot(s.x-i,s.z-t);r<n&&(e=s,n=r)}return e}function BM(i,t,e=!0){const n=i.trees.map(r=>({x:r.x,z:r.z,hx:.3*r.scale,hz:.3*r.scale})),s=e?As.map(r=>({x:r.x,z:r.z,hx:.55,hz:.55})):[];return[...i.buildings,...Pe,...n,...t.colliders,...s]}function du(i,t,e,n){const s=Wi(i,t)>0||t>$t.z1,r=Wi(e,n)>0||n>$t.z1;if(Math.abs(i-$t.x)<$t.half&&t>=$t.z0&&t<=$t.z1)return[[$t.x,r?di+8:$t.z0-8],[e,n]];if(s===r)return[[e,n]];const a=s?[$t.x,di+8]:[$t.x,$t.z0-8],c=s?[$t.x,$t.z0-8]:[$t.x,di+8];return[a,c,[e,n]]}const lo=205,kM="#3f4650",Mh="#8a5a35",wd="#f6f0e2",yh="#cbbfa8";function ne(i,t={}){return new Xe({color:i,...t})}function Ae(i,t,e=!0){const n=new oe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}const ai=(i,t)=>Mo(i,t);function HM(i,t){const e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d"),s=t/(lo*2),r=l=>(l-Rn.x+lo)*s,o=l=>(l-Rn.z+lo)*s,a=l=>{n.beginPath();for(let h=0;h<=120;h++){const f=h/120*Math.PI*2,p=mh(f)-l,u=Rn.x+p*Math.cos(f),m=Rn.z-p*Math.sin(f);h===0?n.moveTo(r(u),o(m)):n.lineTo(r(u),o(m))}n.closePath()};n.fillStyle="#9ed8e6",n.fillRect(0,0,t,t),a(-10),n.fillStyle="#bfe6e6",n.fill(),a(0),n.fillStyle="#f1e3c2",n.fill(),a(9),n.fillStyle="#b9dc9c",n.fill();const c=n.createRadialGradient(r(an.x),o(an.z),0,r(an.x),o(an.z),70*s);c.addColorStop(0,"#86b978"),c.addColorStop(1,"rgba(134, 185, 120, 0)"),n.fillStyle=c,n.fillRect(0,0,t,t),n.lineCap="round";for(const[l,h]of[[1.4,"#cdb68e"],[0,"#e2cfa8"]]){n.strokeStyle=h;for(const f of i.lanes)n.lineWidth=(f.width+l)*s,n.beginPath(),n.moveTo(r(f.a[0]),o(f.a[1])),n.lineTo(r(f.b[0]),o(f.b[1])),n.stroke()}n.fillStyle="#e8d9b8";for(const l of i.houses)n.fillRect(r(l.x-l.hx-1),o(l.z-l.hz-1.5),(l.hx+1)*2*s,(l.hz+3.7)*s*2-4.4*s);n.fillStyle="#dcc79f",n.beginPath(),n.arc(r(i.yard.x),o(i.yard.z),i.yard.r*s,0,Math.PI*2),n.fill(),n.fillStyle="#a89c86",n.beginPath(),n.ellipse(r(De.x),o(De.z),(De.rx+1.2)*s,(De.rz+1.2)*s,0,0,Math.PI*2),n.fill(),n.fillStyle="#6fb7c4",n.beginPath(),n.ellipse(r(De.x),o(De.z),De.rx*s,De.rz*s,0,0,Math.PI*2),n.fill(),n.fillStyle="#d6cdbb";for(let l=520;l<534;l+=3)n.fillRect(r(-2.5),o(l),5*s,1.6*s);return e}function VM(i,t,e){const n=e?150:220,s=new cn(lo*2,lo*2,n,n);s.rotateX(-Math.PI/2),s.translate(Rn.x,0,Rn.z);const r=s.attributes.position;for(let c=0;c<r.count;c++){const l=ai(r.getX(c),r.getZ(c));r.setY(c,l<Fe?l-.3:l)}s.computeVertexNormals();const o=new kn(HM(i,e?1024:2048));o.colorSpace=Ve,o.anisotropy=t;const a=new oe(s,new Xe({map:o}));return a.receiveShadow=!0,a.name="village-ground",a}function $a(i,t,e){const r=new cn(2,2,24,12),o=r.attributes.position;for(let a=0;a<o.count;a++){const c=o.getX(a),l=o.getY(a),h=1-Math.abs(l),f=1-.06*(1-c*c);let p=e*Math.pow(h,1.6)*f;const u=Math.max(0,Math.abs(c)-.72)/.28;p*=1-u*u*.55*h;const m=Math.pow(Math.abs(c),6)*.55+Math.pow(Math.abs(l),6)*.12*Math.pow(Math.abs(c),2);p+=m*e*.32,o.setXYZ(a,c*i,p,-l*t)}return r.computeVertexNormals(),r}function Sh(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#555c66",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=16){const s=t.createLinearGradient(n,0,n+16,0);s.addColorStop(0,"#3a4048"),s.addColorStop(.5,"#6b737e"),s.addColorStop(1,"#3a4048"),t.fillStyle=s,t.fillRect(n+1,0,14,128)}const e=new kn(i);return e.colorSpace=Ve,e.wrapS=e.wrapT=uo,e.repeat.set(6,3),e}function GM(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle=wd,t.fillRect(0,0,256,96),t.fillStyle=Mh,t.fillRect(0,0,256,7),t.fillRect(0,89,256,7);for(const n of[0,62,125,188,250])t.fillRect(n,0,7,96);for(const n of[72,135,198]){t.fillStyle="#fbf4dc",t.fillRect(n,14,44,70),t.strokeStyle="#9a6a42",t.lineWidth=2,t.strokeRect(n,14,44,70),t.lineWidth=1.2;for(let s=n+7;s<n+44;s+=7.3)t.beginPath(),t.moveTo(s,14),t.lineTo(s,84),t.stroke();for(let s=22;s<84;s+=9)t.beginPath(),t.moveTo(n,s),t.lineTo(n+44,s),t.stroke()}const e=new kn(i);return e.colorSpace=Ve,e}function WM(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle="#000000",t.fillRect(0,0,256,96),t.fillStyle="#ffffff";for(const n of[72,135,198])t.fillRect(n+2,16,40,66);const e=new kn(i);return e.colorSpace=Ve,e}function XM(i){const t=new at;t.name="houses";const e=i.houses.length,n=kl*2-3,s=Hl*2-3,r=ne("#ffffff",{map:GM(),emissiveMap:WM(),emissive:"#ffb347",emissiveIntensity:0}),o=new gn(new At(n+1.4,.9,s+1.4).translate(0,.45,0),ne(yh),e),a=new gn(new At(n,2.6,s).translate(0,.9+1.3,0),r,e),c=ne("#ffffff",{map:Sh(),side:Ge}),l=new gn($a(kl+.6,Hl+.8,3.1).translate(0,3.35,0),c,e),h=new gn(new At(n-1,.45,.6).translate(0,3.35+3,0),ne("#2f343b"),e),f=new gn(new It(.2,.22,2.6,8).translate(0,.9+1.3,0),ne(Mh),e*4),p=new we,u=new we,m=new te,_=["#ffffff","#f4efe6","#ece6da"];i.houses.forEach((g,d)=>{const M=ai(g.x,g.z)-.1;p.makeRotationY(g.facing===1?0:Math.PI).setPosition(g.x,M,g.z),o.setMatrixAt(d,p),a.setMatrixAt(d,p),a.setColorAt(d,m.set(_[g.tint])),l.setMatrixAt(d,p),l.setColorAt(d,m.set(g.tint===1?"#e2e6ea":"#ffffff")),h.setMatrixAt(d,p),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([y,x],T)=>{u.makeTranslation(y*(n/2+.5),0,x*(s/2+.5)),f.setMatrixAt(d*4+T,p.clone().multiply(u))})});for(const g of[o,a,l,h,f])g.castShadow=!0,g.receiveShadow=!0,t.add(g);return{group:t,windows:r}}function qM(i){const t=new at,e=i.walls.length,n=new gn(new At(1,1.25,1).translate(0,.62,0),ne("#d9cfbc"),e),s=new gn(new At(1,.3,1).translate(0,1.38,0),ne(kM),e),r=new we;i.walls.forEach((o,a)=>{const c=Math.min(ai(o.x-o.hx,o.z),ai(o.x+o.hx,o.z),ai(o.x,o.z))-.15;r.makeScale(o.hx*2,1,Math.max(.5,o.hz*2)).setPosition(o.x,c,o.z),n.setMatrixAt(a,r),r.makeScale(o.hx*2+.3,1,Math.max(.5,o.hz*2)+.5).setPosition(o.x,c,o.z),s.setMatrixAt(a,r)});for(const o of[n,s])o.castShadow=!0,o.receiveShadow=!0,t.add(o);return t}function $M(i){const t=new at,e=ai(i.gate.x,i.gate.z),n=ne(Mh);for(const c of[-1,1]){const l=Ae(new At(.6,4.4,.6),n);l.position.set(c*(i.gate.opening+.3),2.2,0);const h=Ae(new At(i.gate.width-i.gate.opening-.6,2.8,2),ne(wd));h.position.set(c*((i.gate.width+i.gate.opening)/2+.3),1.4,0);const f=Ae(new At(i.gate.opening-.3,3.2,.15),ne("#9b6b43"));f.position.set(c*(i.gate.opening+.25),1.6,1.2),f.rotation.y=c*1.4,f.position.x=c*(i.gate.opening+.05)-c*.1,t.add(l,h,f)}const s=Ae(new At(i.gate.opening*2+1.6,.5,.7),n);s.position.y=4.2;const r=Ae($a(i.gate.width+1.2,2.4,1.9),ne("#ffffff",{map:Sh(),side:Ge}));r.position.y=4.45;const o=Ae(new At(2.4,.8,.12),ne("#1f2a44"));o.position.set(0,3.55,.42);const a=new oe(new cn(2.2,.7),new tn({map:YM("한옥 마을","#fcd34d","#1f2a44"),transparent:!0}));return a.position.set(0,3.55,.49),t.add(s,r,o,a),t.name="gate",t.position.set(i.gate.x,e-.05,i.gate.z),t}function YM(i,t,e){const n=document.createElement("canvas");n.width=256,n.height=80;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,80),s.fillStyle=t,s.font='700 44px Pretendard, "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i,128,42);const r=new kn(n);return r.colorSpace=Ve,r}function ZM(i){const t=new at,e=i.pavilion,n=ai(e.x,e.z),s=Ae(new At(e.hx*2,.4,e.hz*2),ne("#a87b52"));s.position.y=1;const r=Ae(new At(e.hx*2+.6,.8,e.hz*2+.6),ne(yh));r.position.y=.4,t.add(s,r);for(const l of[-1,1]){for(const f of[-1,1]){const p=Ae(new It(.25,.28,3.4,10),ne("#b4432f"));p.position.set(l*(e.hx-.5),2.9,f*(e.hz-.5)),t.add(p)}const h=Ae(new At(.15,.6,e.hz*2-1),ne("#b4432f"));h.position.set(l*(e.hx-.5),1.5,0),t.add(h)}const o=Ae(new At(e.hx*2,.4,e.hz*2),ne("#2f6b5e"));o.position.y=4.6;const a=Ae($a(e.hx+1.8,e.hz+1.8,2.8),ne("#ffffff",{map:Sh(),side:Ge}));a.position.y=4.8;const c=Ae(new Qt(.4,10,8),ne("#2f343b"));return c.position.y=7.6,t.add(o,a,c),t.name="pavilion",t.position.set(e.x,n-.05,e.z),t}function jM(){const i=new at,t=new oe(new Ri(1,40).rotateX(-Math.PI/2),new Lr({color:"#5fb2c2",shininess:90,specular:"#ffffff",transparent:!0,opacity:.88}));t.scale.set(De.rx+.2,1,De.rz+.2),t.position.set(De.x,ai(De.x+De.rx+2,De.z)-.35,De.z),t.receiveShadow=!0,i.add(t);const e=new Ri(.8,10).rotateX(-Math.PI/2),n=ne("#3f9b4f",{side:Ge}),s=ne("#f9a8d4"),r=[];for(let a=0;a<16;a++){const c=a*2.4,l=.35+a*37%10/16,h=De.x+Math.cos(c)*De.rx*l*.85,f=De.z+Math.sin(c)*De.rz*l*.85;if(qa(h,f)<1.2)continue;const p=new oe(e,n);if(p.position.set(h,t.position.y+.03,f),p.scale.setScalar(.7+a%3*.25),i.add(p),a%3===0){const u=new oe(new Os(.32,0),s);u.position.set(h,t.position.y+.3,f),r.push(u),i.add(u)}}const o=new oe(new Hn(3.2,.5,6,18,Math.PI),ne("#d6cdbb"));return o.scale.set(1,.55,2.6),o.position.set(De.x,t.position.y-.1,De.z),o.castShadow=!0,i.add(o),i.update=a=>r.forEach((c,l)=>c.position.y=t.position.y+.3+Math.sin(a*1.5+l)*.04),i}function KM(i){const t=new at,e=new Qt(.55,12,10),n=new It(.32,.4,.14,12),s=ne("#6b3f22"),r=ne("#4a2a16");for(const o of i.jars){const a=ai(o.x,o.z),c=Ae(new At(o.hx*2,.35,o.hz*2),ne(yh));c.position.set(o.x,a+.1,o.z),t.add(c);for(let l=0;l<5;l++){const h=[1,.8,1.15,.7,.9][l],f=o.x-o.hx+.6+l%3*((o.hx*2-1.2)/2),p=o.z+(l<3?-.5:.55),u=Ae(e,s);u.scale.set(h,h*1.1,h),u.position.set(f,a+.3+.55*h,p);const m=Ae(n,r);m.scale.setScalar(h),m.position.set(f,a+.3+1.15*h,p),t.add(u,m)}}return t}function JM(i){const t=new at,e=[];for(const n of i.sotdae){const s=ai(n.x,n.z),r=6+(n.x*7+n.z)%3,o=Ae(new It(.1,.14,r,6),ne("#9a7b5c"));o.position.set(n.x,s+r/2,n.z);const a=new at,c=Ae(new Ps(.18,.5,4,8).rotateX(Math.PI/2),ne("#c9a77c")),l=Ae(new Qt(.17,8,6),ne("#c9a77c"));l.position.set(0,.12,.42);const h=Ae(new dn(.06,.2,5).rotateX(Math.PI/2),ne("#e9b949"));h.position.set(0,.1,.6),a.add(c,l,h),a.position.set(n.x,s+r+.15,n.z),a.rotation.y=n.x*3%6.28,e.push(a),t.add(o,a)}return t.update=n=>e.forEach((s,r)=>s.rotation.z=Math.sin(n*.8+r)*.05),t}function QM(i){const t=new at,e=ai(i.bigTree.x,i.bigTree.z),n=Ae(new It(.7,1.1,5,8),ne("#7a5a3f"));n.position.y=2.5,t.add(n);const s=ne("#5f9f55",{flatShading:!0});s.name="big-tree-leaf";for(const[o,a,c,l]of[[0,7,0,4.2],[2.6,6,1.2,2.8],[-2.4,6.3,-1,3],[.6,8.6,-1.4,2.6],[-1,6,2.4,2.4]]){const h=Ae(new Os(l,1),s);h.position.set(o,a,c),t.add(h)}const r=Ae(new Hn(1.15,.08,5,18).rotateX(Math.PI/2),ne("#f5e7c6"));return r.position.y=2.2,t.add(r),t.position.set(i.bigTree.x,e-.1,i.bigTree.z),t}function ty(i){const t=new at,e=new we,n=new fs,s=new N,r=new N,o=new N(0,1,0),a=new gn(new It(.18,.3,3.4,6).translate(0,1.7,0),ne("#a4573a"),i.pines.length),c=[new gn(new dn(1.9,1.3,7).translate(.4,3.1,0),ne("#3d7a4a",{flatShading:!0}),i.pines.length),new gn(new dn(1.5,1.2,7).translate(-.3,4,.2),ne("#468a52",{flatShading:!0}),i.pines.length),new gn(new dn(1,1.1,7).translate(.1,4.8,0),ne("#52985c",{flatShading:!0}),i.pines.length)];i.pines.forEach((u,m)=>{n.setFromAxisAngle(o,(u.x*11+u.z*5)%6.28),e.compose(r.set(u.x,u.y-.1,u.z),n,s.setScalar(u.scale)),a.setMatrixAt(m,e);for(const _ of c)_.setMatrixAt(m,e)});const l=i.cherries,h=new gn(new It(.16,.24,2,6).translate(0,1,0),ne("#6e4b3a"),l.length),f=new gn(new Os(1.6,1).translate(0,2.9,0),ne("#ffffff",{flatShading:!0}),l.length*2),p=new te;l.forEach((u,m)=>{n.setFromAxisAngle(o,u.z*3%6.28),e.compose(r.set(u.x,u.y-.1,u.z),n,s.setScalar(u.scale)),h.setMatrixAt(m,e),f.setMatrixAt(m*2,e),f.setColorAt(m*2,p.set("#f9c5d8")),e.compose(r.set(u.x+.9*u.scale,u.y+.5,u.z+.4),n,s.setScalar(u.scale*.65)),f.setMatrixAt(m*2+1,e),f.setColorAt(m*2+1,p.set("#fbd7e4"))});for(const u of[a,...c,h,f])u.castShadow=!0,u.receiveShadow=!0,t.add(u);return t}function ey(i){const t=new at,e=[],n=[],s=Bs(),r=new It(.1,.13,3.2,6),o=new At(.9,.1,.1),a=new It(.36,.36,.42,10),c=new It(.36,.3,.4,10),l=[];for(const h of i.lanterns){const f=new at,p=ai(h.x,h.z),u=Ae(r,ne("#6b4a32"));u.position.y=1.6;const m=Ae(o,ne("#6b4a32"));m.position.set(.4,3.1,0);const _=new at,g=ne("#d33a2c",{emissive:"#ff5a3c",emissiveIntensity:0}),d=ne("#2f5bb7",{emissive:"#5b8cff",emissiveIntensity:0});e.push(g,d);const M=Ae(a,g,!1);M.position.y=.2;const y=Ae(c,d,!1);y.position.y=-.2;const x=Ae(new dn(.08,.35,5),ne("#f59e0b"),!1);x.position.y=-.58,x.rotation.x=Math.PI,_.add(M,y,x),_.position.set(.8,2.6,0);const T=new Fs(new ds({map:s,color:"#ffb36b",transparent:!0,opacity:0,depthWrite:!1,blending:Ai}));T.scale.setScalar(4.5),T.position.set(.8,2.6,0),n.push(T),f.add(u,m,_,T),f.position.set(h.x,p-.05,h.z),f.rotation.y=h.x>0?0:Math.PI,l.push(_),t.add(f)}return t.update=h=>l.forEach((f,p)=>f.rotation.z=Math.sin(h*1.2+p)*.06),{group:t,mats:e,glows:n}}function Bs(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new kn(i)}function ny(){const i=new at,t=$t.z1-$t.z0,e=40,n=new cn($t.half*2,t,2,e);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let h=0;h<s.count;h++){const f=s.getZ(h)+$t.z0+t/2;s.setXYZ(h,s.getX(h)+$t.x,io(f)+.02,f)}n.computeVertexNormals();const r=(()=>{const h=document.createElement("canvas");h.width=64,h.height=64;const f=h.getContext("2d");f.fillStyle="#d8cfbf",f.fillRect(0,0,64,64),f.strokeStyle="#b9ae99",f.lineWidth=2;for(let u=0;u<=64;u+=16)f.beginPath(),f.moveTo(0,u),f.lineTo(64,u),f.stroke();f.beginPath(),f.moveTo(32,0),f.lineTo(32,64),f.stroke();const p=new kn(f.canvas);return p.colorSpace=Ve,p.wrapS=p.wrapT=uo,p.repeat.set(3,40),p})(),o=new oe(n,ne("#ffffff",{map:r}));o.receiveShadow=!0,o.name="bridge-deck",i.add(o);const a=n.clone();a.translate(0,-.9,0),i.add(new oe(a,ne("#a99f8d",{side:Ge})));const c=ne("#cfc5b2"),l=ne("#8c8170");for(const h of[-1,1])for(let f=0;f<e;f++){const p=$t.z0+f/e*t,u=$t.z0+(f+1)/e*t,m=io(p),_=io(u),g=Ae(new At(.5,.9,u-p+.05),c);if(g.position.set($t.x+h*($t.half-.25),(m+_)/2+.45,(p+u)/2),g.rotation.x=-Math.atan2(_-m,u-p),i.add(g),f%4===0){const d=Ae(new At(.75,1.5,.75),l);d.position.set($t.x+h*($t.half-.25),m+.75,p),i.add(d)}}for(let h=1;h<8;h++){const f=$t.z0+h/8*t,p=io(f)-.9,u=p+4,m=Ae(new At($t.half*1.6,u,2.2),ne("#b7ad9a"));m.position.set($t.x,p-u/2,f),i.add(m)}return i}function iy(){const i=new at,t=[],e=[[-28,455,.4,"#c2410c"],[-36,480,-.3,"#0e7490"],[30,470,2.6,"#a16207"],[44,448,2.9,"#be123c"],[-52,500,.9,"#4d7c0f"]];for(const[n,s,r,o]of e){const a=new at,c=Ae(new It(1.2,.8,5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),ne(o));c.rotation.z=Math.PI,c.scale.set(1,.7,1);const l=Ae(new At(2,.15,.6),ne("#e7d3b0"));l.position.y=.05;const h=Ae(new It(.06,.06,3,5),ne("#6b4a32"));h.position.y=1.5;const f=Ae(new cn(1.4,2),ne("#fdf6e3",{side:Ge}));f.position.set(0,1.8,.7),f.rotation.y=Math.PI/2,a.add(c,l,h,f),a.position.set(n,Fe+.1,s),a.rotation.y=r,t.push(a),i.add(a)}return i.update=n=>t.forEach((s,r)=>{s.position.y=Fe+.1+Math.sin(n*1.3+r*1.7)*.12,s.rotation.z=Math.sin(n*1.1+r)*.05}),i}function sy(i,t){const e=new at;e.name="village";const n=VM(i,t.anisotropy,t.lowPower),s=XM(i),r=ey(i),o=jM(),a=JM(i),c=iy();e.add(n,s.group,qM(i),$M(i),ZM(i),o,KM(i),a,QM(i),ty(i),r.group,ny(),c);const l=i.lanterns.map(()=>!1);let h=0;const f=p=>{const u=l[p]?.4+h*1.6:0;r.mats[p*2].emissiveIntensity=u,r.mats[p*2+1].emissiveIntensity=u*.8,r.glows[p].material.opacity=l[p]?h*.85:0};return{group:e,ground:n,animated:[o,a,c,r.group],setNight(p){h=p,s.windows.emissiveIntensity=p*1.2,l.forEach((u,m)=>f(m))},setLantern(p,u){l[p]=u,f(p)}}}const Ed={hanbok:{top:"#fde68a",bottom:"#f472b6",accent:"#ef4444",skin:"#ffe4cf",hair:"#2b2118"},robot:{top:"#fafafa",bottom:"#d4d4d8",accent:"#4f46e5",skin:"#fafafa",hair:"#1e1b4b"},cat:{top:"#60a5fa",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#fdba74",hair:"#fdba74"}},Bn=[{kind:"hanbok",palette:{top:"#bbf7d0",bottom:"#1d4ed8",accent:"#7c3aed",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"hanbok",palette:{top:"#fbcfe8",bottom:"#7c3aed",accent:"#f59e0b",skin:"#f9d7bf",hair:"#3f2d20"}},{kind:"hanbok",palette:{top:"#ffffff",bottom:"#94a3b8",accent:"#0ea5e9",skin:"#f6d2b8",hair:"#d4d4d8"}},{kind:"cat",palette:{top:"#fca5a5",bottom:"#7f1d1d",accent:"#fef3c7",skin:"#e5e7eb",hair:"#e5e7eb"}},{kind:"cat",palette:{top:"#a7f3d0",bottom:"#065f46",accent:"#fde68a",skin:"#57534e",hair:"#57534e"}},{kind:"hanbok",palette:{top:"#fed7aa",bottom:"#15803d",accent:"#dc2626",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"robot",palette:{top:"#e0f2fe",bottom:"#bae6fd",accent:"#0d9488",skin:"#e0f2fe",hair:"#134e4a"}}],pu=new Map;function Td(i,t={}){const e=i+JSON.stringify(t);let n=pu.get(e);return n||(n=new Xe({color:i,...t}),pu.set(e,n)),n}function Te(i,t,e=0,n=0,s=0,r){const o=new oe(i,Td(t,r));return o.position.set(e,n,s),o.castShadow=!0,o}const ry=1.72,mn=.62;function mu(i,t="#1f1a17",e="#fda4af"){for(const s of[-1,1]){const r=Te(new Qt(.09,10,8),t,s*.21,.04,mn-.06);r.scale.set(1,1.25,.6);const o=Te(new Qt(.03,6,5),"#ffffff",s*.21+.03,.08,mn-.01),a=Te(new Qt(.09,10,6),e,s*.36,-.12,mn-.14);a.scale.set(1.3,.7,.4),i.add(r,o,a)}const n=Te(new Hn(.06,.018,5,10,Math.PI),"#7c2d12",0,-.14,mn-.03);n.rotation.z=Math.PI,i.add(n)}function Zn(i,t=Ed[i]){const e=new at;e.kind=i;const n=new at,s=new at;s.position.y=ry;const r=Te(new Ps(.36,.28,6,14),t.top,0,.98,0);n.add(r);const o=[-.17,.17].map(f=>{const p=new at;p.add(Te(new Ps(.12,.2,4,8),t.bottom,0,-.2,0));const u=Te(new Qt(.15,10,8),i==="robot"?t.accent:"#3f3f46",0,-.4,.05);return u.scale.set(1,.6,1.35),p.add(u),p.position.set(f,.62,0),p}),a=[-1,1].map(f=>{const p=new at;return p.add(Te(new Ps(.1,.26,4,8),t.top,0,-.2,0)),p.add(Te(new Qt(.11,8,6),t.skin,0,-.42,0)),p.position.set(f*.44,1.18,0),p});if(i==="hanbok"){const f=Te(new It(.3,.55,.62,16),t.bottom,0,.62,0);n.add(f);const p=Te(new At(.08,.34,.05),t.accent,.1,.98,.37);p.rotation.z=.25,n.add(p);const u=["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7"];a.forEach(y=>{u.forEach((x,T)=>y.add(Te(new It(.112,.112,.055,10),x,0,-.08-T*.055,0)))});const m=Te(new Qt(mn,22,18),t.skin),_=Te(new Qt(mn+.03,22,14,0,Math.PI*2,0,Math.PI*.55),t.hair);_.rotation.x=-.25;const g=Te(new Qt(mn+.035,18,8,-Math.PI*.42,Math.PI*.84,Math.PI*.18,Math.PI*.18),t.hair),d=Te(new Ps(.1,.4,4,8),t.hair,0,-.35,-.55);d.rotation.x=.4;const M=Te(new At(.22,.1,.04),t.accent,0,-.62,-.66);s.add(m,_,g,d,M),mu(s)}else if(i==="robot"){const f=Te(new It(.38,.38,.12,16),t.accent,0,.88,0),p=Te(new At(.5,.45,.24),t.accent,0,1.05,-.42);n.add(f,p);const u=Te(new Qt(mn,22,18),t.skin),m=Te(new Qt(mn-.04,22,12,-Math.PI/2.4,Math.PI/1.2,Math.PI/3.4,Math.PI/3),t.hair);m.position.z=.08;const _=Td("#a5b4fc",{emissive:"#818cf8",emissiveIntensity:.9});for(const M of[-1,1]){const y=new oe(new Qt(.09,10,8),_);y.position.set(M*.2,.04,mn-.02),y.scale.set(1,1.3,.5),s.add(y)}const g=Te(new It(.03,.03,.4,6),"#71717a",0,mn+.15,0),d=Te(new Qt(.1,10,8),t.accent,0,mn+.38,0,{emissive:t.accent,emissiveIntensity:.6});d.name="bulb";for(const M of[-1,1])s.add(Te(new It(.12,.12,.1,12).rotateZ(Math.PI/2),t.accent,M*(mn+.02),0,0));s.add(u,m,g,d)}else{const f=Te(new It(.38,.4,.42,14),t.bottom,0,1,0),p=Te(new At(.46,.36,.3),"#b45309",0,1.02,-.44),u=Te(new At(.06,.8,.06),"#78350f",.1,1.05,.36);u.rotation.z=.6;const m=Te(new Hn(.28,.07,6,12,Math.PI*1.2),t.skin,0,.75,-.42);m.rotation.y=Math.PI/2,m.name="tail",n.add(f,p,u,m);const _=Te(new Qt(mn,22,18),t.skin);_.scale.set(1.06,.95,1);const g=Te(new Qt(.2,12,10),"#ffffff",0,-.16,mn-.12);g.scale.set(1.3,.8,.8);const d=Te(new Qt(.05,8,6),"#f472b6",0,-.09,mn+.02);for(const x of[-1,1]){const T=Te(new dn(.18,.32,4),t.skin,x*.36,mn-.02,0);T.rotation.z=-x*.35;const v=Te(new dn(.1,.2,4),"#fda4af",x*.36,mn-.04,.07);v.rotation.z=-x*.35,s.add(T,v)}const M=Te(new Qt(mn+.03,20,10,0,Math.PI*2,0,Math.PI*.32),t.top),y=Te(new It(.34,.34,.04,16,1,!1,-Math.PI/2,Math.PI),t.top,0,.44,.32);s.add(_,g,d,M,y),mu(s,"#1f1a17","#fecdd3")}n.add(s),e.head=s;const c=new at;c.add(n,...o,...a),e.add(c);const l=s.getObjectByName("bulb"),h=n.getObjectByName("tail");return e.animate=(f,p)=>{const u=Math.min(1,p.speed/9),m=7+p.speed*.5;let _=p.grounded?Math.sin(f*m)*.75*u:.4,g=-_*.8,d=_*.8,M=0,y=0,x=p.grounded?Math.abs(Math.sin(f*m))*.1*u:0,T=0;p.riding?(_=0,o[0].rotation.x=o[1].rotation.x=-.25,g=d=-1.1,x=Math.sin(f*18)*.015*Math.min(1,p.speed/10)):(o[0].rotation.x=_,o[1].rotation.x=-_),p.emote===1&&p.speed<.5?(d=Math.PI*.95,y=-.35+Math.sin(f*10)*.35):p.emote===2&&p.speed<.5?(T=f*5,g=Math.PI*.85+Math.sin(f*8)*.3,d=Math.PI*.85-Math.sin(f*8)*.3,x=Math.abs(Math.sin(f*8))*.25):p.speed<.3&&p.grounded&&!p.riding&&(s.rotation.y=Math.sin(f*.7)*.35,x=Math.sin(f*2.2)*.025),(p.speed>=.3||p.emote)&&(s.rotation.y*=.85),a[0].rotation.x=g,a[1].rotation.x=d,a[0].rotation.z=M,a[1].rotation.z=y,n.position.y=x,c.rotation.y=T,s.rotation.z=p.grounded?Math.sin(f*m*.5)*.05*u:0;const v=p.landed<.18?Math.sin(p.landed/.18*Math.PI)*.22:0,C=p.grounded?0:.08;e.scale.set(1+v*.6,1-v+C,1+v*.6),l&&l.scale.setScalar(1+Math.sin(f*5)*.15),h&&(h.rotation.z=Math.sin(f*3)*.3)},e}const Mi={max:30,accel:20,brake:42,drag:1.4,turn:2.3,radius:1.05,maxSlope:.9,reach:3.2};function oy(i,t,e,n=0){return{id:i,x:t,z:e,y:Zt(t,e),heading:n,speed:0,bumped:!1}}function ay(i,t,e,n){const s={...i,bumped:!1},r=Math.max(-1,Math.min(1,t.throttle));r>0?s.speed=s.speed<0?Hc(s.speed,0,Mi.brake*e):Math.min(Mi.max,s.speed+Mi.accel*r*e):r<0?s.speed=s.speed>0?Hc(s.speed,0,Mi.brake*e):Math.max(-7,s.speed+Mi.accel*.6*r*e):s.speed=Hc(s.speed,0,(Mi.drag+Math.abs(s.speed)*.05)*e*4);const o=Math.min(1,Math.abs(s.speed)/6)*Math.sign(s.speed);s.heading-=Math.max(-1,Math.min(1,t.steer))*Mi.turn*o*e;const a=Math.sin(s.heading)*s.speed*e,c=Math.cos(s.heading)*s.speed*e,l=(h,f)=>{if(yo(h,f,n,Mi.radius))return!1;const p=Math.hypot(h-s.x,f-s.z),u=Zt(h,f)-Zt(s.x,s.z);return!(p>0&&u/p>Mi.maxSlope)};return(a!==0||c!==0)&&(l(s.x+a,s.z+c)?(s.x+=a,s.z+=c):Math.abs(a)>Math.abs(c)*.35&&l(s.x+a,s.z)?(s.x+=a,s.speed*=.9):Math.abs(c)>Math.abs(a)*.35&&l(s.x,s.z+c)?(s.z+=c,s.speed*=.9):(s.speed*=-.25,s.bumped=!0)),s.y=Zt(s.x,s.z),s}function Hc(i,t,e){return i>t?Math.max(t,i-e):Math.min(t,i+e)}function cy(i,t,e,n=Mi.reach){let s=null,r=n;for(const o of i){const a=Math.hypot(o.x-t,o.z-e);a<r&&(s=o,r=a)}return s}function ly(i,t){const e=Math.cos(i.heading),n=-Math.sin(i.heading);return[[i.x+e*1.8,i.z+n*1.8],[i.x-e*1.8,i.z-n*1.8],[i.x-Math.sin(i.heading)*2.2,i.z-Math.cos(i.heading)*2.2]].find(([r,o])=>!yo(r,o,t))??[i.x,i.z]}const hy=[[-7,30,0],[-64,44,Math.PI/2],[44,-26,-Math.PI/2],[-10,560,Math.PI]],ho=30,fy=1.7;function uy(i,t,e=20261218){const n=Wa(e+101),s=[];for(let c=0;c<6;c++){const l=c/6*Math.PI*2+.3;s.push([Math.cos(l)*(wi-3),Math.sin(l)*(wi-3)])}for(const c of Pe){const[l,h]=c.door;s.push([l*.55,h*.55])}for(const c of[120,220,330])s.push([2.5,c]);for(const c of[.3,.55,.8])s.push([0,$t.z0+($t.z1-$t.z0)*c]);const r=Pe.find(c=>c.key==="map");s.push([r.door[0]-6,r.door[1]+6]);for(const c of i.lanes)for(const l of[.2,.5,.85])s.push([c.a[0]+(c.b[0]-c.a[0])*l+1.5,c.a[1]+(c.b[1]-c.a[1])*l+1.5]);s.push([an.x-6,an.z-2]),s.push([i.yard.x-6,i.yard.z+6]);const o=[],a=(c,l)=>o.every(h=>Math.hypot(h.x-c,h.z-l)>6);for(const[c,l]of s){if(o.length>=ho)break;for(let h=0;h<24;h++){const f=h===0?0:1+h*.4,p=n()*Math.PI*2,u=c+Math.cos(p)*f,m=l+Math.sin(p)*f;if(t(u,m)&&a(u,m)){o.push({x:u,z:m});break}}}for(let c=0;o.length<ho&&c<4e3;c++){const l=c%3===0,h=n()*Math.PI*2,f=l?40+n()*100:150+n()*260,p=(l?Rn.x:0)+Math.cos(h)*f,u=(l?Rn.z:0)+Math.sin(h)*f;vd(p,u)>6&&t(p,u)&&a(p,u)&&o.push({x:p,z:u})}return o}function dy(i,t,e,n){const s=[];return i.forEach((r,o)=>{!t.has(o)&&Math.hypot(r.x-e,r.z-n)<fy&&s.push(o)}),s}const gu=Pe.find(i=>i.key==="api"),_u=Pe.find(i=>i.key==="qa"),py=Pe.find(i=>i.key==="map"),my=py.door,Ad=[[-120,20],[140,110],[-40,390],[88,640],[-70,718]],Yn=[{key:"delivery",emoji:"📦",title:"타일 배달",start:[gu.door[0]+9,gu.door[1]-2],brief:"타일 공장에서 지도 타일 상자를 받아 언덕 위 전망대까지 배달해요. 스쿠터를 타면 빨라요!",stars:[40,60],limit:90},{key:"errors",emoji:"🧩",title:"꼬인 도형 찾기",start:[_u.door[0]+9,_u.door[1]+1],brief:"섬 곳곳에 숨은 주황색 꼬인 도형 5개를 찾아 고쳐 주세요. 미니맵에 가장 가까운 곳이 보여요.",stars:[150,260]},{key:"lanterns",emoji:"🏮",title:"청사초롱 켜기",start:[6,546],brief:"해가 지면 한옥 마을에 청사초롱 8개를 켜 주세요. 등 가까이 가면 켜져요.",stars:[60,100]}],gy=3,_y=2.6;function xy(i,t){return{key:i,startedAt:t,done:new Set}}function Rd(i,t){return i==="delivery"?[my]:i==="errors"?Ad:t.lanterns.map(e=>[e.x,e.z])}function vy(i,t){return t<=i.stars[0]?3:t<=i.stars[1]?2:1}function My(i,t,e,n,s){const r=Yn.find(l=>l.key===i.key),o=s-i.startedAt;if(r.limit&&o>r.limit)return{kind:"fail",key:i.key,reason:"시간이 다 됐어요"};const a=Rd(i.key,t);let c=!1;return a.forEach(([l,h],f)=>{!i.done.has(f)&&Math.hypot(l-e,h-n)<(i.key==="delivery"?5:_y)&&(i.done.add(f),c=!0)}),i.done.size>=a.length?{kind:"success",key:i.key,seconds:o,stars:vy(r,o)}:c?{kind:"progress",key:i.key,done:i.done.size,total:a.length}:null}function xu(i,t,e,n){let s=null,r=1/0;return Rd(i.key,t).forEach((o,a)=>{if(i.done.has(a))return;const c=Math.hypot(o[0]-e,o[1]-n);c<r&&(s=o,r=c)}),s}function yy(i,t){return Yn.find(e=>Math.hypot(e.start[0]-i,e.start[1]-t)<gy)??null}const ii=360;function Vc(i){const t=(i/ii%1+1)%1,e=-Math.cos(t*Math.PI*2),n=Math.min(1,Math.max(0,(e+.15)/.75)),s=Math.min(1,Math.max(0,(.1-e)/.35)),r=Math.max(0,1-Math.abs(e-.05)/.3);return{phase:t,sun:n,night:s,dusk:r}}const Sy=ii*.36;function by(i){const t=ii*.8,n=Math.floor(i/ii)*ii+t;return n>i?n:n+ii}function oi(i,t={}){return new Xe({color:i,...t})}function wn(i,t,e=!0){const n=new oe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function wy(i="#4f46e5"){const t=new at,e=oi(i),n=oi("#5eead4"),s=oi("#27272a"),r=wn(new At(.7,.18,2),e);r.position.y=.42;const o=wn(new At(.6,.04,1.5),s);o.position.set(0,.53,-.1);const a=wn(new It(.42,.42,.5,12,1,!0,-Math.PI/2,Math.PI).rotateZ(Math.PI/2),e);a.position.set(0,.36,-.85);const c=new at,l=wn(new It(.07,.08,1.4,8),e);l.position.y=.95,l.rotation.x=-.18;const h=wn(new It(.05,.05,1,8).rotateZ(Math.PI/2),s);h.position.set(0,1.62,.12);const f=oi("#fff7d6",{emissive:"#fff2b3",emissiveIntensity:.2}),p=wn(new Qt(.14,10,8),f,!1);p.position.set(0,1.25,.2);const u=wn(new At(.55,.35,.4),n);u.position.set(0,1.18,.4),c.add(l,h,p,u),c.position.z=.85;const m=new It(.3,.3,.2,14).rotateZ(Math.PI/2),_=[.85,-.85].map(d=>{const M=wn(m,s);M.position.set(0,.3,d);const y=wn(new It(.12,.12,.22,8).rotateZ(Math.PI/2),n);return M.add(y),M});c.add(_[0]),_[0].position.set(0,.3,0),t.add(r,o,a,c,_[1]);const g=new Fs(new ds({map:Bs(),color:"#fff1b8",transparent:!0,opacity:0,depthWrite:!1,blending:Ai}));return g.scale.setScalar(2.4),g.position.set(0,1.25,1.2),t.add(g),t.setSpeed=(d,M)=>{for(const y of _)y.rotation.x+=d*.05;c.rotation.y=-M*.35,t.rotation.z=-M*Math.min(1,Math.abs(d)/20)*.12},t.setHeadlight=d=>{f.emissiveIntensity=.2+d*1.5,g.material.opacity=d*.9},t}function Ey(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(54,50,6,64,64,64);e.addColorStop(0,"#fff3b0"),e.addColorStop(.6,"#f5c242"),e.addColorStop(1,"#b8860b"),t.fillStyle=e,t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#a16207",t.lineWidth=5,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.lineWidth=4,t.strokeRect(46,46,36,36),t.clearRect(50,50,28,28);for(const[s,r]of[[64,28],[100,64],[64,100],[28,64]])t.fillStyle="#b07d10",t.fillRect(s-5,r-5,10,10);const n=new kn(i);return n.colorSpace=Ve,n}function Ty(i){const t=Ey(),e=new Xe({map:t,alphaTest:.5,side:Ge,emissive:"#7a5600",emissiveIntensity:.35}),n=new gn(new cn(1.1,1.1),e,i.length);n.castShadow=!0;const s=new we,r=new fs,o=new N,a=new N,c=new N(0,1,0),l=i.map(p=>Zt(p.x,p.z)),h=new Map;let f=0;return{mesh:n,update(p,u){const m=p-f;f=p,i.forEach((_,g)=>{let d=1,M=0;if(u.has(g)){const y=h.get(g);y===void 0||y<=0?d=0:(h.set(g,y-m),d=y/.35,M=(1-d)*2.2)}r.setFromAxisAngle(c,p*2.4+g),s.compose(o.set(_.x,l[g]+1.1+Math.sin(p*2+g)*.15+M,_.z),r,a.setScalar(d)),n.setMatrixAt(g,s)}),n.instanceMatrix.needsUpdate=!0},pop(p){h.set(p,.35)}}}function Ay(){const i=new at,t=[];for(const e of Yn){const n=Zt(...e.start),s=new oe(new zr(1.6,2.2,32).rotateX(-Math.PI/2),new tn({color:"#facc15",transparent:!0,opacity:.85,depthWrite:!1}));s.position.set(e.start[0],n+.08,e.start[1]);const r=new Fs(new ds({map:Ry(e.emoji),transparent:!0,depthWrite:!1}));r.scale.set(2.2,2.2,1),r.position.set(e.start[0],n+3.2,e.start[1]);const o=new oe(new It(1.6,1.6,6,20,1,!0),new tn({color:"#fde68a",transparent:!0,opacity:.18,side:Ge,depthWrite:!1}));o.position.set(e.start[0],n+3,e.start[1]),s.add(o),o.position.set(0,3,0),i.add(s,r),t.push({key:e.key,ring:s,badge:r,y:n})}return i.update=(e,n)=>{for(const s of t){const r=n===null;s.ring.visible=s.badge.visible=r,s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.y=s.y+3.2+Math.sin(e*2)*.25}},i}function Ry(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#facc15",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,64);const n=new kn(t);return n.colorSpace=Ve,n}function Cy(){const i=new at,t=new oe(new dn(.7,1.4,4).rotateX(Math.PI),new tn({color:"#facc15"})),e=new oe(new It(.5,.5,30,10,1,!0),new tn({color:"#fde047",transparent:!0,opacity:.22,side:Ge,depthWrite:!1}));return e.position.y=15,i.add(t,e),i.place=(n,s,r,o)=>{if(i.visible=r,!r)return;const a=Zt(n,s);i.position.set(n,a+4+Math.sin(o*3)*.3,s),t.rotation.y=o*2,e.position.y=11},i}function Py(){const i=new at,t=oi("#f97316",{emissive:"#c2410c",emissiveIntensity:.5,flatShading:!0}),e=oi("#4f46e5",{emissive:"#312e81",emissiveIntensity:.4}),n=Ad.map(([s,r])=>{const o=Zt(s,r),a=wn(new It(.08,.1,1.4,6),oi("#71717a"));a.position.set(s,o+.7,r);const c=wn(new uh(.45,.16,60,8,2,3),t);c.position.set(s,o+2,r);const l=wn(new At(.8,.8,.8),e);return l.position.set(s,o+2,r),l.visible=!1,i.add(a,c,l),{knot:c,cube:l,y:o}});return i.update=(s,r,o)=>{n.forEach((a,c)=>{const l=r.has(c);a.knot.visible=!l,a.cube.visible=l,a.knot.rotation.set(s*1.7+c,s*2.3,0);const h=o&&!l?1.25+Math.sin(s*6)*.12:1;a.knot.scale.setScalar(h),a.cube.rotation.y=s*.8,a.knot.position.y=a.y+2+Math.sin(s*2+c)*.15})},i}function Iy(){const i=new at,t=wn(new At(.75,.55,.75),oi("#d6a565")),e=wn(new At(.77,.08,.2),oi("#4f46e5"));e.position.y=.24;const n=wn(new At(.5,.06,.5),oi("#a5b4fc"));return n.position.y=.31,i.add(t,e,n),i}function Ly(){const i=new at,t=Bs(),e=[],n=[];for(let s=60;s<$t.z0-4;s+=34)for(const r of[-1,1]){const o=r*8.2,a=Zt(o,s),c=wn(new It(.09,.12,4,6),oi("#3f3f46"));c.position.set(o,a+2,s);const l=oi("#fef3c7",{emissive:"#ffd27a",emissiveIntensity:0});e.push(l);const h=wn(new Qt(.32,10,8),l,!1);h.position.set(o,a+4.1,s);const f=new Fs(new ds({map:t,color:"#ffd27a",transparent:!0,opacity:0,depthWrite:!1,blending:Ai}));f.scale.setScalar(5),f.position.copy(h.position),n.push(f),i.add(c,h,f)}return i.setNight=s=>{e.forEach(r=>r.emissiveIntensity=s*1.8),n.forEach(r=>r.material.opacity=s*.75)},i}const vu=[0,-8],Dy=[18,384],fo=[[-120,320],[-80,260],[-40,360],[-20,240],[20,300],[60,340],[100,280]],Uy=[-100,468],Ny=[-100,447],Gc=[-60,649],br=[0,1,2,3,4,5].map(i=>[-76+i*3,640]),zy=[-68,631.5],wa=[-55,634],Vl=[2.5,450],Fy=[30,di+12.5],Oy=[30,di+15.5],By=[bn.x,412],ky=[bn.x,bn.z1+5],es=[[-12,589],[-7,580],[8,580],[9,599],[-2,600]],Gl=[-9,594.5],Cd=[-22,768],gr=[62,784],Hy=[$t.x,470],Na=[0,586],wr=[0,545],Vi=[{key:"creation",no:0,emoji:"✨",title:"처음 이레",motif:"창세기 1장",time:"night",start:vu,intro:"아무것도 없는 깜깜한 밤. 분수 앞에서 E를 일곱 번 눌러 하루씩 채워 보세요.",outro:"보기에 참 좋았어요. 일곱째 날에는 모두 쉬었어요.",steps:[{targets:[0,1,2,3,4,5,6].map(()=>vu),reach:3,act:"✨ 다음 날",hint:"분수 앞에서 하루씩 채워요",each:"create",effect:"rest"}]},{key:"noah",no:1,emoji:"🌈",title:"노아의 방주",motif:"창세기 6~9장",time:"any",start:Dy,intro:"하늘이 어두워지고 비가 오기 시작해요. 섬 곳곳의 동물을 한 쌍씩 찾아 서쪽 바닷가의 큰 배로 데려가요.",outro:"비가 그치고 하늘에 무지개가 떴어요. 다시는 물로 땅을 덮지 않겠다는 약속이에요.",steps:[{targets:fo,reach:3.5,hint:"동물을 한 쌍씩 찾아요",each:"gather"},{targets:[Ny],reach:4,act:"🚪 방주에 태우기",hint:"서쪽 바닷가의 방주로 데려가요",effect:"rainbow"}]},{key:"sea",no:2,emoji:"🌊",title:"홍해를 건너다",motif:"출애굽기 14장",time:"any",start:[bn.x,394],intro:"앞은 바다, 뒤로는 쫓아오는 사람들. 바닷가 끝에서 지팡이를 높이 들어 보세요.",outro:"모두 마른 땅을 밟고 건넜어요. 뒤에서 바다가 다시 닫혀요.",steps:[{targets:[By],reach:3,act:"🪄 지팡이 들기",hint:"바닷가 끝에서 지팡이를 들어요",effect:"sea-open"},{targets:[ky],reach:4,hint:"갈라진 바닷길로 건너편 마을까지",effect:"sea-close"}]},{key:"cana",no:3,emoji:"🫙",title:"가나의 혼인잔치",motif:"요한복음 2장",time:"any",start:[-52,645],intro:"연못가에서 혼례 잔치가 한창인데 마실 것이 떨어졌어요. 연못에서 물을 길어 돌항아리 여섯 개를 채워요.",outro:'잔치를 맡은 이가 놀라요. "가장 좋은 것을 이제야 내놓다니!"',steps:[{targets:[Gc],reach:2.6,act:"🪣 물 긷기",hint:"연못에서 물을 길어요",effect:"draw"},{targets:br.slice(0,2),reach:1.9,act:"🫙 물 붓기",hint:"항아리에 물을 부어요",each:"pour"},{targets:[Gc],reach:2.6,act:"🪣 물 긷기",hint:"연못에서 물을 더 길어요",effect:"draw"},{targets:br.slice(2,4),reach:1.9,act:"🫙 물 붓기",hint:"항아리에 물을 부어요",each:"pour"},{targets:[Gc],reach:2.6,act:"🪣 물 긷기",hint:"마지막으로 물을 길어요",effect:"draw"},{targets:br.slice(4,6),reach:1.9,act:"🫙 물 붓기",hint:"항아리를 가득 채워요",each:"pour",effect:"wine"},{targets:[wa],reach:2.8,act:"🍷 맛보게 하기",hint:"잔치를 맡은 이에게 한 잔 떠다 줘요",effect:"wedding"}]},{key:"bread",no:4,emoji:"🍞",title:"오병이어",motif:"요한복음 6장",time:"any",start:[-6,584],intro:"마당에 배고픈 이웃이 가득해요. 꼬마 별이가 도시락을 내밀어요. 떡 다섯 개와 물고기 두 마리.",outro:"모두 배불리 먹고도 열두 바구니가 남았어요.",steps:[{targets:es,reach:2.6,act:"🍞 나누기",hint:"돗자리마다 떡과 물고기를 나눠요",each:"share"},{targets:[Gl],reach:3,act:"🧺 남은 것 모으기",hint:"별이에게 돌아가 남은 것을 모아요",effect:"baskets"}]},{key:"samaritan",no:5,emoji:"🫏",title:"선한 사마리아인",motif:"누가복음 10장",time:"dusk",start:[-8,386],intro:"해 질 녘 돌다리 위에 다친 나그네가 쓰러져 있어요. 먼저 지나간 두 사람은 못 본 척 건너갔어요. 나귀와 함께 가 볼까요?",outro:'주막 주인에게 엽전 두 닢을 맡겼어요. "모자라면 돌아올 때 더 갚을게요."',steps:[{targets:[Vl],reach:2.8,act:"🩹 상처 싸매기",hint:"돌다리 위 나그네에게 가요",effect:"bandage"},{targets:[Vl],reach:2.8,act:"🫏 나귀에 태우기",hint:"나그네를 나귀에 태워요",effect:"mount"},{targets:[Fy],reach:2.8,act:"🪙 주막에 맡기기",hint:"천천히 걸어 대문 안 주막까지",effect:"inn"}]},{key:"sheep",no:6,emoji:"🐑",title:"잃은 양 한 마리",motif:"누가복음 15장",time:"night",start:[-7,744],intro:"우리에 양이 아흔아홉 마리. 한 마리가 보이지 않아요. 등불을 들고 울음소리를 따라가 보세요.",outro:"한 마리를 찾았어요. 온 마을이 함께 기뻐해요.",steps:[{targets:[gr],reach:3,hidden:!0,hint:"메에 소리가 커지는 쪽으로",effect:"carry"},{targets:[Cd],reach:4.5,hint:"양을 안고 우리로 돌아가요",effect:"fold"}]},{key:"home",no:7,emoji:"🏮",title:"돌아온 아들",motif:"누가복음 15장",time:"before-dawn",start:[-3,300],intro:"멀리 떠났던 아들이 집으로 돌아가요. 무슨 말을 해야 할지 몰라 걸음이 무거워요.",outro:"아버지는 아무것도 묻지 않고 잔치를 열었어요.",steps:[{targets:[Hy],reach:6,hint:"돌다리를 건너 집으로",effect:"father-run"},{targets:["father"],reach:2.6,hint:"아버지가 달려와요",effect:"embrace"},{targets:[Na],reach:4,hint:"아버지와 함께 마당으로",effect:"feast"}]}],Vy=[14.6,598],_r=[13,592.4],Ea=[[15.1,1.5,590.6],[11.2,3,591.2],[13.2,4.6,593.6]],ur=[26,602.4],Is=[[12.5,602.6],[16,602.9],[19.5,602.6],[31.5,602.8]],Wl=[-127.5,668],ss=[-240,668],Xl=[-172,668],so=[163,668],Gy=[235,668],bh=[[410,671.5],[420,664.5],[430,671.5]],Pd=[436,668],ro=[72,680],Si=[{key:"zacchaeus",no:9,emoji:"🌳",title:"삭개오",motif:"누가복음 19장",time:"dusk",extra:!0,start:[15,578],intro:"귀한 손님이 등불 행렬과 함께 마을을 지나간대요. 키 작은 삭개오도 꼭 보고 싶어요.",outro:"가진 것을 나누고, 속여 받은 것은 네 배로 갚았어요. 온 집에 웃음이 돌아왔어요.",steps:[{targets:[Vy],reach:2.4,hint:"구경꾼들 뒤로 가 봐요",effect:"blocked"},{targets:[_r,_r,_r],reach:4,act:"🌳 가지 딛고 오르기",hint:"느티나무에 올라가요",each:"climb",effect:"see"},{targets:[_r],reach:4,act:"👇 내려가기",hint:"행렬이 나무 아래 멈췄어요",effect:"down"},{targets:[ur],reach:2.8,act:"🚪 집으로 모시기",hint:"손님을 집으로 모셔요",effect:"welcome"},{targets:Is,reach:2,act:"🪙 네 배로 갚기",hint:"이웃에게 엽전을 돌려줘요",each:"repay",effect:"fourfold"}]},{key:"water",no:10,emoji:"🌊",title:"물 위를 걷다",motif:"마태복음 14장",time:"night",extra:!0,start:[-116,668],intro:"바람 부는 밤, 배를 타고 호수로 나가요. 저 멀리 물 위에 빛이 보여요.",outro:"바람이 멎고 물결이 잔잔해졌어요. 모두 무사히 뭍으로 돌아왔어요.",steps:[{targets:[Wl],reach:3,act:"⛵ 배에 타기",hint:"서쪽 바닷가의 배로 가요",effect:"sail"},{targets:[ss],reach:4,hint:"불빛을 바라보며 물 위를 걸어요",effect:"calm",zone:"water"},{targets:[Xl],reach:5,act:"⛵ 배에 오르기",hint:"바람이 멎었어요. 함께 배로 돌아가요",effect:"ashore",zone:"water"}]},{key:"jonah",no:11,emoji:"🐋",title:"요나와 큰 물고기",motif:"요나 1~3장",time:"any",extra:!0,start:[150,668],intro:"가라는 곳 말고 반대쪽으로 가는 배를 탔어요. 그런데 하늘이 심상치 않아요.",outro:"도시 사람들이 귀를 기울이고 마음을 돌이켰어요. 멀리 돌아왔지만 늦지 않았어요.",steps:[{targets:[so],reach:3,act:"⛵ 배에 타기",hint:"동쪽 바닷가의 배로 가요",effect:"storm"},{targets:[Gy],reach:2.6,act:"🐋 물고기 입속으로",hint:"폭풍이 몰아쳐요! 뱃머리로 가요",effect:"swallow",zone:"ship"},{targets:bh,reach:2.4,act:"🏮 등불 켜기",hint:"깜깜한 뱃속, 하루에 하나씩 등불을 켜요",each:"lamp",effect:"three-days",zone:"belly"},{targets:[Pd],reach:2.8,act:"🙏 마음 돌이키기",hint:"가장 안쪽 빛으로 가요",effect:"spit",zone:"belly"},{targets:[ro],reach:4,hint:"이번에는 가라는 도시로 걸어가요",effect:"city"}]}],wh=[...Vi,...Si],Wy=3;function Qi(i){return i.extra?"덧붙인 이야기":i.no===0?"여는 장":`${i.no}장`}function $n(i){return wh.find(t=>t.key===i)}function Eh(i,t){if(Si.some(n=>n.key===i))return!0;const e=Vi.findIndex(n=>n.key===i);return Vi.slice(0,e).every(n=>t.includes(n.key))}function ql(i){var t;return((t=Vi.find(e=>!i.includes(e.key)))==null?void 0:t.key)??null}function ma(i){const t=s=>{const r=s.filter(o=>Eh(o.key,i)&&!i.includes(o.key));return(r.length?r:s).map(o=>o.key)},e=Si.some(s=>!i.includes(s.key)),n=!e&&ql(i)===null;return new Set([...t(Vi),...e||n?t(Si):[]])}function Xy(i,t,e){return wh.find(n=>Eh(n.key,e)&&Math.hypot(n.start[0]-i,n.start[1]-t)<Wy)??null}function qy(i,t){return{key:i,startedAt:t,step:0,done:new Set}}function xr(i){return $n(i.key).steps[i.step]}function $y(i,t,e,n,s){const r=$n(i.key),o=r.steps[i.step];if(o.act&&!s.act)return null;let a=!1,c;if(o.targets.forEach((f,p)=>{if(a&&o.act||i.done.has(p))return;const u=f==="father"?s.father:f;u&&Math.hypot(u[0]-t,u[1]-e)<o.reach&&(i.done.add(p),a=!0,c=f==="father"?void 0:f)}),!a)return null;const l=o.targets.length;if(i.done.size<l)return{kind:"step",key:i.key,step:i.step,effect:o.each,done:i.done.size,total:l,at:c};if(i.step===r.steps.length-1)return{kind:"done",key:i.key,seconds:n-i.startedAt,effect:o.effect??o.each,at:c};const h={kind:"step",key:i.key,step:i.step,effect:o.effect??o.each,done:l,total:l,at:c};return i.step+=1,i.done=new Set,h}function Mu(i,t,e){const n=xr(i);let s=null,r=1/0;return n.targets.forEach((o,a)=>{if(i.done.has(a)||o==="father")return;const c=t===void 0||e===void 0?a:Math.hypot(o[0]-t,o[1]-e);c<r&&(s=o,r=c)}),s}function Yy(i,t,e){const n=xr(i);return n.act&&n.targets.some((r,o)=>!i.done.has(o)&&r!=="father"&&Math.hypot(r[0]-t,r[1]-e)<n.reach)?n.act:null}function yu(i){return Math.min(1,Math.max(0,1-i/120))}const Zy=11;function Su(i,t,e,n=Zy){const s=t[0]-i[0],r=t[1]-i[1],o=Math.hypot(s,r),a=1.6;if(o<=a)return i;const c=Math.min(o-a,n*e);return[i[0]+s/o*c,i[1]+r/o*c]}function bu(i,t,e=2.4){const n=[];let s=t;for(const r of i){const o=r[0]-s[0],a=r[1]-s[1],c=Math.hypot(o,a),l=c>e?[s[0]+o/c*e,s[1]+a/c*e]:r;n.push(l),s=l}return n}function ga(i,t,e){const s=Math.floor(i/e)*e+t*e;return s>i?s:s+e}function Ta(i,t){return Math.atan2(i[0]-t[0],i[1]-t[1])}function jy(i,t,e){const n=i-Ta(t,e);return Math.abs(Math.atan2(Math.sin(n),Math.cos(n)))}const Id=.78;function Ky(i,t,e,n=Id){const s=t>n?i+e/3.2:i-e/1.6;return Math.min(1,Math.max(0,s))}function Jy(i){const t=(i%8-4)/2.2;return t<=0||t>=1?0:(Math.floor(i/8)%2?-1:1)*.6*Math.sin(Math.PI*t)}function Et(i,t={}){return new Xe({color:i,...t})}function rt(i,t,e=!0){const n=new oe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}const So=i=>i*i*(3-2*i);function Qy(){const i=new at,t=bn.z1-bn.z0+8,e=(bn.z0+bn.z1)/2,n=rt(new cn(bn.half*2+1.5,t).rotateX(-Math.PI/2),Et("#cdb98f"),!1);n.position.set(bn.x,xd+.02,e);for(let u=0;u<18;u++){const m=rt(new cn(bn.half*2,.5).rotateX(-Math.PI/2),Et("#b59f74"),!1);m.position.set(0,.01,-t/2+(u+.5)*(t/18)),n.add(m)}const s=7,r=new Lr({color:"#1f6fae",transparent:!0,opacity:.82,shininess:90,specular:"#bfe6ff"}),o=new Lr({color:"#4fa3d9",transparent:!0,opacity:.85,shininess:60}),a=[-1,1].map(u=>{const m=new at,_=rt(new At(3,s,t).translate(0,s/2,0),r,!1),g=rt(new At(3.1,.25,t).translate(0,s,0),o,!1),d=rt(new At(.35,.4,t).translate(-u*1.45,s+.05,0),Et("#f0f9ff"),!1);return m.add(d),m.add(_,g),m.position.set(bn.x+u*(bn.half+1.6),Fe,e),m}),c=Et("#f59e0b"),l=Array.from({length:12},(u,m)=>{const _=rt(new dn(.35,1.1,6).rotateX(Math.PI/2),m%3?c:Et("#f472b6"),!1);return a[m%2].add(_),{f:_,z:-t/2+m*37%100/100*t,y:1.5+m%4*1.2,speed:2+m%5}});i.add(n,...a);let h=0,f=0;const p=()=>{const u=So(f);for(const m of a)m.scale.y=Math.max(.001,u);n.scale.x=Math.max(.001,u),i.visible=f>.002};return p(),i.setOpen=u=>h=u?1:0,i.update=(u,m)=>{if(f!==h&&(f=h>f?Math.min(1,f+m/2.4):Math.max(0,f-m/1.6),p()),!!i.visible)for(const _ of l)_.z+=_.speed*m,_.z>t/2&&(_.z=-t/2),_.f.position.set(Math.sin(u+_.y)*.6,_.y,_.z)},i}function Ld(){const i=new at,t=rt(new It(.42,.3,.4,12,1,!0),Et("#a16207",{side:Ge}));t.position.y=.2;const e=rt(new Hn(.42,.05,6,16).rotateX(Math.PI/2),Et("#854d0e"));e.position.y=.4;const n=rt(new Qt(.36,10,6,0,Math.PI*2,0,Math.PI/2),Et("#fef3c7"));return n.position.y=.3,n.scale.y=.5,i.add(t,e,n),i}function t1(){const i=Ld();return i.scale.setScalar(.8),i}function e1(){const i=new at,t=[],e=[];es.forEach(([r,o],a)=>{const c=Zt(r,o),l=rt(new At(3.4,.06,2.4),Et("#e3cf98"));l.position.set(r,c+.03,o);const h=rt(new At(3.5,.05,2.5),Et("#b45309"),!1);h.position.set(r,c+.01,o),i.add(h,l);for(const g of[-1,1]){const d=Bn[(a*2+(g>0?1:0))%Bn.length],M=Zn(d.kind,d.palette);M.scale.setScalar(.85),M.position.set(r+g*1.05,c-.25,o),M.rotation.y=g>0?-Math.PI/2:Math.PI/2,i.add(M),e.push({c:M,i:a})}const f=new at,p=rt(new It(.45,.45,.06,14),Et("#fafaf9")),u=rt(new At(.5,.16,.3),Et("#f5f5f4"));u.position.y=.11;const m=rt(new It(.4,.4,.05,14),Et("#e7e5e4"));m.position.set(.7,0,.2);const _=rt(new dn(.15,.6,6).rotateZ(Math.PI/2),Et("#d97706"));_.position.set(.7,.1,.2),f.add(p,u,m,_),f.position.set(r-.2,c+.08,o),f.visible=!1,i.add(f),t.push(f)});const n=new at;for(let r=0;r<12;r++){const o=Math.PI*.15+r/11*Math.PI*.7,a=Ld(),c=Gl[0]-3.2*Math.cos(o)-1.5,l=Gl[1]-3.2*Math.sin(o)+1.5;a.position.set(c,Zt(c,l),l),n.add(a)}n.visible=!1,i.add(n);const s=new Set;return i.setShared=(r,o)=>{t[r].visible=o,o?s.add(r):s.delete(r)},i.setBaskets=r=>n.visible=r,i.update=r=>{e.forEach(({c:o,i:a},c)=>o.animate(r+c*.9,{speed:0,grounded:!0,emote:s.has(a)&&Math.sin(r*.7+c)>.6?1:0,riding:!1,landed:9}))},i}function wu(){const i=new at,t=Et("#f5f5f4"),e=Et("#3f3f46");for(const[s,r,o,a]of[[0,.75,0,.55],[.3,.8,.3,.38],[-.3,.8,.3,.38],[.28,.78,-.32,.38],[-.28,.78,-.32,.38],[0,1.08,0,.4]]){const c=rt(new Qt(a,10,8),t);c.position.set(s,r,o),i.add(c)}const n=rt(new Qt(.26,10,8),e);n.position.set(0,.95,.62),n.scale.set(.9,1,1.2);for(const s of[-1,1]){const r=rt(new Qt(.1,6,4),e);r.position.set(s*.24,1.02,.56),r.scale.set(1.6,.6,.8),i.add(r)}for(const[s,r]of[[.25,.3],[-.25,.3],[.25,-.3],[-.25,-.3]]){const o=rt(new It(.07,.07,.45,6),e);o.position.set(s,.22,r),i.add(o)}return i.add(n),i}function n1(){const i=new at,[t,e]=Cd,n=Zt(t,e),s=Et("#8b5e34"),r=6.5;for(let c=0;c<18;c++){const l=c/18*Math.PI*2;if(c===16)continue;const h=t+Math.cos(l)*r,f=e+Math.sin(l)*r,p=rt(new It(.12,.14,1.4,6),s);if(p.position.set(h,Zt(h,f)+.7,f),i.add(p),c===15)continue;const u=(c+1)%18/18*Math.PI*2,m=t+Math.cos(u)*r,_=e+Math.sin(u)*r;for(const g of[.55,1.05]){const d=rt(new At(.08,.1,Math.hypot(m-h,_-f)),s);d.position.set((h+m)/2,(Zt(h,f)+Zt(m,_))/2+g,(f+_)/2),d.lookAt(m,d.position.y,_),i.add(d)}}const o=[];for(let c=0;c<14;c++){const l=wu(),h=c*2.4,f=1.2+c%4*1.1;l.position.set(t+Math.cos(h)*f,n,e+Math.sin(h)*f),l.rotation.y=h*1.7,l.scale.setScalar(.85+c%3*.08),i.add(l),o.push(l)}const a=wu();return i.add(a),i.lost=a,i.setLostAt=c=>{a.parent!==i&&i.add(a),a.scale.setScalar(1),a.rotation.set(0,c==="hill"?2.2:.4,0);const[l,h]=c==="hill"?gr:[t+2.2,e-1.5];a.position.set(l,Zt(l,h),h)},i.setLostAt("hill"),i.update=c=>{o.forEach((l,h)=>{l.position.y=n+Math.max(0,Math.sin(c*2+h))*.05,l.children[l.children.length-1].position.y=.95-Math.max(0,Math.sin(c*.8+h*1.3))*.35}),a.parent===i&&(a.rotation.z=Math.sin(c*6)*.04)},i}function Th(){const i=new at,t=rt(new It(.03,.03,.9,5),Et("#6b4a32"),!1);t.rotation.z=Math.PI/2.6,t.position.set(.25,.3,0);const e=rt(new It(.2,.2,.4,10),Et("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.2}),!1);e.position.set(.6,.05,0);const n=rt(new It(.205,.205,.12,10),Et("#2563eb",{emissive:"#1d4ed8",emissiveIntensity:.6}),!1);return n.position.set(.6,.18,0),i.add(t,e,n),i}function i1(){const i=Zn("hanbok",{top:"#f8fafc",bottom:"#e2e8f0",accent:"#78716c",skin:"#f3d2b5",hair:"#a8a29e"}),t=new at,e=new Xe({color:"#18181b",transparent:!0,opacity:.88}),n=new oe(new It(1,1,.03,24),e);n.position.y=.36;const s=new oe(new It(.3,.36,.55,16),e);return s.position.y=.66,t.add(n,s),i.head.add(t),i.position.set(wr[0],Zt(...wr),wr[1]),i.rotation.y=Math.PI,i}function s1(){const i=new at,[t,e]=Na,n=Zt(t,e),s=rt(new At(7,.18,2),Et("#9a3412"));s.position.set(t,n+.55,e+4),i.add(s);for(const[a,c]of[[-3.2,-.8],[3.2,-.8],[-3.2,.8],[3.2,.8]]){const l=rt(new At(.2,.5,.2),Et("#7c2d12"));l.position.set(t+a,n+.25,e+4+c),i.add(l)}const r=["#fef3c7","#fecaca","#bbf7d0","#fde68a","#e0e7ff","#fed7aa"];for(let a=0;a<12;a++){const c=rt(new Qt(.28,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),Et("#fafaf9",{side:Ge}));c.position.set(t-3+a%6*1.2,n+.92,e+4+(a<6?-.45:.45));const l=rt(new Qt(.22,8,6),Et(r[a%r.length]));l.scale.y=.45,l.position.copy(c.position).add(new N(0,-.04,0)),i.add(c,l)}const o=rt(new It(.02,.02,9,4).rotateZ(Math.PI/2),Et("#57534e"),!1);o.position.set(t,n+3.6,e+4),i.add(o);for(let a=0;a<7;a++){const c=rt(new Qt(.25,10,8),Et("#dc2626",{emissive:"#f97316",emissiveIntensity:1}),!1);c.scale.y=1.3,c.position.set(t-3.6+a*1.2,n+3.25,e+4),i.add(c)}return i.visible=!1,i}function r1(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#7c3aed",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,64);const n=new kn(t);return n.colorSpace=Ve,n}function o1(){const i=new at,t=Vi.map(e=>{const n=Zt(...e.start),s=new oe(new zr(1.6,2.2,32).rotateX(-Math.PI/2),new tn({color:"#a78bfa",transparent:!0,opacity:.9,depthWrite:!1}));s.position.set(e.start[0],n+.08,e.start[1]);const r=new oe(new It(1.6,1.6,8,20,1,!0),new tn({color:"#c4b5fd",transparent:!0,opacity:.2,side:Ge,depthWrite:!1}));r.position.y=4,s.add(r);const o=new Fs(new ds({map:r1(e.emoji),transparent:!0,depthWrite:!1}));return o.scale.set(2.4,2.4,1),i.add(s,o),{key:e.key,ring:s,badge:o,x:e.start[0],z:e.start[1],y:n}});return i.update=(e,n)=>{for(const s of t){const r=n.has(s.key);s.ring.visible=s.badge.visible=r,r&&(s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.set(s.x,s.y+3.4+Math.sin(e*2)*.25,s.z))}},i}const Dd=["cow","sheep","deer","rabbit","dog","hen","duck"],a1={sheep:"양",cow:"소",hen:"닭",rabbit:"토끼",deer:"사슴",duck:"오리",dog:"강아지",donkey:"나귀"},Eu=new Map;function za(i){let t=Eu.get(i);return t||(t=new Xe({color:i}),Eu.set(i,t)),t}function nn(i,t,e,n,s,r=1,o=1,a=1){const c=new oe(new Qt(i,12,9),za(t));return c.position.set(e,n,s),c.scale.set(r,o,a),c.castShadow=!0,c}function eo(i,t,e,n,s,r){const o=new oe(new It(i,i,t,6),za(e));return o.position.set(n,s,r),o.castShadow=!0,o}const c1={sheep:{body:"#f5f5f4",head:"#3f3f46",leg:"#3f3f46",size:1},cow:{body:"#fafaf9",head:"#fafaf9",leg:"#57534e",size:1.25},hen:{body:"#fafaf9",head:"#fafaf9",leg:"#f59e0b",size:.6,bird:!0},rabbit:{body:"#e7e5e4",head:"#e7e5e4",leg:"#d6d3d1",size:.6},deer:{body:"#b45309",head:"#b45309",leg:"#78350f",size:1.05},duck:{body:"#fde047",head:"#fde047",leg:"#f97316",size:.6,bird:!0},dog:{body:"#d6a76c",head:"#d6a76c",leg:"#b07d45",size:.8},donkey:{body:"#a8a29e",head:"#a8a29e",leg:"#57534e",size:1.2}};function Fa(i){const t=new at;t.kind=i;const e=c1[i],n=new at,s=new at,r=[];if(e.bird){n.add(nn(.42,e.body,0,.62,0,1,.9,1.15)),n.add(nn(.2,e.body,0,.75,-.42,.8,1.1,1)),s.add(nn(.26,e.head,0,0,0));const a=new oe(new dn(.09,.24,6).rotateX(Math.PI/2),za(i==="duck"?"#f97316":"#f59e0b"));a.position.set(0,-.03,.27),i==="duck"&&a.scale.set(1.8,.6,1),s.add(a),i==="hen"&&s.add(nn(.08,"#dc2626",0,.24,.02,.8,1.2,1.6)),s.position.set(0,1.08,.3);for(const c of[-.15,.15])r.push(eo(.04,.35,e.leg,c,.18,0))}else{n.add(nn(.55,e.body,0,.78,0,.95,.85,1.3)),s.add(nn(.36,e.head,0,0,0)),s.position.set(0,1.12,.68);for(const[a,c]of[[.28,.38],[-.28,.38],[.28,-.38],[-.28,-.38]])r.push(eo(.08,.5,e.leg,a,.25,c));if(i==="sheep"){for(const[a,c,l]of[[.3,.85,.3],[-.3,.85,.3],[.3,.85,-.32],[-.3,.85,-.32],[0,1.1,0]])n.add(nn(.38,"#f5f5f4",a,c,l));s.add(nn(.12,"#3f3f46",.27,.06,-.05,1.6,.6,.8),nn(.12,"#3f3f46",-.27,.06,-.05,1.6,.6,.8))}if(i==="cow"){n.add(nn(.22,"#292524",.36,.92,.1,.5,1,1.2),nn(.2,"#292524",-.3,.8,-.3,.5,1,1)),s.add(nn(.2,"#fda4af",0,-.12,.28,1.3,.8,.8));for(const a of[-1,1]){const c=new oe(new dn(.06,.22,6),za("#fef3c7"));c.position.set(a*.22,.32,-.05),c.rotation.z=-a*.5,s.add(c)}}if(i==="rabbit"){for(const a of[-1,1])s.add(nn(.09,"#e7e5e4",a*.12,.42,-.05,.9,3.2,.7));n.add(nn(.14,"#fafaf9",0,.85,-.68))}if(i==="deer"){for(const a of[-1,1]){const c=eo(.03,.45,"#78350f",a*.18,.45,-.05);c.rotation.z=-a*.35;const l=eo(.025,.2,"#78350f",a*.3,.6,.05);l.rotation.x=.6,s.add(c,l)}for(const[a,c]of[[.25,.1],[-.2,-.2],[.1,-.4],[-.3,.25]])n.add(nn(.06,"#fef3c7",a,1.18,c))}if(i==="dog"){for(const c of[-1,1])s.add(nn(.12,"#92400e",c*.3,.02,-.02,.6,1.5,.9));s.add(nn(.08,"#18181b",0,-.02,.36));const a=eo(.05,.4,e.body,0,1.05,-.75);a.rotation.x=-.6,n.add(a)}if(i==="donkey"){for(const a of[-1,1])s.add(nn(.08,"#78716c",a*.14,.45,-.08,.9,3,.7));s.add(nn(.2,"#d6d3d1",0,-.1,.3,1.1,.8,.9)),n.add(nn(.12,"#44403c",0,1.25,.25,.6,.8,2.6))}if(i!=="sheep")for(const a of[-1,1])s.add(nn(.05,"#18181b",a*.16,.08,.3))}if(e.bird)for(const a of[-1,1])s.add(nn(.04,"#18181b",a*.13,.06,.2));n.add(s),t.add(n,...r),t.scale.setScalar(e.size);const o=Math.random()*6;return t.animate=(a,c)=>{const l=Math.min(1,c);n.position.y=Math.abs(Math.sin(a*9+o))*.08*l+Math.sin(a*1.5+o)*.015,s.rotation.x=Math.sin(a*.9+o)*.12*(1-l),r.forEach((h,f)=>h.rotation.x=Math.sin(a*9+o+(f%2?Math.PI:0)+(f>1?Math.PI:0))*.5*l)},t}function l1(i){const t=new at;return t.animals=[Fa(i),Fa(i)],t.animals[0].position.x=-.65,t.animals[1].position.set(.65,0,-.35),t.add(...t.animals),t}const vr=(i,t,e=0,n=0)=>i.animate(t,{speed:n,grounded:!0,emote:e,riding:!1,landed:9});function Aa(i,t){const e=new Fs(new ds({map:Bs(),color:i,transparent:!0,depthWrite:!1,blending:Ai}));return e.scale.set(t,t,1),e}function h1(i,t,e){const n=document.createElement("canvas");n.width=128,n.height=256;const s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,128,256),s.strokeStyle="#b91c1c",s.lineWidth=12,s.strokeRect(6,6,116,244),s.fillStyle=e,s.font='bold 76px "Pretendard", "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",[...i].forEach((o,a,c)=>s.fillText(o,64,128+(a-(c.length-1)/2)*92));const r=new kn(n);return r.colorSpace=Ve,r}function f1(){const i=new at,t=Zt(0,0),e=[],n=()=>{const U=new at;return U.visible=!1,e.push(U),i.add(U),U},s=(U,z,k,G,H,Y=1)=>(z.position.set(k,G,H),z.userData.s=Y,z.scale.setScalar(Y),U.add(z),z),r=n(),o=new at;o.add(Aa("#fff7d6",9),rt(new Qt(.55,16,12),new tn({color:"#fffbeb"}),!1)),s(r,o,0,t+9,0);const a=n(),c=new at;for(let U=0;U<4;U++){const z=U/4*Math.PI*2+.4,k=new at;for(const[G,H,Y,X]of[[0,0,0,1.3],[1.2,-.2,.2,.95],[-1.2,-.25,-.1,.9],[.3,.5,-.4,.85]]){const st=rt(new Qt(X,12,9),Et("#ffffff",{emissive:"#e0f2fe",emissiveIntensity:.35}),!1);st.position.set(G,H,Y),k.add(st)}k.position.set(Math.cos(z)*9,0,Math.sin(z)*9),c.add(k)}s(a,c,0,t+12.5,0);const l=rt(new It(.25,1.3,3.6,18,1,!0),new Xe({color:"#7dd3fc",transparent:!0,opacity:.55,side:Ge,depthWrite:!1}),!1);s(a,l,0,t+2.6,0);const h=n(),f=Pe.map(U=>Math.atan2(U.door[1],U.door[0])),p=U=>f.some(z=>Math.abs(Math.atan2(Math.sin(U-z),Math.cos(U-z)))<.22)||Math.abs(Math.atan2(Math.sin(U-Math.PI/2),Math.cos(U-Math.PI/2)))<.2,u=["#f472b6","#facc15","#a78bfa","#fb7185","#ffffff","#fb923c"];for(let U=0;U<40;U++){const z=U/40*Math.PI*2;if(p(z))continue;const k=U%3===0?14.6:13.4+U%2*.9,G=Math.cos(z)*k,H=Math.sin(z)*k,Y=new at;if(U%3===0){const X=rt(new It(.12,.16,1.2,6),Et("#8b5e34"));X.position.y=.6;const st=rt(new Qt(.85,10,8),Et(U%2?"#4ade80":"#22c55e"));st.position.y=1.6,Y.add(X,st)}else{const X=rt(new It(.03,.03,.5,4),Et("#16a34a"),!1);X.position.y=.25;const st=rt(new Qt(.2,8,6),Et(u[U%u.length]),!1);st.position.y=.55,Y.add(X,st)}s(h,Y,G,Zt(G,H),H,U%3===0?1:1.3)}const m=n(),_=new at,g=new at;g.add(rt(new Qt(1.2,16,12),new tn({color:"#fbbf24"}),!1),Aa("#fde68a",6)),g.position.x=7;const d=new at;d.add(rt(new Qt(.85,16,12),new tn({color:"#e0e7ff"}),!1),Aa("#c7d2fe",3.5)),d.position.x=-7,_.add(g,d),s(m,_,0,t+14,0);const M=n(),y=[];for(let U=0;U<3;U++){const z=rt(new dn(.22,.8,6).rotateZ(-Math.PI/2),Et(["#f97316","#38bdf8","#facc15"][U]));s(M,z,0,t+1,0),y.push(z)}const x=[];for(let U=0;U<6;U++){const z=new at;z.add(rt(new Qt(.22,8,6),Et("#fafaf9"),!1));for(const k of[-1,1]){const G=rt(new At(.6,.04,.26),Et("#f5f5f4"),!1);G.position.x=k*.35,z.add(G)}s(M,z,0,t+8,0),x.push(z)}const T=n(),v=[],C=["cow","sheep","rabbit","deer","dog","hen","duck","donkey"];C.forEach((U,z)=>{const k=-Math.PI/2+.75+z/(C.length-1)*(Math.PI*2-1.5),G=Math.cos(k)*7.6,H=Math.sin(k)*7.6,Y=Fa(U);Y.rotation.y=Math.atan2(-G,-H)+Math.PI,s(T,Y,G,Zt(G,H),H,Y.scale.x),v.push(Y)});const L=n(),E=rt(new zr(5.4,6.2,48).rotateX(-Math.PI/2),new tn({color:"#fcd34d",transparent:!0,opacity:.5,depthWrite:!1}),!1);s(L,E,0,t+.06,0);const b=new Array(7).fill(-99);let D=0;return i.setDay=(U,z=!1)=>{e.forEach((k,G)=>{const H=G<U;H&&!k.visible&&(b[G]=z?-99:D),k.visible=H}),o.visible=U<4},i.update=U=>{D=U,e.forEach((z,k)=>{if(!z.visible)return;const G=So(Math.min(1,(U-b[k])/1.4));z.children.forEach((H,Y)=>H.scale.setScalar(Math.max(.001,(H.userData.s??1)*So(Math.min(1,Math.max(0,G*1.6-Y/Math.max(1,z.children.length)*.6))))))}),c.rotation.y=U*.05,l.scale.y=(l.userData.s??1)*(.9+Math.sin(U*5)*.08)*Math.min(1,l.scale.x),_.rotation.z=U*.25,y.forEach((z,k)=>{const G=(U*.45+k/3)%1*Math.PI,H=k*2.1+Math.floor(U*.45+k/3)*1.3;z.position.set(Math.cos(H)*(Math.cos(G)*2.4),t+.9+Math.sin(G)*1.6,Math.sin(H)*(Math.cos(G)*2.4)),z.rotation.set(0,-H,Math.cos(G)*.9)}),x.forEach((z,k)=>{const G=U*.5+k/x.length*Math.PI*2;z.position.set(Math.cos(G)*10,t+8+Math.sin(U+k)*.6,Math.sin(G)*10),z.rotation.y=-G,z.children[1].rotation.z=Math.sin(U*10+k)*.5,z.children[2].rotation.z=-Math.sin(U*10+k)*.5}),v.forEach(z=>z.animate(U,0)),E.material.opacity=.35+Math.sin(U*1.5)*.15},i.setDay(0),i}function u1(){const i=new at,[t,e]=Uy,n=new at,s=Et("#7c4a26"),r=rt(new At(20,1.4,6.4),Et("#5b3418"));r.position.y=.4;const o=rt(new At(22,1.6,7.6),s);o.position.y=1.9;const a=rt(new At(22.2,.35,7.8),Et("#a16207"));a.position.y=2.85;const c=rt(new At(11,2.6,3.6),Et("#b45309"));c.position.set(0,4.1,1.6);const l=rt($a(6.6,2.6,1.6),Et("#57534e",{side:Ge}));l.position.set(0,5.4,1.6);const h=rt(new At(8,.7,.05),Et("#292524"),!1);h.position.set(0,4.4,-.22),n.add(r,o,a,c,l,h),n.position.set(t,Fe-.3,e),i.add(n);const f=Fe-.3+2.7,p=e-17,u=Zt(t,p),m=Math.hypot(e-3.8-p,f-u),_=rt(new At(2.6,.2,m),Et("#a16207"));_.position.set(t,(f+u)/2,(e-3.8+p)/2),_.rotation.x=-Math.atan2(f-u,e-3.8-p),i.add(_),i.pairs=Dd.map(U=>l1(U)),i.add(...i.pairs),i.deck=U=>new N(t-8.4+U*2.8,f,e-1.8),i.resetPair=(U,z)=>{const k=i.pairs[U];if(z)k.position.copy(i.deck(U)),k.rotation.y=Math.PI;else{const[G,H]=fo[U];k.position.set(G,Zt(G,H),H),k.rotation.y=U*1.3}},i.pairs.forEach((U,z)=>i.resetPair(z,!1));const g=900,d=new Float32Array(g*6),M=(U,z)=>U+Math.random()*(z-U);for(let U=0;U<g;U++){const z=M(-35,35),k=M(0,30),G=M(-35,35);d.set([z,k,G,z+.05,k-.9,G],U*6)}const y=new ln;y.setAttribute("position",new Kn(d,3));const x=new Zu(y,new ch({color:"#c7d2fe",transparent:!0,opacity:.55}));x.frustumCulled=!1,x.visible=!1,i.add(x);const T=new at,v=["#ef4444","#f97316","#facc15","#22c55e","#3b82f6","#6366f1","#a855f7"],C=v.map(U=>new tn({color:U,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));v.forEach((U,z)=>{const k=new oe(new Hn(62-z*1.5,.75,6,96,Math.PI),C[z]);T.add(k)}),T.position.set(0,Fe-8,500),T.visible=!1,i.add(T);let L=-99;const E=new at;E.add(rt(new Qt(.35,10,8),Et("#ffffff"),!1));const b=rt(new At(.05,.05,.5),Et("#65a30d"),!1);b.position.set(0,-.05,.45),E.add(b);for(const U of[-1,1]){const z=rt(new At(.9,.05,.35),Et("#fafaf9"),!1);z.position.x=U*.5,E.add(z)}E.visible=!1,i.add(E);let D=0;return i.setRain=U=>x.visible=U,i.setRainbow=(U,z=!1)=>{T.visible=E.visible=U,L=z?-99:D},i.update=(U,z,k)=>{if(D=U,n.rotation.z=Math.sin(U*.6)*.012,n.position.y=Fe-.3+Math.sin(U*.8)*.06,x.visible){x.position.set(k.x,k.y-6,k.z);const G=y.attributes.position,H=G.array,Y=26*Math.min(z,.1);for(let X=0;X<g;X++){let st=H[X*6+1]-Y;st<0&&(st+=30),H[X*6+1]=st,H[X*6+4]=st-.9}G.needsUpdate=!0}if(T.visible){const G=So(Math.min(1,(U-L)/3));C.forEach(Y=>Y.opacity=.42*G);const H=U*.6;E.position.set(t+Math.cos(H)*7,f+7+Math.sin(U*1.3)*.5,e+Math.sin(H)*7),E.rotation.y=-H,E.children[2].rotation.z=Math.sin(U*9)*.5,E.children[3].rotation.z=-Math.sin(U*9)*.5}},i}function d1(){const i=[[0,0],[.38,0],[.55,.25],[.62,.7],[.55,1.15],[.4,1.35],[.44,1.48],[.4,1.5]].map(([n,s])=>new dt(n,s)),t=new at;t.add(rt(new ka(i,16),Et("#a8a29e")));const e=rt(new Hn(.6,.04,6,18).rotateX(Math.PI/2),Et("#78716c"),!1);return e.position.y=.85,t.add(e),t.surface=rt(new Ri(.38,16).rotateX(-Math.PI/2),new Xe({color:"#60a5fa"}),!1),t.surface.position.y=1.4,t.surface.visible=!1,t.add(t.surface),t}function p1(){const i=new at;i.add(rt(new It(.28,.22,.4,10),Et("#92400e")));const t=rt(new Ri(.25,10).rotateX(-Math.PI/2),Et("#60a5fa"),!1);t.position.y=.17;const e=rt(new Hn(.27,.02,4,12,Math.PI),Et("#57534e"),!1);return e.position.y=.2,i.add(t,e),i}function Ud(){const i=new at;i.add(rt(new It(.14,.09,.2,10),Et("#f5f5f4")));const t=rt(new Ri(.12,10).rotateX(-Math.PI/2),Et("#9f1239"),!1);return t.position.y=.09,i.add(t),i}function m1(){const i=new at,t=br.map(([x,T])=>{const v=d1();return v.position.set(x,Zt(x,T),T+1),i.add(v),v}),e=new Xe({color:"#60a5fa"}),n=new Xe({color:"#881337"});t.forEach(x=>x.surface.material=e);const[s,r]=zy,o=Zt(s,r),a=new at;for(const[x,T]of[[-1.1,"#dc2626"],[1.1,"#1d4ed8"]]){const v=rt(new At(2.2,.7,1.4),Et(T));v.position.set(x,.35,0),a.add(v)}const c=rt(new At(4.6,.12,1.6),Et("#7c2d12"));c.position.y=.76,a.add(c);for(const[x,T]of[[-1.9,"#ef4444"],[1.9,"#3b82f6"]]){const v=rt(new It(.08,.08,.6,8),Et(T),!1);v.position.set(x,1.12,-.4);const C=Aa("#fdba74",.9);C.position.set(x,1.55,-.4),a.add(v,C)}const l=new at,h=["#b91c1c","#fbbf24","#fef3c7","#16a34a","#f97316"];for(let x=0;x<5;x++){const T=rt(new It(.28,.2,.18,10),Et("#f5f5f4"));T.position.set(-1.4+x*.7,.92,.15);const v=rt(new dn(.22,.35,8),Et(h[x]));v.position.set(-1.4+x*.7,1.15,.15),l.add(T,v)}for(const x of[-.5,.5]){const T=Ud();T.position.set(x,.92,-.35),l.add(T)}l.visible=!1,a.add(l),a.position.set(s,o,r),i.add(a);const f={top:"#15803d",bottom:"#dc2626",accent:"#facc15",skin:"#f6d7bf",hair:"#1f2937"},p={top:"#1e40af",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#f1cfb1",hair:"#111827"},u=Zn("hanbok",f),m=Zn("hanbok",p);u.position.set(s-.9,o,r-1.6),m.position.set(s+.9,o,r-1.6),(x=>{for(const T of[-1,1]){const v=rt(new Ri(.09,10),new tn({color:"#ef4444"}),!1);v.position.set(T*.2,.05,.43),x.head.add(v)}})(u);const g=[2,5,7].map((x,T)=>{const v=Bn[x%Bn.length],C=Zn(v.kind,v.palette);return C.position.set(s-3.4+T*3.4+0,o,r+(T===1?-3.2:1.6)),C.rotation.y=T===1?0:Math.PI,T!==1&&(C.position.x=s+(T===0?-3.2:3.2)),C}),d=Bn[3%Bn.length],M=Zn(d.kind,d.palette);M.position.set(wa[0]+.8,Zt(...wa),wa[1]),M.rotation.y=-Math.PI/2,i.add(u,m,M,...g);let y=!1;return i.setFilled=(x,T)=>t[x].surface.visible=T,i.setWine=x=>t.forEach(T=>T.surface.material=x?n:e),i.setFeast=x=>{y=x,l.visible=x},i.update=x=>{vr(u,x,y&&Math.sin(x*.6)>.4?2:0),vr(m,x+1,y&&Math.sin(x*.6+1)>.4?2:0),vr(M,x+2,y&&Math.sin(x*.8)>.7?1:0),g.forEach((T,v)=>vr(T,x+v*1.7,y&&Math.sin(x*.7+v*2)>.5?1:0))},i}function g1(){const i=new at,t=Bn[1%Bn.length],e=Zn("hanbok",{...t.palette,top:"#d6d3d1",bottom:"#a8a29e"}),n=rt(new Hn(.42,.07,6,18).rotateX(Math.PI/2),Et("#ffffff"),!1);n.position.y=.12,e.head.add(n),i.add(e),i.donkey=Fa("donkey");const s=rt(new At(.9,.18,1),Et("#b91c1c"));s.position.y=1.32,i.donkey.add(s),i.add(i.donkey);const r=[0,4].map(d=>{const M=Bn[d%Bn.length],y=Zn(M.kind,M.palette);return y.visible=!1,i.add(y),y});let o=-99;const[a,c]=Oy,l=Zt(a,c),h=rt(new It(.08,.1,4.6,6),Et("#6b4a32"));h.position.set(a+4.5,l+2.3,c);const f=rt(new cn(1.1,2.2),new Xe({map:h1("주막","#fafaf9","#1c1917"),side:Ge}),!1);f.position.set(a+4.5+.65,l+3.3,c),f.rotation.y=Math.PI/2;const p=rt(new At(3.2,.45,2),Et("#a16207"));p.position.set(a-5,l+.22,c-1.5),i.add(h,f,p);const u=Bn[6%Bn.length],m=Zn(u.kind==="robot"?"hanbok":u.kind,{...u.palette,top:"#fef3c7",bottom:"#78716c"});m.position.set(a,l,c),m.rotation.y=Math.PI,i.add(m);let _="lying",g=0;return i.setStage=d=>{if(_=d,n.visible=d!=="lying",e.rotation.set(0,0,0),d==="lying"||d==="bandaged"){const[M,y]=Vl,x=Zt(M,y);e.position.set(M,x+(d==="lying"?.35:-.25),y),d==="lying"?e.rotation.set(-Math.PI/2,0,.3):e.rotation.y=-.6}d==="inn"&&(e.position.set(p.position.x,l+.1,p.position.z),e.rotation.y=Math.PI,i.donkey.position.set(h.position.x+1.2,l,c+1.5),i.donkey.rotation.y=-Math.PI/2,g=1),i.donkey.visible=d==="riding"||d==="inn"},i.startPassers=()=>o=-1,i.setStage("lying"),i.update=(d,M,y,x)=>{o===-1&&(o=d),r.forEach((T,v)=>{const C=(d-o-v*1.2)/13;if(T.visible=C>0&&C<1,!T.visible)return;const L=444+C*86;T.position.set(-4+v*.8,Zt(-4,L),L),T.rotation.y=0,vr(T,d,0,4)}),M&&_!=="inn"?(i.donkey.visible=!0,i.donkey.position.set(M[0],Zt(M[0],M[1]),M[1]),i.donkey.rotation.y=y,i.donkey.animate(d,x)):i.donkey.animate(d,0),_==="riding"&&(e.position.copy(i.donkey.position).add(new N(0,1.05,0)),e.rotation.set(0,i.donkey.rotation.y,0)),e.animate(d,{speed:0,grounded:!0,emote:g&&Math.sin(d*.7)>.6?1:0,riding:_==="riding"||_==="bandaged"||_==="inn",landed:9}),vr(m,d+3,_==="inn"&&Math.sin(d*.5)>.7?1:0)},i}const bo=(i,t,e=0,n=0)=>i.animate(t,{speed:n,grounded:!0,emote:e,riding:!1,landed:9});function wo(i){const t=Bn[i%6];return Zn(t.kind,t.palette)}function Ls(i,t,e=1){const n=new Fs(new ds({map:Bs(),color:i,transparent:!0,opacity:e,depthWrite:!1,blending:Ai}));return n.scale.set(t,t,1),n}const _1=new Lr({color:"#3a7ba6",emissive:"#143a57",shininess:70,specular:"#9fc7e6"}),x1=new Xe({color:"#e0f2fe",emissive:"#5b7f97"});function Nd(i){const t=new at,e=rt(new Qt(1,16,10),_1,!1);e.scale.set(1.5*i,.95*i,4.6*i);const n=rt(new Qt(1,12,6),x1,!1);return n.scale.set(.34*i,.13*i,2.3*i),n.position.set(.25*i,.88*i,0),t.add(e,n),t}const Tu=606.6;function v1(){const i=new at,[t,e]=[13,590],n=Zt(t,e),s=Et("#8a6748");for(const[M,y,x]of Ea){const T=M-t,v=x-e,C=Math.hypot(T,v)+.5,L=rt(new It(.3,.42,C,7).rotateX(Math.PI/2).translate(0,0,C/2),s);L.position.set(t,n+y-.42,e),L.rotation.y=Math.atan2(T,v);const E=rt(new It(.75,.6,.24,9),Et("#a17c56"));E.position.set(M,n+y-.12,x),i.add(L,E)}const r=new at,a=[...Is.slice(0,3),[14.3,601.4],[22,603.2],[Is[3][0],Is[3][1]]].map(([M,y],x)=>{const T=wo(x);return T.scale.setScalar(1.25),T.position.set(M,Zt(M,y),y),r.add(T),T}),c=Array.from({length:6},(M,y)=>{const x=wo(y+2),T=Th();return T.position.set(.35,.85,.2),x.add(T),r.add(x),{c:x,stop:9.5+Math.floor(y/2)*5+y%2*1.2,z:Tu+(y%2?1.3:-.7)}}),l=new at,h=Ls("#fff3c4",5.5);h.position.y=2;const f=Ls("#fbbf24",13,.45);f.position.y=2.2,l.add(f,h),r.add(l),i.add(r);const p=new at,u=rt(new At(2.6,.14,1.1),Et("#9a3412"));u.position.y=.5,p.add(u);for(const M of[-1.1,1.1]){const y=rt(new At(.16,.45,.9),Et("#7c2d12"));y.position.set(M,.22,0),p.add(y)}for(let M=0;M<5;M++){const y=rt(new Qt(.22,10,6),Et(["#fef3c7","#fecaca","#bbf7d0","#fde68a","#fed7aa"][M]));y.scale.y=.5,y.position.set(-1+M*.5,.64,M%2?.2:-.2),p.add(y)}p.position.set(ur[0],Zt(...ur),ur[1]-1.1),i.add(p);const m=Et("#eab308",{emissive:"#a16207",emissiveIntensity:.35}),_=Is.map(([M,y])=>{const x=new at;for(let T=0;T<4;T++){const v=rt(new It(.3,.3,.09,14),m);v.position.set(T%2*.12,.06+T*.1,T%3*.05),x.add(v)}return x.position.set(M+.7,Zt(M,y),y+.5),x.visible=!1,i.add(x),x});let g="before",d=0;return i.setActive=M=>r.visible=M,i.setRepaid=(M,y)=>_[M].visible=y,i.setStage=M=>{g=M,M==="before"&&(d=0),(M==="stopped"||M==="home")&&(d=1),p.visible=M==="home"},i.setActive(!1),i.setStage("before"),i.update=(M,y)=>{if(!r.visible)return;g==="passing"&&(d=Math.min(1,d+y/9));const x=g==="passing"&&d<1;c.forEach(({c:L,stop:E,z:b},D)=>{const U=E+(1-d)*48;L.visible=g!=="before",L.position.set(U,Zt(U,b),b),L.rotation.y=x?-Math.PI/2:Math.PI,bo(L,M+D*.4,!x&&Math.sin(M*.8+D)>.6?1:0,x?5:0)}),l.visible=g!=="before";const T=g==="home"?ur[0]+1.8:17+(1-d)*48,v=g==="home"?ur[1]+.4:Tu,C=1-Math.exp(-y*3);x?l.position.set(T,Zt(T,v),v):l.position.lerp(new N(T,Zt(T,v),v),C),h.scale.setScalar(5.5+Math.sin(M*2.4)*.4),a.forEach((L,E)=>{const b=E<3?_[E].visible:E===5?_[3].visible:!1,D=g==="before"||g==="passing";L.rotation.y=D?0:Math.PI,bo(L,M+E*1.3,b||g==="passing"&&Math.sin(M*1.2+E)>.5?1:0)})},i}function $l(i,t=1){const e=new at,n=new To;n.moveTo(-3,1.1),n.quadraticCurveTo(.5,1.7,4.2,0),n.quadraticCurveTo(.5,-1.7,-3,-1.1),n.closePath();const s=rt(new Ao(n,{depth:1.1,bevelEnabled:!1}).rotateX(-Math.PI/2),Et(i));s.position.y=-.35;const r=rt(new Va(n).rotateX(-Math.PI/2),Et("#e7d3b0"));r.scale.set(.88,1,.8),r.position.y=.77;const o=rt(new It(.1,.13,6,7),Et("#6b4a32"));o.position.set(.2,3.7,0);const a=rt(new cn(2.6,3.4,6,1),Et("#fdf6e3",{side:Ge})),c=a.geometry.attributes.position;for(let l=0;l<c.count;l++)c.setZ(l,.45*Math.cos(c.getX(l)/2.6*Math.PI));return a.geometry.computeVertexNormals(),a.rotation.y=Math.PI/2,a.position.set(.35,4.3,0),e.add(s,r,o,a),e.scale.setScalar(t),e}function M1(){const i=new at,t=$l("#0e7490");t.position.set(Wl[0]-12,Fe,Wl[1]+2),t.rotation.y=Math.PI,i.add(t);const e=new at,n=$l("#0e7490");n.position.set(Xl[0]+5,Fe,Xl[1]),n.rotation.y=Math.PI;const s=[0,5].map((d,M)=>{const y=wo(d);return y.position.set(-1.4+M*2.6,.77,M?.35:-.3),y.rotation.y=Math.PI/2,y.scale.setScalar(.85),n.add(y),y}),r=Th();r.position.set(.3,.9,.2),s[1].add(r),e.add(n);const o=new at,a=Ls("#ffffff",8),c=Ls("#fde68a",17,.4);a.position.y=3.4,c.position.y=5;const l=new oe(new cn(22,22).rotateX(-Math.PI/2),new tn({map:Bs(),color:"#fff1c2",transparent:!0,opacity:.55,depthWrite:!1,blending:Ai}));l.position.y=.06;const h=new oe(new It(.7,1.5,9,18,1,!0),new tn({color:"#fff7d6",transparent:!0,opacity:.12,side:Ge,depthWrite:!1,blending:Ai}));h.position.y=4.2,o.add(l,c,a,h),o.position.set(ss[0]-2.5,Fe,ss[1]),e.add(o);const f=Array.from({length:22},(d,M)=>{const y=new oe(new cn(1.7,.5).rotateX(-Math.PI/2),new tn({color:"#fde68a",transparent:!0,opacity:.5,depthWrite:!1}));return y.position.set(ss[0]+3+M*2.8,Fe+.07,ss[1]+Math.sin(M*2.3)*.9),e.add(y),y}),p=Array.from({length:26},(d,M)=>{const y=Nd(.9+M%3*.2),x=M%2?1:-1;return y.position.set(-250+M%13*7.2+M%3,Fe,668+x*(8.5+M*7%5*4)),e.add(y),y}),u=[0,1].map(()=>{const d=new oe(new zr(.75,.9,28).rotateX(-Math.PI/2),new tn({color:"#e0f2fe",transparent:!0,depthWrite:!1}));return e.add(d),d});e.traverse(d=>{const M=d.material;M!=null&&M.transparent&&(d.renderOrder=2)}),i.add(e);let m=0,_=0,g=!1;return i.setActive=d=>{t.visible=d&&!g,e.visible=d&&g},i.setStage=d=>{g=d!=="shore",_=d==="calm"?1:0,d!=="calm"&&(m=0),i.setActive(!0)},i.setStage("shore"),i.update=(d,M,y,x)=>{if(t.position.y=Fe+Math.sin(d*1.2)*.1,!e.visible)return;m+=(_-m)*Math.min(1,M*1.2);const T=1-.85*m;n.position.y=Fe+Math.sin(d*1.6)*.28*T,n.rotation.x=Math.sin(d*1.3)*.14*T,s.forEach((v,C)=>bo(v,d+C,m>.5?1:0)),a.scale.setScalar(7.4+Math.sin(d*2)*.4),h.scale.x=h.scale.z=1+Math.sin(d*1.7)*.07,f.forEach((v,C)=>{v.material.opacity=.22+.3*(.5+.5*Math.sin(d*3-C*.7))+m*.2,v.scale.x=.7+.4*Math.sin(d*2+C)}),p.forEach((v,C)=>{const L=.5+.5*Math.sin(d*1.5+C*1.9);v.scale.y=Math.max(.02,(.25+L*1.15)*T),v.position.y=Fe-.35*(1-L)}),u.forEach((v,C)=>{const L=(d*.8+C*.5)%1;v.position.set(y.x,Fe+.09,y.z),v.scale.setScalar(.7+L*(1.6+x*1.6)),v.material.opacity=(1-L)*(.55+x*.4)})},i}function y1(){const i=new at,t=Et("#3f6f94"),e=Et("#dbe7ee"),n=rt(new Qt(1,26,18),t);n.scale.set(9.5,4.6,4.8);const s=rt(new Qt(1,22,12,0,Math.PI*2,Math.PI/2,Math.PI/2),e);s.scale.set(9.2,4.75,4.6),s.position.set(-.4,.15,0);const r=rt(new Qt(1,20,14),new tn({color:"#3b0d1c"}),!1);r.scale.set(1.5,2.1,3),r.position.set(-8.3,.9,0);const o=rt(new Hn(1,.13,8,30).rotateY(Math.PI/2),e,!1);o.scale.set(1,2.3,3.2),o.position.set(-8.6,.9,0),i.add(n,s,r,o);for(const a of[-1,1]){const c=rt(new Qt(.75,14,10),Et("#ffffff"),!1);c.position.set(-6.1,2.7,a*3.15);const l=rt(new Qt(.4,12,8),new tn({color:"#111827"}),!1);l.position.set(-6.55,2.8,a*3.6);const h=rt(new dn(1.5,4.4,5),t);h.scale.z=.3,h.position.set(-1.5,-.2,a*5.4),h.rotation.x=a*1.9,i.add(c,l,h)}i.tail=new at;for(const a of[-1,1]){const c=rt(new dn(1.6,5.4,5),t);c.scale.z=.35,c.rotation.set(a*.95,0,-.95),c.position.set(2,1.4,a*1.9),i.tail.add(c)}return i.tail.position.set(8.6,.8,0),i.add(i.tail),i}function S1(){const i=new at,t=$l("#7c2d12",1.15);t.position.set(so[0]+12.5,Fe,so[1]+2),i.add(t);const{ship:e,belly:n}=is,s=new at,r=Et("#8b5a34"),o=new To;o.moveTo(-8.4,2.9),o.lineTo(4,3.3),o.quadraticCurveTo(8,2.6,9.6,0),o.quadraticCurveTo(8,-2.6,4,-3.3),o.lineTo(-8.4,-2.9),o.closePath();const a=rt(new Ao(o,{depth:2.6,bevelEnabled:!1}).rotateX(-Math.PI/2),r);a.position.y=e.y-2.65;const c=rt(new Va(o).rotateX(-Math.PI/2),Et("#d9b98a"));c.position.y=e.y,s.add(a,c);for(let tt=0;tt<9;tt++){const ot=rt(new At(.07,.02,5.6),Et("#b48d5c"),!1);ot.position.set(-7.6+tt*1.55,e.y+.01,0),s.add(ot)}for(const tt of[-1,1]){const ot=rt(new At(12.4,.16,.16),r);ot.position.set(-2.2,e.y+.95,tt*3.05),ot.rotation.y=tt*-.03,s.add(ot);for(let St=0;St<6;St++){const Ot=rt(new At(.14,.95,.14),r);Ot.position.set(-8.2+St*2.4,e.y+.47,tt*(2.9+St*.07)),s.add(Ot)}}const l=rt(new It(.16,.22,10,8),Et("#6b4a32"));l.position.set(1.4,e.y+5,-2.5);const h=rt(new It(.3,.3,4.6,8).rotateZ(Math.PI/2),Et("#f5ead0"));h.position.set(1.4,e.y+8.6,-2.5),s.add(l,h);const f=[2,1].map((tt,ot)=>{const St=wo(tt);return St.position.set(-5.2,e.y,ot?1.9:-1.9),St.rotation.y=Math.PI/2,s.add(St),St});s.position.set(e.x,0,e.z);const p=y1(),u=Array.from({length:22},(tt,ot)=>{const St=Nd(1.4+ot%3*.35),Ot=ot/22*Math.PI*2,Z=15+ot*5%4*6;return St.position.set(e.x+Math.cos(Ot)*Z*1.2,Fe,e.z+Math.sin(Ot)*Z),St.rotation.y=.3*Math.sin(ot),St}),m=new at;m.add(s,...u),i.add(m,p);const _=new at,g=new Xe({color:"#8f3f58",emissive:"#4a1a2c",emissiveIntensity:.9,side:Dn}),d=9,M=36,y=rt(new It(d,d,M,26,1,!0).rotateZ(Math.PI/2),g,!1);_.add(y);for(const tt of[-1,1]){const ot=rt(new Qt(d,26,16),g,!1);ot.position.x=tt*(M/2),_.add(ot)}_.children.slice(1).forEach((tt,ot)=>{const St=ot?1:-1;tt.geometry.dispose(),tt.geometry=new Qt(d,26,12,0,Math.PI*2,0,Math.PI/2).rotateZ(-St*(Math.PI/2))}),_.name="belly";const x=4;_.position.set(n.x,n.y+x,n.z);const T=new at,v=Et("#e7c3b4",{emissive:"#5b3a35",emissiveIntensity:.8});for(let tt=0;tt<7;tt++){const ot=rt(new Hn(d-.25,.32,7,34,Math.PI*1.3).rotateZ(-Math.PI*.15).rotateY(Math.PI/2),v,!1);ot.position.set(-18+tt*6,x,0),T.add(ot)}const C=rt(new cn(M+13,16.2).rotateX(-Math.PI/2),Et("#7a3349",{emissive:"#3b1523",emissiveIntensity:.9}),!1);C.position.y=0,T.add(C);for(let tt=0;tt<9;tt++){const ot=rt(new Ri(.9+tt%3*.5,18).rotateX(-Math.PI/2),new Lr({color:"#4a7fa0",emissive:"#16303f",shininess:90,transparent:!0,opacity:.75}),!1);ot.position.set(-17+tt*4.2,.02,Math.sin(tt*2.1)*5.4),T.add(ot)}const L=rt(new It(.75,.75,1.7,12).rotateX(Math.PI/2),Et("#a16207",{emissive:"#3f2606",emissiveIntensity:.6}));L.position.set(-9.5,.75,-5.4);const E=rt(new At(4,.12,.3),Et("#d6b27a",{emissive:"#4a3820",emissiveIntensity:.6}));E.position.set(3.5,.12,4.9),E.rotation.y=.5,T.add(L,E),T.position.set(n.x,n.y,n.z);const b=bh.map(([tt,ot])=>{const St=ot>n.z?1:-1,Ot=new at,Z=rt(new It(.09,.12,2.6,7),Et("#6b4a32",{emissive:"#2a1c12",emissiveIntensity:.8}),!1);Z.position.y=1.3;const ht=Et("#6b7280",{emissive:"#1f2937",emissiveIntensity:.6}),Gt=Et("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.3}),pt=rt(new It(.42,.42,.85,12),ht,!1);pt.position.y=2.7;const kt=Ls("#ffb347",9,.8);kt.position.y=2.7,kt.visible=!1;const xt=new oe(new Ri(4.2,28).rotateX(-Math.PI/2),new tn({map:Bs(),color:"#f59e0b",transparent:!0,opacity:.55,depthWrite:!1,blending:Ai}));return xt.position.set(0,.05,-St*.9),xt.visible=!1,Ot.add(Z,pt,kt,xt),Ot.position.set(tt-n.x,0,ot-n.z+St*1.1),T.add(Ot),{shade:pt,off:ht,on:Gt,shine:kt,pool:xt}}),D=new at,U=Ls("#fff3c4",4),z=Ls("#fbbf24",12,.5);D.add(z,U),D.position.set(Pd[0]-n.x+3,2.4,0),T.add(D),i.add(_,T);const k=new at,G=Array.from({length:5},(tt,ot)=>{const St=wo(ot+1),Ot=Math.PI*(.62+ot*.19),Z=ro[0]+Math.cos(Ot)*4.6,ht=ro[1]+Math.sin(Ot)*2.9*(ot%2?-1:1);return St.position.set(Z,Zt(Z,ht),ht),St.rotation.y=Math.atan2(ro[0]-Z,ro[1]-ht),k.add(St),St});i.add(k);let H="pier",Y=!1,X=0;const st=()=>{t.visible=Y&&H==="pier",m.visible=Y&&H==="storm",p.visible=Y&&(H==="storm"||H==="ashore"),_.visible=T.visible=Y&&H==="belly",k.visible=Y&&(H==="ashore"||H==="city")};return i.setActive=tt=>{Y=tt,st()},i.setStage=tt=>{H=tt,X=0,(tt==="pier"||tt==="storm")&&b.forEach((ot,St)=>i.setLamp(St,!1)),st()},i.setLamp=(tt,ot)=>{const St=b[tt];St.shade.material=ot?St.on:St.off,St.shine.visible=St.pool.visible=ot},i.setActive(!1),i.update=(tt,ot)=>{if(Y){if(H==="pier"&&(t.position.y=Fe+Math.sin(tt*1.2)*.12),H==="storm"&&(X=Math.min(1,X+ot/3.5),p.position.set(e.x+20,Fe-6*(1-So(X))+.6+Math.sin(tt*1.1)*.35,e.z),p.rotation.set(0,0,0),h.rotation.z=Math.sin(tt*2.3)*.08,f.forEach((St,Ot)=>bo(St,tt+Ot*.7,1)),u.forEach((St,Ot)=>{const Z=.5+.5*Math.sin(tt*1.9+Ot*2.1);St.scale.y=.3+Z*1.1,St.position.y=Fe-.5*(1-Z)})),H==="ashore"&&(X=Math.min(1,X+ot/14),p.position.set(so[0]+26+X*60,Fe+.3-X*5+Math.sin(tt*1.4)*.3,so[1]-4),p.rotation.y=Math.min(1,X*5)*Math.PI),p.tail.rotation.z=Math.sin(tt*2)*.25,_.visible){const St=1+Math.sin(tt*1.3)*.015;_.scale.set(1,St,St),U.scale.setScalar(4+Math.sin(tt*2.6)*.6),b.forEach((Ot,Z)=>Ot.shine.visible&&Ot.shine.scale.setScalar(9+Math.sin(tt*5+Z*2)*.5))}k.visible&&G.forEach((St,Ot)=>bo(St,tt+Ot*.9,H==="city"||Math.sin(tt*.7+Ot)>.7?1:0))}},i}const Ft=i=>document.getElementById(i),_a=matchMedia("(prefers-reduced-motion: reduce)").matches,ts=matchMedia("(pointer: coarse)").matches,lr=ts||Math.min(innerWidth,innerHeight)<600,Ra=Ft("d-menu");document.addEventListener("click",i=>{Ra.open&&!Ra.contains(i.target)&&(Ra.open=!1)});function b1(){try{const i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}b1()?w1():(Ft("intro").hidden=!0,Ft("nogl").hidden=!1);function hr(i,t){try{const e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function fr(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function w1(){const i=Ft("world"),t=new qv({canvas:i,antialias:!lr,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,lr?1.25:1.75)),t.shadowMap.enabled=!lr,t.shadowMap.type=Ru,t.outputColorSpace=Ve;const e=aM(),n=FM(),s=Math.min(8,t.capabilities.getMaxAnisotropy()),r=UM(e,{anisotropy:s,lowPower:lr}),{scene:o,ground:a,sun:c,hemi:l,sea:h}=r,f=sy(n,{anisotropy:s,lowPower:lr});o.add(f.group);const p=Ly();o.add(p);const u=[a,f.ground,f.group.getObjectByName("bridge-deck")],m=new pM(BM(e,n)),_=new ni(55,1,.3,2e3),g="duduri97-world-visited",d="duduri97-world-char",M="duduri97-world-coins",y="duduri97-world-missions",x=new URLSearchParams(location.hash.slice(1)).get("at"),T=Pe.find(S=>S.key===x);let v=to(...T?T.door:nM),C=0,L=.36,E=ts?17:15,b=null,D=[],U=null,z=!1,k=0,G=!1,H=!1,Y=null,X=hr(d,"hanbok");X in Ed||(X="hanbok");let st=0,tt=0,ot=-1,St=!0;const Ot=new Set,Z={x:0,y:0},ht=new Set(hr(g,[]));let Gt=ht.size>=Pe.length;const pt=new Set(hr(M,[])),kt=hr(y,{});let xt=null,Dt=0,fe=Sy,lt=null,ut=Oc(v.x,v.z),I=-10;const qt="duduri97-world-mode",gt="duduri97-world-story";let Tt=hr(qt,"tour")==="story"?"story":"tour";const nt=hr(gt,[]).filter(S=>wh.some(R=>R.key===S));let K=null,mt=[...wr],P="wait",w=0,W=null,J=0,ct=0,et=!1,Wt=0,Rt=null,Ct=Zn(X);o.add(Ct);const ue=Iy();ue.visible=!1;function Mt(S){X=S,fr(d,S),o.remove(Ct),Ct=Zn(S),o.add(Ct),Ct.add(ue,Lt),document.querySelectorAll(".pick-item").forEach(R=>R.setAttribute("aria-checked",String(R.dataset.char===S)))}Ct.add(ue),ue.position.set(0,1.25,-.62);const Lt=new at;Ct.add(Lt);const ee=t1();ee.position.set(.55,.55,.25);const se=Th();se.position.set(.35,.85,.2);const Vt=p1();Vt.position.set(.55,.45,.25);const ge=Ud();ge.position.set(.45,.9,.35);const ae=Qy(),ve=e1(),F=n1(),Pt=i1(),j=s1(),it=o1(),Nt=f1(),wt=u1(),ie=m1(),Re=g1(),Oe=v1(),Se=M1(),Ze=S1();o.add(ae,ve,F,Pt,j,it,Nt,wt,ie,Re,Oe,Se,Ze);const Vn=[];f.group.traverse(S=>{const R=S.material;(R==null?void 0:R.name)==="big-tree-leaf"&&!Vn.includes(R)&&Vn.push(R)});let Gn=[],Pi=[],hn=null,ks=0;function ci(S,R){S==="creation"&&Nt.setDay(R?7:0,!0),S==="noah"&&(Gn=[],Pi=[],wt.pairs.forEach((O,Q)=>wt.resetPair(Q,R)),wt.setRain(!1),wt.setRainbow(R,!0)),S==="cana"&&(br.forEach((O,Q)=>ie.setFilled(Q,R)),ie.setWine(R),ie.setFeast(R)),S==="samaritan"&&(Re.setStage(R?"inn":"lying"),hn=null),S==="zacchaeus"&&(Oe.setActive(!1),Oe.setStage(R?"home":"before"),Is.forEach((O,Q)=>Oe.setRepaid(Q,R)),W=null),S==="water"&&(Se.setStage("shore"),J=0),S==="jonah"&&(Ze.setActive(!1),Ze.setStage("pier"),wt.setRain(!1))}for(const S of["creation","noah","cana","samaritan",...Si.map(R=>R.key)])ci(S,nt.includes(S));nt.includes("bread")&&(es.forEach((S,R)=>ve.setShared(R,!0)),ve.setBaskets(!0)),nt.includes("sheep")&&F.setLostAt("fold"),nt.includes("home")&&(j.visible=!0,P="feast");const Po=As.map(S=>{const R=Bn[S.look],O=Zn(R.kind,R.palette);return O.position.set(S.x,Zt(S.x,S.z),S.z),O.rotation.y=S.heading,o.add(O),O}),Hs=As.map(S=>{const R=document.createElement("div");return R.className="lm-label npc",R.innerHTML=`<b>💬</b>${S.name}`,Ft("labels").appendChild(R),R});let je=null,Un=hy.map(([S,R,O],Q)=>oy(Q,S,R,O));const Or=Un.map((S,R)=>{const O=wy(["#4f46e5","#0d9488","#e11d48","#d97706"][R%4]);return o.add(O),O});let Ue=null,Br=0;const Xi=uy(n,(S,R)=>!yo(S,R,m)),kr=Ty(Xi);o.add(kr.mesh);const Hr=Ay();o.add(Hr);const Io=Py();o.add(Io);const Lo=Cy();o.add(Lo),kt.lanterns&&n.lanterns.forEach((S,R)=>f.setLantern(R,!0));const A=Pe.map(S=>{const R=document.createElement("div");return R.className="lm-label",R.innerHTML=`<b>${S.no}</b>${S.place} <small>${S.name}</small>`,Ft("labels").appendChild(R),R});function B(){if(Ft("quest-count").textContent=`${ht.size}/${Pe.length}`,Ft("quest-list").innerHTML=Pe.map(S=>`<li class="${ht.has(S.key)?"done":""}"><button type="button" data-go="${S.key}"><span class="n">${ht.has(S.key)?"✓":S.no}</span>${S.emoji} ${S.place}<span class="go">${ht.has(S.key)?"봤어요":"가기 →"}</span></button></li>`).join(""),A.forEach((S,R)=>S.classList.toggle("done",ht.has(Pe[R].key))),Ft("mode-switch").textContent=Tt==="story"?"🗺️ 미니 미션":"📖 이야기 여정",Tt==="story"){Ft("side-title").textContent="📖 이야기 여정",Ft("side-count").textContent=`${Vi.filter(O=>nt.includes(O.key)).length}/${Vi.length}`;const S=O=>{const Q=(K==null?void 0:K.key)===O.key,bt=nt.includes(O.key),ft=Eh(O.key,nt),ce=Q?"진행 중":bt?O.motif:ft?"시작점 →":"🔒";return`<li class="story ${Q?"now":""} ${bt?"done":""} ${ft?"":"locked"}"><button type="button" data-chapter="${O.key}" ${ft?"":"disabled"}>${bt?"✓":O.emoji} ${O.extra?"":`${Qi(O)} `}${O.title}<span class="stars">${ce}</span></button></li>`},R=Si.filter(O=>nt.includes(O.key)).length;Ft("side-list").innerHTML=`${Vi.map(S).join("")}<li class="story-more"><span>덧붙인 이야기</span><small>${R}/${Si.length} · 순서 없이</small></li>${Si.map(S).join("")}`}else{const S=Yn.filter(R=>kt[R.key]).length;Ft("side-title").textContent="미니 미션",Ft("side-count").textContent=`${S}/${Yn.length}`,Ft("side-list").innerHTML=Yn.map(R=>{const O=(xt==null?void 0:xt.key)===R.key,Q=kt[R.key]?"★".repeat(kt[R.key])+"☆".repeat(3-kt[R.key]):"";return`<li class="${O?"now":""}"><button type="button" data-mission="${R.key}">${R.emoji} ${R.title}<span class="stars">${O?"진행 중":Q||"시작점 →"}</span></button></li>`}).join("")}Ft("coin-count").textContent=`🪙 ${pt.size}/${ho}`}Ft("quest-list").addEventListener("click",S=>{const R=S.target.closest("button[data-go]");R&&Ut(R.dataset.go)}),Ft("side-list").addEventListener("click",S=>{const R=S.target.closest("button[data-chapter]");if(R&&!K){const bt=$n(R.dataset.chapter);Bt(bt.start[0],bt.start[1],`${bt.emoji} ${Qi(bt)} ${bt.title}`);return}const O=S.target.closest("button[data-mission]");if(!O||xt)return;const Q=Yn.find(bt=>bt.key===O.dataset.mission);Bt(Q.start[0],Q.start[1],`${Q.emoji} ${Q.title}`)});function q(S){S!==Tt&&(xt&&gi(),K&&Ya(!1),Tt=S,fr(qt,S),document.querySelectorAll(".mode-item").forEach(R=>R.setAttribute("aria-checked",String(R.dataset.mode===S))),U=null,S==="story"&&$(),B())}function $(){var O;const S=ql(nt)??((O=Si.find(Q=>!nt.includes(Q.key)))==null?void 0:O.key);if(!S)return;const R=$n(S);U={x:R.start[0],z:R.start[1],label:`${R.emoji} ${Qi(R)} ${R.title}`}}Ft("mode-switch").addEventListener("click",()=>{q(Tt==="story"?"tour":"story"),Ft("intro").hidden&&(Tt==="story"?Ht("story","이야기 여정","📖 여덟 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요."):_t("🗺️ 미니 미션으로 바꿨어요",1500),i.focus())}),Ft("quest").addEventListener("click",S=>{innerWidth<=760&&!S.target.closest("button")&&Ft("quest").classList.toggle("open")});function V(S,R){return du(v.x,v.z,S,R)}function vt(S,R){return Wi(S,R)>0||R>60}function Ut(S){const R=Pe.find(O=>O.key===S);R&&(Ue!==null&&_e(),D=vt(v.x,v.z)?[...du(v.x,v.z,0,24),...hu(0,24,S)]:hu(v.x,v.z,S),b=D.shift()??null,U={x:R.door[0],z:R.door[1],label:`${R.emoji} ${R.place}`},z=!0,k=0,i.focus())}function Bt(S,R,O){Ue!==null&&_e(),D=V(S,R),b=D.shift()??null,U={x:S,z:R,label:O},z=!0,k=0,i.focus()}function _t(S,R=3500){const O=Ft("toast");O.textContent=S,O.hidden=!1,clearTimeout(O._h),O._h=window.setTimeout(()=>O.hidden=!0,R)}let re=0;function Ht(S,R,O,Q="",bt=2900){const ft=Ft("banner");ft.className=`banner ${S}`,Ft("banner-kicker").textContent=R,Ft("banner-title").textContent=O,Ft("banner-sub").textContent=Q,ft.hidden=!0,ft.offsetWidth,ft.hidden=!1,clearTimeout(re),re=window.setTimeout(()=>ft.hidden=!0,bt)}function jt(S){var Q;const R=Ft("card");if(!S){R.hidden=!0,R.innerHTML="";return}const O=S.href.includes("duduri97.github.io");R.innerHTML=`
      <div class="card-top"><span class="emoji" aria-hidden="true">${S.emoji}</span><div><span class="d-label">${S.no} · ${S.place}</span><h2>${S.name}</h2></div></div>
      <p>${S.line}</p>
      <span class="stat">${S.stat}</span>
      <div class="actions">
        <a class="btn-primary" href="${S.href}" target="_blank" rel="noreferrer" data-open>${O?"데모 열기 ↗":"저장소 열기 ↗"}</a>
        ${O?`<a class="btn-ghost" href="https://github.com/duduri97/${S.repo}" target="_blank" rel="noreferrer">GitHub</a>`:""}
      </div>
      ${ts?"":'<span class="hint"><kbd>Enter</kbd> 로 열기 · 계속 걸으면 닫혀요</span>'}`,R.hidden=!1,U&&Math.hypot(U.x-S.door[0],U.z-S.door[1])<2&&(U=null),ht.has(S.key)||(ht.add(S.key),fr(g,[...ht]),B(),(Q=window.portalBeacon)==null||Q.trackAction(),!Gt&&ht.size>=Pe.length?(Gt=!0,_t("🎉 프로젝트 5곳을 모두 둘러봤어요! 고마워요.",5e3)):_t(`${S.emoji} ${S.place} 발견! (${ht.size}/${Pe.length})`,2200))}function Ee(S){je={npc:S,line:0},Ft("talk-name").textContent=S.name,Ft("talk-line").textContent=S.lines[0],Ft("talk").hidden=!1,Ft("card").hidden=!0}function Ce(){if(je){if(je.line+=1,je.line>=je.npc.lines.length)return qe();Ft("talk-line").textContent=je.npc.lines[je.line]}}function qe(){je=null,Ft("talk").hidden=!0,Y&&(Ft("card").hidden=!1)}function $e(S){Ue=S.id,b=null,D=[],st=0,v={...v,x:S.x,z:S.z,y:S.y,vy:0,grounded:!0,heading:S.heading},C=S.heading+Math.PI,_t("🛴 스쿠터 탑승! W 가속 · S 브레이크 · A/D 방향 · H 경적",2600)}function _e(){if(Ue===null)return;const S=Un[Ue];Un[Ue]={...S,speed:0};const[R,O]=ly(S,m);v=to(R,O),v.heading=S.heading,Ue=null}function Kt(){if(je)return{label:"다음",run:Ce};if(K){const S=Ue===null?Yy(K,v.x,v.z):null;if(S)return{label:S,run:()=>Ph(!0)}}else if(Tt==="story"&&!xt&&Ue===null){const S=Xy(v.x,v.z,nt);if(S)return{label:`${S.emoji} ${Qi(S)} 시작`,run:()=>Ii(S.key)}}if(!xt&&!K&&Tt==="tour"){const S=yy(v.x,v.z);if(S)return{label:`${S.emoji} ${S.title} 시작`,run:()=>Pn(S.key)}}if(Ue===null){const S=OM(v.x,v.z);if(S)return{label:`💬 ${S.name}`,run:()=>Ee(S)};const R=cy(Un,v.x,v.z);return R?{label:"🛴 타기",run:()=>$e(R)}:null}return{label:"내리기",run:_e}}function rn(){var S;(S=Kt())==null||S.run()}let de=null;function Nn(){try{de??(de=new AudioContext);const S=de.currentTime;for(const[R,O]of[[660,0],[880,.14]]){const Q=de.createOscillator(),bt=de.createGain();Q.type="square",Q.frequency.value=R,bt.gain.setValueAtTime(1e-4,S+O),bt.gain.exponentialRampToValueAtTime(.05,S+O+.02),bt.gain.exponentialRampToValueAtTime(1e-4,S+O+.12),Q.connect(bt).connect(de.destination),Q.start(S+O),Q.stop(S+O+.13)}}catch{}_t("빵빵! 🛴",900)}function Qn(S){Ue===null&&(st=S,tt=Dt+(S===2?3.2:2))}function Pn(S){const R=Yn.find(O=>O.key===S);xt=xy(S,Dt),U=null,b=null,D=[],S==="delivery"&&(ue.visible=!0),S==="lanterns"&&(n.lanterns.forEach((O,Q)=>f.setLantern(Q,!1)),Vc(fe).night<.6&&(lt=by(fe)+ii*.06,_t("🌇 해가 지는 중이에요…",2200))),Ht("start","MISSION",`${R.emoji} ${R.title}`,R.brief),B(),Ne()}function gi(){(xt==null?void 0:xt.key)==="delivery"&&(ue.visible=!1),(xt==null?void 0:xt.key)==="lanterns"&&!kt.lanterns&&n.lanterns.forEach((S,R)=>f.setLantern(R,!1)),(xt==null?void 0:xt.key)==="lanterns"&&kt.lanterns&&n.lanterns.forEach((S,R)=>f.setLantern(R,!0)),xt=null,B(),Ne()}function Ne(){const S=Ft("run");if(S.classList.toggle("story",!!K),K){const O=$n(K.key);S.hidden=!1,S.innerHTML=`<span>${O.emoji} ${O.extra?"":`${Qi(O)} `}${O.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,Ft("run-p").textContent=Ch(),Ft("run-stop").addEventListener("click",()=>{_t("이야기를 멈췄어요. 보라색 표시에서 다시 시작할 수 있어요.",2200),Ya(!1),i.focus()});return}if(!xt){S.hidden=!0,S.innerHTML="";return}const R=Yn.find(O=>O.key===xt.key);S.hidden=!1,S.innerHTML=`<span>${R.emoji} ${R.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,Ft("run-stop").addEventListener("click",()=>{_t("미션을 멈췄어요.",1500),gi(),i.focus()})}function zn(){var ce;if(!xt)return;const S=Yn.find(Yt=>Yt.key===xt.key),R=new Set(xt.done),O=My(xt,n,v.x,v.z,Dt),Q=Dt-xt.startedAt,bt=Ft("run-t");if(bt){const Yt=S.limit?Math.max(0,S.limit-Q):Q;bt.textContent=`${Math.floor(Yt/60)}:${String(Math.floor(Yt%60)).padStart(2,"0")}`,bt.classList.toggle("low",!!S.limit&&Yt<15)}const ft=Ft("run-p");if(ft&&(ft.textContent=xt.key==="delivery"?"→ 전망대":`${xt.done.size}/${xt.key==="errors"?5:n.lanterns.length}`),xt.key==="lanterns")for(const Yt of xt.done)R.has(Yt)||f.setLantern(Yt,!0);if(O)if(O.kind==="progress")_t(xt.key==="errors"?`🧩 꼬인 도형을 고쳤어요 (${O.done}/${O.total})`:`🏮 청사초롱을 켰어요 (${O.done}/${O.total})`,1600);else if(O.kind==="success"){const Yt=kt[O.key]??0;kt[O.key]=Math.max(Yt,O.stars),fr(y,kt),Ht("ok","MISSION CLEAR",`${"★".repeat(O.stars)}${"☆".repeat(3-O.stars)}`,`${S.title} 성공! ${Math.round(O.seconds)}초`),(ce=window.portalBeacon)==null||ce.trackAction(),gi()}else Ht("fail","MISSION FAILED","아쉬워요!",`${O.reason}. 시작점에서 다시 도전해요.`),gi()}function Fn(){Lt.remove(ee,se,Vt,ge),F.lost.parent===Lt&&F.setLostAt(nt.includes("sheep")?"fold":"hill")}function fn(S,R,O){v=to(S,R),b=null,D=[],Ot.clear(),O&&(C=Ta([S,R],O),v.heading=C+Math.PI),zo=!0}function yn(S,R){Fc()!==R&&(eM(R),J=0,R?fn(...is[R].spawn,R==="water"?ss:[is[R].x+200,is[R].z]):fn(...S.start,[0,S.start[1]]))}function Vs(S){if(S==="sea")zc(!1),ae.setOpen(!1);else if(S==="bread"){const R=nt.includes("bread");es.forEach((O,Q)=>ve.setShared(Q,R)),ve.setBaskets(R)}else if(S==="sheep")F.setLostAt(nt.includes("sheep")?"fold":"hill");else if(S!=="home")ci(S,nt.includes(S));else{const R=nt.includes("home");j.visible=R,P=R?"feast":"wait",mt=[...wr]}}function Ii(S){var Q;const R=$n(S);Ue!==null&&_e(),Rt&&ci(Rt.key,!0),Rt=null,K=qy(S,Dt),U=null,b=null,D=[],Vs(S),S==="bread"&&(es.forEach((bt,ft)=>ve.setShared(ft,!1)),ve.setBaskets(!1),Lt.add(ee)),S==="sheep"&&(F.setLostAt("hill"),Lt.add(se)),(S==="creation"||S==="cana")&&ci(S,!1),R.extra&&ci(S,!1),S==="zacchaeus"&&Oe.setActive(!0),S==="jonah"&&Ze.setActive(!0),S==="noah"&&(ci("noah",!1),wt.setRain(!0)),S==="samaritan"&&(ci("samaritan",!1),hn=[v.x-1.6,v.z-1.6],Re.startPassers()),S==="home"&&(j.visible=!1,P="wait",mt=[...wr]);const O=Vc(fe);R.time==="night"&&O.night<.6?(lt=ga(fe,.86,ii),_t("🌙 밤이 되는 중이에요…",2200)):R.time==="dusk"&&!(O.dusk>.4&&O.phase>.5)?(lt=ga(fe,.73,ii),_t("🌇 해가 지는 중이에요…",2200)):R.time==="before-dawn"&&!(O.phase>.05&&O.phase<.18)&&(lt=ga(fe,.1,ii),_t("🌌 새벽이 오기 전, 어두운 밤이에요…",2200)),w=Dt+1.5,Ht("story",`${Qi(R)} · 이야기 여정`,`${R.emoji} ${R.title}`,R.intro,4200),(Q=window.portalBeacon)==null||Q.trackAction(),B(),Ne()}function Ya(S){if(!K)return;const R=K.key;K=null,Fn(),yn($n(R),null),!S||R==="water"?Vs(R):$n(R).extra&&(Rt={key:R,until:Dt+9}),B(),Ne()}function Ah(S){try{de??(de=new AudioContext);const R=de.currentTime,O=de.createOscillator(),Q=de.createGain();O.type="sawtooth",O.frequency.setValueAtTime(520,R),O.frequency.linearRampToValueAtTime(430,R+.45);const bt=de.createOscillator(),ft=de.createGain();bt.frequency.value=22,ft.gain.value=30,bt.connect(ft).connect(O.frequency),Q.gain.setValueAtTime(1e-4,R),Q.gain.exponentialRampToValueAtTime(Math.max(2e-4,.05*S),R+.05),Q.gain.exponentialRampToValueAtTime(1e-4,R+.5),O.connect(Q).connect(de.destination),O.start(R),bt.start(R),O.stop(R+.52),bt.stop(R+.52)}catch{}}function Rh(){if(!K||W!==null)return null;const S=xr(K);return S.hidden?null:S.targets.includes("father")?mt:Mu(K,v.x,v.z)}function Ch(){if(!K)return"";const S=xr(K);if(K.key==="sheep"&&K.step===0){const R=yu(Math.hypot(gr[0]-v.x,gr[1]-v.z));return R>.88?"바로 옆이에요!":R>.7?"메에— 아주 가까워요":R>.45?"메에— 소리가 커져요":R>.2?"메에… 멀리서 들려요":"소리가 안 들려요"}if(K.key==="creation")return`${S.hint} (${K.done.size}/7일)`;if(K.key==="noah"&&K.step===0)return`${S.hint} (${K.done.size}/7쌍)`;if(K.key==="cana"&&K.step<6){const R=Math.floor(K.step/2)*2+(K.step%2===1?K.done.size:0);return`${S.hint} · 항아리 ${R}/6`}return K.key==="bread"&&K.step===0?`${S.hint} (${K.done.size}/${S.targets.length}) · 떡 5 · 물고기 2`:K.key==="water"&&K.step===1?J>.05?"가라앉고 있어요! 불빛 쪽으로 눈을 돌려요":S.hint:S.targets.length>1?`${S.hint} (${K.done.size}/${S.targets.length})`:S.hint}function zd(S){var O;const R=$n(S.key);switch(S.effect){case"create":case"rest":{const Q=S.kind==="step"?S.done:7;Nt.setDay(Q),Q===1&&(lt=ga(fe,.3,ii));const bt=[["💡 빛이 생겼어요","깜깜한 어둠 속에 첫 빛이 비쳐요"],["☁️ 하늘과 물","위로는 구름, 아래로는 물이 나뉘어요"],["🌱 땅과 풀과 나무","분수 둘레에 풀꽃과 나무가 자라요"],["☀️ 해와 달","낮과 밤을 비출 빛이 걸렸어요"],["🐟 물고기와 새","물에는 물고기, 하늘에는 새가 날아요"],["🐄 들짐승과 사람","동물들이 모이고, 사람도 함께 있어요"]];Q<7?Ht("story",`${["첫","둘","셋","넷","다섯","여섯"][Q-1]}째 날`,bt[Q-1][0],bt[Q-1][1],2400):Qn(1);break}case"gather":{const Q=fo.findIndex(bt=>bt===S.at);if(Q>=0&&!Gn.includes(Q)){Gn.push(Q);const bt=wt.pairs[Q].position;Pi.push([bt.x,bt.z]),_t(`🐾 ${a1[Dd[Q]]} 한 쌍이 따라와요 (${Gn.length}/${fo.length})`,2e3)}Gn.length===fo.length&&Ht("story","노아의 방주","🐾 일곱 쌍이 다 모였어요","서쪽 바닷가의 방주로 데려가요.",2800);break}case"rainbow":Gn.forEach(Q=>wt.resetPair(Q,!0)),Gn=[],Pi=[],wt.setRain(!1),wt.setRainbow(!0);break;case"draw":Lt.add(Vt),_t("🪣 물을 길었어요",1400);break;case"pour":case"wine":{const Q=br.findIndex(bt=>bt===S.at);Q>=0&&ie.setFilled(Q,!0),(S.effect==="wine"||S.kind==="step"&&S.done===S.total)&&Lt.remove(Vt),S.effect==="wine"&&(ie.setWine(!0),Lt.add(ge),Ht("story","가나의 혼인잔치","🍷 물이 포도주가 되었어요","한 잔 떠서 잔치를 맡은 이에게 가져가요."));break}case"wedding":Lt.remove(ge),ie.setFeast(!0);break;case"bandage":Re.setStage("bandaged"),_t("🩹 상처를 씻고 싸맸어요",1800);break;case"mount":Re.setStage("riding"),_t("🫏 나그네를 나귀에 태웠어요. 천천히 걸어요",2400);break;case"inn":Re.setStage("inn"),hn=null;break;case"sea-open":zc(!0),ae.setOpen(!0),Ht("story","홍해를 건너다","🌊 바다가 갈라졌어요!","양옆에 물이 벽처럼 섰어요. 마른 땅을 밟고 건너요.");break;case"sea-close":zc(!1),ae.setOpen(!1);break;case"share":{let Q=0;es.forEach(([bt,ft],ce)=>{Math.hypot(bt-v.x,ft-v.z)<Math.hypot(es[Q][0]-v.x,es[Q][1]-v.z)&&(Q=ce)}),ve.setShared(Q,!0),S.kind==="step"&&_t(`🍞 나눴어요 (${S.done}/${S.total}) · 바구니는 그대로 떡 5개, 물고기 2마리`,2200);break}case"baskets":ve.setBaskets(!0),Lt.remove(ee);break;case"carry":Lt.add(F.lost),F.lost.position.set(0,1.55,-.35),F.lost.rotation.set(0,Math.PI/2,0),F.lost.scale.setScalar(.62),Ah(1),Ht("story","잃은 양 한 마리","🐑 찾았다!","어깨에 메고 우리로 돌아가요.");break;case"fold":Lt.remove(se),F.setLostAt("fold");break;case"father-run":P="run",_t("🏮 저 멀리 대문에서 누군가 달려와요",2600);break;case"embrace":P="walk",Qn(1),Ht("story","돌아온 아들","🤗 아버지가 꼭 안아 줘요",'"어서 오너라. 잔치를 열자꾸나."');break;case"feast":P="feast",j.visible=!0,n.lanterns.forEach((Q,bt)=>f.setLantern(bt,!0));break;case"blocked":_t("👀 키 큰 이웃들에 가려 하나도 안 보여요. 저 느티나무라면…",3200);break;case"climb":case"see":W=S.kind==="step"?S.done-1:null,b=null,D=[],S.effect==="climb"?_t(`🌳 영차! (${(W??0)+1}/3)`,1e3):(Oe.setStage("passing"),C=Ta([Ea[2][0],Ea[2][2]],[22,606]),L=.42,Ht("story","삭개오","🏮 등불 행렬이 보여요!","환한 빛이 마을 길을 따라 다가와요."));break;case"down":W=null,fn(16.8,596.3,[40,597.5]),Oe.setStage("stopped"),Ht("story","삭개오",'"어서 내려오너라"','"오늘은 네 집에 머물고 싶구나."');break;case"welcome":Oe.setStage("home"),_t("🍚 손님을 맞아 밥상을 차렸어요. 이제 이웃에게 갚을 차례예요",2800);break;case"repay":case"fourfold":{const Q=Is.findIndex(bt=>bt===S.at);Q>=0&&Oe.setRepaid(Q,!0),S.kind==="step"&&_t(`🪙 한 닢은 네 닢으로 (${S.done}/${S.total})`,1600);break}case"sail":Se.setStage("sea"),ct=Dt,et=!1,Ht("story","물 위를 걷다","✨ 물 위에 빛이 있어요","불빛을 화면 가운데 두고 걸어요. 눈을 돌리면 가라앉아요.",4200);break;case"calm":J=0,Se.setStage("calm"),Ht("story","물 위를 걷다","🤝 두려워하지 않아도 돼요","바람이 멎었어요. 함께 배로 돌아가요.");break;case"ashore":break;case"storm":Ze.setStage("storm"),wt.setRain(!0),Ht("story","요나와 큰 물고기","⛈️ 폭풍이 몰아쳐요!","뱃머리 앞으로 커다란 물고기가 떠올라요.");break;case"swallow":Ze.setStage("belly"),wt.setRain(!1),Ht("story","요나와 큰 물고기","🐋 물고기 뱃속","깜깜하지만 다친 데는 없어요. 등불을 켜 볼까요?");break;case"lamp":case"three-days":{const Q=bh.findIndex(bt=>bt===S.at);Q>=0&&Ze.setLamp(Q,!0),_t(S.effect==="three-days"?"🏮 셋째 날. 안쪽에서 따뜻한 빛이 비쳐요":`🏮 ${S.kind==="step"&&S.done===2?"둘째":"첫째"} 날이 지나요`,2e3);break}case"spit":Ze.setStage("ashore"),Ht("story","요나와 큰 물고기","🏖️ 다시 땅을 밟았어요","물고기가 바닷가에 내려 주고 돌아가요.");break;case"city":Ze.setStage("city");break}if(S.kind==="step"&&K&&R.extra&&yn(R,xr(K).zone??null),S.kind==="done"){nt.includes(S.key)||nt.push(S.key),fr(gt,nt),Ya(!0);const Q=!R.extra&&ql(nt)===null;Ht("ok",`${Qi(R)} 끝 · 모티브: ${R.motif}`,`${R.emoji} ${R.title}`,R.outro,5200),(O=window.portalBeacon)==null||O.trackAction(),Q?window.setTimeout(()=>_t("📖 처음 이레부터 잔치까지, 이야기 여정을 모두 마쳤어요. 함께 걸어 줘서 고마워요!",6e3),5400):Si.every(bt=>nt.includes(bt.key))&&R.extra?window.setTimeout(()=>_t("📖 덧붙인 이야기 세 편도 모두 만났어요. 고마워요!",5e3),5400):$()}}function Ph(S=!1){if(!K)return;const R=$y(K,v.x,v.z,Dt,{act:S,father:mt});if(R&&zd(R),!K)return;const O=Ft("run-p");O&&(O.textContent=Ch());const Q=Ft("run-t");if(Q){const bt=Dt-K.startedAt;Q.textContent=`${Math.floor(bt/60)}:${String(Math.floor(bt%60)).padStart(2,"0")}`}if(K.key==="sheep"&&K.step===0&&Dt>w){const bt=yu(Math.hypot(gr[0]-v.x,gr[1]-v.z));w=Dt+2.6-bt*1.4,bt>.15&&Ah(bt*bt)}}function Fd(S){if((K==null?void 0:K.key)!=="water"||K.step!==1)return;const R=[v.x,v.z],O=Dt-ct,Q=_a?0:Jy(O);C+=Q*S,Q&&!et&&(et=!0,_t(ts?"💨 바람이 불어요! 화면을 끌어 불빛을 다시 봐요":"💨 바람이 불어요! 마우스로 끌어 불빛을 다시 봐요",3e3)),J=Ky(J,jy(C,R,ss),S,ts?1.05:Id),J>=1&&(J=0,ct=Dt,fn(...is.water.spawn,ss),_t("🤝 손을 내밀어 건져 주었어요. 불빛을 보며 다시 걸어 봐요",3400))}const Ih={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyQ:"q",KeyZ:"q",KeyC:"c"};addEventListener("keydown",S=>{var O;if(Ft("intro").hidden===!1||S.target.closest("input, textarea, summary, a, button")&&S.code!=="Escape"&&(S.code==="Space"||S.code==="Enter")||!Ft("bigmap").hidden&&S.code!=="KeyM"&&S.code!=="Escape")return;const R=Ih[S.code];R?(Ot.add(R),R!=="q"&&R!=="c"&&(b=null,D=[],st&&(st=0)),S.preventDefault()):S.code==="Space"?(H=!0,S.preventDefault()):S.code==="KeyE"&&!S.repeat?rn():S.code==="KeyH"&&!S.repeat?Nn():S.code==="Digit1"&&!S.repeat?Qn(1):S.code==="Digit2"&&!S.repeat?Qn(2):S.code==="KeyM"&&!S.repeat?Gs():S.code==="KeyR"&&!S.repeat?(G=!G,Ft("btn-run").setAttribute("aria-pressed",String(G)),_t(G?"🏃 달리기 켜짐":"🚶 걷기",1200)):S.code==="Enter"&&Y?(O=Ft("card").querySelector("[data-open]"))==null||O.click():S.code==="Escape"&&(Ra.open=!1,Ft("bigmap").hidden||Gs(!1),je&&qe()),S.shiftKey&&Ot.add("shift")}),addEventListener("keyup",S=>{const R=Ih[S.code];R&&Ot.delete(R),S.shiftKey||Ot.delete("shift")}),addEventListener("blur",()=>Ot.clear());const Lh=new Lf;let Wn=null,Za=!1;if(i.addEventListener("pointerdown",S=>{i.setPointerCapture(S.pointerId),Wn={id:S.pointerId,x:S.clientX,y:S.clientY,moved:!1}}),i.addEventListener("pointermove",S=>{if(!Wn||Wn.id!==S.pointerId)return;const R=S.clientX-Wn.x,O=S.clientY-Wn.y;!Wn.moved&&Math.hypot(R,O)<5||(Wn.moved=!0,Za=!0,i.classList.add("dragging"),C-=R*.006,L=Math.min(1.25,Math.max(.08,L+O*.004)),Wn.x=S.clientX,Wn.y=S.clientY)}),i.addEventListener("pointerup",S=>{if(!Wn||Wn.id!==S.pointerId)return;const R=!Wn.moved;if(Wn=null,Za=!1,i.classList.remove("dragging"),!R||Ue!==null)return;const O=i.getBoundingClientRect();Lh.setFromCamera(new dt((S.clientX-O.left)/O.width*2-1,-((S.clientY-O.top)/O.height)*2+1),_);const Q=Lh.intersectObjects(u,!1)[0];Q&&(D=[],b=[Q.point.x,Q.point.z],z=!1,k=0)}),i.addEventListener("wheel",S=>{S.preventDefault(),E=Math.min(40,Math.max(5,E*(1+Math.sign(S.deltaY)*.1)))},{passive:!1}),ts){document.querySelector(".intro-keys").innerHTML="<li>왼쪽 원으로 이동</li><li>노란 버튼: 타기·대화</li><li>끌어서 시점</li><li>지도 눌러 크게</li>";const S=Ft("joy"),R=Ft("joy-knob");let O=null;const Q=ft=>{const ce=S.getBoundingClientRect();let Yt=(ft.clientX-(ce.left+ce.width/2))/(ce.width/2),Ke=(ft.clientY-(ce.top+ce.height/2))/(ce.height/2);const He=Math.hypot(Yt,Ke);He>1&&(Yt/=He,Ke/=He),Z.x=Yt,Z.y=-Ke,R.style.transform=`translate(${Yt*34}px, ${Ke*34}px)`,b=null,st=0};S.addEventListener("pointerdown",ft=>{O=ft.pointerId,S.setPointerCapture(ft.pointerId),Q(ft)}),S.addEventListener("pointermove",ft=>ft.pointerId===O&&Q(ft));const bt=()=>{O=null,Z.x=Z.y=0,R.style.transform=""};S.addEventListener("pointerup",bt),S.addEventListener("pointercancel",bt),Ft("btn-jump").addEventListener("click",()=>Ue!==null?Nn():H=!0),Ft("btn-run").addEventListener("click",()=>{G=!G,Ft("btn-run").setAttribute("aria-pressed",String(G))}),Ft("btn-act").addEventListener("click",rn),Ft("btn-emote").addEventListener("click",()=>Qn(st===1?2:1))}const Do=-580,Uo=-580,Dh=1160,Od=1450,We=lr?1:1.4,ps=document.createElement("canvas");ps.width=Math.round(Dh*We),ps.height=Math.round(Od*We),(function(){const R=ps.getContext("2d"),O=ft=>(ft-Do)*We,Q=ft=>(ft-Uo)*We;R.fillStyle="#9ed8e6",R.fillRect(0,0,ps.width,ps.height);const bt=(ft,ce,Yt,Ke)=>{R.beginPath();for(let He=0;He<=160;He++){const en=He/160*Math.PI*2,_i=Yt(en)-Ke,xi=ft+_i*Math.cos(en),vi=ce-_i*Math.sin(en);He?R.lineTo(O(xi),Q(vi)):R.moveTo(O(xi),Q(vi))}R.closePath()};for(const[ft,ce]of[[0,"#efe0bd"],[8,"#cfe7b5"]])bt(0,0,Yt=>Ro(Yt)/On,ft),R.fillStyle=ce,R.fill(),bt(Rn.x,Rn.z,mh,ft),R.fillStyle=ce,R.fill();R.fillStyle="#bfe0a2";for(const ft of e.parks)R.fillRect(O(ft.x-ft.hx),Q(ft.z-ft.hz),ft.hx*2*We,ft.hz*2*We);R.strokeStyle="#ffffff";for(const ft of e.roads)R.lineWidth=Math.max(2,ft.width*We),R.beginPath(),ft.horizontal?(R.moveTo(O(ft.from),Q(ft.at)),R.lineTo(O(ft.to),Q(ft.at))):(R.moveTo(O(ft.at),Q(ft.from)),R.lineTo(O(ft.at),Q(ft.to))),R.stroke();R.fillStyle="rgba(113, 113, 122, 0.4)";for(const ft of e.buildings)R.fillRect(O(ft.x-ft.hx),Q(ft.z-ft.hz),ft.hx*2*We,ft.hz*2*We);R.strokeStyle="#f8f5ee",R.lineCap="round",R.lineWidth=4*We;for(const ft of Pe)R.beginPath(),R.moveTo(O(0),Q(0)),R.lineTo(O(ft.door[0]),Q(ft.door[1])),R.stroke();R.lineWidth=6*We,R.beginPath(),R.moveTo(O(0),Q(0)),R.lineTo(O(0),Q($t.z0)),R.stroke(),R.fillStyle="#d6cdbb",R.fillRect(O($t.x-$t.half),Q($t.z0),$t.half*2*We,($t.z1-$t.z0)*We),R.beginPath(),R.arc(O(0),Q(0),wi*We,0,Math.PI*2),R.fillStyle="#f8f5ee",R.fill(),R.strokeStyle="#e2cfa8";for(const ft of n.lanes)R.lineWidth=ft.width*We,R.beginPath(),R.moveTo(O(ft.a[0]),Q(ft.a[1])),R.lineTo(O(ft.b[0]),Q(ft.b[1])),R.stroke();R.fillStyle="#4b5563";for(const ft of n.houses)R.fillRect(O(ft.x-ft.hx),Q(ft.z-ft.hz),ft.hx*2*We,ft.hz*2*We);R.fillStyle="#6fb7c4",R.beginPath(),R.ellipse(O(De.x),Q(De.z),De.rx*We,De.rz*We,0,0,Math.PI*2),R.fill(),R.fillStyle="#b4432f",R.fillRect(O(n.pavilion.x-4),Q(n.pavilion.z-4),8*We,8*We)})();const ja=Ft("minimap"),Xt=ja.getContext("2d"),ms=120;function Bd(){if(xt){const S=xu(xt,n,v.x,v.z);if(S)return{pts:V(S[0],S[1]),label:""}}if(K){const S=Rh();return S?{pts:K.key==="sea"?[S]:V(S[0],S[1]),label:""}:null}return U?b?{pts:[b,...D],label:U.label}:{pts:V(U.x,U.z),label:U.label}:null}function kd(){const S=ja.width,R=S/2/ms,O=Math.cos(C),Q=Math.sin(C),bt=(Jt,Le)=>{const pn=(Jt-v.x)*R,yt=(Le-v.z)*R;return[S/2+pn*O-yt*Q,S/2+pn*Q+yt*O]},ft=([Jt,Le],pn)=>{const yt=Jt-S/2,le=Le-S/2,he=Math.hypot(yt,le),ze=S/2-pn;return he>ze?[S/2+yt/he*ze,S/2+le/he*ze]:[Jt,Le]};Xt.setTransform(1,0,0,1,0,0),Xt.fillStyle="#9ed8e6",Xt.fillRect(0,0,S,S),Xt.save(),Xt.translate(S/2,S/2),Xt.rotate(C),Xt.scale(R/We,R/We),Xt.translate(-(v.x-Do)*We,-(v.z-Uo)*We),Xt.drawImage(ps,0,0),Xt.restore();const ce=Bd();if(ce){const Jt=[bt(v.x,v.z),...ce.pts.map(([pn,yt])=>bt(pn,yt))];for(const[pn,yt]of[[9,"rgba(66, 32, 6, 0.55)"],[5,"#facc15"]])Xt.lineWidth=pn,Xt.strokeStyle=yt,Xt.lineJoin="round",Xt.lineCap="round",Xt.beginPath(),Jt.forEach(([le,he],ze)=>ze?Xt.lineTo(le,he):Xt.moveTo(le,he)),Xt.stroke();const Le=ft(Jt[Jt.length-1],14);Xt.beginPath(),Xt.arc(Le[0],Le[1],9,0,Math.PI*2),Xt.fillStyle="#facc15",Xt.fill(),Xt.lineWidth=3,Xt.strokeStyle="#422006",Xt.stroke()}Xt.fillStyle="#eab308",Xi.forEach((Jt,Le)=>{if(pt.has(Le)||Math.hypot(Jt.x-v.x,Jt.z-v.z)>ms)return;const[pn,yt]=bt(Jt.x,Jt.z);Xt.beginPath(),Xt.arc(pn,yt,4.5,0,Math.PI*2),Xt.fill()});for(const Jt of Un){if(Jt.id===Ue||Math.hypot(Jt.x-v.x,Jt.z-v.z)>ms)continue;const[Le,pn]=bt(Jt.x,Jt.z);Xt.fillStyle="#0d9488",Xt.fillRect(Le-5,pn-5,10,10)}for(const Jt of As){if(Math.hypot(Jt.x-v.x,Jt.z-v.z)>ms)continue;const[Le,pn]=bt(Jt.x,Jt.z);Xt.beginPath(),Xt.arc(Le,pn,5,0,Math.PI*2),Xt.fillStyle="#ffffff",Xt.fill(),Xt.lineWidth=2.5,Xt.strokeStyle="#7c3aed",Xt.stroke()}const Yt=(Jt,Le,pn,yt=16)=>{Xt.beginPath(),Xt.arc(Jt[0],Jt[1],yt,0,Math.PI*2),Xt.fillStyle=Le,Xt.fill(),Xt.lineWidth=3,Xt.strokeStyle="#ffffff",Xt.stroke(),Xt.fillStyle="#ffffff",Xt.font=`bold ${yt+1}px sans-serif`,Xt.textAlign="center",Xt.textBaseline="middle",Xt.fillText(pn,Jt[0],Jt[1]+1)};if(!xt&&Tt==="tour")for(const Jt of Yn)Math.hypot(Jt.start[0]-v.x,Jt.start[1]-v.z)<ms*1.6&&Yt(ft(bt(...Jt.start),18),"#eab308",Jt.emoji,13);if(!K&&Tt==="story")for(const Jt of ma(nt)){const Le=$n(Jt);Math.hypot(Le.start[0]-v.x,Le.start[1]-v.z)<ms*(Le.extra?1:2.5)&&Yt(ft(bt(...Le.start),18),"#7c3aed",Le.emoji,13)}(K==null?void 0:K.key)==="home"&&P!=="wait"&&Yt(ft(bt(...mt),14),"#78716c","🏠",10);for(const Jt of Pe)Yt(ft(bt(Jt.x,Jt.z),20),ht.has(Jt.key)?"#059669":"#4f46e5",String(Jt.no));const Ke=ft(bt(v.x,v.z-ms*3),13),He=Ft("map-n");He.style.left=`${Ke[0]/S*100}%`,He.style.top=`${Ke[1]/S*100}%`;const en=Math.sin(v.heading),_i=Math.cos(v.heading),xi=en*O-_i*Q,vi=en*Q+_i*O;Xt.save(),Xt.translate(S/2,S/2),Xt.rotate(Math.atan2(xi,-vi)),Xt.beginPath(),Xt.moveTo(0,-17),Xt.lineTo(12,12),Xt.lineTo(0,6),Xt.lineTo(-12,12),Xt.closePath(),Xt.fillStyle=Ue!==null?"#0d9488":"#18181b",Xt.fill(),Xt.strokeStyle="#ffffff",Xt.lineWidth=3,Xt.stroke(),Xt.restore()}ja.addEventListener("click",()=>Gs(!0));const qi=Ft("bigmap-canvas"),Ye=qi.getContext("2d"),No=qi.width/Dh,Li=(S,R)=>[(S-Do)*No,(R-Uo)*No];function Hd(){Ye.drawImage(ps,0,0,qi.width,qi.height),Ye.font="700 16px Pretendard, sans-serif",Ye.textAlign="center",Ye.fillStyle="rgba(24, 24, 27, 0.75)";const[S,R]=Li(Rn.x+95,Rn.z-150);Ye.fillText("🏯 한옥 마을",S,R);const[O,Q]=Li($t.x+30,($t.z0+$t.z1)/2);Ye.fillText("돌다리",O,Q);const bt=(Yt,Ke,He,en)=>{Ye.beginPath(),Ye.arc(Yt[0],Yt[1],en,0,Math.PI*2),Ye.fillStyle=Ke,Ye.fill(),Ye.lineWidth=3,Ye.strokeStyle="#fff",Ye.stroke(),Ye.fillStyle="#fff",Ye.font=`bold ${en}px sans-serif`,Ye.textBaseline="middle",Ye.fillText(He,Yt[0],Yt[1]+1)};if(Tt==="tour")for(const Yt of Yn)bt(Li(...Yt.start),"#eab308",Yt.emoji,15);else for(const Yt of ma(nt))bt(Li(...$n(Yt).start),"#7c3aed",$n(Yt).emoji,15);for(const Yt of Pe)bt(Li(Yt.x,Yt.z),ht.has(Yt.key)?"#059669":"#4f46e5",String(Yt.no),15);const[ft,ce]=Li(v.x,v.z);Ye.beginPath(),Ye.arc(ft,ce,8,0,Math.PI*2),Ye.fillStyle="#18181b",Ye.fill(),Ye.lineWidth=3,Ye.strokeStyle="#facc15",Ye.stroke()}function Gs(S=Ft("bigmap").hidden){Ft("bigmap").hidden=!S,S?Hd():i.focus()}Ft("bigmap-close").addEventListener("click",()=>Gs(!1)),Ft("bigmap").addEventListener("click",S=>{S.target===Ft("bigmap")&&Gs(!1)}),qi.addEventListener("click",S=>{const R=qi.getBoundingClientRect(),O=(S.clientX-R.left)/R.width*qi.width,Q=(S.clientY-R.top)/R.height*qi.height;Gs(!1);for(const ce of Pe){const[Yt,Ke]=Li(ce.x,ce.z);if(Math.hypot(O-Yt,Q-Ke)<22)return Ut(ce.key)}if(Tt==="story")for(const ce of ma(nt)){const Yt=$n(ce),[Ke,He]=Li(...Yt.start);if(Math.hypot(O-Ke,Q-He)<22&&!K)return Bt(Yt.start[0],Yt.start[1],`${Yt.emoji} ${Qi(Yt)} ${Yt.title}`)}for(const ce of Yn){const[Yt,Ke]=Li(...ce.start);if(Tt==="tour"&&Math.hypot(O-Yt,Q-Ke)<22&&!xt)return Bt(ce.start[0],ce.start[1],`${ce.emoji} ${ce.title}`)}const bt=O/No+Do,ft=Q/No+Uo;yo(bt,ft,m)||Bt(bt,ft,"📍 고른 곳")});const Vd=new te("#d4eaf7"),Gd=new te("#f7c59f"),Wd=new te("#1b2140"),Ka=new te,Xd=h.material,qd=new te("#7cc6e2"),$d=new te("#1e3a5f"),Yd=new te("#4b5563");let Uh="";function Zd(){const S=Vc(fe);Ka.copy(Vd).lerp(Gd,S.dusk*.85).lerp(Wd,S.night).lerp(Yd,Wt*.8*(1-S.night)),o.background.copy(Ka),o.fog.color.copy(Ka),c.intensity=.15+2.3*S.sun*(1-.65*Wt),c.color.set("#fff6e8").lerp(new te("#ffb070"),S.dusk),l.intensity=.5+1.4*S.sun*(1-.35*Wt),l.color.set("#ffffff").lerp(new te("#7d8ad6"),S.night),l.groundColor.set("#a9c99a").lerp(new te("#2b3350"),S.night),Xd.color.copy(qd).lerp($d,S.night),f.setNight(S.night),p.setNight(S.night);for(const O of Or)O.setHeadlight(S.night);const R=S.night>.5?"🌙 밤":S.dusk>.4?S.phase<.5?"🌅 새벽":"🌇 노을":"☀️ 낮";return R!==Uh&&(Uh=R,Ft("clock").textContent=R),S.night}function Nh(){const S=i.getBoundingClientRect();t.setSize(S.width,S.height,!1),_.aspect=S.width/Math.max(1,S.height),_.fov=_.aspect<.8?70:55,_.updateProjectionMatrix()}addEventListener("resize",Nh),Nh();const zh=new N,Fh=new N,ti=new N;let zo=!0,Ja=0,Oh=0;const Bh=new l0,Qa=new Lf,kh=[];o.traverse(S=>{["buildings","landmark","houses","gate","pavilion","belly"].includes(S.name)&&kh.push(S)});function jd(S){const R=Ue!==null?Math.max(E,16):W!==null?Math.min(E,9):Fc()==="belly"?Math.min(E,11):E,O=Ue!==null?Math.min(L,.32):L,Q=v.x+Math.sin(C)*Math.cos(O)*R,bt=v.z+Math.cos(C)*Math.cos(O)*R;let ft=v.y+1.7+Math.sin(O)*R;const ce=new N(v.x,v.y+1.6,v.z),Yt=new N(Q,ft,bt),Ke=Yt.distanceTo(ce);Qa.set(ce,Yt.sub(ce).normalize()),Qa.far=Ke;const He=Qa.intersectObjects(kh,!0)[0],en=He?Math.max(2.2,He.distance-.7)/Ke:1,_i=v.x+(Q-v.x)*en,xi=v.z+(bt-v.z)*en;ft=v.y+1.7+(ft-v.y-1.7)*en,ft=Math.max(ft,Zt(_i,xi)+1.2),ti.set(_i,ft,xi);const vi=zo||_a?1:1-Math.exp(-S*10);zh.lerp(ti,vi),Fh.lerp(ti.set(v.x,v.y+1.6,v.z),zo?1:1-Math.exp(-S*14)),_.position.copy(zh),_.lookAt(Fh),zo=!1}function Hh(S,R,O,Q){ti.set(S,R,O);const bt=ti.distanceTo(_.position);return ti.project(_),ti.z<1&&bt<Q&&Math.abs(ti.x)<1.1&&Math.abs(ti.y)<1.1?[(ti.x+1)/2*i.clientWidth,(1-ti.y)/2*i.clientHeight]:null}let Vh="";function Gh(){const S=Bh.getDelta(),R=Math.min(.05,S),O=Bh.elapsedTime;Dt+=R,lt!==null?(fe=Math.min(lt,fe+Math.min(1,S)*ii*.12),fe>=lt&&(lt=null)):_a||(fe+=R),Wt+=(((K==null?void 0:K.key)==="jonah"&&Fc()==="ship"?1:0)-Wt)*Math.min(1,R*1.5),Oh=Zd(),Ot.has("q")&&(C+=R*1.8),Ot.has("c")&&(C-=R*1.8);const Q=(Ot.has("f")?1:0)-(Ot.has("b")?1:0)+Z.y,bt=(Ot.has("r")?1:0)-(Ot.has("l")?1:0)+Z.x;let ft=0;if(Ue!==null){const yt=ay(Un[Ue],{throttle:Math.max(-1,Math.min(1,Q)),steer:Math.max(-1,Math.min(1,bt))},R,m);if(Un[Ue]=yt,yt.bumped&&Math.abs(yt.speed)>2&&_t("쿵! 💥",700),v={...v,x:yt.x,z:yt.z,y:yt.y,heading:yt.heading,moving:Math.abs(yt.speed)>.2,grounded:!0,vy:0},ft=Math.abs(yt.speed),Br+=(bt-Br)*Math.min(1,R*8),!Za&&!Ot.has("q")&&!Ot.has("c")&&Math.abs(yt.speed)>1){const le=yt.heading+Math.PI,he=Math.atan2(Math.sin(le-C),Math.cos(le-C));C+=he*Math.min(1,R*2.5)}}else if(W!==null){const[yt,le,he]=Ea[W],ze=1-Math.exp(-R*9),Sn=Zt(_r[0],_r[1])+le;v={...v,x:v.x+(yt-v.x)*ze,z:v.z+(he-v.z)*ze,y:v.y+(Sn-v.y)*ze,vy:0,grounded:!0,moving:!1},W===2&&(v.heading=.35),H=!1,b=null}else{const yt=G||Ot.has("shift")||Math.hypot(Z.x,Z.y)>.95;let[le,he]=_M({forward:Q,right:bt,run:yt,yaw:C});if(le===0&&he===0&&b){const Sn=vM(v,b,yt||z);Sn?[le,he]=Sn:b=D.shift()??null}J>0&&(le*=1-.7*J,he*=1-.7*J);const ze=[v.x,v.z];v=xM(v,le,he,H&&!st,R,m),H=!1,b&&Math.hypot(v.x-ze[0],v.z-ze[1])<.01?(k+=R,k>.6&&(b=null,D=[])):k=0,ft=Math.hypot(le,he)*(v.moving?1:0),ft>.5&&st&&(st=0)}st&&Dt>tt&&(st=0),v.grounded&&!St&&(ot=O),St=v.grounded;const ce=Ue!==null?Un[Ue]:null;Ct.position.set(v.x,v.y+(ce?.55:0)-J*1.5,v.z);const Yt=v.heading-Ct.rotation.y;Ct.rotation.y+=Math.atan2(Math.sin(Yt),Math.cos(Yt))*Math.min(1,R*(ce?20:12)),ce&&Ct.position.add(ti.set(-Math.sin(ce.heading)*.25,0,-Math.cos(ce.heading)*.25)),Ct.animate(O,{speed:ft,grounded:v.grounded,emote:st,riding:!!ce,landed:O-ot}),Un.forEach((yt,le)=>{const he=Or[le];he.position.set(yt.x,yt.y,yt.z),he.rotation.y=yt.heading,he.setSpeed(yt.speed*R*20,le===Ue?Br:0)}),As.forEach((yt,le)=>{const he=Po[le],Sn=Math.hypot(v.x-yt.x,v.z-yt.z)<6?Math.atan2(v.x-yt.x,v.z-yt.z):yt.heading,Fo=Math.atan2(Math.sin(Sn-he.rotation.y),Math.cos(Sn-he.rotation.y));he.rotation.y+=Fo*Math.min(1,R*4),he.animate(O+le*1.7,{speed:0,grounded:!0,emote:(je==null?void 0:je.npc)===yt?1:0,riding:!1,landed:9})}),je&&Math.hypot(v.x-je.npc.x,v.z-je.npc.z)>bd+2&&qe();const Ke=dy(Xi,pt,v.x,v.z);if(Ke.length){for(const le of Ke)pt.add(le),kr.pop(le);fr(M,[...pt]),B();const yt=Ft("coin-count");yt.classList.remove("bump"),yt.offsetWidth,yt.classList.add("bump"),pt.size>=ho?Ht("ok","COLLECTION","🪙 엽전 30개 완성!","섬 구석구석을 다 돌아봤네요. 고마워요!"):_t(`🪙 엽전 ${pt.size}/${ho}`,900)}zn(),Ph(),Fd(R),kr.update(O,pt),Hr.visible=Tt==="tour",Hr.update(O,(xt==null?void 0:xt.key)??(K?"delivery":null)),Io.update(O,(xt==null?void 0:xt.key)==="errors"?xt.done:kt.errors?new Set([0,1,2,3,4]):new Set,(xt==null?void 0:xt.key)==="errors");const He=xt?xu(xt,n,v.x,v.z):Rh();Lo.place((He==null?void 0:He[0])??0,(He==null?void 0:He[1])??0,!!He&&(xt==null?void 0:xt.key)!=="errors",O);const en=Tt==="story";if(ve.visible=F.visible=en,j.visible=en&&(P==="feast"||nt.includes("home")),it.update(O,K||!en?new Set:ma(nt)),ae.update(O,R),Nt.visible=wt.visible=ie.visible=Re.visible=en,en)if(Nt.update(O),ie.update(O),wt.update(O,R,Ct.position),Gn.length&&(Pi=bu(Pi,[v.x,v.z],2.6),Gn.forEach((yt,le)=>{const he=wt.pairs[yt],[ze,Sn]=Pi[le],Fo=Math.hypot(ze-he.position.x,Sn-he.position.z);Fo>.001&&(he.rotation.y=Math.atan2(ze-he.position.x,Sn-he.position.z)),he.position.set(ze,Zt(ze,Sn),Sn),he.animals.forEach(Kd=>Kd.animate(O,Fo/Math.max(R,.001)/4))})),wt.pairs.forEach((yt,le)=>{Gn.includes(le)||yt.animals.forEach(he=>he.animate(O,0))}),(K==null?void 0:K.key)==="samaritan"&&hn){const yt=hn;hn=bu([hn],[v.x,v.z],2.2)[0];const le=Math.hypot(hn[0]-yt[0],hn[1]-yt[1]);le>.001&&(ks=Math.atan2(hn[0]-yt[0],hn[1]-yt[1])),Re.update(O,hn,ks,le/Math.max(R,.001)/4)}else Re.update(O,null,0,0);Oe.visible=Se.visible=Ze.visible=en,Rt&&Dt>Rt.until&&(ci(Rt.key,!0),Rt=null);const _i=W!==null?.12:(K==null?void 0:K.key)==="zacchaeus"&&K.step>=3?.3:1;for(const yt of Vn){yt.opacity+=(_i-yt.opacity)*Math.min(1,R*6);const le=yt.opacity<.98;yt.transparent!==le&&(yt.transparent=le,yt.depthWrite=!le,yt.needsUpdate=!0)}en&&(Oe.update(O,R),Se.update(O,R,Ct.position,J),Ze.update(O,R),ve.update(O),F.update(O));const xi=en&&((K==null?void 0:K.key)==="home"||P==="feast");if(Pt.visible=xi,xi){const yt=mt;let le=0;const he=Math.min(.5,S);P==="run"?mt=Su(mt,[v.x,v.z],he):P==="walk"&&Math.hypot(mt[0]-v.x,mt[1]-v.z)>2.4?mt=Su(mt,[v.x,v.z],he,8):P==="feast"&&(mt=[Na[0]-2.5,Na[1]+2]),le=Math.hypot(mt[0]-yt[0],mt[1]-yt[1])/Math.max(he,.001),Pt.position.set(mt[0],Zt(mt[0],mt[1]),mt[1]);const ze=le>.3?Math.atan2(mt[0]-yt[0],mt[1]-yt[1]):P==="wait"?Math.PI:Math.atan2(v.x-mt[0],v.z-mt[1]),Sn=Math.atan2(Math.sin(ze-Pt.rotation.y),Math.cos(ze-Pt.rotation.y));Pt.rotation.y+=Sn*Math.min(1,R*8),Pt.animate(O,{speed:le,grounded:!0,emote:(K==null?void 0:K.key)==="home"&&K.step===2&&le<.3?1:0,riding:!1,landed:9})}if(c.position.set(v.x+60,v.y+110,v.z+40),c.target.position.set(v.x,v.y,v.z),!_a){for(const yt of r.animated)yt.update(O,R);for(const yt of f.animated)yt.update(O,R)}jd(R);const vi=je?null:cM(v.x,v.z);vi!==Y&&(Y=vi,jt(vi));const Jt=Oc(v.x,v.z);Jt!==ut&&Jt!=="바다"&&(ut=Jt,Ft("region").textContent=Jt,Dt-I>6&&(Jt==="한옥 마을"||Jt==="돌다리"||Jt==="전망 언덕"||Jt==="프로젝트 캠퍼스"||Jt==="바닷길")&&(I=Dt,!xt&&!K?Ht("region","AREA",Jt,Jt==="한옥 마을"?"기와지붕 사이로 청사초롱이 걸린 마을":""):Jt==="바닷길"&&Ht("region","AREA","🌊 바닷길","양옆으로 바닷물이 벽처럼 섰어요")));const Le=Kt(),pn=Le?Le.label:"";if(pn!==Vh){Vh=pn,Ft("prompt").hidden=!Le||ts,Ft("prompt").innerHTML=Le?`<kbd>E</kbd>${Le.label}`:"";const yt=Ft("btn-act");yt.hidden=!Le,yt.textContent=Le?Le.label.replace(/^\S+\s/,"").slice(0,6)||Le.label:""}t.render(o,_),Pe.forEach((yt,le)=>{const he=Hh(yt.x,Zt(yt.x,yt.z)+(yt.key==="map"?23:13),yt.z,460),ze=A[le];ze.style.display=he?"":"none",he&&(ze.style.transform=`translate(${he[0]}px, ${he[1]}px) translate(-50%, -100%)`)}),As.forEach((yt,le)=>{const ze=Math.hypot(v.x-yt.x,v.z-yt.z)<16?Hh(yt.x,Zt(yt.x,yt.z)+3,yt.z,60):null,Sn=Hs[le];Sn.style.display=ze&&(je==null?void 0:je.npc)!==yt?"":"none",ze&&(Sn.style.transform=`translate(${ze[0]}px, ${ze[1]}px) translate(-50%, -100%)`)}),Ja+=R,Ja>.06&&(Ja=0,kd()),requestAnimationFrame(Gh)}window.__world={ready:!1,player:()=>({x:v.x,z:v.z,y:v.y}),nearby:()=>(Y==null?void 0:Y.key)??null,visited:()=>[...ht],go:Ut,warp:S=>{const R=Pe.find(O=>O.key===S);R&&(Ue!==null&&_e(),v=to(R.door[0],R.door[1]),b=null,D=[],C=Math.atan2(R.door[0]-R.x,R.door[1]-R.z))},warpTo:(S,R)=>{Ue!==null&&_e(),v=to(S,R),b=null,D=[]},character:()=>X,riding:()=>Ue!==null,act:rn,coins:()=>pt.size,mission:()=>(xt==null?void 0:xt.key)??null,region:()=>Oc(v.x,v.z),night:()=>Oh,camera:()=>({x:_.position.x,y:_.position.y,z:_.position.z}),nextCoin:()=>{const S=Xi.findIndex((R,O)=>!pt.has(O));return S<0?null:[Xi[S].x,Xi[S].z]},mode:()=>Tt,setMode:q,story:()=>K?{key:K.key,step:K.step}:null,storyDone:()=>[...nt],storyTarget:()=>K?xr(K).targets.includes("father")?mt:Mu(K,v.x,v.z):null,father:()=>mt,lookAt:(S,R)=>{C=Ta([v.x,v.z],[S,R])},sunk:()=>J},document.querySelectorAll(".mode-item").forEach(S=>{S.setAttribute("aria-checked",String(S.dataset.mode===Tt)),S.addEventListener("click",()=>q(S.dataset.mode))}),document.querySelectorAll(".pick-item").forEach(S=>{S.addEventListener("click",()=>Mt(S.dataset.char))}),Mt(X),B(),requestAnimationFrame(Gh);const Vr=Ft("enter");Vr.disabled=!1,Vr.textContent="들어가기",Vr.focus(),Vr.addEventListener("click",()=>{var S;Ft("intro").hidden=!0;for(const R of["quest","minimap-wrap"])Ft(R).hidden=!1;ts?Ft("touch").hidden=!1:Ft("help").hidden=!1,i.focus(),window.__world.ready=!0,(S=window.portalBeacon)==null||S.trackAction(),Tt==="story"?($(),Ht("story","이야기 여정","📖 여덟 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요.",4e3)):T||Ht("region","WELCOME","프로젝트 캠퍼스","스쿠터를 타고 섬을 둘러보세요 🛴")}),T&&Vr.click()}
