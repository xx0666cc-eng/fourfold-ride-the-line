(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ts=0,ns=1,is=2,ss=3,rs=4,as=5,os=6,ls=7;var tr=300;var Ni=1e3,Nn=1001,Fi=1002;var nr=1006;var ir=1008;var sr=1009;var rr=1023;var si=2300,Oi=2301,wi=2302,ks=2400,Vs=2401,Hs=2402;var cs="",nt="srgb",Bi="srgb-linear",zi="linear",ii="srgb";var vn=2e3,Gs=2001;var Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,la=180/Math.PI;function hs(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[r&255]+Pe[r>>8&255]+Pe[r>>16&255]+Pe[r>>24&255]+"-"+Pe[e&255]+Pe[e>>8&255]+"-"+Pe[e>>16&15|64]+Pe[e>>24&255]+"-"+Pe[t&63|128]+Pe[t>>8&255]+"-"+Pe[t>>16&255]+Pe[t>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function ne(r,e,t){return Math.max(e,Math.min(t,r))}function ca(r,e){return(r%e+e)%e}function Ri(r,e,t){return(1-t)*r+t*e}var ct=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ne(this.x,e.x,t.x),this.y=ne(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ne(this.x,e,t),this.y=ne(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ne(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],m=s[a+1],f=s[a+2],g=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=f,e[t+3]=g;return}if(u!==g||c!==d||l!==m||h!==f){let p=1-o,_=c*d+l*m+h*f+u*g,v=_>=0?1:-1,b=1-_*_;if(b>Number.EPSILON){let E=Math.sqrt(b),L=Math.atan2(E,_*v);p=Math.sin(p*L)/E,o=Math.sin(o*L)/E}let S=o*v;if(c=c*p+d*S,l=l*p+m*S,h=h*p+f*S,u=u*p+g*S,p===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],m=s[a+2],f=s[a+3];return e[t]=o*f+h*u+c*m-l*d,e[t+1]=c*f+h*d+l*u-o*m,e[t+2]=l*f+h*m+o*d-c*u,e[t+3]=h*f-o*u-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),m=c(i/2),f=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*m*f,this._y=l*m*u-d*h*f,this._z=l*h*f+d*m*u,this._w=l*h*u-d*m*f;break;case"YXZ":this._x=d*h*u+l*m*f,this._y=l*m*u-d*h*f,this._z=l*h*f-d*m*u,this._w=l*h*u+d*m*f;break;case"ZXY":this._x=d*h*u-l*m*f,this._y=l*m*u+d*h*f,this._z=l*h*f+d*m*u,this._w=l*h*u-d*m*f;break;case"ZYX":this._x=d*h*u-l*m*f,this._y=l*m*u+d*h*f,this._z=l*h*f-d*m*u,this._w=l*h*u+d*m*f;break;case"YZX":this._x=d*h*u+l*m*f,this._y=l*m*u+d*h*f,this._z=l*h*f-d*m*u,this._w=l*h*u-d*m*f;break;case"XZY":this._x=d*h*u-l*m*f,this._y=l*m*u-d*h*f,this._z=l*h*f+d*m*u,this._w=l*h*u+d*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(s-l)*m,this._z=(a-i)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(s-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-i)/m,this._x=(s+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ne(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ws.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ws.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ne(this.x,e.x,t.x),this.y=ne(this.y,e.y,t.y),this.z=ne(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ne(this.x,e,t),this.y=ne(this.y,e,t),this.z=ne(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ci.copy(this).projectOnVector(e),this.sub(Ci)}reflect(e){return this.sub(Ci.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ne(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ci=new Y,Ws=new Bt,V=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],m=n[5],f=n[8],g=i[0],p=i[3],_=i[6],v=i[1],b=i[4],S=i[7],E=i[2],L=i[5],w=i[8];return s[0]=a*g+o*v+c*E,s[3]=a*p+o*b+c*L,s[6]=a*_+o*S+c*w,s[1]=l*g+h*v+u*E,s[4]=l*p+h*b+u*L,s[7]=l*_+h*S+u*w,s[2]=d*g+m*v+f*E,s[5]=d*p+m*b+f*L,s[8]=d*_+m*S+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,m=l*s-a*c,f=t*u+n*d+i*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*c)*g,e[5]=(i*s-o*t)*g,e[6]=m*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ii.makeScale(e,t)),this}rotate(e){return this.premultiply(Ii.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ii.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ii=new V;function ki(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var Xs={};function Vi(r){r in Xs||(Xs[r]=!0,console.warn(r))}var qs=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ys=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ha(){let r={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ii&&(i.r=bt(i.r),i.g=bt(i.g),i.b=bt(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ii&&(i.r=yn(i.r),i.g=yn(i.g),i.b=yn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===cs?zi:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Vi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Vi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Bi]:{primaries:e,whitePoint:n,transfer:zi,toXYZ:qs,fromXYZ:Ys,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nt},outputColorSpaceConfig:{drawingBufferColorSpace:nt}},[nt]:{primaries:e,whitePoint:n,transfer:ii,toXYZ:qs,fromXYZ:Ys,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nt}}}),r}var tt=ha();function bt(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function yn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var mn,Hi=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=ki("canvas")),mn.width=e.width,mn.height=e.height;let i=mn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=mn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ki("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=bt(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bt(t[n]/255)*255):t[n]=bt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ua=0,Gi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ua++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Pi(i[a].image)):s.push(Pi(i[a]))}else s=Pi(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Pi(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Hi.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fa=0,Li=new Y,Mn=class r extends Fn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Nn,i=Nn,s=nr,a=ir,o=rr,c=sr,l=r.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fa++}),this.uuid=hs(),this.name="",this.source=new Gi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Li).x}get height(){return this.source.getSize(Li).y}get depth(){return this.source.getSize(Li).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tr)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case Fi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case Fi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=tr;Mn.DEFAULT_ANISOTROPY=1;var Ee=class r{constructor(e,t,n,i,s,a,o,c,l,h,u,d,m,f,g,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,d,m,f,g,p)}set(e,t,n,i,s,a,o,c,l,h,u,d,m,f,g,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=a,_[9]=o,_[13]=c,_[2]=l,_[6]=h,_[10]=u,_[14]=d,_[3]=m,_[7]=f,_[11]=g,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/gn.setFromMatrixColumn(e,0).length(),s=1/gn.setFromMatrixColumn(e,1).length(),a=1/gn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,m=a*u,f=o*h,g=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+f*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=f+m*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,m=c*u,f=l*h,g=l*u;t[0]=d+g*o,t[4]=f*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-f,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,m=c*u,f=l*h,g=l*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+m*o,t[1]=m+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,m=a*u,f=o*h,g=o*u;t[0]=c*h,t[4]=f*l-m,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=m*l-f,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,m=a*l,f=o*c,g=o*l;t[0]=c*h,t[4]=g-d*u,t[8]=f*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*c,m=a*l,f=o*c,g=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=a*h,t[9]=m*u-f,t[2]=f*u-m,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(da,e,pa)}lookAt(e,t,n){let i=this.elements;return Ye.subVectors(e,t),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Ft.crossVectors(n,Ye),Ft.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Ft.crossVectors(n,Ye)),Ft.normalize(),Qn.crossVectors(Ye,Ft),i[0]=Ft.x,i[4]=Qn.x,i[8]=Ye.x,i[1]=Ft.y,i[5]=Qn.y,i[9]=Ye.y,i[2]=Ft.z,i[6]=Qn.z,i[10]=Ye.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],m=n[13],f=n[2],g=n[6],p=n[10],_=n[14],v=n[3],b=n[7],S=n[11],E=n[15],L=i[0],w=i[4],M=i[8],D=i[12],P=i[1],N=i[5],pe=i[9],J=i[13],ve=i[2],Ge=i[6],qe=i[10],pn=i[14],mt=i[3],Dt=i[7],Xt=i[11],Ut=i[15];return s[0]=a*L+o*P+c*ve+l*mt,s[4]=a*w+o*N+c*Ge+l*Dt,s[8]=a*M+o*pe+c*qe+l*Xt,s[12]=a*D+o*J+c*pn+l*Ut,s[1]=h*L+u*P+d*ve+m*mt,s[5]=h*w+u*N+d*Ge+m*Dt,s[9]=h*M+u*pe+d*qe+m*Xt,s[13]=h*D+u*J+d*pn+m*Ut,s[2]=f*L+g*P+p*ve+_*mt,s[6]=f*w+g*N+p*Ge+_*Dt,s[10]=f*M+g*pe+p*qe+_*Xt,s[14]=f*D+g*J+p*pn+_*Ut,s[3]=v*L+b*P+S*ve+E*mt,s[7]=v*w+b*N+S*Ge+E*Dt,s[11]=v*M+b*pe+S*qe+E*Xt,s[15]=v*D+b*J+S*pn+E*Ut,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],m=e[14],f=e[3],g=e[7],p=e[11],_=e[15];return f*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*m-n*c*m)+g*(+t*c*m-t*l*d+s*a*d-i*a*m+i*l*h-s*c*h)+p*(+t*l*u-t*o*m-s*a*u+n*a*m+s*o*h-n*l*h)+_*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],m=e[11],f=e[12],g=e[13],p=e[14],_=e[15],v=u*p*l-g*d*l+g*c*m-o*p*m-u*c*_+o*d*_,b=f*d*l-h*p*l-f*c*m+a*p*m+h*c*_-a*d*_,S=h*g*l-f*u*l+f*o*m-a*g*m-h*o*_+a*u*_,E=f*u*c-h*g*c-f*o*d+a*g*d+h*o*p-a*u*p,L=t*v+n*b+i*S+s*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/L;return e[0]=v*w,e[1]=(g*d*s-u*p*s-g*i*m+n*p*m+u*i*_-n*d*_)*w,e[2]=(o*p*s-g*c*s+g*i*l-n*p*l-o*i*_+n*c*_)*w,e[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*m-n*c*m)*w,e[4]=b*w,e[5]=(h*p*s-f*d*s+f*i*m-t*p*m-h*i*_+t*d*_)*w,e[6]=(f*c*s-a*p*s-f*i*l+t*p*l+a*i*_-t*c*_)*w,e[7]=(a*d*s-h*c*s+h*i*l-t*d*l-a*i*m+t*c*m)*w,e[8]=S*w,e[9]=(f*u*s-h*g*s-f*n*m+t*g*m+h*n*_-t*u*_)*w,e[10]=(a*g*s-f*o*s+f*n*l-t*g*l-a*n*_+t*o*_)*w,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*m-t*o*m)*w,e[12]=E*w,e[13]=(h*g*i-f*u*i+f*n*d-t*g*d-h*n*p+t*u*p)*w,e[14]=(f*o*i-a*g*i-f*n*c+t*g*c+a*n*p-t*o*p)*w,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,m=s*h,f=s*u,g=a*h,p=a*u,_=o*u,v=c*l,b=c*h,S=c*u,E=n.x,L=n.y,w=n.z;return i[0]=(1-(g+_))*E,i[1]=(m+S)*E,i[2]=(f-b)*E,i[3]=0,i[4]=(m-S)*L,i[5]=(1-(d+_))*L,i[6]=(p+v)*L,i[7]=0,i[8]=(f+b)*w,i[9]=(p-v)*w,i[10]=(1-(d+g))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=gn.set(i[0],i[1],i[2]).length(),a=gn.set(i[4],i[5],i[6]).length(),o=gn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],lt.copy(this);let l=1/s,h=1/a,u=1/o;return lt.elements[0]*=l,lt.elements[1]*=l,lt.elements[2]*=l,lt.elements[4]*=h,lt.elements[5]*=h,lt.elements[6]*=h,lt.elements[8]*=u,lt.elements[9]*=u,lt.elements[10]*=u,t.setFromRotationMatrix(lt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=vn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i),f,g;if(c)f=s/(a-s),g=a*s/(a-s);else if(o===vn)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Gs)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),m=-(n+i)/(n-i),f,g;if(c)f=1/(a-s),g=a/(a-s);else if(o===vn)f=-2/(a-s),g=-(a+s)/(a-s);else if(o===Gs)f=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gn=new Y,lt=new Ee,da=new Y(0,0,0),pa=new Y(1,1,1),Ft=new Y,Qn=new Y,Ye=new Y,Zs=new Ee,Js=new Bt,On=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zs.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zs,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Js.setFromEuler(this),this.setFromQuaternion(Js,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ri=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ma=0,$s=new Y,_n=new Bt,St=new Ee,ei=new Y,Un=new Y,ga=new Y,_a=new Bt,Ks=new Y(1,0,0),js=new Y(0,1,0),Qs=new Y(0,0,1),er={type:"added"},xa={type:"removed"},xn={type:"childadded",child:null},Di={type:"childremoved",child:null},Sn=class r extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ma++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new Y,t=new On,n=new Bt,i=new Y(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new V}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ri,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.multiply(_n),this}rotateOnWorldAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.premultiply(_n),this}rotateX(e){return this.rotateOnAxis(Ks,e)}rotateY(e){return this.rotateOnAxis(js,e)}rotateZ(e){return this.rotateOnAxis(Qs,e)}translateOnAxis(e,t){return $s.copy(e).applyQuaternion(this.quaternion),this.position.add($s.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ks,e)}translateY(e){return this.translateOnAxis(js,e)}translateZ(e){return this.translateOnAxis(Qs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(St.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Un.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?St.lookAt(Un,ei,this.up):St.lookAt(ei,Un,this.up),this.quaternion.setFromRotationMatrix(St),i&&(St.extractRotation(i.matrixWorld),_n.setFromRotationMatrix(St),this.quaternion.premultiply(_n.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(er),xn.child=e,this.dispatchEvent(xn),xn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xa),Di.child=e,this.dispatchEvent(Di),Di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),St.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),St.multiply(e.parent.matrixWorld)),e.applyMatrix4(St),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(er),xn.child=e,this.dispatchEvent(xn),xn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Un,e,ga),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Un,_a,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Sn.DEFAULT_UP=new Y(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ar={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ot={h:0,s:0,l:0},ti={h:0,s:0,l:0};function Ui(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=ca(e,1),t=ne(t,0,1),n=ne(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ui(a,s,e+1/3),this.g=Ui(a,s,e),this.b=Ui(a,s,e-1/3)}return tt.colorSpaceToWorking(this,i),this}setStyle(e,t=nt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nt){let n=ar[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bt(e.r),this.g=bt(e.g),this.b=bt(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nt){return tt.workingToColorSpace(Le.copy(this),e),Math.round(ne(Le.r*255,0,255))*65536+Math.round(ne(Le.g*255,0,255))*256+Math.round(ne(Le.b*255,0,255))}getHexString(e=nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Le.copy(this),t);let n=Le.r,i=Le.g,s=Le.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Le.copy(this),t),e.r=Le.r,e.g=Le.g,e.b=Le.b,e}getStyle(e=nt){tt.workingToColorSpace(Le.copy(this),e);let t=Le.r,n=Le.g,i=Le.b;return e!==nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ot),this.setHSL(Ot.h+e,Ot.s+t,Ot.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ot),e.getHSL(ti);let n=Ri(Ot.h,ti.h,t),i=Ri(Ot.s,ti.s,t),s=Ri(Ot.l,ti.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new Ae;Ae.NAMES=ar;function or(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Oe(r){let e={};for(let t=0;t<r.length;t++){let n=or(r[t]);for(let i in n)e[i]=n[i]}return e}var Wi=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};function ni(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function va(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var bn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xi=class extends bn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ks,endingEnd:ks}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vs:s=e,o=2*t-n;break;case Hs:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vs:a=e,c=2*n-t;break;case Hs:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,f=(n-t)/(i-t),g=f*f,p=g*f,_=-d*p+2*d*g-d*f,v=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*f+1,b=(-1-m)*p+(1.5+m)*g+.5*f,S=m*p-m*g;for(let E=0;E!==o;++E)s[E]=_*a[h+E]+v*a[l+E]+b*a[c+E]+S*a[u+E];return s}},qi=class extends bn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Yi=class extends bn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},it=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ni(t,this.TimeBufferType),this.values=ni(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ni(e.times,Array),values:ni(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xi(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case si:t=this.InterpolantFactoryMethodDiscrete;break;case Oi:t=this.InterpolantFactoryMethodLinear;break;case wi:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return si;case this.InterpolantFactoryMethodLinear:return Oi;case this.InterpolantFactoryMethodSmooth:return wi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&va(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wi,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,m=u+n;for(let f=0;f!==n;++f){let g=t[u+f];if(g!==t[d+f]||g!==t[m+f]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};it.prototype.ValueTypeName="";it.prototype.TimeBufferType=Float32Array;it.prototype.ValueBufferType=Float32Array;it.prototype.DefaultInterpolation=Oi;var Yt=class extends it{constructor(e,t,n){super(e,t,n)}};Yt.prototype.ValueTypeName="bool";Yt.prototype.ValueBufferType=Array;Yt.prototype.DefaultInterpolation=si;Yt.prototype.InterpolantFactoryMethodLinear=void 0;Yt.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends it{constructor(e,t,n,i){super(e,t,n,i)}};Zi.prototype.ValueTypeName="color";var Ji=class extends it{constructor(e,t,n,i){super(e,t,n,i)}};Ji.prototype.ValueTypeName="number";var $i=class extends bn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Bt.slerpFlat(s,0,a,l-o,a,l,c);return s}},ai=class extends it{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new $i(this.times,this.values,this.getValueSize(),e)}};ai.prototype.ValueTypeName="quaternion";ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Zt=class extends it{constructor(e,t,n){super(e,t,n)}};Zt.prototype.ValueTypeName="string";Zt.prototype.ValueBufferType=Array;Zt.prototype.DefaultInterpolation=si;Zt.prototype.InterpolantFactoryMethodLinear=void 0;Zt.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends it{constructor(e,t,n,i){super(e,t,n,i)}};Ki.prototype.ValueTypeName="vector";var ji=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],f=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ya=new ji,Qi=class{constructor(e){this.manager=e!==void 0?e:ya,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var En=class extends Wi{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var us="\\[\\]\\.:\\/",Ma=new RegExp("["+us+"]","g"),fs="[^"+us+"]",Sa="[^"+us.replace("\\.","")+"]",ba=/((?:WC+[\/:])*)/.source.replace("WC",fs),Ea=/(WCOD+)?/.source.replace("WCOD",Sa),Aa=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fs),Ta=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fs),wa=new RegExp("^"+ba+Ea+Aa+Ta+"$"),Ra=["material","materials","bones","map"],es=class{constructor(e,t,n){let i=n||le.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},le=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ma,"")}static parseTrackName(e){let t=wa.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ra.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=es;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ic=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ca=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ia=`#ifdef USE_ALPHAHASH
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
#endif`,Pa=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,La=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Da=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ua=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Na=`#ifdef USE_AOMAP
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
#endif`,Fa=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Oa=`#ifdef USE_BATCHING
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
#endif`,Ba=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,za=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ka=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Va=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ha=`#ifdef USE_IRIDESCENCE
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
#endif`,Ga=`#ifdef USE_BUMPMAP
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
#endif`,Wa=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xa=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qa=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ya=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Za=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ja=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$a=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ka=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ja=`#define PI 3.141592653589793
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
} // validated`,Qa=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eo=`vec3 transformedNormal = objectNormal;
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
#endif`,to=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,no=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,io=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,so=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ro="gl_FragColor = linearToOutputTexel( gl_FragColor );",ao=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oo=`#ifdef USE_ENVMAP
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
#endif`,lo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,co=`#ifdef USE_ENVMAP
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
#endif`,ho=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uo=`#ifdef USE_ENVMAP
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
#endif`,fo=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,po=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,go=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_o=`#ifdef USE_GRADIENTMAP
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
}`,xo=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vo=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mo=`uniform bool receiveShadow;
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
#endif`,So=`#ifdef USE_ENVMAP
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
#endif`,bo=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ao=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,To=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wo=`PhysicalMaterial material;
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
#endif`,Ro=`struct PhysicalMaterial {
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
}`,Co=`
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
#endif`,Io=`#if defined( RE_IndirectDiffuse )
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
#endif`,Po=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lo=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Do=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uo=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,No=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fo=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Oo=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bo=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zo=`#if defined( USE_POINTS_UV )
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
#endif`,ko=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vo=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ho=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Go=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wo=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xo=`#ifdef USE_MORPHTARGETS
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
#endif`,qo=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yo=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zo=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jo=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$o=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ko=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jo=`#ifdef USE_NORMALMAP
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
#endif`,Qo=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,el=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,il=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,al=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ol=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ll=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ul=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,fl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pl=`float getShadowMask() {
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
}`,ml=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gl=`#ifdef USE_SKINNING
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
#endif`,_l=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xl=`#ifdef USE_SKINNING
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
#endif`,vl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ml=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bl=`#ifdef USE_TRANSMISSION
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
#endif`,El=`#ifdef USE_TRANSMISSION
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
#endif`,Al=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Il=`uniform sampler2D t2D;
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
}`,Pl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ll=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ul=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nl=`#include <common>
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
}`,Fl=`#if DEPTH_PACKING == 3200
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
}`,Ol=`#define DISTANCE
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
}`,Bl=`#define DISTANCE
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
}`,zl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vl=`uniform float scale;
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
}`,Hl=`uniform vec3 diffuse;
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
}`,Gl=`#include <common>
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
}`,Wl=`uniform vec3 diffuse;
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
}`,Xl=`#define LAMBERT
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
}`,ql=`#define LAMBERT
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
}`,Yl=`#define MATCAP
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
}`,Zl=`#define MATCAP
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
}`,Jl=`#define NORMAL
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
}`,$l=`#define NORMAL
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
}`,Kl=`#define PHONG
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
}`,jl=`#define PHONG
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
}`,Ql=`#define STANDARD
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
}`,ec=`#define STANDARD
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
}`,tc=`#define TOON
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
}`,nc=`#define TOON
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
}`,ic=`uniform float size;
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
}`,sc=`uniform vec3 diffuse;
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
}`,rc=`#include <common>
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
}`,ac=`uniform vec3 color;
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
}`,oc=`uniform float rotation;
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
}`,lc=`uniform vec3 diffuse;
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
}`,X={alphahash_fragment:Ca,alphahash_pars_fragment:Ia,alphamap_fragment:Pa,alphamap_pars_fragment:La,alphatest_fragment:Da,alphatest_pars_fragment:Ua,aomap_fragment:Na,aomap_pars_fragment:Fa,batching_pars_vertex:Oa,batching_vertex:Ba,begin_vertex:za,beginnormal_vertex:ka,bsdfs:Va,iridescence_fragment:Ha,bumpmap_pars_fragment:Ga,clipping_planes_fragment:Wa,clipping_planes_pars_fragment:Xa,clipping_planes_pars_vertex:qa,clipping_planes_vertex:Ya,color_fragment:Za,color_pars_fragment:Ja,color_pars_vertex:$a,color_vertex:Ka,common:ja,cube_uv_reflection_fragment:Qa,defaultnormal_vertex:eo,displacementmap_pars_vertex:to,displacementmap_vertex:no,emissivemap_fragment:io,emissivemap_pars_fragment:so,colorspace_fragment:ro,colorspace_pars_fragment:ao,envmap_fragment:oo,envmap_common_pars_fragment:lo,envmap_pars_fragment:co,envmap_pars_vertex:ho,envmap_physical_pars_fragment:So,envmap_vertex:uo,fog_vertex:fo,fog_pars_vertex:po,fog_fragment:mo,fog_pars_fragment:go,gradientmap_pars_fragment:_o,lightmap_pars_fragment:xo,lights_lambert_fragment:vo,lights_lambert_pars_fragment:yo,lights_pars_begin:Mo,lights_toon_fragment:bo,lights_toon_pars_fragment:Eo,lights_phong_fragment:Ao,lights_phong_pars_fragment:To,lights_physical_fragment:wo,lights_physical_pars_fragment:Ro,lights_fragment_begin:Co,lights_fragment_maps:Io,lights_fragment_end:Po,logdepthbuf_fragment:Lo,logdepthbuf_pars_fragment:Do,logdepthbuf_pars_vertex:Uo,logdepthbuf_vertex:No,map_fragment:Fo,map_pars_fragment:Oo,map_particle_fragment:Bo,map_particle_pars_fragment:zo,metalnessmap_fragment:ko,metalnessmap_pars_fragment:Vo,morphinstance_vertex:Ho,morphcolor_vertex:Go,morphnormal_vertex:Wo,morphtarget_pars_vertex:Xo,morphtarget_vertex:qo,normal_fragment_begin:Yo,normal_fragment_maps:Zo,normal_pars_fragment:Jo,normal_pars_vertex:$o,normal_vertex:Ko,normalmap_pars_fragment:jo,clearcoat_normal_fragment_begin:Qo,clearcoat_normal_fragment_maps:el,clearcoat_pars_fragment:tl,iridescence_pars_fragment:nl,opaque_fragment:il,packing:sl,premultiplied_alpha_fragment:rl,project_vertex:al,dithering_fragment:ol,dithering_pars_fragment:ll,roughnessmap_fragment:cl,roughnessmap_pars_fragment:hl,shadowmap_pars_fragment:ul,shadowmap_pars_vertex:fl,shadowmap_vertex:dl,shadowmask_pars_fragment:pl,skinbase_vertex:ml,skinning_pars_vertex:gl,skinning_vertex:_l,skinnormal_vertex:xl,specularmap_fragment:vl,specularmap_pars_fragment:yl,tonemapping_fragment:Ml,tonemapping_pars_fragment:Sl,transmission_fragment:bl,transmission_pars_fragment:El,uv_pars_fragment:Al,uv_pars_vertex:Tl,uv_vertex:wl,worldpos_vertex:Rl,background_vert:Cl,background_frag:Il,backgroundCube_vert:Pl,backgroundCube_frag:Ll,cube_vert:Dl,cube_frag:Ul,depth_vert:Nl,depth_frag:Fl,distanceRGBA_vert:Ol,distanceRGBA_frag:Bl,equirect_vert:zl,equirect_frag:kl,linedashed_vert:Vl,linedashed_frag:Hl,meshbasic_vert:Gl,meshbasic_frag:Wl,meshlambert_vert:Xl,meshlambert_frag:ql,meshmatcap_vert:Yl,meshmatcap_frag:Zl,meshnormal_vert:Jl,meshnormal_frag:$l,meshphong_vert:Kl,meshphong_frag:jl,meshphysical_vert:Ql,meshphysical_frag:ec,meshtoon_vert:tc,meshtoon_frag:nc,points_vert:ic,points_frag:sc,shadow_vert:rc,shadow_frag:ac,sprite_vert:oc,sprite_frag:lc},I={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},lr={basic:{uniforms:Oe([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:Oe([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new Ae(0)}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:Oe([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:Oe([I.common,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.roughnessmap,I.metalnessmap,I.fog,I.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:Oe([I.common,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.gradientmap,I.fog,I.lights,{emissive:{value:new Ae(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:Oe([I.common,I.bumpmap,I.normalmap,I.displacementmap,I.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:Oe([I.points,I.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:Oe([I.common,I.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:Oe([I.common,I.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:Oe([I.common,I.bumpmap,I.normalmap,I.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:Oe([I.sprite,I.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distanceRGBA:{uniforms:Oe([I.common,I.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distanceRGBA_vert,fragmentShader:X.distanceRGBA_frag},shadow:{uniforms:Oe([I.lights,I.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};lr.physical={uniforms:Oe([lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Jt=(1+Math.sqrt(5))/2,An=1/Jt,bf=[new Y(-Jt,An,0),new Y(Jt,An,0),new Y(-An,0,Jt),new Y(An,0,Jt),new Y(0,Jt,-An),new Y(0,Jt,An),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)];var Ef=new Float32Array(16),Af=new Float32Array(9),Tf=new Float32Array(4);var wf={[ts]:ns,[is]:os,[rs]:ls,[ss]:as,[ns]:ts,[os]:is,[ls]:rs,[as]:ss};var T=(r=0,e=0,t=0)=>new Y(r,e,t),C=Math.PI,he=2*C,x=Math.sin,z=Math.cos,re=r=>Math.min(1,Math.max(0,r)),ae=(r,e,t)=>r+(e-r)*t,ht=r=>(r=re(r),r*r*(3-2*r)),Z=(r,e,t)=>ht((r-e)/(t-e)),F=(r,e,t,n,i)=>Z(r,e,t)*(1-Z(r,n,i)),te=(r,e,t)=>r.clone().lerp(e,t),y=(r,e=0,t=0,n=0)=>T(r.x+e,r.y+t,r.z+n),ps=(r,e)=>T(r.x*z(e)-r.y*x(e),r.y*z(e)+r.x*x(e),r.z),de=(r,e,t,n=0)=>y(r,e*z(t),e*x(t),n);function ms(r,e,t,n,i){let s=1-i,a=s*s*s,o=3*i*s*s,c=i*i*i,l=3*s*i*i;return T(r.x*a+e.x*o+t.x*l+n.x*c,r.y*a+e.y*o+t.y*l+n.y*c,r.z*a+e.z*o+t.z*l+n.z*c)}var O=(r,e)=>Array.from({length:r+1},(t,n)=>e(n/r,n)),We=(r,e,t,n,i=16)=>O(i,s=>ms(r,e,t,n,s));function jt(r,e=24){return O(e,t=>{let n=t*(r.length-1),i=Math.min(r.length-2,Math.floor(n));n-=i;let s=r[Math.max(i-1,0)],a=r[i],o=r[i+1],c=r[Math.min(i+2,r.length-1)];return a.clone().multiplyScalar(1-2.5*n*n+1.5*n**3).addScaledVector(o,.5*n+2*n*n-1.5*n**3).addScaledVector(s,-.5*n*(1-n)**2).addScaledVector(c,.5*n*n*(n-1))})}function ye(r,e){let t=re(e)*(r.length-1),n=Math.min(r.length-2,Math.floor(t));return te(r[n],r[n+1],t-n)}function li(r=1){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}var Be=1,Me=2,Te=4,we=8,Tt=16,j=31,Je=0,ze=1,ue=2,Ue=3,Qt=4,$e=5,Re=6,H=7,ci=8,gs=9,cr=10,hr=11,wt=12,ee=13,Rt=14,en=15,ur=16;var fr=18;var Bn=21,ke=22,tn=23,q=r=>r+64,_s=12,Ze=new Float32Array(135e4*_s),$t=new Uint32Array(62e5),De=0,Et=0,At=31,xs=1,nn=31;function dr(r){De=Et=0,nn=r,At=j,xs=1}function R(r,e=1){return At=r,xs=e,!!(At&nn)}var vs=()=>Et,pr=()=>[Ze.subarray(0,De*_s),$t.subarray(0,Et)];function Kt(r,e,t,n,i,s,a,o,c){let l=De++*_s;Ze[l]=r,Ze[l+1]=e,Ze[l+2]=t,Ze[l+3]=n,Ze[l+4]=i,Ze[l+5]=s,Ze[l+6]=a,Ze[l+7]=o,Ze[l+8]=c,Ze[l+9]=At,Ze[l+10]=xs,Ze[l+11]=0}function oi(r,e,t,n){$t[Et++]=r,$t[Et++]=e,$t[Et++]=t,$t[Et++]=t,$t[Et++]=n,$t[Et++]=r}function ys(r,e,t){for(let n=0;n<e;n++){let i=r+n;oi(i,i+1,i+t+1,i+t)}}function _t(r,e,t,n,i=10,s=null){if(!(At&nn))return;let a=T(),o=T(),c=T(),l=r.length,h=hi(i),u=null;for(let d=0;d<l;d++){let m=r[d],f=d/(l-1),g=typeof e=="function"?e(f,d):e,p=t==null?g:typeof t=="function"?t(f,d):t;g=Math.max(1e-4,g),p=Math.max(1e-4,p),c.subVectors(r[Math.min(d+1,l-1)],r[Math.max(0,d-1)]).normalize(),s?a.copy(s).addScaledVector(c,-s.dot(c)).normalize():Math.abs(c.z)<.965?a.set(-c.y,c.x,0).normalize():a.set(0,-c.z,c.y).normalize(),u&&a.dot(u)<0&&a.negate(),o.crossVectors(c,a).normalize(),u?u.copy(a):u=a.clone();let _=De,v=typeof n=="function"?n(f,d):n,b=0;if(typeof e=="function"){let S=Math.min(l-1,d+1),E=Math.max(0,d-1);b=(e(S/(l-1),S)-e(E/(l-1),E))/Math.max(.001,r[S].distanceTo(r[E]))}for(let S=0;S<=i;S++){let E=h[2*S],L=h[2*S+1],w=E*g,M=L*p,D=L*g/p;Kt(m.x+w*a.x+M*o.x,m.y+w*a.y+M*o.y,m.z+w*a.z+M*o.z,a.x*E+o.x*D-c.x*b,a.y*E+o.y*D-c.y*b,a.z*E+o.z*D-c.z*b,f,S/i,v)}d&&ys(_-i-1,i,i+1)}}var ds={};function hi(r){return ds[r]||(ds[r]=O(r,e=>[z(he*e),x(he*e)]).flat()),ds[r]}var U=(r,e,t,n=7)=>_t(r,e,null,t,n),k=(r,e,t,n,i=8)=>U([r,e],t,n,i);function ie(r,e,t,n,i,s=0,a=20,o=12){if(!(At&nn))return;let c=z(s),l=x(s),h=hi(a);for(let u=0;u<=o;u++){let d=u/o,m=(d-.5)*C,f=z(m),g=x(m),p=De;for(let _=0;_<=a;_++){let v=g*e,b=f*h[2*_]*t,S=f*h[_*2+1]*n,E=g/e,L=f*h[2*_]/t,w=f*h[2*_+1]/n;Kt(r.x+c*v-l*b,r.y+l*v+c*b,r.z+S,c*E-l*L,l*E+c*L,w,d,_/a,i)}u&&ys(p-a-1,a,a+1)}}var G=(r,e,t,n=10)=>ie(r,e,e,e,t,0,n,Math.max(5,n>>1));function ge(r,e,t,n,i=64,s=7,a=0,o=he){if(!(At&nn))return;let c=hi(s);for(let l=0;l<=i;l++){let h=De,u=ae(a,o,l/i),d=z(u),m=x(u);for(let f=0;f<=s;f++){let g=c[2*f],p=c[2*f+1],_=e+t*g;Kt(r.x+d*_,r.y+m*_,r.z+p*t,d*g,m*g,p,l/i,f/s,n)}l&&ys(h-s-1,s,s+1)}}function gt(r,e,t,n=T(0,0,1)){if(At&nn)for(let i=0;i<r.length;i++){let s=r[i],a=e[i],o=i/(r.length-1),c=De;Kt(s.x,s.y,s.z,n.x,n.y,n.z,o,0,t),Kt(a.x,a.y,a.z,n.x,n.y,n.z,o,1,t),i&&oi(c-2,c-1,c+1,c)}}function Ie(r,e,t,n,i=24){if(At&nn)for(let s of[-1,1]){let a=De,o=hi(i);for(let c=0;c<=i;c++){let l=o[c*2],h=o[c*2+1];Kt(r.x+l*e,r.y+h*e,r.z+s*t*.5,l,h,.2*s,c/i,s,n),Kt(r.x,r.y,r.z+s*t*.5,0,0,s,c/i,s,n),c&&(oi(De-4,De-2,De-1,De-3),s==1&&oi(De-4,De-2,De-2-2*(i+1),De-4-2*(i+1)))}}}function xt(r,e,t,n,i=Rt){k(r,e,t,n,10);for(let s of[r,e])Ie(s,t*1.55,t*2,n,14),Ie(s,t*.78,t*2.45,i,12)}function zt(r,e,t,n,i=H){let s=C*2/e,a=t/e,o=t+a*.9,c=t-a*1.16,l=[],h=[];for(let u=0;u<e;u++)for(let[d,m]of[[0,c],[.16,c],[.3,o],[.64,o],[.8,c]]){let f=n+(u+d)*s;l.push(de(r,m,f)),h.push(de(r,c*.82,f))}l.push(l[0]),h.push(h[0]);for(let u of[-.022,.022])gt(l.map(d=>y(d,0,0,u)),h.map(d=>y(d,0,0,u)),i);for(let u of[l,h])gt(u.map(d=>y(d,0,0,-.022)),u.map(d=>y(d,0,0,.022)),i);ge(r,c*.82,.012,ee,e*3,5);for(let u=0;u<5;u++)k(r,de(r,c*.86,n+u*he/5),.012+t*.037,i,7);Ie(r,Math.min(.078,t*.28),.072,i),Ie(r,Math.min(.032,t*.14),.091,ee)}var fe=.82,Ne=1.63,st=T(1.39,2.125,.22),Ke=T(-.075,.802),di=46,zn=1.755,ut=5.94,cc=zn+ut,Tn=4.72,bs=1.9,mr=31.45,ui=36.95,fi=41.65,hc=cc+1.98,Ct=[.254,.462,.705],sn=(r,e,t)=>{let n=t-e,i=re((r-e)/n);return n*(i**3-.5*i**4)+Math.max(0,r-t)},pi=r=>hc*(sn(r,ui,ui+1.1)-sn(r,fi-1.2,fi))/(fi-ui-1.15),Ms=r=>Tn*(r-sn(r,29.6,mr)),Ss=r=>Ms(r)+pi(r),uc=r=>(Ss(r+1e-4)-Ss(r-1e-4))*5e3;function fc(r){let e=ui,t=fi;for(let n=0;n<36;n++){let i=(e+t)/2;pi(i)<r?e=i:t=i}return(e+t)/2}var mi=[0,1,2].map(r=>fc(zn+(r+.24)*ut/3-Ne)),ft=43.38;function kn(r){let e=Ct.slice(),t=0,n=.047,i=8.64,s=.17,a=2.13,o=F(r,3.66,4.45,9.67,10.38),c=F(r,9.67,10.38,15.75,16.45),l=F(r,15.75,16.45,21.66,22.35),h=F(r,21.66,22.35,26.21,27.2);for(let S=0;S<3;S++)e[S]=ae(e[S],1,o)+c*((S===0?0:1)-Ct[S])+l*((S===2?1:0)-Ct[S])-h*Ct[S];let u=F(r,5.6,7.32,8.43,9.94),d=F(r,9.29,10.22,11.08,13.74),m=F(r,10.62,11.96,12.47,14.53);i+=2.13*u+.46*o-5.31*d-1.46*m+.382*c,s+=1.574*u-.24*d,a+=-1.29*d+1.03*m+.164*u,t+=.459*u-.26*c+.093*l,n+=.136*u+.093*c;let f=F(r,16.03,17.52,19.67,21.34);s-=.37*f,a+=.216*f,i+=.54*f,t-=.49*f;let g=F(r,20.45,22.4,23.44,25.88);i-=5.32*g,s-=1.86*g,a+=.91*g,n+=.21*g,t-=.16*g;let p=F(r,26.9,28.36,28.36,30.35);t+=.735*p,n+=.163*p,i+=.66*p;let _=Z(r,28.83,31.26),v=Z(r,39.5,42.27);t*=1-_,n*=1-_,s=ae(s,2.42,_)-2.15*v,i=ae(i,12.28,_)-3.43*v,a=ae(a,2.18,_)+.078*v;let b=pi(r);return s-=b*(1-Z(r,37,40.25))*.44,{cuts:e,look:t,alt:n,w:i,x:s,y:a,ink:o,brass:c,sea:l,harp:h}}function gr(r,e={}){let t=kn(r),n=e.rt??r,i=e.action??1;Object.assign(t,e);let s=r>=28.83,a=e.dist??Ss(n),o=pi(r),c=sn(n,14.53,14.92)-sn(n,15.63,16)+sn(n,17.12,17.7)-sn(n,19.36,19.95),l=e.pedal??.63-(a-Tn*c)/(fe*bs),h=-a/fe,u=i*F(r,5.75,6.58,9.52,10.05),d=e.bridgePhase??(r-7.045)*Tn,m=e.bridgeHeight??.85;function f(B){let $=re((B+d)/7.22);return m*x(C*$)**2*(1+(e.skew||0)*(2*$-1))}let g=zn+Ms(mr)-Ms(r)-o,_=s?B=>{let $=(B-g)/ut;if($<0||$>1)return 0;let oe=-.125*x(C*$),me=Z(r,36.19,36.84);for(let Fe of[-Ne,Ne]){let Q=(Fe-g)/ut,K=B-Fe;Q>0&&Q<1&&(oe-=.222*Math.exp(-K*K/.484)*ht(Q*6)*ht((1-Q)*6)),K<0&&Q>0&&(oe+=.076*x(-K*6)*Math.exp(K*.68)*x(C*$))}return oe*me}:u>0?B=>f(B)*u:()=>0,v=0,b=fe,S=[];function E(B){if(!u&&!s)return T(B,0,0);let $=-fe*.88,oe=fe*.88,me=Q=>_(B+Q)+Math.sqrt(fe*fe-Q*Q);for(let Q=0;Q<31;Q++){let K=(oe-$)/3;me($+K)>me(oe-K)?oe-=K:$+=K}let Fe=($+oe)/2;return T(B+Fe,_(B+Fe),me(Fe)-fe)}for(let B=0;B<5;B++){let $=E(-Ne*z(v)),oe=E(Ne*z(v));S=[$,oe],v=Math.asin((oe.z-$.z)/(Ne*2)),b=fe+($.z+oe.z)/2}S.forEach(B=>B.z=0);let L=new Ee().makeTranslation(0,b,0).multiply(new Ee().makeRotationZ(v)).multiply(new Ee().makeTranslation(0,-fe,0)),w=B=>B.clone().applyMatrix4(L),M=e.rolling??re(uc(n)/3),D=x(l*2)*.032*M,P=.046*x(l)*M+.056*x(r*5.9)*F(r,37.5,38,40.7,41.45),N=F(r,30.45,31.5,31.55,32.4)*.195,pe=.022*x(n*2.81),J=T(-.47+N,2.48+pe+D,P),ve=y(J,-.035,-.36),Ge=[];for(let B of[-1,1]){let $=l+(B<0?C:0),oe=de(Ke,.342,$,B*.246),me=y(oe,-.143,.079,0),Fe=y(ve,0,-.025,B*.244),Q=me.clone().sub(Fe),K=Q.length(),Mt=Q.normalize(),qt=.74,Nt=.84,jn=Math.max(0,K-(qt+Nt-.016));Fe.y-=jn,Q.subVectors(me,Fe),K=Q.length(),Q.normalize();let ot=(K*K+qt*qt-Nt*Nt)/(2*K),Ai=Math.sqrt(Math.max(0,qt*qt-ot*ot)),Ti=Fe.clone().addScaledVector(Q,ot).addScaledVector(T(-Q.y,Q.x,0).normalize(),Ai);Ge.push({s:B,H:Fe,knee:Ti,ankle:me,target:oe})}let qe=i*F(r,4.36,5.19,5.34,6.18),pn=i*F(r,5.17,6.19,6.42,7.12),mt=F(r,.484,1.045,1.276,2.064),Dt=F(r,30.7,31.85,32.05,32.69),Xt=F(r,32.32,32.95,33.05,33.58),Ut=F(r,33.32,33.78,33.84,34.35),$n=F(r,42.17,ft,ft+.025,44.04),Ds=F(r,44.06,44.32,44.36,44.85),et=T(.925+N+.048*x(l)*M,3.775+D*.85+.028*x(n*3.03),P*.7),Ln=-.151+.029*x(n*3.14)+.016*x(l*2)*M;Ln+=.105*mt-.3*Dt+.12*Xt+.329*Ut+.087*Ds,et.y+=.085*mt-.16*Dt+.14*Ut-.08*Ds,et.x+=-.205*mt-.45*Xt+.27*Ut;let Dn=mt*2.946,Us=2.62;function Mi(B,$,oe){Ln=ae(Ln,$,oe);let me=B.clone().sub(ps(T(Us,-.077,0),$));et.lerp(me,oe)}Mi(T(1.98,1.565,.015),-1.027,qe),Mi(T(3.77,1.91+.77*x(C*Z(r,5.27,6.43)),.03),-.6,pn),Mi(y(st,0,.07,0),-.744,$n);let Si=(B,$=0,oe=0)=>{let me=ps(T(B,$,oe),Ln);return y(et,me.x*z(Dn)-me.z*x(Dn),me.y,me.x*x(Dn)+me.z*z(Dn))},aa=Si(Us,-.077),oa=Si(.094,.091,.283),bi=jt([y(J,.67,-.19),y(J,1.08,.14),te(y(J,1.22,.49),et,.13),y(et,-.385,-.426),y(et,-.297,-.138),y(et,.015,0)],34),Ei=i*F(r,12.8,14.94,15.15,16.83),Kn=i*F(r,16.02,17.77,19.42,21.22),Ns=i*F(r,21.15,22,25.2,27.59),Fs=F(r,36.9,37.7,40.4,41.57);if($n>1e-4){let B=jt([y(J,.67,-.19),y(J,.891,.089),y(J,.35,.261),y(et,-.207,-.807),y(et,-.324,-.348),et],34);bi=bi.map(($,oe)=>te($,B[oe],$n))}let Os=[],Bs;for(let B of[-1,1]){let $=B>0?Math.max(Ei,Kn,.75*Ns,Fs*(.36+.12*x(r*5))):Math.max(Ei*.94,Fs*(.41-.15*x(r*5)),Kn*.16),oe=y(J,.67,.265,B*.51),me=y(J,-.74+$*.44,.234+$*.685,B*(.586+$*1.14)),Fe=[];for(let Q=0;Q<13;Q++){let K=Q/12,Mt=re($*1.24-.227*(1-K)),qt=.054*x(n*4.4-K*2.6)+.027*x(l*2-K*1.2)*M,Nt=y(me,.965*K,-.62*K+.085*x(C*K),B*.098*x(C*K)),jn=Q===3&&B>0?Math.max(F(r,.02,.37,.41,.84),t.invite||0):0,ot=y(J,-2.52+1.92*K**1.48+.25*Mt,.17-1.02*K+.32*K**3+qt+Mt*(1.03-.61*K),B*(.33+.23*K+Mt*(1.53+1.42*K)));Q===3&&(ot.x-=.135,ot.y+=.015+.305*jn,ot.x+=.18*jn);let Ai=y(te(Nt,ot,.32),-.01,.082+.182*Mt,B*(.128+.04*Mt)),Ti=y(te(Nt,ot,.7),0,-.015+.12*Mt,B*(.11+.08*Mt)),zs=We(Nt,Ai,Ti,ot,24);Q===3&&B===1&&(Bs=zs),Fe.push({spine:zs,i:Q,u:K,s:B,k:Mt,start:Nt,end:ot})}Os.push({s:B,root:oe,wrist:me,spread:$,feathers:Fe})}return Object.assign(t,{t:r,rt:n,pitch:v,cy:b,contacts:S,model:L,global:w,dist:a,wheel:h,pedal:l,body:J,hip:ve,feet:Ge,head:et,angle:Ln,yaw:Dn,muzzle:Si,tip:aa,eye:oa,neck:bi,wing:Os,red:Bs,rolling:M,ground:_,gap:g,lift:u,idx:d,height:m,arch:f,spread:Math.max(Ei,Kn),fan:Kn,play:Ns,D:o,f:s,glance:mt,peck:$n,lean:N,inspect:Dt})}function _r(r){let e=r.w*9/16,t=new En(-r.w/2,r.w/2,e/2,-e/2,.1,180),n=T(r.x,r.y,0);t.position.copy(y(n,40*x(r.look)*z(r.alt),40*x(r.alt),40*z(r.look)*z(r.alt))),t.lookAt(n),t.updateMatrixWorld();let i=new Ee().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s=i.clone().multiply(r.model);return Object.assign(r,{cam:t,vp:i,mvp:s,project:(o,c=!0)=>{let l=o.clone().applyMatrix4(c?s:i);return T(.5+.5*l.x,.5-.5*l.y,l.z)},view:t.position.clone().sub(n).normalize()}),r}var an=(r,e,t,n=12)=>_t(r,i=>e*Math.pow(Math.max(2e-5,x(C*(i*.958+.042))),.68)*(1-.47*i),i=>e*.34*(1-i)+.002,t,n),rn=Be|Te|Tt;function Es(r,e,t,n,i,s=0){let a=r.length;for(let o=0;o<n;o++){let c=O(a-1,(l,h)=>{let u=r[h],d=r[Math.max(0,h-1)],m=r[Math.min(h+1,a-1)],f=o*he/n+l*s,g=Math.atan2(m.y-d.y,m.x-d.x),p=e(l)*z(f);return y(u,-p*x(g),p*z(g),t(l)*x(f))});U(c,o%4===0?.009:.0058,o%5?i:ue,5)}}function dc(r){let e=r.body,{t,rt:n}=r;for(let i of r.wing){let{s,feathers:a,root:o,wrist:c,spread:l}=i;for(let h of a){let{i:u,u:d,k:m,start:f,end:g,spine:p}=h,_=u===3&&s>0,v=.149-.057*d+.049*m,b=u===3?.147:u*.002,S=(M,D=0)=>y(M,0,D,s*b),E=p.map(M=>S(M)),L=E.map((M,D)=>y(M,0,0,s*(.051*(1-D/24)+.005)));_&&(r.red=E,r.redTip=E[24]);let w=_?$e:u<2?Ue:u<8?u%2?Qt:Je:u%2?ue:Ue;if(R(Be|Tt)){an(E,v,w),U(L,M=>.0105*(1-M)+.001,_?Re:u<8?Ue:ze,5);for(let M=0;M<6;M++){let D=.16+M*.109,P=D+.118,N=y(ye(L,P),0,-v*.62*(1-P*.5),s*-.007);U([ye(L,D),N],.0036,_?Re:u<8?Ue:ze,4)}}if(R(Me)){let M=r.explode||0,D=E.map((N,pe)=>y(N,-.26*M,.24*M*(5-u)*.42,s*M*(.64+d*.87)));an(D,v*.84,_?$e:u%3?ze:Ue,8);let P=D.map((N,pe)=>y(N,0,.031*x(pe*C/24),s*(.05*(1-pe/24)+.005)));U(P,.009,_?Re:H,6),G(y(D[1],0,0,.059*s),.029,Rt)}if(R(Te)){let M=E.map((D,P)=>{let N=P/24;return y(D,0,.043*x(N*5.6-n*4+d*2)*N*(1-N)*4+(r.ripple?.(u,N)||0),0)});an(M,v*.96,_?$e:Bn),U(M.map((D,P)=>y(D,0,.056*x(C*P/24),.057*s*(1-P/24))),D=>.004+.008*x(D*C),_?Re:ke,5)}if(R(we)){let M=O(48,P=>{let N=ye(E,P);return y(N,0,(r.vibration?.(u,P)||0)*(s<0?.3:1),0)}),D=_?$e:u%3?ze:H;U(M,_?.023:.0108,D,7),U(M.map((P,N)=>y(P,0,.065*x(C*N/48),s*.016)),.0047,_?$e:Ue,5),G(M[0],.028,H),G(M[48],.018,_?$e:ze),(u===12||u===0)&&U(M.map((P,N)=>y(P,0,(u===0?.078:-.078)*x(C*N/48),0)),.012,ue,6)}}for(let h=0;h<3;h++)for(let u=0;u<8-h;u++){let d=u/(7-h),m=h*.158,f=y(o,-.117*d-.234*h,.064-.228*d-m,s*(.154+.091*x(C*d))),g=a[Math.round(12*d)],p=y(ye(g.spine,.17+.18*(2-h)-d*.13),.085*h,.015-.02*h,s*(.138+.059*h)),_=We(f,y(te(f,p,.43),-.05,.11+.093*l,s*.142),y(te(f,p,.86),0,-.03,s*.072),p,14);if(R(rn)){an(_,.158-.018*h,(u+h)%4===0?ue:h===2?ue:ze);let v=_.map((b,S)=>y(b,0,.002,s*(.047*(1-S/14))));U(v,b=>.007*(1-b)+.001,ue,5)}if(R(Me)&&h<2){let v=_.slice(4).map((b,S)=>y(b,-.43*(r.explode||0),.149*(r.explode||0)*(3-u),s*(r.explode||0)*1.1));an(v,.127,h?Ue:ze,8),U(v.map((b,S)=>y(b,0,0,.04*s*(1-S/10))),.007,H,5)}R(we)&&h===0&&U(_,.009,u%2?ue:Ue,5)}if(R(we|Me)){let h=a.map(d=>d.start),u=a.map(d=>d.end);U(h,.025,H,8),U(u,.011,H,6),xt(o,c,.043,ee)}if(R(Me)){let h=y(o,0,0,s*.305),u=y(c,0,0,s*.244);xt(h,u,.059,H),xt(y(h,-.125,-.124),y(u,-.15,-.106),.027,ee),Ie(u,.111,.171,wt),zt(y(u,0,0,s*.11),12,.099,r.pedal*3)}}}function pc(r){let e=r.body,t=r.explode||0,n=y(e,.44,-.122,.024),i=y(n,-.465,.187),s=y(i,-.391,-.078),a=r.pedal*1.583;for(let m of[-1,1]){let f=m*(.245+t*.45),g=O(69,p=>y(e,.085+1.159*z(p*he),.008+.611*x(p*he)+.071*z(p*he),f));U(g,.046,H),U(g.map(p=>y(p,0,.058,0)),.013,ee);for(let p=0;p<7;p++){let _=g[p*9];k(y(_,0,0,-f),y(_,0,0,f),.021,ee,7),G(_,.045,Rt)}}let o=y(n,0,0,t*.715+1.021),c=y(i,0,0,-t*.42+1.021),l=y(s,0,0,t*.4+1.021);zt(o,24,.301,a,H),zt(c,16,.2,Math.atan2(.187,-.465)*2.5-a*1.5+C/16,ee),zt(l,16,.2,a*1.5+.23,Re);let h=de(y(Ke,0,0,.188),.192,r.pedal),u=de(y(o,0,0,.087),.186,a);xt(h,u,.026,ee),xt(u,y(r.wing[1].root,0,0,.26),.038,H);for(let m of[o,c,l])k(y(m,0,0,-.6-t*.64),y(m,0,0,.13),.035,ee,9),Ie(y(m,0,0,.131),.055,.038,Rt);let d=O(48,m=>y(i,-.26+.79*m,-.488+.075*x(m*3*C+a)*x(C*m)**2,.41+t*.56));U(d,.016,Re),G(d[0],.032,H),G(d[48],.032,H)}function xr(r){let e=r.body,t=r.neck,n=r.head,i=r.muzzle,s=r.t,a=r.rt;if(R(rn)){ie(e,1.238,.668,.625,ze,.102,46,26),ie(y(e,.235,-.033),.962,.604,.602,ue,.181,32,20);for(let p=0;p<7;p++){let _=p/6,v=y(e,-.67,.035,(_-.5)*.7);an(We(v,y(v,-.82,-.21),y(v,-1.28,.107),y(v,-1.76-.28*x(_*C),-.096+.12*_),13),.174,p%2?Qt:Ue)}}R(Me)&&pc(r);let o=p=>.183+.231*(1-p)**2+.069*ht((p-.7)*4),c=p=>o(p)*1.12;if(R(we)){let p=O(41,_=>y(e,(_-.5)*2.51,.125*(_-.5),0));Es(p,_=>.667*x(C*_)**.56,_=>.64*x(C*_)**.56,21,Ue,.66),Es(t,o,c,14,ue,1.17)}if(R(rn)){_t(t,o,c,ze,27);for(let p of[-1,1])for(let _=0;_<7;_++){let v=O(19,b=>{let S=.17+b*.762,E=ye(t,S),L=ye(t,S+.005).sub(E).normalize(),w=1+.247*_+.22*x(S*5);return y(E,-L.y*o(S)*z(w),L.x*o(S)*z(w),c(S)*x(w)*p)});U(v,b=>.001+.0065*x(C*b),_%3?ue:Ue,5)}}if(R(Me)){_t(t,p=>o(p)*.62,p=>c(p)*.62,Je,14);for(let p=0;p<15;p++){let _=p/15,v=O(5,b=>ye(t,Math.min(1,_+b*.062)));_t(v,b=>o(_)*(.89+.092*x(b*C)),b=>c(_)*(.89+.092*x(b*C)),p%3?ze:ee,13),Ie(y(v[3],0,0,c(_)),.032,.023,H,10)}}if(dc(r),R(rn|Me)&&(ie(n,.406,.323,.305,ze,r.angle,36,22),ie(i(-.147,-.072),.322,.292,.274,ze,r.angle,30,18)),R(we)){let p=O(30,_=>i(-.445+_*.86,.025*x(C*_)));Es(p,_=>.315*x(C*_)**.55,_=>.307*x(C*_)**.55,15,ue,.4)}for(let p=0;p<11;p++){let _=p/10,v=i(-.139,.205,(_-.5)*.319),b=i(-.58-.193*x(_*C),.092-.127*_+.027*x(a*4-_*3),(_-.5)*.263),S=We(v,i(-.374,.355,(_-.5)*.361),i(-.47,.157,(_-.5)*.291),b,11);R(rn|Me)&&an(S,.066,p%4?ze:ue,8),R(we)&&p%2===0&&U(S,.009,ue,6)}let l=.026*x(a*4.7-.73)+.017*x(r.pedal*2-1.3)+.026*(r.resonance||0),h=p=>(.06+.35*(1-p)**.78+l)*x(C*p)**.68,u=p=>-.065-h(p)-.056*(1-p),d=p=>.075+.023*x(C*p)-.053*p,m=(r.gape||0)+.043*F(s,32.13,32.5,32.64,32.9),f=O(39,p=>i(.15+2.459*p,d(p)*.43+.04*(1-p)));if(R(rn|Me)&&_t(f,p=>.019+.079*(1-p)**.67+.021*ht((p-.915)*14),p=>.042+.148*(1-p)**.71,H,20),R(rn)){let p=O(37,_=>i(.115+2.461*_,-.049+u(_)*.51-m*(1-_)));_t(p,_=>.016+h(_)*.48+.04*(1-_),_=>.013+.171*x(C*_)**.5+.071*(1-_),fr,25)}for(let p of[-1,1]){let _=O(35,M=>i(.153+2.424*M,-.035-m*M,p*(.043+.161*(1-M)**.72))),v=O(35,M=>i(.155+2.427*M,u(M)-m*M,p*(.016+.093*(1-M)))),b=O(35,M=>i(.146+2.462*M,d(M)+.084*(1-M),p*(.034+.132*(1-M))));if(R(j),U(_,.014,Qt,7),U(v,.012,Re,7),U(b,.011,ue,7),R(Be|Te|Tt))for(let M=1;M<=4;M++){let D=O(28,P=>i(.185+2.269*P,u(P)*(.27+M*.116)-m*P,p*(.033+.19*x(C*P)**.57+.081*(1-P))*(1-.033*M)));U(D,P=>.001+.005*x(C*P),M===4?Re:H,5)}if(R(Me|we)){for(let M=0;M<25;M++){let D=(M+.3)/25,P=ye(v,D),N=ye(_,D);k(P,N,.006+M%4*.001,M%4?ze:H,5),M%4===1&&(G(P,.018,Rt,7),k(N,ye(b,D),.009,ee))}U(v,.019,H),U(_,.019,ee)}R(j);let S=i(.094,.091,p*.283);ie(i(.127,.066,p*.252),.213,.142,.059,Re,r.angle+.113,24,14),ie(S,.109,.109,.039,Je,0,26,13);let E=i(.094,.091,p*.318);Ie(E,.084,.026,ur,28),ge(E,.086,.008,H,36,6);let L=.984*Math.max(r.freeMode?F(a%4.41,3.96,4.028,4.059,4.133):0,...[2.34,5.18,11.84,17.51,26.44,31.69,34.52,40.96,43.45,44.47].map(M=>F(s,M-.074,M,M+.012,M+.103))),w=i(.117-.055*F(s,.25,.57,1.23,2.13)-.036*r.peck,.084-.029*r.inspect+.014*x(a*3.47),p*.346);if(ie(w,.051,.055,.019,Qt,0,20,12),G(y(w,.018,.024,.018*p),.016,tn,9),L>.01&&ie(i(.092,.091+(1-L)*.097,p*.371),.108,.112*L,.017,ue,0,18,8),U(We(i(-.02,.186,.284*p),i(.02,.225,.315*p),i(.143,.204,.294*p),i(.224,.17,.255*p),12),M=>.011+.009*x(C*M),Je,7),ie(i(.413,.079,p*.167),.073,.017,.014,wt,r.angle,14,7),R(Me)){ge(E,.114,.017,ee,36,6);for(let M=0;M<9;M++)k(de(E,.065,M*he/9,.022*p),de(E,.094,M*he/9+.4,.022*p),.006,H,5)}}R(j);let g=We(i(2.488,.031),i(2.58,.075),i(2.684,.028),i(2.62,-.077),12);U(g,p=>.055*(1-p)**.38+.005,Re,10),G(i(2.618,-.067),.014,$e)}function vr(r){let{wheel:e,pedal:t,t:n,rt:i}=r;for(let f of[-1,1]){let g=T(Ne*f,fe);R(j),ge(g,.768,.052,hr,110,12),R(Tt)&&ge(y(g,0,0,.029),.807,.0068,H,118,6),R(j),ge(g,.747,.021,ue,100,7),ge(g,.711,.024,gs,104,8),ge(g,.688,.007,H,94,6);for(let v=0;v<28;v++){let b=v*he/28+e,S=v%2?1:-1,E=de(g,.074,b+S*.54,.078*S),L=de(g,.703,b);k(E,L,.0055,cr,5),k(te(E,L,.934),L,.009,gs,5),v%7===2&&k(de(g,.738,b,.032),de(g,.781,b,.032),.012,$e,6)}Ie(g,.07,.26,ee);for(let v of[-1,1])Ie(y(g,0,0,.08*v),.097,.023,H),Ie(y(g,0,0,.155*v),.045,.045,Rt,8);if(R(Te))for(let v=0;v<5;v++){let b=v*he/5+e*1.24;U(O(27,S=>de(g,.78+.025*x(S*6+v),b+.91*S,.045)),S=>.003+.012*x(C*S),ke,5);for(let S=0;S<4;S++)G(de(g,.766+.055*x(9*v+S),b+S*.14,.056),.01+S*.002,tn,7)}if(R(we|Tt))for(let v=0;v<7;v++){let b=v*he/7+e;if(Math.abs(Math.atan2(x(b-C/2),z(b-C/2)))<.81){let E=de(g,.69,b,.02);k(g,E,.009,en),G(E,.024,H)}}R(j);let p=f===1?1.46:.15,_=f===1?2.83:3.31;ge(g,.883,.028,ci,52,8,p,_),ge(y(g,0,0,.025),.879,.007,H,48,5,p,_);for(let v of[-1,1])k(y(g,0,0,v*.118),de(g,.88,f===1?2.64:2.947,v*.042),.011,ee)}R(j);let s=T(-.51,1.67),a=T(1.134,1.727),o=T(1.245,1.415),c=T(-Ne,fe);function l(f,g,p=.044,_=ci){k(f,g,p,_,14);for(let v of[.035,.965])k(te(f,g,v-.013),te(f,g,v+.013),p+.005,H,12)}l(Ke,s,.056),l(Ke,o,.059),l(s,a,.043),l(a,o,.076),l(o,T(1.09,1.87),.032,ee);for(let f of[-1,1]){let g=y(c,0,0,f*.125);l(g,y(s,0,0,f*.047),.031),l(g,y(Ke,0,0,f*.102),.034);let p=y(o,0,0,f*.083);U(We(p,y(p,.11,-.36),T(1.402,.866,.12*f),T(Ne,fe,.132*f)),_=>.043-.014*_,ci,10),G(p,.052,H)}l(s,T(-.583,1.846),.039,ee),ie(T(-.536,1.838),.353,.074,.203,wt,.014,26,12),ie(T(-.541,1.802),.326,.035,.184,H,0,22,10);let h=T(1.361,1.941,0);U(jt([T(1.1,1.793),T(1.088,1.923),T(1.232,1.984),h],13),.031,ee,9);for(let f of[-1,1]){let g=T(1.127,1.942,.387*f);U(jt([h,y(h,.061,.033,.18*f),T(1.35,1.962,.34*f),g],18),.03,ee,10),k(g,y(g,-.21,-.043),.044,wt,12),G(y(g,-.21,-.043),.044,H),U(We(y(g,-.077,-.025),T(.813,1.601,.21*f),T(1.26,1.76,.166*f),T(1.277,1.35,.085*f)),.009,Je,6)}let u=n>ft?Math.exp(-(n-ft)*5)*.029*x((n-ft)*90):0;k(y(st,0,-.15),st,.021,ee),ie(y(st,u,-.012),.111,.078,.111,H,0,22,12),ie(y(st,u,-.054),.122,.024,.122,Je),G(y(st,u,.072),.022,$e),k(y(st,-.068,-.055),y(st,-.135,.031),.014,ee),G(y(st,-.135,.031),.022,Rt),Ie(Ke,.103,.32,H);let d=y(Ke,0,0,.153),m=y(c,0,0,.153);zt(d,38,.305,t,H),zt(m,20,.305/1.9,t*1.9,ee);for(let f of[-1,1]){let g=y(d,-.03,.308*f),p=y(m,-.017,.161*f);k(g,p,.016,Je,6);for(let _=0;_<31;_++){let v=(_+(t*.305/(d.x-m.x)*31*f%1+1))%31/31,b=te(g,p,v),S=te(g,p,v+.019);k(b,S,.015,ee,6),Ie(y(b,0,0,.011),.009,.021,H,6)}}for(let{s:f,target:g}of r.feet){let p=y(Ke,0,0,.196*f),_=y(g,0,0,-f*.05);xt(p,_,.031,ee),k(y(g,0,0,-f*.07),y(g,0,0,.105*f),.023,H),ie(g,.137,.029,.111,wt,0,12,6);for(let v=-1;v<=1;v++)k(y(g,v*.09,-.02,-.09),y(g,v*.09,-.02,.09),.009,ee)}}function yr(r){for(let{H:e,knee:t,ankle:n,target:i,s}of r.feet){R(j),_t([e,te(e,t,.25),te(e,t,.67),t],o=>.061+.112*(1-o),o=>.06+.047*(1-o),Ue,14),G(t,.077,Re),U(jt([t,te(t,n,.2),te(t,n,.82),n],9),o=>.034+.025*Math.pow(Math.abs(o-.5)*2,3),Re,10);for(let o=0;o<6;o++){let c=.625+o*.056;k(te(t,n,c),te(t,n,c+.01),.043,H,8)}G(n,.058,Re);let a=O(8,(o,c)=>y(i,.189+.062*x(C*o)+.018*z(C*c),.036+.014*x(C*o),.137*(o*2-1)));gt(a,a.map(()=>n),Re);for(let o of[0,2,4,6,8])U(We(n,y(n,.122,-.01),y(a[o],-.052,.024),a[o],8),c=>.034-.023*c,Re,8);ie(y(i,0,.048),.142,.031,.094,Re,0,14,6),R(Me)&&(xt(y(e,0,0,.066*s),y(t,0,0,.066*s),.044,H),xt(y(t,0,0,.066*s),y(n,0,0,.066*s),.025,ee))}}var Mr=["302e34 fff9e6 e4d7ba 777979 151c24 e43020 ef6032 f3ae45 24494b 656051 443d3d 22242a 89432b 9c9b89 ffd873 fff4aa 75b4a9 272430 f29048 e0432e 403838 72adb3 edfcf7 fffffb","44302c ffc875 d7994e 926038 241d24 c73222 e17132 ffbf59 ae6231 d4b78d a9b0bc 51443c 82251c c7d5de ffe6a0 fff2bc 90e7ed 15161c c26b30 bd351c 693917 7acada d7ffff ffffff","003d60 9bfcfa 58cbd5 127498 013956 ff483d ff7c39 ffc672 167a8c d6ffff 83edeb 68f9ef 124c68 c6f7ff ffc977 e4ffff 55ddd9 00273e ff9455 ff714b 296380 28cbd5 dffffb ffffff","685994 fcf4fc b5abff 775bdb 171330 ff3c40 f09262 ffc68b 9972ff fed8a1 a695ff 8676fc 622849 f1deff ffd291 fffbe9 79e2ff 160f2d dcb1ee ec5f6e 937deb 39cde1 d7d5ff ffffff","28384b fff6de d2c7ae 6f8899 1a2336 ef382d ed6e39 ffc468 247784 e3bc82 c1c4c7 242e43 7a3a32 beebef ffd982 fff2af 76ced2 201625 f99249 f9573b 203746 78e6eb deffff ffffff"].flatMap(r=>r.split(" ").flatMap(e=>[0,2,4].map(t=>parseInt(e.slice(t,t+2),16)/255))),Sr=`#version 300 es
precision highp float;
layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec2 uv;layout(location=3)in vec4 mc;
uniform mat4 P;uniform mat3 N;
out vec3 pos,nor;out vec2 st;flat out int kind;flat out int bits;out float opacity;
void main(){gl_Position=P*vec4(a,1.);nor=normalize(N*n);pos=a;st=uv;kind=int(mc.x);bits=int(mc.y);opacity=mc.z;}
`,br=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 res;uniform vec3 cuts,bend,cent,shift,zipper;uniform vec4 anim,fr,ex;uniform float closing;
uniform highp sampler2DArray vista;
float hash(vec2 p){vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 i=floor(p);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 bounds(float y){vec3 d=abs(cent-vec3(y));return cuts+bend*max(vec3(0.),1.-d/mix(cent,1.-cent,step(cent,vec3(y))))*exp(-d*2.5)+shift*clamp((cent-y)/(cent-.184),0.,1.)+1.2*(1.-zipper);}
int world(vec2 q){if(closing>0.999)return 4;vec3 b=bounds(q.y);int id=0;if(q.x>b.x){id=1;if(q.x>b.y){id=2;if(q.x>b.z)id=3;}}return id;}
vec3 screen(vec2 q,int w){
 float Y=(q.y-.5)*fr.x*.5625+fr.y;
 float X=(q.x-.5)*fr.x+fr.z;
 vec2 v=vec2(.5+X/15.+anim.x*.0027+anim.y*.12,clamp(.84-Y/8.3,.002,.998));
 vec3 col=texture(vista,vec3(v,float(w))).rgb;
 vec2 v2=vec2(.5+X/13.+anim.x*.014+anim.y*.22,clamp(.835-Y/7.85,.002,.998));
 vec4 f=texture(vista,vec3(v2,float(w+5)));col=mix(col,f.rgb,f.a);
 if(w==2){float s=anim.z;float k=sin(12.*v.x+v.y*3.+s*.36)+sin(35.*v.x+v.y*11.-s*.53)+sin(58.*v.x+v.y*17.+s*.7);
 col+=vec3(.044,.107,.082)*max(0.,k*.42)*q.y;}
 if(w==3)col+=vec3(.022,.008,.05)*sin(v.x*34.-anim.z+v.y*8.);
 return col;
}
`,Er=`#version 300 es
precision highp float;void main(){vec2 a=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(a*2.-1.,.99995,1.);}
`,Ar=br+`
out vec4 color;
void main(){
 vec2 q=gl_FragCoord.xy/res;int w=world(q);
 vec3 a=screen(q,w);if(closing>0.&&w!=4)a=mix(a,screen(q,4),closing);
 float Y=(q.y-.5)*fr.x*.5625+fr.y;
 float X=(q.x-.5)*fr.x+fr.z;
 float d=abs(Y+.01);float gr=1.-smoothstep(-.01,.02,Y);
 vec3 al=w==0?vec3(.194,.186,.15):w==1?vec3(.89,.61,.31):w==2?vec3(.49,1.,1.):vec3(.8,.66,1.);
 al=mix(al,vec3(1.,.72,.45),closing);
 float road=max(step(X,ex.x),step(ex.y,X));
 road=mix(road,1.,smoothstep(.001,.19,abs(anim.y)));
 float width=fr.x/res.x;
 float ht=1.-smoothstep(.011,.011+width,d);
 float track=1.-smoothstep(.003,.003+width,abs(Y+.072));
 float grain=hash(gl_FragCoord.xy);
 float marks=step(.46,noise(vec2((X+anim.x)*3.,9.)));
 if(ex.z<.5){
 a=mix(a,al,clamp(road*(.8*ht+.41*track*marks),0.,1.));
 if(w==0)a*=1.-.22*gr*noise(vec2((X+anim.x)*1.5,Y*70.))*road;
 else a+=al*gr*.076*noise(vec2(X+anim.x,Y*80.))*road;
 }
 a*=1.-.145*dot(q-.5,q-.5);
 a+=(grain-.5)*(w==0?.055:.018);
 color=vec4(a,1.);
}
`,Tr=br+`
uniform vec3 eye;uniform vec3 palette[120];in vec3 pos,nor;in vec2 st;flat in int kind;flat in int bits;in float opacity;out vec4 color;
void main(){
 vec2 q=gl_FragCoord.xy/res;int w=world(q);if((bits & (1<<w))==0)discard;
 vec3 n=normalize(nor);if(dot(n,eye)<0.)n=-n;
 vec3 light=normalize(vec3(-.37,.84,.53));
 float l=dot(n,light),f=clamp(dot(n,eye),0.,1.),rim=pow(1.-f,2.3);
 int k=kind;vec3 a;
 if(k>31){int c=k-64;a=vec3(c>>16,(c>>8)&255,c&255)/255.;}else a=palette[w*24+k];if(w==0&&k<=23)a=mix(a,palette[96+k],closing);
 vec3 c=a;
 vec3 r=reflect(-eye,n);
 float h=clamp(dot(normalize(eye+light),n),0.,1.);
 float g=hash(gl_FragCoord.xy)-.5;
 if(w==0||w==4){
 vec2 v=st*vec2(9.,190.);
 float dry=noise(v)*.63+noise(v*vec2(2.,3.))*.37;
 float stain=noise(st*vec2(5.3,10.));
 float dark=1.-smoothstep(.07,.22,f+.15*(stain-.5));
 c=a*(.833+.152*l+.135*(stain-.5)+.185*(dry-.45))+.068*max(l,0.);
 c=mix(c,vec3(.084,.101,.133),dark*.8);
 if(k==4||k==0)c+=.32*max(0.,(dry-.62)*3.);
 if(k==1||k==2)c=mix(c,vec3(.44,.503,.537),.27*max(-l,0.));
 if(k==5||k==6||k==18||k==7)c+=vec3(.11,.04,.008)*(1.-f);
 if(w==4||closing>.0){c+=closing*(vec3(.35,.175,.066)*pow(1.-f,1.7)+vec3(.06,.05,.096)*(-l+.25));if(k==7||k==9||k==13)c+=.47*pow(h,14.);}
 c+=g*.037;
 }else if(w==1){
 float ref=.38+.175*r.y+.1*r.x+.48*smoothstep(.29,.42,r.y)-.27*smoothstep(.6,.92,r.y)+.26*exp(-abs(r.y+.35)*17.);
 float brush=.045*noise(st*vec2(44.,490.));
 float spec=pow(h,24.)+.68*pow(max(dot(r,normalize(vec3(.8,.3,.4))),0.),32.);
 c=a*(ref+brush+.23*l)+vec3(1.,.856,.701)*(spec*.81+.32*rim)+a*.25*smoothstep(.3,.34,r.x);
 if(k==12||k==4||k==5)c=a*(.76+.31*l)+vec3(.4,.242,.16)*spec;
 c+=g*.024;
 }else if(w==2){
 if(k==1||k==2||k==3||k==21||k==11||k==8||k==18){
 vec2 uv=q+vec2(n.x,n.y)*(.016+.024*f);
 vec3 thru=screen(uv,2);
 float foam=sin(20.*pos.y+3.*sin(9.*pos.x+anim.z*1.4)+4.*n.z);
 float bath=smoothstep(.01,.04,2.56-pos.y+.095*pos.x+.045*sin(anim.z*3.+pos.x*4.));
 c=mix(thru*.86,a,.22+.37*rim+.17*(1.-bath))*(.93+l*.22);
 c=mix(c,vec3(.012,.41,.61),bath*.31);
 c+=vec3(.18,.58,.59)*pow(1.-f,1.35)+.19*pow(max(0.,foam),8.)*max(r.y,0.);
 c+=vec3(.33,.53,.55)*(1.-smoothstep(.005,.022,abs(2.56-pos.y+.095*pos.x+.045*sin(anim.z*3.+pos.x*4.))));
 c+=.75*pow(h,61.)+.31*pow(max(0.,r.y),14.);
 if(k==18)c=mix(c,a,.58);
 }else c=a*(.837+.212*l)+.41*pow(h,20.)+.105*rim;
 }else{
 c=a*(.83+.25*f+.24*l)+vec3(.086,.039,.155)*rim;
 if(k==4||k==0)c=a*.76;
 if(k==1||k==2||k==7||k==5)c+=a*.21;
 }
 if(k==15||k==22||k==23||k>31)c=a;
 color=vec4(c,opacity);
}
`;var gi={A:"0A307A/1656",B:"0A005061635405/045465685A0A",C:"6101200010091A5A69",D:"0A004061694A0A",E:"60000A6A/0555",F:"60000A/0555",G:"61201001091A5A696535",H:"000A/6000606A/0565",I:"0060/303A/0A6A",J:"006060591A09",K:"000A/60046A",L:"000A6A",M:"0A0035606A",N:"0A006A60",O:"105061695A1A090110",P:"0A005061645505",Q:"105061695A1A090110/476B",R:"0A005061645505/356A",S:"6110100103145667695A1A09",T:"0060/303A",U:"00091A5A6960",V:"003A60",W:"001A355A60",X:"006A/600A",Y:"003560/353A",Z:"00600A6A",0:"105061695A1A090110/0852",1:"12303A/1A5A",2:"011050616355070A6A",3:"0010506163355566695A0A",4:"504006665A/505A",5:"6000054566695A1A09",6:"501003091A5A6965450514",7:"00601A",8:"105061635505146361501001031405091A5A696655",9:"65150401105061693A1A","·":"3536","-":"1565","/":"0A60",":":"3233/3738",".":"3A39","@":"8676563432252728475754587873827040200105193A7A",l:"2030394A",i:"343A/3132",o:"14245465695A2A191514",t:"31384A5A/1454",e:"1767442415192A5A"};gi.H="000A/606A/0565";gi.C="61501001091A5A69";gi.G="61501001091A5A696535";function As(r,e){let t=0;for(let n of r){let i=gi[n];if(i)for(let s of i.split("/")){let a=[];for(let o=0;o+1<s.length;o+=2)a.push([t+parseInt(s[o],16),parseInt(s[o+1],16)]);e(a)}t+=n===" "?5:n==="i"||n==="l"?5.35:n==="@"?11:9.2}return t-2}function It(r){let e="",t=As(r,n=>e+="M"+n.map(i=>i.join(",")).join("L"));return'<svg class="word" aria-hidden="true" viewBox="-1 -1 '+(t+1.5)+' 12" style="width:'+(t+1.5)/12+'em"><path d="'+e+'"/></svg>'}var wr=[],mc=As("@Elliot",r=>wr.push(r));function Rr(r){let e=(i,s,a=-27)=>T((i-.5)*r.w,(.5-s)*r.w*9/16,a).applyMatrix4(r.cam.matrixWorld);if(r.debug){let i=(a,o=16759077)=>{R(j),G(e(a.x,a.y,-24.4),r.w*.0044,q(o),10)},s=(a,o,c=5504990)=>{a=r.project(a),o=r.project(o),R(j,.89),k(e(a.x,a.y,-24.6),e(o.x,o.y,-24.6),r.w*.00104,q(c),6),i(a),i(o)};for(let a of r.feet)s(a.H,a.knee),s(a.knee,a.ankle),s(a.ankle,a.target),s(a.target,Ke);for(let a of[-1,1]){let o=T(Ne*a,fe);s(o,Ke),s(o,T(Ne*a,0));let c=r.project(r.contacts[a===1?1:0],!1);i(c,16730212)}for(let a of r.wing)s(a.root,a.wrist),s(a.root,r.body);for(let a=0;a<r.neck.length-1;a+=3)s(r.neck[a],r.neck[Math.min(a+3,r.neck.length-1)]);s(r.head,r.tip),i(r.project(r.eye),16740181);for(let a=0;a<24;a+=4)s(r.red[a],r.red[a+4],16721232)}if(r.hover!==void 0&&r.hover>=0){let i=r.cuts[r.hover],s=r.hoverY||.53;R(j,.88);for(let a of[-1,1])U([e(i+a*.01,s-.009),e(i+a*.015,s),e(i+a*.01,s+.009)],r.w*.0012,q(16770214))}r.stroke&&r.stroke.length>1&&(R(j,.87),U(r.stroke.map(([i,s])=>e(i,s)),r.w*.00239,q(1648168)));let t=r.cuts[0]>.95&&r.closing<.45,n=.001075;for(let i of[0,1]){R(j,i?.7:.36);for(let s of wr){let a=s.map(([o,c])=>e(.975+(o-mc)*n,.941+c*n*16/9+(i?0:.00133),i?-23:-23.5));U(a,r.w*(i?77e-5:.00108),q((i?!t:t)?16774879:2105651),7)}}}function Cr(r){let n=document.createElement("canvas");n.width=2048,n.height=1152;let i=n.getContext("2d"),s=li(6201),a=r.createTexture(),o=r.TEXTURE_2D_ARRAY;r.bindTexture(o,a),r.texStorage3D(o,12,r.RGBA8,2048,1152,10),r.texParameteri(o,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);let c=(...m)=>{let f=i.createLinearGradient(0,0,0,1152);m.forEach((g,p)=>f.addColorStop(p/(m.length-1),g)),i.fillStyle=f,i.fillRect(0,0,2048,1152)};function l(m,f,g=1,p=!1){i.beginPath(),m.forEach(([_,v],b)=>b?i.lineTo(_,v):i.moveTo(_,v)),p?(i.fillStyle=f,i.fill()):(i.strokeStyle=f,i.lineWidth=g,i.stroke())}function h(m,f,g,p,_=!0,v=1){i.beginPath(),i.arc(m,f,g,0,he),i.fillStyle=i.strokeStyle=p,i.lineWidth=v,_?i.fill():i.stroke()}function u(m,f,g,p){let _=i.createRadialGradient(m,f,0,m,f,g);_.addColorStop(0,p),_.addColorStop(1,p.slice(0,7)+"00"),i.fillStyle=_,i.fillRect(m-g,f-g,g*2,g*2)}function d(m,f,g,p,_=!1){let v=[];for(let b=0;b<=2048;b+=2){let S=b/2048*he,E=0;for(let w=0;w<9;w++)E+=x(S*(2**w+1)+p*3.37*w+2*p)*.53**w;let L=m-f*(.53+.26*E+.091*x(S*7));if(v.push([b,L]),_)for(let w=0;w<4;w++){let M=s()*s()*f*.72;l([[b,L+s()*9],[b-5,L+M*.3],[b-s()*24,L+M]],"#2735350b",s()*2)}}l([...v,[2048,1152],[0,1152]],g,1,!0)}for(let m=0;m<10;m++){switch(i.clearRect(0,0,2048,1152),m){case 0:c("#ecddbf","#f6eed9","#fff8e4","#efdfbe"),h(669,514,85,"#d34c37"),h(669,514,92,"#b7443179",!1,1.1);for(let f=0;f<5;f++)d(720+f*47,265-f*20,"#69767617",11+f,!0);for(let f=0;f<11800;f++){let g=s()*2048,p=s()*1152;l([[g,p],[g+s()*19,p+(s()-.5)*4]],s()>.48?"#78593213":"#ffffff80",s()*.8+.2)}break;case 5:d(903,201,"#32434434",6,!0);for(let f=0;f<194;f++){let g=s()*2048,p=869+s()*165;l([[g,p],[g+s()*125,p-.4]],"#35423c34",.3+s()*1.4)}for(let f=0;f<15;f++){let g=380+s()*460,p=466+s()*139;l([[g-6,p-3],[g,p],[g+4,p-4]],"#293a39a0",1.3)}break;case 1:c("#101016","#201817","#34211e","#17151a"),u(1060,550,543,"#97552a62");for(let f=0;f<1400;f++)h(s()*2048,s()*1152,s()**4*2,"#ffc78948");break;case 6:for(let f=0;f<18;f++){let g=s()*2048,p=s()*1152,_=72+s()*225;for(let v=0;v<4;v++)h(g,p,_-9*v,"#ffbc6433",!1,v===2?3:1.3);for(let v=0;v<90;v++){let b=he*v/90,S=_-(v%5?13:28);l([[g+z(b)*_,p+x(b)*_],[g+z(b)*S,p+x(b)*S]],"#f6b56531",v%5?1.3:3.1)}}break;case 2:c("#b5f1dd","#3ccec8","#087ca3","#022f55"),u(974,370,522,"#94ebdb6c");for(let f=0;f<80;f++){let g=s()*2048,p=s()*55;l([[g,0],[g+p,0],[g-187,832],[g-275,832]],"#dcffed08",1,!0)}for(let f=0;f<7;f++)d(980,168+f*11,"#0038591c",f*2);break;case 7:d(1020,240,"#00355876",11);for(let f=0;f<520;f++){let g=s()*2048,p=s()*1152,_=1+s()**5*6;h(g,p,_,"#c7fff642",!1,1),h(g-_*.32,p-_*.6,_*.24,"#efffff80")}for(let f=0;f<48;f++){let g=960+s()*784,p=537+x(g/170)*134+s()*105,_=4+s()*10;l([[g,p],[g-_,p-_*.3],[g-_*1.7,p+_*.32],[g-_*1.7,p-_*.36],[g-_,p+_*.27]],"#064e665f",1,!0)}break;case 3:c("#09091d","#171337","#241445","#0e1026"),u(1352,690,568,"#6537c054");for(let f=0;f<1300;f++){let g=s()*2048,p=s()*1152;h(g,p,.25+s()**5*1.7,s()>.4?"#fbe0b86a":"#b7bdff7c")}break;case 8:for(let f=0;f<31;f++){let g=[];for(let p=0;p<=256;p++){let _=p*8;g.push([_,650+f*8+x(he*p/256+f*.053)*168+x(he*p/128)*58])}l(g,f%7?"#ae8df32a":"#f6b79262",f%7?1:1.3)}break;case 4:c("#141327","#272348","#674064","#dd8262","#161e3e"),u(1370,770,461,"#ffbe7974"),h(1340,662,127,"#ffd99bc9"),h(1340,662,141,"#ffe2a361",!1,1.6);for(let f=0;f<690;f++)h(s()*2048,s()*765,s()**4*1.83,"#ffd5bb83");d(927,156,"#393255a1",5);break;case 9:d(965,124,"#111933b2",4);for(let f=0;f<920;f++){let g=s()*2048,p=925+s()*225;l([[g,p],[g+s()*104,p]],"#ffa88526",s()+.32)}}r.texSubImage3D(o,0,0,0,m,2048,1152,1,r.RGBA,r.UNSIGNED_BYTE,n)}return r.generateMipmap(o),a}var gc=[50,57,62,66,69,71,74,76,78,81,83,86,88],Ts=(r,e,t=.46,n=.77)=>({time:r,i:e,u:t,power:n,damping:1.85+.055*e,midi:gc[e],voice:"harp",pan:t-.5}),_i=[[22.41,3,.617,1],[23.25,4,.33],[23.67,6,.63],[24.09,5,.37],[24.5,2,.3],[24.72,4,.39],[24.96,7,.53],[25.4,8,.3],[25.67,6,.7],[25.91,4,.43],[26.21,3,.47],[27.13,2,.45],[27.46,4,.44],[27.79,5,.61]].map(r=>Ts(...r));function Ir(r){let{t:e,rt:t}=r;r.freeMode?r.explode=r.explode||0:r.explode=F(e,11.46,12.14,12.45,13.52)*.49;let n=r.plucks||[],i=_i.filter(s=>e>=s.time&&e<s.time+2.7).map(s=>[e-s.time,s]);for(let s of n)t>=s.time&&t-s.time<3&&i.push([t-s.time,s]);r.vibration=(s,a)=>{let o=0;for(let[c,l]of i){let h=Math.abs(s-l.i);if(h>2)continue;let u=l.power*(h===0?1:h===1?.246:.097)*Math.exp(-l.damping*c),d=f=>Math.exp(-155*(Math.abs(f)-c*1.93)**2),m=d(a-l.u)-d(a+l.u)-d(2-a-l.u)+d(2-Math.abs(a-l.u));o+=u*(.151*m+.073*x(C*a)*x(29*c)+.041*x(2*C*a)*x(51*c))*ht(a*14)*ht((1-a)*14)}return o},r.resonance=i.reduce((s,[a,o])=>s+Math.exp(-a*4)*o.power*x(23*a),0),r.ripples=(r.splashes||[]).map(s=>({...s,age:t-s.time})).filter(s=>s.age>=0&&s.age<2.4),e>=17.7&&e<=20.1&&r.ripples.push({age:e-17.7,i:3,u:.83,power:.97}),r.ripple=(s,a)=>{let o=0;for(let c of r.ripples){let l=Math.hypot((s-c.i)*.119,(a-c.u)*1.88),h=c.age-l/2.8;h>0&&(o+=c.power*.184*Math.exp(-h*3.4)*x(14*h)*Math.exp(-.42*l))}return o},r.offroad=r.lift>.01&&e<9.52?1:0}function Pr(r){let{t:e,idx:t,lift:n,contacts:i}=r,s=Z(e,6.05,6.78),a=Z(e,5.19,6.13);if(r.customInk&&(a=1,s=Z(e,5.69,6.31)),!R(Be)||e>=28)return;for(let m of i){let f=m.x>0?1:-1;for(let g=0;g<4;g++){let p=O(45,_=>{let v=m.x-_*(f===1?3.01:4.82);return T(v,r.ground(v)+.016+.012*x(v*9+r.dist*9+g)*_,(g-1)*.023)});R(Be,.64-g*.105),U(p,_=>.001+(.012+.021*ht(_*6))*(1-_*.92),q(g===0?1318689:4474430),6)}}if(e<5.18||e>10.04||a===0)return;let o=7.22,c=T(1.98,1.565,.015),l=T(2.67,3.12,.018),h=T(3.77,1.916,.03),u=(m,f=0)=>{let g=m*a,p=o*m-t,_=r.ground(p),v=ms(c,l,T(3.38,2.85,.02),h,g);return a<1&&v.lerp(r.tip,Math.pow(m,3)),te(v,T(p,_,f),s)},d=O(96,m=>u(m));if(R(Be,1),U(d,m=>.019+.033*x(C*m)**.51+.008*x(28*m),q(2371892),10),s<1){for(let m=0;m<7;m++){let f=d.map((g,p)=>y(g,.022*x(p+m),(.009*m-.021)*x(C*p/96),.023));R(Be,.66-s*.52),U(f,.0065,q(m%2?5394242:1516582),5)}for(let m=0;m<19;m++){let f=m*.618%1,g=ye(d,f);G(y(g,.067*x(m*2),.135*z(91*m),.02),.016+.017*z(m)**2,Je,7)}}if(n>.01){let m=Z(e,6.13,6.92),f=Z(e,6.31,7.05);if(m>0){let g=(S,E,L=0)=>{let w=u(S,.56*E*m);return w.y-=L*m,w},p=S=>.195+.898*(Math.abs(S-.5)*2)**3,_=O(72,S=>g(S,-1)),v=O(72,S=>g(S,1));R(Be),gt(_,v,q(11905676),T(0,1,0));let b=(S,E)=>g(S,E,p(S));gt(O(64,S=>b(S,1)),O(64,S=>b(S,-1)),q(3619641),T(0,-1,0));for(let S of[-1,1]){let E=O(72,w=>g(w,S)),L=O(72,w=>b(w,S));gt(E,L,q(8355953)),U(L,.041,Je),U(E,.041,Qt),U(E.map(w=>y(w,0,.01,.027*S)),.013,ue);for(let w=0;w<34;w++){let M=w/33,D=(w+.5)/33;k(g(M,S,.014),b(Math.min(1,D),S),.008,ue,5)}if(f>0){let w=O(54,M=>y(g(M,S),0,.327*f));U(w,.022,wt,8);for(let M=0;M<=14;M++){let D=M/14,P=g(D,S),N=y(P,0,.361*f);k(P,N,.027,Ue),G(N,.041,M%4?ue:$e)}}}}if(r.offroad)for(let g of[-1,1]){let p=g<0?-t:o-t;k(T(p,-.034),T(p+g*20,-.034),.034,Je)}}}function Lr(r){let{rt:e,t,fan:n,body:i}=r;if(!R(Te))return;let s=z(r.look)>0?1:-1,a=r.ripples.reduce((l,h)=>l+F(h.age,.051,.39,.48,1.46),0);for(let l=0;l<11;l++){let h=l/11,u=e*1.33+l*2.39,d=.103+.73*x(u*.59)+.116*x(3*u),m=-.19+.197*x(u*1.4+l)+.04*d+.118*a*x(l*4),f=.633*Math.sqrt(Math.max(.019,1-(d/1.206)**2-(m/.653)**2))+.038,g=y(i,d,m,f*s),p=z(.59*u+a*1.47),_=.057+.039*(.5+.5*x(l*5)),v=l%3?q(412777):q(16756565);R(Te,.88),ie(g,_*(.5+.5*Math.abs(p)),_*.413,.021,v,.19*x(u),12,7);let b=y(g,-p*_*.64,0);gt([b,y(g,-p*_*1.49,_*.54)],[b,y(g,-p*_*1.49,-_*.54)],v),G(y(g,p*_*.414,_*.097,.021*s),.009,ke,6)}for(let l=0;l<43;l++){let h=(l*.8347+e*.209)%1,u=-.54+h*.97,d=.986*x(l*38.14)+.033*x(e*5+l),m=1-d*d/1.45-u*u/.418;if(m<=0)continue;let f=y(i,d,u,(.63*Math.sqrt(m)+.048)*s),g=.009+.023*z(47*l)**2;R(Te,.68),ge(f,g,.004,ke,13,4),G(y(f,-.36*g,.5*g),.005,tn,6)}let o=r.wing[1].feathers;if(n>.05)for(let l=0;l<12;l++){let h=o[l].spine,u=o[l+1].spine,d=1-Z(t,18.47+l*.043,18.97+l*.04);r.freeMode&&r.steady&&(d=.93);let m=(p,_)=>{let v=p*(.24+.76*d),b=ye(_?u:h,v);return y(b,.193*F(t,17.55,18.06,18.22,18.73)*x(C*p),-.043*x(C*v)+r.ripple(l+_,v),0)};R(Te,.53);let f=O(24,p=>m(p,0)),g=O(24,p=>m(p,1));gt(f,g,q(l%2?5957088:9631973)),d<.975&&U(We(f[24],y(f[24],0,-.094),y(g[24],0,-.067),g[24],8),.012,ke,6)}let c=r.ripples.filter(l=>l.age>=0);t>18.46&&t<21.73&&c.push({age:t-18.46,i:3,u:.9,power:1,automatic:!0});for(let l of c){let h=l.point?T(...l.point):ye(o[l.i].spine,l.u);l.automatic&&(h=T(-2.39,3.431,2.19));for(let u=0;u<19;u++){let d=l.age-.027*u;if(d<0||d>1.63)continue;let m=re(d/.964),f=de(T(-Ne,fe),fe,1.22+.68*x(u*8.18),.028),g=te(h,f,m);g.y+=(.85+.35*z(7*u))*4*m*(1-m),g.x+=.49*x(u*6.82)*x(C*m);let p=(.024+.035*(.5+.5*x(18*u)))*l.power;if(R(Te,1),m<1)ie(g,p,.042+p*.95,p,Bn,.32*x(u),10,6),G(y(g,-p*.31,p*.31,.8*p),p*.38,ke,7);else{let _=re((d-.964)/.63),v=de(T(-Ne,fe),fe+.169*x(C*_),1.22+.68*x(u*8.18)+_*2.87,.084);G(v,p*(1-_),ke,7),u%5===0&&(R(Te,.78*(1-_)),ge(v,.031+_*.134,.008,ke,20,5))}}}}function Dr(r){if(!R(we))return;let e=r.t;if(e>21.59&&e<22.43){let n=Z(e,21.63,22.41),i=ye(r.red,.617),s=y(i,-.16*(1-n),1.08*(1-n),0);ie(s,.062,.091,.062,Bn,0,20,12),G(y(s,-.022,.038,.048),.019,tn)}let t=[..._i.map(n=>[e-n.time,n]),...(r.plucks||[]).map(n=>[r.rt-n.time,n])];for(let[n,i]of t){if(n<0||n>1.08)continue;let s=r.wing[1].feathers[i.i].spine;for(let a of[-1,1]){let o=(i.u+n*1.93*a+4)%2;o=o>1?2-o:o;let c=ye(i.i===3?r.red:s,o),l=y(c,0,r.vibration(i.i,o),.088);R(we,.96*(1-n/1.08)),G(l,.039*i.power,en,10),ge(l,.041+n*.13,.006,ue,21,4)}}}function Ur(r){Ir(r);let{t:e,rt:t}=r;if(r.shift=[0,0,0],r.take=[0,0,0],r.pin=[0,0,0],r.zipper=[1,1,1],e>29){let n=r.project(T(0,0),!1),i=Z(e,30.27,32.57),s=r.project(r.tip),a=r.project(T(zn,0),!1).x;r.cent[2]=ae(.59,1-s.y,i),r.cuts[2]=ae(Ct[2],r.project(T(3.735,0),!1).x,i),r.bend[2]=i*(s.x-r.cuts[2]),r.shift[2]=i*(a-r.cuts[2]);for(let o=0;o<3;o++){let c=[35.27,34.35,33.04][o],l=[36.29,35.38,33.56][o];r.take[o]=Z(e,c,l),r.pin[o]=Z(e,c-(o===2?1.09:.14),c+(o===2?0:.36)),r.zipper[o]=1-Z(e,c-.09,c+(l-c)*.91)}r.closing=Z(e,34.85,36.53),e>36.52&&(r.closing=1)}else if(e>26.97)for(let n=0;n<3;n++){let i=e-27.13-n*.33;i>0&&(r.cent[n]=.6-n*.044,r.bend[n]=.036*x(29*i)*Math.exp(-4.4*i))}}function xi(r,e,t){let n=r.cent[e],i=Math.abs(n-t),s=Math.max(0,1-i/(t>n?1-n:n));return r.cuts[e]+r.bend[e]*s*Math.exp(-i*2.5)+r.shift[e]*re((n-t)/(n-.184))}function on(r,e,t){let n=xi(r,e,t);return T((n-.5)*r.w,(t-.5)*r.w*9/16,-32).applyMatrix4(r.cam.matrixWorld)}function _c(r){let{t:e,rt:t,D:n,gap:i}=r,s=r.w*9/16,a=r.y-s/2,o=(h,u)=>{let d=i+(h+u)*ut/3;return T(d,r.ground(d),0)},c=[16768118,9175031,16752006].map(q);function l(h,u,d=1){let m=c[Math.min(u,2)];G(h,.064*d,q(12217398)),ge(h,.058*d,.014*d,q(16772523),20,6),Ie(y(h,0,0,.065*d),.032*d,.014,m,12)}for(let h=0;h<3;h++){let u=2-h,d=r.take[u],m=r.pin[u],f,g=o(h,0),p=o(h,1),_=ae(0,-a/s,m),v=on(r,u,_);v.z=0;let b=on(r,u,1);if(b.z=0,h===0){let M=r.global(r.tip),D=r.cent[u],P=Z(e,31.4,32.57),N=on(r,u,D);N.z=0,N.lerp(M,P);let pe=Z(e,33.56,34.52);if(g=v.lerp(g,P),e<=33.56){let J=O(44,Ge=>{let qe=on(r,u,ae(_,D,Ge));return qe.z=0,qe.lerp(N,Math.pow(Ge,16)*P)}),ve=O(35,Ge=>{let qe=on(r,u,ae(D,1,Ge*(1-d)));return qe.z=0,qe.x+=.46*x(C*Ge*.87)*x(C*d),qe.lerp(N,Math.pow(1-Ge,9)*P)});f=J.concat(ve.slice(1)),e>32.17&&l(ve[35],0,.82)}else if(e<34.52){let J=M.clone().lerp(p,pe);J.x+=1.19*x(C*pe),J.y+=.66*x(C*pe),f=O(60,ve=>te(g,J,ve).add(T(-.32*x(C*ve)*(1-pe),-.41*x(C*ve)*x(pe*C),0)))}else f=O(64,J=>o(h,J))}else if(d<1){let M=Z(e,h===1?34.4:35.31,h===1?34.94:35.83),D=v.clone().lerp(g,M),P=b.clone().lerp(p,d);P.y+=1.1*x(C*d),f=O(65,N=>te(D,P,N).add(T(-.78*x(C*N)*x(C*d),(.77-1.44*d)*x(C*N)*x(C*d),0)))}else f=O(64,M=>o(h,M));let S=h===0?Z(e,31.2,33.88):re(d*2.85),E=f[f.length-1],L=ae(.0084,.025,S);if(R(j,1),U(f,L,c[h],9),S>.01&&(U(f.map(M=>y(M,0,.005,.026)),.009,q(16774606),6),l(E,h,S)),m>.01&&l(f[0],h,.96*m),R(j,.082+.061*S),U(f,L*2.4,c[h],8),e>36.35&&n<9.35)for(let M=1;M<13;M++){let D=M/13,P=o(h,D);if(h===0&&(R(j,.73),k(y(P,-.061,-.034),y(P,.058,-.032),.005,q(4399411),5)),h===1){let N=(.019+.036*x(C*D))*z(t*3.94+12*M);R(j,.81),G(y(P,0,-.032-Math.abs(N)),.013+.008*x(M)**2,ke,7)}h===2&&(R(j,.73),G(y(P,0,.041*x(t*4+M)),.0095,en,6))}let w=e-mi[h];if(w>0&&w<1.47){let M=re(w*1.54),D=1-M;R(j,.86*D);let P=o(h,.24);for(let N of[-1,1]){let pe=O(27,J=>{let ve=.24+N*M*.97+(J-.5)*.28;return y(o(h,re(ve)),0,.147*x(C*J)*D*x(C*4*J-12*w)*x(C*re(ve)),.043)});U(pe,.017,c[h],6)}for(let N=0;N<10;N++){let pe=N*2.4,J=(.33+.19*x(N))*M,ve=y(P,z(pe)*J,x(pe)*J+.42*M-.29*M*M,.06);G(ve,.005+.025*D,N%3?c[h]:ke,7)}}}R(j);for(let h of[i,i+ut]){let u=h===i?-1:1;if(h>10||h<-10)continue;for(let f of[-.42,.42]){k(T(h,-.61,f),T(h,0,f),.038,q(14063450)),G(T(h,.004,f),.051,q(16768402));for(let g=0;g<3;g++)k(T(h,-.15-g*.123,f),T(h+u*(.27+g*.47),-.15-g*.123,f),.014,q(5782851))}let d=T(h,-.052,0),m=y(d,13*u);k(d,m,.051,q(2892593)),k(y(d,0,.042),y(m,0,.042),.015,q(16764793))}if(e>36.91&&e<41.53)for(let h of r.contacts){if(h.x<i||h.x>i+ut)continue;let u=y(h,0,.008,.069);R(j,1),ie(u,.073,.018,.013,q(16773813),0,16,6),R(j,.21),ie(y(u,0,0,-.003),.127,.046,.012,q(16760450),0,16,6)}if(e>ft){let h=e-ft;for(let u=0;u<3;u++){let d=re((h-u*.13)*1.21);d>0&&d<1&&(R(j,.94*(1-d)),ge(r.global(st),.13+.53*d,.012,q(16771501),34,5,.06,2.85))}}}function Nr(r){Lr(r),Dr(r)}function xc(r){let{t:e,rt:t,ground:n,contacts:i,rolling:s,dist:a}=r;for(let o of i)(e<30.25||o.x<=r.gap||o.x>=r.gap+ut)&&(R(j,.19),ie(y(o,0,-.002),.276,.009,.091,q(1052699),0,18,6));if(!(e>29.71))for(let o=0;o<17;o++){let c=-1.08-o%5*.397,l=8-(o*7.119+a*(.42+.18*(o%4)))%16,h=.3+o*1.399%4.35,u=T(l,h+.061*x(t*2+o),c);R(Be,.26),k(u,y(u,-.12-o%4*.113,-.011),.003,q(6967352),5),R(Me|we,.6),G(u,.004+.009*(.5+.5*z(t*2+o)),en,7),R(Te,.51),ge(y(u,0,.14*x(t+o)),.024+.011*x(o*7),.003,ke,11,4)}}function Fr(r){let e=r.t;if(xc(r),r.manualOrbit&&r.lift<=.01){r.offroad=1;for(let[t,n]of[[Be,2896949],[Me,14920297],[Te,12318448],[we,14006013]])if(R(t,.93)){k(T(-24,-.015),T(24,-.015),.015,q(n),8),R(t,.38);for(let i=0;i<42;i++){let s=i*.55-11.38-r.dist%.55;k(T(s,-.069,.037),T(s+.334,-.069,.037),.009,q(n),6)}}}if(Pr(r),e>30.22)_c(r);else for(let t=0;t<3;t++){let n=r.cuts[t];if(n<=0||n>=1)continue;let i=O(80,a=>on(r,t,a));R(j,.96),U(i,r.w*7e-4,q(16770745),7);let s=(.14+r.rt*.23+t*.371)%1;R(j,.86),U(O(11,a=>on(r,t,re(s+.05*a))),a=>r.w*(69e-5+69e-5*x(C*a)),q(16776945),6)}}var ce=document.querySelector("#film"),A=ce.getContext("webgl2",{antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance",desynchronized:!1});if(!A)throw new Error("WebGL 2 required");function Br(r,e){let t=A.createProgram();for(let[n,i]of[[r,A.VERTEX_SHADER],[e,A.FRAGMENT_SHADER]]){let s=A.createShader(i);if(A.shaderSource(s,n),A.compileShader(s),!A.getShaderParameter(s,A.COMPILE_STATUS))throw Error(A.getShaderInfoLog(s));A.attachShader(t,s)}if(A.linkProgram(t),!A.getProgramParameter(t,A.LINK_STATUS))throw Error(A.getProgramInfoLog(t));return t}var Or=Br(Er,Ar),kt=Br(Sr,Tr),Om=Cr(A),zr=A.createVertexArray();A.bindVertexArray(zr);var kr=A.createBuffer(),vc=A.createBuffer();A.bindBuffer(A.ARRAY_BUFFER,kr);A.bindBuffer(A.ELEMENT_ARRAY_BUFFER,vc);for(let[r,e,t]of[[0,3,0],[1,3,12],[2,2,24],[3,4,32]])A.enableVertexAttribArray(r),A.vertexAttribPointer(r,e,A.FLOAT,!1,48,t);A.useProgram(kt);A.uniform3fv(A.getUniformLocation(kt,"palette"),Mr);var Ve=(r,e)=>A.getUniformLocation(r,e),Vn;function vi(r,e={}){let t=ce.width,n=ce.height,i=_r(gr(r,e));Vn=i,i.bend=i.bend||[.026*F(r,0,.38,.419,.51)+(r>.485?.018*Math.sin((r-.46)*32)*Math.exp(-6*(r-.485)):0),0,0],i.cent=i.cent||[.56,.55,.57],i.closing=0,Ur(i);let[s,a,o]=i.cuts;i.active=i.closing>=1?Tt:(s>0?Be:0)|(a>s?Me:0)|(o>a?Te:0)|(o<1?we:0),dr(i.active),vr(i),yr(i),xr(i),Nr(i);let c=vs();Fr(i),Rr(i);let l=vs(),[h,u]=pr();A.bindVertexArray(zr),A.bindBuffer(A.ARRAY_BUFFER,kr),A.bufferData(A.ARRAY_BUFFER,h,A.STREAM_DRAW),A.bufferData(A.ELEMENT_ARRAY_BUFFER,u,A.STREAM_DRAW),A.viewport(0,0,t,n),A.clearColor(.11,.12,.15,1),A.clear(A.COLOR_BUFFER_BIT|A.DEPTH_BUFFER_BIT);for(let m of[Or,kt])A.useProgram(m),A.uniform2f(Ve(m,"res"),t,n),A.uniform3fv(Ve(m,"cuts"),i.cuts),A.uniform3fv(Ve(m,"bend"),i.bend),A.uniform3fv(Ve(m,"cent"),i.cent),A.uniform3fv(Ve(m,"shift"),i.shift),A.uniform3fv(Ve(m,"zipper"),i.zipper),A.uniform4f(Ve(m,"anim"),i.dist,i.look,i.rt,i.alt),A.uniform4f(Ve(m,"fr"),i.w,i.y,i.x,0),A.uniform4f(Ve(m,"ex"),i.gap,i.gap+ut,i.offroad||0,0),A.uniform1f(Ve(m,"closing"),i.closing),m===Or&&(A.disable(A.DEPTH_TEST),A.disable(A.BLEND),A.drawArrays(A.TRIANGLES,0,3));A.uniform3fv(Ve(kt,"eye"),i.view.toArray()),A.enable(A.DEPTH_TEST),A.enable(A.BLEND),A.blendFunc(A.SRC_ALPHA,A.ONE_MINUS_SRC_ALPHA);let d=i.model.elements;return A.uniformMatrix3fv(Ve(kt,"N"),!1,[d[0],d[1],0,d[4],d[5],0,0,0,1]),A.uniformMatrix4fv(Ve(kt,"P"),!1,i.mvp.elements),A.drawElements(A.TRIANGLES,c,A.UNSIGNED_INT,0),l>c&&(A.uniformMatrix3fv(Ve(kt,"N"),!1,[1,0,0,0,1,0,0,0,1]),A.uniformMatrix4fv(Ve(kt,"P"),!1,i.vp.elements),A.drawElements(A.TRIANGLES,l-c,A.UNSIGNED_INT,c*4)),i.tris=l/3,i}var Gn=48e3,yc=r=>440*2**((r-69)/12),Hn=[62,69,71,74];function Mc(){let r=[],e=(s,a,o,c=.6,l=0,h=1.3)=>r.push({time:s,midi:a,voice:o,power:c,pan:l,len:h});[.115,.594,1.071,1.79].forEach((s,a)=>e(s,Hn[a],["flute","harp","drop","bell"][a],a===3?.55:.83,-.34+a*.237,2.3)),e(.433,83,"spring",.25,-.49),e(.93,65,"air",.25,.04,.65);for(let s=0;s<8;s++)e(2.16+s*.217,[50,57,62,66,69,66,64,57][s],s%2?"harp":"key",.41,.28*x(s),1.08);[[38,45,54,61],[35,42,50,57],[31,38,47,54],[33,40,50,56],[38,45,54,59],[35,42,50,57],[31,38,47,57],[33,40,49,56],[35,42,50,57],[31,38,45,54],[38,45,52,57],[33,40,49,59],[35,42,50,57],[31,38,47,54],[33,40,50,59]].forEach((s,a)=>{let o=a*2+.019;s.forEach((c,l)=>e(o+.04*l,c+(l>1?12:0),l===0?"bass":"air",l?.29:.55,(l-1.5)*.26,2.43)),a>=2&&a<13&&e(o+1.18,s[1]+12,"bass",.34,.07,.75)});for(let s=0;s<15;s++){let a=s*2;for(let o=0;o<8;o++){let c=a+o*.25;if(c<.4||c>29.74)continue;let l=c<4?.44:c<10?.51:c<16?.91:c<22?.53:.52;e(c,61,"chain",l*(o%2?.37:.64),o%2?-.36:.29,.096),(o%4===0||o===5)&&e(c+.007,34,"kick",l*(o===5?.29:.62),0,.34),o%4===2&&e(c,79,"tick",l*.53,.27,.134)}}[[4.06,62],[4.53,69],[5.04,71],[5.89,74],[6.83,76],[7.4,74],[7.78,69],[8.5,66],[9.07,64],[9.56,62]].forEach(([s,a],o)=>e(s,a,"flute",o%4===3?.91:.73,-.24,1.245)),e(4.64,35,"brush",.47,-.22,.92),e(5.187,74,"drop",.44,.28),e(5.281,50,"brush",.77,.41,1.47),e(6.23,42,"brush",.55,-.24,1.27);for(let s=0;s<13;s++)e(6.57+.092*s,48+s%3*7,"tick",.34,.58-s*.06,.097);[50,62,69,71,74,71,69,66,47,59,66,69,71,74,78,76,55,62,66,71,69,66,62,57].forEach((s,a)=>{let o=10+a*.25;e(o,s,a%4?"key":"spring",a%4?.53:.78,.34*x(a*1.32),1.04),e(o+.076,s-12,"tick",.4,-.19,.093)});for(let s=0;s<14;s++)e(13.09+s*.096,55+s,"spring",.21,-.64+s*.087,.73);for(let s=0;s<3;s++)e(16+s*1.84,38-s*2,"swell",.73,-.24+s*.22,2.6);[62,69,71,74,81,76,74,69,66,69,62,59].forEach((s,a)=>e(16.06+a*.485,s,"drop",.69,.44*x(a*1.71),1.49));for(let s=0;s<17;s++)e(19.424+s*.027,72+s*7%19,"drop",.15,.28*x(3*s),.64);r.push(..._i),e(22.407,76,"drop",.43,-.3,.8);for(let s=0;s<12;s++)e(22.49+s*.49,[38,50,45,57,35,47,42,54,31,43,38,50][s],"harp",.39,-.31,1.25);return[28.09,28.54,29.01].forEach((s,a)=>e(s,Hn[a],"flute",.75,.2,1.51)),e(29.67,45,"air",.5,.27,1.48),e(30.23,47,"brush",.39,.22,1.08),e(31.382,47,"tick",.26,.31,.23),e(32.232,81,"spring",.48,.18,1.53),e(32.878,79,"key",.27,.18,.8),e(33.09,62,"pull",.56,.22,.96),e(33.61,69,"brush",.4,.32,.87),[34.48,35.359,36.301].forEach((s,a)=>{e(s,74+a*5,"tick",.65,.18+a*.17,.22),e(s-.62,48+7*a,"pull",.36,-.4+a*.31,.67)}),e(36.414,86,"spring",.47,.56,1.12),mi.forEach((s,a)=>{e(s,Hn[a],"line",.95,-.32+.32*a,2.62),e(s,Hn[a]-24,"bass",.55,.04,1.72),e(s+.078,Hn[a]+12,"drop",.16,.17,1.03)}),e(ft,74,"bell",1,0,2.618),r.sort((s,a)=>s.time-a.time)}var wn=Mc();function Vr(r){let{voice:e,midi:t,power:n,u:i=.49,damping:s=2.87}=r,a=r.len??(e==="harp"?2.31:1.6),o=yc(t),c=li(6253+Math.floor(t*888+r.time*6432)),l=Math.ceil(a*Gn),h=new Float32Array(l),u=0,d=0,m=0,f=0;for(let g=0;g<l;g++){let p=g/Gn,_=p/a,v=he*o*p,b=0,S=c()*2-1;u=.952*u+.048*S,d=.76*d+.24*S;let E=Math.min(1,p*388),L=Math.min(1,(a-p)*18),w=E*L;switch(e){case"flute":{let M=v+.11*x(p*31)+.035*x(p*18);b=.222*(Math.min(1,p*12)*Math.exp(-1.09*p)*Math.min(1,(a-p)*2.38))*(x(M)+.194*x(2*M+.33)+.103*x(3*M)+.041*x(4*M)+d*.26)+.027*d*Math.exp(-7*p);break}case"harp":case"line":{let M=e==="line",D=0;for(let P=1;P<=8;P++)D+=x(Math.PI*P*i)*x(P*v*(1+84e-6*P*P))*Math.exp(-(M?1.65:s)*(.72+.145*P*P)*p)/P**1.2;b=(M?.37:.29)*D+.042*d*Math.exp(-71*p),M&&(b+=.157*x(v*.5+.056*x(14*p))*Math.exp(-1.75*p)+.054*x(v*2.002)*Math.exp(-1.37*p));break}case"bell":{b=.205*(x(v)*Math.exp(-1.343*p)+.47*x(2.018*v+.3)*Math.exp(-1.55*p)+.31*x(2.676*v)*Math.exp(-2.15*p)+.276*x(4.131*v)*Math.exp(-3.5*p)+.224*x(5.37*v)*Math.exp(-6.51*p)+.222*x(1.005*v)*Math.exp(-1.32*p))+.051*S*Math.exp(-130*p);break}case"key":case"spring":{let M=e==="key";b=.182*(x(v+.36*x(v*(M?2.01:3.17))*Math.exp(-22*p))+.56*x(v*(M?2:2.02))*Math.exp(-4.3*p)+.29*x(v*(M?3.01:4.37))*Math.exp(-6*p))*Math.exp(-(M?4.85:3.2)*p)+.047*d*Math.exp(-83*p);break}case"bass":b=.29*(x(v+.11*x(v*2))+.142*x(2*v))*Math.exp(-1.44*p)*Math.min(1,p*20);break;case"air":b=.106*(x(v)+.49*x(v*1.004+.37)+.22*x(v*2.005))*x(Math.PI*_)**1.6;break;case"swell":b=(.12*x(v+.22*x(p*4.2))+.135*x(v*.5)+.223*u)*x(Math.PI*_)**2;break;case"drop":{let M=v+1.7*(1-Math.exp(-44*p))-4.4*(1-Math.exp(-15*p));b=.22*(x(M)+.223*x(2.042*M))*Math.exp(-5.4*p)+.063*x(v*.5)*Math.exp(-2.83*p);break}case"brush":b=.57*(.5*d+.47*u+.05*S)*x(Math.PI*_)**1.16*(.75+.19*x(p*44)+.11*x(p*156));break;case"tick":b=(.21*S+.32*x(v*2.04)+.25*x(v*3.33))*Math.exp(-57*p);break;case"chain":b=(.153*(S-m)+.08*x(v*5.2))*Math.exp(-83*p);break;case"kick":b=.37*x(v+13*(1-Math.exp(-33*p)))*Math.exp(-12*p);break;case"pull":b=.166*x(v*(.5+p*.26)+.25*x(p*39))*x(Math.PI*_)**2+.071*d*x(Math.PI*_);break}m=S,h[g]=b*n*w}return h}var Hr=[[0,1,0],[.079,.119,-.68],[.132,.084,.63],[.232,.082,-.27],[.355,.041,.67],[.501,.036,-.3],[.657,.023,.4]];var yi=class{constructor(){this.on=!1,this.sources=new Set,this.index=0,this.last=-1,this.key="",this.iter=0}enable(e){if(e&&!this.ctx){let t=this.ctx=new AudioContext({sampleRate:Gn,latencyHint:"interactive"}),n=this.mix=t.createGain(),i=t.createWaveShaper(),s=new Float32Array(2049);for(let a=0;a<s.length;a++)s[a]=.96*Math.tanh(1.64*(a/1024-1));i.curve=s,n.connect(i),i.connect(t.destination),this.bus=t.createGain();for(let[a,o,c]of Hr){let l=t.createDelay(1),h=t.createGain(),u=t.createStereoPanner();l.delayTime.value=a,h.gain.value=o,u.pan.value=c,this.bus.connect(l),l.connect(h),h.connect(u),u.connect(n)}}this.ctx&&(this.ctx.resume(),this.mix.gain.setTargetAtTime(e?.92:0,this.ctx.currentTime,.012)),this.on=e,this.last=-1,e||this.stop()}stop(){for(let e of this.sources)try{e.stop()}catch{}this.sources.clear(),this.last=-1}trigger(e,t=0,n=1,i=1){if(!this.on)return;let s=this.ctx,a=Vr(e),o=s.createBuffer(1,a.length,Gn);o.copyToChannel(a,0);let c=s.createBufferSource(),l=s.createStereoPanner(),h=s.createGain();l.pan.value=(e.pan||0)*.83,h.gain.value=i,c.buffer=o,c.playbackRate.value=n,c.connect(h),h.connect(l),l.connect(this.bus),this.sources.add(c),c.onended=()=>{this.sources.delete(c),l.disconnect(),c.disconnect(),h.disconnect()},c.start(s.currentTime+Math.max(0,t))}event(e,t,n=.57,i=0,s=1.23){this.trigger({voice:e,midi:t,power:n,pan:i,time:0,len:s})}clock(e,t,n=1){if(!this.on)return;if(e!==this.key||t<this.last-.125||this.last<0||t>this.last+.59){let s=Math.max(0,t-.034);this.index=wn.findIndex(a=>a.time>=s),this.index<0&&(this.index=wn.length),this.key=e}this.last=t;let i=t+.081*n;for(;this.index<wn.length&&wn[this.index].time<=i;){let s=wn[this.index++];this.trigger(s,(s.time-t)/n,n,e==="show"?1:.84)}}};var _e=r=>document.getElementById(r),Xr=new URLSearchParams(location.search).has("studio"),se=new yi,Jn=_e("stage"),un=(r,e=!1)=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path '+(e?'fill="currentColor" ':"")+'d="'+r+'"/></svg>',ws=un("M6 4L19 12L6 20Z",!0),Sc=un("M4 9A8.5 8.5 0 1 1 4 16 M4 4V9H9");_e("brand").innerHTML=It("FOURFOLD")+It("RIDE THE LINE");_e("reset").innerHTML=un("M12 2A10 10 0 0 1 22 12M22 12A10 10 0 0 1 2 12M2 12A10 10 0 0 1 12 2M9 4V20M15 4V20M4 12H20");_e("hide").innerHTML=un("M3 8V4H7M17 4H21V8M3 16V20H7M17 20H21V16");_e("back").innerHTML=un("M19 12H4L10 6M4 12L10 18")+It("BACK");_e("end").innerHTML=ws+It("RIDE THE LINE");var bc=["INK","BRASS","TIDE","STRINGS"],Ec=["DRAW AN ARCH","HOLD TO OPEN","SWEEP THE WING","PLUCK A STRING"],W="home",Se=-1,Wt=0,Pt=0,Vt=0,ln=0,rt=0,cn=0,hn=0,qr=0,fn=1,Ce=!1,Qe=!1,Pn=!1,Rs=-1,Yr=0,vt=Ct.slice(),be=[0,0,1],Ht=-1,Cs=.5,xe=null,Lt=new Map,Xn=null,at=null,Rn=0,qn=0,dn=!1,Gr=0,Wr=.63;var Gt=null,je=[],Cn=[],In=[],Xe=!0,dt=null,Is=performance.now(),yt=(r,e,t)=>Math.max(r,Math.min(e,t));function pt(){let r=Se>=0||W==="show"||W==="done",e=Se===0||W==="home";_e("brand").hidden=r,_e("back").hidden=!r,_e("back").style.color=e?"#24272b":"#fff3dd",_e("watch").innerHTML=(W==="show"||W==="done"?Sc:ws)+It(W==="show"||W==="done"?"REPLAY":"FILM"),_e("watch").setAttribute("aria-label",W==="show"||W==="done"?"Replay film":"Play film"),_e("play").innerHTML=Ce||W==="done"?ws:un("M8 5V19M16 5V19").replace('class="icon"','class="icon" style="stroke-width:3.15"'),_e("play").setAttribute("aria-label",Ce?"Resume":"Pause"),_e("tempo").innerHTML=It(fn===1?"1X":".35X"),_e("sound").innerHTML=un("M3 9H7L12 5V19L7 15H3Z "+(se.on?"M16 9Q19 12 16 15M18.5 6Q24 12 18.5 18":"M16 9L22 15M16 15L22 9")),_e("sound").setAttribute("aria-label",se.on?"Mute":"Enable sound"),_e("hint").innerHTML=W==="home"&&Wt!==15?It("DRAG A LINE  ·  TAP A WORLD"):"",_e("note").innerHTML=Se>=0?It(bc[Se]+"   /   "+Ec[Se]):"",_e("end").hidden=W!=="home"||Wt!==15,Jn.classList.toggle("quiet",Qe),Xe=!0}function He(){Yr=performance.now()+2650,Qe||Jn.classList.remove("quiet")}function Ls(){W="home",Vt=2.83,Se=-1,rt=0,qn=0,dn=!1,Gt=null,je=[],In=[],Cn=[],cn=hn=0,Ce=!1,be=[0,0,1],Ht=-1,at=null,Wt===15&&(Rs=Pt),se.stop(),pt(),He()}function Wn(r){W==="home"&&(!se.on&&!Yn&&se.enable(!0),W="world",Se=r,Wt|=1<<r,rt=0,cn=0,hn=0,Gt=null,dn=!1,Ce=!1,Ht=-1,at=null,se.event(["brush","spring","drop","harp"][r],[66,69,74,76][r],.41,-.55+.36*r,.87),pt(),He())}function Zr(){if(Qe=!1,W==="world"){qr=dt?.t??2.83,W="back",hn=0,dn=!1,je=[],Ce=!1,He();return}Ls()}function Ps(r=0){Ls(),W="show",ln=r,Ce=!1,Qe=!1,fn=1,Pn=!1,pt(),He()}function Jr(){if(W==="done"){Ps();return}Ce=!Ce,Ce&&se.stop(),pt(),He()}function $r(){be=[0,0,1],vt=Ct.slice(),at=null,Ht=-1,Xe=!0,He()}function Ac(){se.enable(!se.on),pt(),He()}function Kr(){fn=fn===1?.35:1,se.stop(),pt(),He()}function jr(){Qe=!Qe,pt(),He()}var Yn=!1,Zn={watch:()=>{!se.on&&!Yn&&se.enable(!0),Ps()},play:Jr,sound:()=>{Ac(),Yn=!se.on},reset:$r,back:Zr,hide:jr,tempo:Kr,end:()=>{!se.on&&!Yn&&se.enable(!0),Ps(26.78)}};for(let[r,e]of Object.entries(Zn)){let t=_e(r),n=-1e3;t.onpointerup=i=>{i.pointerType==="touch"&&i.isPrimary&&(i.preventDefault(),n=performance.now(),e(),t.blur())},t.onclick=i=>{i.detail&&performance.now()-n<620||(e(),t.blur())}}window.addEventListener("keydown",r=>{if(r.repeat||r.metaKey||r.ctrlKey||r.altKey)return;let e=r.key.toLowerCase(),t={" ":Jr,escape:Zr,r:$r,a:Zn.watch,m:Zn.sound,h:jr,s:Kr,d:()=>{Pn=!Pn,Xe=!0},1:()=>Wn(0),2:()=>Wn(1),3:()=>Wn(2),4:()=>Wn(3)}[e];t&&(r.preventDefault(),t())});function Qr(){if(Xr)return;let r=ce.getBoundingClientRect(),e=Math.round(Math.min(1920,Math.max(640,r.width*Math.min(2,devicePixelRatio)))/16)*16;e!==ce.width&&(ce.width=e,ce.height=e*9/16,Xe=!0)}window.addEventListener("resize",Qr);function Tc(r,e){return r===0?Math.min(9.14,Gt?5.73+e:4.39+e):r===1?Math.min(14.96,10.42+e):r===2?e<4.56?16.43+e:ae(20.99,18.128,Z(e,4.56,5.97)):Math.min(25.7,21.99+e)}function ea(r){let e,t={},n=W==="world"||W==="back",i=0,s=!1;if(W==="show"||W==="done"){W==="show"&&(ln=Math.min(di,ln+r)),e=ln,ln>=di&&W!=="done"&&(W="done",Ce=!0,Qe=!1,pt(),He()),Ce||se.clock("show",ln,fn);let a=kn(e);t={look:a.look+be[0],alt:a.alt+be[1],w:a.w*be[2],debug:Pn}}else{Pt+=r,Vt+=r,Gr+=r*Tn,n?(W==="back"?(hn+=r,i=1-Z(hn,.103,.826),e=qr,hn>=.834&&(Ls(),n=!1,e=2.832,i=0)):(cn+=r,i=Z(cn,0,.65),cn>.65&&(rt+=r),e=Tc(Se,rt)),s=rt>5.911):e=Math.min(Vt,2.83);let a=n&&(Se===2&&rt>1.021&&rt<3.63||Se===1&&rt>3.76&&rt<4.72);if(Wr-=r*Tn/(fe*bs)*(a?0:1),qn=ae(qn,dn?1:0,1-Math.exp(-r*5.91)),!Ce){let f=n?[4,10,16,22][Se]+rt%5.83:Pt%28;se.clock(n?"w"+Se:"home",f,fn)}let o=vt.map((f,g)=>ae(f,g>=Se?1:0,i)),c=[0,0,0],l=[.551,.53,.5],h=n?W==="back"?1-Z(hn,0,.562):Z(cn,.64,1.27):0;if(!n&&Vt<1.51&&(c[0]=.044*F(Vt,.026,.38,.42,.56)+(Vt>.48?.017*x((Vt-.46)*32)*Math.exp(-6*(Vt-.48)):0)),Wt===15&&W==="home"){let f=(Pt-Rs)%4.9;c[0]+=.038*F(f,.21,.55,.64,.85)+.013*x(27*(f-.78))*F(f,.69,.81,.83,1.44)}if(xe?.kind==="seam"&&(l[xe.i]=1-xe.y,c[xe.i]=xe.b),at){let f=Rn-at.time;f>1.17?at=null:(c[at.i]=at.v*x(f*24+.61)*Math.exp(-6.2*f),l[at.i]=at.cent)}let u=kn(0),d=kn(e);n&&(Se===1&&(d.w=9.42,d.x=.061,d.y=2.204,d.look=-.292,d.alt=.106),Se===2&&(d.w=9.31,d.x=-.162,d.y=2.188,d.look=-.317,d.alt=.093),Se===3&&(d.w=8.87,d.x=-.106,d.y=2.14,d.look=-.182,d.alt=.107));let m=n?h:0;t={manualOrbit:Math.abs(be[0])+.2*Math.abs(be[1])>.016,invite:Wt===15&&W==="home"?F((Pt-Rs)%4.9,.08,.51,.62,.97):0,rt:Pt,dist:Gr,pedal:Wr,rolling:1,cuts:o,bend:c,cent:l,debug:Pn,freeMode:!0,action:n?h:1,steady:s,explode:qn*i,plucks:Cn,splashes:In,stroke:je,customInk:!!Gt,bridgeHeight:Gt?.height??.85,skew:Gt?.skew||0,look:be[0]+ae(u.look,d.look,m),alt:be[1]+ae(u.alt,d.alt,m),w:ae(u.w,d.w,m)*be[2],x:ae(u.x,d.x,m),y:ae(u.y,d.y,m),hover:n?-1:Ht,hoverY:Cs}}dt=vi(e,t),Jn.style.setProperty("--label",dt.cuts[0]>.115&&dt.closing<.34?"#2c2a27":"#fff1dd"),Xe=!1}function ta(r){let e=Math.max(0,Math.min(.087,(r-Is)/1e3));Is=r,Rn+=e,(!Ce||Xe||at)&&ea(Ce?0:e*fn),!Qe&&W==="show"&&!Ce&&r>Yr&&Jn.classList.add("quiet"),requestAnimationFrame(ta)}function na(r){let e=ce.getBoundingClientRect();return{x:re((r.clientX-e.left)/e.width),y:re((r.clientY-e.top)/e.height),x0:r.clientX,y0:r.clientY}}function ia(r,e){if(!dt||W!=="home")return-1;let t=Math.max(.011,14/ce.clientWidth),n=-1;for(let i=0;i<3;i++){let s=Math.abs(xi(dt,i,1-e)-r);s<t&&(t=s,n=i)}return n}function wc(r,e){for(let t=0;t<3;t++)if(r<xi(dt,t,1-e))return t;return 3}function Rc(r,e){let t=1/0,n=null;for(let i of dt.wing[1].feathers){let s=i.i===3?dt.red:i.spine;for(let a=0;a<s.length-1;a++){let o=dt.project(s[a]),c=dt.project(s[a+1]),l=c.x-o.x,h=(c.y-o.y)*.5625,u=re(((r-o.x)*l+(e-o.y)*.5625*h)/(l*l+h*h+1e-11)),d=Math.hypot(r-o.x-l*u,(e-o.y)*.5625-h*u);if(d<t){t=d;let m=(a+u)/(s.length-1);n={d,i:i.i,u:yt(.035,.965,m),point:ye(s,m).toArray()}}}}return n}function sa(r,e,t=!1){let n=Rc(r,e);if(!n||!t&&n.d>.067)return;let i=xe.speed||.67;if(Se===3){if(xe.last===n.i&&Rn-xe.lastAt<.17)return;let s=Ts(Pt,n.i,n.u,.43+.58*i);Cn.push(s),Cn=Cn.slice(-36),se.trigger(s)}else{if(Rn-xe.lastAt<.065&&!t)return;In.push({...n,time:Pt,power:.54+.61*i}),In=In.slice(-7),se.event("drop",65+n.i,t?.54:.29,r-.5,.97)}xe.last=n.i,xe.lastAt=Rn,Xe=!0}ce.onpointerdown=r=>{if(r.preventDefault(),Qe){Qe=!1,pt(),He();return}He();let e=na(r);if(Lt.set(r.pointerId,e),ce.setPointerCapture(r.pointerId),Lt.size===2){let[i,s]=[...Lt.values()];Xn={d:Math.hypot(i.x0-s.x0,i.y0-s.y0),zoom:be[2]},xe=null,dn=!1;return}let t=ia(e.x,e.y),n=t>=0?"seam":"orbit";W==="world"&&r.button===0&&!r.shiftKey&&!Ce&&(n=["draw","open","tide","harp"][Se]),xe={...e,start:e,ox:be[0],oy:be[1],kind:n,i:t,b:0,moved:!1,last:-1,lastAt:-10,pid:r.pointerId,speed:.7},n==="open"&&(dn=!0,se.event("spring",57,.59)),n==="draw"&&(je=[[e.x,e.y]]),(n==="tide"||n==="harp")&&sa(e.x,e.y,!0),Xe=!0};ce.onpointermove=r=>{let e=na(r);if(He(),Lt.has(r.pointerId)&&Lt.set(r.pointerId,e),Xn&&Lt.size>1){let[s,a]=[...Lt.values()];be[2]=yt(.43,2.18,Xn.zoom*Xn.d/Math.max(2,Math.hypot(s.x0-a.x0,s.y0-a.y0))),Xe=!0;return}if(!xe){Ht=ia(e.x,e.y),Cs=e.y,ce.style.cursor=Ht>=0?"ew-resize":W==="world"&&!Ce?"crosshair":"grab",Xe=!0;return}let t=xe;if(t.pid!==r.pointerId)return;let n=e.x-t.start.x,i=e.y-t.start.y;if(t.speed=re(Math.hypot(e.x-t.x,e.y-t.y)*46),Math.hypot(e.x0-t.start.x0,e.y0-t.start.y0)>5&&(t.moved=!0),t.kind==="seam"){let s=t.i<2?vt[t.i+1]-.039:.977,a=t.i?vt[t.i-1]+.039:.023,o=vt[t.i];vt[t.i]=yt(a,s,e.x),t.b=yt(Math.max(-.013,a-vt[t.i]),Math.min(.013,s-vt[t.i]),(e.x-o)*.28),t.y=yt(.11,.89,e.y),Ht=t.i,Cs=t.y}else if(t.kind==="orbit"&&t.moved)be[0]=t.ox-n*6.65,be[1]=yt(-1.12,1.19,t.oy+i*3.41);else if(t.kind==="draw")je.push([e.x,e.y]);else if(t.kind==="tide"||t.kind==="harp"){let s=Math.max(1,Math.min(16,Math.ceil(Math.abs(e.y-t.y)*116)));for(let a=1;a<=s;a++)sa(ae(t.x,e.x,a/s),ae(t.y,e.y,a/s))}t.x=e.x,t.y=e.y,Xe=!0};function ra(r,e=!1){if(Lt.delete(r.pointerId),Lt.size<2&&(Xn=null),!xe||xe.pid!==r.pointerId)return;let t=xe;if(xe=null,dn=!1,Xe=!0,e){je=[];return}if(t.kind==="seam")!se.on&&!Yn&&se.enable(!0),at={time:Rn,i:t.i,cent:yt(.12,.88,1-t.y),v:yt(-.019,.019,t.b*2+.009)},se.event("harp",[62,69,71][t.i],.66,vt[t.i]-.5),Wt===15&&t.i===0&&!t.moved&&Zn.end();else if(t.kind==="draw"){let n=je.map(a=>a[1]),i=je.map(a=>a[0]),s=je[je.length-1];Gt=je.length>3?{height:.45+re((Math.max(...n)-Math.min(...n))*2.9)*.76,skew:yt(-.46,.46,(s[1]-je[0][1])*1.71)}:{height:.86,skew:0},rt=0,cn=.96,je=[],se.event("brush",48,.55,0,1.01)}else if(t.kind==="open")se.event("key",69,.48);else if(!t.moved&&t.kind==="orbit"){if(Qe){Qe=!1,pt();return}W==="home"?Wn(wc(t.x,t.y)):W==="done"&&Zn.watch()}}ce.onpointerup=r=>ra(r);ce.onpointercancel=r=>ra(r,!0);ce.onpointerleave=()=>{xe||(Ht=-1,Xe=!0)};ce.oncontextmenu=r=>r.preventDefault();ce.addEventListener("wheel",r=>{r.preventDefault(),be[2]=yt(.41,2.4,be[2]*Math.exp(r.deltaY*.001)),Xe=!0,He()},{passive:!1});Xr?(Jn.classList.add("quiet"),window.paint=(r,e={},t=1280)=>{ce.width!==t&&(ce.width=t,ce.height=t*9/16);let n=vi(r,e);return[n.tris,n.tip,n.redTip,A.getError()]},window.drawAt=r=>vi(r).tris,window.pose=()=>Vn,window.paint(.04)):(Qr(),pt(),He(),ea(0),Is=performance.now(),requestAnimationFrame(ta));window.inspectFold=()=>({mode:W,index:Se,visited:Wt,rt:Pt,film:ln,paused:Ce,elapsed:rt,expand:qn,cuts:vt,cam:be,debug:Pn,hidden:Qe,sound:se.on,plucks:Cn.length,spray:In.length,drawn:Gt,triangles:Vn?.tris,view:[ce.width,ce.height],fps:0,pose:Vn?.t,renderer:A.getParameter(A.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL||A.RENDERER)});})();
