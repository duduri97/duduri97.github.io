var If=Object.defineProperty;var Df=(i,t,e)=>t in i?If(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var zl=(i,t,e)=>Df(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jc="174",Uf=0,Ol=1,Nf=2,gu=1,_u=2,bi=3,Vi=0,Dn=1,Je=2,ki=0,Xs=1,Ir=2,Bl=3,kl=4,Ff=5,is=100,zf=101,Of=102,Bf=103,kf=104,Hf=200,Vf=201,Gf=202,Wf=203,Za=204,ja=205,Xf=206,qf=207,$f=208,Yf=209,Zf=210,jf=211,Kf=212,Jf=213,Qf=214,Ka=0,Ja=1,Qa=2,Zs=3,tc=4,ec=5,nc=6,ic=7,$o=0,td=1,ed=2,Hi=0,nd=1,id=2,sd=3,rd=4,od=5,ad=6,cd=7,xu=300,js=301,Ks=302,sc=303,rc=304,Yo=306,Dr=1e3,os=1001,oc=1002,Bn=1003,ld=1004,Jr=1005,ui=1006,oa=1007,as=1008,Ci=1009,vu=1010,Mu=1011,Ur=1012,Kc=1013,ls=1014,fi=1015,Vr=1016,Jc=1017,Qc=1018,Js=1020,yu=35902,Su=1021,Eu=1022,ri=1023,bu=1024,wu=1025,qs=1026,Qs=1027,tl=1028,el=1029,Tu=1030,nl=1031,il=1033,Lo=33776,Io=33777,Do=33778,Uo=33779,ac=35840,cc=35841,lc=35842,hc=35843,uc=36196,fc=37492,dc=37496,pc=37808,mc=37809,gc=37810,_c=37811,xc=37812,vc=37813,Mc=37814,yc=37815,Sc=37816,Ec=37817,bc=37818,wc=37819,Tc=37820,Ac=37821,No=36492,Rc=36494,Cc=36495,Au=36283,Pc=36284,Lc=36285,Ic=36286,hd=3200,ud=3201,sl=0,fd=1,Bi="",Be="srgb",tr="srgb-linear",Oo="linear",De="srgb",xs=7680,Hl=519,dd=512,pd=513,md=514,Ru=515,gd=516,_d=517,xd=518,vd=519,Dc=35044,Vl="300 es",Ti=2e3,Bo=2001;class ir{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aa=Math.PI/180,Uc=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Md(i,t){return(i%t+t)%t}function ca(i,t,e){return(1-e)*i+e*t}function li(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(t,e,n,s,r,o,a,c,l){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],y=s[1],M=s[4],x=s[7],L=s[2],v=s[5],P=s[8];return r[0]=o*_+a*y+c*L,r[3]=o*g+a*M+c*v,r[6]=o*p+a*x+c*P,r[1]=l*_+h*y+u*L,r[4]=l*g+h*M+u*v,r[7]=l*p+h*x+u*P,r[2]=d*_+f*y+m*L,r[5]=d*g+f*M+m*v,r[8]=d*p+f*x+m*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(la.makeScale(t,e)),this}rotate(t){return this.premultiply(la.makeRotation(-t)),this}translate(t,e){return this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const la=new oe;function Cu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){const i=ko("canvas");return i.style.display="block",i}const Gl={};function ts(i){i in Gl||(Gl[i]=!0,console.warn(i))}function Sd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ed(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Wl=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){const i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Oo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:t,whitePoint:n,transfer:Oo,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:De,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}const Ae=wd();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let vs;class Td{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=ko("canvas")),vs.width=t.width,vs.height=t.height;const n=vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vs}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ko("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ad=0;class rl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ha(s[o].image)):r.push(ha(s[o]))}else r=ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Td.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rd=0;class wn extends ir{constructor(t=wn.DEFAULT_IMAGE,e=wn.DEFAULT_MAPPING,n=os,s=os,r=ui,o=as,a=ri,c=Ci,l=wn.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Ai(),this.name="",this.source=new rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dr:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dr:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=xu;wn.DEFAULT_ANISOTROPY=1;class $e{constructor(t=0,e=0,n=0,s=1){$e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(f+1)/2,L=(p+1)/2,v=(h+d)/4,P=(u+_)/4,U=(m+g)/4;return M>x&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=v/n,r=P/n):x>L?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=U/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=P/r,s=U/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cd extends ir{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new rl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hs extends Cd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Pu extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pd extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==m){let g=1-a;const p=c*d+l*f+h*m+u*_,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const L=Math.sqrt(M),v=Math.atan2(L,p*y);g=Math.sin(g*v)/L,a=Math.sin(a*v)/L}const x=a*y;if(c=c*g+d*x,l=l*g+f*x,h=h*g+m*x,u=u*g+_*x,g===1-a){const L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ua.copy(this).projectOnVector(t),this.sub(ua)}reflect(t){return this.sub(ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ua=new D,ql=new Wi;class ds{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),to.subVectors(this.max,ur),Ms.subVectors(t.a,ur),ys.subVectors(t.b,ur),Ss.subVectors(t.c,ur),Ii.subVectors(ys,Ms),Di.subVectors(Ss,ys),Yi.subVectors(Ms,Ss);let e=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-Yi.z,Yi.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,Yi.z,0,-Yi.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-Yi.y,Yi.x,0];return!fa(e,Ms,ys,Ss,to)||(e=[1,0,0,0,1,0,0,0,1],!fa(e,Ms,ys,Ss,to))?!1:(eo.crossVectors(Ii,Di),e=[eo.x,eo.y,eo.z],fa(e,Ms,ys,Ss,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const vi=[new D,new D,new D,new D,new D,new D,new D,new D],ti=new D,Qr=new ds,Ms=new D,ys=new D,Ss=new D,Ii=new D,Di=new D,Yi=new D,ur=new D,to=new D,eo=new D,Zi=new D;function fa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zi.fromArray(i,r);const a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=t.dot(Zi),l=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ld=new ds,fr=new D,da=new D;class sr{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);const e=fr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(da)),this.expandByPoint(fr.copy(t.center).sub(da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mi=new D,pa=new D,no=new D,Ui=new D,ma=new D,io=new D,ga=new D;class ol{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pa.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(pa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=Ui.dot(this.direction),c=-Ui.dot(no),l=Ui.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pa).addScaledVector(no,d),f}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);const n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){ma.subVectors(e,t),io.subVectors(n,t),ga.crossVectors(ma,io);let o=this.direction.dot(ga),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);const c=a*this.direction.dot(io.crossVectors(Ui,io));if(c<0)return null;const l=a*this.direction.dot(ma.cross(Ui));if(l<0||c+l>o)return null;const h=-a*Ui.dot(ga);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,g){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,m=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,f=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Id,t,Dd)}lookAt(t,e,n){const s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ni.crossVectors(n,Fn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ni.crossVectors(n,Fn)),Ni.normalize(),so.crossVectors(Fn,Ni),s[0]=Ni.x,s[4]=so.x,s[8]=Fn.x,s[1]=Ni.y,s[5]=so.y,s[9]=Fn.y,s[2]=Ni.z,s[6]=so.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],y=n[3],M=n[7],x=n[11],L=n[15],v=s[0],P=s[4],U=s[8],T=s[12],S=s[1],I=s[5],k=s[9],H=s[13],X=s[2],Z=s[6],q=s[10],Q=s[14],W=s[3],mt=s[7],Mt=s[11],Lt=s[15];return r[0]=o*v+a*S+c*X+l*W,r[4]=o*P+a*I+c*Z+l*mt,r[8]=o*U+a*k+c*q+l*Mt,r[12]=o*T+a*H+c*Q+l*Lt,r[1]=h*v+u*S+d*X+f*W,r[5]=h*P+u*I+d*Z+f*mt,r[9]=h*U+u*k+d*q+f*Mt,r[13]=h*T+u*H+d*Q+f*Lt,r[2]=m*v+_*S+g*X+p*W,r[6]=m*P+_*I+g*Z+p*mt,r[10]=m*U+_*k+g*q+p*Mt,r[14]=m*T+_*H+g*Q+p*Lt,r[3]=y*v+M*S+x*X+L*W,r[7]=y*P+M*I+x*Z+L*mt,r[11]=y*U+M*k+x*q+L*Mt,r[15]=y*T+M*H+x*Q+L*Lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],y=u*g*l-_*d*l+_*c*f-a*g*f-u*c*p+a*d*p,M=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,x=h*_*l-m*u*l+m*a*f-o*_*f-h*a*p+o*u*p,L=m*u*c-h*_*c-m*a*d+o*_*d+h*a*g-o*u*g,v=e*y+n*M+s*x+r*L;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/v;return t[0]=y*P,t[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*P,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*p+n*c*p)*P,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*P,t[4]=M*P,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*P,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*P,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*P,t[8]=x*P,t[9]=(m*u*r-h*_*r-m*n*f+e*_*f+h*n*p-e*u*p)*P,t[10]=(o*_*r-m*a*r+m*n*l-e*_*l-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*P,t[12]=L*P,t[13]=(h*_*s-m*u*s+m*n*d-e*_*d-h*n*g+e*u*g)*P,t[14]=(m*a*s-o*_*s-m*n*c+e*_*c+o*n*g-e*a*g)*P,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,y=c*l,M=c*h,x=c*u,L=n.x,v=n.y,P=n.z;return s[0]=(1-(_+p))*L,s[1]=(f+x)*L,s[2]=(m-M)*L,s[3]=0,s[4]=(f-x)*v,s[5]=(1-(d+p))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(m+M)*P,s[9]=(g-y)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Es.set(s[0],s[1],s[2]).length();const o=Es.set(s[4],s[5],s[6]).length(),a=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ei.copy(this);const l=1/r,h=1/o,u=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ti){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,m;if(a===Ti)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Bo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ti){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h;let m,_;if(a===Ti)m=(o+r)*u,_=-2*u;else if(a===Bo)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Es=new D,ei=new _e,Id=new D(0,0,0),Dd=new D(1,1,1),Ni=new D,so=new D,Fn=new D,$l=new _e,Yl=new Wi;class oi{constructor(t=0,e=0,n=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $l.makeRotationFromQuaternion(t),this.setFromRotationMatrix($l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class al{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ud=0;const Zl=new D,bs=new Wi,yi=new _e,ro=new D,dr=new D,Nd=new D,Fd=new Wi,jl=new D(1,0,0),Kl=new D(0,1,0),Jl=new D(0,0,1),Ql={type:"added"},zd={type:"removed"},ws={type:"childadded",child:null},_a={type:"childremoved",child:null};class cn extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const t=new D,e=new oi,n=new Wi,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new oe}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(jl,t)}rotateY(t){return this.rotateOnAxis(Kl,t)}rotateZ(t){return this.rotateOnAxis(Jl,t)}translateOnAxis(t,e){return Zl.copy(t).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jl,t)}translateY(t){return this.translateOnAxis(Kl,t)}translateZ(t){return this.translateOnAxis(Jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(dr,ro,this.up):yi.lookAt(ro,dr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(yi),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ql),ws.child=t,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),_a.child=t,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ql),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}cn.DEFAULT_UP=new D(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new D,Si=new D,xa=new D,Ei=new D,Ts=new D,As=new D,th=new D,va=new D,Ma=new D,ya=new D,Sa=new $e,Ea=new $e,ba=new $e;class qn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Si.subVectors(n,e),xa.subVectors(t,e);const o=ni.dot(ni),a=ni.dot(Si),c=ni.dot(xa),l=Si.dot(Si),h=Si.dot(xa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Sa.setScalar(0),Ea.setScalar(0),ba.setScalar(0),Sa.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),ba.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sa,r.x),o.addScaledVector(Ea,r.y),o.addScaledVector(ba,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Si.subVectors(t,e),ni.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ni.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return qn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ts.subVectors(s,n),As.subVectors(r,n),va.subVectors(t,n);const c=Ts.dot(va),l=As.dot(va);if(c<=0&&l<=0)return e.copy(n);Ma.subVectors(t,s);const h=Ts.dot(Ma),u=As.dot(Ma);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ts,o);ya.subVectors(t,r);const f=Ts.dot(ya),m=As.dot(ya);if(m>=0&&f<=m)return e.copy(r);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(As,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return th.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(th,a);const p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Ts,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function wa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Md(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wa(o,r,t+1/3),this.g=wa(o,r,t),this.b=wa(o,r,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=Lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Ae.fromWorkingColorSpace(Sn.copy(this),t),Math.round(he(Sn.r*255,0,255))*65536+Math.round(he(Sn.g*255,0,255))*256+Math.round(he(Sn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(Sn.copy(this),e);const n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Be){Ae.fromWorkingColorSpace(Sn.copy(this),t);const e=Sn.r,n=Sn.g,s=Sn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(oo);const n=ca(Fi.h,oo.h,e),s=ca(Fi.s,oo.s,e),r=ca(Fi.l,oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Yt;Yt.NAMES=Lu;let Od=0;class Xi extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Xs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=ja,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class pi extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tn=new D,ao=new dt;let Bd=0;class Zn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dc&&(t.usage=this.usage),t}}class Iu extends Zn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Du extends Zn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends Zn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kd=0;const Gn=new _e,Ta=new cn,Rs=new D,zn=new ds,pr=new ds,fn=new D;class un extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cu(t)?Du:Iu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Ta.lookAt(t),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(zn.min,pr.min),zn.expandByPoint(fn),fn.addVectors(zn.max,pr.max),zn.expandByPoint(fn)):(zn.expandByPoint(pr.min),zn.expandByPoint(pr.max))}zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)fn.fromBufferAttribute(a,l),c&&(Rs.fromBufferAttribute(t,l),fn.add(Rs)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new D,c[U]=new D;const l=new D,h=new D,u=new D,d=new dt,f=new dt,m=new dt,_=new D,g=new D;function p(U,T,S){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),m.sub(d);const I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),a[U].add(_),a[T].add(_),a[S].add(_),c[U].add(g),c[T].add(g),c[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let U=0,T=y.length;U<T;++U){const S=y[U],I=S.start,k=S.count;for(let H=I,X=I+k;H<X;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const M=new D,x=new D,L=new D,v=new D;function P(U){L.fromBufferAttribute(s,U),v.copy(L);const T=a[U];M.copy(T),M.sub(L.multiplyScalar(L.dot(T))).normalize(),x.crossVectors(v,T);const I=x.dot(c[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,I)}for(let U=0,T=y.length;U<T;++U){const S=y[U],I=S.start,k=S.count;for(let H=I,X=I+k;H<X;H+=3)P(t.getX(H+0)),P(t.getX(H+1)),P(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Zn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new un,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eh=new _e,ji=new ol,co=new sr,nh=new D,lo=new D,ho=new D,uo=new D,Aa=new D,fo=new D,ih=new D,po=new D;class ue extends cn{constructor(t=new un,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Aa.fromBufferAttribute(u,t),o?fo.addScaledVector(Aa,h):fo.addScaledVector(Aa.sub(e),h))}e.add(fo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(co.containsPoint(ji.origin)===!1&&(ji.intersectSphere(co,nh)===null||ji.origin.distanceToSquared(nh)>(t.far-t.near)**2))&&(eh.copy(r).invert(),ji.copy(t.ray).applyMatrix4(eh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,L=M;x<L;x+=3){const v=a.getX(x),P=a.getX(x+1),U=a.getX(x+2);s=mo(this,p,t,n,l,h,u,v,P,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=mo(this,o,t,n,l,h,u,y,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,L=M;x<L;x+=3){const v=x,P=x+1,U=x+2;s=mo(this,p,t,n,l,h,u,v,P,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=g,M=g+1,x=g+2;s=mo(this,o,t,n,l,h,u,y,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Hd(i,t,e,n,s,r,o,a){let c;if(t.side===Dn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Vi,a),c===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(po);return l<e.near||l>e.far?null:{distance:l,point:po.clone(),object:i}}function mo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,lo),i.getVertexPosition(c,ho),i.getVertexPosition(l,uo);const h=Hd(i,t,e,n,lo,ho,uo,ih);if(h){const u=new D;qn.getBarycoord(ih,lo,ho,uo,u),s&&(h.uv=qn.getInterpolatedAttribute(s,a,c,l,u,new dt)),r&&(h.uv1=qn.getInterpolatedAttribute(r,a,c,l,u,new dt)),o&&(h.normal=qn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new D,materialIndex:0};qn.getNormal(lo,ho,uo,d.normal),h.face=d,h.barycoord=u}return h}class Bt extends un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function m(_,g,p,y,M,x,L,v,P,U,T){const S=x/P,I=L/U,k=x/2,H=L/2,X=v/2,Z=P+1,q=U+1;let Q=0,W=0;const mt=new D;for(let Mt=0;Mt<q;Mt++){const Lt=Mt*I-H;for(let ee=0;ee<Z;ee++){const Kt=ee*S-k;mt[_]=Kt*y,mt[g]=Lt*M,mt[p]=X,l.push(mt.x,mt.y,mt.z),mt[_]=0,mt[g]=0,mt[p]=v>0?1:-1,h.push(mt.x,mt.y,mt.z),u.push(ee/P),u.push(1-Mt/U),Q+=1}}for(let Mt=0;Mt<U;Mt++)for(let Lt=0;Lt<P;Lt++){const ee=d+Lt+Z*Mt,Kt=d+Lt+Z*(Mt+1),K=d+(Lt+1)+Z*(Mt+1),ct=d+(Lt+1)+Z*Mt;c.push(ee,Kt,ct),c.push(Kt,K,ct),W+=6}a.addGroup(f,W,T),f+=W,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function er(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){const t={};for(let e=0;e<i.length;e++){const n=er(i[e]);for(const s in n)t[s]=n[s]}return t}function Vd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const Gd={clone:er,merge:Pn};var Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nu extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new D,sh=new dt,rh=new dt;class Wn extends Nu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Uc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uc*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,sh,rh),e.subVectors(rh,sh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(aa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Cs=-90,Ps=1;class qd extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wn(Cs,Ps,t,e);s.layers=this.layers,this.add(s);const r=new Wn(Cs,Ps,t,e);r.layers=this.layers,this.add(r);const o=new Wn(Cs,Ps,t,e);o.layers=this.layers,this.add(o);const a=new Wn(Cs,Ps,t,e);a.layers=this.layers,this.add(a);const c=new Wn(Cs,Ps,t,e);c.layers=this.layers,this.add(c);const l=new Wn(Cs,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Fu extends wn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $d extends hs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ui}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bt(5,5,5),r=new Gi({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:ki});r.uniforms.tEquirect.value=e;const o=new ue(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=ui),new qd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class kt extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yd={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class cl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new cl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Zd extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dc,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Cn=new D;class Ho{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Zn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ho(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rr extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ls;const mr=new D,Is=new D,Ds=new D,Us=new dt,gr=new dt,zu=new _e,go=new D,_r=new D,_o=new D,oh=new dt,Ca=new dt,ah=new dt;class Gr extends cn{constructor(t=new rr){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new un;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jd(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new Ho(n,3,0,!1)),Ls.setAttribute("uv",new Ho(n,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),zu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ds.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;xo(go.set(-.5,-.5,0),Ds,o,Is,s,r),xo(_r.set(.5,-.5,0),Ds,o,Is,s,r),xo(_o.set(.5,.5,0),Ds,o,Is,s,r),oh.set(0,0),Ca.set(1,0),ah.set(1,1);let a=t.ray.intersectTriangle(go,_r,_o,!1,mr);if(a===null&&(xo(_r.set(-.5,.5,0),Ds,o,Is,s,r),Ca.set(0,1),a=t.ray.intersectTriangle(go,_o,_r,!1,mr),a===null))return;const c=t.ray.origin.distanceTo(mr);c<t.near||c>t.far||e.push({distance:c,point:mr.clone(),uv:qn.getInterpolation(mr,go,_r,_o,oh,Ca,ah,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function xo(i,t,e,n,s,r){Us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(gr.x=r*Us.x-s*Us.y,gr.y=s*Us.x+r*Us.y):gr.copy(Us),i.copy(t),i.x+=gr.x,i.y+=gr.y,i.applyMatrix4(zu)}class Kd extends wn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Bn,h=Bn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ch extends Zn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ns=new _e,lh=new _e,vo=[],hh=new ds,Jd=new _e,xr=new ue,vr=new sr;class an extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ch(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),hh.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(hh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new sr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),vr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),lh.multiplyMatrices(n,Ns),xr.matrixWorld=lh,xr.raycast(t,vo);for(let o=0,a=vo.length;o<a;o++){const c=vo[o];c.instanceId=r,c.object=this,e.push(c)}vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ch(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kd(new Float32Array(s*this.count),s,this.count,tl,fi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pa=new D,Qd=new D,tp=new oe;class es{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Pa.subVectors(n,e).cross(Qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Pa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||tp.getNormalMatrix(t),s=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new sr,Mo=new D;class ll{constructor(t=new es,e=new es,n=new es,s=new es,r=new es,o=new es){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ti){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],y=s[13],M=s[14],x=s[15];if(n[0].setComponents(c-r,d-l,g-f,x-p).normalize(),n[1].setComponents(c+r,d+l,g+f,x+p).normalize(),n[2].setComponents(c+o,d+h,g+m,x+y).normalize(),n[3].setComponents(c-o,d-h,g-m,x-y).normalize(),n[4].setComponents(c-a,d-u,g-_,x-M).normalize(),e===Ti)n[5].setComponents(c+a,d+u,g+_,x+M).normalize();else if(e===Bo)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ou extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Vo=new D,Go=new D,uh=new _e,Mr=new ol,yo=new sr,La=new D,fh=new D;class ep extends cn{constructor(t=new un,e=new Ou){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vo.fromBufferAttribute(e,s-1),Go.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vo.distanceTo(Go);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;uh.copy(s).invert(),Mr.copy(t.ray).applyMatrix4(uh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=h.getX(_),y=h.getX(_+1),M=So(this,t,Mr,c,p,y,_);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=So(this,t,Mr,c,_,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=So(this,t,Mr,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=So(this,t,Mr,c,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function So(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Vo.fromBufferAttribute(a,s),Go.fromBufferAttribute(a,r),e.distanceSqToSegment(Vo,Go,La,fh)>n)return;La.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(La);if(!(l<t.near||l>t.far))return{distance:l,point:fh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const dh=new D,ph=new D;class np extends ep{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)dh.fromBufferAttribute(e,s),ph.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dh.distanceTo(ph);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hn extends wn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bu extends wn{constructor(t,e,n,s,r,o,a,c,l,h=qs){if(h!==qs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qs&&(n=ls),n===void 0&&h===Qs&&(n=Js),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Bn,this.minFilter=c!==void 0?c:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,c=new _e;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hl extends mi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ip extends hl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ul(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Eo=new D,Ia=new ul,Da=new ul,Ua=new ul;class sp extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Eo.subVectors(s[0],s[1]).add(s[0]),l=Eo);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Ia.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,g),Da.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,g),Ua.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Ia.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Da.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ua.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ia.calc(c),Da.calc(c),Ua.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function mh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function rp(i,t){const e=1-i;return e*e*t}function op(i,t){return 2*(1-i)*i*t}function ap(i,t){return i*i*t}function br(i,t,e,n){return rp(i,t)+op(i,e)+ap(i,n)}function cp(i,t){const e=1-i;return e*e*e*t}function lp(i,t){const e=1-i;return 3*e*e*i*t}function hp(i,t){return 3*(1-i)*i*i*t}function up(i,t){return i*i*i*t}function wr(i,t,e,n,s){return cp(i,t)+lp(i,e)+hp(i,n)+up(i,s)}class ku extends mi{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(t,s.x,r.x,o.x,a.x),wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fp extends mi{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(t,s.x,r.x,o.x,a.x),wr(t,s.y,r.y,o.y,a.y),wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hu extends mi{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dp extends mi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vu extends mi{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pp extends mi{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gu extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(mh(a,c.x,l.x,h.x,u.x),mh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var Nc=Object.freeze({__proto__:null,ArcCurve:ip,CatmullRomCurve3:sp,CubicBezierCurve:ku,CubicBezierCurve3:fp,EllipseCurve:hl,LineCurve:Hu,LineCurve3:dp,QuadraticBezierCurve:Vu,QuadraticBezierCurve3:pp,SplineCurve:Gu});class mp extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Nc[s.type]().fromJSON(s))}return this}}class Fc extends mp{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hu(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Vu(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new ku(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Gu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new hl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class fl extends un{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new D,d=new dt,f=new D,m=new D,_=new D;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(m)}for(let y=0;y<=e;y++){const M=n+y*h*s,x=Math.sin(M),L=Math.cos(M);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*x,u.y=t[v].y,u.z=t[v].x*L,o.push(u.x,u.y,u.z),d.x=y/e,d.y=v/(t.length-1),a.push(d.x,d.y);const P=c[3*v+0]*x,U=c[3*v+1],T=c[3*v+0]*L;l.push(P,U,T)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const x=M+y*t.length,L=x,v=x+t.length,P=x+t.length+1,U=x+1;r.push(L,v,U),r.push(P,U,v)}this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("uv",new xe(a,2)),this.setAttribute("normal",new xe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.points,t.segments,t.phiStart,t.phiLength)}}class cs extends fl{constructor(t=1,e=1,n=4,s=8){const r=new Fc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new cs(t.radius,t.length,t.capSegments,t.radialSegments)}}class Wo extends un{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new D,h=new dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wt extends un{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function y(){const x=new D,L=new D;let v=0;const P=(e-t)/n;for(let U=0;U<=r;U++){const T=[],S=U/r,I=S*(e-t)+t;for(let k=0;k<=s;k++){const H=k/s,X=H*c+a,Z=Math.sin(X),q=Math.cos(X);L.x=I*Z,L.y=-S*n+g,L.z=I*q,u.push(L.x,L.y,L.z),x.set(Z,P,q).normalize(),d.push(x.x,x.y,x.z),f.push(H,1-S),T.push(m++)}_.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){const S=_[T][U],I=_[T+1][U],k=_[T+1][U+1],H=_[T][U+1];(t>0||T!==0)&&(h.push(S,I,H),v+=3),(e>0||T!==r-1)&&(h.push(I,k,H),v+=3)}l.addGroup(p,v,0),p+=v}function M(x){const L=m,v=new dt,P=new D;let U=0;const T=x===!0?t:e,S=x===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;const I=m;for(let k=0;k<=s;k++){const X=k/s*c+a,Z=Math.cos(X),q=Math.sin(X);P.x=T*q,P.y=g*S,P.z=T*Z,u.push(P.x,P.y,P.z),d.push(0,S,0),v.x=Z*.5+.5,v.y=q*.5*S+.5,f.push(v.x,v.y),m++}for(let k=0;k<s;k++){const H=L+k,X=I+k;x===!0?h.push(X,X+1,H):h.push(X+1,X,H),U+=3}l.addGroup(p,U,x===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Un extends Wt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Un(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dl extends un{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new D,x=new D,L=new D;for(let v=0;v<e.length;v+=3)f(e[v+0],M),f(e[v+1],x),f(e[v+2],L),c(M,x,L,y)}function c(y,M,x,L){const v=L+1,P=[];for(let U=0;U<=v;U++){P[U]=[];const T=y.clone().lerp(x,U/v),S=M.clone().lerp(x,U/v),I=v-U;for(let k=0;k<=I;k++)k===0&&U===v?P[U][k]=T:P[U][k]=T.clone().lerp(S,k/I)}for(let U=0;U<v;U++)for(let T=0;T<2*(v-U)-1;T++){const S=Math.floor(T/2);T%2===0?(d(P[U][S+1]),d(P[U+1][S]),d(P[U][S])):(d(P[U][S+1]),d(P[U+1][S+1]),d(P[U+1][S]))}}function l(y){const M=new D;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(y),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){const y=new D;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const x=g(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;o.push(x,1-L)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){const M=o[y+0],x=o[y+2],L=o[y+4],v=Math.max(M,x,L),P=Math.min(M,x,L);v>.9&&P<.1&&(M<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),L<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){const x=y*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function m(){const y=new D,M=new D,x=new D,L=new D,v=new dt,P=new dt,U=new dt;for(let T=0,S=0;T<r.length;T+=9,S+=6){y.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),x.set(r[T+6],r[T+7],r[T+8]),v.set(o[S+0],o[S+1]),P.set(o[S+2],o[S+3]),U.set(o[S+4],o[S+5]),L.copy(y).add(M).add(x).divideScalar(3);const I=g(L);_(v,S+0,y,I),_(P,S+2,M,I),_(U,S+4,x,I)}}function _(y,M,x,L){L<0&&y.x===1&&(o[M]=y.x-1),x.x===0&&x.z===0&&(o[M]=L/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dl(t.vertices,t.indices,t.radius,t.details)}}class Wu extends Fc{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Fc().fromJSON(s))}return this}}class gp{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=Xu(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let c,l,h,u,d,f,m;if(s&&(o=yp(t,e,o,n)),t.length>80*n){c=h=t[0],l=u=t[1];for(let _=n;_<r;_+=n)d=t[_],f=t[_+1],d<c&&(c=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f);m=Math.max(h-c,u-l),m=m!==0?32767/m:0}return Nr(o,a,n,c,l,m,0),a}}function Xu(i,t,e,n,s){let r,o;if(s===Ip(i,t,e,n)>0)for(r=t;r<e;r+=n)o=gh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=gh(r,i[r],i[r+1],o);return o&&Zo(o,o.next)&&(zr(o),o=o.next),o}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zo(e,e.next)||qe(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Nr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Tp(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?xp(i,n,s,r):_p(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),zr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=vp(us(i),t,e),Nr(i,t,e,n,s,r,2)):o===2&&Mp(i,t,e,n,s,r):Nr(us(i),t,e,n,s,r,1);break}}}function _p(i){const t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Hs(s,a,r,c,o,l,m.x,m.y)&&qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,p=zc(f,m,t,e,n),y=zc(_,g,t,e,n);let M=i.prevZ,x=i.nextZ;for(;M&&M.z>=p&&x&&x.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Hs(a,h,c,u,l,d,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Hs(a,h,c,u,l,d,x.x,x.y)&&qe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Hs(a,h,c,u,l,d,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Hs(a,h,c,u,l,d,x.x,x.y)&&qe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function vp(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Zo(s,r)&&qu(s,n,n.next,r)&&Fr(s,r)&&Fr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zr(n),zr(n.next),n=i=r),n=n.next}while(n!==i);return us(n)}function Mp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cp(o,a)){let c=$u(o,a);o=us(o,o.next),c=us(c,c.next),Nr(o,t,e,n,s,r,0),Nr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function yp(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Xu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Rp(l));for(s.sort(Sp),r=0;r<s.length;r++)e=Ep(s[r],e);return e}function Sp(i,t){return i.x-t.x}function Ep(i,t){const e=bp(i,t);if(!e)return t;const n=$u(e,i);return us(n,n.next),us(e,e.next)}function bp(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Hs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Fr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&wp(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function wp(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function Tp(i,t,e,n){let s=i;do s.z===0&&(s.z=zc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ap(s)}function Ap(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function zc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Cp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pp(i,t)&&(Fr(i,t)&&Fr(t,i)&&Lp(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Zo(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zo(i,t){return i.x===t.x&&i.y===t.y}function qu(i,t,e,n){const s=wo(qe(i,t,e)),r=wo(qe(i,t,n)),o=wo(qe(e,n,i)),a=wo(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&bo(i,e,t)||r===0&&bo(i,n,t)||o===0&&bo(e,i,n)||a===0&&bo(e,t,n))}function bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wo(i){return i>0?1:i<0?-1:0}function Pp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fr(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Lp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $u(i,t){const e=new Oc(i.i,i.x,i.y),n=new Oc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gh(i,t,e,n){const s=new Oc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ip(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Tr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Tr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];_h(t),xh(n,t);let o=t.length;e.forEach(_h);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,xh(n,e[c]);const a=gp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function _h(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class pl extends un{constructor(t=new Wu([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Dp;let M,x=!1,L,v,P,U;p&&(M=p.getSpacedPoints(h),x=!0,d=!1,L=p.computeFrenetFrames(h,!1),v=new D,P=new D,U=new D),d||(g=0,f=0,m=0,_=0);const T=a.extractPoints(l);let S=T.shape;const I=T.holes;if(!Tr.isClockWise(S)){S=S.reverse();for(let st=0,rt=I.length;st<rt;st++){const C=I[st];Tr.isClockWise(C)&&(I[st]=C.reverse())}}const H=Tr.triangulateShape(S,I),X=S;for(let st=0,rt=I.length;st<rt;st++){const C=I[st];S=S.concat(C)}function Z(st,rt,C){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(rt,C)}const q=S.length,Q=H.length;function W(st,rt,C){let Vt,ut,_t;const tt=st.x-rt.x,nt=st.y-rt.y,lt=C.x-st.x,A=C.y-st.y,E=tt*tt+nt*nt,O=tt*A-nt*lt;if(Math.abs(O)>Number.EPSILON){const j=Math.sqrt(E),et=Math.sqrt(lt*lt+A*A),Y=rt.x-nt/j,Ot=rt.y+tt/j,xt=C.x-A/et,At=C.y+lt/et,Jt=((xt-Y)*A-(At-Ot)*lt)/(tt*A-nt*lt);Vt=Y+tt*Jt-st.x,ut=Ot+nt*Jt-st.y;const it=Vt*Vt+ut*ut;if(it<=2)return new dt(Vt,ut);_t=Math.sqrt(it/2)}else{let j=!1;tt>Number.EPSILON?lt>Number.EPSILON&&(j=!0):tt<-Number.EPSILON?lt<-Number.EPSILON&&(j=!0):Math.sign(nt)===Math.sign(A)&&(j=!0),j?(Vt=-nt,ut=tt,_t=Math.sqrt(E)):(Vt=tt,ut=nt,_t=Math.sqrt(E/2))}return new dt(Vt/_t,ut/_t)}const mt=[];for(let st=0,rt=X.length,C=rt-1,Vt=st+1;st<rt;st++,C++,Vt++)C===rt&&(C=0),Vt===rt&&(Vt=0),mt[st]=W(X[st],X[C],X[Vt]);const Mt=[];let Lt,ee=mt.concat();for(let st=0,rt=I.length;st<rt;st++){const C=I[st];Lt=[];for(let Vt=0,ut=C.length,_t=ut-1,tt=Vt+1;Vt<ut;Vt++,_t++,tt++)_t===ut&&(_t=0),tt===ut&&(tt=0),Lt[Vt]=W(C[Vt],C[_t],C[tt]);Mt.push(Lt),ee=ee.concat(Lt)}for(let st=0;st<g;st++){const rt=st/g,C=f*Math.cos(rt*Math.PI/2),Vt=m*Math.sin(rt*Math.PI/2)+_;for(let ut=0,_t=X.length;ut<_t;ut++){const tt=Z(X[ut],mt[ut],Vt);pt(tt.x,tt.y,-C)}for(let ut=0,_t=I.length;ut<_t;ut++){const tt=I[ut];Lt=Mt[ut];for(let nt=0,lt=tt.length;nt<lt;nt++){const A=Z(tt[nt],Lt[nt],Vt);pt(A.x,A.y,-C)}}}const Kt=m+_;for(let st=0;st<q;st++){const rt=d?Z(S[st],ee[st],Kt):S[st];x?(P.copy(L.normals[0]).multiplyScalar(rt.x),v.copy(L.binormals[0]).multiplyScalar(rt.y),U.copy(M[0]).add(P).add(v),pt(U.x,U.y,U.z)):pt(rt.x,rt.y,0)}for(let st=1;st<=h;st++)for(let rt=0;rt<q;rt++){const C=d?Z(S[rt],ee[rt],Kt):S[rt];x?(P.copy(L.normals[st]).multiplyScalar(C.x),v.copy(L.binormals[st]).multiplyScalar(C.y),U.copy(M[st]).add(P).add(v),pt(U.x,U.y,U.z)):pt(C.x,C.y,u/h*st)}for(let st=g-1;st>=0;st--){const rt=st/g,C=f*Math.cos(rt*Math.PI/2),Vt=m*Math.sin(rt*Math.PI/2)+_;for(let ut=0,_t=X.length;ut<_t;ut++){const tt=Z(X[ut],mt[ut],Vt);pt(tt.x,tt.y,u+C)}for(let ut=0,_t=I.length;ut<_t;ut++){const tt=I[ut];Lt=Mt[ut];for(let nt=0,lt=tt.length;nt<lt;nt++){const A=Z(tt[nt],Lt[nt],Vt);x?pt(A.x,A.y+M[h-1].y,M[h-1].x+C):pt(A.x,A.y,u+C)}}}K(),ct();function K(){const st=s.length/3;if(d){let rt=0,C=q*rt;for(let Vt=0;Vt<Q;Vt++){const ut=H[Vt];Nt(ut[2]+C,ut[1]+C,ut[0]+C)}rt=h+g*2,C=q*rt;for(let Vt=0;Vt<Q;Vt++){const ut=H[Vt];Nt(ut[0]+C,ut[1]+C,ut[2]+C)}}else{for(let rt=0;rt<Q;rt++){const C=H[rt];Nt(C[2],C[1],C[0])}for(let rt=0;rt<Q;rt++){const C=H[rt];Nt(C[0]+q*h,C[1]+q*h,C[2]+q*h)}}n.addGroup(st,s.length/3-st,0)}function ct(){const st=s.length/3;let rt=0;Ut(X,rt),rt+=X.length;for(let C=0,Vt=I.length;C<Vt;C++){const ut=I[C];Ut(ut,rt),rt+=ut.length}n.addGroup(st,s.length/3-st,1)}function Ut(st,rt){let C=st.length;for(;--C>=0;){const Vt=C;let ut=C-1;ut<0&&(ut=st.length-1);for(let _t=0,tt=h+g*2;_t<tt;_t++){const nt=q*_t,lt=q*(_t+1),A=rt+Vt+nt,E=rt+ut+nt,O=rt+ut+lt,j=rt+Vt+lt;gt(A,E,O,j)}}}function pt(st,rt,C){c.push(st),c.push(rt),c.push(C)}function Nt(st,rt,C){Rt(st),Rt(rt),Rt(C);const Vt=s.length/3,ut=y.generateTopUV(n,s,Vt-3,Vt-2,Vt-1);re(ut[0]),re(ut[1]),re(ut[2])}function gt(st,rt,C,Vt){Rt(st),Rt(rt),Rt(Vt),Rt(rt),Rt(C),Rt(Vt);const ut=s.length/3,_t=y.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);re(_t[0]),re(_t[1]),re(_t[3]),re(_t[1]),re(_t[2]),re(_t[3])}function Rt(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function re(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Up(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nc[s.type]().fromJSON(s)),new pl(n,t.options)}}const Dp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-u),new dt(d,1-m),new dt(_,1-p)]:[new dt(a,1-c),new dt(h,1-u),new dt(f,1-m),new dt(g,1-p)]}};function Up(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ps extends dl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ps(t.radius,t.detail)}}class Tn extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const y=p*d-o;for(let M=0;M<l;M++){const x=M*u-r;m.push(x,-y,0),_.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const M=y+l*p,x=y+l*(p+1),L=y+1+l*(p+1),v=y+1+l*p;f.push(M,x,v),f.push(x,L,v)}this.setIndex(f),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.width,t.height,t.widthSegments,t.heightSegments)}}class jo extends un{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new D,m=new dt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const y=p+g,M=y,x=y+n+1,L=y+n+2,v=y+1;a.push(M,x,v),a.push(x,L,v)}}this.setIndex(a),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Se extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,d=new D,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let L=0;L<=e;L++){const v=L/e;u.x=-t*Math.cos(s+v*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+v*r)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(v+x,1-M),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=h[p][y+1],x=h[p][y],L=h[p+1][y],v=h[p+1][y+1];(p!==0||o>0)&&f.push(M,x,v),(p!==n-1||c<Math.PI)&&f.push(x,L,v)}this.setIndex(f),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qi extends un{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const _=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;o.push(_,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ml extends un{constructor(t=1,e=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);const a=[],c=[],l=[],h=[],u=new D,d=new D,f=new D,m=new D,_=new D,g=new D,p=new D;for(let M=0;M<=n;++M){const x=M/n*r*Math.PI*2;y(x,r,o,t,f),y(x+.01,r,o,t,m),g.subVectors(m,f),p.addVectors(m,f),_.crossVectors(g,p),p.crossVectors(_,g),_.normalize(),p.normalize();for(let L=0;L<=s;++L){const v=L/s*Math.PI*2,P=-e*Math.cos(v),U=e*Math.sin(v);u.x=f.x+(P*p.x+U*_.x),u.y=f.y+(P*p.y+U*_.y),u.z=f.z+(P*p.z+U*_.z),c.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),h.push(M/n),h.push(L/s)}}for(let M=1;M<=n;M++)for(let x=1;x<=s;x++){const L=(s+1)*(M-1)+(x-1),v=(s+1)*M+(x-1),P=(s+1)*M+x,U=(s+1)*(M-1)+x;a.push(L,v,U),a.push(v,P,U)}this.setIndex(a),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(h,2));function y(M,x,L,v,P){const U=Math.cos(M),T=Math.sin(M),S=L/x*M,I=Math.cos(S);P.x=v*(2+I)*.5*U,P.y=v*(2+I)*T*.5,P.z=v*Math.sin(S)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ml(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Np extends un{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],n=new Set,s=new D,r=new D;if(t.index!==null){const o=t.attributes.position,a=t.index;let c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){const u=c[l],d=u.start,f=u.count;for(let m=d,_=d+f;m<_;m+=3)for(let g=0;g<3;g++){const p=a.getX(m+g),y=a.getX(m+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,y),vh(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{const o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){const h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),vh(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new xe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function vh(i,t,e){const n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}class Xo extends Xi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Yt(16777215),this.specular=new Yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mn extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fp extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zp extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Yu extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Op extends Yu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Na=new _e,Mh=new D,yh=new D;class Bp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mh),yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yh),e.updateMatrixWorld(),Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Zu extends Nu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class kp extends Bp{constructor(){super(new Zu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hp extends Yu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new kp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Vp extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Gp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Sh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Sh(){return performance.now()}const Eh=new _e;class bh{constructor(t,e,n=0,s=1/0){this.ray=new ol(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eh),this}intersectObject(t,e=!0,n=[]){return Bc(t,this,n,e),n.sort(wh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Bc(t[s],this,n,e);return n.sort(wh),n}}function wh(i,t){return i.distance-t.distance}function Bc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Bc(r[o],t,e,!0)}}function Th(i,t,e,n){const s=Wp(n);switch(e){case Su:return i*t;case bu:return i*t;case wu:return i*t*2;case tl:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case Tu:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case Eu:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case Lo:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:case hc:return Math.max(i,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(i,8)*Math.max(t,8)/2;case uc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case No:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Au:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wp(i){switch(i){case Ci:case vu:return{byteLength:1,components:1};case Ur:case Mu:case Vr:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case ls:case Kc:case fi:return{byteLength:4,components:1};case yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ju(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xp(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mm=`#define PI 3.141592653589793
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
} // validated`,gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Wm=`struct PhysicalMaterial {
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
}`,Xm=`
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P0=`float getShadowMask() {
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
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,N0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`#include <common>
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
}`,J0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,tg=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,cg=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,fg=`#define NORMAL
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
}`,dg=`#define PHONG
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
}`,pg=`#define PHONG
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
}`,_g=`#define TOON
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
}`,xg=`#define TOON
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
}`,vg=`uniform float size;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:qp,alphahash_pars_fragment:$p,alphamap_fragment:Yp,alphamap_pars_fragment:Zp,alphatest_fragment:jp,alphatest_pars_fragment:Kp,aomap_fragment:Jp,aomap_pars_fragment:Qp,batching_pars_vertex:tm,batching_vertex:em,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:lm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:fm,color_pars_vertex:dm,color_vertex:pm,common:mm,cube_uv_reflection_fragment:gm,defaultnormal_vertex:_m,displacementmap_pars_vertex:xm,displacementmap_vertex:vm,emissivemap_fragment:Mm,emissivemap_pars_fragment:ym,colorspace_fragment:Sm,colorspace_pars_fragment:Em,envmap_fragment:bm,envmap_common_pars_fragment:wm,envmap_pars_fragment:Tm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Om,envmap_vertex:Rm,fog_vertex:Cm,fog_pars_vertex:Pm,fog_fragment:Lm,fog_pars_fragment:Im,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Um,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Fm,lights_pars_begin:zm,lights_toon_fragment:Bm,lights_toon_pars_fragment:km,lights_phong_fragment:Hm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:$m,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:Zm,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:Km,map_fragment:Jm,map_pars_fragment:Qm,map_particle_fragment:t0,map_particle_pars_fragment:e0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:s0,morphcolor_vertex:r0,morphnormal_vertex:o0,morphtarget_pars_vertex:a0,morphtarget_vertex:c0,normal_fragment_begin:l0,normal_fragment_maps:h0,normal_pars_fragment:u0,normal_pars_vertex:f0,normal_vertex:d0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:x0,opaque_fragment:v0,packing:M0,premultiplied_alpha_fragment:y0,project_vertex:S0,dithering_fragment:E0,dithering_pars_fragment:b0,roughnessmap_fragment:w0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:R0,shadowmap_vertex:C0,shadowmask_pars_fragment:P0,skinbase_vertex:L0,skinning_pars_vertex:I0,skinning_vertex:D0,skinnormal_vertex:U0,specularmap_fragment:N0,specularmap_pars_fragment:F0,tonemapping_fragment:z0,tonemapping_pars_fragment:O0,transmission_fragment:B0,transmission_pars_fragment:k0,uv_pars_fragment:H0,uv_pars_vertex:V0,uv_vertex:G0,worldpos_vertex:W0,background_vert:X0,background_frag:q0,backgroundCube_vert:$0,backgroundCube_frag:Y0,cube_vert:Z0,cube_frag:j0,depth_vert:K0,depth_frag:J0,distanceRGBA_vert:Q0,distanceRGBA_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:og,meshlambert_vert:ag,meshlambert_frag:cg,meshmatcap_vert:lg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:fg,meshphong_vert:dg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:_g,meshtoon_frag:xg,points_vert:vg,points_frag:Mg,shadow_vert:yg,shadow_frag:Sg,sprite_vert:Eg,sprite_frag:bg},St={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},ci={basic:{uniforms:Pn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Pn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Pn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Pn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Pn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Pn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Pn([St.points,St.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Pn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Pn([St.common,St.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Pn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Pn([St.sprite,St.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Pn([St.common,St.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Pn([St.lights,St.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ci.physical={uniforms:Pn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const To={r:0,b:0,g:0},Ji=new oi,wg=new _e;function Tg(i,t,e,n,s,r,o){const a=new Yt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const L=m(M);L===null?p(a,c):L&&L.isColor&&(p(L,1),x=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,x){const L=m(x);L&&(L.isCubeTexture||L.mapping===Yo)?(h===void 0&&(h=new ue(new Bt(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:er(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ji.copy(x.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(Ji)),h.material.toneMapped=Ae.getTransfer(L.colorSpace)!==De,(u!==L||d!==L.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new ue(new Tn(2,2),new Gi({name:"BackgroundMaterial",uniforms:er(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(L.colorSpace)!==De,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(To,Uu(i)),n.buffers.color.setClear(To.r,To.g,To.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:g,dispose:y}}function Ag(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(S,I,k,H,X){let Z=!1;const q=u(H,k,I);r!==q&&(r=q,l(r.object)),Z=f(S,H,k,X),Z&&m(S,H,k,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(S,I,k,H),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,I,k){const H=k.wireframe===!0;let X=n[S.id];X===void 0&&(X={},n[S.id]=X);let Z=X[I.id];Z===void 0&&(Z={},X[I.id]=Z);let q=Z[H];return q===void 0&&(q=d(c()),Z[H]=q),q}function d(S){const I=[],k=[],H=[];for(let X=0;X<e;X++)I[X]=0,k[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:H,object:S,attributes:{},index:null}}function f(S,I,k,H){const X=r.attributes,Z=I.attributes;let q=0;const Q=k.getAttributes();for(const W in Q)if(Q[W].location>=0){const Mt=X[W];let Lt=Z[W];if(Lt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Lt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Lt=S.instanceColor)),Mt===void 0||Mt.attribute!==Lt||Lt&&Mt.data!==Lt.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function m(S,I,k,H){const X={},Z=I.attributes;let q=0;const Q=k.getAttributes();for(const W in Q)if(Q[W].location>=0){let Mt=Z[W];Mt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor));const Lt={};Lt.attribute=Mt,Mt&&Mt.data&&(Lt.data=Mt.data),X[W]=Lt,q++}r.attributes=X,r.attributesNum=q,r.index=H}function _(){const S=r.newAttributes;for(let I=0,k=S.length;I<k;I++)S[I]=0}function g(S){p(S,0)}function p(S,I){const k=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;k[S]=1,H[S]===0&&(i.enableVertexAttribArray(S),H[S]=1),X[S]!==I&&(i.vertexAttribDivisor(S,I),X[S]=I)}function y(){const S=r.newAttributes,I=r.enabledAttributes;for(let k=0,H=I.length;k<H;k++)I[k]!==S[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function M(S,I,k,H,X,Z,q){q===!0?i.vertexAttribIPointer(S,I,k,X,Z):i.vertexAttribPointer(S,I,k,H,X,Z)}function x(S,I,k,H){_();const X=H.attributes,Z=k.getAttributes(),q=I.defaultAttributeValues;for(const Q in Z){const W=Z[Q];if(W.location>=0){let mt=X[Q];if(mt===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor)),mt!==void 0){const Mt=mt.normalized,Lt=mt.itemSize,ee=t.get(mt);if(ee===void 0)continue;const Kt=ee.buffer,K=ee.type,ct=ee.bytesPerElement,Ut=K===i.INT||K===i.UNSIGNED_INT||mt.gpuType===Kc;if(mt.isInterleavedBufferAttribute){const pt=mt.data,Nt=pt.stride,gt=mt.offset;if(pt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<W.locationSize;Rt++)p(W.location+Rt,pt.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)g(W.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let Rt=0;Rt<W.locationSize;Rt++)M(W.location+Rt,Lt/W.locationSize,K,Mt,Nt*ct,(gt+Lt/W.locationSize*Rt)*ct,Ut)}else{if(mt.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt,mt.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let pt=0;pt<W.locationSize;pt++)g(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let pt=0;pt<W.locationSize;pt++)M(W.location+pt,Lt/W.locationSize,K,Mt,Lt*ct,Lt/W.locationSize*pt*ct,Ut)}}else if(q!==void 0){const Mt=q[Q];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(W.location,Mt);break;case 3:i.vertexAttrib3fv(W.location,Mt);break;case 4:i.vertexAttrib4fv(W.location,Mt);break;default:i.vertexAttrib1fv(W.location,Mt)}}}}y()}function L(){U();for(const S in n){const I=n[S];for(const k in I){const H=I[k];for(const X in H)h(H[X].object),delete H[X];delete I[k]}delete n[S]}}function v(S){if(n[S.id]===void 0)return;const I=n[S.id];for(const k in I){const H=I[k];for(const X in H)h(H[X].object),delete H[X];delete I[k]}delete n[S.id]}function P(S){for(const I in n){const k=n[I];if(k[S.id]===void 0)continue;const H=k[S.id];for(const X in H)h(H[X].object),delete H[X];delete k[S.id]}}function U(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:v,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Rg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==ri&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const U=P===Vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ci&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==fi&&!U)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:L,maxSamples:v}}function Pg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new es,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const y=r?0:n,M=y*4;let x=p.clippingState||null;c.value=x,x=h(m,d,M,f);for(let L=0;L!==M;++L)x[L]=e[L];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,x=f;M!==_;++M,x+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Lg(i){let t=new WeakMap;function e(o,a){return a===sc?o.mapping=js:a===rc&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===sc||a===rc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new $d(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Vs=4,Ah=[.125,.215,.35,.446,.526,.582],ss=20,Fa=new Zu,Rh=new Yt;let za=null,Oa=0,Ba=0,ka=!1;const ns=(1+Math.sqrt(5))/2,Fs=1/ns,Ch=[new D(-ns,Fs,0),new D(ns,Fs,0),new D(-Fs,0,ns),new D(Fs,0,ns),new D(0,ns,-Fs),new D(0,ns,Fs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ig=new D;class Ph{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Ig}=r;za=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(za,Oa,Ba),this._renderer.xr.enabled=ka,t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),za=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Vr,format:ri,colorSpace:tr,depthBuffer:!1},s=Lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dg(r)),this._blurMaterial=Ug(r,t,e)}return s}_compileMaterial(t){const e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,s,r){const c=new Wn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Rh),u.toneMapping=Hi,u.autoClear=!1;const m=new pi({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),_=new ue(new Bt,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Rh),g=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const x=this._cubeSize;Ao(s,M*x,y>2?x:0,x,x),u.setRenderTarget(s),g&&u.render(_,c),u.render(t,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===js||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Ao(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Fa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ch[(s-r-1)%Ch.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ue(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ss-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):ss;g>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);const p=[];let y=0;for(let P=0;P<ss;++P){const U=P/_,T=Math.exp(-U*U/2);p.push(T),P===0?y+=T:P<g&&(y+=2*T)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;const x=this._sizeLods[s],L=3*x*(s>M-Vs?s-M+Vs:0),v=4*(this._cubeSize-x);Ao(e,L,v,3*x,2*x),c.setRenderTarget(e),c.render(u,Fa)}}function Dg(i){const t=[],e=[],n=[];let s=i;const r=i-Vs+1+Ah.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Vs?c=Ah[o-i+Vs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*f),M=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let v=0;v<f;v++){const P=v%3*2/3-1,U=v>2?0:-1,T=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];y.set(T,_*m*v),M.set(d,g*m*v);const S=[v,v,v,v,v,v];x.set(S,p*m*v)}const L=new un;L.setAttribute("position",new Zn(y,_)),L.setAttribute("uv",new Zn(M,g)),L.setAttribute("faceIndex",new Zn(x,p)),t.push(L),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lh(i,t,e){const n=new hs(i,t,e);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ug(i,t,e){const n=new Float32Array(ss),s=new D(0,1,0);return new Gi({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Ih(){return new Gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Dh(){return new Gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function Ng(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===sc||c===rc,h=c===js||c===Ks;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ph(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ph(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Fg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zg(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let M=0,x=y.length;M<x;M+=3){const L=y[M+0],v=y[M+1],P=y[M+2];d.push(L,v,v,P,P,L)}}else if(m!==void 0){const y=m.array;_=m.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const L=M+0,v=M+1,P=M+2;d.push(L,v,v,P,P,L)}}else return;const g=new(Cu(d)?Du:Iu)(d,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Og(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*_[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kg(i,t,e){const n=new WeakMap,s=new $e;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let L=a.attributes.position.count*x,v=1;L>t.maxTextureSize&&(v=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const P=new Float32Array(L*v*4*u),U=new Pu(P,L,v,u);U.type=fi,U.needsUpdate=!0;const T=x*4;for(let I=0;I<u;I++){const k=p[I],H=y[I],X=M[I],Z=L*v*4*I;for(let q=0;q<k.count;q++){const Q=q*T;m===!0&&(s.fromBufferAttribute(k,q),P[Z+Q+0]=s.x,P[Z+Q+1]=s.y,P[Z+Q+2]=s.z,P[Z+Q+3]=0),_===!0&&(s.fromBufferAttribute(H,q),P[Z+Q+4]=s.x,P[Z+Q+5]=s.y,P[Z+Q+6]=s.z,P[Z+Q+7]=0),g===!0&&(s.fromBufferAttribute(X,q),P[Z+Q+8]=s.x,P[Z+Q+9]=s.y,P[Z+Q+10]=s.z,P[Z+Q+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:U,size:new dt(L,v)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Ku=new wn,Uh=new Bu(1,1),Ju=new Pu,Qu=new Pd,tf=new Fu,Nh=[],Fh=[],zh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function or(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Nh[s];if(r===void 0&&(r=new Float32Array(s),Nh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ko(i,t){let e=Fh[t];e===void 0&&(e=new Int32Array(t),Fh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function Xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function qg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),hn(e,n)}}function $g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),hn(e,n)}}function Yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;zh.set(n),i.uniformMatrix4fv(this.addr,!1,zh),hn(e,n)}}function Zg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function Kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function Jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function Qg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function e_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function n_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function i_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uh.compareFunction=Ru,r=Uh):r=Ku,e.setTexture2D(t||r,s)}function s_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qu,s)}function r_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tf,s)}function o_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ju,s)}function a_(i){switch(i){case 5126:return Vg;case 35664:return Gg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return $g;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return jg;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(i,t){i.uniform1fv(this.addr,t)}function l_(i,t){const e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function h_(i,t){const e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function u_(i,t){const e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function f_(i,t){const e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function d_(i,t){const e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p_(i,t){const e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m_(i,t){i.uniform1iv(this.addr,t)}function g_(i,t){i.uniform2iv(this.addr,t)}function __(i,t){i.uniform3iv(this.addr,t)}function x_(i,t){i.uniform4iv(this.addr,t)}function v_(i,t){i.uniform1uiv(this.addr,t)}function M_(i,t){i.uniform2uiv(this.addr,t)}function y_(i,t){i.uniform3uiv(this.addr,t)}function S_(i,t){i.uniform4uiv(this.addr,t)}function E_(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ku,r[o])}function b_(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qu,r[o])}function w_(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tf,r[o])}function T_(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ju,r[o])}function A_(i){switch(i){case 5126:return c_;case 35664:return l_;case 35665:return h_;case 35666:return u_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return x_;case 5125:return v_;case 36294:return M_;case 36295:return y_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}class R_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=a_(e.type)}}class C_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A_(e.type)}}class P_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function kh(i,t){i.seq.push(t),i.map[t.id]=t}function L_(i,t,e){const n=i.name,s=n.length;for(Ha.lastIndex=0;;){const r=Ha.exec(n),o=Ha.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kh(e,l===void 0?new R_(a,i,t):new C_(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new P_(a),kh(e,u)),e=u}}}class Fo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);L_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Hh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const I_=37297;let D_=0;function U_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Vh=new oe;function N_(i){Ae._getMatrix(Vh,Ae.workingColorSpace,i);const t=`mat3( ${Vh.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Oo:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+U_(i.getShaderSource(t),o)}else return s}function F_(i,t){const e=N_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z_(i,t){let e;switch(t){case nd:e="Linear";break;case id:e="Reinhard";break;case sd:e="Cineon";break;case rd:e="ACESFilmic";break;case ad:e="AgX";break;case cd:e="Neutral";break;case od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ro=new D;function O_(){Ae.getLuminanceCoefficients(Ro);const i=Ro.x.toFixed(4),t=Ro.y.toFixed(4),e=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function k_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Sr(i){return i!==""}function Wh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(V_,W_)}const G_=new Map;function W_(i,t){let e=ce[t];if(e===void 0){const n=G_.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}const X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(X_,q_)}function q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $h(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_u?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function Y_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case Ks:t="ENVMAP_TYPE_CUBE";break;case Yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ks:t="ENVMAP_MODE_REFRACTION";break}return t}function j_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $o:t="ENVMAP_BLENDING_MULTIPLY";break;case td:t="ENVMAP_BLENDING_MIX";break;case ed:t="ENVMAP_BLENDING_ADD";break}return t}function K_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function J_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=$_(e),l=Y_(e),h=Z_(e),u=j_(e),d=K_(e),f=B_(e),m=k_(r),_=s.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Sr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(g=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?ce.tonemapping_pars_fragment:"",e.toneMapping!==Hi?z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),O_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),o=kc(o),o=Wh(o,e),o=Xh(o,e),a=kc(a),a=Wh(a,e),a=Xh(a,e),o=qh(o),a=qh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+g+o,x=y+p+a,L=Hh(s,s.VERTEX_SHADER,M),v=Hh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,L),s.attachShader(_,v),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(I){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(_).trim(),H=s.getShaderInfoLog(L).trim(),X=s.getShaderInfoLog(v).trim();let Z=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,v);else{const Q=Gh(s,L,"vertex"),W=Gh(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+Q+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||X==="")&&(q=!1);q&&(I.diagnostics={runnable:Z,programLog:k,vertexShader:{log:H,prefix:g},fragmentShader:{log:X,prefix:p}})}s.deleteShader(L),s.deleteShader(v),U=new Fo(s,_),T=H_(s,_)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,I_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=v,this}let Q_=0;class tx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ex(t),e.set(t,n)),n}}class ex{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}}function nx(i,t,e,n,s,r,o){const a=new al,c=new tx,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,S,I,k,H){const X=k.fog,Z=H.geometry,q=T.isMeshStandardMaterial?k.environment:null,Q=(T.isMeshStandardMaterial?e:t).get(T.envMap||q),W=Q&&Q.mapping===Yo?Q.image.height:null,mt=m[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const Mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Lt=Mt!==void 0?Mt.length:0;let ee=0;Z.morphAttributes.position!==void 0&&(ee=1),Z.morphAttributes.normal!==void 0&&(ee=2),Z.morphAttributes.color!==void 0&&(ee=3);let Kt,K,ct,Ut;if(mt){const le=ci[mt];Kt=le.vertexShader,K=le.fragmentShader}else Kt=T.vertexShader,K=T.fragmentShader,c.update(T),ct=c.getVertexShaderID(T),Ut=c.getFragmentShaderID(T);const pt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),gt=H.isInstancedMesh===!0,Rt=H.isBatchedMesh===!0,re=!!T.map,st=!!T.matcap,rt=!!Q,C=!!T.aoMap,Vt=!!T.lightMap,ut=!!T.bumpMap,_t=!!T.normalMap,tt=!!T.displacementMap,nt=!!T.emissiveMap,lt=!!T.metalnessMap,A=!!T.roughnessMap,E=T.anisotropy>0,O=T.clearcoat>0,j=T.dispersion>0,et=T.iridescence>0,Y=T.sheen>0,Ot=T.transmission>0,xt=E&&!!T.anisotropyMap,At=O&&!!T.clearcoatMap,Jt=O&&!!T.clearcoatNormalMap,it=O&&!!T.clearcoatRoughnessMap,Ct=et&&!!T.iridescenceMap,$t=et&&!!T.iridescenceThicknessMap,Qt=Y&&!!T.sheenColorMap,Ft=Y&&!!T.sheenRoughnessMap,de=!!T.specularMap,Ht=!!T.specularColorMap,pe=!!T.specularIntensityMap,N=Ot&&!!T.transmissionMap,ot=Ot&&!!T.thicknessMap,$=!!T.gradientMap,J=!!T.alphaMap,Tt=T.alphaTest>0,Et=!!T.alphaHash,ie=!!T.extensions;let ze=Hi;T.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(ze=i.toneMapping);const en={shaderID:mt,shaderType:T.type,shaderName:T.name,vertexShader:Kt,fragmentShader:K,defines:T.defines,customVertexShaderID:ct,customFragmentShaderID:Ut,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Rt,batchingColor:Rt&&H._colorsTexture!==null,instancing:gt,instancingColor:gt&&H.instanceColor!==null,instancingMorph:gt&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:tr,alphaToCoverage:!!T.alphaToCoverage,map:re,matcap:st,envMap:rt,envMapMode:rt&&Q.mapping,envMapCubeUVHeight:W,aoMap:C,lightMap:Vt,bumpMap:ut,normalMap:_t,displacementMap:d&&tt,emissiveMap:nt,normalMapObjectSpace:_t&&T.normalMapType===fd,normalMapTangentSpace:_t&&T.normalMapType===sl,metalnessMap:lt,roughnessMap:A,anisotropy:E,anisotropyMap:xt,clearcoat:O,clearcoatMap:At,clearcoatNormalMap:Jt,clearcoatRoughnessMap:it,dispersion:j,iridescence:et,iridescenceMap:Ct,iridescenceThicknessMap:$t,sheen:Y,sheenColorMap:Qt,sheenRoughnessMap:Ft,specularMap:de,specularColorMap:Ht,specularIntensityMap:pe,transmission:Ot,transmissionMap:N,thicknessMap:ot,gradientMap:$,opaque:T.transparent===!1&&T.blending===Xs&&T.alphaToCoverage===!1,alphaMap:J,alphaTest:Tt,alphaHash:Et,combine:T.combine,mapUv:re&&_(T.map.channel),aoMapUv:C&&_(T.aoMap.channel),lightMapUv:Vt&&_(T.lightMap.channel),bumpMapUv:ut&&_(T.bumpMap.channel),normalMapUv:_t&&_(T.normalMap.channel),displacementMapUv:tt&&_(T.displacementMap.channel),emissiveMapUv:nt&&_(T.emissiveMap.channel),metalnessMapUv:lt&&_(T.metalnessMap.channel),roughnessMapUv:A&&_(T.roughnessMap.channel),anisotropyMapUv:xt&&_(T.anisotropyMap.channel),clearcoatMapUv:At&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(T.sheenRoughnessMap.channel),specularMapUv:de&&_(T.specularMap.channel),specularColorMapUv:Ht&&_(T.specularColorMap.channel),specularIntensityMapUv:pe&&_(T.specularIntensityMap.channel),transmissionMapUv:N&&_(T.transmissionMap.channel),thicknessMapUv:ot&&_(T.thicknessMap.channel),alphaMapUv:J&&_(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(_t||E),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(re||J),fog:!!X,useFog:T.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Nt,skinning:H.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:re&&T.map.isVideoTexture===!0&&Ae.getTransfer(T.map.colorSpace)===De,decodeVideoTextureEmissive:nt&&T.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(T.emissiveMap.colorSpace)===De,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Je,flipSided:T.side===Dn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ie&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&T.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return en.vertexUv1s=l.has(1),en.vertexUv2s=l.has(2),en.vertexUv3s=l.has(3),l.clear(),en}function p(T){const S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(const I in T.defines)S.push(I),S.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(y(S,T),M(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function y(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function M(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){const S=m[T.type];let I;if(S){const k=ci[S];I=Gd.clone(k.uniforms)}else I=T.uniforms;return I}function L(T,S){let I;for(let k=0,H=h.length;k<H;k++){const X=h[k];if(X.cacheKey===S){I=X,++I.usedTimes;break}}return I===void 0&&(I=new J_(i,S,T,r),h.push(I)),I}function v(T){if(--T.usedTimes===0){const S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function P(T){c.remove(T)}function U(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:L,releaseProgram:v,releaseShaderCache:P,programs:h,dispose:U}}function ix(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||sx),n.length>1&&n.sort(d||Yh),s.length>1&&s.sort(d||Yh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function rx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Zh,i.set(n,[o])):s>=r.length?(o=new Zh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ox(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Yt};break;case"SpotLight":e={position:new D,direction:new D,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function ax(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let cx=0;function lx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hx(i){const t=new ox,e=ax(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new _e,o=new _e;function a(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,y=0,M=0,x=0,L=0,v=0,P=0;l.sort(lx);for(let T=0,S=l.length;T<S;T++){const I=l[T],k=I.color,H=I.intensity,X=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*H,u+=k.g*H,d+=k.b*H;else if(I.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(I.sh.coefficients[q],H);P++}else if(I.isDirectionalLight){const q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,W=e.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=q,f++}else if(I.isSpotLight){const q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(k).multiplyScalar(H),q.distance=X,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[_]=q;const Q=I.shadow;if(I.map&&(n.spotLightMap[L]=I.map,L++,Q.updateMatrices(I),I.castShadow&&v++),n.spotLightMatrix[_]=Q.matrix,I.castShadow){const W=e.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=Z,x++}_++}else if(I.isRectAreaLight){const q=t.get(I);q.color.copy(k).multiplyScalar(H),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=q,g++}else if(I.isPointLight){const q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){const Q=I.shadow,W=e.get(I);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=I.shadow.matrix,M++}n.point[m]=q,m++}else if(I.isHemisphereLight){const q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(H),q.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[p]=q,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const U=n.hash;(U.directionalLength!==f||U.pointLength!==m||U.spotLength!==_||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==y||U.numPointShadows!==M||U.numSpotShadows!==x||U.numSpotMaps!==L||U.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+L-v,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=P,U.directionalLength=f,U.pointLength=m,U.spotLength=_,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=y,U.numPointShadows=M,U.numSpotShadows=x,U.numSpotMaps=L,U.numLightProbes=P,n.version=cx++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const M=l[p];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function jh(i){const t=new hx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ux(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new jh(i),t.set(s,[a])):r>=o.length?(a=new jh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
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
}`;function px(i,t,e){let n=new ll;const s=new dt,r=new dt,o=new $e,a=new Fp({depthPacking:ud}),c=new zp,l={},h=e.maxTextureSize,u={[Vi]:Dn,[Dn]:Vi,[Je]:Je},d=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:fx,fragmentShader:dx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new un;m.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ue(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let p=this.type;this.render=function(v,P,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;const T=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ki),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const H=p!==bi&&this.type===bi,X=p===bi&&this.type!==bi;for(let Z=0,q=v.length;Z<q;Z++){const Q=v[Z],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const mt=W.getFrameExtents();if(s.multiply(mt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,W.mapSize.y=r.y)),W.map===null||H===!0||X===!0){const Lt=this.type!==bi?{minFilter:Bn,magFilter:Bn}:{};W.map!==null&&W.map.dispose(),W.map=new hs(s.x,s.y,Lt),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const Mt=W.getViewportCount();for(let Lt=0;Lt<Mt;Lt++){const ee=W.getViewport(Lt);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),k.viewport(o),W.updateMatrices(Q,Lt),n=W.getFrustum(),x(P,U,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===bi&&y(W,U),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,S,I)};function y(v,P){const U=t.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new hs(s.x,s.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(P,null,U,d,_,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(P,null,U,f,_,null)}function M(v,P,U,T){let S=null;const I=U.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)S=I;else if(S=U.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const k=S.uuid,H=P.uuid;let X=l[k];X===void 0&&(X={},l[k]=X);let Z=X[H];Z===void 0&&(Z=S.clone(),X[H]=Z,P.addEventListener("dispose",L)),S=Z}if(S.visible=P.visible,S.wireframe=P.wireframe,T===bi?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=i.properties.get(S);k.light=U}return S}function x(v,P,U,T,S){if(v.visible===!1)return;if(v.layers.test(P.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&S===bi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,v.matrixWorld);const H=t.update(v),X=v.material;if(Array.isArray(X)){const Z=H.groups;for(let q=0,Q=Z.length;q<Q;q++){const W=Z[q],mt=X[W.materialIndex];if(mt&&mt.visible){const Mt=M(v,mt,T,S);v.onBeforeShadow(i,v,P,U,H,Mt,W),i.renderBufferDirect(U,null,H,Mt,v,W),v.onAfterShadow(i,v,P,U,H,Mt,W)}}}else if(X.visible){const Z=M(v,X,T,S);v.onBeforeShadow(i,v,P,U,H,Z,null),i.renderBufferDirect(U,null,H,Z,v,null),v.onAfterShadow(i,v,P,U,H,Z,null)}}const k=v.children;for(let H=0,X=k.length;H<X;H++)x(k[H],P,U,T,S)}function L(v){v.target.removeEventListener("dispose",L);for(const U in l){const T=l[U],S=v.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}const mx={[Ka]:Ja,[Qa]:nc,[tc]:ic,[Zs]:ec,[Ja]:Ka,[nc]:Qa,[ic]:tc,[ec]:Zs};function gx(i,t){function e(){let N=!1;const ot=new $e;let $=null;const J=new $e(0,0,0,0);return{setMask:function(Tt){$!==Tt&&!N&&(i.colorMask(Tt,Tt,Tt,Tt),$=Tt)},setLocked:function(Tt){N=Tt},setClear:function(Tt,Et,ie,ze,en){en===!0&&(Tt*=ze,Et*=ze,ie*=ze),ot.set(Tt,Et,ie,ze),J.equals(ot)===!1&&(i.clearColor(Tt,Et,ie,ze),J.copy(ot))},reset:function(){N=!1,$=null,J.set(-1,0,0,0)}}}function n(){let N=!1,ot=!1,$=null,J=null,Tt=null;return{setReversed:function(Et){if(ot!==Et){const ie=t.get("EXT_clip_control");ot?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);const ze=Tt;Tt=null,this.setClear(ze)}ot=Et},getReversed:function(){return ot},setTest:function(Et){Et?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(Et){$!==Et&&!N&&(i.depthMask(Et),$=Et)},setFunc:function(Et){if(ot&&(Et=mx[Et]),J!==Et){switch(Et){case Ka:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=Et}},setLocked:function(Et){N=Et},setClear:function(Et){Tt!==Et&&(ot&&(Et=1-Et),i.clearDepth(Et),Tt=Et)},reset:function(){N=!1,$=null,J=null,Tt=null,ot=!1}}}function s(){let N=!1,ot=null,$=null,J=null,Tt=null,Et=null,ie=null,ze=null,en=null;return{setTest:function(le){N||(le?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(le){ot!==le&&!N&&(i.stencilMask(le),ot=le)},setFunc:function(le,An,Nn){($!==le||J!==An||Tt!==Nn)&&(i.stencilFunc(le,An,Nn),$=le,J=An,Tt=Nn)},setOp:function(le,An,Nn){(Et!==le||ie!==An||ze!==Nn)&&(i.stencilOp(le,An,Nn),Et=le,ie=An,ze=Nn)},setLocked:function(le){N=le},setClear:function(le){en!==le&&(i.clearStencil(le),en=le)},reset:function(){N=!1,ot=null,$=null,J=null,Tt=null,Et=null,ie=null,ze=null,en=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,M=null,x=null,L=null,v=null,P=new Yt(0,0,0),U=0,T=!1,S=null,I=null,k=null,H=null,X=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Q=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=Q>=2);let mt=null,Mt={};const Lt=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),Kt=new $e().fromArray(Lt),K=new $e().fromArray(ee);function ct(N,ot,$,J){const Tt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(N,Et),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<$;ie++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(ot+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Et}const Ut={};Ut[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Zs),ut(!1),_t(Ol),pt(i.CULL_FACE),C(ki);function pt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Nt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function gt(N,ot){return u[N]!==ot?(i.bindFramebuffer(N,ot),u[N]=ot,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Rt(N,ot){let $=f,J=!1;if(N){$=d.get(ot),$===void 0&&($=[],d.set(ot,$));const Tt=N.textures;if($.length!==Tt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,ie=Tt.length;Et<ie;Et++)$[Et]=i.COLOR_ATTACHMENT0+Et;$.length=Tt.length,J=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,J=!0);J&&i.drawBuffers($)}function re(N){return m!==N?(i.useProgram(N),m=N,!0):!1}const st={[is]:i.FUNC_ADD,[zf]:i.FUNC_SUBTRACT,[Of]:i.FUNC_REVERSE_SUBTRACT};st[Bf]=i.MIN,st[kf]=i.MAX;const rt={[Hf]:i.ZERO,[Vf]:i.ONE,[Gf]:i.SRC_COLOR,[Za]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[$f]:i.DST_COLOR,[Xf]:i.DST_ALPHA,[Wf]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[Yf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[jf]:i.CONSTANT_COLOR,[Kf]:i.ONE_MINUS_CONSTANT_COLOR,[Jf]:i.CONSTANT_ALPHA,[Qf]:i.ONE_MINUS_CONSTANT_ALPHA};function C(N,ot,$,J,Tt,Et,ie,ze,en,le){if(N===ki){_===!0&&(Nt(i.BLEND),_=!1);return}if(_===!1&&(pt(i.BLEND),_=!0),N!==Ff){if(N!==g||le!==T){if((p!==is||x!==is)&&(i.blendEquation(i.FUNC_ADD),p=is,x=is),le)switch(N){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,M=null,L=null,v=null,P.set(0,0,0),U=0,g=N,T=le}return}Tt=Tt||ot,Et=Et||$,ie=ie||J,(ot!==p||Tt!==x)&&(i.blendEquationSeparate(st[ot],st[Tt]),p=ot,x=Tt),($!==y||J!==M||Et!==L||ie!==v)&&(i.blendFuncSeparate(rt[$],rt[J],rt[Et],rt[ie]),y=$,M=J,L=Et,v=ie),(ze.equals(P)===!1||en!==U)&&(i.blendColor(ze.r,ze.g,ze.b,en),P.copy(ze),U=en),g=N,T=!1}function Vt(N,ot){N.side===Je?Nt(i.CULL_FACE):pt(i.CULL_FACE);let $=N.side===Dn;ot&&($=!$),ut($),N.blending===Xs&&N.transparent===!1?C(ki):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const J=N.stencilWrite;a.setTest(J),J&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function _t(N){N!==Uf?(pt(i.CULL_FACE),N!==I&&(N===Ol?i.cullFace(i.BACK):N===Nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),I=N}function tt(N){N!==k&&(q&&i.lineWidth(N),k=N)}function nt(N,ot,$){N?(pt(i.POLYGON_OFFSET_FILL),(H!==ot||X!==$)&&(i.polygonOffset(ot,$),H=ot,X=$)):Nt(i.POLYGON_OFFSET_FILL)}function lt(N){N?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function A(N){N===void 0&&(N=i.TEXTURE0+Z-1),mt!==N&&(i.activeTexture(N),mt=N)}function E(N,ot,$){$===void 0&&(mt===null?$=i.TEXTURE0+Z-1:$=mt);let J=Mt[$];J===void 0&&(J={type:void 0,texture:void 0},Mt[$]=J),(J.type!==N||J.texture!==ot)&&(mt!==$&&(i.activeTexture($),mt=$),i.bindTexture(N,ot||Ut[N]),J.type=N,J.texture=ot)}function O(){const N=Mt[mt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Jt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $t(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qt(N){Kt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Kt.copy(N))}function Ft(N){K.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function de(N,ot){let $=l.get(ot);$===void 0&&($=new WeakMap,l.set(ot,$));let J=$.get(N);J===void 0&&(J=i.getUniformBlockIndex(ot,N.name),$.set(N,J))}function Ht(N,ot){const J=l.get(ot).get(N);c.get(ot)!==J&&(i.uniformBlockBinding(ot,J,N.__bindingPointIndex),c.set(ot,J))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},mt=null,Mt={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,M=null,x=null,L=null,v=null,P=new Yt(0,0,0),U=0,T=!1,S=null,I=null,k=null,H=null,X=null,Kt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Nt,bindFramebuffer:gt,drawBuffers:Rt,useProgram:re,setBlending:C,setMaterial:Vt,setFlipSided:ut,setCullFace:_t,setLineWidth:tt,setPolygonOffset:nt,setScissorTest:lt,activeTexture:A,bindTexture:E,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:et,texImage2D:Ct,texImage3D:$t,updateUBOMapping:de,uniformBlockBinding:Ht,texStorage2D:Jt,texStorage3D:it,texSubImage2D:Y,texSubImage3D:Ot,compressedTexSubImage2D:xt,compressedTexSubImage3D:At,scissor:Qt,viewport:Ft,reset:pe}}function _x(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,E){return f?new OffscreenCanvas(A,E):ko("canvas")}function _(A,E,O){let j=1;const et=lt(A);if((et.width>O||et.height>O)&&(j=O/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(j*et.width),Ot=Math.floor(j*et.height);u===void 0&&(u=m(Y,Ot));const xt=E?m(Y,Ot):u;return xt.width=Y,xt.height=Ot,xt.getContext("2d").drawImage(A,0,0,Y,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Y+"x"+Ot+")."),xt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,E,O,j,et=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=E;if(E===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),E===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),E===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),E===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),E===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),E===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),E===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),E===i.RGBA){const Ot=et?Oo:Ae.getTransfer(j);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=Ot===De?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(A,E){let O;return A?E===null||E===ls||E===Js?O=i.DEPTH24_STENCIL8:E===fi?O=i.DEPTH32F_STENCIL8:E===Ur&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ls||E===Js?O=i.DEPTH_COMPONENT24:E===fi?O=i.DEPTH_COMPONENT32F:E===Ur&&(O=i.DEPTH_COMPONENT16),O}function L(A,E){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Bn&&A.minFilter!==ui?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function v(A){const E=A.target;E.removeEventListener("dispose",v),U(E),E.isVideoTexture&&h.delete(E)}function P(A){const E=A.target;E.removeEventListener("dispose",P),S(E)}function U(A){const E=n.get(A);if(E.__webglInit===void 0)return;const O=A.source,j=d.get(O);if(j){const et=j[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&T(A),Object.keys(j).length===0&&d.delete(O)}n.remove(A)}function T(A){const E=n.get(A);i.deleteTexture(E.__webglTexture);const O=A.source,j=d.get(O);delete j[E.__cacheKey],o.memory.textures--}function S(A){const E=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let et=0;et<E.__webglFramebuffer[j].length;et++)i.deleteFramebuffer(E.__webglFramebuffer[j][et]);else i.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)i.deleteFramebuffer(E.__webglFramebuffer[j]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const O=A.textures;for(let j=0,et=O.length;j<et;j++){const Y=n.get(O[j]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(O[j])}n.remove(A)}let I=0;function k(){I=0}function H(){const A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function X(A){const E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function Z(A,E){const O=n.get(A);if(A.isVideoTexture&&tt(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,A,E);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+E)}function q(A,E){const O=n.get(A);if(A.version>0&&O.__version!==A.version){K(O,A,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+E)}function Q(A,E){const O=n.get(A);if(A.version>0&&O.__version!==A.version){K(O,A,E);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+E)}function W(A,E){const O=n.get(A);if(A.version>0&&O.__version!==A.version){ct(O,A,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+E)}const mt={[Dr]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[oc]:i.MIRRORED_REPEAT},Mt={[Bn]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},Lt={[dd]:i.NEVER,[vd]:i.ALWAYS,[pd]:i.LESS,[Ru]:i.LEQUAL,[md]:i.EQUAL,[xd]:i.GEQUAL,[gd]:i.GREATER,[_d]:i.NOTEQUAL};function ee(A,E){if(E.type===fi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ui||E.magFilter===oa||E.magFilter===Jr||E.magFilter===as||E.minFilter===ui||E.minFilter===oa||E.minFilter===Jr||E.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,mt[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,mt[E.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,mt[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Mt[E.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Mt[E.minFilter]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Bn||E.minFilter!==Jr&&E.minFilter!==as||E.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Kt(A,E){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",v));const j=E.source;let et=d.get(j);et===void 0&&(et={},d.set(j,et));const Y=X(E);if(Y!==A.__cacheKey){et[Y]===void 0&&(et[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),et[Y].usedTimes++;const Ot=et[A.__cacheKey];Ot!==void 0&&(et[A.__cacheKey].usedTimes--,Ot.usedTimes===0&&T(E)),A.__cacheKey=Y,A.__webglTexture=et[Y].texture}return O}function K(A,E,O){let j=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=i.TEXTURE_3D);const et=Kt(A,E),Y=E.source;e.bindTexture(j,A.__webglTexture,i.TEXTURE0+O);const Ot=n.get(Y);if(Y.version!==Ot.__version||et===!0){e.activeTexture(i.TEXTURE0+O);const xt=Ae.getPrimaries(Ae.workingColorSpace),At=E.colorSpace===Bi?null:Ae.getPrimaries(E.colorSpace),Jt=E.colorSpace===Bi||xt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let it=_(E.image,!1,s.maxTextureSize);it=nt(E,it);const Ct=r.convert(E.format,E.colorSpace),$t=r.convert(E.type);let Qt=M(E.internalFormat,Ct,$t,E.colorSpace,E.isVideoTexture);ee(j,E);let Ft;const de=E.mipmaps,Ht=E.isVideoTexture!==!0,pe=Ot.__version===void 0||et===!0,N=Y.dataReady,ot=L(E,it);if(E.isDepthTexture)Qt=x(E.format===Qs,E.type),pe&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Qt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Qt,it.width,it.height,0,Ct,$t,null));else if(E.isDataTexture)if(de.length>0){Ht&&pe&&e.texStorage2D(i.TEXTURE_2D,ot,Qt,de[0].width,de[0].height);for(let $=0,J=de.length;$<J;$++)Ft=de[$],Ht?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Ft.width,Ft.height,Ct,$t,Ft.data):e.texImage2D(i.TEXTURE_2D,$,Qt,Ft.width,Ft.height,0,Ct,$t,Ft.data);E.generateMipmaps=!1}else Ht?(pe&&e.texStorage2D(i.TEXTURE_2D,ot,Qt,it.width,it.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,Ct,$t,it.data)):e.texImage2D(i.TEXTURE_2D,0,Qt,it.width,it.height,0,Ct,$t,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ht&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Qt,de[0].width,de[0].height,it.depth);for(let $=0,J=de.length;$<J;$++)if(Ft=de[$],E.format!==ri)if(Ct!==null)if(Ht){if(N)if(E.layerUpdates.size>0){const Tt=Th(Ft.width,Ft.height,E.format,E.type);for(const Et of E.layerUpdates){const ie=Ft.data.subarray(Et*Tt/Ft.data.BYTES_PER_ELEMENT,(Et+1)*Tt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Et,Ft.width,Ft.height,1,Ct,ie)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Ft.width,Ft.height,it.depth,Ct,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Qt,Ft.width,Ft.height,it.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Ft.width,Ft.height,it.depth,Ct,$t,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Qt,Ft.width,Ft.height,it.depth,0,Ct,$t,Ft.data)}else{Ht&&pe&&e.texStorage2D(i.TEXTURE_2D,ot,Qt,de[0].width,de[0].height);for(let $=0,J=de.length;$<J;$++)Ft=de[$],E.format!==ri?Ct!==null?Ht?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Ft.width,Ft.height,Ct,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Qt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Ft.width,Ft.height,Ct,$t,Ft.data):e.texImage2D(i.TEXTURE_2D,$,Qt,Ft.width,Ft.height,0,Ct,$t,Ft.data)}else if(E.isDataArrayTexture)if(Ht){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Qt,it.width,it.height,it.depth),N)if(E.layerUpdates.size>0){const $=Th(it.width,it.height,E.format,E.type);for(const J of E.layerUpdates){const Tt=it.data.subarray(J*$/it.data.BYTES_PER_ELEMENT,(J+1)*$/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,Ct,$t,Tt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Ct,$t,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Qt,it.width,it.height,it.depth,0,Ct,$t,it.data);else if(E.isData3DTexture)Ht?(pe&&e.texStorage3D(i.TEXTURE_3D,ot,Qt,it.width,it.height,it.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Ct,$t,it.data)):e.texImage3D(i.TEXTURE_3D,0,Qt,it.width,it.height,it.depth,0,Ct,$t,it.data);else if(E.isFramebufferTexture){if(pe)if(Ht)e.texStorage2D(i.TEXTURE_2D,ot,Qt,it.width,it.height);else{let $=it.width,J=it.height;for(let Tt=0;Tt<ot;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Qt,$,J,0,Ct,$t,null),$>>=1,J>>=1}}else if(de.length>0){if(Ht&&pe){const $=lt(de[0]);e.texStorage2D(i.TEXTURE_2D,ot,Qt,$.width,$.height)}for(let $=0,J=de.length;$<J;$++)Ft=de[$],Ht?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Ct,$t,Ft):e.texImage2D(i.TEXTURE_2D,$,Qt,Ct,$t,Ft);E.generateMipmaps=!1}else if(Ht){if(pe){const $=lt(it);e.texStorage2D(i.TEXTURE_2D,ot,Qt,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,$t,it)}else e.texImage2D(i.TEXTURE_2D,0,Qt,Ct,$t,it);g(E)&&p(j),Ot.__version=Y.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function ct(A,E,O){if(E.image.length!==6)return;const j=Kt(A,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);const Y=n.get(et);if(et.version!==Y.__version||j===!0){e.activeTexture(i.TEXTURE0+O);const Ot=Ae.getPrimaries(Ae.workingColorSpace),xt=E.colorSpace===Bi?null:Ae.getPrimaries(E.colorSpace),At=E.colorSpace===Bi||Ot===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Jt=E.isCompressedTexture||E.image[0].isCompressedTexture,it=E.image[0]&&E.image[0].isDataTexture,Ct=[];for(let J=0;J<6;J++)!Jt&&!it?Ct[J]=_(E.image[J],!0,s.maxCubemapSize):Ct[J]=it?E.image[J].image:E.image[J],Ct[J]=nt(E,Ct[J]);const $t=Ct[0],Qt=r.convert(E.format,E.colorSpace),Ft=r.convert(E.type),de=M(E.internalFormat,Qt,Ft,E.colorSpace),Ht=E.isVideoTexture!==!0,pe=Y.__version===void 0||j===!0,N=et.dataReady;let ot=L(E,$t);ee(i.TEXTURE_CUBE_MAP,E);let $;if(Jt){Ht&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,de,$t.width,$t.height);for(let J=0;J<6;J++){$=Ct[J].mipmaps;for(let Tt=0;Tt<$.length;Tt++){const Et=$[Tt];E.format!==ri?Qt!==null?Ht?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,0,0,Et.width,Et.height,Qt,Et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,de,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,0,0,Et.width,Et.height,Qt,Ft,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,de,Et.width,Et.height,0,Qt,Ft,Et.data)}}}else{if($=E.mipmaps,Ht&&pe){$.length>0&&ot++;const J=lt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,de,J.width,J.height)}for(let J=0;J<6;J++)if(it){Ht?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ct[J].width,Ct[J].height,Qt,Ft,Ct[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,de,Ct[J].width,Ct[J].height,0,Qt,Ft,Ct[J].data);for(let Tt=0;Tt<$.length;Tt++){const ie=$[Tt].image[J].image;Ht?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,0,0,ie.width,ie.height,Qt,Ft,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,de,ie.width,ie.height,0,Qt,Ft,ie.data)}}else{Ht?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Qt,Ft,Ct[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,de,Qt,Ft,Ct[J]);for(let Tt=0;Tt<$.length;Tt++){const Et=$[Tt];Ht?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,0,0,Qt,Ft,Et.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,de,Qt,Ft,Et.image[J])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),Y.__version=et.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Ut(A,E,O,j,et,Y){const Ot=r.convert(O.format,O.colorSpace),xt=r.convert(O.type),At=M(O.internalFormat,Ot,xt,O.colorSpace),Jt=n.get(E),it=n.get(O);if(it.__renderTarget=E,!Jt.__hasExternalTextures){const Ct=Math.max(1,E.width>>Y),$t=Math.max(1,E.height>>Y);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Y,At,Ct,$t,E.depth,0,Ot,xt,null):e.texImage2D(et,Y,At,Ct,$t,0,Ot,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,et,it.__webglTexture,0,ut(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,et,it.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(A,E,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){const j=E.depthTexture,et=j&&j.isDepthTexture?j.type:null,Y=x(E.stencilBuffer,et),Ot=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=ut(E);_t(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,Y,E.width,E.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,Y,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Y,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,A)}else{const j=E.textures;for(let et=0;et<j.length;et++){const Y=j[et],Ot=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),At=M(Y.internalFormat,Ot,xt,Y.colorSpace),Jt=ut(E);O&&_t(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,At,E.width,E.height):_t(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,At,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,At,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(E.depthTexture);j.__renderTarget=E,(!j.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Z(E.depthTexture,0);const et=j.__webglTexture,Y=ut(E);if(E.depthTexture.format===qs)_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(E.depthTexture.format===Qs)_t(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function gt(A){const E=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){const et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=j}if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Nt(E.__webglFramebuffer,A)}else if(O){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=i.createRenderbuffer(),pt(E.__webglDepthbuffer[j],A,!1);else{const et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),pt(E.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(A,E,O){const j=n.get(A);E!==void 0&&Ut(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&gt(A)}function re(A){const E=A.texture,O=n.get(A),j=n.get(E);A.addEventListener("dispose",P);const et=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Ot=et.length>1;if(Ot||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=E.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer[xt]=[];for(let At=0;At<E.mipmaps.length;At++)O.__webglFramebuffer[xt][At]=i.createFramebuffer()}else O.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer=[];for(let xt=0;xt<E.mipmaps.length;xt++)O.__webglFramebuffer[xt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let xt=0,At=et.length;xt<At;xt++){const Jt=n.get(et[xt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&_t(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let xt=0;xt<et.length;xt++){const At=et[xt];O.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[xt]);const Jt=r.convert(At.format,At.colorSpace),it=r.convert(At.type),Ct=M(At.internalFormat,Jt,it,At.colorSpace,A.isXRRenderTarget===!0),$t=ut(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Ct,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,O.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ee(i.TEXTURE_CUBE_MAP,E);for(let xt=0;xt<6;xt++)if(E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)Ut(O.__webglFramebuffer[xt][At],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At);else Ut(O.__webglFramebuffer[xt],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let xt=0,At=et.length;xt<At;xt++){const Jt=et[xt],it=n.get(Jt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),ee(i.TEXTURE_2D,Jt),Ut(O.__webglFramebuffer,A,Jt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),g(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,j.__webglTexture),ee(xt,E),E.mipmaps&&E.mipmaps.length>0)for(let At=0;At<E.mipmaps.length;At++)Ut(O.__webglFramebuffer[At],A,E,i.COLOR_ATTACHMENT0,xt,At);else Ut(O.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,xt,0);g(E)&&p(xt),e.unbindTexture()}A.depthBuffer&&gt(A)}function st(A){const E=A.textures;for(let O=0,j=E.length;O<j;O++){const et=E[O];if(g(et)){const Y=y(A),Ot=n.get(et).__webglTexture;e.bindTexture(Y,Ot),p(Y),e.unbindTexture()}}}const rt=[],C=[];function Vt(A){if(A.samples>0){if(_t(A)===!1){const E=A.textures,O=A.width,j=A.height;let et=i.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(A),xt=E.length>1;if(xt)for(let At=0;At<E.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let At=0;At<E.length;At++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[At]);const Jt=n.get(E[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,et,i.NEAREST),c===!0&&(rt.length=0,C.length=0,rt.push(i.COLOR_ATTACHMENT0+At),A.depthBuffer&&A.resolveDepthBuffer===!1&&(rt.push(Y),C.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let At=0;At<E.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[At]);const Jt=n.get(E[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ut(A){return Math.min(s.maxSamples,A.samples)}function _t(A){const E=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function tt(A){const E=o.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function nt(A,E){const O=A.colorSpace,j=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==tr&&O!==Bi&&(Ae.getTransfer(O)===De?(j!==ri||et!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),E}function lt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Rt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=_t}function xx(i,t){function e(n,s=Bi){let r;const o=Ae.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.BYTE;if(n===Mu)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Vr)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===Eu)return i.RGB;if(n===ri)return i.RGBA;if(n===bu)return i.LUMINANCE;if(n===wu)return i.LUMINANCE_ALPHA;if(n===qs)return i.DEPTH_COMPONENT;if(n===Qs)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Tu)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===Lo||n===Io||n===Do||n===Uo)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===cc||n===lc||n===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uc||n===fc||n===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uc||n===fc)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===Mc||n===yc||n===Sc||n===Ec||n===bc||n===wc||n===Tc||n===Ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_c)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===Rc||n===Cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Au||n===Pc||n===Lc||n===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mx=`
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

}`;class yx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Gi({vertexShader:vx,fragmentShader:Mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sx extends ir{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const _=new yx,g=e.getContextAttributes();let p=null,y=null;const M=[],x=[],L=new dt;let v=null;const P=new Wn;P.viewport=new $e;const U=new Wn;U.viewport=new $e;const T=[P,U],S=new Vp;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ct=M[K];return ct===void 0&&(ct=new Ra,M[K]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(K){let ct=M[K];return ct===void 0&&(ct=new Ra,M[K]=ct),ct.getGripSpace()},this.getHand=function(K){let ct=M[K];return ct===void 0&&(ct=new Ra,M[K]=ct),ct.getHandSpace()};function H(K){const ct=x.indexOf(K.inputSource);if(ct===-1)return;const Ut=M[ct];Ut!==void 0&&(Ut.update(K.inputSource,K.frame,l||o),Ut.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<M.length;K++){const ct=x[K];ct!==null&&(x[K]=null,M[K].disconnect(ct))}I=null,k=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,pt=null,Nt=null;g.depth&&(Nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=g.stencil?Qs:qs,pt=g.stencil?Js:ls);const gt={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new hs(d.textureWidth,d.textureHeight,{format:ri,type:Ci,depthTexture:new Bu(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Ut={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hs(f.framebufferWidth,f.framebufferHeight,{format:ri,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(K){for(let ct=0;ct<K.removed.length;ct++){const Ut=K.removed[ct],pt=x.indexOf(Ut);pt>=0&&(x[pt]=null,M[pt].disconnect(Ut))}for(let ct=0;ct<K.added.length;ct++){const Ut=K.added[ct];let pt=x.indexOf(Ut);if(pt===-1){for(let gt=0;gt<M.length;gt++)if(gt>=x.length){x.push(Ut),pt=gt;break}else if(x[gt]===null){x[gt]=Ut,pt=gt;break}if(pt===-1)break}const Nt=M[pt];Nt&&Nt.connect(Ut)}}const q=new D,Q=new D;function W(K,ct,Ut){q.setFromMatrixPosition(ct.matrixWorld),Q.setFromMatrixPosition(Ut.matrixWorld);const pt=q.distanceTo(Q),Nt=ct.projectionMatrix.elements,gt=Ut.projectionMatrix.elements,Rt=Nt[14]/(Nt[10]-1),re=Nt[14]/(Nt[10]+1),st=(Nt[9]+1)/Nt[5],rt=(Nt[9]-1)/Nt[5],C=(Nt[8]-1)/Nt[0],Vt=(gt[8]+1)/gt[0],ut=Rt*C,_t=Rt*Vt,tt=pt/(-C+Vt),nt=tt*-C;if(ct.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(nt),K.translateZ(tt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Nt[10]===-1)K.projectionMatrix.copy(ct.projectionMatrix),K.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const lt=Rt+tt,A=re+tt,E=ut-nt,O=_t+(pt-nt),j=st*re/A*lt,et=rt*re/A*lt;K.projectionMatrix.makePerspective(E,O,j,et,lt,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function mt(K,ct){ct===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ct.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ct=K.near,Ut=K.far;_.texture!==null&&(_.depthNear>0&&(ct=_.depthNear),_.depthFar>0&&(Ut=_.depthFar)),S.near=U.near=P.near=ct,S.far=U.far=P.far=Ut,(I!==S.near||k!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,k=S.far),P.layers.mask=K.layers.mask|2,U.layers.mask=K.layers.mask|4,S.layers.mask=P.layers.mask|U.layers.mask;const pt=K.parent,Nt=S.cameras;mt(S,pt);for(let gt=0;gt<Nt.length;gt++)mt(Nt[gt],pt);Nt.length===2?W(S,P,U):S.projectionMatrix.copy(P.projectionMatrix),Mt(K,S,pt)};function Mt(K,ct,Ut){Ut===null?K.matrix.copy(ct.matrixWorld):(K.matrix.copy(Ut.matrixWorld),K.matrix.invert(),K.matrix.multiply(ct.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ct.projectionMatrix),K.projectionMatrixInverse.copy(ct.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Uc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Lt=null;function ee(K,ct){if(h=ct.getViewerPose(l||o),m=ct,h!==null){const Ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let pt=!1;Ut.length!==S.cameras.length&&(S.cameras.length=0,pt=!0);for(let Rt=0;Rt<Ut.length;Rt++){const re=Ut[Rt];let st=null;if(f!==null)st=f.getViewport(re);else{const C=u.getViewSubImage(d,re);st=C.viewport,Rt===0&&(t.setRenderTargetTextures(y,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),t.setRenderTarget(y))}let rt=T[Rt];rt===void 0&&(rt=new Wn,rt.layers.enable(Rt),rt.viewport=new $e,T[Rt]=rt),rt.matrix.fromArray(re.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(re.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(st.x,st.y,st.width,st.height),Rt===0&&(S.matrix.copy(rt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),pt===!0&&S.cameras.push(rt)}const Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Rt=u.getDepthInformation(Ut[0]);Rt&&Rt.isValid&&Rt.texture&&_.init(t,Rt,s.renderState)}}for(let Ut=0;Ut<M.length;Ut++){const pt=x[Ut],Nt=M[Ut];pt!==null&&Nt!==void 0&&Nt.update(pt,ct,l||o)}Lt&&Lt(K,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),m=null}const Kt=new ju;Kt.setAnimationLoop(ee),this.setAnimationLoop=function(K){Lt=K},this.dispose=function(){}}}const Qi=new oi,Ex=new _e;function bx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Uu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,x=y.envMapRotation;M&&(g.envMap.value=M,Qi.copy(x),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),g.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(Qi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wx(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const x=M.program;n.uniformBlockBinding(y,x)}function l(y,M){let x=s[y.id];x===void 0&&(m(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",g));const L=M.program;n.updateUBOMapping(y,L);const v=t.render.frame;r[y.id]!==v&&(d(y),r[y.id]=v)}function h(y){const M=u();y.__bindingPointIndex=M;const x=i.createBuffer(),L=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,L,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=s[y.id],x=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let v=0,P=x.length;v<P;v++){const U=Array.isArray(x[v])?x[v]:[x[v]];for(let T=0,S=U.length;T<S;T++){const I=U[T];if(f(I,v,T,L)===!0){const k=I.__offset,H=Array.isArray(I.value)?I.value:[I.value];let X=0;for(let Z=0;Z<H.length;Z++){const q=H[Z],Q=_(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,k+X,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,x,L){const v=y.value,P=M+"_"+x;if(L[P]===void 0)return typeof v=="number"||typeof v=="boolean"?L[P]=v:L[P]=v.clone(),!0;{const U=L[P];if(typeof v=="number"||typeof v=="boolean"){if(U!==v)return L[P]=v,!0}else if(U.equals(v)===!1)return U.copy(v),!0}return!1}function m(y){const M=y.uniforms;let x=0;const L=16;for(let P=0,U=M.length;P<U;P++){const T=Array.isArray(M[P])?M[P]:[M[P]];for(let S=0,I=T.length;S<I;S++){const k=T[S],H=Array.isArray(k.value)?k.value:[k.value];for(let X=0,Z=H.length;X<Z;X++){const q=H[X],Q=_(q),W=x%L,mt=W%Q.boundary,Mt=W+mt;x+=mt,Mt!==0&&L-Mt<Q.storage&&(x+=L-Mt),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=Q.storage}}}const v=x%L;return v>0&&(x+=L-v),y.__size=x,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Tx{constructor(t={}){const{canvas:e=yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Hi,this.toneMappingExposure=1;const x=this;let L=!1,v=0,P=0,U=null,T=-1,S=null;const I=new $e,k=new $e;let H=null;const X=new Yt(0);let Z=0,q=e.width,Q=e.height,W=1,mt=null,Mt=null;const Lt=new $e(0,0,q,Q),ee=new $e(0,0,q,Q);let Kt=!1;const K=new ll;let ct=!1,Ut=!1;this.transmissionResolutionScale=1;const pt=new _e,Nt=new _e,gt=new D,Rt=new $e,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function rt(){return U===null?W:1}let C=n;function Vt(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),C===null){const F="webgl2";if(C=Vt(F,w),C===null)throw Vt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ut,_t,tt,nt,lt,A,E,O,j,et,Y,Ot,xt,At,Jt,it,Ct,$t,Qt,Ft,de,Ht,pe,N;function ot(){ut=new Fg(C),ut.init(),Ht=new xx(C,ut),_t=new Cg(C,ut,t,Ht),tt=new gx(C,ut),_t.reverseDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),nt=new Bg(C),lt=new ix,A=new _x(C,ut,tt,lt,_t,Ht,nt),E=new Lg(x),O=new Ng(x),j=new Xp(C),pe=new Ag(C,j),et=new zg(C,j,nt,pe),Y=new Hg(C,et,j,nt),Qt=new kg(C,_t,A),it=new Pg(lt),Ot=new nx(x,E,O,ut,_t,pe,it),xt=new bx(x,lt),At=new rx,Jt=new ux(ut),$t=new Tg(x,E,O,tt,Y,f,c),Ct=new px(x,Y,_t),N=new wx(C,nt,_t,tt),Ft=new Rg(C,ut,nt),de=new Og(C,ut,nt),nt.programs=Ot.programs,x.capabilities=_t,x.extensions=ut,x.properties=lt,x.renderLists=At,x.shadowMap=Ct,x.state=tt,x.info=nt}ot();const $=new Sx(x,C);this.xr=$,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const w=ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(q,Q,!1))},this.getSize=function(w){return w.set(q,Q)},this.setSize=function(w,F,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,Q=F,e.width=Math.floor(w*W),e.height=Math.floor(F*W),V===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(q*W,Q*W).floor()},this.setDrawingBufferSize=function(w,F,V){q=w,Q=F,W=V,e.width=Math.floor(w*V),e.height=Math.floor(F*V),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Lt)},this.setViewport=function(w,F,V,G){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,F,V,G),tt.viewport(I.copy(Lt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,F,V,G){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,F,V,G),tt.scissor(k.copy(ee).multiplyScalar(W).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(w){tt.setScissorTest(Kt=w)},this.setOpaqueSort=function(w){mt=w},this.setTransparentSort=function(w){Mt=w},this.getClearColor=function(w){return w.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,V=!0){let G=0;if(w){let z=!1;if(U!==null){const ft=U.texture.format;z=ft===il||ft===nl||ft===el}if(z){const ft=U.texture.type,yt=ft===Ci||ft===ls||ft===Ur||ft===Js||ft===Jc||ft===Qc,It=$t.getClearColor(),Dt=$t.getClearAlpha(),te=It.r,ne=It.g,Xt=It.b;yt?(m[0]=te,m[1]=ne,m[2]=Xt,m[3]=Dt,C.clearBufferuiv(C.COLOR,0,m)):(_[0]=te,_[1]=ne,_[2]=Xt,_[3]=Dt,C.clearBufferiv(C.COLOR,0,_))}else G|=C.COLOR_BUFFER_BIT}F&&(G|=C.DEPTH_BUFFER_BIT),V&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),$t.dispose(),At.dispose(),Jt.dispose(),lt.dispose(),E.dispose(),O.dispose(),Y.dispose(),pe.dispose(),N.dispose(),Ot.dispose(),$.dispose(),$.removeEventListener("sessionstart",$i),$.removeEventListener("sessionend",qr),Kn.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const w=nt.autoReset,F=Ct.enabled,V=Ct.autoUpdate,G=Ct.needsUpdate,z=Ct.type;ot(),nt.autoReset=w,Ct.enabled=F,Ct.autoUpdate=V,Ct.needsUpdate=G,Ct.type=z}function Et(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ie(w){const F=w.target;F.removeEventListener("dispose",ie),ze(F)}function ze(w){en(w),lt.remove(w)}function en(w){const F=lt.get(w).programs;F!==void 0&&(F.forEach(function(V){Ot.releaseProgram(V)}),w.isShaderMaterial&&Ot.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,V,G,z,ft){F===null&&(F=re);const yt=z.isMesh&&z.matrixWorld.determinant()<0,It=ea(w,F,V,G,z);tt.setMaterial(G,yt);let Dt=V.index,te=1;if(G.wireframe===!0){if(Dt=et.getWireframeAttribute(V),Dt===void 0)return;te=2}const ne=V.drawRange,Xt=V.attributes.position;let me=ne.start*te,we=(ne.start+ne.count)*te;ft!==null&&(me=Math.max(me,ft.start*te),we=Math.min(we,(ft.start+ft.count)*te)),Dt!==null?(me=Math.max(me,0),we=Math.min(we,Dt.count)):Xt!=null&&(me=Math.max(me,0),we=Math.min(we,Xt.count));const He=we-me;if(He<0||He===1/0)return;pe.setup(z,G,It,V,Dt);let Oe,ve=Ft;if(Dt!==null&&(Oe=j.get(Dt),ve=de,ve.setIndex(Oe)),z.isMesh)G.wireframe===!0?(tt.setLineWidth(G.wireframeLinewidth*rt()),ve.setMode(C.LINES)):ve.setMode(C.TRIANGLES);else if(z.isLine){let zt=G.linewidth;zt===void 0&&(zt=1),tt.setLineWidth(zt*rt()),z.isLineSegments?ve.setMode(C.LINES):z.isLineLoop?ve.setMode(C.LINE_LOOP):ve.setMode(C.LINE_STRIP)}else z.isPoints?ve.setMode(C.POINTS):z.isSprite&&ve.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ve.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const zt=z._multiDrawStarts,Ye=z._multiDrawCounts,Me=z._multiDrawCount,gn=Dt?j.get(Dt).bytesPerElement:1,_i=lt.get(G).currentProgram.getUniforms();for(let Rn=0;Rn<Me;Rn++)_i.setValue(C,"_gl_DrawID",Rn),ve.render(zt[Rn]/gn,Ye[Rn])}else if(z.isInstancedMesh)ve.renderInstances(me,He,z.count);else if(V.isInstancedBufferGeometry){const zt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ye=Math.min(V.instanceCount,zt);ve.renderInstances(me,He,Ye)}else ve.render(me,He)};function le(w,F,V){w.transparent===!0&&w.side===Je&&w.forceSinglePass===!1?(w.side=Dn,w.needsUpdate=!0,ms(w,F,V),w.side=Vi,w.needsUpdate=!0,ms(w,F,V),w.side=Je):ms(w,F,V)}this.compile=function(w,F,V=null){V===null&&(V=w),p=Jt.get(V),p.init(F),M.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==V&&w.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const G=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ft=z.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){const It=ft[yt];le(It,V,z),G.add(It)}else le(ft,V,z),G.add(ft)}),p=M.pop(),G},this.compileAsync=function(w,F,V=null){const G=this.compile(w,F,V);return new Promise(z=>{function ft(){if(G.forEach(function(yt){lt.get(yt).currentProgram.isReady()&&G.delete(yt)}),G.size===0){z(w);return}setTimeout(ft,10)}ut.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let An=null;function Nn(w){An&&An(w)}function $i(){Kn.stop()}function qr(){Kn.start()}const Kn=new ju;Kn.setAnimationLoop(Nn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(w){An=w,$.setAnimationLoop(w),w===null?Kn.stop():Kn.start()},$.addEventListener("sessionstart",$i),$.addEventListener("sessionend",qr),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,U),p=Jt.get(w,M.length),p.init(F),M.push(p),Nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K.setFromProjectionMatrix(Nt),Ut=this.localClippingEnabled,ct=it.init(this.clippingPlanes,Ut),g=At.get(w,y.length),g.init(),y.push(g),$.enabled===!0&&$.isPresenting===!0){const ft=x.xr.getDepthSensingMesh();ft!==null&&gi(ft,F,-1/0,x.sortObjects)}gi(w,F,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(mt,Mt),st=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,st&&$t.addToRenderList(g,w),this.info.render.frame++,ct===!0&&it.beginShadows();const V=p.state.shadowsArray;Ct.render(V,w,F),ct===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,z=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ft=F.cameras;if(z.length>0)for(let yt=0,It=ft.length;yt<It;yt++){const Dt=ft[yt];ar(G,z,w,Dt)}st&&$t.render(w);for(let yt=0,It=ft.length;yt<It;yt++){const Dt=ft[yt];Qe(g,w,Dt,Dt.viewport)}}else z.length>0&&ar(G,z,w,F),st&&$t.render(w),Qe(g,w,F);U!==null&&P===0&&(A.updateMultisampleRenderTarget(U),A.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(x,w,F),pe.resetDefaultState(),T=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],ct===!0&&it.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function gi(w,F,V,G){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){G&&Rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Nt);const yt=Y.update(w),It=w.material;It.visible&&g.push(w,yt,It,V,Rt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const yt=Y.update(w),It=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Rt.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Rt.copy(yt.boundingSphere.center)),Rt.applyMatrix4(w.matrixWorld).applyMatrix4(Nt)),Array.isArray(It)){const Dt=yt.groups;for(let te=0,ne=Dt.length;te<ne;te++){const Xt=Dt[te],me=It[Xt.materialIndex];me&&me.visible&&g.push(w,yt,me,V,Rt.z,Xt)}}else It.visible&&g.push(w,yt,It,V,Rt.z,null)}}const ft=w.children;for(let yt=0,It=ft.length;yt<It;yt++)gi(ft[yt],F,V,G)}function Qe(w,F,V,G){const z=w.opaque,ft=w.transmissive,yt=w.transparent;p.setupLightsView(V),ct===!0&&it.setGlobalState(x.clippingPlanes,V),G&&tt.viewport(I.copy(G)),z.length>0&&nn(z,F,V),ft.length>0&&nn(ft,F,V),yt.length>0&&nn(yt,F,V),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function ar(w,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new hs(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Vr:Ci,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const ft=p.state.transmissionRenderTarget[G.id],yt=G.viewport||I;ft.setSize(yt.z*x.transmissionResolutionScale,yt.w*x.transmissionResolutionScale);const It=x.getRenderTarget();x.setRenderTarget(ft),x.getClearColor(X),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),st&&$t.render(V);const Dt=x.toneMapping;x.toneMapping=Hi;const te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ct===!0&&it.setGlobalState(x.clippingPlanes,G),nn(w,V,G),A.updateMultisampleRenderTarget(ft),A.updateRenderTargetMipmap(ft),ut.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Xt=0,me=F.length;Xt<me;Xt++){const we=F[Xt],He=we.object,Oe=we.geometry,ve=we.material,zt=we.group;if(ve.side===Je&&He.layers.test(G.layers)){const Ye=ve.side;ve.side=Dn,ve.needsUpdate=!0,$r(He,V,G,Oe,ve,zt),ve.side=Ye,ve.needsUpdate=!0,ne=!0}}ne===!0&&(A.updateMultisampleRenderTarget(ft),A.updateRenderTargetMipmap(ft))}x.setRenderTarget(It),x.setClearColor(X,Z),te!==void 0&&(G.viewport=te),x.toneMapping=Dt}function nn(w,F,V){const G=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ft=w.length;z<ft;z++){const yt=w[z],It=yt.object,Dt=yt.geometry,te=G===null?yt.material:G,ne=yt.group;It.layers.test(V.layers)&&$r(It,F,V,Dt,te,ne)}}function $r(w,F,V,G,z,ft){w.onBeforeRender(x,F,V,G,z,ft),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(x,F,V,G,w,ft),z.transparent===!0&&z.side===Je&&z.forceSinglePass===!1?(z.side=Dn,z.needsUpdate=!0,x.renderBufferDirect(V,F,G,z,w,ft),z.side=Vi,z.needsUpdate=!0,x.renderBufferDirect(V,F,G,z,w,ft),z.side=Je):x.renderBufferDirect(V,F,G,z,w,ft),w.onAfterRender(x,F,V,G,z,ft)}function ms(w,F,V){F.isScene!==!0&&(F=re);const G=lt.get(w),z=p.state.lights,ft=p.state.shadowsArray,yt=z.state.version,It=Ot.getParameters(w,z.state,ft,F,V),Dt=Ot.getProgramCacheKey(It);let te=G.programs;G.environment=w.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(w.isMeshStandardMaterial?O:E).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,te===void 0&&(w.addEventListener("dispose",ie),te=new Map,G.programs=te);let ne=te.get(Dt);if(ne!==void 0){if(G.currentProgram===ne&&G.lightsStateVersion===yt)return gs(w,It),ne}else It.uniforms=Ot.getUniforms(w),w.onBeforeCompile(It,x),ne=Ot.acquireProgram(It,Dt),te.set(Dt,ne),G.uniforms=It.uniforms;const Xt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xt.clippingPlanes=it.uniform),gs(w,It),G.needsLights=Zr(w),G.lightsStateVersion=yt,G.needsLights&&(Xt.ambientLightColor.value=z.state.ambient,Xt.lightProbe.value=z.state.probe,Xt.directionalLights.value=z.state.directional,Xt.directionalLightShadows.value=z.state.directionalShadow,Xt.spotLights.value=z.state.spot,Xt.spotLightShadows.value=z.state.spotShadow,Xt.rectAreaLights.value=z.state.rectArea,Xt.ltc_1.value=z.state.rectAreaLTC1,Xt.ltc_2.value=z.state.rectAreaLTC2,Xt.pointLights.value=z.state.point,Xt.pointLightShadows.value=z.state.pointShadow,Xt.hemisphereLights.value=z.state.hemi,Xt.directionalShadowMap.value=z.state.directionalShadowMap,Xt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Xt.spotShadowMap.value=z.state.spotShadowMap,Xt.spotLightMatrix.value=z.state.spotLightMatrix,Xt.spotLightMap.value=z.state.spotLightMap,Xt.pointShadowMap.value=z.state.pointShadowMap,Xt.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=ne,G.uniformsList=null,ne}function Yr(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=Fo.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function gs(w,F){const V=lt.get(w);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function ea(w,F,V,G,z){F.isScene!==!0&&(F=re),A.resetTextureUnits();const ft=F.fog,yt=G.isMeshStandardMaterial?F.environment:null,It=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:tr,Dt=(G.isMeshStandardMaterial?O:E).get(G.envMap||yt),te=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ne=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Xt=!!V.morphAttributes.position,me=!!V.morphAttributes.normal,we=!!V.morphAttributes.color;let He=Hi;G.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(He=x.toneMapping);const Oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ve=Oe!==void 0?Oe.length:0,zt=lt.get(G),Ye=p.state.lights;if(ct===!0&&(Ut===!0||w!==S)){const Ve=w===S&&G.id===T;it.setState(G,w,Ve)}let Me=!1;G.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Ye.state.version||zt.outputColorSpace!==It||z.isBatchedMesh&&zt.batching===!1||!z.isBatchedMesh&&zt.batching===!0||z.isBatchedMesh&&zt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&zt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&zt.instancing===!1||!z.isInstancedMesh&&zt.instancing===!0||z.isSkinnedMesh&&zt.skinning===!1||!z.isSkinnedMesh&&zt.skinning===!0||z.isInstancedMesh&&zt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&zt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&zt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&zt.instancingMorph===!1&&z.morphTexture!==null||zt.envMap!==Dt||G.fog===!0&&zt.fog!==ft||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==it.numPlanes||zt.numIntersection!==it.numIntersection)||zt.vertexAlphas!==te||zt.vertexTangents!==ne||zt.morphTargets!==Xt||zt.morphNormals!==me||zt.morphColors!==we||zt.toneMapping!==He||zt.morphTargetsCount!==ve)&&(Me=!0):(Me=!0,zt.__version=G.version);let gn=zt.currentProgram;Me===!0&&(gn=ms(G,F,z));let _i=!1,Rn=!1,Re=!1;const Te=gn.getUniforms(),_n=zt.uniforms;if(tt.useProgram(gn.program)&&(_i=!0,Rn=!0,Re=!0),G.id!==T&&(T=G.id,Rn=!0),_i||S!==w){tt.buffers.depth.getReversed()?(pt.copy(w.projectionMatrix),Ed(pt),bd(pt),Te.setValue(C,"projectionMatrix",pt)):Te.setValue(C,"projectionMatrix",w.projectionMatrix),Te.setValue(C,"viewMatrix",w.matrixWorldInverse);const xn=Te.map.cameraPosition;xn!==void 0&&xn.setValue(C,gt.setFromMatrixPosition(w.matrixWorld)),_t.logarithmicDepthBuffer&&Te.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Te.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Rn=!0,Re=!0)}if(z.isSkinnedMesh){Te.setOptional(C,z,"bindMatrix"),Te.setOptional(C,z,"bindMatrixInverse");const Ve=z.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Te.setValue(C,"boneTexture",Ve.boneTexture,A))}z.isBatchedMesh&&(Te.setOptional(C,z,"batchingTexture"),Te.setValue(C,"batchingTexture",z._matricesTexture,A),Te.setOptional(C,z,"batchingIdTexture"),Te.setValue(C,"batchingIdTexture",z._indirectTexture,A),Te.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&Te.setValue(C,"batchingColorTexture",z._colorsTexture,A));const vt=V.morphAttributes;if((vt.position!==void 0||vt.normal!==void 0||vt.color!==void 0)&&Qt.update(z,V,gn),(Rn||zt.receiveShadow!==z.receiveShadow)&&(zt.receiveShadow=z.receiveShadow,Te.setValue(C,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(_n.envMap.value=Dt,_n.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(_n.envMapIntensity.value=F.environmentIntensity),Rn&&(Te.setValue(C,"toneMappingExposure",x.toneMappingExposure),zt.needsLights&&Li(_n,Re),ft&&G.fog===!0&&xt.refreshFogUniforms(_n,ft),xt.refreshMaterialUniforms(_n,G,W,Q,p.state.transmissionRenderTarget[w.id]),Fo.upload(C,Yr(zt),_n,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Fo.upload(C,Yr(zt),_n,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Te.setValue(C,"center",z.center),Te.setValue(C,"modelViewMatrix",z.modelViewMatrix),Te.setValue(C,"normalMatrix",z.normalMatrix),Te.setValue(C,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ve=G.uniformsGroups;for(let xn=0,lr=Ve.length;xn<lr;xn++){const vn=Ve[xn];N.update(vn,gn),N.bind(vn,gn)}}return gn}function Li(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Zr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,F,V){lt.get(w.texture).__webglTexture=F,lt.get(w.depthTexture).__webglTexture=V;const G=lt.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const V=lt.get(w);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const cr=C.createFramebuffer();this.setRenderTarget=function(w,F=0,V=0){U=w,v=F,P=V;let G=!0,z=null,ft=!1,yt=!1;if(w){const Dt=lt.get(w);if(Dt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(Dt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Dt.__hasExternalTextures)A.rebindTextures(w,lt.get(w.texture).__webglTexture,lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Xt=w.depthTexture;if(Dt.__boundDepthTexture!==Xt){if(Xt!==null&&lt.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const te=w.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(yt=!0);const ne=lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ne[F])?z=ne[F][V]:z=ne[F],ft=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?z=lt.get(w).__webglMultisampledFramebuffer:Array.isArray(ne)?z=ne[V]:z=ne,I.copy(w.viewport),k.copy(w.scissor),H=w.scissorTest}else I.copy(Lt).multiplyScalar(W).floor(),k.copy(ee).multiplyScalar(W).floor(),H=Kt;if(V!==0&&(z=cr),tt.bindFramebuffer(C.FRAMEBUFFER,z)&&G&&tt.drawBuffers(w,z),tt.viewport(I),tt.scissor(k),tt.setScissorTest(H),ft){const Dt=lt.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Dt.__webglTexture,V)}else if(yt){const Dt=lt.get(w.texture),te=F;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Dt.__webglTexture,V,te)}else if(w!==null&&V!==0){const Dt=lt.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Dt.__webglTexture,V)}T=-1},this.readRenderTargetPixels=function(w,F,V,G,z,ft,yt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){tt.bindFramebuffer(C.FRAMEBUFFER,It);try{const Dt=w.texture,te=Dt.format,ne=Dt.type;if(!_t.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-G&&V>=0&&V<=w.height-z&&C.readPixels(F,V,G,z,Ht.convert(te),Ht.convert(ne),ft)}finally{const Dt=U!==null?lt.get(U).__webglFramebuffer:null;tt.bindFramebuffer(C.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,F,V,G,z,ft,yt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){const Dt=w.texture,te=Dt.format,ne=Dt.type;if(!_t.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-G&&V>=0&&V<=w.height-z){tt.bindFramebuffer(C.FRAMEBUFFER,It);const Xt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Xt),C.bufferData(C.PIXEL_PACK_BUFFER,ft.byteLength,C.STREAM_READ),C.readPixels(F,V,G,z,Ht.convert(te),Ht.convert(ne),0);const me=U!==null?lt.get(U).__webglFramebuffer:null;tt.bindFramebuffer(C.FRAMEBUFFER,me);const we=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Sd(C,we,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Xt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ft),C.deleteBuffer(Xt),C.deleteSync(we),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,V=0){w.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const G=Math.pow(2,-V),z=Math.floor(w.image.width*G),ft=Math.floor(w.image.height*G),yt=F!==null?F.x:0,It=F!==null?F.y:0;A.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,yt,It,z,ft),tt.unbindTexture()};const Ln=C.createFramebuffer(),jr=C.createFramebuffer();this.copyTextureToTexture=function(w,F,V=null,G=null,z=0,ft=null){w.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],F=arguments[2],ft=arguments[3]||0,V=null),ft===null&&(z!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=z,z=0):ft=0);let yt,It,Dt,te,ne,Xt,me,we,He;const Oe=w.isCompressedTexture?w.mipmaps[ft]:w.image;if(V!==null)yt=V.max.x-V.min.x,It=V.max.y-V.min.y,Dt=V.isBox3?V.max.z-V.min.z:1,te=V.min.x,ne=V.min.y,Xt=V.isBox3?V.min.z:0;else{const vt=Math.pow(2,-z);yt=Math.floor(Oe.width*vt),It=Math.floor(Oe.height*vt),w.isDataArrayTexture?Dt=Oe.depth:w.isData3DTexture?Dt=Math.floor(Oe.depth*vt):Dt=1,te=0,ne=0,Xt=0}G!==null?(me=G.x,we=G.y,He=G.z):(me=0,we=0,He=0);const ve=Ht.convert(F.format),zt=Ht.convert(F.type);let Ye;F.isData3DTexture?(A.setTexture3D(F,0),Ye=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),Ye=C.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),Ye=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const Me=C.getParameter(C.UNPACK_ROW_LENGTH),gn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),_i=C.getParameter(C.UNPACK_SKIP_PIXELS),Rn=C.getParameter(C.UNPACK_SKIP_ROWS),Re=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Oe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Oe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,te),C.pixelStorei(C.UNPACK_SKIP_ROWS,ne),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xt);const Te=w.isDataArrayTexture||w.isData3DTexture,_n=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const vt=lt.get(w),Ve=lt.get(F),xn=lt.get(vt.__renderTarget),lr=lt.get(Ve.__renderTarget);tt.bindFramebuffer(C.READ_FRAMEBUFFER,xn.__webglFramebuffer),tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,lr.__webglFramebuffer);for(let vn=0;vn<Dt;vn++)Te&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,lt.get(w).__webglTexture,z,Xt+vn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,lt.get(F).__webglTexture,ft,He+vn)),C.blitFramebuffer(te,ne,yt,It,me,we,yt,It,C.DEPTH_BUFFER_BIT,C.NEAREST);tt.bindFramebuffer(C.READ_FRAMEBUFFER,null),tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||lt.has(w)){const vt=lt.get(w),Ve=lt.get(F);tt.bindFramebuffer(C.READ_FRAMEBUFFER,Ln),tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,jr);for(let xn=0;xn<Dt;xn++)Te?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.__webglTexture,z,Xt+xn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,vt.__webglTexture,z),_n?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ve.__webglTexture,ft,He+xn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ve.__webglTexture,ft),z!==0?C.blitFramebuffer(te,ne,yt,It,me,we,yt,It,C.COLOR_BUFFER_BIT,C.NEAREST):_n?C.copyTexSubImage3D(Ye,ft,me,we,He+xn,te,ne,yt,It):C.copyTexSubImage2D(Ye,ft,me,we,te,ne,yt,It);tt.bindFramebuffer(C.READ_FRAMEBUFFER,null),tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else _n?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(Ye,ft,me,we,He,yt,It,Dt,ve,zt,Oe.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Ye,ft,me,we,He,yt,It,Dt,ve,Oe.data):C.texSubImage3D(Ye,ft,me,we,He,yt,It,Dt,ve,zt,Oe):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ft,me,we,yt,It,ve,zt,Oe.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ft,me,we,Oe.width,Oe.height,ve,Oe.data):C.texSubImage2D(C.TEXTURE_2D,ft,me,we,yt,It,ve,zt,Oe);C.pixelStorei(C.UNPACK_ROW_LENGTH,Me),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,gn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,_i),C.pixelStorei(C.UNPACK_SKIP_ROWS,Rn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Re),ft===0&&F.generateMipmaps&&C.generateMipmap(Ye),tt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,V=null,G=null,z=0){return w.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,w=arguments[2],F=arguments[3],z=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,V,G,z)},this.initRenderTarget=function(w){lt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),tt.unbindTexture()},this.resetState=function(){v=0,P=0,U=null,tt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}const Or=[125.6,36.2],Xe=1200,ii=600,En=3,$n=Xe*En,Hc="샘플시",ef=["가람구","나래구","다온구","라온구","마루구","바름구","새솔구","아라구","자람구"],Ar=8,Kh=2019,Ax=2025,nf=110574,sf=111320*Math.cos(Or[1]*Math.PI/180);function je(i,t){return[Number((Or[0]+i/sf).toFixed(7)),Number((Or[1]+t/nf).toFixed(7))]}function rf(i,t){return[(i-Or[0])*sf,(t-Or[1])*nf]}function Jo(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function yr(i,t,e,n){return[[je(i,t),je(e,t),je(e,n),je(i,n),je(i,t)]]}function Co(i){return ef[i]}function Rx(i,t){return`${ef[i].slice(0,2)}${t+1}동`}const Jh=400,Cx=760;function Px(i,t){const[e,n]=rf(i,t),s=[{e:3e3,n:3e3,h:140,r:380},{e:2650,n:2700,h:85,r:260}];let r=6+.0022*(e+n);for(const c of s){const l=(e-c.e)**2+(n-c.n)**2;r+=c.h*Math.exp(-l/(2*c.r*c.r))}const o=Math.max(0,-e,e-$n,-n,n-$n),a=o>=Jh?0:.5+.5*Math.cos(Math.PI*o/Jh);return Math.max(0,r*a)}const Qh=["주거","주거","주거","상업","업무","공공"];function Lx(i=20261218){const t=Jo(i),e=[],n=[],s=[],r=[],o=[];for(let g=0;g<En;g++)for(let p=0;p<En;p++){const y=g*En+p,M=p*Xe,x=g*Xe;e.push({type:"Feature",id:`GU-${y+1}`,geometry:{type:"Polygon",coordinates:yr(M,x,M+Xe,x+Xe)},properties:{kind:"gu",name:Co(y),city:Hc,areaKm2:(Xe/1e3)**2}});const L=je(M+Xe/2,x+Xe/2);o.push({name:`${Co(y)} 중심`,kind:"행정구역",lon:L[0],lat:L[1]});for(let v=0;v<2;v++)for(let P=0;P<2;P++){const U=v*2+P,T=M+P*ii,S=x+v*ii,I=Rx(y,U);n.push({type:"Feature",id:`DONG-${y+1}-${U+1}`,geometry:{type:"Polygon",coordinates:yr(T,S,T+ii,S+ii)},properties:{kind:"dong",name:I,gu:Co(y),city:Hc}});const k=je(T+ii/2,S+ii/2);if(o.push({name:I,kind:"행정구역",lon:k[0],lat:k[1]}),y!==Ar)for(let H=0;H<5;H++)for(let X=0;X<5;X++){if(t()<.42)continue;const Z=104,q=T+40+X*Z,Q=S+40+H*Z,W=22+t()*52,mt=18+t()*48,Mt=Qh[Math.floor(t()*Qh.length)],Lt=Mt==="업무"?8+Math.floor(t()*22):Mt==="상업"?3+Math.floor(t()*10):2+Math.floor(t()*18),ee=t()<.72?1985+Math.floor(t()*34):Kh+Math.floor(t()*(Ax-Kh+1)),Kt=String(r.length+1).padStart(4,"0");r.push({type:"Feature",id:`BLD-${Kt}`,geometry:{type:"Polygon",coordinates:yr(q,Q,q+W,Q+mt)},properties:{kind:"building",name:`샘플 건물 ${Kt}`,use:Mt,floors:Lt,heightM:Number((Lt*3.3).toFixed(1)),builtYear:ee,gu:Co(y),dong:I}})}}}const a=Ar%En*Xe,c=Math.floor(Ar/En)*Xe;s.push({type:"Feature",id:"PARK-1",geometry:{type:"Polygon",coordinates:yr(a+30,c+30,a+Xe-30,c+Xe-30)},properties:{kind:"park",name:"샘플산 근린공원",areaM2:(Xe-60)**2}});for(const[g,p,y]of[[2,1500,300],[3,300,1500]])s.push({type:"Feature",id:`PARK-${g}`,geometry:{type:"Polygon",coordinates:yr(p,y,p+160,y+120)},properties:{kind:"park",name:`샘플 소공원 ${g-1}`,areaM2:19200}});const l=je(3e3,3e3);o.push({name:"샘플산 정상",kind:"지형",lon:l[0],lat:l[1]});const h=[],u=[];for(let g=0;g<=En*2;g++){const p=g*ii,y=g%2===0,M=y?h:u,x=L=>({kind:"road",name:`${y?"샘플대로":"샘플로"} ${L}${g+1}`,roadClass:y?"대로":"중로",widthM:y?30:15});M.push({type:"Feature",id:`ROAD-EW-${g+1}`,geometry:{type:"LineString",coordinates:[je(0,p),je($n,p)]},properties:x("동서")}),M.push({type:"Feature",id:`ROAD-NS-${g+1}`,geometry:{type:"LineString",coordinates:[je(p,0),je(p,$n)]},properties:x("남북")})}const d=[],f=[],m=[];for(let g=0;g<=En*2;g++)for(let p=0;p<=En*2;p++){if(t()<.45)continue;const y=String(d.length+1).padStart(3,"0");d.push({type:"Feature",id:`CCTV-${y}`,geometry:{type:"Point",coordinates:je(g*ii+8,p*ii+8)},properties:{kind:"cctv",name:`샘플 CCTV ${y}`,purpose:t()<.5?"방범":"교통",installedYear:2012+Math.floor(t()*13)}})}for(let g=0;g<70;g++){const p=t()<.5,y=Math.floor(t()*(En*2+1))*ii,M=30+t()*($n-60),x=String(g+1).padStart(3,"0");f.push({type:"Feature",id:`HYD-${x}`,geometry:{type:"Point",coordinates:p?je(y+12,M):je(M,y+12)},properties:{kind:"hydrant",name:`샘플 소화전 ${x}`,type:t()<.7?"지상식":"지하식"}})}for(let g=0;g<=En;g++)for(let p=300;p<$n;p+=600){const y=g*Xe;for(const[M,x,L]of[[y+18,p,"남북"],[p,y+18,"동서"]]){const v=String(m.length+1).padStart(3,"0");m.push({type:"Feature",id:`BUS-${v}`,geometry:{type:"Point",coordinates:je(M,x)},properties:{kind:"busStop",name:`샘플 정류장 ${v}`,road:`샘플대로 ${L}${g*2+1}`}}),m.length%6===1&&o.push({name:`샘플 정류장 ${v}`,kind:"정류장",lon:je(M,x)[0],lat:je(M,x)[1]})}}const _=g=>({type:"FeatureCollection",features:g});return{gu:_(e),dong:_(n),roadMajor:_(h),roadMinor:_(u),building:_(r),cctv:_(d),hydrant:_(f),busStop:_(m),park:_(s),land:_([Ix()]),places:o}}function Wr(i){return($n/2+Cx)/(Math.abs(Math.cos(i))**6+Math.abs(Math.sin(i))**6)**.16666666666666666+90*Math.sin(3*i+1)+60*Math.sin(7*i+2)+30*Math.sin(13*i)}function Ix(){const i=$n/2,t=[],e=144;for(let n=0;n<e;n++){const s=n/e*Math.PI*2,r=Wr(s);t.push(je(i+r*Math.cos(s),i+r*Math.sin(s)))}return t.push(t[0]),{type:"Feature",id:"LAND-1",geometry:{type:"Polygon",coordinates:[t]},properties:{kind:"land",name:`${Hc} 본섬`}}}je($n/2,$n/2);const In=6,Br=$n/2,tu=4,fs=-.35;function Qo(i,t){return[(i-Br)/In,-(t-Br)/In]}function of(i,t){return[i*In+Br,-t*In+Br]}function Dx(i,t){const e=Math.atan2(-t,i);return Wr(e)/In}function nr(i,t){return Dx(i,t)-Math.hypot(i,t)}function af(i,t){const e=Math.min(1,Math.max(0,t/14)),n=.25+e*.35,s=Math.max(i,n)*e+(1-e)*n;return t>=0?s:Math.max(-4,fs-.1+t*.35)}function _l(i,t){const[e,n]=of(i,t),[s,r]=je(e,n);return af(Px(s,r)/In,nr(i,t))}const bn={x:0,z:668};function xl(i){return 152+16*Math.sin(3*i+1.1)+9*Math.sin(5*i+.4)}function Pi(i,t){const e=i-bn.x,n=t-bn.z;return xl(Math.atan2(-n,e))-Math.hypot(e,n)}const Ke={x:30,z:770,h:13,r:38},Le={x:-60,z:665,rx:17,rz:12};function ta(i,t){return(1-Math.hypot((i-Le.x)/Le.rx,(t-Le.z)/Le.rz))*Math.min(Le.rx,Le.rz)}function kr(i,t){const e=(i-Ke.x)**2+(t-Ke.z)**2,n=1+Ke.h*Math.exp(-e/(2*Ke.r*Ke.r)),s=ta(i,t),r=s>-1?Math.min(1,(s+1)/3)*.9:0;return af(n,Pi(i,t))-r}const Gt={x:0,z0:398,z1:532,half:6.5};function vl(i,t){return t<Gt.z0||t>Gt.z1?-1/0:Gt.half-Math.abs(i-Gt.x)}const eu=_l(Gt.x,Gt.z0),Ux=kr(Gt.x,Gt.z1);function Er(i){const t=Math.min(1,Math.max(0,(i-Gt.z0)/(Gt.z1-Gt.z0)));return eu+(Ux-eu)*t+2.4*Math.sin(Math.PI*t)}const dn={x:72,z0:404,z1:570,half:4.5};let cf=!1;function Va(i){cf=i}function Ml(i,t){return!cf||t<dn.z0||t>dn.z1?-1/0:dn.half-Math.abs(i-dn.x)}const lf=fs+.3;function hf(i,t){return Math.max(nr(i,t),Pi(i,t),vl(i,t),Ml(i,t))}function be(i,t){if(vl(i,t)>-1.5)return Er(t);const e=Pi(i,t)>nr(i,t)?kr(i,t):_l(i,t);return Ml(i,t)>-1.5?Math.max(e,lf):e}function Ga(i,t){if(vl(i,t)>0)return"돌다리";if(Ml(i,t)>0&&nr(i,t)<=0&&Pi(i,t)<=0)return"바닷길";if(Pi(i,t)>0)return"한옥 마을";if(nr(i,t)<=0)return"바다";if(Math.abs(i)<100&&Math.abs(t)<100)return"프로젝트 캠퍼스";const e=Qo(3e3,3e3);return Math.hypot(i-e[0],t-e[1])<85?"전망 언덕":Math.abs(i)<300&&Math.abs(t)<300?"샘플시 도심":"바닷가"}const Wa="https://duduri97.github.io/",Gs=Qo(3e3,3e3),Pe=[{key:"twin",no:1,emoji:"🏙️",name:"3D 디지털 트윈",place:"관제센터",line:"설비 1만 대와 땅속 관로를 2D 지도와 3D로 함께 봐요.",stat:"설비 10,000대 · Draw Call 1회",href:`${Wa}realtime-3d-twin/?from=world#preset=subsurface`,repo:"realtime-3d-twin",x:-52,z:-50,hx:11,hz:8,door:[-52,-36]},{key:"qa",no:2,emoji:"✅",name:"공간데이터 QA",place:"검수소",line:"꼬인 도형을 찾아 고치고, 검사를 통과한 버전만 배포해요.",stat:"면적 왜곡 +59.1% 보정",href:`${Wa}spatial-data-qa/?from=world`,repo:"spatial-data-qa",x:52,z:-50,hx:9,hz:7,door:[52,-37]},{key:"api",no:3,emoji:"⚡",name:"공간 OpenAPI",place:"타일 공장",line:"지도 타일과 공간분석을 API로 내주는 게이트웨이예요.",stat:"벡터 타일 11,182 TPS",href:"https://github.com/duduri97/spatial-openapi-sdk",repo:"spatial-openapi-sdk",x:-52,z:52,hx:10,hz:8,door:[-52,38]},{key:"sql",no:4,emoji:"🐘",name:"SQL 튜닝 실험실",place:"도서관",line:"느린 조회를 실행계획으로 찾아 인덱스로 줄여요.",stat:"읽은 버퍼 281 → 23",href:"https://github.com/duduri97/sql-tuning-lab",repo:"sql-tuning-lab",x:52,z:52,hx:10,hz:7,door:[52,39]},{key:"map",no:5,emoji:"🗺️",name:"2D·3D 지도 뷰어",place:"언덕 위 전망대",line:"이 섬을 2D 지도와 3D 지형으로 오가며 봐요. 같은 섬이에요!",stat:"2D ↔ 3D 전환 · 위치 그대로",href:`${Wa}spatial-map-viewer/?from=world`,repo:"spatial-map-viewer",x:Gs[0],z:Gs[1],hx:3.2,hz:3.2,door:[Gs[0]-7,Gs[1]+7]}],Nx=[0,26],hi=16,Fx=4.5;function Vc(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return Math.hypot(i-(e[0]+o*s),t-(e[1]+o*r))}function zx(i,t){return Math.min(...Pe.map(e=>Vc(i,t,[0,0],e.door)))}function nu(i,t,e){const n=Pe.find(o=>o.key===e);if(!n)return[];if(Vc(i,t,[0,0],n.door)<3||Math.hypot(i-n.door[0],t-n.door[1])<12)return[n.door];const s=Pe.find(o=>Vc(i,t,[0,0],o.door)<3),r=[];return!s&&Math.hypot(i,t)>hi&&r.push(Ox(i,t)),r.push([0,0],n.door),r}function Ox(i,t){let e=[0,0],n=1/0;for(const s of Pe){const[r,o]=s.door,a=Math.max(0,Math.min(1,(i*r+t*o)/(r*r+o*o))),c=[a*r,a*o],l=Math.hypot(i-c[0],t-c[1]);l<n&&(n=l,e=c)}return e}function Bx(i,t,e=0){const[n,s]=of(i,t),r=tu%En,o=Math.floor(tu/En);return n>r*Xe-e&&n<(r+1)*Xe+e&&s>o*Xe-e&&s<(o+1)*Xe+e}function iu(i){const t=i.map(([c,l])=>Qo(...rf(c,l))),e=t.map(c=>c[0]),n=t.map(c=>c[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...n),a=Math.max(...n);return{x:(s+r)/2,z:(o+a)/2,hx:(r-s)/2,hz:(a-o)/2}}function su(i,t,e,n=0){return e.some(s=>{const r=s.horizontal?t:i,o=s.horizontal?i:t;return Math.abs(r-s.at)<s.width/2+n&&o>s.from-n&&o<s.to+n})}function kx(i=20261218){const t=Lx(i),e=[];for(const f of t.building.features){if(f.geometry.type!=="Polygon")continue;const m=iu(f.geometry.coordinates[0]);if(Bx(m.x,m.z,0))continue;const _=Math.max(1.2,f.properties.heightM/In);e.push({...m,height:_,base:be(m.x,m.z)-.2,use:f.properties.use})}const n=[],s=$n/In/2;for(let f=0;f<=En*2;f++){const m=(f*ii-Br)/In,_=f%2===0,g=(_?30:15)/In,p=Xe/2/In,y=Math.abs(m)<1?[[-s,-p],[p,s]]:[[-s,s]];for(const[M,x]of y)n.push({horizontal:!0,at:-m,from:M,to:x,width:g,major:_}),n.push({horizontal:!1,at:m,from:M,to:x,width:g,major:_})}const r=t.park.features.filter(f=>f.geometry.type==="Polygon").map(f=>iu(f.geometry.coordinates[0])),o=[],a=Jo(i+7),c=(f,m)=>su(f,m,n,1.2)||Math.hypot(f,m)<hi+3||Math.abs(f)<7&&m>0&&m<48||zx(f,m)<Fx||Pe.some(_=>Math.abs(f-_.x)<_.hx+4&&Math.abs(m-_.z)<_.hz+4)||e.some(_=>Math.abs(f-_.x)<_.hx+1.2&&Math.abs(m-_.z)<_.hz+1.2),l=(f,m,_)=>{nr(f,m)<3||c(f,m)||o.push({x:f,z:m,y:be(f,m),scale:_,kind:a()<.6?0:1})},h=Ar%En*Xe,u=Math.floor(Ar/En)*Xe;for(let f=0;f<900;f++){const[m,_]=Qo(h+40+a()*(Xe-80),u+40+a()*(Xe-80));Math.hypot(m-Gs[0],_-Gs[1])<12||l(m,_,.8+a()*.9)}for(let f=0;f<260;f++){const m=(a()-.5)*190,_=(a()-.5)*190;l(m,_,.7+a()*.6)}for(let f=0;f<900;f++){const m=a()*Math.PI*2,_=Wr(m)/In*(.62+a()*.33),g=_*Math.cos(m),p=-_*Math.sin(m);Math.abs(g)<s+4&&Math.abs(p)<s+4||l(g,p,.8+a()*.8)}for(const f of n.filter(m=>m.major))for(let m=f.from+6;m<f.to-6;m+=9){const _=f.width/2+1.6;for(const g of[-1,1]){const p=f.horizontal?m:f.at+g*_,y=f.horizontal?f.at+g*_:m;su(p,y,n,.4)||l(p,y,.55+a()*.25)}}const d=(f,m,_)=>Math.abs(f-Gt.x)<7+_&&m>40&&m<Gt.z0+6;return{buildings:e.filter(f=>!d(f.x,f.z,f.hx+1)),trees:o.filter(f=>!d(f.x,f.z,1)),roads:n,parks:r}}function Hx(i,t,e=9){let n=null,s=1/0;for(const r of Pe){const o=Math.max(0,Math.abs(i-r.x)-r.hx),a=Math.max(0,Math.abs(t-r.z)-r.hz),c=Math.hypot(o,a);c<e&&c<s&&(n=r,s=c)}return n}const uf=9,ff=19,Vx=9.5,Gx=26,Wx=.65,Xx=2.5,qx=1.6;class $x{constructor(t,e=20){zl(this,"cells",new Map);this.boxes=t,this.cell=e;for(const n of t)for(const s of this.keysFor(n.x-n.hx,n.z-n.hz,n.x+n.hx,n.z+n.hz)){const r=this.cells.get(s);r?r.push(n):this.cells.set(s,[n])}}keysFor(t,e,n,s){const r=[];for(let o=Math.floor(t/this.cell);o<=Math.floor(n/this.cell);o++)for(let a=Math.floor(e/this.cell);a<=Math.floor(s/this.cell);a++)r.push(`${o},${a}`);return r}near(t,e,n){const s=new Set;for(const r of this.keysFor(t-n,e-n,t+n,e+n))for(const o of this.cells.get(r)??[])s.add(o);return[...s]}get size(){return this.boxes.length}}function Yx(i,t,e,n){const s=Math.max(0,Math.abs(i-n.x)-n.hx),r=Math.max(0,Math.abs(t-n.z)-n.hz);return s*s+r*r<e*e}function Zx(i,t){return hf(i,t)<Xx||ta(i,t)>-.8}function Hr(i,t,e,n=Wx){return Zx(i,t)?!0:e.near(i,t,n+1).some(s=>Yx(i,t,n,s))}function Po(i,t){return{x:i,z:t,y:be(i,t),vy:0,heading:Math.PI,grounded:!0,moving:!1,running:!1}}function jx(i){let t=i.forward,e=i.right;const n=Math.hypot(t,e);if(n<.05)return[0,0];n>1&&(t/=n,e/=n);const s=i.run?ff:uf,r=-Math.sin(i.yaw),o=-Math.cos(i.yaw),a=Math.cos(i.yaw),c=-Math.sin(i.yaw);return[(r*t+a*e)*s,(o*t+c*e)*s]}function Kx(i,t,e,n,s,r){const o={...i},a=(u,d)=>{if(Hr(u,d,r))return!1;const f=Math.hypot(u-o.x,d-o.z),m=be(u,d)-be(o.x,o.z);return o.grounded&&f>0&&m/f>qx?!1:(o.x=u,o.z=d,!0)},c=t!==0&&a(o.x+t*s,o.z),l=e!==0&&a(o.x,o.z+e*s);o.moving=c||l,Math.hypot(t,e)>.1&&(o.heading=Math.atan2(t,e));const h=be(o.x,o.z);return n&&o.grounded&&(o.vy=Vx,o.grounded=!1),o.grounded?o.y-h>.6?o.grounded=!1:o.y=h:(o.vy-=Gx*s,o.y+=o.vy*s,o.y<=h&&(o.y=h,o.vy=0,o.grounded=!0)),o}function Jx(i,t,e){const n=t[0]-i.x,s=t[1]-i.z,r=Math.hypot(n,s);if(r<.8)return null;const o=Math.min(e?ff:uf,r*4);return[n/r*o,s/r*o]}const Gc=540,Wc="#4f46e5",Qx={주거:"#f6efe4",상업:"#fde3cc",업무:"#dfe5ff",공공:"#d6f3e4"};function ge(i,t={}){return new mn({color:i,flatShading:!0,...t})}function fe(i,t,e=!0){const n=new ue(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function kn(i,t,e,n){return i.position.set(t,e,n),i}function df(i,t,e=0,n=0,s=Gc){const r=document.createElement("canvas");r.width=r.height=t;const o=r.getContext("2d"),a=t/(s*2),c=m=>(m-e+s)*a,l=m=>(m-n+s)*a,h=m=>{o.beginPath();for(let _=0;_<=180;_++){const g=_/180*Math.PI*2,p=Wr(g)/In-m,y=p*Math.cos(g),M=-p*Math.sin(g);_===0?o.moveTo(c(y),l(M)):o.lineTo(c(y),l(M))}o.closePath()};o.fillStyle="#9ed8e6",o.fillRect(0,0,t,t),h(-10),o.fillStyle="#bfe6e6",o.fill(),h(0),o.fillStyle="#f1e3c2",o.fill(),h(9),o.fillStyle="#bfe0a2",o.fill();const u=Pe.find(m=>m.key==="map"),d=o.createRadialGradient(c(u.x),l(u.z),0,c(u.x),l(u.z),110*a);d.addColorStop(0,"#9cc98a"),d.addColorStop(1,"rgba(156, 201, 138, 0)"),o.fillStyle=d,o.fillRect(0,0,t,t),o.fillStyle="#cdeab0";for(const m of i.parks)o.fillRect(c(m.x-m.hx),l(m.z-m.hz),m.hx*2*a,m.hz*2*a);for(const m of i.roads){const _=m.width*a,g=(m.to-m.from)*a,p=m.horizontal?c(m.from):c(m.at)-_/2,y=m.horizontal?l(m.at)-_/2:l(m.from);o.fillStyle="#e7e2d8",m.horizontal?o.fillRect(p,y-2,g,_+4):o.fillRect(p-2,y,_+4,g),o.fillStyle=m.major?"#8d8f99":"#a3a5ad",m.horizontal?o.fillRect(p,y,g,_):o.fillRect(p,y,_,g),m.major&&(o.strokeStyle="#f5f5f4",o.lineWidth=Math.max(1,a*.25),o.setLineDash([a*3,a*3]),o.beginPath(),m.horizontal?(o.moveTo(c(m.from),l(m.at)),o.lineTo(c(m.to),l(m.at))):(o.moveTo(c(m.at),l(m.from)),o.lineTo(c(m.at),l(m.to))),o.stroke(),o.setLineDash([]))}const f="#f1eee8";o.lineCap="round";for(const[m,_]of[[5.2,"#ddd7cc"],[4,f]]){o.strokeStyle=_,o.lineWidth=a*m;for(const g of[...Pe.map(p=>p.door),[Gt.x,Gt.z0+2]])o.beginPath(),o.moveTo(c(0),l(0)),o.lineTo(c(g[0]),l(g[1])),o.stroke()}for(const m of Pe)o.fillStyle="#ddd7cc",o.fillRect(c(m.x-m.hx-3.6),l(m.z-m.hz-3.6),(m.hx+3.6)*2*a,(m.hz+3.6)*2*a),o.fillStyle=f,o.fillRect(c(m.x-m.hx-3),l(m.z-m.hz-3),(m.hx+3)*2*a,(m.hz+3)*2*a);o.fillStyle="#ddd7cc",o.beginPath(),o.arc(c(0),l(0),(hi+.6)*a,0,Math.PI*2),o.fill(),o.fillStyle=f,o.beginPath(),o.arc(c(0),l(0),hi*a,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(79, 70, 229, 0.35)",o.lineWidth=a*.35;for(const m of[hi*.62,hi-1.4])o.beginPath(),o.arc(c(0),l(0),m*a,0,Math.PI*2),o.stroke();o.fillStyle="rgba(79, 70, 229, 0.22)";for(let m=0;m<4;m++){const _=m*Math.PI/2,g=hi-1.4;o.beginPath(),o.moveTo(c(Math.cos(_)*g),l(Math.sin(_)*g)),o.lineTo(c(Math.cos(_+.5)*5.5),l(Math.sin(_+.5)*5.5)),o.lineTo(c(Math.cos(_-.5)*5.5),l(Math.sin(_-.5)*5.5)),o.closePath(),o.fill()}return r}function tv(i,t){const n=new Tn(Gc*2,Gc*2,360,360);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,_l(s.getX(a),s.getZ(a)));n.computeVertexNormals();const r=new Hn(df(i,2048));r.colorSpace=Be,r.anisotropy=t;const o=new ue(n,new mn({map:r}));return o.receiveShadow=!0,o.name="ground",o}const Xa=115;function ev(i,t,e){const n=new Tn(Xa*2,Xa*2,92,92);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,be(s.getX(a),s.getZ(a))+.05);n.computeVertexNormals();const r=new Hn(df(i,e,0,0,Xa));r.colorSpace=Be,r.anisotropy=t;const o=new ue(n,new mn({map:r,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return o.receiveShadow=!0,o.name="campus",o}function nv(i){const t=new kt;t.name="buildings";const e=i.buildings.length,n=new an(new Bt(1,1,1).translate(0,.5,0),ge("#ffffff"),e),s=new an(new Bt(1,1,1).translate(0,.5,0),ge("#ffffff"),e),r=new _e,o=new Yt;i.buildings.forEach((a,c)=>{r.makeScale(a.hx*2,a.height,a.hz*2).setPosition(a.x,a.base,a.z),n.setMatrixAt(c,r),o.set(Qx[a.use]??"#f4f4f5"),n.setColorAt(c,o),r.makeScale(a.hx*2+.35,.35,a.hz*2+.35).setPosition(a.x,a.base+a.height,a.z),s.setMatrixAt(c,r),s.setColorAt(c,o.multiplyScalar(.86))});for(const a of[n,s])a.castShadow=!0,a.receiveShadow=!0,t.add(a);return t}function iv(i){const t=new kt,e=i.trees,n=e.filter(m=>m.kind===0),s=e.filter(m=>m.kind===1),r=new an(new Wt(.18,.26,1.4,5).translate(0,.7,0),ge("#9a7458"),e.length),o=new an(new Un(1.25,3,7).translate(0,2.7,0),ge("#ffffff"),n.length),a=new an(new ps(1.25,0).translate(0,2.3,0),ge("#ffffff"),s.length),c=new _e,l=new Wi,h=new D,u=new D,d=new Yt,f=["#6fb36a","#5ea860","#86c27a","#4f9a5c","#9ccc7e"];e.forEach((m,_)=>{l.setFromAxisAngle(new D(0,1,0),(m.x*13+m.z*7)%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),r.setMatrixAt(_,c)}),n.forEach((m,_)=>{l.setFromAxisAngle(new D(0,1,0),m.x*5%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.setScalar(m.scale)),o.setMatrixAt(_,c),o.setColorAt(_,d.set(f[_%f.length]))}),s.forEach((m,_)=>{l.setFromAxisAngle(new D(0,1,0),m.z*5%6.28),c.compose(u.set(m.x,m.y-.1,m.z),l,h.set(m.scale,m.scale*.9,m.scale)),a.setMatrixAt(_,c),a.setColorAt(_,d.set(f[(_+2)%f.length]))});for(const m of[r,o,a])m.castShadow=!0,m.receiveShadow=!0,t.add(m);return t}function sv(){const i=new kt,t=new mn({color:"#ffffff",flatShading:!0,transparent:!0,opacity:.94}),e=new ps(1,1);for(let n=0;n<16;n++){const s=new kt,r=4+n%3;for(let c=0;c<r;c++){const l=new ue(e,t),h=5+(n*7+c*3)%5;l.scale.set(h*1.3,h*.75,h),l.position.set(c*6-r*3,c*5%3*1.5,c*7%5-2),s.add(l)}const o=n/16*Math.PI*2,a=140+n*53%260;s.position.set(Math.cos(o)*a,70+n*17%35,Math.sin(o)*a),i.add(s)}return i.update=(n,s)=>{for(const r of i.children)r.position.x+=s*2.2,r.position.x>520&&(r.position.x=-520)},i}function rv(i){var s;const t=document.createElement("canvas");t.width=640,t.height=144;const e=new Hn(t);e.colorSpace=Be,e.anisotropy=4;const n=()=>{const r=t.getContext("2d");r.clearRect(0,0,t.width,t.height),r.fillStyle="#ffffff",r.beginPath(),r.roundRect(4,4,t.width-8,t.height-8,30),r.fill(),r.lineWidth=6,r.strokeStyle="#e4e4e7",r.stroke(),r.fillStyle=Wc,r.beginPath(),r.arc(78,72,42,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.font="700 50px 'Pretendard Variable', Pretendard, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(String(i.no),78,75),r.fillStyle="#18181b",r.textAlign="left",r.font="800 60px 'Pretendard Variable', Pretendard, sans-serif",r.fillText(i.place.replace("언덕 위 ",""),140,76),e.needsUpdate=!0};return n(),(s=document.fonts)==null||s.ready.then(n).catch(()=>{}),e}function Xr(i,t,e,n={}){const s=new ue(new Tn(7,1.575),new pi({map:rv(t),transparent:!0}));s.position.set(0,n.signY??4,(n.signZ??e)+.08),i.add(s),n.door&&(i.add(kn(fe(new Bt(2.4,2.8,.3),ge(n.door),!1),0,1.4,e)),i.add(kn(fe(new Bt(3.2,.25,1.4),ge("#d4d4d8"),!1),0,3,e+.6)));const r=new mn({color:"#c7d2fe",emissive:"#818cf8",emissiveIntensity:.25});for(const o of n.windows??[])for(let a=-t.hx+1.8;a<=t.hx-1.8+.01;a+=2.6)Math.abs(a)<2.2&&o<5||i.add(kn(fe(new Bt(1.5,1.1,.2),r,!1),a,o,e))}function yl(i,t,e="#f4f2fb"){return fe(new Bt(i.hx*2,t,i.hz*2).translate(0,t/2,0),ge(e))}function ov(i){const t=new kt;t.add(yl(i,9,"#383d52")),Xr(t,i,i.hz,{door:"#a5b4fc",signY:3.9});const e=fe(new Bt(i.hx*2+.1,1.6,i.hz*2+.1).translate(0,6.2,0),new mn({color:"#6366f1",emissive:"#4f46e5",emissiveIntensity:.9}),!1);t.add(e);const n=fe(new Se(2,12,8,0,Math.PI*2,0,Math.PI/2.4),ge("#e4e4e7"));n.rotation.x=Math.PI*.75,n.position.set(i.hx-4,10.5,-i.hz+3),t.add(n),t.add(kn(fe(new Wt(.2,.2,2),ge("#a1a1aa")),i.hx-4,9.8,-i.hz+3));const s=new kt;s.position.set(-i.hx-7,0,6);const r=ge("#e9d8b4");for(const[a,c,l,h]of[[12,.6,0,-4],[12,.6,0,4],[.6,8,-6,0],[.6,8,6,0]])s.add(kn(fe(new Bt(a,.9,c),r),l,.45,h));return s.add(kn(fe(new Bt(11.4,.1,7.4),ge("#5b4636"),!1),0,.12,0)),["#ef4444","#f59e0b","#3b82f6","#10b981","#a855f7","#64748b"].forEach((a,c)=>{const l=fe(new Wt(.32,.32,13,10),ge(a));l.rotation.z=Math.PI/2,l.position.set(0,.45+c%2*.2,-3+c*1.2),s.add(l)}),t.add(s),t.update=a=>{e.material.emissiveIntensity=.75+Math.sin(a*2.4)*.2,n.rotation.y=a*.4},t}function av(i){const t=new kt;t.add(yl(i,6.5,"#f0fdf4")),Xr(t,i,i.hz,{door:"#10b981",windows:[1.6,5.4]}),t.add(kn(fe(new Bt(i.hx*2+.6,.6,i.hz*2+.6),ge("#d9d5ee")),0,6.8,0));const e=new kt,n=new mn({color:"#10b981",emissive:"#059669",emissiveIntensity:.35}),s=fe(new Bt(1.2,3.2,.8),n);s.position.set(-1.1,1.4,0),s.rotation.z=Math.PI/4;const r=fe(new Bt(1.2,6,.8),n);r.position.set(1.4,2.5,0),r.rotation.z=-Math.PI/6,e.add(s,r),e.position.set(0,7.2,0),t.add(e);const o=fe(new Bt(2.6,.7,16),ge("#3f3f46"));o.position.set(i.hx+3.4,.35,0),t.add(o);const a=[],c=new Wt(.9,.9,.9,6);for(let l=0;l<5;l++){const h=fe(c,ge("#f97316"));h.position.set(i.hx+3.4,1.2,-7+l*3.5),t.add(h),a.push(h)}return t.update=l=>{e.rotation.y=Math.sin(l*.8)*.4,a.forEach((h,u)=>{const d=((l*2.2+u*3.5)%17.5+17.5)%17.5-8.75;h.position.z=d;const f=d>0;h.rotation.z=f?0:.6,h.material.color.set(f?"#10b981":"#f97316")})},t}function cv(i){const t=new kt;t.add(yl(i,6,"#eef0f7")),Xr(t,i,i.hz,{door:"#4f46e5",windows:[1.6]});const e=new Wu([new dt(0,0),new dt(5,0),new dt(5,2.6)]),n=new pl(e,{depth:i.hz*2,bevelEnabled:!1}).translate(0,0,-i.hz);for(let a=0;a<4;a++)t.add(kn(fe(n,ge("#c7cbe0")),-i.hx+a*5,6,0));const s=fe(new Wt(1.1,1.4,9,10),ge("#4f46e5"));s.position.set(i.hx-3,10,-i.hz+3),t.add(s);const r=[],o=["#818cf8","#a5b4fc","#6366f1","#c7d2fe"];for(let a=0;a<14;a++){const c=fe(new Bt(1.5,.18,1.5),ge(o[a%o.length]),!1);t.add(c),r.push(c)}return t.update=a=>{r.forEach((c,l)=>{const h=((a*.35+l/r.length)%1+1)%1;c.position.set(i.hx-3+Math.sin(l*2.1+h*3)*h*3,15+h*16,-i.hz+3+Math.cos(l*1.3)*h*3),c.rotation.set(h*2+l,h*3,0),c.scale.setScalar(1-h*.6)})},t}function lv(i){const t=new kt;t.add(kn(fe(new Bt(i.hx*2+2,.8,i.hz*2+2),ge("#e7e2d8")),0,.4,0)),t.add(kn(fe(new Bt(i.hx*2-3,6.5,i.hz*2-3),ge("#faf7f0")),0,4,-.8)),Xr(t,i,i.hz-2.3,{door:"#7c6a58",signY:4.6,signZ:i.hz});for(let c=0;c<6;c++){if(c===2||c===3)continue;const l=fe(new Wt(.45,.5,6.2,10),ge("#ffffff"));l.position.set(-i.hx+2+c*((i.hx*2-4)/5),3.9,i.hz-.6),t.add(l)}const e=fe(new Wt(.01,i.hx+1.6,3,4,1).rotateY(Math.PI/4).scale(1,1,(i.hz+1.6)/(i.hx+1.6)),ge("#d9d5ee"));e.position.set(0,8.5,0),t.add(e);const n=new kt,s=new mn({color:"#4f46e5",emissive:"#4338ca",emissiveIntensity:.25}),r=ge("#a5b4fc"),o=ge("#d4d4d8"),a=[[0,6,!0],[-2.6,3.6,!0],[2.6,3.6,!0],[-3.6,1.2,!1],[-1.6,1.2,!1],[1.6,1.2,!1],[3.6,1.2,!1]];for(const[c,l,h]of a)n.add(kn(fe(new Bt(h?1.6:1.1,.7,.7),h?s:r),c,l,0));for(const[c,l]of[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]){const h=new D(a[c][0],a[c][1],0),u=new D(a[l][0],a[l][1],0),d=h.distanceTo(u),f=fe(new Wt(.08,.08,d,5),o,!1);f.position.copy(h.clone().add(u).multiplyScalar(.5)),f.quaternion.setFromUnitVectors(new D(0,1,0),u.clone().sub(h).normalize()),n.add(f)}return n.position.set(i.hx+5,.8,i.hz-1),t.add(n),t.update=c=>{n.rotation.y=Math.sin(c*.5)*.6},t}function hv(i){const t=new kt,e=fe(new Wt(.7,1.3,16,10),ge("#f4f2fb"));e.position.y=8,t.add(e);const n=fe(new Wt(3.2,2.6,1.2,16),ge("#4f46e5"));n.position.y=16.2,t.add(n);const s=fe(new qi(3.1,.12,6,24),ge("#e4e4e7"));s.rotation.x=Math.PI/2,s.position.y=17.4,t.add(s);const r=fe(new Se(1.7,16,12),new mn({color:"#a5b4fc",wireframe:!1}));r.position.y=19;const o=new np(new Np(new Se(1.75,10,8)),new Ou({color:"#4338ca"}));r.add(o),t.add(r);const a=fe(new Wt(.25,.35,2.2,8),ge("#3f3f46"));a.rotation.z=Math.PI/2.6,a.position.set(-5,1.4,4);const c=new kt;Xr(c,i,0,{signY:2.6});for(const l of[-2.6,2.6])c.add(kn(fe(new Wt(.12,.12,2.2,6),ge("#a1a1aa")),l,1.1,-.05));return c.position.set(-1.5,0,8.5),c.rotation.y=-Math.PI/4,t.add(c),t.add(a,kn(fe(new Wt(.08,.08,1.4,5),ge("#71717a")),-5,.7,4)),t.update=l=>{r.rotation.y=l*.5},t}function uv(){const i={twin:ov,qa:av,api:cv,sql:lv,map:hv};return Pe.map(t=>{const e=i[t.key](t);return e.position.set(t.x,be(t.x,t.z)-.15,t.z),t.key!=="map"&&t.z>0&&(e.rotation.y=Math.PI),e.name=`landmark-${t.key}`,e})}function fv(){const i=new kt,t=be(0,0),e=fe(new Wt(4.2,4.6,.8,24),ge("#e7e2d8"));e.position.set(0,t+.4,0);const n=fe(new Wt(3.7,3.7,.2,24),new mn({color:"#8fd0ea"}),!1);n.position.set(0,t+.75,0);const s=new kt,r=fe(new Se(1.1,16,12),ge(Wc));r.position.y=2.6;const o=fe(new Un(.8,1.8,16).rotateX(Math.PI),ge(Wc));o.position.y=1.4;const a=fe(new Se(.42,12,8),ge("#ffffff"),!1);a.position.set(0,2.6,.85),s.add(r,o,a),s.position.set(0,t+.6,0),i.add(e,n,s);for(let c=0;c<6;c++){const l=c/6*Math.PI*2,h=fe(new Bt(2.6,.5,.9),ge("#b08a6a"));h.position.set(Math.cos(l)*11,be(Math.cos(l)*11,Math.sin(l)*11)+.45,Math.sin(l)*11),h.rotation.y=-l+Math.PI/2,i.add(h)}return i.update=c=>{s.position.y=t+.8+Math.sin(c*1.6)*.25,s.rotation.y=c*.6},i}function dv(i,t){const e=new Zd;e.background=new Yt("#d4eaf7"),e.fog=new cl("#d4eaf7",280,1e3);const n=new Op("#ffffff","#a9c99a",1.9);e.add(n);const s=new Hp("#fff6e8",2.4);s.position.set(60,110,40),s.castShadow=!t.lowPower,s.shadow.mapSize.set(2048,2048);const r=s.shadow.camera;r.left=-70,r.right=70,r.top=70,r.bottom=-70,r.near=10,r.far=320,s.shadow.bias=-6e-4,s.shadow.normalBias=.04,e.add(s,s.target);const o=tv(i,t.anisotropy);e.add(o,ev(i,t.anisotropy,t.lowPower?1024:2048));const a=new ue(new Tn(6e3,6e3).rotateX(-Math.PI/2),new Xo({color:"#7cc6e2",shininess:80,specular:"#ffffff",transparent:!0,opacity:.82}));a.position.y=fs,e.add(a),e.add(nv(i)),e.add(iv(i));const c=[],l=sv();e.add(l),c.push(l);const h=fv();e.add(h),c.push(h);for(const u of uv())u.name="landmark",e.add(u),c.push(u);return{scene:e,ground:o,sun:s,hemi:n,sea:a,animated:c}}const Xc=8,qc=5.5,pv=.35,wi=535;function mv(i,t,e,n){const s=n[0]-e[0],r=n[1]-e[1],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return Math.hypot(i-(e[0]+o*s),t-(e[1]+o*r))}function gv(i=20261218){const t=[],e=(x,L,v)=>t.push({x,z:L,hx:Xc,hz:qc,facing:v,tint:t.length%3});for(const x of[-78,-52,-26,26,52,78])e(x,592,1);for(const x of[-78,-52,-26,26,52,78])e(x,618,-1);for(const x of[26,52,78])e(x,667,1);for(const x of[-52,-26,26,52,78])e(x,693,-1);e(-30,560,-1),e(30,560,-1);const n=[],s=(x,L,v)=>n.push({x:(x+L)/2,z:v,hx:(L-x)/2,hz:pv});for(const x of t){const L=x.z+x.facing*(x.hz+2.2);s(x.x-x.hx-1,x.x-2,L),s(x.x+2,x.x+x.hx+1,L),s(x.x-x.hx-1,x.x+x.hx+1,x.z-x.facing*(x.hz+1.5))}const r={x:0,z:wi,opening:3.2,width:9};s(r.width,50,wi),s(-50,-r.width,wi);const o=[{x:(r.opening+r.width)/2,z:wi,hx:(r.width-r.opening)/2,hz:1.2},{x:-(r.opening+r.width)/2,z:wi,hx:(r.width-r.opening)/2,hz:1.2}],a={x:-36,z:664,hx:4.5,hz:4.5},c=[{x:4.8,z:552},{x:-4.8,z:578},{x:39,z:608.5},{x:-39,z:601.5},{x:4.8,z:640},{x:-4.8,z:700},{x:39,z:676.5},{x:-4.8,z:735}],l=[{x:65,z:620,hx:2,hz:1.5},{x:-65,z:620,hx:2,hz:1.5},{x:65,z:594,hx:2,hz:1.5}],h=[{x:-13,z:526},{x:13,z:526},{x:Ke.x-3,z:Ke.z+2},{x:Ke.x+3,z:Ke.z-1},{x:Ke.x,z:Ke.z+4}],u={x:13,z:590},d={x:0,z:590,r:14},f=[{a:[0,528],b:[0,748],width:7},{a:[-96,605],b:[96,605],width:7},{a:[-40,680],b:[100,680],width:7},{a:[0,748],b:[Ke.x,Ke.z],width:4}],m=[...t.map(x=>({x:x.x,z:x.z,hx:x.hx+.5,hz:x.hz+.5})),...n,...o,a,...l,...c.map(x=>({x:x.x,z:x.z,hx:.25,hz:.25})),...h.map(x=>({x:x.x,z:x.z,hx:.2,hz:.2})),{x:u.x,z:u.z,hx:1,hz:1}],_=Jo(i+31),g=(x,L,v)=>Pi(x,L)<4||ta(x,L)>-3||f.some(P=>mv(x,L,P.a,P.b)<P.width/2+v)||Math.hypot(x-d.x,L-d.z)<d.r+v||m.some(P=>Math.abs(x-P.x)<P.hx+v+1&&Math.abs(L-P.z)<P.hz+v+1)||Math.abs(x)<12&&L<wi+4,p=[],y=[];for(let x=0;x<700&&p.length<150;x++){const L=x%2===0,v=_()*Math.PI*2,P=L?Math.sqrt(_())*52:95+_()*55,U=L?Ke.x+Math.cos(v)*P:bn.x+Math.cos(v)*P,T=L?Ke.z+Math.sin(v)*P:bn.z+Math.sin(v)*P;g(U,T,1.5)||p.push({x:U,z:T,y:kr(U,T),scale:.8+_()*.6,kind:0})}const M=[[-80,645],[-45,648],[-82,684],[-62,686],[-30,648],[92,600],[-92,612],[96,686],[18,742],[-18,742],[44,640],[-44,632]];for(const[x,L]of M)g(x,L,.8)||y.push({x,z:L,y:kr(x,L),scale:.9+_()*.3,kind:1});return m.push(...[...p,...y].map(x=>({x:x.x,z:x.z,hx:.35*x.scale,hz:.35*x.scale}))),{houses:t,walls:n,gate:r,pavilion:a,lanterns:c,jars:l,sotdae:h,bigTree:u,yard:d,lanes:f,pines:p,cherries:y,colliders:m}}const rs=[{id:"guide",name:"안내 로봇 또롱",x:9,z:22,heading:Math.PI,look:6,lines:["어서 와요! 이 섬에는 프로젝트 건물 5곳이 있어요.","길바닥에 반짝이는 엽전 30개가 숨어 있어요. 🪙","스쿠터 옆에서 E 를 누르면 탈 수 있어요. 🛴","남쪽 산책로 끝 돌다리를 건너면 한옥 마을이에요."]},{id:"tile",name:"타일 공장 반장",x:-36,z:31,heading:Math.PI/2,look:5,lines:["타일 상자가 잔뜩 쌓였어요. 📦","옆의 노란 표시에서 E 를 누르면 배달 미션이 시작돼요.","언덕 위 전망대까지 90초! 스쿠터를 타면 금방이에요."]},{id:"qa",name:"검수 고양이 냥검",x:67,z:-31,heading:-Math.PI/2,look:3,lines:["큰일이에요, 도형이 꼬였어요! 🧩","주황색으로 빙글빙글 도는 도형 5개를 찾아 주세요.","미니맵의 노란 길을 따라가면 가장 가까운 곳이 보여요."]},{id:"fisher",name:"낚시 할아버지",x:11,z:388,heading:Math.PI/2,look:2,lines:["허허, 이 돌다리를 건너면 한옥 마을이라네.","마을 뒷산에는 솟대가 있지. 새가 마을을 지켜 준다네."]},{id:"gate",name:"문지기 달이",x:-8,z:550,heading:Math.PI,look:0,lines:["한옥 마을에 온 걸 환영해요! 🏯","해가 지면 청사초롱을 켜 줄래요? 옆의 표시에서 E 를 눌러요.","밤에는 등불 덕분에 길이 환하답니다. 🏮"]},{id:"poet",name:"정자 선비",x:-36,z:674,heading:0,look:1,lines:["연못에 연꽃이 피었구려. 🪷","정자에 앉아 바람을 맞으면 시가 절로 나온다오."]},{id:"kid",name:"마을 꼬마 별이",x:-9,z:597,heading:Math.PI/2,look:4,lines:["느티나무 아래에서 춤춰 볼래? 2번 키를 눌러 봐! 💃","1번 키를 누르면 손을 흔들 수 있어. 👋"]}],pf=3.4;function _v(i,t){let e=null,n=pf;for(const s of rs){const r=Math.hypot(s.x-i,s.z-t);r<n&&(e=s,n=r)}return e}function xv(i,t,e=!0){const n=i.trees.map(r=>({x:r.x,z:r.z,hx:.3*r.scale,hz:.3*r.scale})),s=e?rs.map(r=>({x:r.x,z:r.z,hx:.55,hz:.55})):[];return[...i.buildings,...Pe,...n,...t.colliders,...s]}function ru(i,t,e,n){const s=Pi(i,t)>0||t>Gt.z1,r=Pi(e,n)>0||n>Gt.z1;if(Math.abs(i-Gt.x)<Gt.half&&t>=Gt.z0&&t<=Gt.z1)return[[Gt.x,r?wi+8:Gt.z0-8],[e,n]];if(s===r)return[[e,n]];const a=s?[Gt.x,wi+8]:[Gt.x,Gt.z0-8],c=s?[Gt.x,Gt.z0-8]:[Gt.x,wi+8];return[a,c,[e,n]]}const Rr=205,vv="#3f4650",Sl="#8a5a35",mf="#f6f0e2",El="#cbbfa8";function Zt(i,t={}){return new mn({color:i,...t})}function Ee(i,t,e=!0){const n=new ue(i,t);return n.castShadow=e,n.receiveShadow=!0,n}const jn=(i,t)=>kr(i,t);function Mv(i,t){const e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d"),s=t/(Rr*2),r=l=>(l-bn.x+Rr)*s,o=l=>(l-bn.z+Rr)*s,a=l=>{n.beginPath();for(let h=0;h<=120;h++){const u=h/120*Math.PI*2,d=xl(u)-l,f=bn.x+d*Math.cos(u),m=bn.z-d*Math.sin(u);h===0?n.moveTo(r(f),o(m)):n.lineTo(r(f),o(m))}n.closePath()};n.fillStyle="#9ed8e6",n.fillRect(0,0,t,t),a(-10),n.fillStyle="#bfe6e6",n.fill(),a(0),n.fillStyle="#f1e3c2",n.fill(),a(9),n.fillStyle="#b9dc9c",n.fill();const c=n.createRadialGradient(r(Ke.x),o(Ke.z),0,r(Ke.x),o(Ke.z),70*s);c.addColorStop(0,"#86b978"),c.addColorStop(1,"rgba(134, 185, 120, 0)"),n.fillStyle=c,n.fillRect(0,0,t,t),n.lineCap="round";for(const[l,h]of[[1.4,"#cdb68e"],[0,"#e2cfa8"]]){n.strokeStyle=h;for(const u of i.lanes)n.lineWidth=(u.width+l)*s,n.beginPath(),n.moveTo(r(u.a[0]),o(u.a[1])),n.lineTo(r(u.b[0]),o(u.b[1])),n.stroke()}n.fillStyle="#e8d9b8";for(const l of i.houses)n.fillRect(r(l.x-l.hx-1),o(l.z-l.hz-1.5),(l.hx+1)*2*s,(l.hz+3.7)*s*2-4.4*s);n.fillStyle="#dcc79f",n.beginPath(),n.arc(r(i.yard.x),o(i.yard.z),i.yard.r*s,0,Math.PI*2),n.fill(),n.fillStyle="#a89c86",n.beginPath(),n.ellipse(r(Le.x),o(Le.z),(Le.rx+1.2)*s,(Le.rz+1.2)*s,0,0,Math.PI*2),n.fill(),n.fillStyle="#6fb7c4",n.beginPath(),n.ellipse(r(Le.x),o(Le.z),Le.rx*s,Le.rz*s,0,0,Math.PI*2),n.fill(),n.fillStyle="#d6cdbb";for(let l=520;l<534;l+=3)n.fillRect(r(-2.5),o(l),5*s,1.6*s);return e}function yv(i,t,e){const n=e?150:220,s=new Tn(Rr*2,Rr*2,n,n);s.rotateX(-Math.PI/2),s.translate(bn.x,0,bn.z);const r=s.attributes.position;for(let c=0;c<r.count;c++){const l=jn(r.getX(c),r.getZ(c));r.setY(c,l<fs?l-.3:l)}s.computeVertexNormals();const o=new Hn(Mv(i,e?1024:2048));o.colorSpace=Be,o.anisotropy=t;const a=new ue(s,new mn({map:o}));return a.receiveShadow=!0,a.name="village-ground",a}function bl(i,t,e){const r=new Tn(2,2,24,12),o=r.attributes.position;for(let a=0;a<o.count;a++){const c=o.getX(a),l=o.getY(a),h=1-Math.abs(l),u=1-.06*(1-c*c);let d=e*Math.pow(h,1.6)*u;const f=Math.max(0,Math.abs(c)-.72)/.28;d*=1-f*f*.55*h;const m=Math.pow(Math.abs(c),6)*.55+Math.pow(Math.abs(l),6)*.12*Math.pow(Math.abs(c),2);d+=m*e*.32,o.setXYZ(a,c*i,d,-l*t)}return r.computeVertexNormals(),r}function wl(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#555c66",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=16){const s=t.createLinearGradient(n,0,n+16,0);s.addColorStop(0,"#3a4048"),s.addColorStop(.5,"#6b737e"),s.addColorStop(1,"#3a4048"),t.fillStyle=s,t.fillRect(n+1,0,14,128)}const e=new Hn(i);return e.colorSpace=Be,e.wrapS=e.wrapT=Dr,e.repeat.set(6,3),e}function Sv(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle=mf,t.fillRect(0,0,256,96),t.fillStyle=Sl,t.fillRect(0,0,256,7),t.fillRect(0,89,256,7);for(const n of[0,62,125,188,250])t.fillRect(n,0,7,96);for(const n of[72,135,198]){t.fillStyle="#fbf4dc",t.fillRect(n,14,44,70),t.strokeStyle="#9a6a42",t.lineWidth=2,t.strokeRect(n,14,44,70),t.lineWidth=1.2;for(let s=n+7;s<n+44;s+=7.3)t.beginPath(),t.moveTo(s,14),t.lineTo(s,84),t.stroke();for(let s=22;s<84;s+=9)t.beginPath(),t.moveTo(n,s),t.lineTo(n+44,s),t.stroke()}const e=new Hn(i);return e.colorSpace=Be,e}function Ev(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle="#000000",t.fillRect(0,0,256,96),t.fillStyle="#ffffff";for(const n of[72,135,198])t.fillRect(n+2,16,40,66);const e=new Hn(i);return e.colorSpace=Be,e}function bv(i){const t=new kt;t.name="houses";const e=i.houses.length,n=Xc*2-3,s=qc*2-3,r=Zt("#ffffff",{map:Sv(),emissiveMap:Ev(),emissive:"#ffb347",emissiveIntensity:0}),o=new an(new Bt(n+1.4,.9,s+1.4).translate(0,.45,0),Zt(El),e),a=new an(new Bt(n,2.6,s).translate(0,.9+1.3,0),r,e),c=Zt("#ffffff",{map:wl(),side:Je}),l=new an(bl(Xc+.6,qc+.8,3.1).translate(0,3.35,0),c,e),h=new an(new Bt(n-1,.45,.6).translate(0,3.35+3,0),Zt("#2f343b"),e),u=new an(new Wt(.2,.22,2.6,8).translate(0,.9+1.3,0),Zt(Sl),e*4),d=new _e,f=new _e,m=new Yt,_=["#ffffff","#f4efe6","#ece6da"];i.houses.forEach((g,p)=>{const y=jn(g.x,g.z)-.1;d.makeRotationY(g.facing===1?0:Math.PI).setPosition(g.x,y,g.z),o.setMatrixAt(p,d),a.setMatrixAt(p,d),a.setColorAt(p,m.set(_[g.tint])),l.setMatrixAt(p,d),l.setColorAt(p,m.set(g.tint===1?"#e2e6ea":"#ffffff")),h.setMatrixAt(p,d),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([M,x],L)=>{f.makeTranslation(M*(n/2+.5),0,x*(s/2+.5)),u.setMatrixAt(p*4+L,d.clone().multiply(f))})});for(const g of[o,a,l,h,u])g.castShadow=!0,g.receiveShadow=!0,t.add(g);return{group:t,windows:r}}function wv(i){const t=new kt,e=i.walls.length,n=new an(new Bt(1,1.25,1).translate(0,.62,0),Zt("#d9cfbc"),e),s=new an(new Bt(1,.3,1).translate(0,1.38,0),Zt(vv),e),r=new _e;i.walls.forEach((o,a)=>{const c=Math.min(jn(o.x-o.hx,o.z),jn(o.x+o.hx,o.z),jn(o.x,o.z))-.15;r.makeScale(o.hx*2,1,Math.max(.5,o.hz*2)).setPosition(o.x,c,o.z),n.setMatrixAt(a,r),r.makeScale(o.hx*2+.3,1,Math.max(.5,o.hz*2)+.5).setPosition(o.x,c,o.z),s.setMatrixAt(a,r)});for(const o of[n,s])o.castShadow=!0,o.receiveShadow=!0,t.add(o);return t}function Tv(i){const t=new kt,e=jn(i.gate.x,i.gate.z),n=Zt(Sl);for(const c of[-1,1]){const l=Ee(new Bt(.6,4.4,.6),n);l.position.set(c*(i.gate.opening+.3),2.2,0);const h=Ee(new Bt(i.gate.width-i.gate.opening-.6,2.8,2),Zt(mf));h.position.set(c*((i.gate.width+i.gate.opening)/2+.3),1.4,0);const u=Ee(new Bt(i.gate.opening-.3,3.2,.15),Zt("#9b6b43"));u.position.set(c*(i.gate.opening+.25),1.6,1.2),u.rotation.y=c*1.4,u.position.x=c*(i.gate.opening+.05)-c*.1,t.add(l,h,u)}const s=Ee(new Bt(i.gate.opening*2+1.6,.5,.7),n);s.position.y=4.2;const r=Ee(bl(i.gate.width+1.2,2.4,1.9),Zt("#ffffff",{map:wl(),side:Je}));r.position.y=4.45;const o=Ee(new Bt(2.4,.8,.12),Zt("#1f2a44"));o.position.set(0,3.55,.42);const a=new ue(new Tn(2.2,.7),new pi({map:Av("한옥 마을","#fcd34d","#1f2a44"),transparent:!0}));return a.position.set(0,3.55,.49),t.add(s,r,o,a),t.name="gate",t.position.set(i.gate.x,e-.05,i.gate.z),t}function Av(i,t,e){const n=document.createElement("canvas");n.width=256,n.height=80;const s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,80),s.fillStyle=t,s.font='700 44px Pretendard, "Malgun Gothic", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i,128,42);const r=new Hn(n);return r.colorSpace=Be,r}function Rv(i){const t=new kt,e=i.pavilion,n=jn(e.x,e.z),s=Ee(new Bt(e.hx*2,.4,e.hz*2),Zt("#a87b52"));s.position.y=1;const r=Ee(new Bt(e.hx*2+.6,.8,e.hz*2+.6),Zt(El));r.position.y=.4,t.add(s,r);for(const l of[-1,1]){for(const u of[-1,1]){const d=Ee(new Wt(.25,.28,3.4,10),Zt("#b4432f"));d.position.set(l*(e.hx-.5),2.9,u*(e.hz-.5)),t.add(d)}const h=Ee(new Bt(.15,.6,e.hz*2-1),Zt("#b4432f"));h.position.set(l*(e.hx-.5),1.5,0),t.add(h)}const o=Ee(new Bt(e.hx*2,.4,e.hz*2),Zt("#2f6b5e"));o.position.y=4.6;const a=Ee(bl(e.hx+1.8,e.hz+1.8,2.8),Zt("#ffffff",{map:wl(),side:Je}));a.position.y=4.8;const c=Ee(new Se(.4,10,8),Zt("#2f343b"));return c.position.y=7.6,t.add(o,a,c),t.name="pavilion",t.position.set(e.x,n-.05,e.z),t}function Cv(){const i=new kt,t=new ue(new Wo(1,40).rotateX(-Math.PI/2),new Xo({color:"#5fb2c2",shininess:90,specular:"#ffffff",transparent:!0,opacity:.88}));t.scale.set(Le.rx+.2,1,Le.rz+.2),t.position.set(Le.x,jn(Le.x+Le.rx+2,Le.z)-.35,Le.z),t.receiveShadow=!0,i.add(t);const e=new Wo(.8,10).rotateX(-Math.PI/2),n=Zt("#3f9b4f",{side:Je}),s=Zt("#f9a8d4"),r=[];for(let a=0;a<16;a++){const c=a*2.4,l=.35+a*37%10/16,h=Le.x+Math.cos(c)*Le.rx*l*.85,u=Le.z+Math.sin(c)*Le.rz*l*.85;if(ta(h,u)<1.2)continue;const d=new ue(e,n);if(d.position.set(h,t.position.y+.03,u),d.scale.setScalar(.7+a%3*.25),i.add(d),a%3===0){const f=new ue(new ps(.32,0),s);f.position.set(h,t.position.y+.3,u),r.push(f),i.add(f)}}const o=new ue(new qi(3.2,.5,6,18,Math.PI),Zt("#d6cdbb"));return o.scale.set(1,.55,2.6),o.position.set(Le.x,t.position.y-.1,Le.z),o.castShadow=!0,i.add(o),i.update=a=>r.forEach((c,l)=>c.position.y=t.position.y+.3+Math.sin(a*1.5+l)*.04),i}function Pv(i){const t=new kt,e=new Se(.55,12,10),n=new Wt(.32,.4,.14,12),s=Zt("#6b3f22"),r=Zt("#4a2a16");for(const o of i.jars){const a=jn(o.x,o.z),c=Ee(new Bt(o.hx*2,.35,o.hz*2),Zt(El));c.position.set(o.x,a+.1,o.z),t.add(c);for(let l=0;l<5;l++){const h=[1,.8,1.15,.7,.9][l],u=o.x-o.hx+.6+l%3*((o.hx*2-1.2)/2),d=o.z+(l<3?-.5:.55),f=Ee(e,s);f.scale.set(h,h*1.1,h),f.position.set(u,a+.3+.55*h,d);const m=Ee(n,r);m.scale.setScalar(h),m.position.set(u,a+.3+1.15*h,d),t.add(f,m)}}return t}function Lv(i){const t=new kt,e=[];for(const n of i.sotdae){const s=jn(n.x,n.z),r=6+(n.x*7+n.z)%3,o=Ee(new Wt(.1,.14,r,6),Zt("#9a7b5c"));o.position.set(n.x,s+r/2,n.z);const a=new kt,c=Ee(new cs(.18,.5,4,8).rotateX(Math.PI/2),Zt("#c9a77c")),l=Ee(new Se(.17,8,6),Zt("#c9a77c"));l.position.set(0,.12,.42);const h=Ee(new Un(.06,.2,5).rotateX(Math.PI/2),Zt("#e9b949"));h.position.set(0,.1,.6),a.add(c,l,h),a.position.set(n.x,s+r+.15,n.z),a.rotation.y=n.x*3%6.28,e.push(a),t.add(o,a)}return t.update=n=>e.forEach((s,r)=>s.rotation.z=Math.sin(n*.8+r)*.05),t}function Iv(i){const t=new kt,e=jn(i.bigTree.x,i.bigTree.z),n=Ee(new Wt(.7,1.1,5,8),Zt("#7a5a3f"));n.position.y=2.5,t.add(n);const s=Zt("#5f9f55",{flatShading:!0});for(const[o,a,c,l]of[[0,7,0,4.2],[2.6,6,1.2,2.8],[-2.4,6.3,-1,3],[.6,8.6,-1.4,2.6],[-1,6,2.4,2.4]]){const h=Ee(new ps(l,1),s);h.position.set(o,a,c),t.add(h)}const r=Ee(new qi(1.15,.08,5,18).rotateX(Math.PI/2),Zt("#f5e7c6"));return r.position.y=2.2,t.add(r),t.position.set(i.bigTree.x,e-.1,i.bigTree.z),t}function Dv(i){const t=new kt,e=new _e,n=new Wi,s=new D,r=new D,o=new D(0,1,0),a=new an(new Wt(.18,.3,3.4,6).translate(0,1.7,0),Zt("#a4573a"),i.pines.length),c=[new an(new Un(1.9,1.3,7).translate(.4,3.1,0),Zt("#3d7a4a",{flatShading:!0}),i.pines.length),new an(new Un(1.5,1.2,7).translate(-.3,4,.2),Zt("#468a52",{flatShading:!0}),i.pines.length),new an(new Un(1,1.1,7).translate(.1,4.8,0),Zt("#52985c",{flatShading:!0}),i.pines.length)];i.pines.forEach((f,m)=>{n.setFromAxisAngle(o,(f.x*11+f.z*5)%6.28),e.compose(r.set(f.x,f.y-.1,f.z),n,s.setScalar(f.scale)),a.setMatrixAt(m,e);for(const _ of c)_.setMatrixAt(m,e)});const l=i.cherries,h=new an(new Wt(.16,.24,2,6).translate(0,1,0),Zt("#6e4b3a"),l.length),u=new an(new ps(1.6,1).translate(0,2.9,0),Zt("#ffffff",{flatShading:!0}),l.length*2),d=new Yt;l.forEach((f,m)=>{n.setFromAxisAngle(o,f.z*3%6.28),e.compose(r.set(f.x,f.y-.1,f.z),n,s.setScalar(f.scale)),h.setMatrixAt(m,e),u.setMatrixAt(m*2,e),u.setColorAt(m*2,d.set("#f9c5d8")),e.compose(r.set(f.x+.9*f.scale,f.y+.5,f.z+.4),n,s.setScalar(f.scale*.65)),u.setMatrixAt(m*2+1,e),u.setColorAt(m*2+1,d.set("#fbd7e4"))});for(const f of[a,...c,h,u])f.castShadow=!0,f.receiveShadow=!0,t.add(f);return t}function Uv(i){const t=new kt,e=[],n=[],s=Tl(),r=new Wt(.1,.13,3.2,6),o=new Bt(.9,.1,.1),a=new Wt(.36,.36,.42,10),c=new Wt(.36,.3,.4,10),l=[];for(const h of i.lanterns){const u=new kt,d=jn(h.x,h.z),f=Ee(r,Zt("#6b4a32"));f.position.y=1.6;const m=Ee(o,Zt("#6b4a32"));m.position.set(.4,3.1,0);const _=new kt,g=Zt("#d33a2c",{emissive:"#ff5a3c",emissiveIntensity:0}),p=Zt("#2f5bb7",{emissive:"#5b8cff",emissiveIntensity:0});e.push(g,p);const y=Ee(a,g,!1);y.position.y=.2;const M=Ee(c,p,!1);M.position.y=-.2;const x=Ee(new Un(.08,.35,5),Zt("#f59e0b"),!1);x.position.y=-.58,x.rotation.x=Math.PI,_.add(y,M,x),_.position.set(.8,2.6,0);const L=new Gr(new rr({map:s,color:"#ffb36b",transparent:!0,opacity:0,depthWrite:!1,blending:Ir}));L.scale.setScalar(4.5),L.position.set(.8,2.6,0),n.push(L),u.add(f,m,_,L),u.position.set(h.x,d-.05,h.z),u.rotation.y=h.x>0?0:Math.PI,l.push(_),t.add(u)}return t.update=h=>l.forEach((u,d)=>u.rotation.z=Math.sin(h*1.2+d)*.06),{group:t,mats:e,glows:n}}function Tl(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Hn(i)}function Nv(){const i=new kt,t=Gt.z1-Gt.z0,e=40,n=new Tn(Gt.half*2,t,2,e);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let h=0;h<s.count;h++){const u=s.getZ(h)+Gt.z0+t/2;s.setXYZ(h,s.getX(h)+Gt.x,Er(u)+.02,u)}n.computeVertexNormals();const r=(()=>{const h=document.createElement("canvas");h.width=64,h.height=64;const u=h.getContext("2d");u.fillStyle="#d8cfbf",u.fillRect(0,0,64,64),u.strokeStyle="#b9ae99",u.lineWidth=2;for(let f=0;f<=64;f+=16)u.beginPath(),u.moveTo(0,f),u.lineTo(64,f),u.stroke();u.beginPath(),u.moveTo(32,0),u.lineTo(32,64),u.stroke();const d=new Hn(u.canvas);return d.colorSpace=Be,d.wrapS=d.wrapT=Dr,d.repeat.set(3,40),d})(),o=new ue(n,Zt("#ffffff",{map:r}));o.receiveShadow=!0,o.name="bridge-deck",i.add(o);const a=n.clone();a.translate(0,-.9,0),i.add(new ue(a,Zt("#a99f8d",{side:Je})));const c=Zt("#cfc5b2"),l=Zt("#8c8170");for(const h of[-1,1])for(let u=0;u<e;u++){const d=Gt.z0+u/e*t,f=Gt.z0+(u+1)/e*t,m=Er(d),_=Er(f),g=Ee(new Bt(.5,.9,f-d+.05),c);if(g.position.set(Gt.x+h*(Gt.half-.25),(m+_)/2+.45,(d+f)/2),g.rotation.x=-Math.atan2(_-m,f-d),i.add(g),u%4===0){const p=Ee(new Bt(.75,1.5,.75),l);p.position.set(Gt.x+h*(Gt.half-.25),m+.75,d),i.add(p)}}for(let h=1;h<8;h++){const u=Gt.z0+h/8*t,d=Er(u)-.9,f=d+4,m=Ee(new Bt(Gt.half*1.6,f,2.2),Zt("#b7ad9a"));m.position.set(Gt.x,d-f/2,u),i.add(m)}return i}function Fv(){const i=new kt,t=[],e=[[-28,455,.4,"#c2410c"],[-36,480,-.3,"#0e7490"],[30,470,2.6,"#a16207"],[44,448,2.9,"#be123c"],[-52,500,.9,"#4d7c0f"]];for(const[n,s,r,o]of e){const a=new kt,c=Ee(new Wt(1.2,.8,5,10,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2),Zt(o));c.rotation.z=Math.PI,c.scale.set(1,.7,1);const l=Ee(new Bt(2,.15,.6),Zt("#e7d3b0"));l.position.y=.05;const h=Ee(new Wt(.06,.06,3,5),Zt("#6b4a32"));h.position.y=1.5;const u=Ee(new Tn(1.4,2),Zt("#fdf6e3",{side:Je}));u.position.set(0,1.8,.7),u.rotation.y=Math.PI/2,a.add(c,l,h,u),a.position.set(n,fs+.1,s),a.rotation.y=r,t.push(a),i.add(a)}return i.update=n=>t.forEach((s,r)=>{s.position.y=fs+.1+Math.sin(n*1.3+r*1.7)*.12,s.rotation.z=Math.sin(n*1.1+r)*.05}),i}function zv(i,t){const e=new kt;e.name="village";const n=yv(i,t.anisotropy,t.lowPower),s=bv(i),r=Uv(i),o=Cv(),a=Lv(i),c=Fv();e.add(n,s.group,wv(i),Tv(i),Rv(i),o,Pv(i),a,Iv(i),Dv(i),r.group,Nv(),c);const l=i.lanterns.map(()=>!1);let h=0;const u=d=>{const f=l[d]?.4+h*1.6:0;r.mats[d*2].emissiveIntensity=f,r.mats[d*2+1].emissiveIntensity=f*.8,r.glows[d].material.opacity=l[d]?h*.85:0};return{group:e,ground:n,animated:[o,a,c,r.group],setNight(d){h=d,s.windows.emissiveIntensity=d*1.2,l.forEach((f,m)=>u(m))},setLantern(d,f){l[d]=f,u(d)}}}const gf={hanbok:{top:"#fde68a",bottom:"#f472b6",accent:"#ef4444",skin:"#ffe4cf",hair:"#2b2118"},robot:{top:"#fafafa",bottom:"#d4d4d8",accent:"#4f46e5",skin:"#fafafa",hair:"#1e1b4b"},cat:{top:"#60a5fa",bottom:"#1e3a8a",accent:"#f59e0b",skin:"#fdba74",hair:"#fdba74"}},$c=[{kind:"hanbok",palette:{top:"#bbf7d0",bottom:"#1d4ed8",accent:"#7c3aed",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"hanbok",palette:{top:"#fbcfe8",bottom:"#7c3aed",accent:"#f59e0b",skin:"#f9d7bf",hair:"#3f2d20"}},{kind:"hanbok",palette:{top:"#ffffff",bottom:"#94a3b8",accent:"#0ea5e9",skin:"#f6d2b8",hair:"#d4d4d8"}},{kind:"cat",palette:{top:"#fca5a5",bottom:"#7f1d1d",accent:"#fef3c7",skin:"#e5e7eb",hair:"#e5e7eb"}},{kind:"cat",palette:{top:"#a7f3d0",bottom:"#065f46",accent:"#fde68a",skin:"#57534e",hair:"#57534e"}},{kind:"hanbok",palette:{top:"#fed7aa",bottom:"#15803d",accent:"#dc2626",skin:"#ffe4cf",hair:"#2b2118"}},{kind:"robot",palette:{top:"#e0f2fe",bottom:"#bae6fd",accent:"#0d9488",skin:"#e0f2fe",hair:"#134e4a"}}],ou=new Map;function _f(i,t={}){const e=i+JSON.stringify(t);let n=ou.get(e);return n||(n=new mn({color:i,...t}),ou.set(e,n)),n}function ye(i,t,e=0,n=0,s=0,r){const o=new ue(i,_f(t,r));return o.position.set(e,n,s),o.castShadow=!0,o}const Ov=1.72,on=.62;function au(i,t="#1f1a17",e="#fda4af"){for(const s of[-1,1]){const r=ye(new Se(.09,10,8),t,s*.21,.04,on-.06);r.scale.set(1,1.25,.6);const o=ye(new Se(.03,6,5),"#ffffff",s*.21+.03,.08,on-.01),a=ye(new Se(.09,10,6),e,s*.36,-.12,on-.14);a.scale.set(1.3,.7,.4),i.add(r,o,a)}const n=ye(new qi(.06,.018,5,10,Math.PI),"#7c2d12",0,-.14,on-.03);n.rotation.z=Math.PI,i.add(n)}function Cr(i,t=gf[i]){const e=new kt;e.kind=i;const n=new kt,s=new kt;s.position.y=Ov;const r=ye(new cs(.36,.28,6,14),t.top,0,.98,0);n.add(r);const o=[-.17,.17].map(u=>{const d=new kt;d.add(ye(new cs(.12,.2,4,8),t.bottom,0,-.2,0));const f=ye(new Se(.15,10,8),i==="robot"?t.accent:"#3f3f46",0,-.4,.05);return f.scale.set(1,.6,1.35),d.add(f),d.position.set(u,.62,0),d}),a=[-1,1].map(u=>{const d=new kt;return d.add(ye(new cs(.1,.26,4,8),t.top,0,-.2,0)),d.add(ye(new Se(.11,8,6),t.skin,0,-.42,0)),d.position.set(u*.44,1.18,0),d});if(i==="hanbok"){const u=ye(new Wt(.3,.55,.62,16),t.bottom,0,.62,0);n.add(u);const d=ye(new Bt(.08,.34,.05),t.accent,.1,.98,.37);d.rotation.z=.25,n.add(d);const f=["#ef4444","#f59e0b","#22c55e","#3b82f6","#a855f7"];a.forEach(M=>{f.forEach((x,L)=>M.add(ye(new Wt(.112,.112,.055,10),x,0,-.08-L*.055,0)))});const m=ye(new Se(on,22,18),t.skin),_=ye(new Se(on+.03,22,14,0,Math.PI*2,0,Math.PI*.55),t.hair);_.rotation.x=-.25;const g=ye(new Se(on+.035,18,8,-Math.PI*.42,Math.PI*.84,Math.PI*.18,Math.PI*.18),t.hair),p=ye(new cs(.1,.4,4,8),t.hair,0,-.35,-.55);p.rotation.x=.4;const y=ye(new Bt(.22,.1,.04),t.accent,0,-.62,-.66);s.add(m,_,g,p,y),au(s)}else if(i==="robot"){const u=ye(new Wt(.38,.38,.12,16),t.accent,0,.88,0),d=ye(new Bt(.5,.45,.24),t.accent,0,1.05,-.42);n.add(u,d);const f=ye(new Se(on,22,18),t.skin),m=ye(new Se(on-.04,22,12,-Math.PI/2.4,Math.PI/1.2,Math.PI/3.4,Math.PI/3),t.hair);m.position.z=.08;const _=_f("#a5b4fc",{emissive:"#818cf8",emissiveIntensity:.9});for(const y of[-1,1]){const M=new ue(new Se(.09,10,8),_);M.position.set(y*.2,.04,on-.02),M.scale.set(1,1.3,.5),s.add(M)}const g=ye(new Wt(.03,.03,.4,6),"#71717a",0,on+.15,0),p=ye(new Se(.1,10,8),t.accent,0,on+.38,0,{emissive:t.accent,emissiveIntensity:.6});p.name="bulb";for(const y of[-1,1])s.add(ye(new Wt(.12,.12,.1,12).rotateZ(Math.PI/2),t.accent,y*(on+.02),0,0));s.add(f,m,g,p)}else{const u=ye(new Wt(.38,.4,.42,14),t.bottom,0,1,0),d=ye(new Bt(.46,.36,.3),"#b45309",0,1.02,-.44),f=ye(new Bt(.06,.8,.06),"#78350f",.1,1.05,.36);f.rotation.z=.6;const m=ye(new qi(.28,.07,6,12,Math.PI*1.2),t.skin,0,.75,-.42);m.rotation.y=Math.PI/2,m.name="tail",n.add(u,d,f,m);const _=ye(new Se(on,22,18),t.skin);_.scale.set(1.06,.95,1);const g=ye(new Se(.2,12,10),"#ffffff",0,-.16,on-.12);g.scale.set(1.3,.8,.8);const p=ye(new Se(.05,8,6),"#f472b6",0,-.09,on+.02);for(const x of[-1,1]){const L=ye(new Un(.18,.32,4),t.skin,x*.36,on-.02,0);L.rotation.z=-x*.35;const v=ye(new Un(.1,.2,4),"#fda4af",x*.36,on-.04,.07);v.rotation.z=-x*.35,s.add(L,v)}const y=ye(new Se(on+.03,20,10,0,Math.PI*2,0,Math.PI*.32),t.top),M=ye(new Wt(.34,.34,.04,16,1,!1,-Math.PI/2,Math.PI),t.top,0,.44,.32);s.add(_,g,p,y,M),au(s,"#1f1a17","#fecdd3")}n.add(s),e.head=s;const c=new kt;c.add(n,...o,...a),e.add(c);const l=s.getObjectByName("bulb"),h=n.getObjectByName("tail");return e.animate=(u,d)=>{const f=Math.min(1,d.speed/9),m=7+d.speed*.5;let _=d.grounded?Math.sin(u*m)*.75*f:.4,g=-_*.8,p=_*.8,y=0,M=0,x=d.grounded?Math.abs(Math.sin(u*m))*.1*f:0,L=0;d.riding?(_=0,o[0].rotation.x=o[1].rotation.x=-.25,g=p=-1.1,x=Math.sin(u*18)*.015*Math.min(1,d.speed/10)):(o[0].rotation.x=_,o[1].rotation.x=-_),d.emote===1&&d.speed<.5?(p=Math.PI*.95,M=-.35+Math.sin(u*10)*.35):d.emote===2&&d.speed<.5?(L=u*5,g=Math.PI*.85+Math.sin(u*8)*.3,p=Math.PI*.85-Math.sin(u*8)*.3,x=Math.abs(Math.sin(u*8))*.25):d.speed<.3&&d.grounded&&!d.riding&&(s.rotation.y=Math.sin(u*.7)*.35,x=Math.sin(u*2.2)*.025),(d.speed>=.3||d.emote)&&(s.rotation.y*=.85),a[0].rotation.x=g,a[1].rotation.x=p,a[0].rotation.z=y,a[1].rotation.z=M,n.position.y=x,c.rotation.y=L,s.rotation.z=d.grounded?Math.sin(u*m*.5)*.05*f:0;const v=d.landed<.18?Math.sin(d.landed/.18*Math.PI)*.22:0,P=d.grounded?0:.08;e.scale.set(1+v*.6,1-v+P,1+v*.6),l&&l.scale.setScalar(1+Math.sin(u*5)*.15),h&&(h.rotation.z=Math.sin(u*3)*.3)},e}const ai={max:30,accel:20,brake:42,drag:1.4,turn:2.3,radius:1.05,maxSlope:.9,reach:3.2};function Bv(i,t,e,n=0){return{id:i,x:t,z:e,y:be(t,e),heading:n,speed:0,bumped:!1}}function kv(i,t,e,n){const s={...i,bumped:!1},r=Math.max(-1,Math.min(1,t.throttle));r>0?s.speed=s.speed<0?qa(s.speed,0,ai.brake*e):Math.min(ai.max,s.speed+ai.accel*r*e):r<0?s.speed=s.speed>0?qa(s.speed,0,ai.brake*e):Math.max(-7,s.speed+ai.accel*.6*r*e):s.speed=qa(s.speed,0,(ai.drag+Math.abs(s.speed)*.05)*e*4);const o=Math.min(1,Math.abs(s.speed)/6)*Math.sign(s.speed);s.heading-=Math.max(-1,Math.min(1,t.steer))*ai.turn*o*e;const a=Math.sin(s.heading)*s.speed*e,c=Math.cos(s.heading)*s.speed*e,l=(h,u)=>{if(Hr(h,u,n,ai.radius))return!1;const d=Math.hypot(h-s.x,u-s.z),f=be(h,u)-be(s.x,s.z);return!(d>0&&f/d>ai.maxSlope)};return(a!==0||c!==0)&&(l(s.x+a,s.z+c)?(s.x+=a,s.z+=c):Math.abs(a)>Math.abs(c)*.35&&l(s.x+a,s.z)?(s.x+=a,s.speed*=.9):Math.abs(c)>Math.abs(a)*.35&&l(s.x,s.z+c)?(s.z+=c,s.speed*=.9):(s.speed*=-.25,s.bumped=!0)),s.y=be(s.x,s.z),s}function qa(i,t,e){return i>t?Math.max(t,i-e):Math.min(t,i+e)}function Hv(i,t,e,n=ai.reach){let s=null,r=n;for(const o of i){const a=Math.hypot(o.x-t,o.z-e);a<r&&(s=o,r=a)}return s}function Vv(i,t){const e=Math.cos(i.heading),n=-Math.sin(i.heading);return[[i.x+e*1.8,i.z+n*1.8],[i.x-e*1.8,i.z-n*1.8],[i.x-Math.sin(i.heading)*2.2,i.z-Math.cos(i.heading)*2.2]].find(([r,o])=>!Hr(r,o,t))??[i.x,i.z]}const Gv=[[-7,30,0],[-64,44,Math.PI/2],[44,-26,-Math.PI/2],[-10,560,Math.PI]],Pr=30,Wv=1.7;function Xv(i,t,e=20261218){const n=Jo(e+101),s=[];for(let c=0;c<6;c++){const l=c/6*Math.PI*2+.3;s.push([Math.cos(l)*(hi-3),Math.sin(l)*(hi-3)])}for(const c of Pe){const[l,h]=c.door;s.push([l*.55,h*.55])}for(const c of[120,220,330])s.push([2.5,c]);for(const c of[.3,.55,.8])s.push([0,Gt.z0+(Gt.z1-Gt.z0)*c]);const r=Pe.find(c=>c.key==="map");s.push([r.door[0]-6,r.door[1]+6]);for(const c of i.lanes)for(const l of[.2,.5,.85])s.push([c.a[0]+(c.b[0]-c.a[0])*l+1.5,c.a[1]+(c.b[1]-c.a[1])*l+1.5]);s.push([Ke.x-6,Ke.z-2]),s.push([i.yard.x-6,i.yard.z+6]);const o=[],a=(c,l)=>o.every(h=>Math.hypot(h.x-c,h.z-l)>6);for(const[c,l]of s){if(o.length>=Pr)break;for(let h=0;h<24;h++){const u=h===0?0:1+h*.4,d=n()*Math.PI*2,f=c+Math.cos(d)*u,m=l+Math.sin(d)*u;if(t(f,m)&&a(f,m)){o.push({x:f,z:m});break}}}for(let c=0;o.length<Pr&&c<4e3;c++){const l=c%3===0,h=n()*Math.PI*2,u=l?40+n()*100:150+n()*260,d=(l?bn.x:0)+Math.cos(h)*u,f=(l?bn.z:0)+Math.sin(h)*u;hf(d,f)>6&&t(d,f)&&a(d,f)&&o.push({x:d,z:f})}return o}function qv(i,t,e,n){const s=[];return i.forEach((r,o)=>{!t.has(o)&&Math.hypot(r.x-e,r.z-n)<Wv&&s.push(o)}),s}const cu=Pe.find(i=>i.key==="api"),lu=Pe.find(i=>i.key==="qa"),$v=Pe.find(i=>i.key==="map"),Yv=$v.door,xf=[[-120,20],[140,110],[-40,390],[88,640],[-70,718]],On=[{key:"delivery",emoji:"📦",title:"타일 배달",start:[cu.door[0]+9,cu.door[1]-2],brief:"타일 공장에서 지도 타일 상자를 받아 언덕 위 전망대까지 배달해요. 스쿠터를 타면 빨라요!",stars:[40,60],limit:90},{key:"errors",emoji:"🧩",title:"꼬인 도형 찾기",start:[lu.door[0]+9,lu.door[1]+1],brief:"섬 곳곳에 숨은 주황색 꼬인 도형 5개를 찾아 고쳐 주세요. 미니맵에 가장 가까운 곳이 보여요.",stars:[150,260]},{key:"lanterns",emoji:"🏮",title:"청사초롱 켜기",start:[6,546],brief:"해가 지면 한옥 마을에 청사초롱 8개를 켜 주세요. 등 가까이 가면 켜져요.",stars:[60,100]}],Zv=3,jv=2.6;function Kv(i,t){return{key:i,startedAt:t,done:new Set}}function vf(i,t){return i==="delivery"?[Yv]:i==="errors"?xf:t.lanterns.map(e=>[e.x,e.z])}function Jv(i,t){return t<=i.stars[0]?3:t<=i.stars[1]?2:1}function Qv(i,t,e,n,s){const r=On.find(l=>l.key===i.key),o=s-i.startedAt;if(r.limit&&o>r.limit)return{kind:"fail",key:i.key,reason:"시간이 다 됐어요"};const a=vf(i.key,t);let c=!1;return a.forEach(([l,h],u)=>{!i.done.has(u)&&Math.hypot(l-e,h-n)<(i.key==="delivery"?5:jv)&&(i.done.add(u),c=!0)}),i.done.size>=a.length?{kind:"success",key:i.key,seconds:o,stars:Jv(r,o)}:c?{kind:"progress",key:i.key,done:i.done.size,total:a.length}:null}function hu(i,t,e,n){let s=null,r=1/0;return vf(i.key,t).forEach((o,a)=>{if(i.done.has(a))return;const c=Math.hypot(o[0]-e,o[1]-n);c<r&&(s=o,r=c)}),s}function tM(i,t){return On.find(e=>Math.hypot(e.start[0]-i,e.start[1]-t)<Zv)??null}const di=360;function $a(i){const t=(i/di%1+1)%1,e=-Math.cos(t*Math.PI*2),n=Math.min(1,Math.max(0,(e+.15)/.75)),s=Math.min(1,Math.max(0,(.1-e)/.35)),r=Math.max(0,1-Math.abs(e-.05)/.3);return{phase:t,sun:n,night:s,dusk:r}}const eM=di*.36;function nM(i){const t=di*.8,n=Math.floor(i/di)*di+t;return n>i?n:n+di}function Yn(i,t={}){return new mn({color:i,...t})}function pn(i,t,e=!0){const n=new ue(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function iM(i="#4f46e5"){const t=new kt,e=Yn(i),n=Yn("#5eead4"),s=Yn("#27272a"),r=pn(new Bt(.7,.18,2),e);r.position.y=.42;const o=pn(new Bt(.6,.04,1.5),s);o.position.set(0,.53,-.1);const a=pn(new Wt(.42,.42,.5,12,1,!0,-Math.PI/2,Math.PI).rotateZ(Math.PI/2),e);a.position.set(0,.36,-.85);const c=new kt,l=pn(new Wt(.07,.08,1.4,8),e);l.position.y=.95,l.rotation.x=-.18;const h=pn(new Wt(.05,.05,1,8).rotateZ(Math.PI/2),s);h.position.set(0,1.62,.12);const u=Yn("#fff7d6",{emissive:"#fff2b3",emissiveIntensity:.2}),d=pn(new Se(.14,10,8),u,!1);d.position.set(0,1.25,.2);const f=pn(new Bt(.55,.35,.4),n);f.position.set(0,1.18,.4),c.add(l,h,d,f),c.position.z=.85;const m=new Wt(.3,.3,.2,14).rotateZ(Math.PI/2),_=[.85,-.85].map(p=>{const y=pn(m,s);y.position.set(0,.3,p);const M=pn(new Wt(.12,.12,.22,8).rotateZ(Math.PI/2),n);return y.add(M),y});c.add(_[0]),_[0].position.set(0,.3,0),t.add(r,o,a,c,_[1]);const g=new Gr(new rr({map:Tl(),color:"#fff1b8",transparent:!0,opacity:0,depthWrite:!1,blending:Ir}));return g.scale.setScalar(2.4),g.position.set(0,1.25,1.2),t.add(g),t.setSpeed=(p,y)=>{for(const M of _)M.rotation.x+=p*.05;c.rotation.y=-y*.35,t.rotation.z=-y*Math.min(1,Math.abs(p)/20)*.12},t.setHeadlight=p=>{u.emissiveIntensity=.2+p*1.5,g.material.opacity=p*.9},t}function sM(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(54,50,6,64,64,64);e.addColorStop(0,"#fff3b0"),e.addColorStop(.6,"#f5c242"),e.addColorStop(1,"#b8860b"),t.fillStyle=e,t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle="#a16207",t.lineWidth=5,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.stroke(),t.lineWidth=4,t.strokeRect(46,46,36,36),t.clearRect(50,50,28,28);for(const[s,r]of[[64,28],[100,64],[64,100],[28,64]])t.fillStyle="#b07d10",t.fillRect(s-5,r-5,10,10);const n=new Hn(i);return n.colorSpace=Be,n}function rM(i){const t=sM(),e=new mn({map:t,alphaTest:.5,side:Je,emissive:"#7a5600",emissiveIntensity:.35}),n=new an(new Tn(1.1,1.1),e,i.length);n.castShadow=!0;const s=new _e,r=new Wi,o=new D,a=new D,c=new D(0,1,0),l=i.map(d=>be(d.x,d.z)),h=new Map;let u=0;return{mesh:n,update(d,f){const m=d-u;u=d,i.forEach((_,g)=>{let p=1,y=0;if(f.has(g)){const M=h.get(g);M===void 0||M<=0?p=0:(h.set(g,M-m),p=M/.35,y=(1-p)*2.2)}r.setFromAxisAngle(c,d*2.4+g),s.compose(o.set(_.x,l[g]+1.1+Math.sin(d*2+g)*.15+y,_.z),r,a.setScalar(p)),n.setMatrixAt(g,s)}),n.instanceMatrix.needsUpdate=!0},pop(d){h.set(d,.35)}}}function oM(){const i=new kt,t=[];for(const e of On){const n=be(...e.start),s=new ue(new jo(1.6,2.2,32).rotateX(-Math.PI/2),new pi({color:"#facc15",transparent:!0,opacity:.85,depthWrite:!1}));s.position.set(e.start[0],n+.08,e.start[1]);const r=new Gr(new rr({map:aM(e.emoji),transparent:!0,depthWrite:!1}));r.scale.set(2.2,2.2,1),r.position.set(e.start[0],n+3.2,e.start[1]);const o=new ue(new Wt(1.6,1.6,6,20,1,!0),new pi({color:"#fde68a",transparent:!0,opacity:.18,side:Je,depthWrite:!1}));o.position.set(e.start[0],n+3,e.start[1]),s.add(o),o.position.set(0,3,0),i.add(s,r),t.push({key:e.key,ring:s,badge:r,y:n})}return i.update=(e,n)=>{for(const s of t){const r=n===null;s.ring.visible=s.badge.visible=r,s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.y=s.y+3.2+Math.sin(e*2)*.25}},i}function aM(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#facc15",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,64);const n=new Hn(t);return n.colorSpace=Be,n}function cM(){const i=new kt,t=new ue(new Un(.7,1.4,4).rotateX(Math.PI),new pi({color:"#facc15"})),e=new ue(new Wt(.5,.5,30,10,1,!0),new pi({color:"#fde047",transparent:!0,opacity:.22,side:Je,depthWrite:!1}));return e.position.y=15,i.add(t,e),i.place=(n,s,r,o)=>{if(i.visible=r,!r)return;const a=be(n,s);i.position.set(n,a+4+Math.sin(o*3)*.3,s),t.rotation.y=o*2,e.position.y=11},i}function lM(){const i=new kt,t=Yn("#f97316",{emissive:"#c2410c",emissiveIntensity:.5,flatShading:!0}),e=Yn("#4f46e5",{emissive:"#312e81",emissiveIntensity:.4}),n=xf.map(([s,r])=>{const o=be(s,r),a=pn(new Wt(.08,.1,1.4,6),Yn("#71717a"));a.position.set(s,o+.7,r);const c=pn(new ml(.45,.16,60,8,2,3),t);c.position.set(s,o+2,r);const l=pn(new Bt(.8,.8,.8),e);return l.position.set(s,o+2,r),l.visible=!1,i.add(a,c,l),{knot:c,cube:l,y:o}});return i.update=(s,r,o)=>{n.forEach((a,c)=>{const l=r.has(c);a.knot.visible=!l,a.cube.visible=l,a.knot.rotation.set(s*1.7+c,s*2.3,0);const h=o&&!l?1.25+Math.sin(s*6)*.12:1;a.knot.scale.setScalar(h),a.cube.rotation.y=s*.8,a.knot.position.y=a.y+2+Math.sin(s*2+c)*.15})},i}function hM(){const i=new kt,t=pn(new Bt(.75,.55,.75),Yn("#d6a565")),e=pn(new Bt(.77,.08,.2),Yn("#4f46e5"));e.position.y=.24;const n=pn(new Bt(.5,.06,.5),Yn("#a5b4fc"));return n.position.y=.31,i.add(t,e,n),i}function uM(){const i=new kt,t=Tl(),e=[],n=[];for(let s=60;s<Gt.z0-4;s+=34)for(const r of[-1,1]){const o=r*8.2,a=be(o,s),c=pn(new Wt(.09,.12,4,6),Yn("#3f3f46"));c.position.set(o,a+2,s);const l=Yn("#fef3c7",{emissive:"#ffd27a",emissiveIntensity:0});e.push(l);const h=pn(new Se(.32,10,8),l,!1);h.position.set(o,a+4.1,s);const u=new Gr(new rr({map:t,color:"#ffd27a",transparent:!0,opacity:0,depthWrite:!1,blending:Ir}));u.scale.setScalar(5),u.position.copy(h.position),n.push(u),i.add(c,h,u)}return i.setNight=s=>{e.forEach(r=>r.emissiveIntensity=s*1.8),n.forEach(r=>r.material.opacity=s*.75)},i}const fM=[dn.x,412],dM=[dn.x,dn.z1+5],Oi=[[-12,589],[-7,580],[8,580],[9,599],[-2,600]],Yc=[-9,594.5],Mf=[-22,768],Ws=[62,784],pM=[Gt.x,470],qo=[0,586],Ys=[0,545],Xn=[{key:"sea",no:1,emoji:"🌊",title:"홍해를 건너다",motif:"출애굽기 14장",time:"any",start:[dn.x,394],intro:"앞은 바다, 뒤로는 쫓아오는 사람들. 바닷가 끝에서 지팡이를 높이 들어 보세요.",outro:"모두 마른 땅을 밟고 건넜어요. 뒤에서 바다가 다시 닫혀요.",steps:[{targets:[fM],reach:3,act:"🪄 지팡이 들기",hint:"바닷가 끝에서 지팡이를 들어요",effect:"sea-open"},{targets:[dM],reach:4,hint:"갈라진 바닷길로 건너편 마을까지",effect:"sea-close"}]},{key:"bread",no:2,emoji:"🍞",title:"오병이어",motif:"요한복음 6장",time:"any",start:[-6,584],intro:"마당에 배고픈 이웃이 가득해요. 꼬마 별이가 도시락을 내밀어요. 떡 다섯 개와 물고기 두 마리.",outro:"모두 배불리 먹고도 열두 바구니가 남았어요.",steps:[{targets:Oi,reach:2.6,act:"🍞 나누기",hint:"돗자리마다 떡과 물고기를 나눠요",each:"share"},{targets:[Yc],reach:3,act:"🧺 남은 것 모으기",hint:"별이에게 돌아가 남은 것을 모아요",effect:"baskets"}]},{key:"sheep",no:3,emoji:"🐑",title:"잃은 양 한 마리",motif:"누가복음 15장",time:"night",start:[-7,744],intro:"우리에 양이 아흔아홉 마리. 한 마리가 보이지 않아요. 등불을 들고 울음소리를 따라가 보세요.",outro:"한 마리를 찾았어요. 온 마을이 함께 기뻐해요.",steps:[{targets:[Ws],reach:3,hidden:!0,hint:"메에 소리가 커지는 쪽으로",effect:"carry"},{targets:[Mf],reach:4.5,hint:"양을 안고 우리로 돌아가요",effect:"fold"}]},{key:"home",no:4,emoji:"🏮",title:"돌아온 아들",motif:"누가복음 15장",time:"before-dawn",start:[-3,300],intro:"멀리 떠났던 아들이 집으로 돌아가요. 무슨 말을 해야 할지 몰라 걸음이 무거워요.",outro:"아버지는 아무것도 묻지 않고 잔치를 열었어요.",steps:[{targets:[pM],reach:6,hint:"돌다리를 건너 집으로",effect:"father-run"},{targets:["father"],reach:2.6,hint:"아버지가 달려와요",effect:"embrace"},{targets:[qo],reach:4,hint:"아버지와 함께 마당으로",effect:"feast"}]}],mM=3;function si(i){return Xn.find(t=>t.key===i)}function Zc(i,t){const e=Xn.findIndex(n=>n.key===i);return Xn.slice(0,e).every(n=>t.includes(n.key))}function gM(i){var t;return((t=Xn.find(e=>!i.includes(e.key)))==null?void 0:t.key)??null}function _M(i,t,e){return Xn.find(n=>Zc(n.key,e)&&Math.hypot(n.start[0]-i,n.start[1]-t)<mM)??null}function xM(i,t){return{key:i,startedAt:t,step:0,done:new Set}}function Lr(i){return si(i.key).steps[i.step]}function vM(i,t,e,n,s){const r=si(i.key),o=r.steps[i.step];if(o.act&&!s.act)return null;let a=!1;if(o.targets.forEach((h,u)=>{if(a&&o.act||i.done.has(u))return;const d=h==="father"?s.father:h;d&&Math.hypot(d[0]-t,d[1]-e)<o.reach&&(i.done.add(u),a=!0)}),!a)return null;const c=o.targets.length;if(i.done.size<c)return{kind:"step",key:i.key,step:i.step,effect:o.each,done:i.done.size,total:c};if(i.step===r.steps.length-1)return{kind:"done",key:i.key,seconds:n-i.startedAt,effect:o.effect??o.each};const l={kind:"step",key:i.key,step:i.step,effect:o.effect??o.each,done:c,total:c};return i.step+=1,i.done=new Set,l}function uu(i,t,e){const n=Lr(i);let s=null,r=1/0;return n.targets.forEach((o,a)=>{if(i.done.has(a)||o==="father")return;const c=t===void 0||e===void 0?a:Math.hypot(o[0]-t,o[1]-e);c<r&&(s=o,r=c)}),s}function MM(i,t,e){const n=Lr(i);return n.act&&n.targets.some((r,o)=>!i.done.has(o)&&r!=="father"&&Math.hypot(r[0]-t,r[1]-e)<n.reach)?n.act:null}function fu(i){return Math.min(1,Math.max(0,1-i/120))}const yM=11;function du(i,t,e,n=yM){const s=t[0]-i[0],r=t[1]-i[1],o=Math.hypot(s,r),a=1.6;if(o<=a)return i;const c=Math.min(o-a,n*e);return[i[0]+s/o*c,i[1]+r/o*c]}function pu(i,t,e){const s=Math.floor(i/e)*e+t*e;return s>i?s:s+e}function Fe(i,t={}){return new mn({color:i,...t})}function Ie(i,t,e=!0){const n=new ue(i,t);return n.castShadow=e,n.receiveShadow=!0,n}const SM=i=>i*i*(3-2*i);function EM(){const i=new kt,t=dn.z1-dn.z0+8,e=(dn.z0+dn.z1)/2,n=Ie(new Tn(dn.half*2+1.5,t).rotateX(-Math.PI/2),Fe("#cdb98f"),!1);n.position.set(dn.x,lf+.02,e);for(let f=0;f<18;f++){const m=Ie(new Tn(dn.half*2,.5).rotateX(-Math.PI/2),Fe("#b59f74"),!1);m.position.set(0,.01,-t/2+(f+.5)*(t/18)),n.add(m)}const s=7,r=new Xo({color:"#1f6fae",transparent:!0,opacity:.82,shininess:90,specular:"#bfe6ff"}),o=new Xo({color:"#4fa3d9",transparent:!0,opacity:.85,shininess:60}),a=[-1,1].map(f=>{const m=new kt,_=Ie(new Bt(3,s,t).translate(0,s/2,0),r,!1),g=Ie(new Bt(3.1,.25,t).translate(0,s,0),o,!1),p=Ie(new Bt(.35,.4,t).translate(-f*1.45,s+.05,0),Fe("#f0f9ff"),!1);return m.add(p),m.add(_,g),m.position.set(dn.x+f*(dn.half+1.6),fs,e),m}),c=Fe("#f59e0b"),l=Array.from({length:12},(f,m)=>{const _=Ie(new Un(.35,1.1,6).rotateX(Math.PI/2),m%3?c:Fe("#f472b6"),!1);return a[m%2].add(_),{f:_,z:-t/2+m*37%100/100*t,y:1.5+m%4*1.2,speed:2+m%5}});i.add(n,...a);let h=0,u=0;const d=()=>{const f=SM(u);for(const m of a)m.scale.y=Math.max(.001,f);n.scale.x=Math.max(.001,f),i.visible=u>.002};return d(),i.setOpen=f=>h=f?1:0,i.update=(f,m)=>{if(u!==h&&(u=h>u?Math.min(1,u+m/2.4):Math.max(0,u-m/1.6),d()),!!i.visible)for(const _ of l)_.z+=_.speed*m,_.z>t/2&&(_.z=-t/2),_.f.position.set(Math.sin(f+_.y)*.6,_.y,_.z)},i}function yf(){const i=new kt,t=Ie(new Wt(.42,.3,.4,12,1,!0),Fe("#a16207",{side:Je}));t.position.y=.2;const e=Ie(new qi(.42,.05,6,16).rotateX(Math.PI/2),Fe("#854d0e"));e.position.y=.4;const n=Ie(new Se(.36,10,6,0,Math.PI*2,0,Math.PI/2),Fe("#fef3c7"));return n.position.y=.3,n.scale.y=.5,i.add(t,e,n),i}function bM(){const i=yf();return i.scale.setScalar(.8),i}function wM(){const i=new kt,t=[],e=[];Oi.forEach(([r,o],a)=>{const c=be(r,o),l=Ie(new Bt(3.4,.06,2.4),Fe("#e3cf98"));l.position.set(r,c+.03,o);const h=Ie(new Bt(3.5,.05,2.5),Fe("#b45309"),!1);h.position.set(r,c+.01,o),i.add(h,l);for(const g of[-1,1]){const p=$c[(a*2+(g>0?1:0))%$c.length],y=Cr(p.kind,p.palette);y.scale.setScalar(.85),y.position.set(r+g*1.05,c-.25,o),y.rotation.y=g>0?-Math.PI/2:Math.PI/2,i.add(y),e.push({c:y,i:a})}const u=new kt,d=Ie(new Wt(.45,.45,.06,14),Fe("#fafaf9")),f=Ie(new Bt(.5,.16,.3),Fe("#f5f5f4"));f.position.y=.11;const m=Ie(new Wt(.4,.4,.05,14),Fe("#e7e5e4"));m.position.set(.7,0,.2);const _=Ie(new Un(.15,.6,6).rotateZ(Math.PI/2),Fe("#d97706"));_.position.set(.7,.1,.2),u.add(d,f,m,_),u.position.set(r-.2,c+.08,o),u.visible=!1,i.add(u),t.push(u)});const n=new kt;for(let r=0;r<12;r++){const o=Math.PI*.15+r/11*Math.PI*.7,a=yf(),c=Yc[0]-3.2*Math.cos(o)-1.5,l=Yc[1]-3.2*Math.sin(o)+1.5;a.position.set(c,be(c,l),l),n.add(a)}n.visible=!1,i.add(n);const s=new Set;return i.setShared=(r,o)=>{t[r].visible=o,o?s.add(r):s.delete(r)},i.setBaskets=r=>n.visible=r,i.update=r=>{e.forEach(({c:o,i:a},c)=>o.animate(r+c*.9,{speed:0,grounded:!0,emote:s.has(a)&&Math.sin(r*.7+c)>.6?1:0,riding:!1,landed:9}))},i}function mu(){const i=new kt,t=Fe("#f5f5f4"),e=Fe("#3f3f46");for(const[s,r,o,a]of[[0,.75,0,.55],[.3,.8,.3,.38],[-.3,.8,.3,.38],[.28,.78,-.32,.38],[-.28,.78,-.32,.38],[0,1.08,0,.4]]){const c=Ie(new Se(a,10,8),t);c.position.set(s,r,o),i.add(c)}const n=Ie(new Se(.26,10,8),e);n.position.set(0,.95,.62),n.scale.set(.9,1,1.2);for(const s of[-1,1]){const r=Ie(new Se(.1,6,4),e);r.position.set(s*.24,1.02,.56),r.scale.set(1.6,.6,.8),i.add(r)}for(const[s,r]of[[.25,.3],[-.25,.3],[.25,-.3],[-.25,-.3]]){const o=Ie(new Wt(.07,.07,.45,6),e);o.position.set(s,.22,r),i.add(o)}return i.add(n),i}function TM(){const i=new kt,[t,e]=Mf,n=be(t,e),s=Fe("#8b5e34"),r=6.5;for(let c=0;c<18;c++){const l=c/18*Math.PI*2;if(c===16)continue;const h=t+Math.cos(l)*r,u=e+Math.sin(l)*r,d=Ie(new Wt(.12,.14,1.4,6),s);if(d.position.set(h,be(h,u)+.7,u),i.add(d),c===15)continue;const f=(c+1)%18/18*Math.PI*2,m=t+Math.cos(f)*r,_=e+Math.sin(f)*r;for(const g of[.55,1.05]){const p=Ie(new Bt(.08,.1,Math.hypot(m-h,_-u)),s);p.position.set((h+m)/2,(be(h,u)+be(m,_))/2+g,(u+_)/2),p.lookAt(m,p.position.y,_),i.add(p)}}const o=[];for(let c=0;c<14;c++){const l=mu(),h=c*2.4,u=1.2+c%4*1.1;l.position.set(t+Math.cos(h)*u,n,e+Math.sin(h)*u),l.rotation.y=h*1.7,l.scale.setScalar(.85+c%3*.08),i.add(l),o.push(l)}const a=mu();return i.add(a),i.lost=a,i.setLostAt=c=>{a.parent!==i&&i.add(a),a.scale.setScalar(1),a.rotation.set(0,c==="hill"?2.2:.4,0);const[l,h]=c==="hill"?Ws:[t+2.2,e-1.5];a.position.set(l,be(l,h),h)},i.setLostAt("hill"),i.update=c=>{o.forEach((l,h)=>{l.position.y=n+Math.max(0,Math.sin(c*2+h))*.05,l.children[l.children.length-1].position.y=.95-Math.max(0,Math.sin(c*.8+h*1.3))*.35}),a.parent===i&&(a.rotation.z=Math.sin(c*6)*.04)},i}function AM(){const i=new kt,t=Ie(new Wt(.03,.03,.9,5),Fe("#6b4a32"),!1);t.rotation.z=Math.PI/2.6,t.position.set(.25,.3,0);const e=Ie(new Wt(.2,.2,.4,10),Fe("#ef4444",{emissive:"#fb923c",emissiveIntensity:1.2}),!1);e.position.set(.6,.05,0);const n=Ie(new Wt(.205,.205,.12,10),Fe("#2563eb",{emissive:"#1d4ed8",emissiveIntensity:.6}),!1);return n.position.set(.6,.18,0),i.add(t,e,n),i}function RM(){const i=Cr("hanbok",{top:"#f8fafc",bottom:"#e2e8f0",accent:"#78716c",skin:"#f3d2b5",hair:"#a8a29e"}),t=new kt,e=new mn({color:"#18181b",transparent:!0,opacity:.88}),n=new ue(new Wt(1,1,.03,24),e);n.position.y=.36;const s=new ue(new Wt(.3,.36,.55,16),e);return s.position.y=.66,t.add(n,s),i.head.add(t),i.position.set(Ys[0],be(...Ys),Ys[1]),i.rotation.y=Math.PI,i}function CM(){const i=new kt,[t,e]=qo,n=be(t,e),s=Ie(new Bt(7,.18,2),Fe("#9a3412"));s.position.set(t,n+.55,e+4),i.add(s);for(const[a,c]of[[-3.2,-.8],[3.2,-.8],[-3.2,.8],[3.2,.8]]){const l=Ie(new Bt(.2,.5,.2),Fe("#7c2d12"));l.position.set(t+a,n+.25,e+4+c),i.add(l)}const r=["#fef3c7","#fecaca","#bbf7d0","#fde68a","#e0e7ff","#fed7aa"];for(let a=0;a<12;a++){const c=Ie(new Se(.28,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),Fe("#fafaf9",{side:Je}));c.position.set(t-3+a%6*1.2,n+.92,e+4+(a<6?-.45:.45));const l=Ie(new Se(.22,8,6),Fe(r[a%r.length]));l.scale.y=.45,l.position.copy(c.position).add(new D(0,-.04,0)),i.add(c,l)}const o=Ie(new Wt(.02,.02,9,4).rotateZ(Math.PI/2),Fe("#57534e"),!1);o.position.set(t,n+3.6,e+4),i.add(o);for(let a=0;a<7;a++){const c=Ie(new Se(.25,10,8),Fe("#dc2626",{emissive:"#f97316",emissiveIntensity:1}),!1);c.scale.y=1.3,c.position.set(t-3.6+a*1.2,n+3.25,e+4),i.add(c)}return i.visible=!1,i}function PM(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#7c3aed",e.beginPath(),e.arc(64,60,54,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=8,e.stroke(),e.font='64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,64,64);const n=new Hn(t);return n.colorSpace=Be,n}function LM(){const i=new kt,t=Xn.map(e=>{const n=be(...e.start),s=new ue(new jo(1.6,2.2,32).rotateX(-Math.PI/2),new pi({color:"#a78bfa",transparent:!0,opacity:.9,depthWrite:!1}));s.position.set(e.start[0],n+.08,e.start[1]);const r=new ue(new Wt(1.6,1.6,8,20,1,!0),new pi({color:"#c4b5fd",transparent:!0,opacity:.2,side:Je,depthWrite:!1}));r.position.y=4,s.add(r);const o=new Gr(new rr({map:PM(e.emoji),transparent:!0,depthWrite:!1}));return o.scale.set(2.4,2.4,1),i.add(s,o),{key:e.key,ring:s,badge:o,x:e.start[0],z:e.start[1],y:n}});return i.update=(e,n)=>{for(const s of t){const r=n.has(s.key);s.ring.visible=s.badge.visible=r,r&&(s.ring.scale.setScalar(1+Math.sin(e*3)*.06),s.badge.position.set(s.x,s.y+3.4+Math.sin(e*2)*.25,s.z))}},i}const wt=i=>document.getElementById(i),Ya=matchMedia("(prefers-reduced-motion: reduce)").matches,ks=matchMedia("(pointer: coarse)").matches,zs=ks||Math.min(innerWidth,innerHeight)<600,zo=wt("d-menu");document.addEventListener("click",i=>{zo.open&&!zo.contains(i.target)&&(zo.open=!1)});function IM(){try{const i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}IM()?DM():(wt("intro").hidden=!0,wt("nogl").hidden=!1);function Os(i,t){try{const e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function Bs(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function DM(){const i=wt("world"),t=new Tx({canvas:i,antialias:!zs,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,zs?1.25:1.75)),t.shadowMap.enabled=!zs,t.shadowMap.type=_u,t.outputColorSpace=Be;const e=kx(),n=gv(),s=Math.min(8,t.capabilities.getMaxAnisotropy()),r=dv(e,{anisotropy:s,lowPower:zs}),{scene:o,ground:a,sun:c,hemi:l,sea:h}=r,u=zv(n,{anisotropy:s,lowPower:zs});o.add(u.group);const d=uM();o.add(d);const f=[a,u.ground,u.group.getObjectByName("bridge-deck")],m=new $x(xv(e,n)),_=new Wn(55,1,.3,2e3),g="duduri97-world-visited",p="duduri97-world-char",y="duduri97-world-coins",M="duduri97-world-missions",x=new URLSearchParams(location.hash.slice(1)).get("at"),L=Pe.find(b=>b.key===x);let v=Po(...L?L.door:Nx),P=0,U=.36,T=ks?17:15,S=null,I=[],k=null,H=!1,X=0,Z=!1,q=!1,Q=null,W=Os(p,"hanbok");W in gf||(W="hanbok");let mt=0,Mt=0,Lt=-1,ee=!0;const Kt=new Set,K={x:0,y:0},ct=new Set(Os(g,[]));let Ut=ct.size>=Pe.length;const pt=new Set(Os(y,[])),Nt=Os(M,{});let gt=null,Rt=0,re=eM,st=null,rt=Ga(v.x,v.z),C=-10;const Vt="duduri97-world-mode",ut="duduri97-world-story";let _t=Os(Vt,"tour")==="story"?"story":"tour";const tt=Os(ut,[]).filter(b=>Xn.some(R=>R.key===b));let nt=null,lt=[...Ys],A="wait",E=0,O=Cr(W);o.add(O);const j=hM();j.visible=!1;function et(b){W=b,Bs(p,b),o.remove(O),O=Cr(b),o.add(O),O.add(j,Y),document.querySelectorAll(".pick-item").forEach(R=>R.setAttribute("aria-checked",String(R.dataset.char===b)))}O.add(j),j.position.set(0,1.25,-.62);const Y=new kt;O.add(Y);const Ot=bM();Ot.position.set(.55,.55,.25);const xt=AM();xt.position.set(.35,.85,.2);const At=EM(),Jt=wM(),it=TM(),Ct=RM(),$t=CM(),Qt=LM();o.add(At,Jt,it,Ct,$t,Qt),tt.includes("bread")&&(Oi.forEach((b,R)=>Jt.setShared(R,!0)),Jt.setBaskets(!0)),tt.includes("sheep")&&it.setLostAt("fold"),tt.includes("home")&&($t.visible=!0,A="feast");const Ft=rs.map(b=>{const R=$c[b.look],B=Cr(R.kind,R.palette);return B.position.set(b.x,be(b.x,b.z),b.z),B.rotation.y=b.heading,o.add(B),B}),de=rs.map(b=>{const R=document.createElement("div");return R.className="lm-label npc",R.innerHTML=`<b>💬</b>${b.name}`,wt("labels").appendChild(R),R});let Ht=null,pe=Gv.map(([b,R,B],ht)=>Bv(ht,b,R,B));const N=pe.map((b,R)=>{const B=iM(["#4f46e5","#0d9488","#e11d48","#d97706"][R%4]);return o.add(B),B});let ot=null,$=0;const J=Xv(n,(b,R)=>!Hr(b,R,m)),Tt=rM(J);o.add(Tt.mesh);const Et=oM();o.add(Et);const ie=lM();o.add(ie);const ze=cM();o.add(ze),Nt.lanterns&&n.lanterns.forEach((b,R)=>u.setLantern(R,!0));const en=Pe.map(b=>{const R=document.createElement("div");return R.className="lm-label",R.innerHTML=`<b>${b.no}</b>${b.place} <small>${b.name}</small>`,wt("labels").appendChild(R),R});function le(){if(wt("quest-count").textContent=`${ct.size}/${Pe.length}`,wt("quest-list").innerHTML=Pe.map(b=>`<li class="${ct.has(b.key)?"done":""}"><button type="button" data-go="${b.key}"><span class="n">${ct.has(b.key)?"✓":b.no}</span>${b.emoji} ${b.place}<span class="go">${ct.has(b.key)?"봤어요":"가기 →"}</span></button></li>`).join(""),en.forEach((b,R)=>b.classList.toggle("done",ct.has(Pe[R].key))),wt("mode-switch").textContent=_t==="story"?"🗺️ 미니 미션":"📖 이야기 여정",_t==="story")wt("side-title").textContent="📖 이야기 여정",wt("side-count").textContent=`${tt.length}/${Xn.length}`,wt("side-list").innerHTML=Xn.map(b=>{const R=(nt==null?void 0:nt.key)===b.key,B=tt.includes(b.key),ht=Zc(b.key,tt),Pt=R?"진행 중":B?b.motif:ht?"시작점 →":"🔒";return`<li class="story ${R?"now":""} ${B?"done":""} ${ht?"":"locked"}"><button type="button" data-chapter="${b.key}" ${ht?"":"disabled"}>${B?"✓":b.emoji} ${b.no}장 ${b.title}<span class="stars">${Pt}</span></button></li>`}).join("");else{const b=On.filter(R=>Nt[R.key]).length;wt("side-title").textContent="미니 미션",wt("side-count").textContent=`${b}/${On.length}`,wt("side-list").innerHTML=On.map(R=>{const B=(gt==null?void 0:gt.key)===R.key,ht=Nt[R.key]?"★".repeat(Nt[R.key])+"☆".repeat(3-Nt[R.key]):"";return`<li class="${B?"now":""}"><button type="button" data-mission="${R.key}">${R.emoji} ${R.title}<span class="stars">${B?"진행 중":ht||"시작점 →"}</span></button></li>`}).join("")}wt("coin-count").textContent=`🪙 ${pt.size}/${Pr}`}wt("quest-list").addEventListener("click",b=>{const R=b.target.closest("button[data-go]");R&&Kn(R.dataset.go)}),wt("side-list").addEventListener("click",b=>{const R=b.target.closest("button[data-chapter]");if(R&&!nt){const Pt=si(R.dataset.chapter);gi(Pt.start[0],Pt.start[1],`${Pt.emoji} ${Pt.no}장 ${Pt.title}`);return}const B=b.target.closest("button[data-mission]");if(!B||gt)return;const ht=On.find(Pt=>Pt.key===B.dataset.mission);gi(ht.start[0],ht.start[1],`${ht.emoji} ${ht.title}`)});function An(b){b!==_t&&(gt&&V(),nt&&Dt(!1),_t=b,Bs(Vt,b),document.querySelectorAll(".mode-item").forEach(R=>R.setAttribute("aria-checked",String(R.dataset.mode===b))),k=null,b==="story"&&Nn(),le())}function Nn(){const b=gM(tt);if(!b)return;const R=si(b);k={x:R.start[0],z:R.start[1],label:`${R.emoji} ${R.no}장 ${R.title}`}}wt("mode-switch").addEventListener("click",()=>{An(_t==="story"?"tour":"story"),wt("intro").hidden&&(_t==="story"?nn("story","이야기 여정","📖 네 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요."):Qe("🗺️ 미니 미션으로 바꿨어요",1500),i.focus())}),wt("quest").addEventListener("click",b=>{innerWidth<=760&&!b.target.closest("button")&&wt("quest").classList.toggle("open")});function $i(b,R){return ru(v.x,v.z,b,R)}function qr(b,R){return Pi(b,R)>0||R>60}function Kn(b){const R=Pe.find(B=>B.key===b);R&&(ot!==null&&Li(),I=qr(v.x,v.z)?[...ru(v.x,v.z,0,24),...nu(0,24,b)]:nu(v.x,v.z,b),S=I.shift()??null,k={x:R.door[0],z:R.door[1],label:`${R.emoji} ${R.place}`},H=!0,X=0,i.focus())}function gi(b,R,B){ot!==null&&Li(),I=$i(b,R),S=I.shift()??null,k={x:b,z:R,label:B},H=!0,X=0,i.focus()}function Qe(b,R=3500){const B=wt("toast");B.textContent=b,B.hidden=!1,clearTimeout(B._h),B._h=window.setTimeout(()=>B.hidden=!0,R)}let ar=0;function nn(b,R,B,ht="",Pt=2900){const at=wt("banner");at.className=`banner ${b}`,wt("banner-kicker").textContent=R,wt("banner-title").textContent=B,wt("banner-sub").textContent=ht,at.hidden=!0,at.offsetWidth,at.hidden=!1,clearTimeout(ar),ar=window.setTimeout(()=>at.hidden=!0,Pt)}function $r(b){var ht;const R=wt("card");if(!b){R.hidden=!0,R.innerHTML="";return}const B=b.href.includes("duduri97.github.io");R.innerHTML=`
      <div class="card-top"><span class="emoji" aria-hidden="true">${b.emoji}</span><div><span class="d-label">${b.no} · ${b.place}</span><h2>${b.name}</h2></div></div>
      <p>${b.line}</p>
      <span class="stat">${b.stat}</span>
      <div class="actions">
        <a class="btn-primary" href="${b.href}" target="_blank" rel="noreferrer" data-open>${B?"데모 열기 ↗":"저장소 열기 ↗"}</a>
        ${B?`<a class="btn-ghost" href="https://github.com/duduri97/${b.repo}" target="_blank" rel="noreferrer">GitHub</a>`:""}
      </div>
      ${ks?"":'<span class="hint"><kbd>Enter</kbd> 로 열기 · 계속 걸으면 닫혀요</span>'}`,R.hidden=!1,k&&Math.hypot(k.x-b.door[0],k.z-b.door[1])<2&&(k=null),ct.has(b.key)||(ct.add(b.key),Bs(g,[...ct]),le(),(ht=window.portalBeacon)==null||ht.trackAction(),!Ut&&ct.size>=Pe.length?(Ut=!0,Qe("🎉 프로젝트 5곳을 모두 둘러봤어요! 고마워요.",5e3)):Qe(`${b.emoji} ${b.place} 발견! (${ct.size}/${Pe.length})`,2200))}function ms(b){Ht={npc:b,line:0},wt("talk-name").textContent=b.name,wt("talk-line").textContent=b.lines[0],wt("talk").hidden=!1,wt("card").hidden=!0}function Yr(){if(Ht){if(Ht.line+=1,Ht.line>=Ht.npc.lines.length)return gs();wt("talk-line").textContent=Ht.npc.lines[Ht.line]}}function gs(){Ht=null,wt("talk").hidden=!0,Q&&(wt("card").hidden=!1)}function ea(b){ot=b.id,S=null,I=[],mt=0,v={...v,x:b.x,z:b.z,y:b.y,vy:0,grounded:!0,heading:b.heading},P=b.heading+Math.PI,Qe("🛴 스쿠터 탑승! W 가속 · S 브레이크 · A/D 방향 · H 경적",2600)}function Li(){if(ot===null)return;const b=pe[ot];pe[ot]={...b,speed:0};const[R,B]=Vv(b,m);v=Po(R,B),v.heading=b.heading,ot=null}function Zr(){if(Ht)return{label:"다음",run:Yr};if(nt){const b=ot===null?MM(nt,v.x,v.z):null;if(b)return{label:b,run:()=>He(!0)}}else if(_t==="story"&&!gt&&ot===null){const b=_M(v.x,v.z,tt);if(b)return{label:`${b.emoji} ${b.no}장 시작`,run:()=>It(b.key)}}if(!gt&&!nt&&_t==="tour"){const b=tM(v.x,v.z);if(b)return{label:`${b.emoji} ${b.title} 시작`,run:()=>F(b.key)}}if(ot===null){const b=_v(v.x,v.z);if(b)return{label:`💬 ${b.name}`,run:()=>ms(b)};const R=Hv(pe,v.x,v.z);return R?{label:"🛴 타기",run:()=>ea(R)}:null}return{label:"내리기",run:Li}}function cr(){var b;(b=Zr())==null||b.run()}let Ln=null;function jr(){try{Ln??(Ln=new AudioContext);const b=Ln.currentTime;for(const[R,B]of[[660,0],[880,.14]]){const ht=Ln.createOscillator(),Pt=Ln.createGain();ht.type="square",ht.frequency.value=R,Pt.gain.setValueAtTime(1e-4,b+B),Pt.gain.exponentialRampToValueAtTime(.05,b+B+.02),Pt.gain.exponentialRampToValueAtTime(1e-4,b+B+.12),ht.connect(Pt).connect(Ln.destination),ht.start(b+B),ht.stop(b+B+.13)}}catch{}Qe("빵빵! 🛴",900)}function w(b){ot===null&&(mt=b,Mt=Rt+(b===2?3.2:2))}function F(b){const R=On.find(B=>B.key===b);gt=Kv(b,Rt),k=null,S=null,I=[],b==="delivery"&&(j.visible=!0),b==="lanterns"&&(n.lanterns.forEach((B,ht)=>u.setLantern(ht,!1)),$a(re).night<.6&&(st=nM(re)+di*.06,Qe("🌇 해가 지는 중이에요…",2200))),nn("start","MISSION",`${R.emoji} ${R.title}`,R.brief),le(),G()}function V(){(gt==null?void 0:gt.key)==="delivery"&&(j.visible=!1),(gt==null?void 0:gt.key)==="lanterns"&&!Nt.lanterns&&n.lanterns.forEach((b,R)=>u.setLantern(R,!1)),(gt==null?void 0:gt.key)==="lanterns"&&Nt.lanterns&&n.lanterns.forEach((b,R)=>u.setLantern(R,!0)),gt=null,le(),G()}function G(){const b=wt("run");if(b.classList.toggle("story",!!nt),nt){const B=si(nt.key);b.hidden=!1,b.innerHTML=`<span>${B.emoji} ${B.no}장 ${B.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,wt("run-p").textContent=me(),wt("run-stop").addEventListener("click",()=>{Qe("이야기를 멈췄어요. 보라색 표시에서 다시 시작할 수 있어요.",2200),Dt(!1),i.focus()});return}if(!gt){b.hidden=!0,b.innerHTML="";return}const R=On.find(B=>B.key===gt.key);b.hidden=!1,b.innerHTML=`<span>${R.emoji} ${R.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`,wt("run-stop").addEventListener("click",()=>{Qe("미션을 멈췄어요.",1500),V(),i.focus()})}function z(){var se;if(!gt)return;const b=On.find(qt=>qt.key===gt.key),R=new Set(gt.done),B=Qv(gt,n,v.x,v.z,Rt),ht=Rt-gt.startedAt,Pt=wt("run-t");if(Pt){const qt=b.limit?Math.max(0,b.limit-ht):ht;Pt.textContent=`${Math.floor(qt/60)}:${String(Math.floor(qt%60)).padStart(2,"0")}`,Pt.classList.toggle("low",!!b.limit&&qt<15)}const at=wt("run-p");if(at&&(at.textContent=gt.key==="delivery"?"→ 전망대":`${gt.done.size}/${gt.key==="errors"?5:n.lanterns.length}`),gt.key==="lanterns")for(const qt of gt.done)R.has(qt)||u.setLantern(qt,!0);if(B)if(B.kind==="progress")Qe(gt.key==="errors"?`🧩 꼬인 도형을 고쳤어요 (${B.done}/${B.total})`:`🏮 청사초롱을 켰어요 (${B.done}/${B.total})`,1600);else if(B.kind==="success"){const qt=Nt[B.key]??0;Nt[B.key]=Math.max(qt,B.stars),Bs(M,Nt),nn("ok","MISSION CLEAR",`${"★".repeat(B.stars)}${"☆".repeat(3-B.stars)}`,`${b.title} 성공! ${Math.round(B.seconds)}초`),(se=window.portalBeacon)==null||se.trackAction(),V()}else nn("fail","MISSION FAILED","아쉬워요!",`${B.reason}. 시작점에서 다시 도전해요.`),V()}function ft(){Y.remove(Ot,xt),it.lost.parent===Y&&it.setLostAt(tt.includes("sheep")?"fold":"hill")}function yt(b){if(b==="sea")Va(!1),At.setOpen(!1);else if(b==="bread"){const R=tt.includes("bread");Oi.forEach((B,ht)=>Jt.setShared(ht,R)),Jt.setBaskets(R)}else if(b==="sheep")it.setLostAt(tt.includes("sheep")?"fold":"hill");else{const R=tt.includes("home");$t.visible=R,A=R?"feast":"wait",lt=[...Ys]}}function It(b){var ht;const R=si(b);ot!==null&&Li(),nt=xM(b,Rt),k=null,S=null,I=[],yt(b),b==="bread"&&(Oi.forEach((Pt,at)=>Jt.setShared(at,!1)),Jt.setBaskets(!1),Y.add(Ot)),b==="sheep"&&(it.setLostAt("hill"),Y.add(xt)),b==="home"&&($t.visible=!1,A="wait",lt=[...Ys]);const B=$a(re);R.time==="night"&&B.night<.6?(st=pu(re,.86,di),Qe("🌙 밤이 되는 중이에요…",2200)):R.time==="before-dawn"&&!(B.phase>.05&&B.phase<.18)&&(st=pu(re,.1,di),Qe("🌌 새벽이 오기 전, 어두운 밤이에요…",2200)),E=Rt+1.5,nn("story",`${R.no}장 · 이야기 여정`,`${R.emoji} ${R.title}`,R.intro,4200),(ht=window.portalBeacon)==null||ht.trackAction(),le(),G()}function Dt(b){if(!nt)return;const R=nt.key;nt=null,ft(),b||yt(R),le(),G()}function te(b){try{Ln??(Ln=new AudioContext);const R=Ln.currentTime,B=Ln.createOscillator(),ht=Ln.createGain();B.type="sawtooth",B.frequency.setValueAtTime(520,R),B.frequency.linearRampToValueAtTime(430,R+.45);const Pt=Ln.createOscillator(),at=Ln.createGain();Pt.frequency.value=22,at.gain.value=30,Pt.connect(at).connect(B.frequency),ht.gain.setValueAtTime(1e-4,R),ht.gain.exponentialRampToValueAtTime(Math.max(2e-4,.05*b),R+.05),ht.gain.exponentialRampToValueAtTime(1e-4,R+.5),B.connect(ht).connect(Ln.destination),B.start(R),Pt.start(R),B.stop(R+.52),Pt.stop(R+.52)}catch{}}function ne(){if(!nt)return null;const b=Lr(nt);return b.hidden?null:b.targets.includes("father")?lt:uu(nt,v.x,v.z)}function Xt(){const b=Xn.filter(R=>Zc(R.key,tt)&&!tt.includes(R.key)).map(R=>R.key);return new Set(b.length?b:Xn.map(R=>R.key))}function me(){if(!nt)return"";const b=Lr(nt);if(nt.key==="sheep"&&nt.step===0){const R=fu(Math.hypot(Ws[0]-v.x,Ws[1]-v.z));return R>.88?"바로 옆이에요!":R>.7?"메에— 아주 가까워요":R>.45?"메에— 소리가 커져요":R>.2?"메에… 멀리서 들려요":"소리가 안 들려요"}return nt.key==="bread"&&nt.step===0?`${b.hint} (${nt.done.size}/${b.targets.length}) · 떡 5 · 물고기 2`:b.hint}function we(b){var B;const R=si(b.key);switch(b.effect){case"sea-open":Va(!0),At.setOpen(!0),nn("story","홍해를 건너다","🌊 바다가 갈라졌어요!","양옆에 물이 벽처럼 섰어요. 마른 땅을 밟고 건너요.");break;case"sea-close":Va(!1),At.setOpen(!1);break;case"share":{let ht=0;Oi.forEach(([Pt,at],se)=>{Math.hypot(Pt-v.x,at-v.z)<Math.hypot(Oi[ht][0]-v.x,Oi[ht][1]-v.z)&&(ht=se)}),Jt.setShared(ht,!0),b.kind==="step"&&Qe(`🍞 나눴어요 (${b.done}/${b.total}) · 바구니는 그대로 떡 5개, 물고기 2마리`,2200);break}case"baskets":Jt.setBaskets(!0),Y.remove(Ot);break;case"carry":Y.add(it.lost),it.lost.position.set(0,1.55,-.35),it.lost.rotation.set(0,Math.PI/2,0),it.lost.scale.setScalar(.62),te(1),nn("story","잃은 양 한 마리","🐑 찾았다!","어깨에 메고 우리로 돌아가요.");break;case"fold":Y.remove(xt),it.setLostAt("fold");break;case"father-run":A="run",Qe("🏮 저 멀리 대문에서 누군가 달려와요",2600);break;case"embrace":A="walk",w(1),nn("story","돌아온 아들","🤗 아버지가 꼭 안아 줘요",'"어서 오너라. 잔치를 열자꾸나."');break;case"feast":A="feast",$t.visible=!0,n.lanterns.forEach((ht,Pt)=>u.setLantern(Pt,!0));break}if(b.kind==="done"){tt.includes(b.key)||tt.push(b.key),Bs(ut,tt),Dt(!0);const ht=tt.length>=Xn.length;nn("ok",`${R.no}장 끝 · 모티브: ${R.motif}`,`${R.emoji} ${R.title}`,R.outro,5200),(B=window.portalBeacon)==null||B.trackAction(),ht?window.setTimeout(()=>Qe("📖 이야기 여정 1부를 모두 마쳤어요. 함께 걸어 줘서 고마워요!",6e3),5400):Nn()}}function He(b=!1){if(!nt)return;const R=vM(nt,v.x,v.z,Rt,{act:b,father:lt});if(R&&we(R),!nt)return;const B=wt("run-p");B&&(B.textContent=me());const ht=wt("run-t");if(ht){const Pt=Rt-nt.startedAt;ht.textContent=`${Math.floor(Pt/60)}:${String(Math.floor(Pt%60)).padStart(2,"0")}`}if(nt.key==="sheep"&&nt.step===0&&Rt>E){const Pt=fu(Math.hypot(Ws[0]-v.x,Ws[1]-v.z));E=Rt+2.6-Pt*1.4,Pt>.15&&te(Pt*Pt)}}const Oe={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",KeyQ:"q",KeyZ:"q",KeyC:"c"};addEventListener("keydown",b=>{var B;if(wt("intro").hidden===!1||b.target.closest("input, textarea, summary, a, button")&&b.code!=="Escape"&&(b.code==="Space"||b.code==="Enter")||!wt("bigmap").hidden&&b.code!=="KeyM"&&b.code!=="Escape")return;const R=Oe[b.code];R?(Kt.add(R),R!=="q"&&R!=="c"&&(S=null,I=[],mt&&(mt=0)),b.preventDefault()):b.code==="Space"?(q=!0,b.preventDefault()):b.code==="KeyE"&&!b.repeat?cr():b.code==="KeyH"&&!b.repeat?jr():b.code==="Digit1"&&!b.repeat?w(1):b.code==="Digit2"&&!b.repeat?w(2):b.code==="KeyM"&&!b.repeat?_s():b.code==="KeyR"&&!b.repeat?(Z=!Z,wt("btn-run").setAttribute("aria-pressed",String(Z)),Qe(Z?"🏃 달리기 켜짐":"🚶 걷기",1200)):b.code==="Enter"&&Q?(B=wt("card").querySelector("[data-open]"))==null||B.click():b.code==="Escape"&&(zo.open=!1,wt("bigmap").hidden||_s(!1),Ht&&gs()),b.shiftKey&&Kt.add("shift")}),addEventListener("keyup",b=>{const R=Oe[b.code];R&&Kt.delete(R),b.shiftKey||Kt.delete("shift")}),addEventListener("blur",()=>Kt.clear());const ve=new bh;let zt=null,Ye=!1;if(i.addEventListener("pointerdown",b=>{i.setPointerCapture(b.pointerId),zt={id:b.pointerId,x:b.clientX,y:b.clientY,moved:!1}}),i.addEventListener("pointermove",b=>{if(!zt||zt.id!==b.pointerId)return;const R=b.clientX-zt.x,B=b.clientY-zt.y;!zt.moved&&Math.hypot(R,B)<5||(zt.moved=!0,Ye=!0,i.classList.add("dragging"),P-=R*.006,U=Math.min(1.25,Math.max(.08,U+B*.004)),zt.x=b.clientX,zt.y=b.clientY)}),i.addEventListener("pointerup",b=>{if(!zt||zt.id!==b.pointerId)return;const R=!zt.moved;if(zt=null,Ye=!1,i.classList.remove("dragging"),!R||ot!==null)return;const B=i.getBoundingClientRect();ve.setFromCamera(new dt((b.clientX-B.left)/B.width*2-1,-((b.clientY-B.top)/B.height)*2+1),_);const ht=ve.intersectObjects(f,!1)[0];ht&&(I=[],S=[ht.point.x,ht.point.z],H=!1,X=0)}),i.addEventListener("wheel",b=>{b.preventDefault(),T=Math.min(40,Math.max(5,T*(1+Math.sign(b.deltaY)*.1)))},{passive:!1}),ks){document.querySelector(".intro-keys").innerHTML="<li>왼쪽 원으로 이동</li><li>노란 버튼: 타기·대화</li><li>끌어서 시점</li><li>지도 눌러 크게</li>";const b=wt("joy"),R=wt("joy-knob");let B=null;const ht=at=>{const se=b.getBoundingClientRect();let qt=(at.clientX-(se.left+se.width/2))/(se.width/2),Ge=(at.clientY-(se.top+se.height/2))/(se.height/2);const Ne=Math.hypot(qt,Ge);Ne>1&&(qt/=Ne,Ge/=Ne),K.x=qt,K.y=-Ge,R.style.transform=`translate(${qt*34}px, ${Ge*34}px)`,S=null,mt=0};b.addEventListener("pointerdown",at=>{B=at.pointerId,b.setPointerCapture(at.pointerId),ht(at)}),b.addEventListener("pointermove",at=>at.pointerId===B&&ht(at));const Pt=()=>{B=null,K.x=K.y=0,R.style.transform=""};b.addEventListener("pointerup",Pt),b.addEventListener("pointercancel",Pt),wt("btn-jump").addEventListener("click",()=>ot!==null?jr():q=!0),wt("btn-run").addEventListener("click",()=>{Z=!Z,wt("btn-run").setAttribute("aria-pressed",String(Z))}),wt("btn-act").addEventListener("click",cr),wt("btn-emote").addEventListener("click",()=>w(mt===1?2:1))}const Me=-580,gn=-580,_i=1160,Rn=1450,Re=zs?1:1.4,Te=document.createElement("canvas");Te.width=Math.round(_i*Re),Te.height=Math.round(Rn*Re),(function(){const R=Te.getContext("2d"),B=at=>(at-Me)*Re,ht=at=>(at-gn)*Re;R.fillStyle="#9ed8e6",R.fillRect(0,0,Te.width,Te.height);const Pt=(at,se,qt,Ge)=>{R.beginPath();for(let Ne=0;Ne<=160;Ne++){const sn=Ne/160*Math.PI*2,Jn=qt(sn)-Ge,Qn=at+Jn*Math.cos(sn),rn=se-Jn*Math.sin(sn);Ne?R.lineTo(B(Qn),ht(rn)):R.moveTo(B(Qn),ht(rn))}R.closePath()};for(const[at,se]of[[0,"#efe0bd"],[8,"#cfe7b5"]])Pt(0,0,qt=>Wr(qt)/In,at),R.fillStyle=se,R.fill(),Pt(bn.x,bn.z,xl,at),R.fillStyle=se,R.fill();R.fillStyle="#bfe0a2";for(const at of e.parks)R.fillRect(B(at.x-at.hx),ht(at.z-at.hz),at.hx*2*Re,at.hz*2*Re);R.strokeStyle="#ffffff";for(const at of e.roads)R.lineWidth=Math.max(2,at.width*Re),R.beginPath(),at.horizontal?(R.moveTo(B(at.from),ht(at.at)),R.lineTo(B(at.to),ht(at.at))):(R.moveTo(B(at.at),ht(at.from)),R.lineTo(B(at.at),ht(at.to))),R.stroke();R.fillStyle="rgba(113, 113, 122, 0.4)";for(const at of e.buildings)R.fillRect(B(at.x-at.hx),ht(at.z-at.hz),at.hx*2*Re,at.hz*2*Re);R.strokeStyle="#f8f5ee",R.lineCap="round",R.lineWidth=4*Re;for(const at of Pe)R.beginPath(),R.moveTo(B(0),ht(0)),R.lineTo(B(at.door[0]),ht(at.door[1])),R.stroke();R.lineWidth=6*Re,R.beginPath(),R.moveTo(B(0),ht(0)),R.lineTo(B(0),ht(Gt.z0)),R.stroke(),R.fillStyle="#d6cdbb",R.fillRect(B(Gt.x-Gt.half),ht(Gt.z0),Gt.half*2*Re,(Gt.z1-Gt.z0)*Re),R.beginPath(),R.arc(B(0),ht(0),hi*Re,0,Math.PI*2),R.fillStyle="#f8f5ee",R.fill(),R.strokeStyle="#e2cfa8";for(const at of n.lanes)R.lineWidth=at.width*Re,R.beginPath(),R.moveTo(B(at.a[0]),ht(at.a[1])),R.lineTo(B(at.b[0]),ht(at.b[1])),R.stroke();R.fillStyle="#4b5563";for(const at of n.houses)R.fillRect(B(at.x-at.hx),ht(at.z-at.hz),at.hx*2*Re,at.hz*2*Re);R.fillStyle="#6fb7c4",R.beginPath(),R.ellipse(B(Le.x),ht(Le.z),Le.rx*Re,Le.rz*Re,0,0,Math.PI*2),R.fill(),R.fillStyle="#b4432f",R.fillRect(B(n.pavilion.x-4),ht(n.pavilion.z-4),8*Re,8*Re)})();const _n=wt("minimap"),vt=_n.getContext("2d"),Ve=120;function xn(){if(gt){const b=hu(gt,n,v.x,v.z);if(b)return{pts:$i(b[0],b[1]),label:""}}if(nt){const b=ne();return b?{pts:nt.key==="sea"?[b]:$i(b[0],b[1]),label:""}:null}return k?S?{pts:[S,...I],label:k.label}:{pts:$i(k.x,k.z),label:k.label}:null}function lr(){const b=_n.width,R=b/2/Ve,B=Math.cos(P),ht=Math.sin(P),Pt=(jt,We)=>{const bt=(jt-v.x)*R,ae=(We-v.z)*R;return[b/2+bt*B-ae*ht,b/2+bt*ht+ae*B]},at=([jt,We],bt)=>{const ae=jt-b/2,Ce=We-b/2,Ze=Math.hypot(ae,Ce),Mn=b/2-bt;return Ze>Mn?[b/2+ae/Ze*Mn,b/2+Ce/Ze*Mn]:[jt,We]};vt.setTransform(1,0,0,1,0,0),vt.fillStyle="#9ed8e6",vt.fillRect(0,0,b,b),vt.save(),vt.translate(b/2,b/2),vt.rotate(P),vt.scale(R/Re,R/Re),vt.translate(-(v.x-Me)*Re,-(v.z-gn)*Re),vt.drawImage(Te,0,0),vt.restore();const se=xn();if(se){const jt=[Pt(v.x,v.z),...se.pts.map(([bt,ae])=>Pt(bt,ae))];for(const[bt,ae]of[[9,"rgba(66, 32, 6, 0.55)"],[5,"#facc15"]])vt.lineWidth=bt,vt.strokeStyle=ae,vt.lineJoin="round",vt.lineCap="round",vt.beginPath(),jt.forEach(([Ce,Ze],Mn)=>Mn?vt.lineTo(Ce,Ze):vt.moveTo(Ce,Ze)),vt.stroke();const We=at(jt[jt.length-1],14);vt.beginPath(),vt.arc(We[0],We[1],9,0,Math.PI*2),vt.fillStyle="#facc15",vt.fill(),vt.lineWidth=3,vt.strokeStyle="#422006",vt.stroke()}vt.fillStyle="#eab308",J.forEach((jt,We)=>{if(pt.has(We)||Math.hypot(jt.x-v.x,jt.z-v.z)>Ve)return;const[bt,ae]=Pt(jt.x,jt.z);vt.beginPath(),vt.arc(bt,ae,4.5,0,Math.PI*2),vt.fill()});for(const jt of pe){if(jt.id===ot||Math.hypot(jt.x-v.x,jt.z-v.z)>Ve)continue;const[We,bt]=Pt(jt.x,jt.z);vt.fillStyle="#0d9488",vt.fillRect(We-5,bt-5,10,10)}for(const jt of rs){if(Math.hypot(jt.x-v.x,jt.z-v.z)>Ve)continue;const[We,bt]=Pt(jt.x,jt.z);vt.beginPath(),vt.arc(We,bt,5,0,Math.PI*2),vt.fillStyle="#ffffff",vt.fill(),vt.lineWidth=2.5,vt.strokeStyle="#7c3aed",vt.stroke()}const qt=(jt,We,bt,ae=16)=>{vt.beginPath(),vt.arc(jt[0],jt[1],ae,0,Math.PI*2),vt.fillStyle=We,vt.fill(),vt.lineWidth=3,vt.strokeStyle="#ffffff",vt.stroke(),vt.fillStyle="#ffffff",vt.font=`bold ${ae+1}px sans-serif`,vt.textAlign="center",vt.textBaseline="middle",vt.fillText(bt,jt[0],jt[1]+1)};if(!gt&&_t==="tour")for(const jt of On)Math.hypot(jt.start[0]-v.x,jt.start[1]-v.z)<Ve*1.6&&qt(at(Pt(...jt.start),18),"#eab308",jt.emoji,13);if(!nt&&_t==="story")for(const jt of Xt()){const We=si(jt);Math.hypot(We.start[0]-v.x,We.start[1]-v.z)<Ve*2.5&&qt(at(Pt(...We.start),18),"#7c3aed",We.emoji,13)}(nt==null?void 0:nt.key)==="home"&&A!=="wait"&&qt(at(Pt(...lt),14),"#78716c","🏠",10);for(const jt of Pe)qt(at(Pt(jt.x,jt.z),20),ct.has(jt.key)?"#059669":"#4f46e5",String(jt.no));const Ge=at(Pt(v.x,v.z-Ve*3),13),Ne=wt("map-n");Ne.style.left=`${Ge[0]/b*100}%`,Ne.style.top=`${Ge[1]/b*100}%`;const sn=Math.sin(v.heading),Jn=Math.cos(v.heading),Qn=sn*B-Jn*ht,rn=sn*ht+Jn*B;vt.save(),vt.translate(b/2,b/2),vt.rotate(Math.atan2(Qn,-rn)),vt.beginPath(),vt.moveTo(0,-17),vt.lineTo(12,12),vt.lineTo(0,6),vt.lineTo(-12,12),vt.closePath(),vt.fillStyle=ot!==null?"#0d9488":"#18181b",vt.fill(),vt.strokeStyle="#ffffff",vt.lineWidth=3,vt.stroke(),vt.restore()}_n.addEventListener("click",()=>_s(!0));const vn=wt("bigmap-canvas"),ke=vn.getContext("2d"),Kr=vn.width/_i,xi=(b,R)=>[(b-Me)*Kr,(R-gn)*Kr];function Sf(){ke.drawImage(Te,0,0,vn.width,vn.height),ke.font="700 16px Pretendard, sans-serif",ke.textAlign="center",ke.fillStyle="rgba(24, 24, 27, 0.75)";const[b,R]=xi(bn.x+95,bn.z-150);ke.fillText("🏯 한옥 마을",b,R);const[B,ht]=xi(Gt.x+30,(Gt.z0+Gt.z1)/2);ke.fillText("돌다리",B,ht);const Pt=(qt,Ge,Ne,sn)=>{ke.beginPath(),ke.arc(qt[0],qt[1],sn,0,Math.PI*2),ke.fillStyle=Ge,ke.fill(),ke.lineWidth=3,ke.strokeStyle="#fff",ke.stroke(),ke.fillStyle="#fff",ke.font=`bold ${sn}px sans-serif`,ke.textBaseline="middle",ke.fillText(Ne,qt[0],qt[1]+1)};if(_t==="tour")for(const qt of On)Pt(xi(...qt.start),"#eab308",qt.emoji,15);else for(const qt of Xt())Pt(xi(...si(qt).start),"#7c3aed",si(qt).emoji,15);for(const qt of Pe)Pt(xi(qt.x,qt.z),ct.has(qt.key)?"#059669":"#4f46e5",String(qt.no),15);const[at,se]=xi(v.x,v.z);ke.beginPath(),ke.arc(at,se,8,0,Math.PI*2),ke.fillStyle="#18181b",ke.fill(),ke.lineWidth=3,ke.strokeStyle="#facc15",ke.stroke()}function _s(b=wt("bigmap").hidden){wt("bigmap").hidden=!b,b?Sf():i.focus()}wt("bigmap-close").addEventListener("click",()=>_s(!1)),wt("bigmap").addEventListener("click",b=>{b.target===wt("bigmap")&&_s(!1)}),vn.addEventListener("click",b=>{const R=vn.getBoundingClientRect(),B=(b.clientX-R.left)/R.width*vn.width,ht=(b.clientY-R.top)/R.height*vn.height;_s(!1);for(const se of Pe){const[qt,Ge]=xi(se.x,se.z);if(Math.hypot(B-qt,ht-Ge)<22)return Kn(se.key)}if(_t==="story")for(const se of Xt()){const qt=si(se),[Ge,Ne]=xi(...qt.start);if(Math.hypot(B-Ge,ht-Ne)<22&&!nt)return gi(qt.start[0],qt.start[1],`${qt.emoji} ${qt.no}장 ${qt.title}`)}for(const se of On){const[qt,Ge]=xi(...se.start);if(_t==="tour"&&Math.hypot(B-qt,ht-Ge)<22&&!gt)return gi(se.start[0],se.start[1],`${se.emoji} ${se.title}`)}const Pt=B/Kr+Me,at=ht/Kr+gn;Hr(Pt,at,m)||gi(Pt,at,"📍 고른 곳")});const Ef=new Yt("#d4eaf7"),bf=new Yt("#f7c59f"),wf=new Yt("#1b2140"),na=new Yt,Tf=h.material,Af=new Yt("#7cc6e2"),Rf=new Yt("#1e3a5f");let Al="";function Cf(){const b=$a(re);na.copy(Ef).lerp(bf,b.dusk*.85).lerp(wf,b.night),o.background.copy(na),o.fog.color.copy(na),c.intensity=.15+2.3*b.sun,c.color.set("#fff6e8").lerp(new Yt("#ffb070"),b.dusk),l.intensity=.5+1.4*b.sun,l.color.set("#ffffff").lerp(new Yt("#7d8ad6"),b.night),l.groundColor.set("#a9c99a").lerp(new Yt("#2b3350"),b.night),Tf.color.copy(Af).lerp(Rf,b.night),u.setNight(b.night),d.setNight(b.night);for(const B of N)B.setHeadlight(b.night);const R=b.night>.5?"🌙 밤":b.dusk>.4?b.phase<.5?"🌅 새벽":"🌇 노을":"☀️ 낮";return R!==Al&&(Al=R,wt("clock").textContent=R),b.night}function Rl(){const b=i.getBoundingClientRect();t.setSize(b.width,b.height,!1),_.aspect=b.width/Math.max(1,b.height),_.fov=_.aspect<.8?70:55,_.updateProjectionMatrix()}addEventListener("resize",Rl),Rl();const Cl=new D,Pl=new D,Vn=new D;let ia=!0,sa=0,Ll=0;const Il=new Gp,ra=new bh,Dl=[];o.traverse(b=>{["buildings","landmark","houses","gate","pavilion"].includes(b.name)&&Dl.push(b)});function Pf(b){const R=ot!==null?Math.max(T,16):T,B=ot!==null?Math.min(U,.32):U,ht=v.x+Math.sin(P)*Math.cos(B)*R,Pt=v.z+Math.cos(P)*Math.cos(B)*R;let at=v.y+1.7+Math.sin(B)*R;const se=new D(v.x,v.y+1.6,v.z),qt=new D(ht,at,Pt),Ge=qt.distanceTo(se);ra.set(se,qt.sub(se).normalize()),ra.far=Ge;const Ne=ra.intersectObjects(Dl,!0)[0],sn=Ne?Math.max(2.2,Ne.distance-.7)/Ge:1,Jn=v.x+(ht-v.x)*sn,Qn=v.z+(Pt-v.z)*sn;at=v.y+1.7+(at-v.y-1.7)*sn,at=Math.max(at,be(Jn,Qn)+1.2),Vn.set(Jn,at,Qn);const rn=ia||Ya?1:1-Math.exp(-b*10);Cl.lerp(Vn,rn),Pl.lerp(Vn.set(v.x,v.y+1.6,v.z),ia?1:1-Math.exp(-b*14)),_.position.copy(Cl),_.lookAt(Pl),ia=!1}function Ul(b,R,B,ht){Vn.set(b,R,B);const Pt=Vn.distanceTo(_.position);return Vn.project(_),Vn.z<1&&Pt<ht&&Math.abs(Vn.x)<1.1&&Math.abs(Vn.y)<1.1?[(Vn.x+1)/2*i.clientWidth,(1-Vn.y)/2*i.clientHeight]:null}let Nl="";function Fl(){const b=Il.getDelta(),R=Math.min(.05,b),B=Il.elapsedTime;Rt+=R,st!==null?(re=Math.min(st,re+Math.min(1,b)*di*.12),re>=st&&(st=null)):Ya||(re+=R),Ll=Cf(),Kt.has("q")&&(P+=R*1.8),Kt.has("c")&&(P-=R*1.8);const ht=(Kt.has("f")?1:0)-(Kt.has("b")?1:0)+K.y,Pt=(Kt.has("r")?1:0)-(Kt.has("l")?1:0)+K.x;let at=0;if(ot!==null){const bt=kv(pe[ot],{throttle:Math.max(-1,Math.min(1,ht)),steer:Math.max(-1,Math.min(1,Pt))},R,m);if(pe[ot]=bt,bt.bumped&&Math.abs(bt.speed)>2&&Qe("쿵! 💥",700),v={...v,x:bt.x,z:bt.z,y:bt.y,heading:bt.heading,moving:Math.abs(bt.speed)>.2,grounded:!0,vy:0},at=Math.abs(bt.speed),$+=(Pt-$)*Math.min(1,R*8),!Ye&&!Kt.has("q")&&!Kt.has("c")&&Math.abs(bt.speed)>1){const ae=bt.heading+Math.PI,Ce=Math.atan2(Math.sin(ae-P),Math.cos(ae-P));P+=Ce*Math.min(1,R*2.5)}}else{const bt=Z||Kt.has("shift")||Math.hypot(K.x,K.y)>.95;let[ae,Ce]=jx({forward:ht,right:Pt,run:bt,yaw:P});if(ae===0&&Ce===0&&S){const Mn=Jx(v,S,bt||H);Mn?[ae,Ce]=Mn:S=I.shift()??null}const Ze=[v.x,v.z];v=Kx(v,ae,Ce,q&&!mt,R,m),q=!1,S&&Math.hypot(v.x-Ze[0],v.z-Ze[1])<.01?(X+=R,X>.6&&(S=null,I=[])):X=0,at=Math.hypot(ae,Ce)*(v.moving?1:0),at>.5&&mt&&(mt=0)}mt&&Rt>Mt&&(mt=0),v.grounded&&!ee&&(Lt=B),ee=v.grounded;const se=ot!==null?pe[ot]:null;O.position.set(v.x,v.y+(se?.55:0),v.z);const qt=v.heading-O.rotation.y;O.rotation.y+=Math.atan2(Math.sin(qt),Math.cos(qt))*Math.min(1,R*(se?20:12)),se&&O.position.add(Vn.set(-Math.sin(se.heading)*.25,0,-Math.cos(se.heading)*.25)),O.animate(B,{speed:at,grounded:v.grounded,emote:mt,riding:!!se,landed:B-Lt}),pe.forEach((bt,ae)=>{const Ce=N[ae];Ce.position.set(bt.x,bt.y,bt.z),Ce.rotation.y=bt.heading,Ce.setSpeed(bt.speed*R*20,ae===ot?$:0)}),rs.forEach((bt,ae)=>{const Ce=Ft[ae],Mn=Math.hypot(v.x-bt.x,v.z-bt.z)<6?Math.atan2(v.x-bt.x,v.z-bt.z):bt.heading,Lf=Math.atan2(Math.sin(Mn-Ce.rotation.y),Math.cos(Mn-Ce.rotation.y));Ce.rotation.y+=Lf*Math.min(1,R*4),Ce.animate(B+ae*1.7,{speed:0,grounded:!0,emote:(Ht==null?void 0:Ht.npc)===bt?1:0,riding:!1,landed:9})}),Ht&&Math.hypot(v.x-Ht.npc.x,v.z-Ht.npc.z)>pf+2&&gs();const Ge=qv(J,pt,v.x,v.z);if(Ge.length){for(const ae of Ge)pt.add(ae),Tt.pop(ae);Bs(y,[...pt]),le();const bt=wt("coin-count");bt.classList.remove("bump"),bt.offsetWidth,bt.classList.add("bump"),pt.size>=Pr?nn("ok","COLLECTION","🪙 엽전 30개 완성!","섬 구석구석을 다 돌아봤네요. 고마워요!"):Qe(`🪙 엽전 ${pt.size}/${Pr}`,900)}z(),He(),Tt.update(B,pt),Et.visible=_t==="tour",Et.update(B,(gt==null?void 0:gt.key)??(nt?"delivery":null)),ie.update(B,(gt==null?void 0:gt.key)==="errors"?gt.done:Nt.errors?new Set([0,1,2,3,4]):new Set,(gt==null?void 0:gt.key)==="errors");const Ne=gt?hu(gt,n,v.x,v.z):ne();ze.place((Ne==null?void 0:Ne[0])??0,(Ne==null?void 0:Ne[1])??0,!!Ne&&(gt==null?void 0:gt.key)!=="errors",B);const sn=_t==="story";Jt.visible=it.visible=sn,$t.visible=sn&&(A==="feast"||tt.includes("home")),Qt.update(B,nt||!sn?new Set:Xt()),At.update(B,R),sn&&(Jt.update(B),it.update(B));const Jn=sn&&((nt==null?void 0:nt.key)==="home"||A==="feast");if(Ct.visible=Jn,Jn){const bt=lt;let ae=0;const Ce=Math.min(.5,b);A==="run"?lt=du(lt,[v.x,v.z],Ce):A==="walk"&&Math.hypot(lt[0]-v.x,lt[1]-v.z)>2.4?lt=du(lt,[v.x,v.z],Ce,8):A==="feast"&&(lt=[qo[0]-2.5,qo[1]+2]),ae=Math.hypot(lt[0]-bt[0],lt[1]-bt[1])/Math.max(Ce,.001),Ct.position.set(lt[0],be(lt[0],lt[1]),lt[1]);const Ze=ae>.3?Math.atan2(lt[0]-bt[0],lt[1]-bt[1]):A==="wait"?Math.PI:Math.atan2(v.x-lt[0],v.z-lt[1]),Mn=Math.atan2(Math.sin(Ze-Ct.rotation.y),Math.cos(Ze-Ct.rotation.y));Ct.rotation.y+=Mn*Math.min(1,R*8),Ct.animate(B,{speed:ae,grounded:!0,emote:(nt==null?void 0:nt.key)==="home"&&nt.step===2&&ae<.3?1:0,riding:!1,landed:9})}if(c.position.set(v.x+60,v.y+110,v.z+40),c.target.position.set(v.x,v.y,v.z),!Ya){for(const bt of r.animated)bt.update(B,R);for(const bt of u.animated)bt.update(B,R)}Pf(R);const Qn=Ht?null:Hx(v.x,v.z);Qn!==Q&&(Q=Qn,$r(Qn));const rn=Ga(v.x,v.z);rn!==rt&&rn!=="바다"&&(rt=rn,wt("region").textContent=rn,Rt-C>6&&(rn==="한옥 마을"||rn==="돌다리"||rn==="전망 언덕"||rn==="프로젝트 캠퍼스"||rn==="바닷길")&&(C=Rt,!gt&&!nt?nn("region","AREA",rn,rn==="한옥 마을"?"기와지붕 사이로 청사초롱이 걸린 마을":""):rn==="바닷길"&&nn("region","AREA","🌊 바닷길","양옆으로 바닷물이 벽처럼 섰어요")));const jt=Zr(),We=jt?jt.label:"";if(We!==Nl){Nl=We,wt("prompt").hidden=!jt||ks,wt("prompt").innerHTML=jt?`<kbd>E</kbd>${jt.label}`:"";const bt=wt("btn-act");bt.hidden=!jt,bt.textContent=jt?jt.label.replace(/^\S+\s/,"").slice(0,6)||jt.label:""}t.render(o,_),Pe.forEach((bt,ae)=>{const Ce=Ul(bt.x,be(bt.x,bt.z)+(bt.key==="map"?23:13),bt.z,460),Ze=en[ae];Ze.style.display=Ce?"":"none",Ce&&(Ze.style.transform=`translate(${Ce[0]}px, ${Ce[1]}px) translate(-50%, -100%)`)}),rs.forEach((bt,ae)=>{const Ze=Math.hypot(v.x-bt.x,v.z-bt.z)<16?Ul(bt.x,be(bt.x,bt.z)+3,bt.z,60):null,Mn=de[ae];Mn.style.display=Ze&&(Ht==null?void 0:Ht.npc)!==bt?"":"none",Ze&&(Mn.style.transform=`translate(${Ze[0]}px, ${Ze[1]}px) translate(-50%, -100%)`)}),sa+=R,sa>.06&&(sa=0,lr()),requestAnimationFrame(Fl)}window.__world={ready:!1,player:()=>({x:v.x,z:v.z,y:v.y}),nearby:()=>(Q==null?void 0:Q.key)??null,visited:()=>[...ct],go:Kn,warp:b=>{const R=Pe.find(B=>B.key===b);R&&(ot!==null&&Li(),v=Po(R.door[0],R.door[1]),S=null,I=[],P=Math.atan2(R.door[0]-R.x,R.door[1]-R.z))},warpTo:(b,R)=>{ot!==null&&Li(),v=Po(b,R),S=null,I=[]},character:()=>W,riding:()=>ot!==null,act:cr,coins:()=>pt.size,mission:()=>(gt==null?void 0:gt.key)??null,region:()=>Ga(v.x,v.z),night:()=>Ll,camera:()=>({x:_.position.x,y:_.position.y,z:_.position.z}),nextCoin:()=>{const b=J.findIndex((R,B)=>!pt.has(B));return b<0?null:[J[b].x,J[b].z]},mode:()=>_t,setMode:An,story:()=>nt?{key:nt.key,step:nt.step}:null,storyDone:()=>[...tt],storyTarget:()=>nt?Lr(nt).targets.includes("father")?lt:uu(nt,v.x,v.z):null,father:()=>lt},document.querySelectorAll(".mode-item").forEach(b=>{b.setAttribute("aria-checked",String(b.dataset.mode===_t)),b.addEventListener("click",()=>An(b.dataset.mode))}),document.querySelectorAll(".pick-item").forEach(b=>{b.addEventListener("click",()=>et(b.dataset.char))}),et(W),le(),requestAnimationFrame(Fl);const hr=wt("enter");hr.disabled=!1,hr.textContent="들어가기",hr.focus(),hr.addEventListener("click",()=>{var b;wt("intro").hidden=!0;for(const R of["quest","minimap-wrap"])wt(R).hidden=!1;ks?wt("touch").hidden=!1:wt("help").hidden=!1,i.focus(),window.__world.ready=!0,(b=window.portalBeacon)==null||b.trackAction(),_t==="story"?(Nn(),nn("story","이야기 여정","📖 네 장면을 걸어요","보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요.",4e3)):L||nn("region","WELCOME","프로젝트 캠퍼스","스쿠터를 타고 섬을 둘러보세요 🛴")}),L&&hr.click()}
