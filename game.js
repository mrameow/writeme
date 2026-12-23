(()=>{var zx=Object.defineProperty;var Hx=(n,t)=>{for(var e in t)zx(n,e,{get:t[e],enumerable:!0})};var yp=0,pd=1,vp=2;var dr=1,Mp=2,vo=3,Ds=0,Mn=1,oi=2,fr=0,Mo=1,za=2,md=3,gd=4,bp=5;var pr=100,Sp=101,wp=102,Ep=103,Tp=104,Ap=200,Rp=201,Cp=202,Pp=203,xd=204,_d=205,Ip=206,Lp=207,Dp=208,Np=209,Up=210,Fp=211,Op=212,Bp=213,kp=214,uc=0,dc=1,fc=2,to=3,pc=4,mc=5,gc=6,xc=7,yd=0,zp=1,Hp=2,Hi=0,vd=1,Md=2,bd=3,Sd=4,wd=5,Ed=6,Td=7;var Ad=300,os=301,Ns=302,Ha=303,Va=304,As=1e3,Di=1001,_c=1002,We=1003,Yc=1004;var Rd=1005;var Un=1006,Vp=1007;var mr=1008;var Gn=1009,Cd=1010,Pd=1011,bo=1012,$c=1013,yi=1014,Bn=1015,vi=1016,Zc=1017,Jc=1018,gr=1020,Id=35902,Ld=35899,Dd=1021,Nd=1022,Mi=1023,Ui=1026,Vi=1027,So=1028,Kc=1029,Us=1030,jc=1031;var Qc=1033,Ga=33776,Wa=33777,Xa=33778,qa=33779,th=35840,eh=35841,nh=35842,ih=35843,sh=36196,rh=37492,oh=37496,ah=37488,lh=37489,Ya=37490,ch=37491,hh=37808,uh=37809,dh=37810,fh=37811,ph=37812,mh=37813,gh=37814,xh=37815,_h=37816,yh=37817,vh=37818,Mh=37819,bh=37820,Sh=37821,wh=36492,Eh=36494,Th=36495,Ah=36283,Rh=36284,$a=36285,Ch=36286;var ha=2300,yc=2301,cc=2302,nd=2303,id=2400,sd=2401,rd=2402;var Gp=3200;var Ph=0,Wp=1,as="",an="srgb",ua="srgb-linear",da="linear",Ie="srgb";var hc=7680;var Xp=519,qp=512,Yp=513,$p=514,Ud=515,Zp=516,Jp=517,Fd=518,Od=519,Bd=35044;var kd="300 es",si=2e3,eo=2001;function Vx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Gx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gx.Float16Array=Float16Array);function Wx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kp(){let n=fa("canvas");return n.style.display="block",n}var L0={},no=null;function pa(...n){let t="THREE."+n.shift();no?no("log",t,...n):console.log(t,...n)}function jp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=jp(n);let t="THREE."+n.shift();if(no)no("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function $t(...n){n=jp(n);let t="THREE."+n.shift();if(no)no("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ni(...n){let t=n.join(" ");t in L0||(L0[t]=!0,jt(...n))}function Qp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var tm={[uc]:uc,[fc]:gc,[pc]:pc,[to]:mc,[dc]:dc,[gc]:fc,[xc]:xc,[mc]:to},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ru=Math.PI/180,vc=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function fe(n,t,e){return Math.max(t,Math.min(e,n))}function Xx(n,t){return(n%t+t)%t}function Cu(n,t,e){return(1-e)*n+e*t}function Ih(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function em(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function nm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Xd=class Xd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xd.prototype.isVector2=!0;var lt=Xd,Te=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);g=Math.sin(g*y)/E,a=Math.sin(a*y)/E,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qd=class qd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(D0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(D0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pu.copy(this).projectOnVector(t),this.sub(Pu)}reflect(t){return this.sub(Pu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qd.prototype.isVector3=!0;var I=qd,Pu=new I,D0=new Te,Yd=class Yd{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],m=s[3],g=s[6],y=s[1],E=s[4],M=s[7],T=s[2],S=s[5],x=s[8];return r[0]=o*_+a*y+l*T,r[3]=o*m+a*E+l*S,r[6]=o*g+a*M+l*x,r[1]=c*_+h*y+u*T,r[4]=c*m+h*E+u*S,r[7]=c*g+h*M+u*x,r[2]=d*_+f*y+p*T,r[5]=d*m+f*E+p*S,r[8]=d*g+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Iu.makeScale(t,e)),this}rotate(t){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Iu.makeRotation(-t)),this}translate(t,e){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Iu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Yd.prototype.isMatrix3=!0;var ne=Yd,Iu=new ne,N0=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),U0=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qx(){let n={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ua]:{primaries:t,whitePoint:i,transfer:da,toXYZ:N0,fromXYZ:U0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:N0,fromXYZ:U0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var ye=qx();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ur,Mc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ur===void 0&&(Ur=fa("canvas")),Ur.width=t.width,Ur.height=t.height;let s=Ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ur}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ns(e[i]/255)*255):e[i]=ns(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yx=0,io=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lu(s[o].image)):r.push(Lu(s[o]))}else r=Lu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var $x=0,Du=new I,Fn=class n extends Fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Di,s=Di,r=Un,o=mr,a=Mi,l=Gn,c=n.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Fs(),this.name="",this.source=new io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Ad;Fn.DEFAULT_ANISOTROPY=1;var $d=class $d{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(f+1)/2,T=(g+1)/2,S=(h+d)/4,x=(u+_)/4,v=(p+m)/4;return E>M&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=S/i,r=x/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=v/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=v/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$d.prototype.isVector4=!0;var Be=$d,bc=class extends Fi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new io(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends bc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ma=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qc=class qc{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zx,t,Jx)}lookAt(t,e,i){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ss.crossVectors(i,qn),Ss.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ss.crossVectors(i,qn)),Ss.normalize(),Pl.crossVectors(qn,Ss),s[0]=Ss.x,s[4]=Pl.x,s[8]=qn.x,s[1]=Ss.y,s[5]=Pl.y,s[9]=qn.y,s[2]=Ss.z,s[6]=Pl.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],m=i[10],g=i[14],y=i[3],E=i[7],M=i[11],T=i[15],S=s[0],x=s[4],v=s[8],L=s[12],R=s[1],D=s[5],k=s[9],C=s[13],N=s[2],F=s[6],H=s[10],z=s[14],Y=s[3],W=s[7],et=s[11],ot=s[15];return r[0]=o*S+a*R+l*N+c*Y,r[4]=o*x+a*D+l*F+c*W,r[8]=o*v+a*k+l*H+c*et,r[12]=o*L+a*C+l*z+c*ot,r[1]=h*S+u*R+d*N+f*Y,r[5]=h*x+u*D+d*F+f*W,r[9]=h*v+u*k+d*H+f*et,r[13]=h*L+u*C+d*z+f*ot,r[2]=p*S+_*R+m*N+g*Y,r[6]=p*x+_*D+m*F+g*W,r[10]=p*v+_*k+m*H+g*et,r[14]=p*L+_*C+m*z+g*ot,r[3]=y*S+E*R+M*N+T*Y,r[7]=y*x+E*D+M*F+T*W,r[11]=y*v+E*k+M*H+T*et,r[15]=y*L+E*C+M*z+T*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],y=l*f-c*d,E=a*f-c*u,M=a*d-l*u,T=o*f-c*h,S=o*d-l*h,x=o*u-a*h;return e*(_*y-m*E+g*M)-i*(p*y-m*T+g*S)+s*(p*E-_*T+g*x)-r*(p*M-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=e*a-i*o,E=e*l-s*o,M=e*c-r*o,T=i*l-s*a,S=i*c-r*a,x=s*c-r*l,v=h*_-u*p,L=h*m-d*p,R=h*g-f*p,D=u*m-d*_,k=u*g-f*_,C=d*g-f*m,N=y*C-E*k+M*D+T*R-S*L+x*v;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=(a*C-l*k+c*D)*F,t[1]=(s*k-i*C-r*D)*F,t[2]=(_*x-m*S+g*T)*F,t[3]=(d*S-u*x-f*T)*F,t[4]=(l*R-o*C-c*L)*F,t[5]=(e*C-s*R+r*L)*F,t[6]=(m*M-p*x-g*E)*F,t[7]=(h*x-d*M+f*E)*F,t[8]=(o*k-a*R+c*v)*F,t[9]=(i*R-e*k-r*v)*F,t[10]=(p*S-_*M+g*y)*F,t[11]=(u*M-h*S-f*y)*F,t[12]=(a*L-o*D-l*v)*F,t[13]=(e*D-i*L+s*v)*F,t[14]=(_*E-p*T-m*y)*F,t[15]=(h*T-u*E+d*y)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,m=o*u,g=a*u,y=l*c,E=l*h,M=l*u,T=i.x,S=i.y,x=i.z;return s[0]=(1-(_+g))*T,s[1]=(f+M)*T,s[2]=(p-E)*T,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+E)*x,s[9]=(m-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Fr.set(s[0],s[1],s[2]).length(),a=Fr.set(s[4],s[5],s[6]).length(),l=Fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,h=1/a,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=si,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===si)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===eo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=si,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===si)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===eo)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};qc.prototype.isMatrix4=!0;var Vt=qc,Fr=new I,mi=new Vt,Zx=new I(0,0,0),Jx=new I(1,1,1),Ss=new I,Pl=new I,qn=new I,F0=new Vt,O0=new Te,xn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return F0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(F0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return O0.setFromEuler(this),this.setFromQuaternion(O0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kx=0,B0=new I,Or=new Te,Ki=new Vt,Il=new I,jo=new I,jx=new I,Qx=new Te,k0=new I(1,0,0),z0=new I(0,1,0),H0=new I(0,0,1),V0={type:"added"},t1={type:"removed"},Br={type:"childadded",child:null},Nu={type:"childremoved",child:null},Uu=!0,Fu=!0,_n=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new xn,i=new Te,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ne}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Uu,this.matrixWorldAutoUpdate=Fu,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(k0,t)}rotateY(t){return this.rotateOnAxis(z0,t)}rotateZ(t){return this.rotateOnAxis(H0,t)}translateOnAxis(t,e){return B0.copy(t).applyQuaternion(this.quaternion),this.position.add(B0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(k0,t)}translateY(t){return this.translateOnAxis(z0,t)}translateZ(t){return this.translateOnAxis(H0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Il.copy(t):Il.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(jo,Il,this.up):Ki.lookAt(Il,jo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(Ki),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(V0),Br.child=t,this.dispatchEvent(Br),Br.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t1),Nu.child=t,this.dispatchEvent(Nu),Nu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(V0),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,jx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,Qx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fu=t}};_n.DEFAULT_UP=new I(0,1,0);var ce=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},e1={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},js={h:0,s:0,l:0};function Ou(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=Xx(t,1),e=fe(e,0,1),i=fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ou(o,r,t+1/3),this.g=Ou(o,r,t),this.b=Ou(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let i=im[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ye.workingToColorSpace(Tn.copy(this),t),Math.round(fe(Tn.r*255,0,255))*65536+Math.round(fe(Tn.g*255,0,255))*256+Math.round(fe(Tn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Tn.copy(this),e);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=an){ye.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,i=Tn.g,s=Tn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(js),gi.s===0&&(gi.h=js.h),js.s===0&&(js.h=gi.h);let i=Cu(gi.h,js.h,e),s=Cu(gi.s,js.s,e),r=Cu(gi.l,js.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new te;te.NAMES=im;var oo=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new I,ji=new I,Bu=new I,Qi=new I,kr=new I,zr=new I,G0=new I,ku=new I,zu=new I,Hu=new I,Vu=new Be,Gu=new Be,Wu=new Be,ao=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){xi.subVectors(s,e),ji.subVectors(i,e),Bu.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(ji),l=xi.dot(Bu),c=ji.dot(ji),h=ji.dot(Bu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Vu.setScalar(0),Gu.setScalar(0),Wu.setScalar(0),Vu.fromBufferAttribute(t,e),Gu.fromBufferAttribute(t,i),Wu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vu,r.x),o.addScaledVector(Gu,r.y),o.addScaledVector(Wu,r.z),o}static isFrontFacing(t,e,i,s){return xi.subVectors(i,e),ji.subVectors(t,e),xi.cross(ji).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),xi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,i),zr.subVectors(r,i),ku.subVectors(t,i);let l=kr.dot(ku),c=zr.dot(ku);if(l<=0&&c<=0)return e.copy(i);zu.subVectors(t,s);let h=kr.dot(zu),u=zr.dot(zu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(kr,o);Hu.subVectors(t,r);let f=kr.dot(Hu),p=zr.dot(Hu);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(zr,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return G0.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(G0,a);let g=1/(m+_+d);return o=_*g,a=d*g,e.copy(i).addScaledVector(kr,o).addScaledVector(zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ll.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ll.copy(i.boundingBox)),Ll.applyMatrix4(t.matrixWorld),this.union(Ll)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qo),Dl.subVectors(this.max,Qo),Hr.subVectors(t.a,Qo),Vr.subVectors(t.b,Qo),Gr.subVectors(t.c,Qo),!Xu(n1,Hr,Vr,Gr,Dl)))return!1;ws.subVectors(Vr,Hr),Es.subVectors(Gr,Vr),Qs.subVectors(Hr,Gr);let e=[0,-ws.z,ws.y,0,-Es.z,Es.y,0,-Qs.z,Qs.y,ws.z,0,-ws.x,Es.z,0,-Es.x,Qs.z,0,-Qs.x,-ws.y,ws.x,0,-Es.y,Es.x,0,-Qs.y,Qs.x,0];return Xu(e,Hr,Vr,Gr,Dl)?(Nl.crossVectors(ws,Es),e=[Nl.x,Nl.y,Nl.z],Xu(e,Hr,Vr,Gr,Dl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new I,new I,new I,new I,new I,new I,new I,new I],_i=new I,Ll=new Rn,Hr=new I,Vr=new I,Gr=new I,ws=new I,Es=new I,Qs=new I,Qo=new I,Dl=new I,Nl=new I,tr=new I,n1=[1,0,0,0,1,0,0,0,1];function Xu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){tr.fromArray(n,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=t.dot(tr),c=e.dot(tr),h=i.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new I,Ul=new lt,i1=0,ln=class extends Fi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bd,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?Lh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ul.fromBufferAttribute(this,e),Ul.applyMatrix3(t),this.setXY(e,Ul.x,Ul.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):em(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nm(t,this.array)}};var lo=class extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var co=class extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ae=class extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}},s1=new Rn,ta=new I,qu=new I,is=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):s1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ta,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(qu)),this.expandByPoint(ta.copy(t.center).sub(qu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},r1=0,ii=new Vt,Yu=new _n,Wr=new I,Yn=new Rn,ea=new Rn,Ii=new I,Fl=new I,Ol=new I,ke=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vx(t)?co:lo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return Yu.lookAt(t),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fl.addVectors(this.boundingBox.min,Yn.min),Ol.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Fl),this.boundingBox.expandByPoint(Ol)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(Fl.addVectors(Yn.min,ea.min),Ol.addVectors(Yn.max,ea.max),Yn.expandByPoint(Fl),Yn.expandByPoint(Ol)):(Yn.expandByPoint(ea.min),Yn.expandByPoint(ea.max))}Yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ii.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ii));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ii.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(t,c),Ii.add(Wr)),s=Math.max(s,i.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new I,l[L]=new I;let h=new I,u=new I,d=new I,f=new lt,p=new lt,_=new lt,m=new I,g=new I;function y(L,R,D){c[L]=c[R]=c[D]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let k=1/(p.x*_.y-_.x*p.y);isFinite(k)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(k),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(k),a[L].add(m),a[R].add(m),a[D].add(m),l[L].add(g),l[R].add(g),l[D].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,R=E.length;L<R;++L){let D=E[L],k=D.start,C=D.count;for(let N=k,F=Math.min(t.count,k+C);N<F;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new I,T=new I,S=new I,x=new I;function v(L){S.fromBufferAttribute(s,L),x.copy(S);let R=a[L];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),T.crossVectors(x,R);let k=T.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,k)}for(let L=0,R=i.count;L<R;++L)c[L]&&v(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ln(d,h,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ga=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bd,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=W0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=W0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function W0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Fs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Nn=new I,ho=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Lh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):em(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nm(t,this.data.array)}},$u=new I,o1=new I,a1=new ne,$n=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$u.subVectors(i,e).cross(o1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||a1.getNormalMatrix(t),s=this.coplanarPoint($u).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},l1=0,Oi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Mo,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xd,this.blendDst=_d,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $n().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},uo=class extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xr,na=new I,qr=new I,Yr=new I,$r=new lt,ia=new lt,sm=new Vt,Bl=new I,sa=new I,kl=new I,X0=new lt,Zu=new lt,q0=new lt,xa=class extends _n{constructor(t=new uo){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ga(e,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new ho(i,3,0,!1)),Xr.setAttribute("uv",new ho(i,2,3,!1))}this.geometry=Xr,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),sm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Yr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;zl(Bl.set(-.5,-.5,0),Yr,o,qr,s,r),zl(sa.set(.5,-.5,0),Yr,o,qr,s,r),zl(kl.set(.5,.5,0),Yr,o,qr,s,r),X0.set(0,0),Zu.set(1,0),q0.set(1,1);let a=t.ray.intersectTriangle(Bl,sa,kl,!1,na);if(a===null&&(zl(sa.set(-.5,.5,0),Yr,o,qr,s,r),Zu.set(0,1),a=t.ray.intersectTriangle(Bl,kl,sa,!1,na),a===null))return;let l=t.ray.origin.distanceTo(na);l<t.near||l>t.far||e.push({distance:l,point:na.clone(),uv:ao.getInterpolation(na,Bl,sa,kl,X0,Zu,q0,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function zl(n,t,e,i,s,r){$r.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ia.x=r*$r.x-s*$r.y,ia.y=s*$r.x+r*$r.y):ia.copy($r),n.copy(t),n.x+=ia.x,n.y+=ia.y,n.applyMatrix4(sm)}var es=new I,Ju=new I,Hl=new I,Vl=new I,fo=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ju.copy(t).add(e).multiplyScalar(.5),Hl.copy(e).sub(t).normalize(),Vl.copy(this.origin).sub(Ju);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Hl),a=Vl.dot(this.direction),l=-Vl.dot(Hl),c=Vl.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ju).addScaledVector(Hl,d),f}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,E=i.z-o.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(h),x,v,L,R,D,k,C,N,F,H,z,Y;if(M>=T&&M>=S?(L=l,k=u,F=p,Y=g,l>=0?(x=c,v=h,R=d,D=f,C=_,N=m,H=y,z=E):(x=h,v=c,R=f,D=d,C=m,N=_,H=E,z=y)):T>=S?(L=c,k=d,F=_,Y=y,c>=0?(x=h,v=l,R=f,D=u,C=m,N=p,H=E,z=g):(x=l,v=h,R=u,D=f,C=p,N=m,H=g,z=E)):(L=h,k=f,F=m,Y=E,h>=0?(x=l,v=c,R=u,D=d,C=p,N=_,H=g,z=y):(x=c,v=l,R=d,D=u,C=_,N=p,H=y,z=g)),L===0)return null;let W=x/L,et=v/L,ot=1/L,bt=R-W*k,Wt=D-et*k,J=C-W*F,_t=N-et*F,mt=H-W*Y,Nt=z-et*Y,st=mt*_t-Nt*J,Tt=bt*Nt-Wt*mt,se=J*Wt-_t*bt;if(s){if(st<0||Tt<0||se<0)return null}else if((st<0||Tt<0||se<0)&&(st>0||Tt>0||se>0))return null;let Rt=st+Tt+se;if(Rt===0)return null;let Dt=ot*(st*k+Tt*F+se*Y);return(Rt>0?Dt<0:Dt>0)?null:this.at(Dt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Y0=new Vt,er=new fo,Gl=new is,$0=new I,Wl=new I,Xl=new I,ql=new I,Z0=new I,J0=new I,K0=new I,Yl=new lt,$l=new lt,Zl=new lt,Ku=new Be,Jl=new Be,j0=new I,Kl=new I,ze=class extends _n{constructor(t=new ke,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Jl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Ku.fromBufferAttribute(o[c],e),a?Jl.addScaledVector(Ku,u):Jl.addScaledVector(Ku.sub(i),u))}i.add(Jl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(Gl.containsPoint(er.origin)===!1&&(er.intersectSphere(Gl,$0)===null||er.origin.distanceToSquared($0)>(t.far-t.near)**2))&&(Y0.copy(r).invert(),er.copy(t.ray).applyMatrix4(Y0),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=E;M<T;M+=3){let S=a.getX(M),x=a.getX(M+1),v=a.getX(M+2);s=jl(this,g,t,i,c,h,u,S,x,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);s=jl(this,o,t,i,c,h,u,y,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=E;M<T;M+=3){let S=M,x=M+1,v=M+2;s=jl(this,g,t,i,c,h,u,S,x,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let y=m,E=m+1,M=m+2;s=jl(this,o,t,i,c,h,u,y,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function c1(n,t,e,i,s,r,o,a){let l;if(t.side===Mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ds,a),l===null)return null;Kl.copy(a),Kl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Kl);return c<e.near||c>e.far?null:{distance:c,point:Kl.clone(),object:n}}function jl(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Wl),n.getVertexAttribute("position",l,Xl),n.getVertexAttribute("position",c,ql);let h=c1(n,t,e,i,Wl,Xl,ql,j0);if(h){let u=new I;ao.getBarycoord(j0,Wl,Xl,ql,u),s&&(n.getVertexAttribute("uv",a,Yl),n.getVertexAttribute("uv",l,$l),n.getVertexAttribute("uv",c,Zl),h.uv=new lt().addScaledVector(Yl,u.x).addScaledVector($l,u.y).addScaledVector(Zl,u.z)),r&&(n.getVertexAttribute("uv1",a,Yl),n.getVertexAttribute("uv1",l,$l),n.getVertexAttribute("uv1",c,Zl),h.uv1=new lt().addScaledVector(Yl,u.x).addScaledVector($l,u.y).addScaledVector(Zl,u.z)),o&&(n.getVertexAttribute("normal",a,Z0),n.getVertexAttribute("normal",l,J0),n.getVertexAttribute("normal",c,K0),h.normal=new I().addScaledVector(Z0,u.x).addScaledVector(J0,u.y).addScaledVector(K0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};ao.getNormal(Wl,Xl,ql,d.normal),h.face=d,h.barycoord=u}return h}var sr=class extends Fn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=We,h=We,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var po=class extends ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zr=new Vt,Q0=new Vt,Ql=[],tp=new Rn,h1=new Vt,ra=new ze,oa=new is,_a=class extends ze{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,h1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zr),tp.copy(t.boundingBox).applyMatrix4(Zr),this.boundingBox.union(tp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zr),oa.copy(t.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(i),t.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),Q0.multiplyMatrices(i,Zr),ra.matrixWorld=Q0,ra.raycast(t,Ql);for(let o=0,a=Ql.length;o<a;o++){let l=Ql[o];l.instanceId=r,l.object=this,e.push(l)}Ql.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(s*this.count),s,this.count,So,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nr=new is,u1=new lt(.5,.5),tc=new I,Rs=class{constructor(t=new $n,e=new $n,i=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],E=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,g-p,T-y).normalize(),s[1].setComponents(c+o,f+h,g+p,T+y).normalize(),s[2].setComponents(c+a,f+u,g+_,T+E).normalize(),s[3].setComponents(c-a,f-u,g-_,T-E).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,g-m,T-M).normalize();else if(s[4].setComponents(c-l,f-d,g-m,T-M).normalize(),e===si)s[5].setComponents(c+l,f+d,g+m,T+M).normalize();else if(e===eo)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let e=u1.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(tc.x=s.normal.x>0?t.max.x:t.min.x,tc.y=s.normal.y>0?t.max.y:t.min.y,tc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ep=new Vt,wc=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ep.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Rs),i[s].setFromProjectionMatrix(ep,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var mo=class extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},np=new Vt,od=new fo,ec=new is,nc=new I,ya=class extends _n{constructor(t=new ke,e=new mo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,t.ray.intersectsSphere(ec)===!1)return;np.copy(s).invert(),od.copy(t.ray).applyMatrix4(np);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);nc.fromBufferAttribute(u,m),ip(nc,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)nc.fromBufferAttribute(u,p),ip(nc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ip(n,t,e,i,s,r,o){let a=od.distanceSqToPoint(n);if(a<e){let l=new I;od.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var va=class extends Fn{constructor(t=[],e=os,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ss=class extends Fn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends Fn{constructor(t,e,i=yi,s,r,o,a=We,l=We,c,h=Ui,u=1){if(h!==Ui&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ma=class extends rs{constructor(t,e=yi,i=os,s,r,o=We,a=We,l,c=Ui){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ba=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cs=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function p(_,m,g,y,E,M,T,S,x,v,L){let R=M/x,D=T/v,k=M/2,C=T/2,N=S/2,F=x+1,H=v+1,z=0,Y=0,W=new I;for(let et=0;et<H;et++){let ot=et*D-C;for(let bt=0;bt<F;bt++){let Wt=bt*R-k;W[_]=Wt*y,W[m]=ot*E,W[g]=N,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(bt/x),u.push(1-et/v),z+=1}}for(let et=0;et<v;et++)for(let ot=0;ot<x;ot++){let bt=d+ot+F*et,Wt=d+ot+F*(et+1),J=d+(ot+1)+F*(et+1),_t=d+(ot+1)+F*et;l.push(bt,Wt,_t),l.push(Wt,J,_t),Y+=6}a.addGroup(f,Y,L),f+=Y,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sa=class n extends ke{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=i*2+r,_=s+1,m=new I,g=new I;for(let y=0;y<=p;y++){let E=0,M=0,T=0,S=0;if(y<=i){let L=y/i,R=L*Math.PI/2;M=-h-t*Math.cos(R),T=t*Math.sin(R),S=-t*Math.cos(R),E=L*u}else if(y<=i+r){let L=(y-i)/r;M=-h+L*e,T=t,S=0,E=u+L*d}else{let L=(y-i-r)/i,R=L*Math.PI/2;M=h+t*Math.sin(R),T=t*Math.cos(R),S=t*Math.sin(R),E=u+d+L*u}let x=Math.max(0,Math.min(1,E/f)),v=0;y===0?v=-.5/s:y===p&&(v=.5/s);for(let L=0;L<=s;L++){let R=L/s,D=R*Math.PI*2,k=Math.sin(D),C=Math.cos(D);g.x=-T*C,g.y=M,g.z=T*k,a.push(g.x,g.y,g.z),m.set(-T*C,S,T*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+v,x)}if(y>0){let L=(y-1)*_;for(let R=0;R<s;R++){let D=L+R,k=L+R+1,C=y*_+R,N=y*_+R+1;o.push(D,k,C),o.push(k,N,C)}}}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},wa=class n extends ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bi=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=i/2,g=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(f,2));function y(){let M=new I,T=new I,S=0,x=(e-t)/i;for(let v=0;v<=r;v++){let L=[],R=v/r,D=R*(e-t)+t;for(let k=0;k<=s;k++){let C=k/s,N=C*l+a,F=Math.sin(N),H=Math.cos(N);T.x=D*F,T.y=-R*i+m,T.z=D*H,u.push(T.x,T.y,T.z),M.set(F,x,H).normalize(),d.push(M.x,M.y,M.z),f.push(C,1-R),L.push(p++)}_.push(L)}for(let v=0;v<s;v++)for(let L=0;L<r;L++){let R=_[L][v],D=_[L+1][v],k=_[L+1][v+1],C=_[L][v+1];(t>0||L!==0)&&(h.push(R,D,C),S+=3),(e>0||L!==r-1)&&(h.push(D,k,C),S+=3)}c.addGroup(g,S,0),g+=S}function E(M){let T=p,S=new lt,x=new I,v=0,L=M===!0?t:e,R=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let k=0;k<=s;k++){let N=k/s*l+a,F=Math.cos(N),H=Math.sin(N);x.x=L*H,x.y=m*R,x.z=L*F,u.push(x.x,x.y,x.z),d.push(0,R,0),S.x=F*.5+.5,S.y=H*.5*R+.5,f.push(S.x,S.y),p++}for(let k=0;k<s;k++){let C=T+k,N=D+k;M===!0?h.push(N,N+1,C):h.push(N+1,N,C),v+=3}c.addGroup(g,v,M===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class n extends Bi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ec=class n extends ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let E=new I,M=new I,T=new I;for(let S=0;S<e.length;S+=3)f(e[S+0],E),f(e[S+1],M),f(e[S+2],T),l(E,M,T,y)}function l(y,E,M,T){let S=T+1,x=[];for(let v=0;v<=S;v++){x[v]=[];let L=y.clone().lerp(M,v/S),R=E.clone().lerp(M,v/S),D=S-v;for(let k=0;k<=D;k++)k===0&&v===S?x[v][k]=L:x[v][k]=L.clone().lerp(R,k/D)}for(let v=0;v<S;v++)for(let L=0;L<2*(S-v)-1;L++){let R=Math.floor(L/2);L%2===0?(d(x[v][R+1]),d(x[v+1][R]),d(x[v][R])):(d(x[v][R+1]),d(x[v+1][R+1]),d(x[v+1][R]))}}function c(y){let E=new I;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(y),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let y=new I;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let M=m(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;o.push(M,1-T)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let E=o[y+0],M=o[y+2],T=o[y+4],S=Math.max(E,M,T),x=Math.min(E,M,T);S>.9&&x<.1&&(E<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,E){let M=y*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function p(){let y=new I,E=new I,M=new I,T=new I,S=new lt,x=new lt,v=new lt;for(let L=0,R=0;L<r.length;L+=9,R+=6){y.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),S.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),v.set(o[R+4],o[R+5]),T.copy(y).add(E).add(M).divideScalar(3);let D=m(T);_(S,R+0,y,D),_(x,R+2,E,D),_(v,R+4,M,D)}}function _(y,E,M,T){T<0&&y.x===1&&(o[E]=y.x-1),M.x===0&&M.z===0&&(o[E]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new lt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,s=[],r=[],o=[],a=new I,l=new Vt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(fe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(fe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},go=class extends Jn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends go{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zd(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var sp=new I,rp=new I,ju=new zd,Qu=new zd,td=new zd,Pn=class extends Jn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(rp.subVectors(s[0],s[1]).add(s[0]),c=rp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(sp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ju.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),Qu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),td.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(ju.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),td.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ju.calc(l),Qu.calc(l),td.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function op(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function d1(n,t){let e=1-n;return e*e*t}function f1(n,t){return 2*(1-n)*n*t}function p1(n,t){return n*n*t}function la(n,t,e,i){return d1(n,t)+f1(n,e)+p1(n,i)}function m1(n,t){let e=1-n;return e*e*e*t}function g1(n,t){let e=1-n;return 3*e*e*n*t}function x1(n,t){return 3*(1-n)*n*n*t}function _1(n,t){return n*n*n*t}function ca(n,t,e,i,s){return m1(n,t)+g1(n,e)+x1(n,i)+_1(n,s)}var Ta=class extends Jn{constructor(t=new lt,e=new lt,i=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ca(t,s.x,r.x,o.x,a.x),ca(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ac=class extends Jn{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ca(t,s.x,r.x,o.x,a.x),ca(t,s.y,r.y,o.y,a.y),ca(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends Jn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends Jn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Jn{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(la(t,s.x,r.x,o.x),la(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Jn{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(la(t,s.x,r.x,o.x),la(t,s.y,r.y,o.y),la(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(op(a,l.x,c.x,h.x,u.x),op(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},Cc=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:Pn,CubicBezierCurve:Ta,CubicBezierCurve3:Ac,EllipseCurve:go,LineCurve:Aa,LineCurve3:Rc,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ca,SplineCurve:Pa}),Pc=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Cc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ia=class extends Pc{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Aa(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ra(this.currentPoint.clone(),new lt(t,e),new lt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ta(this.currentPoint.clone(),new lt(t,e),new lt(i,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Pa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new go(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rr=class extends Ia{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ia().fromJSON(s))}return this}};function y1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=rm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=w1(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return La(r,o,e,a,l,c,0),o}function rm(n,t,e,i,s){let r;if(s===U1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=ap(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ap(o/i|0,n[o],n[o+1],r);return r&&xo(r,r.next)&&(Na(r),r=r.next),r}function or(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(xo(e,e.next)||$e(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function La(n,t,e,i,s,r,o){if(!n)return;!o&&r&&C1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?M1(n,i,s,r):v1(n)){t.push(l.i,n.i,c.i),Na(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=b1(or(n),t),La(n,t,e,i,s,r,2)):o===2&&S1(n,t,e,i,s,r):La(or(n),t,e,i,s,r,1);break}}}function v1(n){let t=n.prev,e=n,i=n.next;if($e(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&aa(s,a,r,l,o,c,p.x,p.y)&&$e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function M1(n,t,e,i){let s=n.prev,r=n,o=n.next;if($e(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),g=ad(f,p,t,e,i),y=ad(_,m,t,e,i),E=n.prevZ,M=n.nextZ;for(;E&&E.z>=g&&M&&M.z<=y;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&aa(a,h,l,u,c,d,E.x,E.y)&&$e(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&aa(a,h,l,u,c,d,M.x,M.y)&&$e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&aa(a,h,l,u,c,d,E.x,E.y)&&$e(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&aa(a,h,l,u,c,d,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function b1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!xo(i,s)&&am(i,e,e.next,s)&&Da(i,s)&&Da(s,i)&&(t.push(i.i,e.i,s.i),Na(e),Na(e.next),e=n=s),e=e.next}while(e!==n);return or(e)}function S1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&L1(o,a)){let l=lm(o,a);o=or(o,o.next),l=or(l,l.next),La(o,t,e,i,s,r,0),La(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function w1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=rm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(I1(c))}s.sort(E1);for(let r=0;r<s.length;r++)e=T1(s[r],e);return e}function E1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function T1(n,t){let e=A1(n,t);if(!e)return t;let i=lm(e,n);return or(i,i.next),or(e,e.next)}function A1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(xo(n,e))return e;do{if(xo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&om(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Da(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&R1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function R1(n,t){return $e(n.prev,n,t.prev)<0&&$e(t.next,n,n.next)<0}function C1(n,t,e,i){let s=n;do s.z===0&&(s.z=ad(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,P1(s)}function P1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function ad(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function I1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function om(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function aa(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&om(n,t,e,i,s,r,o,a)}function L1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!D1(n,t)&&(Da(n,t)&&Da(t,n)&&N1(n,t)&&($e(n.prev,n,t.prev)||$e(n,t.prev,t))||xo(n,t)&&$e(n.prev,n,n.next)>0&&$e(t.prev,t,t.next)>0)}function $e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function xo(n,t){return n.x===t.x&&n.y===t.y}function am(n,t,e,i){let s=sc($e(n,t,e)),r=sc($e(n,t,i)),o=sc($e(e,i,n)),a=sc($e(e,i,t));return!!(s!==r&&o!==a||s===0&&ic(n,e,t)||r===0&&ic(n,i,t)||o===0&&ic(e,n,i)||a===0&&ic(e,t,i))}function ic(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sc(n){return n>0?1:n<0?-1:0}function D1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&am(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Da(n,t){return $e(n.prev,n,n.next)<0?$e(n,t,n.next)>=0&&$e(n,n.prev,t)>=0:$e(n,t,n.prev)<0||$e(n,n.next,t)<0}function N1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function lm(n,t){let e=ld(n.i,n.x,n.y),i=ld(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ap(n,t,e,i){let s=ld(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Na(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ld(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var cd=class{static triangulate(t,e,i=2){return y1(t,e,i)}},ir=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];lp(t),cp(i,t);let o=t.length;e.forEach(lp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,cp(i,e[l]);let a=cd.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function lp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var _o=class n extends ke{constructor(t=new rr([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:F1,E,M=!1,T,S,x,v;if(g){E=g.getSpacedPoints(h),M=!0,d=!1;let $=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,$),S=new I,x=new I,v=new I}d||(m=0,f=0,p=0,_=0);let L=a.extractPoints(c),R=L.shape,D=L.holes;!ir.isClockWise(R)&&(R=R.reverse());for(let $=0,ft=D.length;$<ft;$++){let it=D[$];ir.isClockWise(it)&&(D[$]=it.reverse())}function C($){let it=10000000000000001e-36,pt=$[0];for(let ct=1;ct<=$.length;ct++){let Ht=ct%$.length,yt=$[Ht],Xt=yt.x-pt.x,ee=yt.y-pt.y,pe=Xt*Xt+ee*ee,O=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(pt.x),Math.abs(pt.y)),je=it*O*O;if(pe<=je){$.splice(Ht,1),ct--;continue}pt=yt}}C(R),D.forEach(C);let N=D.length,F=R;for(let $=0;$<N;$++){let ft=D[$];R=R.concat(ft)}function H($,ft,it){return ft||$t("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ft,it)}let z=R.length;function Y($,ft,it){let pt,ct,Ht,yt=$.x-ft.x,Xt=$.y-ft.y,ee=it.x-$.x,pe=it.y-$.y,O=yt*yt+Xt*Xt,je=yt*pe-Xt*ee;if(Math.abs(je)>Number.EPSILON){let he=Math.sqrt(O),Ee=Math.sqrt(ee*ee+pe*pe),xt=ft.x-Xt/he,Ye=ft.y+yt/he,Yt=it.x-pe/Ee,Jt=it.y+ee/Ee,P=((Yt-xt)*pe-(Jt-Ye)*ee)/(yt*pe-Xt*ee);pt=xt+yt*P-$.x,ct=Ye+Xt*P-$.y;let b=pt*pt+ct*ct;if(b<=2)return new lt(pt,ct);Ht=Math.sqrt(b/2)}else{let he=!1;yt>Number.EPSILON?ee>Number.EPSILON&&(he=!0):yt<-Number.EPSILON?ee<-Number.EPSILON&&(he=!0):Math.sign(Xt)===Math.sign(pe)&&(he=!0),he?(pt=-Xt,ct=yt,Ht=Math.sqrt(O)):(pt=yt,ct=Xt,Ht=Math.sqrt(O/2))}return new lt(pt/Ht,ct/Ht)}let W=[];for(let $=0,ft=F.length,it=ft-1,pt=$+1;$<ft;$++,it++,pt++)it===ft&&(it=0),pt===ft&&(pt=0),W[$]=Y(F[$],F[it],F[pt]);let et=[],ot,bt=W.concat();for(let $=0,ft=N;$<ft;$++){let it=D[$];ot=[];for(let pt=0,ct=it.length,Ht=ct-1,yt=pt+1;pt<ct;pt++,Ht++,yt++)Ht===ct&&(Ht=0),yt===ct&&(yt=0),ot[pt]=Y(it[pt],it[Ht],it[yt]);et.push(ot),bt=bt.concat(ot)}let Wt;if(m===0)Wt=ir.triangulateShape(F,D);else{let $=[],ft=[];for(let it=0;it<m;it++){let pt=it/m,ct=f*Math.cos(pt*Math.PI/2),Ht=p*Math.sin(pt*Math.PI/2)+_;for(let yt=0,Xt=F.length;yt<Xt;yt++){let ee=H(F[yt],W[yt],Ht);Tt(ee.x,ee.y,-ct),pt===0&&$.push(ee)}for(let yt=0,Xt=N;yt<Xt;yt++){let ee=D[yt];ot=et[yt];let pe=[];for(let O=0,je=ee.length;O<je;O++){let he=H(ee[O],ot[O],Ht);Tt(he.x,he.y,-ct),pt===0&&pe.push(he)}pt===0&&ft.push(pe)}}Wt=ir.triangulateShape($,ft)}let J=Wt.length,_t=p+_;for(let $=0;$<z;$++){let ft=d?H(R[$],bt[$],_t):R[$];M?(x.copy(T.normals[0]).multiplyScalar(ft.x),S.copy(T.binormals[0]).multiplyScalar(ft.y),v.copy(E[0]).add(x).add(S),Tt(v.x,v.y,v.z)):Tt(ft.x,ft.y,0)}for(let $=1;$<=h;$++)for(let ft=0;ft<z;ft++){let it=d?H(R[ft],bt[ft],_t):R[ft];M?(x.copy(T.normals[$]).multiplyScalar(it.x),S.copy(T.binormals[$]).multiplyScalar(it.y),v.copy(E[$]).add(x).add(S),Tt(v.x,v.y,v.z)):Tt(it.x,it.y,u/h*$)}for(let $=m-1;$>=0;$--){let ft=$/m,it=f*Math.cos(ft*Math.PI/2),pt=p*Math.sin(ft*Math.PI/2)+_;for(let ct=0,Ht=F.length;ct<Ht;ct++){let yt=H(F[ct],W[ct],pt);Tt(yt.x,yt.y,u+it)}for(let ct=0,Ht=D.length;ct<Ht;ct++){let yt=D[ct];ot=et[ct];for(let Xt=0,ee=yt.length;Xt<ee;Xt++){let pe=H(yt[Xt],ot[Xt],pt);M?Tt(pe.x,pe.y+E[h-1].y,E[h-1].x+it):Tt(pe.x,pe.y,u+it)}}}mt(),Nt();function mt(){let $=s.length/3;if(d){let ft=0,it=z*ft;for(let pt=0;pt<J;pt++){let ct=Wt[pt];se(ct[2]+it,ct[1]+it,ct[0]+it)}ft=h+m*2,it=z*ft;for(let pt=0;pt<J;pt++){let ct=Wt[pt];se(ct[0]+it,ct[1]+it,ct[2]+it)}}else{for(let ft=0;ft<J;ft++){let it=Wt[ft];se(it[2],it[1],it[0])}for(let ft=0;ft<J;ft++){let it=Wt[ft];se(it[0]+z*h,it[1]+z*h,it[2]+z*h)}}i.addGroup($,s.length/3-$,0)}function Nt(){let $=s.length/3,ft=0;st(F,ft),ft+=F.length;for(let it=0,pt=D.length;it<pt;it++){let ct=D[it];st(ct,ft),ft+=ct.length}i.addGroup($,s.length/3-$,1)}function st($,ft){let it=$.length;for(;--it>=0;){let pt=it,ct=it-1;ct<0&&(ct=$.length-1);for(let Ht=0,yt=h+m*2;Ht<yt;Ht++){let Xt=z*Ht,ee=z*(Ht+1),pe=ft+pt+Xt,O=ft+ct+Xt,je=ft+ct+ee,he=ft+pt+ee;Rt(pe,O,je,he)}}}function Tt($,ft,it){l.push($),l.push(ft),l.push(it)}function se($,ft,it){Dt($),Dt(ft),Dt(it);let pt=s.length/3,ct=y.generateTopUV(i,s,pt-3,pt-2,pt-1);zt(ct[0]),zt(ct[1]),zt(ct[2])}function Rt($,ft,it,pt){Dt($),Dt(ft),Dt(pt),Dt(ft),Dt(it),Dt(pt);let ct=s.length/3,Ht=y.generateSideWallUV(i,s,ct-6,ct-3,ct-2,ct-1);zt(Ht[0]),zt(Ht[1]),zt(Ht[3]),zt(Ht[1]),zt(Ht[2]),zt(Ht[3])}function Dt($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function zt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return O1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cc[s.type]().fromJSON(s)),new n(i,t.options)}},F1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-u),new lt(d,1-p),new lt(_,1-g)]:[new lt(a,1-l),new lt(h,1-u),new lt(f,1-p),new lt(m,1-g)]}};function O1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ar=class n extends Ec{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},lr=class n extends ke{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new lt,f=new I,p=new I,_=new I,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=e;y++){let E=i+y*h*s,M=Math.sin(E),T=Math.cos(E);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);let x=l[3*S+0]*M,v=l[3*S+1],L=l[3*S+0]*T;c.push(x,v,L)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let M=E+y*t.length,T=M,S=M+t.length,x=M+t.length+1,v=M+1;r.push(T,S,v),r.push(x,v,S)}this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var On=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let E=0;E<c;E++){let M=E*u-r;p.push(M,-y,0),_.push(0,0,1),m.push(E/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let E=y+c*g,M=y+c*(g+1),T=y+1+c*(g+1),S=y+1+c*g;f.push(E,M,S),f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ne=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let y=[],E=g/i,M=o+E*a,T=t*Math.cos(M),S=Math.sqrt(t*t-T*T),x=0;g===0&&o===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let v=0;v<=e;v++){let L=v/e,R=s+L*r;u.x=-S*Math.cos(R),u.y=T,u.z=S*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(L+x,1-E),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let E=h[g][y+1],M=h[g][y],T=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&f.push(E,M,S),(g!==i-1||l<Math.PI)&&f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ki=class n extends ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,p=new I;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(g,y,M),l.push(y,E,M)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ri=class n extends ke{constructor(t=new Ca(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new lt,h=new I,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(f,2));function _(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),y(),g()}function m(E){h=t.getPointAt(E/e,h);let M=o.normals[E],T=o.binormals[E];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,v=Math.sin(x),L=-Math.cos(x);l.x=L*M.x+v*T.x,l.y=L*M.y+v*T.y,l.z=L*M.z+v*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=e;E++)for(let M=1;M<=s;M++){let T=(s+1)*(E-1)+(M-1),S=(s+1)*E+(M-1),x=(s+1)*E+M,v=(s+1)*(E-1)+M;p.push(T,S,v),p.push(S,x,v)}}function y(){for(let E=0;E<=e;E++)for(let M=0;M<=s;M++)c.x=E/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Cc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(hp(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(hp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function In(n){let t={};for(let e=0;e<n.length;e++){let i=xr(n[e]);for(let s in i)t[s]=i[s]}return t}function hp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function B1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var cm={clone:xr,merge:In},k1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k1,this.fragmentShader=z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=B1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Vt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ic=class extends zi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var cr=class extends Oi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new te(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Lc=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dc=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function rc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ps=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nc=class extends Ps{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sd:r=t,a=2*e-i;break;case rd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sd:o=t,l=2*i-e;break;case rd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,E=(-1-f)*m+(1.5+f)*_+.5*p,M=f*m-f*_;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+y*o[c+T]+E*o[l+T]+M*o[u+T];return r}},Uc=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Fc=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oc=class extends Ps{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*d+p*2,y=u[g],E=u[g+1],M=t*d+p*2,T=h[M],S=h[M+1],x=V1(i,e,y,T,s);r[p]=hm(x,_,E,S,m)}return r}};function hm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function H1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function V1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=hm(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=H1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jr(e,this.TimeBufferType),this.values=Jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Jr(t.times,Array),values:Jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),rc(t.settings)&&(i.settings={inTangents:Jr(t.settings.inTangents,Array),outTangents:Jr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case yc:e=this.InterpolantFactoryMethodLinear;break;case cc:e=this.InterpolantFactoryMethodSmooth;break;case nd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return cc;case this.InterpolantFactoryMethodBezier:return nd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;rc(this.settings)&&(up(this.settings.inTangents,t),up(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;rc(this.settings)&&(dp(this.settings.inTangents,t),dp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,rc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function up(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function dp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=yc;var Is=class extends Kn{constructor(t,e,i){super(t,e,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=ha;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}};Bc.prototype.ValueTypeName="color";var kc=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}};kc.prototype.ValueTypeName="number";var zc=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Te.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ua=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends Kn{constructor(t,e,i){super(t,e,i)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=ha;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}};Hc.prototype.ValueTypeName="vector";var Vc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},um=new Vc,Gc=class{constructor(t){this.manager=t!==void 0?t:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},hr=class extends Fa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ed=new Vt,fp=new I,pp=new I,Wc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(fp),pp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ed,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===eo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ed)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oc=new I,ac=new Te,Li=new I,Oa=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oc,ac,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,ac,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(oc,ac,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,ac,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ts=new I,mp=new lt,gp=new lt,An=class extends Oa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ru*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vc*2*Math.atan(Math.tan(Ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,mp,gp),e.subVectors(gp,mp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ru*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ba=class extends Oa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hd=class extends Wc{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ur=class extends Fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new hd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Kr=-90,jr=1,yo=class extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Kr,jr,t,e);s.layers=this.layers,this.add(s);let r=new An(Kr,jr,t,e);r.layers=this.layers,this.add(r);let o=new An(Kr,jr,t,e);o.layers=this.layers,this.add(o);let a=new An(Kr,jr,t,e);a.layers=this.layers,this.add(a);let l=new An(Kr,jr,t,e);l.layers=this.layers,this.add(l);let c=new An(Kr,jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Xc=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vd="\\[\\]\\.:\\/",G1=new RegExp("["+Vd+"]","g"),Gd="[^"+Vd+"]",W1="[^"+Vd.replace("\\.","")+"]",X1=/((?:WC+[\/:])*)/.source.replace("WC",Gd),q1=/(WCOD+)?/.source.replace("WCOD",W1),Y1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gd),$1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gd),Z1=new RegExp("^"+X1+q1+Y1+$1+"$"),J1=["material","materials","bones","map"],lc=["__proto__","constructor","prototype"],ud=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G1,"")}static parseTrackName(t){let e=Z1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);J1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(lc.includes(i)||lc.includes(e.objectIndex)||lc.includes(s)||lc.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=ud;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iw=new Float32Array(1);var xp=new Vt,ka=class{constructor(t,e,i=0,s=1/0){this.ray=new fo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new so,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xp),this}intersectObject(t,e=!0,i=[]){return dd(t,this,i,e),i.sort(_p),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)dd(t[s],this,i,e);return i.sort(_p),i}};function _p(n,t){return n.distance-t.distance}function dd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)dd(r[o],t,e,!0)}}var Zd=class Zd{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Zd.prototype.isMatrix2=!0;var fd=Zd;function Wd(n,t,e,i){let s=K1(i);switch(e){case Dd:return n*t;case So:return n*t/s.components*s.byteLength;case Kc:return n*t/s.components*s.byteLength;case Us:return n*t*2/s.components*s.byteLength;case jc:return n*t*2/s.components*s.byteLength;case Nd:return n*t*3/s.components*s.byteLength;case Mi:return n*t*4/s.components*s.byteLength;case Qc:return n*t*4/s.components*s.byteLength;case Ga:case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eh:case ih:return Math.max(n,16)*Math.max(t,8)/4;case th:case nh:return Math.max(n,8)*Math.max(t,8)/2;case sh:case rh:case ah:case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oh:case Ya:case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wh:case Eh:case Th:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ah:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $a:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K1(n){switch(n){case Gn:case Cd:return{byteLength:1,components:1};case bo:case Pd:case vi:return{byteLength:2,components:1};case Zc:case Jc:return{byteLength:2,components:4};case yi:case $c:case Bn:return{byteLength:4,components:1};case Id:case Ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function s_(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var r_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o_=`#ifdef USE_ALPHAHASH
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
#endif`,a_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,d_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,p_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,__=`#ifdef USE_IRIDESCENCE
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
#endif`,y_=`#ifdef USE_BUMPMAP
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,C_=`vec3 transformedNormal = objectNormal;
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
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N_="gl_FragColor = linearToOutputTexel( gl_FragColor );",U_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,H_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,J_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,K_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ey=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,ny=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,iy=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,py=`#if defined( USE_POINTS_UV )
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
#endif`,my=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ay=`#ifdef USE_NORMALMAP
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
#endif`,Ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Py=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Gy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,qy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yy=`#ifdef USE_SKINNING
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
#endif`,$y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rv=`uniform sampler2D t2D;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`#include <common>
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
}`,uv=`#if DEPTH_PACKING == 3200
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
}`,dv=`#define DISTANCE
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
}`,fv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`uniform float scale;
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
}`,xv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,Mv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,bv=`#define MATCAP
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
}`,Sv=`#define MATCAP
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
}`,wv=`#define NORMAL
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
}`,Ev=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tv=`#define PHONG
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
}`,Av=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Rv=`#define STANDARD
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
}`,Cv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Pv=`#define TOON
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
}`,Iv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Lv=`uniform float size;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Uv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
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
}`,de={alphahash_fragment:r_,alphahash_pars_fragment:o_,alphamap_fragment:a_,alphamap_pars_fragment:l_,alphatest_fragment:c_,alphatest_pars_fragment:h_,aomap_fragment:u_,aomap_pars_fragment:d_,batching_pars_vertex:f_,batching_vertex:p_,begin_vertex:m_,beginnormal_vertex:g_,bsdfs:x_,iridescence_fragment:__,bumpmap_pars_fragment:y_,clipping_planes_fragment:v_,clipping_planes_pars_fragment:M_,clipping_planes_pars_vertex:b_,clipping_planes_vertex:S_,color_fragment:w_,color_pars_fragment:E_,color_pars_vertex:T_,color_vertex:A_,common:R_,defaultnormal_vertex:C_,displacementmap_pars_vertex:P_,displacementmap_vertex:I_,emissivemap_fragment:L_,emissivemap_pars_fragment:D_,colorspace_fragment:N_,colorspace_pars_fragment:U_,envmap_fragment:F_,envmap_common_pars_fragment:O_,envmap_pars_fragment:B_,envmap_pars_vertex:k_,envmap_physical_pars_fragment:J_,envmap_vertex:z_,fog_vertex:H_,fog_pars_vertex:V_,fog_fragment:G_,fog_pars_fragment:W_,gradientmap_pars_fragment:X_,lightmap_pars_fragment:q_,lights_lambert_fragment:Y_,lights_lambert_pars_fragment:$_,lights_pars_begin:Z_,lights_toon_fragment:K_,lights_toon_pars_fragment:j_,lights_phong_fragment:Q_,lights_phong_pars_fragment:ty,lights_physical_fragment:ey,lights_physical_pars_fragment:ny,lights_fragment_begin:iy,lights_fragment_maps:sy,lights_fragment_end:ry,lightprobes_pars_fragment:oy,logdepthbuf_fragment:ay,logdepthbuf_pars_fragment:ly,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:hy,map_fragment:uy,map_pars_fragment:dy,map_particle_fragment:fy,map_particle_pars_fragment:py,metalnessmap_fragment:my,metalnessmap_pars_fragment:gy,morphinstance_vertex:xy,morphcolor_vertex:_y,morphnormal_vertex:yy,morphtarget_pars_vertex:vy,morphtarget_vertex:My,normal_fragment_begin:by,normal_fragment_maps:Sy,normal_pars_fragment:wy,normal_pars_vertex:Ey,normal_vertex:Ty,normalmap_pars_fragment:Ay,clearcoat_normal_fragment_begin:Ry,clearcoat_normal_fragment_maps:Cy,clearcoat_pars_fragment:Py,iridescence_pars_fragment:Iy,opaque_fragment:Ly,packing:Dy,premultiplied_alpha_fragment:Ny,project_vertex:Uy,dithering_fragment:Fy,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:ky,shadowmap_pars_fragment:zy,shadowmap_pars_vertex:Hy,shadowmap_vertex:Vy,shadowmask_pars_fragment:Gy,skinbase_vertex:Wy,skinning_pars_vertex:Xy,skinning_vertex:qy,skinnormal_vertex:Yy,specularmap_fragment:$y,specularmap_pars_fragment:Zy,tonemapping_fragment:Jy,tonemapping_pars_fragment:Ky,transmission_fragment:jy,transmission_pars_fragment:Qy,uv_pars_fragment:tv,uv_pars_vertex:ev,uv_vertex:nv,worldpos_vertex:iv,background_vert:sv,background_frag:rv,backgroundCube_vert:ov,backgroundCube_frag:av,cube_vert:lv,cube_frag:cv,depth_vert:hv,depth_frag:uv,distance_vert:dv,distance_frag:fv,equirect_vert:pv,equirect_frag:mv,linedashed_vert:gv,linedashed_frag:xv,meshbasic_vert:_v,meshbasic_frag:yv,meshlambert_vert:vv,meshlambert_frag:Mv,meshmatcap_vert:bv,meshmatcap_frag:Sv,meshnormal_vert:wv,meshnormal_frag:Ev,meshphong_vert:Tv,meshphong_frag:Av,meshphysical_vert:Rv,meshphysical_frag:Cv,meshtoon_vert:Pv,meshtoon_frag:Iv,points_vert:Lv,points_frag:Dv,shadow_vert:Nv,shadow_frag:Uv,sprite_vert:Fv,sprite_frag:Ov},Ka=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:fr});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===mr&&(e.minFilter=Un),new yo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Uh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yo(1,10,null),this._boxMesh=new ze(new Cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===os||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=fm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fh(n,t,e){return new Ka(n,{minFilter:mr,generateMipmaps:t,type:vi,colorSpace:ua,depthBuffer:e})}function Eo(n,t,e){return new zi({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:Mn,blending:fr,depthTest:!1,depthWrite:!1})}function dm(n){return Eo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fm(n){return Eo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bv=256,pm=256,kv=512,jd=class{constructor(t){this._cubeMapGenerator=new Uh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ih(6/r),16),Bv),a=Math.min(2*o,pm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Fh(o,!1,!1),i.texture.minFilter=Un);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===os||t.mapping===Ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ih(s),pm),kv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function zv(){return Eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var It={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Wi={basic:{uniforms:In([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:In([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:In([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:In([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:In([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new te(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:In([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:In([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:In([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:In([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:In([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:In([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:In([It.common,It.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:In([It.lights,It.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Wi.physical={uniforms:In([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Dh={r:0,b:0,g:0},Hv=new Vt,Nm=new ne;Nm.set(-1,0,0,0,1,0,0,0,1);function Vv(n,t,e,i,s,r){let o=new te(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===os||x===Ns||x===Ha||x===Va)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=t.get(S)}return S}function m(T){let S=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let v=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==v){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new jd(n)),x.renderTarget=p.fromTexture(S,v,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function g(T){let S=!1,x=_(T);x===null?E(o,a):x&&x.isColor&&(E(x,1),S=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new ze(new Cs(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:xr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nm),c.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ie,(h!==x||u!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ze(new On(2,2),new zi({name:"BackgroundMaterial",uniforms:xr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,S){T.getRGB(Dh,Hd(n)),e.buffers.color.setClear(Dh.r,Dh.g,Dh.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:g,addToRenderList:y,dispose:M}}function Gv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(D,k,C,N,F){let H=!1,z=u(D,N,C,k);r!==z&&(r=z,c(r.object)),H=f(D,N,C,F),H&&p(D,N,C,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(D,k,C,N),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,k,C,N){let F=N.wireframe===!0,H=i[k.id];H===void 0&&(H={},i[k.id]=H);let z=D.isInstancedMesh===!0?D.id:0,Y=H[z];Y===void 0&&(Y={},H[z]=Y);let W=Y[C.id];W===void 0&&(W={},Y[C.id]=W);let et=W[F];return et===void 0&&(et=d(l()),W[F]=et),et}function d(D){let k=[],C=[],N=[];for(let F=0;F<e;F++)k[F]=0,C[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:C,attributeDivisors:N,object:D,attributes:{},index:null}}function f(D,k,C,N){let F=r.attributes,H=k.attributes,z=0,Y=C.getAttributes();for(let W in Y)if(Y[W].location>=0){let ot=F[W],bt=H[W];if(bt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(bt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(bt=D.instanceColor)),ot===void 0||ot.attribute!==bt||bt&&ot.data!==bt.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function p(D,k,C,N){let F={},H=k.attributes,z=0,Y=C.getAttributes();for(let W in Y)if(Y[W].location>=0){let ot=H[W];ot===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(ot=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(ot=D.instanceColor));let bt={};bt.attribute=ot,ot&&ot.data&&(bt.data=ot.data),F[W]=bt,z++}r.attributes=F,r.attributesNum=z,r.index=N}function _(){let D=r.newAttributes;for(let k=0,C=D.length;k<C;k++)D[k]=0}function m(D){g(D,0)}function g(D,k){let C=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;C[D]=1,N[D]===0&&(n.enableVertexAttribArray(D),N[D]=1),F[D]!==k&&(n.vertexAttribDivisor(D,k),F[D]=k)}function y(){let D=r.newAttributes,k=r.enabledAttributes;for(let C=0,N=k.length;C<N;C++)k[C]!==D[C]&&(n.disableVertexAttribArray(C),k[C]=0)}function E(D,k,C,N,F,H,z){z===!0?n.vertexAttribIPointer(D,k,C,F,H):n.vertexAttribPointer(D,k,C,N,F,H)}function M(D,k,C,N){_();let F=N.attributes,H=C.getAttributes(),z=k.defaultAttributeValues;for(let Y in H){let W=H[Y];if(W.location>=0){let et=F[Y];if(et===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let ot=et.normalized,bt=et.itemSize,Wt=t.get(et);if(Wt===void 0)continue;let J=Wt.buffer,_t=Wt.type,mt=Wt.bytesPerElement,Nt=_t===n.INT||_t===n.UNSIGNED_INT||et.gpuType===$c;if(et.isInterleavedBufferAttribute){let st=et.data,Tt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,se=et.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)g(W.location+Rt,st.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)m(W.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Rt=0;Rt<W.locationSize;Rt++)E(W.location+Rt,bt/W.locationSize,_t,ot,Tt*mt,(se+bt/W.locationSize*Rt)*mt,Nt)}else{if(et.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)g(W.location+st,et.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let st=0;st<W.locationSize;st++)m(W.location+st);n.bindBuffer(n.ARRAY_BUFFER,J);for(let st=0;st<W.locationSize;st++)E(W.location+st,bt/W.locationSize,_t,ot,bt*mt,bt/W.locationSize*st*mt,Nt)}}else if(z!==void 0){let ot=z[Y];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(W.location,ot);break;case 3:n.vertexAttrib3fv(W.location,ot);break;case 4:n.vertexAttrib4fv(W.location,ot);break;default:n.vertexAttrib1fv(W.location,ot)}}}}y()}function T(){L();for(let D in i){let k=i[D];for(let C in k){let N=k[C];for(let F in N){let H=N[F];for(let z in H)h(H[z].object),delete H[z];delete N[F]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let k=i[D.id];for(let C in k){let N=k[C];for(let F in N){let H=N[F];for(let z in H)h(H[z].object),delete H[z];delete N[F]}}delete i[D.id]}function x(D){for(let k in i){let C=i[k];for(let N in C){let F=C[N];if(F[D.id]===void 0)continue;let H=F[D.id];for(let z in H)h(H[z].object),delete H[z];delete F[D.id]}}}function v(D){for(let k in i){let C=i[k],N=D.isInstancedMesh===!0?D.id:0,F=C[N];if(F!==void 0){for(let H in F){let z=F[H];for(let Y in z)h(z[Y].object),delete z[Y];delete F[H]}delete C[N],Object.keys(C).length===0&&delete i[k]}}}function L(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Wv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Mi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let v=x===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==Bn&&!v&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:S}}function qv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new $n,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,E=y*4,M=g.clippingState||null;l.value=M,M=h(p,d,E,f);for(let T=0;T!==E;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,M=f;E!==_;++E,M+=4)o.copy(u[E]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var mm=256,Yv=3,$v=20,Um=256,Fm=16,Zv=3,Jv=new I,Kv=new te,Oh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Jv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Kv));let m=new yo(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mm,Ih(t))}_fromTexture(t,e){t.mapping===os||t.mapping===Ns?this._setSize(t.image.length===0?mm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Fh(t,!1,!1),i=Math.log2(t)-Yv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jv(),this._integrationMaterial=Qv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Zv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Um*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function jv(){return Eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Um}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qv(){return Eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tM(){return Eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$v}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function eM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ha||f===Va)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Ka(p.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ha||f===Va,_=f===os||f===Ns;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Oh(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Oh(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Ha?d.mapping=os:f===Va&&(d.mapping=Ns),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function nM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ni("WebGLRenderer: "+i+" extension not supported."),s}}}function iM(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,E=m.count>=65535?co:lo,M=new E(Math.ceil(y/3)*6,1),T=M.array;if(_!==null){let x=_.array;g=_.version;for(let v=0,L=0;v<y;v+=3){let R=x[v+0],D=x[v+1],k=x[v+2];T[L++]=R,T[L++]=D,T[L++]=D,T[L++]=k,T[L++]=k,T[L++]=R}}else{g=m.version;for(let x=0,v=0;x<y;x+=3){let L=x+0,R=x+1,D=x+2;T[v++]=L,T[v++]=R,T[v++]=R,T[v++]=D,T[v++]=D,T[v++]=L}}M.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function sM(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function oM(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let L=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let M=a.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*u),x=new ma(S,M,T,u);x.type=Bn,x.needsUpdate=!0;let v=E*4;for(let R=0;R<u;R++){let D=m[R],k=g[R],C=y[R],N=M*T*4*R;for(let F=0;F<D.count;F++){let H=F*v;f===!0&&(s.fromBufferAttribute(D,F),S[N+H+0]=s.x,S[N+H+1]=s.y,S[N+H+2]=s.z,S[N+H+3]=0),p===!0&&(s.fromBufferAttribute(k,F),S[N+H+4]=s.x,S[N+H+5]=s.y,S[N+H+6]=s.z,S[N+H+7]=0),_===!0&&(s.fromBufferAttribute(C,F),S[N+H+8]=s.x,S[N+H+9]=s.y,S[N+H+10]=s.z,S[N+H+11]=C.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new lt(M,T)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function aM(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var lM={[vd]:"LINEAR_TONE_MAPPING",[Md]:"REINHARD_TONE_MAPPING",[bd]:"CINEON_TONE_MAPPING",[Sd]:"ACES_FILMIC_TONE_MAPPING",[Ed]:"AGX_TONE_MAPPING",[Td]:"NEUTRAL_TONE_MAPPING",[wd]:"CUSTOM_TONE_MAPPING"};function cM(n,t,e,i,s,r){let o=new Zn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ke;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let u=new Ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ze(h,u),f=new Ba(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,E=[],M=!1,T=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let v=0;v<E.length;v++){let L=E[v];L.setSize&&L.setSize(S,x)}},this.setEffects=function(S){E=S,M=E.length>0&&E[0].isRenderPass===!0;let x=o.width,v=o.height;E.length>0&&a===null&&(a=new Zn(x,v,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(x,v,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&E.some(R=>R.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new rs(x,v),r===!0&&(c.format=Vi,c.type=gr)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let R=0;R<E.length;R++){let D=E[R];D.setSize&&D.setSize(x,v),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Hi&&E.length===0)return!1;if(y=x,x!==null){let v=x.width,L=x.height;(o.width!==v||o.height!==L)&&this.setSize(v,L)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Hi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),v=(x-T)/1e3;T=x;let L=o,R=a;for(let D=0;D<E.length;D++){let k=E[D];k.enabled!==!1&&(k.render(S,R,L,v),k.needsSwap!==!1&&(L=R,R=R===a?l:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,u.defines={},ye.getTransfer(p)===Ie&&(u.defines.SRGB_TRANSFER="");let D=lM[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(y),S.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Om=new Fn,Bm=new rs(1,1),km=new Ma(1),zm=new ma,Hm=new Sc,Vm=new va,gm=[],xm=[],_m=new Float32Array(16),ym=new Float32Array(9),vm=new Float32Array(4);function To(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=gm[s];if(r===void 0&&(r=new Float32Array(s),gm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bh(n,t){let e=xm[t];e===void 0&&(e=new Int32Array(t),xm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function uM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),hn(e,t)}}function dM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),hn(e,t)}}function fM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),hn(e,t)}}function pM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;vm.set(i),n.uniformMatrix2fv(this.addr,!1,vm),hn(e,i)}}function mM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;ym.set(i),n.uniformMatrix3fv(this.addr,!1,ym),hn(e,i)}}function gM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;_m.set(i),n.uniformMatrix4fv(this.addr,!1,_m),hn(e,i)}}function xM(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _M(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),hn(e,t)}}function yM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),hn(e,t)}}function vM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),hn(e,t)}}function MM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function bM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),hn(e,t)}}function SM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),hn(e,t)}}function wM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),hn(e,t)}}function kh(n){return n.version===0&&(n.compareFunction=Od,n.needsUpdate=!0),n}function EM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=kh(Bm):r=Om,e.setTexture2D(t||r,s)}function TM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hm,s)}function AM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=kh(km):r=Vm,e.setTextureCube(t||r,s)}function RM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zm,s)}function CM(n){switch(n){case 5126:return hM;case 35664:return uM;case 35665:return dM;case 35666:return fM;case 35674:return pM;case 35675:return mM;case 35676:return gM;case 5124:case 35670:return xM;case 35667:case 35671:return _M;case 35668:case 35672:return yM;case 35669:case 35673:return vM;case 5125:return MM;case 36294:return bM;case 36295:return SM;case 36296:return wM;case 35678:case 36198:case 36298:case 36306:case 35682:return EM;case 35679:case 36299:case 36307:return TM;case 35680:case 36300:case 36308:case 36293:return AM;case 36289:case 36303:case 36311:case 36292:return RM}}function PM(n,t){n.uniform1fv(this.addr,t)}function IM(n,t){let e=To(t,this.size,2);n.uniform2fv(this.addr,e)}function LM(n,t){let e=To(t,this.size,3);n.uniform3fv(this.addr,e)}function DM(n,t){let e=To(t,this.size,4);n.uniform4fv(this.addr,e)}function NM(n,t){let e=To(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function UM(n,t){let e=To(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function FM(n,t){let e=To(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function OM(n,t){n.uniform1iv(this.addr,t)}function BM(n,t){n.uniform2iv(this.addr,t)}function kM(n,t){n.uniform3iv(this.addr,t)}function zM(n,t){n.uniform4iv(this.addr,t)}function HM(n,t){n.uniform1uiv(this.addr,t)}function VM(n,t){n.uniform2uiv(this.addr,t)}function GM(n,t){n.uniform3uiv(this.addr,t)}function WM(n,t){n.uniform4uiv(this.addr,t)}function XM(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=kh(Bm):o=Om;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function qM(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hm,r[o])}function YM(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=kh(km):o=Vm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $M(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zm,r[o])}function ZM(n){switch(n){case 5126:return PM;case 35664:return IM;case 35665:return LM;case 35666:return DM;case 35674:return NM;case 35675:return UM;case 35676:return FM;case 5124:case 35670:return OM;case 35667:case 35671:return BM;case 35668:case 35672:return kM;case 35669:case 35673:return zM;case 5125:return HM;case 36294:return VM;case 36295:return GM;case 36296:return WM;case 35678:case 36198:case 36298:case 36306:case 35682:return XM;case 35679:case 36299:case 36307:return qM;case 35680:case 36300:case 36308:case 36293:return YM;case 36289:case 36303:case 36311:case 36292:return $M}}var Qd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=CM(e.type)}},tf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ZM(e.type)}},ef=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Jd=/(\w+)(\])?(\[|\.)?/g;function Mm(n,t){n.seq.push(t),n.map[t.id]=t}function JM(n,t,e){let i=n.name,s=i.length;for(Jd.lastIndex=0;;){let r=Jd.exec(i),o=Jd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mm(e,c===void 0?new Qd(a,n,t):new tf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ef(a),Mm(e,u)),e=u}}}var wo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);JM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function bm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var KM=37297,jM=0;function QM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Sm=new ne;function t2(n){ye._getMatrix(Sm,ye.workingColorSpace,n);let t=`mat3( ${Sm.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case da:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+QM(n.getShaderSource(t),a)}else return r}function e2(n,t){let e=t2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var n2={[vd]:"Linear",[Md]:"Reinhard",[bd]:"Cineon",[Sd]:"ACESFilmic",[Ed]:"AgX",[Td]:"Neutral",[wd]:"Custom"};function i2(n,t){let e=n2[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nh=new I;function s2(){ye.getLuminanceCoefficients(Nh);let n=Nh.x.toFixed(4),t=Nh.y.toFixed(4),e=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function o2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function a2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ja(n){return n!==""}function Em(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l2=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(n){return n.replace(l2,c2)}function c2(n,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nf(e)}var h2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Am(n){return n.replace(h2,u2)}function u2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var d2={[dr]:"SHADOWMAP_TYPE_PCF",[vo]:"SHADOWMAP_TYPE_VSM"};function f2(n){return d2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p2={[Ns]:"ENVMAP_MODE_REFRACTION"};function m2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":p2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g2={[yd]:"ENVMAP_BLENDING_MULTIPLY",[zp]:"ENVMAP_BLENDING_MIX",[Hp]:"ENVMAP_BLENDING_ADD"};function x2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":g2[n.combine]||"ENVMAP_BLENDING_NONE"}function _2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=f2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=m2(e),u=x2(e),d=r2(e),f=o2(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ja).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ja).join(`
`),m.length>0&&(m+=`
`)):(_=[Rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),m=[Rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?de.tonemapping_pars_fragment:"",e.toneMapping!==Hi?i2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,e2("linearToOutputTexel",e.outputColorSpace),s2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ja).join(`
`)),o=nf(o),o=Em(o,e),o=Tm(o,e),a=nf(a),a=Em(a,e),a=Tm(a,e),o=Am(o),a=Am(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,E=g+m+a,M=bm(s,s.VERTEX_SHADER,y),T=bm(s,s.FRAGMENT_SHADER,E);s.attachShader(p,M),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(T)||"",N=D.trim(),F=k.trim(),H=C.trim(),z=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,T);else{let W=wm(s,M,"vertex"),et=wm(s,T,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+W+`
`+et)}else N!==""?jt("WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(Y=!1);Y&&(R.diagnostics={runnable:z,programLog:N,vertexShader:{log:F,prefix:_},fragmentShader:{log:H,prefix:m}})}s.deleteShader(M),s.deleteShader(T),x=new wo(s,p),v=a2(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,KM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var y2=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new rf(t),e.set(t,i)),i}},rf=class{constructor(t){this.id=y2++,this.code=t,this.usedTimes=0}};function v2(n){return n===Us||n===Ya||n===$a}function M2(n,t,e,i,s,r){let o=new so,a=new sf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,v,L,R,D,k){let C=R.fog,N=D.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||F,H),Y=d[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let et=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=et!==void 0?et.length:0,bt=0;N.morphAttributes.position!==void 0&&(bt=1),N.morphAttributes.normal!==void 0&&(bt=2),N.morphAttributes.color!==void 0&&(bt=3);let Wt,J,_t,mt;if(Y){let Pt=Wi[Y];Wt=Pt.vertexShader,J=Pt.fragmentShader}else{Wt=x.vertexShader,J=x.fragmentShader;let Pt=a.getVertexShaderStage(x),ue=a.getFragmentShaderStage(x);a.update(x,Pt,ue),_t=Pt.id,mt=ue.id}let Nt=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),Tt=D.isInstancedMesh===!0,se=D.isBatchedMesh===!0,Rt=!!x.map,Dt=!!x.matcap,zt=!!z,$=zt&&z.isPMREMTexture===!0,ft=!!x.aoMap,it=!!x.lightMap,pt=!!x.bumpMap&&x.wireframe===!1,ct=!!x.normalMap,Ht=!!x.displacementMap,yt=!!x.emissiveMap,Xt=!!x.metalnessMap,ee=!!x.roughnessMap,pe=x.anisotropy>0,O=x.clearcoat>0,je=x.diffuseRoughness>0,he=x.dispersion>0,Ee=x.retroreflectivity>0,xt=x.iridescence>0,Ye=x.sheen>0,Yt=x.transmission>0,Jt=pe&&!!x.anisotropyMap,P=O&&!!x.clearcoatMap,b=O&&!!x.clearcoatNormalMap,V=O&&!!x.clearcoatRoughnessMap,ht=je&&!!x.diffuseRoughnessMap,nt=xt&&!!x.iridescenceMap,vt=xt&&!!x.iridescenceThicknessMap,St=Ye&&!!x.sheenColorMap,j=Ye&&!!x.sheenRoughnessMap,Q=!!x.specularMap,Mt=!!x.specularColorMap,Ut=!!x.specularIntensityMap,U=Yt&&!!x.transmissionMap,K=Yt&&!!x.thicknessMap,ut=!!x.gradientMap,gt=!!x.alphaMap,At=x.alphaTest>0,Ct=!!x.alphaHash,Kt=!!x.extensions,dt=Hi;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(dt=n.toneMapping);let le=$?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,kt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Wt,fragmentShader:J,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:se,batchingColor:se&&D._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&D.instanceColor!==null,instancingMorph:Tt&&D.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Rt,matcap:Dt,envMap:zt,envMapMode:zt&&z.mapping,envMapPMREM:$,envMapMaxLod:$?le.length-1:null,envMapSize:$?le[0].width:null,aoMap:ft,lightMap:it,bumpMap:pt,normalMap:ct,displacementMap:Ht,emissiveMap:yt,normalMapObjectSpace:ct&&x.normalMapType===Wp,normalMapTangentSpace:ct&&x.normalMapType===Ph,packedNormalMap:ct&&x.normalMapType===Ph&&v2(x.normalMap.format),metalnessMap:Xt,roughnessMap:ee,anisotropy:pe,anisotropyMap:Jt,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:je,diffuseRoughnessMap:ht,dispersion:he,retroreflection:Ee,iridescence:xt,iridescenceMap:nt,iridescenceThicknessMap:vt,sheen:Ye,sheenColorMap:St,sheenRoughnessMap:j,specularMap:Q,specularColorMap:Mt,specularIntensityMap:Ut,transmission:Yt,transmissionMap:U,thicknessMap:K,gradientMap:ut,opaque:x.transparent===!1&&x.blending===Mo&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:At,alphaHash:Ct,combine:x.combine,mapUv:Rt&&f(x.map.channel),aoMapUv:ft&&f(x.aoMap.channel),lightMapUv:it&&f(x.lightMap.channel),bumpMapUv:pt&&f(x.bumpMap.channel),normalMapUv:ct&&f(x.normalMap.channel),displacementMapUv:Ht&&f(x.displacementMap.channel),emissiveMapUv:yt&&f(x.emissiveMap.channel),metalnessMapUv:Xt&&f(x.metalnessMap.channel),roughnessMapUv:ee&&f(x.roughnessMap.channel),anisotropyMapUv:Jt&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:Mt&&f(x.specularColorMap.channel),specularIntensityMapUv:Ut&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:K&&f(x.thicknessMap.channel),alphaMapUv:gt&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ct||pe),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Rt||gt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:bt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:Rt&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:yt&&x.emissiveMap.isVideoTexture===!0&&ye.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===oi,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function _(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)v.push(L),v.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(v,x),g(v,x)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function g(x,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let v=d[x.type],L;if(v){let R=Wi[v];L=cm.clone(R.uniforms)}else L=x.uniforms;return L}function E(x,v){let L=h.get(v);return L!==void 0?++L.usedTimes:(L=new _2(n,v,x,s),c.push(L),h.set(v,L)),L}function M(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function b2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function S2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Cm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,m,g){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},n[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let E=a(d,f,p,_,m,g);p.transmission>0?i.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(d,f,p,_,m,g){let y=a(d,f,p,_,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||S2),i.length>1&&i.sort(f||Cm),s.length>1&&s.sort(f||Cm)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function w2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Pm,n.set(i,[o])):s>=r.length?(o=new Pm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function E2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new te};break;case"SpotLight":e={position:new I,direction:new I,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function T2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var A2=0;function R2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function C2(n){let t=new E2,e=T2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Vt,o=new Vt;function a(c){let h=0,u=0,d=0,f=0,p=0,_=0,m=0,g=0,y=0,E=0,M=0,T=0,S=0,x=0,v=0,L=0;c.sort(R2);for(let D=0,k=c.length;D<k;D++){let C=c[D],N=C.color,F=C.intensity,H=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Us?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*F,u+=N.g*F,d+=N.b*F;else if(C.isSunLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,et=e.get(C);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=et,i.sunShadowMap[p]=z;let ot=W.getViewportCount();for(let bt=0;bt<ot;bt++)i.sunShadowMatrix[_+bt]=W.getMatrix(bt),i.sunShadowCascade[_+bt]=W._cascadeData[bt];_+=ot,p++}i.sun[f]=Y,f++}else if(C.isDirectionalLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,et=e.get(C);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize=W.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=C.shadow.matrix,T++}i.directional[m]=Y,m++}else if(C.isSpotLight){let Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(N).multiplyScalar(F),Y.distance=H,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,i.spot[y]=Y;let W=C.shadow;if(C.map&&(i.spotLightMap[v]=C.map,v++,W.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[y]=W.matrix,C.castShadow){let et=e.get(C);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize=W.mapSize,i.spotShadow[y]=et,i.spotShadowMap[y]=z,x++}y++}else if(C.isRectAreaLight){let Y=t.get(C);Y.color.copy(N).multiplyScalar(F),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=Y,E++}else if(C.isPointLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let W=C.shadow,et=e.get(C);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize=W.mapSize,et.shadowCameraNear=W.camera.near,et.shadowCameraFar=W.camera.far,i.pointShadow[g]=et,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=Y,g++}else if(C.isHemisphereLight){let Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(F),Y.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[M]=Y,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==E||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==v)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=E,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+v-L,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=E,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=v,i.version=A2++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let M=c[y];if(M.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(M.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Im(n){let t=new C2(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function P2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Im(n),t.set(s,[a])):r>=o.length?(a=new Im(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var I2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,D2=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],N2=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Lm=new Vt,Za=new I,Kd=new I;function U2(n,t,e){let i=new Rs,s=new lt,r=new lt,o=new Be,a=new Lc,l=new Dc,c={},h=e.maxTextureSize,u={[Ds]:Mn,[Mn]:Ds,[oi]:oi},d=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:I2,fragmentShader:L2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ke;p.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let g=this.type;this.render=function(S,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Mp&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(fr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=S.length;N<F;N++){let H=S[N],z=H.shadow;if(z===void 0){jt("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===vo){if(H.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Zn(s.x,s.y,{format:Us,type:vi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new rs(s.x,s.y,Bn),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=Ui,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We}else H.isPointLight?(z.map=new Ka(s.x),z.map.depthTexture=new Ma(s.x,yi)):(z.map=new Zn(s.x,s.y),z.map.depthTexture=new rs(s.x,s.y,yi)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=Ui,this.type===dr?(z.map.depthTexture.compareFunction=W?Fd:Ud,z.map.depthTexture.minFilter=Un,z.map.depthTexture.magFilter=Un):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let et=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,v);let ot=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let bt=0;bt<et;bt++){let Wt=z.getCamera(bt);if(H.isPointLight){let J=z.camera,_t=z.matrix,mt=H.distance||J.far;mt!==J.far&&(J.far=mt,J.updateProjectionMatrix()),Za.setFromMatrixPosition(H.matrixWorld),J.position.copy(Za),Kd.copy(J.position),Kd.add(D2[bt]),J.up.copy(N2[bt]),J.lookAt(Kd),J.updateMatrixWorld(),_t.makeTranslation(-Za.x,-Za.y,-Za.z),Lm.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Lm,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(z.map),n.clear());let J=z.getViewport(bt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(o)}i=z.getFrustum(bt),M(x,v,Wt,H,ot,this.type)}z.isPointLightShadow!==!0&&this.type===vo&&y(z,v),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(L,R,D)};function y(S,x){let v=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Zn(s.x,s.y,{format:Us,type:vi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,v,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,v,f,_,null)}function E(S,x,v,L){let R=null,D=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=v.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=R.uuid,C=x.uuid,N=c[k];N===void 0&&(N={},c[k]=N);let F=N[C];F===void 0&&(F=R.clone(),N[C]=F,x.addEventListener("dispose",T)),R=F}if(R.visible=x.visible,R.wireframe=x.wireframe,L===vo?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=v}return R}function M(S,x,v,L,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===vo)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let N=t.update(S),F=S.material;if(Array.isArray(F)){let H=N.groups;for(let z=0,Y=H.length;z<Y;z++){let W=H[z],et=F[W.materialIndex];if(et&&et.visible){let ot=E(S,et,L,D);S.onBeforeShadow(n,S,x,v,N,ot,W),n.renderBufferDirect(v,null,N,ot,S,W),S.onAfterShadow(n,S,x,v,N,ot,W)}}}else if(F.visible){let H=E(S,F,L,D);S.onBeforeShadow(n,S,x,v,N,H,null),n.renderBufferDirect(v,null,N,H,S,null),S.onAfterShadow(n,S,x,v,N,H,null)}}let C=S.children;for(let N=0,F=C.length;N<F;N++)M(C[N],x,v,L,R,D)}function T(S){S.target.removeEventListener("dispose",T);for(let v in c){let L=c[v],R=S.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function F2(n,t){function e(){let U=!1,K=new Be,ut=null,gt=new Be(0,0,0,0);return{setMask:function(At){ut!==At&&!U&&(n.colorMask(At,At,At,At),ut=At)},setLocked:function(At){U=At},setClear:function(At,Ct,Kt,dt,le){le===!0&&(At*=dt,Ct*=dt,Kt*=dt),K.set(At,Ct,Kt,dt),gt.equals(K)===!1&&(n.clearColor(At,Ct,Kt,dt),gt.copy(K))},reset:function(){U=!1,ut=null,gt.set(-1,0,0,0)}}}function i(){let U=!1,K=!1,ut=null,gt=null,At=null;return{setReversed:function(Ct){if(K!==Ct){let Kt=t.get("EXT_clip_control");Ct?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),K=Ct;let dt=At;At=null,this.setClear(dt)}},getReversed:function(){return K},setTest:function(Ct){Ct?st(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(Ct){ut!==Ct&&!U&&(n.depthMask(Ct),ut=Ct)},setFunc:function(Ct){if(K&&(Ct=tm[Ct]),gt!==Ct){switch(Ct){case uc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case fc:n.depthFunc(n.LESS);break;case to:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case xc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){At!==Ct&&(At=Ct,K&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){U=!1,ut=null,gt=null,At=null,K=!1}}}function s(){let U=!1,K=null,ut=null,gt=null,At=null,Ct=null,Kt=null,dt=null,le=null;return{setTest:function(kt){U||(kt?st(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(kt){K!==kt&&!U&&(n.stencilMask(kt),K=kt)},setFunc:function(kt,Pt,ue){(ut!==kt||gt!==Pt||At!==ue)&&(n.stencilFunc(kt,Pt,ue),ut=kt,gt=Pt,At=ue)},setOp:function(kt,Pt,ue){(Ct!==kt||Kt!==Pt||dt!==ue)&&(n.stencilOp(kt,Pt,ue),Ct=kt,Kt=Pt,dt=ue)},setLocked:function(kt){U=kt},setClear:function(kt){le!==kt&&(n.clearStencil(kt),le=kt)},reset:function(){U=!1,K=null,ut=null,gt=null,At=null,Ct=null,Kt=null,dt=null,le=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,E=null,M=null,T=null,S=null,x=null,v=new te(0,0,0),L=0,R=!1,D=null,k=null,C=null,N=null,F=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Y>=2);let et=null,ot={},bt=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),J=new Be().fromArray(bt),_t=new Be().fromArray(Wt);function mt(U,K,ut,gt){let At=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(U,Ct),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<ut;Kt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(K+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return Ct}let Nt={};Nt[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(to),ct(!1),Ht(pd),st(n.CULL_FACE),it(fr);function st(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Tt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function se(U,K){return U===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===K&&d[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),d[n.DRAW_FRAMEBUFFER]=K,d[n.READ_FRAMEBUFFER]=K,!0):d[U]===K?!1:(n.bindFramebuffer(U,K),d[U]=K,!0)}function Rt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),d[U]||null}function Dt(U,K){let ut=p,gt=!1;if(U){ut=f.get(K),ut===void 0&&(ut=[],f.set(K,ut));let At=U.textures;if(ut.length!==At.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,Kt=At.length;Ct<Kt;Ct++)ut[Ct]=n.COLOR_ATTACHMENT0+Ct;ut.length=At.length,gt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,gt=!0);gt&&n.drawBuffers(ut)}function zt(U){return _!==U?(n.useProgram(U),_=U,!0):!1}let $={[pr]:n.FUNC_ADD,[Sp]:n.FUNC_SUBTRACT,[wp]:n.FUNC_REVERSE_SUBTRACT};$[Ep]=n.MIN,$[Tp]=n.MAX;let ft={[Ap]:n.ZERO,[Rp]:n.ONE,[Cp]:n.SRC_COLOR,[xd]:n.SRC_ALPHA,[Up]:n.SRC_ALPHA_SATURATE,[Dp]:n.DST_COLOR,[Ip]:n.DST_ALPHA,[Pp]:n.ONE_MINUS_SRC_COLOR,[_d]:n.ONE_MINUS_SRC_ALPHA,[Np]:n.ONE_MINUS_DST_COLOR,[Lp]:n.ONE_MINUS_DST_ALPHA,[Fp]:n.CONSTANT_COLOR,[Op]:n.ONE_MINUS_CONSTANT_COLOR,[Bp]:n.CONSTANT_ALPHA,[kp]:n.ONE_MINUS_CONSTANT_ALPHA};function it(U,K,ut,gt,At,Ct,Kt,dt,le,kt){if(U===fr){m===!0&&(Tt(n.BLEND),m=!1);return}if(m===!1&&(st(n.BLEND),m=!0),U!==bp){if(U!==g||kt!==R){if((y!==pr||T!==pr)&&(n.blendEquation(n.FUNC_ADD),y=pr,T=pr),kt)switch(U){case Mo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case za:n.blendFunc(n.ONE,n.ONE);break;case md:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$t("WebGLState: Invalid blending: ",U);break}else switch(U){case Mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case md:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gd:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",U);break}E=null,M=null,S=null,x=null,v.set(0,0,0),L=0,g=U,R=kt}return}At=At||K,Ct=Ct||ut,Kt=Kt||gt,(K!==y||At!==T)&&(n.blendEquationSeparate($[K],$[At]),y=K,T=At),(ut!==E||gt!==M||Ct!==S||Kt!==x)&&(n.blendFuncSeparate(ft[ut],ft[gt],ft[Ct],ft[Kt]),E=ut,M=gt,S=Ct,x=Kt),(dt.equals(v)===!1||le!==L)&&(n.blendColor(dt.r,dt.g,dt.b,le),v.copy(dt),L=le),g=U,R=!1}function pt(U,K){U.side===oi?Tt(n.CULL_FACE):st(n.CULL_FACE);let ut=U.side===Mn;K&&(ut=!ut),ct(ut),U.blending===Mo&&U.transparent===!1?it(fr):it(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let gt=U.stencilWrite;a.setTest(gt),gt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(U){D!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),D=U)}function Ht(U){U!==yp?(st(n.CULL_FACE),U!==k&&(U===pd?n.cullFace(n.BACK):U===vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),k=U}function yt(U){U!==C&&(z&&n.lineWidth(U),C=U)}function Xt(U,K,ut){U?(st(n.POLYGON_OFFSET_FILL),(N!==K||F!==ut)&&(N=K,F=ut,o.getReversed()&&(K=-K,ut=-ut),n.polygonOffset(K,ut))):Tt(n.POLYGON_OFFSET_FILL)}function ee(U){U?st(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function pe(U){U===void 0&&(U=n.TEXTURE0+H-1),et!==U&&(n.activeTexture(U),et=U)}function O(U,K,ut){ut===void 0&&(et===null?ut=n.TEXTURE0+H-1:ut=et);let gt=ot[ut];gt===void 0&&(gt={type:void 0,texture:void 0},ot[ut]=gt),(gt.type!==U||gt.texture!==K)&&(et!==ut&&(n.activeTexture(ut),et=ut),n.bindTexture(U,K||Nt[U]),gt.type=U,gt.texture=K)}function je(){let U=ot[et];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function he(){try{n.compressedTexImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function Ee(){try{n.compressedTexImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function xt(){try{n.texSubImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function Ye(){try{n.texSubImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function P(){try{n.texStorage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function b(){try{n.texStorage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function V(){try{n.texImage2D(...arguments)}catch(U){$t("WebGLState:",U)}}function ht(){try{n.texImage3D(...arguments)}catch(U){$t("WebGLState:",U)}}function nt(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function vt(U,K){u[U]!==K&&(n.pixelStorei(U,K),u[U]=K)}function St(U){J.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function j(U){_t.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),_t.copy(U))}function Q(U,K){let ut=c.get(K);ut===void 0&&(ut=new WeakMap,c.set(K,ut));let gt=ut.get(U);gt===void 0&&(gt=n.getUniformBlockIndex(K,U.name),n.uniformBlockBinding(K,gt,gt),ut.set(U,gt))}function Mt(U,K,ut){let At=c.get(K).get(U);l[At]!==ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,At,ut),l[At]=ut)}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,ot={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,E=null,M=null,T=null,S=null,x=null,v=new te(0,0,0),L=0,R=!1,D=null,k=null,C=null,N=null,F=null,J.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Tt,bindFramebuffer:se,getBoundFramebuffer:Rt,drawBuffers:Dt,useProgram:zt,setBlending:it,setMaterial:pt,setFlipSided:ct,setCullFace:Ht,setLineWidth:yt,setPolygonOffset:Xt,setScissorTest:ee,activeTexture:pe,bindTexture:O,unbindTexture:je,compressedTexImage2D:he,compressedTexImage3D:Ee,texImage2D:V,texImage3D:ht,pixelStorei:vt,getParameter:nt,updateUBOMapping:Q,uniformBlockBinding:Mt,texStorage2D:P,texStorage3D:b,texSubImage2D:xt,texSubImage3D:Ye,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Jt,scissor:St,viewport:j,reset:Ut}}function O2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return m?new OffscreenCanvas(P,b):fa("canvas")}function y(P,b,V){let ht=1,nt=Jt(P);if((nt.width>V||nt.height>V)&&(ht=V/Math.max(nt.width,nt.height)),ht<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let vt=Math.floor(ht*nt.width),St=Math.floor(ht*nt.height);d===void 0&&(d=g(vt,St));let j=b?g(vt,St):d;return j.width=vt,j.height=St,j.getContext("2d").drawImage(P,0,0,vt,St),jt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+vt+"x"+St+")."),j}else return"data"in P&&jt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function E(P){return P.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,b,V,ht,nt,vt=!1){if(P!==null){if(n[P]!==void 0)return n[P];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let St;ht&&(St=t.get("EXT_texture_norm16"),St||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8),V===n.UNSIGNED_SHORT&&St&&(j=St.R16_EXT),V===n.SHORT&&St&&(j=St.R16_SNORM_EXT)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),b===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8),V===n.UNSIGNED_SHORT&&St&&(j=St.RG16_EXT),V===n.SHORT&&St&&(j=St.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_SHORT&&St&&(j=St.RGB16_EXT),V===n.SHORT&&St&&(j=St.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){let Q=vt?da:ye.getTransfer(nt);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=Q===Ie?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&St&&(j=St.RGBA16_EXT),V===n.SHORT&&St&&(j=St.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(P,b){let V;return P?b===null||b===yi||b===gr?V=n.DEPTH24_STENCIL8:b===Bn?V=n.DEPTH32F_STENCIL8:b===bo&&(V=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===yi||b===gr?V=n.DEPTH_COMPONENT24:b===Bn?V=n.DEPTH_COMPONENT32F:b===bo&&(V=n.DEPTH_COMPONENT16),V}function v(P,b){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==We&&P.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function L(P){let b=new WeakRef(P);i.get(P).__ref=b,p.add(b),_.register(P,b,b)}function R(P){let b=i.get(P).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function D(P){C(P.target)}function k(P){N(P.target)}function C(P){P.removeEventListener("dispose",D),R(P),H(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function N(P){P.removeEventListener("dispose",k),R(P),Y(P)}function F(){for(let P of p){let b=P.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):C(b))}p.clear(),u.clear()}function H(P){let b=i.get(P);if(b.__webglInit===void 0)return;let V=P.source,ht=f.get(V);if(ht){let nt=ht[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&z(P),Object.keys(ht).length===0&&f.delete(V)}i.remove(P)}function z(P){let b=i.get(P);n.deleteTexture(b.__webglTexture);let V=P.source,ht=f.get(V);delete ht[b.__cacheKey],o.memory.textures--}function Y(P){let b=i.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&C(V),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let vt=0;vt<b.__webglFramebuffer[nt].length;vt++)n.deleteFramebuffer(b.__webglFramebuffer[nt][vt]);else n.deleteFramebuffer(b.__webglFramebuffer[nt]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)n.deleteFramebuffer(b.__webglFramebuffer[nt]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)b.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[nt]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ht=P.textures;for(let nt=0,vt=ht.length;nt<vt;nt++){let St=i.get(ht[nt]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),o.memory.textures--),i.remove(ht[nt])}i.remove(P)}let W=0;function et(){W=0}function ot(){return W}function bt(P){W=P}function Wt(){let P=W;return P>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,P}function J(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function _t(P,b){let V=i.get(P);if(P.isVideoTexture&&Ye(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let ht=P.image;if(ht===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{it(V,P,b);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function mt(P,b){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){it(V,P,b);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function Nt(P,b){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){it(V,P,b);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function st(P,b){let V=i.get(P);if(P.version>0&&V.__version!==P.version){pt(V,P,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}let Tt={[As]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[_c]:n.MIRRORED_REPEAT},se={[We]:n.NEAREST,[Yc]:n.NEAREST_MIPMAP_NEAREST,[Rd]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[Vp]:n.LINEAR_MIPMAP_NEAREST,[mr]:n.LINEAR_MIPMAP_LINEAR},Rt={[qp]:n.NEVER,[Od]:n.ALWAYS,[Yp]:n.LESS,[Ud]:n.LEQUAL,[$p]:n.EQUAL,[Fd]:n.GEQUAL,[Zp]:n.GREATER,[Jp]:n.NOTEQUAL};function Dt(P,b){let V=b.magFilter,ht=b.minFilter;if(b.type===Bn&&b.format!==Ui&&b.format!==Vi&&t.has("OES_texture_float_linear")===!1&&((V!==We||ht!==We&&ht!==Yc)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=We,ht=ht!==We&&ht!==Un&&b.mipmaps.length>0?Yc:We),n.texParameteri(P,n.TEXTURE_WRAP_S,Tt[b.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Tt[b.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Tt[b.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,se[V]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,se[ht]),b.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===We||b.minFilter!==Rd&&b.minFilter!==mr||b.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function zt(P,b){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",D),L(b));let ht=b.source,nt=f.get(ht);nt===void 0&&(nt={},f.set(ht,nt));let vt=J(b);if(vt!==P.__cacheKey){nt[vt]===void 0&&(nt[vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),nt[vt].usedTimes++;let St=nt[P.__cacheKey];St!==void 0&&(nt[P.__cacheKey].usedTimes--,St.usedTimes===0&&z(b)),P.__cacheKey=vt,P.__webglTexture=nt[vt].texture}return V}function $(P,b,V){return Math.floor(Math.floor(P/V)/b)}function ft(P,b,V,ht){let vt=P.updateRanges;if(vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,ht,b.data);else{vt.sort((Ut,U)=>Ut.start-U.start);let St=0;for(let Ut=1;Ut<vt.length;Ut++){let U=vt[St],K=vt[Ut],ut=U.start+U.count,gt=$(K.start,b.width,4),At=$(U.start,b.width,4);K.start<=ut+1&&gt===At&&$(K.start+K.count-1,b.width,4)===gt?U.count=Math.max(U.count,K.start+K.count-U.start):(++St,vt[St]=K)}vt.length=St+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),Mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ut=0,U=vt.length;Ut<U;Ut++){let K=vt[Ut],ut=Math.floor(K.start/4),gt=Math.ceil(K.count/4),At=ut%b.width,Ct=Math.floor(ut/b.width),Kt=gt,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,At),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(n.TEXTURE_2D,0,At,Ct,Kt,dt,V,ht,b.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function it(P,b,V){let ht=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=n.TEXTURE_3D);let nt=zt(P,b),vt=b.source;e.bindTexture(ht,P.__webglTexture,n.TEXTURE0+V);let St=i.get(vt);if(vt.version!==St.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let dt=ye.getPrimaries(ye.workingColorSpace),le=b.colorSpace===as?null:ye.getPrimaries(b.colorSpace),kt=b.colorSpace===as||dt===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=y(b.image,!1,s.maxTextureSize);Q=Yt(b,Q);let Mt=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type),U=S(b.internalFormat,Mt,Ut,b.normalized,b.colorSpace,b.isVideoTexture);Dt(ht,b);let K,ut=b.mipmaps,gt=b.isVideoTexture!==!0,At=St.__version===void 0||nt===!0,Ct=vt.dataReady,Kt=v(b,Q);if(b.isDepthTexture)U=x(b.format===Vi,b.type),At&&(gt?e.texStorage2D(n.TEXTURE_2D,1,U,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,U,Q.width,Q.height,0,Mt,Ut,null));else if(b.isDataTexture)if(ut.length>0){gt&&At&&e.texStorage2D(n.TEXTURE_2D,Kt,U,ut[0].width,ut[0].height);for(let dt=0,le=ut.length;dt<le;dt++)K=ut[dt],gt?Ct&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,K.width,K.height,Mt,Ut,K.data):e.texImage2D(n.TEXTURE_2D,dt,U,K.width,K.height,0,Mt,Ut,K.data);b.generateMipmaps=!1}else gt?(At&&e.texStorage2D(n.TEXTURE_2D,Kt,U,Q.width,Q.height),Ct&&ft(b,Q,Mt,Ut)):e.texImage2D(n.TEXTURE_2D,0,U,Q.width,Q.height,0,Mt,Ut,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){gt&&At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,U,ut[0].width,ut[0].height,Q.depth);for(let dt=0,le=ut.length;dt<le;dt++)if(K=ut[dt],b.format!==Mi)if(Mt!==null)if(gt){if(Ct)if(b.layerUpdates.size>0){let kt=Wd(K.width,K.height,b.format,b.type);for(let Pt of b.layerUpdates){let ue=K.data.subarray(Pt*kt/K.data.BYTES_PER_ELEMENT,(Pt+1)*kt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,Pt,K.width,K.height,1,Mt,ue)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,K.width,K.height,Q.depth,Mt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,U,K.width,K.height,Q.depth,0,K.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,K.width,K.height,Q.depth,Mt,Ut,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,U,K.width,K.height,Q.depth,0,Mt,Ut,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{gt&&At&&e.texStorage2D(n.TEXTURE_2D,Kt,U,ut[0].width,ut[0].height);for(let dt=0,le=ut.length;dt<le;dt++)K=ut[dt],b.format!==Mi?Mt!==null?gt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,K.width,K.height,Mt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,U,K.width,K.height,0,K.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Ct&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,K.width,K.height,Mt,Ut,K.data):e.texImage2D(n.TEXTURE_2D,dt,U,K.width,K.height,0,Mt,Ut,K.data)}else if(b.isDataArrayTexture)if(gt){if(At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,U,Q.width,Q.height,Q.depth),Ct)if(b.layerUpdates.size>0){let dt=Wd(Q.width,Q.height,b.format,b.type);for(let le of b.layerUpdates){let kt=Q.data.subarray(le*dt/Q.data.BYTES_PER_ELEMENT,(le+1)*dt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,Q.width,Q.height,1,Mt,Ut,kt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Mt,Ut,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,Mt,Ut,Q.data);else if(b.isData3DTexture)gt?(At&&e.texStorage3D(n.TEXTURE_3D,Kt,U,Q.width,Q.height,Q.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Mt,Ut,Q.data)):e.texImage3D(n.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,Mt,Ut,Q.data);else if(b.isFramebufferTexture){if(At)if(gt)e.texStorage2D(n.TEXTURE_2D,Kt,U,Q.width,Q.height);else{let dt=Q.width,le=Q.height;for(let kt=0;kt<Kt;kt++)e.texImage2D(n.TEXTURE_2D,kt,U,dt,le,0,Mt,Ut,null),dt>>=1,le>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let dt=n.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==dt){dt.appendChild(Q),u.add(b),dt.onpaint=ue=>{let en=ue.changedElements;for(let fi of u)en.includes(fi.image)&&(fi.needsUpdate=!0)},dt.requestPaint();return}let le;try{le=dt.getElementImageDefaultSize(Q)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;dt.requestPaint();return}let kt=Math.ceil(le.width),Pt=Math.ceil(le.height);if(kt===0||Pt===0)return;(At||P.__width!==kt||P.__height!==Pt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,Pt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=kt,P.__height=Pt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:kt,height:Pt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(gt&&At){let dt=Jt(ut[0]);e.texStorage2D(n.TEXTURE_2D,Kt,U,dt.width,dt.height)}for(let dt=0,le=ut.length;dt<le;dt++)K=ut[dt],gt?Ct&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Mt,Ut,K):e.texImage2D(n.TEXTURE_2D,dt,U,Mt,Ut,K);b.generateMipmaps=!1}else if(gt){if(At){let dt=Jt(Q);e.texStorage2D(n.TEXTURE_2D,Kt,U,dt.width,dt.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Ut,Q)}else e.texImage2D(n.TEXTURE_2D,0,U,Mt,Ut,Q);E(b)&&b.mipmapsAutoUpdate===!0&&M(ht),St.__version=vt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function pt(P,b,V){if(b.image.length!==6)return;let ht=zt(P,b),nt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let vt=i.get(nt);if(nt.version!==vt.__version||ht===!0){e.activeTexture(n.TEXTURE0+V);let St=ye.getPrimaries(ye.workingColorSpace),j=b.colorSpace===as?null:ye.getPrimaries(b.colorSpace),Q=b.colorSpace===as||St===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Mt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ut=b.image[0]&&b.image[0].isDataTexture,U=[];for(let Pt=0;Pt<6;Pt++)!Mt&&!Ut?U[Pt]=y(b.image[Pt],!0,s.maxCubemapSize):U[Pt]=Ut?b.image[Pt].image:b.image[Pt],U[Pt]=Yt(b,U[Pt]);let K=U[0],ut=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),At=S(b.internalFormat,ut,gt,b.normalized,b.colorSpace),Ct=b.isVideoTexture!==!0,Kt=vt.__version===void 0||ht===!0,dt=nt.dataReady,le=v(b,K);Dt(n.TEXTURE_CUBE_MAP,b);let kt;if(b.isDepthTexture){if(At=x(b.format===Vi,b.type),Kt)if(Ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,At,K.width,K.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,K.width,K.height,0,ut,gt,null)}else if(Mt){Ct&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,le,At,K.width,K.height);for(let Pt=0;Pt<6;Pt++){kt=U[Pt].mipmaps;for(let ue=0;ue<kt.length;ue++){let en=kt[ue];b.format!==Mi?ut!==null?Ct?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue,0,0,en.width,en.height,ut,en.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue,At,en.width,en.height,0,en.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue,0,0,en.width,en.height,ut,gt,en.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue,At,en.width,en.height,0,ut,gt,en.data)}}}else{if(kt=b.mipmaps,Ct&&Kt){kt.length>0&&le++;let Pt=Jt(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,le,At,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Ut){Ct?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,U[Pt].width,U[Pt].height,ut,gt,U[Pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,U[Pt].width,U[Pt].height,0,ut,gt,U[Pt].data);for(let ue=0;ue<kt.length;ue++){let fi=kt[ue].image[Pt].image;Ct?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue+1,0,0,fi.width,fi.height,ut,gt,fi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue+1,At,fi.width,fi.height,0,ut,gt,fi.data)}}else{Ct?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ut,gt,U[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,ut,gt,U[Pt]);for(let ue=0;ue<kt.length;ue++){let en=kt[ue];Ct?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue+1,0,0,ut,gt,en.image[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue+1,At,ut,gt,en.image[Pt])}}}E(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),vt.__version=nt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ct(P,b,V,ht,nt,vt){let St=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=S(V.internalFormat,St,j,V.normalized,V.colorSpace),Mt=i.get(b),Ut=i.get(V);if(Ut.__renderTarget=b,!Mt.__hasExternalTextures){let U=Math.max(1,b.width>>vt),K=Math.max(1,b.height>>vt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,vt,Q,U,K,b.depth,0,St,j,null):e.texImage2D(nt,vt,Q,U,K,0,St,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,nt,Ut.__webglTexture,0,Ee(b)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,nt,Ut.__webglTexture,vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(P,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),b.depthBuffer){let ht=b.depthTexture,nt=ht&&ht.isDepthTexture?ht.type:null,vt=x(b.stencilBuffer,nt),St=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(b),vt,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(b),vt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,vt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,P)}else{let ht=b.textures;for(let nt=0;nt<ht.length;nt++){let vt=ht[nt],St=r.convert(vt.format,vt.colorSpace),j=r.convert(vt.type),Q=S(vt.internalFormat,St,j,vt.normalized,vt.colorSpace);xt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(b),Q,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(P,b,V){let ht=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(b.depthTexture);nt.__renderTarget=b;let vt=ht?b.depthTexture.image[0]:b.depthTexture.image;(!nt.__webglTexture||vt.width!==b.width||vt.height!==b.height)&&(vt.width=b.width,vt.height=b.height,b.depthTexture.needsUpdate=!0),ht?st(b.depthTexture,0):_t(b.depthTexture,0);let St=nt.__webglTexture,j=Ee(b),Q=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,Mt=b.depthTexture.format===Vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ui)xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,Q,St,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,Q,St,0);else if(b.depthTexture.format===Vi)xt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,Q,St,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,Q,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(P){let b=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let ht=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){let nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",nt)};ht.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=ht}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let ht=0;ht<6;ht++)yt(b.__webglFramebuffer[ht],P,ht);else P.texture.mipmaps.length>0?yt(b.__webglFramebuffer[0],P,0):yt(b.__webglFramebuffer,P,0);else if(V){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=n.createRenderbuffer(),Ht(b.__webglDepthbuffer[ht],P,!1);else{let nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,vt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ht(b.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,vt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(P,b,V){let ht=i.get(P);b!==void 0&&ct(ht.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Xt(P)}function pe(P){let b=P.texture,V=i.get(P),ht=i.get(b);P.addEventListener("dispose",k),L(P);let nt=P.textures,vt=P.isWebGLCubeRenderTarget===!0,St=nt.length>1;if(St||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=b.version,o.memory.textures++),vt){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=n.createFramebuffer()}else V.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)V.__webglFramebuffer[j]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(St)for(let j=0,Q=nt.length;j<Q;j++){let Mt=i.get(nt[j]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&xt(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let Q=nt[j];V.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let Mt=r.convert(Q.format,Q.colorSpace),Ut=r.convert(Q.type),U=S(Q.internalFormat,Mt,Ut,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),K=Ee(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,U,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,V.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(vt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)ct(V.__webglFramebuffer[j][Q],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else ct(V.__webglFramebuffer[j],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(St){for(let j=0,Q=nt.length;j<Q;j++){let Mt=nt[j],Ut=i.get(Mt),U=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,Ut.__webglTexture),Dt(U,Mt),ct(V.__webglFramebuffer,P,Mt,n.COLOR_ATTACHMENT0+j,U,0),E(Mt)&&M(U)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,ht.__webglTexture),Dt(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)ct(V.__webglFramebuffer[Q],P,b,n.COLOR_ATTACHMENT0,j,Q);else ct(V.__webglFramebuffer,P,b,n.COLOR_ATTACHMENT0,j,0);E(b)?M(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Xt(P)}function O(P){let b=P.textures;for(let V=0,ht=b.length;V<ht;V++){let nt=b[V];if(E(nt)&&nt.mipmapsAutoUpdate===!0){let vt=T(P),St=i.get(nt).__webglTexture;e.bindTexture(vt,St),M(vt),e.unbindTexture()}}}let je=[];function he(P){if(P.samples>0){if(xt(P)===!1){let b=P.textures,V=P.width,ht=P.height,nt=n.COLOR_BUFFER_BIT,vt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(P),j=b.length>1;if(j)for(let Mt=0;Mt<b.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<b.length;Mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Ut=i.get(b[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ut,0)}n.blitFramebuffer(0,0,V,ht,0,0,V,ht,nt,n.NEAREST),l===!0&&(je.length=0,je.push(n.COLOR_ATTACHMENT0+Mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&je.push(vt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let Mt=0;Mt<b.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Ut=i.get(b[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,Ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let b=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ee(P){return Math.min(s.maxSamples,P.samples)}function xt(P){let b=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ye(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Yt(P,b){let V=P.colorSpace,ht=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==ua&&V!==as&&(ye.getTransfer(V)===Ie?(ht!==Mi||nt!==Gn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",V)),b}function Jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=et,this.getTextureUnits=ot,this.setTextureUnits=bt,this.setTexture2D=_t,this.setTexture2DArray=mt,this.setTexture3D=Nt,this.setTextureCube=st,this.rebindTextures=ee,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=xt,this.dispose=F}function B2(n,t){function e(i,s=as){let r,o=ye.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ld)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cd)return n.BYTE;if(i===Pd)return n.SHORT;if(i===bo)return n.UNSIGNED_SHORT;if(i===$c)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===Dd)return n.ALPHA;if(i===Nd)return n.RGB;if(i===Mi)return n.RGBA;if(i===Ui)return n.DEPTH_COMPONENT;if(i===Vi)return n.DEPTH_STENCIL;if(i===So)return n.RED;if(i===Kc)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===jc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===Ga||i===Wa||i===Xa||i===qa)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===eh||i===nh||i===ih)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===rh||i===oh||i===ah||i===lh||i===Ya||i===ch)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sh||i===rh)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ah)return r.COMPRESSED_R11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ya)return r.COMPRESSED_RG11_EAC;if(i===ch)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===xh||i===_h||i===yh||i===vh||i===Mh||i===bh||i===Sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Eh||i===Th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wh)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Rh||i===$a||i===Ch)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var k2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z2=`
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

}`,of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zi({vertexShader:k2,fragmentShader:z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new On(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends Fi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new of,g={},y=e.getContextAttributes(),E=null,M=null,T=[],S=[],x=new lt,v=null,L=null,R=new An;R.viewport=new Be;let D=new An;D.viewport=new Be;let k=[R,D],C=new Xc,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let _t=T[J];return _t===void 0&&(_t=new ro,T[J]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(J){let _t=T[J];return _t===void 0&&(_t=new ro,T[J]=_t),_t.getGripSpace()},this.getHand=function(J){let _t=T[J];return _t===void 0&&(_t=new ro,T[J]=_t),_t.getHandSpace()};function H(J){let _t=S.indexOf(J.inputSource);if(_t===-1)return;let mt=T[_t];mt!==void 0&&(mt.update(J.inputSource,J.frame,c||o),mt.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<T.length;J++){let _t=S[J];_t!==null&&(S[J]=null,T[J].disconnect(_t))}N=null,F=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(E),f=null,d=null,u=null,s=null,M=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(x.width,x.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Nt=null,st=null;y.depth&&(st=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=y.stencil?Vi:Ui,Nt=y.stencil?gr:yi);let Tt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Zn(d.textureWidth,d.textureHeight,{format:Mi,type:Gn,depthTexture:new rs(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Zn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let _t=0;_t<J.removed.length;_t++){let mt=J.removed[_t],Nt=S.indexOf(mt);Nt>=0&&(S[Nt]=null,T[Nt].disconnect(mt))}for(let _t=0;_t<J.added.length;_t++){let mt=J.added[_t],Nt=S.indexOf(mt);if(Nt===-1){for(let Tt=0;Tt<T.length;Tt++)if(Tt>=S.length){S.push(mt),Nt=Tt;break}else if(S[Tt]===null){S[Tt]=mt,Nt=Tt;break}if(Nt===-1)break}let st=T[Nt];st&&st.connect(mt)}}function W(J,_t){_t===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(_t.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let _t=J.near,mt=J.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),C.near=D.near=R.near=_t,C.far=D.far=R.far=mt,(N!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,F=C.far),C.layers.mask=J.layers.mask|6,R.layers.mask=C.layers.mask&-5,D.layers.mask=C.layers.mask&-3;let Nt=J.parent,st=C.cameras;W(C,Nt);for(let Tt=0;Tt<st.length;Tt++)W(st[Tt],Nt);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),et(J,C,Nt)};function et(J,_t,mt){mt===null?J.matrix.copy(_t.matrixWorld):(J.matrix.copy(mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(_t.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(_t.projectionMatrix),J.projectionMatrixInverse.copy(_t.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=vc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(J){return g[J]};let ot=null;function bt(J,_t){if(h=_t.getViewerPose(c||o),p=_t,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Nt=!1;mt.length!==C.cameras.length&&(C.cameras.length=0,Nt=!0);for(let Rt=0;Rt<mt.length;Rt++){let Dt=mt[Rt],zt=null;if(f!==null)zt=f.getViewport(Dt);else{let ft=u.getViewSubImage(d,Dt);zt=ft.viewport,Rt===0&&(t.setRenderTargetTextures(M,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(M))}let $=k[Rt];$===void 0&&($=new An,$.layers.enable(Rt),$.viewport=new Be,k[Rt]=$),$.matrix.fromArray(Dt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Dt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(zt.x,zt.y,zt.width,zt.height),Rt===0&&(C.matrix.copy($.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Nt===!0&&C.cameras.push($)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Rt=u.getDepthInformation(mt[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,s.renderState)}if(st&&st.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Rt=0;Rt<mt.length;Rt++){let Dt=mt[Rt].camera;if(Dt){let zt=g[Dt];zt||(zt=new ba,g[Dt]=zt);let $=u.getCameraImage(Dt);zt.sourceTexture=$}}}}for(let mt=0;mt<T.length;mt++){let Nt=S[mt],st=T[mt];Nt!==null&&st!==void 0&&st.update(Nt,_t,c||o)}ot&&ot(J,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),p=null}let Wt=new Dm;Wt.setAnimationLoop(bt),this.setAnimationLoop=function(J){ot=J},this.dispose=function(){}}},H2=new Vt,Gm=new ne;Gm.set(-1,0,0,0,1,0,0,0,1);function V2(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Hd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),E=y.envMap,M=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(H2.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function G2(n,t,e,i){let s={},r={};function o(y,E){let M=E.program;i.uniformBlockBinding(y,M,s[y.id])}function a(y,E){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let E=n.createBuffer(),M=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],M=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let S=0,x=M.length;S<x;S++){let v=M[S];if(Array.isArray(v))for(let L=0,R=v.length;L<R;L++)h(v[L],S,L,T);else h(v,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,E,M,T){if(d(y,E,M,T)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let v=0;for(let L=0;L<x.length;L++){let R=x[L],D=_(R,!0);u(R,y.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function u(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function d(y,E,M,T){let S=y.value,x=E+"_"+M;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let v=T[x],L=!1;for(let R=0;R<S.length;R++)f(S[R],v,R)===!0&&(L=!0);return L}return f(S,T,x)}function f(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let T=E[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let E=y.uniforms,M=0,T=16;for(let x=0,v=E.length;x<v;x++){let L=Array.isArray(E[x])?E[x]:[E[x]];for(let R=0,D=L.length;R<D;R++){let k=L[R],C=Array.isArray(k.value)?k.value:[k.value],N=Array.isArray(E[x])||Array.isArray(k.value),F=M;for(let z=0,Y=C.length;z<Y;z++){let W=C[z],et=_(W,N),ot=M%T,bt=ot%et.boundary,Wt=ot+bt;M+=bt,Wt!==0&&T-Wt<et.storage&&(M+=T-Wt),z===0&&(F=M),M+=et.storage}let H=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new H((M-F)/Float32Array.BYTES_PER_ELEMENT),k.__offset=F}}let S=M%T;return S>0&&(M+=T-S),y.__size=M,y.__cache={},this}function _(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let E=y.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var W2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function X2(){return Gi===null&&(Gi=new sr(W2,16,16,Us,vi),Gi.name="DFG_LUT",Gi.minFilter=Un,Gi.magFilter=Un,Gi.wrapS=Di,Gi.wrapT=Di,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var ja=class{constructor(t={}){let{canvas:e=Kp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Gn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=f,m=new Set([Qc,jc,Kc]),g=new Set([Gn,yi,bo,gr,Zc,Jc]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],v=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,k=null,C=null,N=null,F=null;this._outputColorSpace=an;let H=0,z=0,Y=null,W=-1,et=null,ot=new Be,bt=new Be,Wt=null,J=new te(0),_t=0,mt=e.width,Nt=e.height,st=1,Tt=null,se=null,Rt=new Be(0,0,mt,Nt),Dt=new Be(0,0,mt,Nt),zt=!1,$=new Rs,ft=new wc,it=!1,pt=!1,ct=new Vt,Ht=new I,yt=new Be,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function pe(){return Y===null?st:1}let O=i;function je(w,B){return e.getContext(w,B)}let he,Ee,xt,Ye,Yt,Jt,P,b,V,ht,nt,vt,St,j,Q,Mt,Ut,U,K,ut,gt,At,Ct;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),O===null){let B="webgl2";if(O=je(B,w),O===null)throw je(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(w){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),$t("WebGLRenderer: "+w.message),w}function Kt(){he=new nM(O),he.init(),gt=new B2(O,he),Ee=new Xv(O,he,t,gt),xt=new F2(O,he),Ee.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),C=O.createFramebuffer(),N=O.createFramebuffer(),F=O.createFramebuffer(),Ye=new rM(O),Yt=new b2,Jt=new O2(O,he,xt,Yt,Ee,gt,Ye),P=new eM(R),b=new s_(O),At=new Gv(O,b),V=new iM(O,b,Ye,At),ht=new aM(O,V,b,At,Ye),U=new oM(O,Ee,Jt),Q=new qv(Yt),nt=new M2(R,P,he,Ee,At,Q),vt=new V2(R,Yt),St=new w2,j=new P2(he),Ut=new Vv(R,P,xt,ht,p,l),Mt=new U2(R,ht,Ee),Ct=new G2(O,Ye,Ee,xt),K=new Wv(O,he,Ye),ut=new sM(O,he,Ye),Ye.programs=nt.programs,R.capabilities=Ee,R.extensions=he,R.properties=Yt,R.renderLists=St,R.shadowMap=Mt,R.state=xt,R.info=Ye}_!==Gn&&(L=new cM(_,e.width,e.height,a,s,r));let dt=new af(R,O);this.xr=dt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=he.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=he.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(w){w===void 0||w===st||(st=w,this.setSize(mt,Nt,!1))},this.getSize=function(w){return w.set(mt,Nt)},this.setSize=function(w,B,q=!0){if(dt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=w,Nt=B,e.width=Math.floor(w*st),e.height=Math.floor(B*st),q===!0&&(e.style.width=w+"px",e.style.height=B+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(mt*st,Nt*st).floor()},this.setDrawingBufferSize=function(w,B,q){mt=w,Nt=B,st=q,e.width=Math.floor(w*q),e.height=Math.floor(B*q),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(_===Gn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ot)},this.getViewport=function(w){return w.copy(Rt)},this.setViewport=function(w,B,q,G){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,B,q,G),xt.viewport(ot.copy(Rt).multiplyScalar(pe()).round())},this.getScissor=function(w){return w.copy(Dt)},this.setScissor=function(w,B,q,G){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,B,q,G),xt.scissor(bt.copy(Dt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(w){xt.setScissorTest(zt=w)},this.setOpaqueSort=function(w){Tt=w},this.setTransparentSort=function(w){se=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,q=!0){let G=0;if(w){let X=!1;if(Y!==null){let wt=Y.texture.format;X=m.has(wt)}if(X){let wt=Y.texture.type,Ft=g.has(wt),Et=Ut.getClearColor(),Lt=Ut.getClearAlpha(),qt=Et.r,Qt=Et.g,_e=Et.b;Ft?(y[0]=qt,y[1]=Qt,y[2]=_e,y[3]=Lt,O.clearBufferuiv(O.COLOR,0,y)):(E[0]=qt,E[1]=Qt,E[2]=_e,E[3]=Lt,O.clearBufferiv(O.COLOR,0,E))}else G|=O.COLOR_BUFFER_BIT}B&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),L!==null&&L.dispose(),Ut.dispose(),St.dispose(),j.dispose(),Jt.dispose(),Yt.dispose(),P.dispose(),ht.dispose(),V.dispose(),At.dispose(),Ct.dispose(),nt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",b0),dt.removeEventListener("sessionend",S0),Zs.stop()};function le(w){w.preventDefault(),pa("WebGLRenderer: Context Lost."),D=!0}function kt(){pa("WebGLRenderer: Context Restored."),D=!1;let w=Ye.autoReset,B=Mt.enabled,q=Mt.autoUpdate,G=Mt.needsUpdate,X=Mt.type;Kt(),Ye.autoReset=w,Mt.enabled=B,Mt.autoUpdate=q,Mt.needsUpdate=G,Mt.type=X}function Pt(w){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ue(w){let B=w.target;B.removeEventListener("dispose",ue),en(B)}function en(w){fi(w),Yt.remove(w)}function fi(w){let B=Yt.get(w).programs;B!==void 0&&(B.forEach(function(q){nt.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&nt.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,q,G,X,wt){B===null&&(B=Xt);let Ft=X.isMesh&&X.matrixWorld.determinantAffine()<0,Et=Ox(w,B,q,G,X);xt.setMaterial(G,Ft);let Lt=q.index,qt=1;if(G.wireframe===!0){if(Lt=V.getWireframeAttribute(q),Lt===void 0)return;qt=2}let Qt=q.drawRange,_e=q.attributes.position,Bt=Qt.start*qt,me=(Qt.start+Qt.count)*qt;wt!==null&&(Bt=Math.max(Bt,wt.start*qt),me=Math.min(me,(wt.start+wt.count)*qt)),Lt!==null?(Bt=Math.max(Bt,0),me=Math.min(me,Lt.count)):_e!=null&&(Bt=Math.max(Bt,0),me=Math.min(me,_e.count));let Qe=me-Bt;if(Qe<0||Qe===1/0)return;At.setup(X,G,Et,q,Lt);let He,Oe=K;if(Lt!==null&&(He=b.get(Lt),Oe=ut,Oe.setIndex(He)),X.isMesh)G.wireframe===!0?(xt.setLineWidth(G.wireframeLinewidth*pe()),Oe.setMode(O.LINES)):Oe.setMode(O.TRIANGLES);else if(X.isLine){let Sn=G.linewidth;Sn===void 0&&(Sn=1),xt.setLineWidth(Sn*pe()),X.isLineSegments?Oe.setMode(O.LINES):X.isLineLoop?Oe.setMode(O.LINE_LOOP):Oe.setMode(O.LINE_STRIP)}else X.isPoints?Oe.setMode(O.POINTS):X.isSprite&&Oe.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Oe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Sn=X._multiDrawStarts,Ot=X._multiDrawCounts,Dn=X._multiDrawCount,Re=Lt?b.get(Lt).bytesPerElement:1,Js=Yt.get(G).currentProgram.getUniforms();for(let wn=0;wn<Dn;wn++)Js.setValue(O,"_gl_DrawID",wn),Oe.render(Sn[wn]/Re,Ot[wn])}else if(X.isInstancedMesh)Oe.renderInstances(Bt,Qe,X.count);else if(q.isInstancedBufferGeometry){let Sn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ot=Math.min(q.instanceCount,Sn);Oe.renderInstances(Bt,Qe,Ot)}else Oe.render(Bt,Qe)};function M0(w,B,q,G){k!==null&&w.isNodeMaterial&&k.setObject(G,w),it===!0&&Q.setState(w,q,!1),w.transparent===!0&&w.side===oi&&w.forceSinglePass===!1?(w.side=Mn,w.needsUpdate=!0,Ko(w,B,G),w.side=Ds,w.needsUpdate=!0,Ko(w,B,G),w.side=oi):Ko(w,B,G)}this.compile=function(w,B,q=null){q===null&&(q=w),k!==null&&k.renderStart(w,B,q),S=j.get(q),S.init(B),v.push(S),q.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),w!==q&&w.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),pt=this.localClippingEnabled,it=Q.init(this.clippingPlanes,pt),it===!0&&Q.setGlobalState(this.clippingPlanes,B),k!==null&&Mt.render(S.state.shadowsArray,q,B);let G=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let wt=X.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){let Et=wt[Ft];M0(Et,q,B,X),G.add(Et)}else M0(wt,q,B,X),G.add(wt)}),S=v.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(w,B,q=null){let G=this.compile(w,B,q);return new Promise(X=>{function wt(){if(G.forEach(function(Ft){let Lt=Yt.get(Ft).currentProgram;(Lt===void 0||Lt.isReady())&&G.delete(Ft)}),G.size===0){X(w);return}setTimeout(wt,10)}he.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Tu=null;function Ux(w){Tu&&Tu(w)}function b0(){Zs.stop()}function S0(){Zs.start()}let Zs=new Dm;Zs.setAnimationLoop(Ux),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(w){Tu=w,dt.setAnimationLoop(w),w===null?Zs.stop():Zs.start()},dt.addEventListener("sessionstart",b0),dt.addEventListener("sessionend",S0),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(w,B);let q=dt.enabled===!0&&dt.isPresenting===!0,G=L!==null&&(Y===null||q)&&L.begin(R,Y);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(B),B=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,B,Y),S=j.get(w,v.length),S.init(B),S.state.textureUnits=Jt.getTextureUnits(),v.push(S),ct.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ft.setFromArrayCamera(B):$.setFromProjectionMatrix(ct,si,B.reversedDepth),pt=this.localClippingEnabled,it=Q.init(this.clippingPlanes,pt),T=St.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Ft=R.xr.getDepthSensingMesh();Ft!==null&&Au(Ft,B,-1/0,R.sortObjects)}Au(w,B,0,R.sortObjects),T.finish(),k!==null&&k.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(Tt,se),ee=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ee&&Ut.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),it===!0&&Q.beginShadows();let X=S.state.shadowsArray;if(Mt.render(X,w,B),it===!0&&Q.endShadows(),(G&&L.hasRenderPass())===!1){let Ft=T.opaque,Et=T.transmissive;if(S.setupLights(),B.isArrayCamera){let Lt=B.cameras;if(Et.length>0)for(let qt=0,Qt=Lt.length;qt<Qt;qt++){let _e=Lt[qt];E0(Ft,Et,w,_e)}ee&&Ut.render(w);for(let qt=0,Qt=Lt.length;qt<Qt;qt++){let _e=Lt[qt];w0(T,w,_e,_e.viewport)}}else Et.length>0&&E0(Ft,Et,w,B),ee&&Ut.render(w),w0(T,w,B)}Y!==null&&z===0&&(Jt.updateMultisampleRenderTarget(Y),Jt.updateRenderTargetMipmap(Y)),G&&L.end(R),w.isScene===!0&&w.onAfterRender(R,w,B),At.resetDefaultState(),W=-1,et=null,v.pop(),v.length>0?(S=v[v.length-1],Jt.setTextureUnits(S.state.textureUnits),it===!0&&Q.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,k!==null&&k.renderEnd()};function Au(w,B,q,G){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Ft=B.isArrayCamera?ft:$;if(!w.frustumCulled||w.intersectsFrustum(Ft)){G&&yt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ct);let Et=ht.update(w),Lt=w.material;Lt.visible&&T.push(w,Et,Lt,q,yt.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Ft=B.isArrayCamera?ft:$;if(!w.frustumCulled||w.intersectsFrustum(Ft)){let Et=ht.update(w),Lt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),yt.copy(w.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),yt.copy(Et.boundingSphere.center)),yt.applyMatrix4(w.matrixWorld).applyMatrix4(ct)),Array.isArray(Lt)){let qt=Et.groups;for(let Qt=0,_e=qt.length;Qt<_e;Qt++){let Bt=qt[Qt],me=Lt[Bt.materialIndex];me&&me.visible&&T.push(w,Et,me,q,yt.z,Bt,B)}}else Lt.visible&&T.push(w,Et,Lt,q,yt.z,null,B)}}}let wt=w.children;for(let Ft=0,Et=wt.length;Ft<Et;Ft++)Au(wt[Ft],B,q,G)}function w0(w,B,q,G){let{opaque:X,transmissive:wt,transparent:Ft}=w;S.setupLightsView(q),it===!0&&Q.setGlobalState(R.clippingPlanes,q),G&&xt.viewport(ot.copy(G)),X.length>0&&Rl(X,B,q),wt.length>0&&Rl(wt,B,q),Ft.length>0&&Rl(Ft,B,q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function E0(w,B,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Bt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Zn(1,1,{generateMipmaps:!0,type:Bt?vi:Gn,minFilter:mr,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let wt=S.state.transmissionRenderTarget[G.id],Ft=G.viewport||ot;wt.setSize(Ft.z*R.transmissionResolutionScale,Ft.w*R.transmissionResolutionScale);let Et=R.getRenderTarget(),Lt=R.getActiveCubeFace(),qt=R.getActiveMipmapLevel();R.setRenderTarget(wt),R.getClearColor(J),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),ee&&Ut.render(q);let Qt=R.toneMapping;R.toneMapping=Hi;let _e=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),it===!0&&Q.setGlobalState(R.clippingPlanes,G),Rl(w,q,G),Jt.updateMultisampleRenderTarget(wt),Jt.updateRenderTargetMipmap(wt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let me=0,Qe=B.length;me<Qe;me++){let He=B[me],{object:Oe,geometry:Sn,material:Ot,group:Dn}=He;if(Ot.side===oi&&Oe.layers.test(G.layers)){let Re=Ot.side;Ot.side=Mn,Ot.needsUpdate=!0,T0(Oe,q,G,Sn,Ot,Dn),Ot.side=Re,Ot.needsUpdate=!0,Bt=!0}}Bt===!0&&(Jt.updateMultisampleRenderTarget(wt),Jt.updateRenderTargetMipmap(wt))}R.setRenderTarget(Et,Lt,qt),R.setClearColor(J,_t),_e!==void 0&&(G.viewport=_e),R.toneMapping=Qt}function Rl(w,B,q){let G=B.isScene===!0?B.overrideMaterial:null;for(let X=0,wt=w.length;X<wt;X++){let Ft=w[X],{object:Et,geometry:Lt,group:qt}=Ft,Qt=Ft.material;Qt.allowOverride===!0&&G!==null&&(Qt=G),Et.layers.test(q.layers)&&T0(Et,B,q,Lt,Qt,qt)}}function T0(w,B,q,G,X,wt){k!==null&&X.isNodeMaterial&&k.setObject(w,X),w.onBeforeRender(R,B,q,G,X,wt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(R,B,q,G,w,wt),X.transparent===!0&&X.side===oi&&X.forceSinglePass===!1?(X.side=Mn,X.needsUpdate=!0,R.renderBufferDirect(q,B,G,X,w,wt),X.side=Ds,X.needsUpdate=!0,R.renderBufferDirect(q,B,G,X,w,wt),X.side=oi):R.renderBufferDirect(q,B,G,X,w,wt),w.onAfterRender(R,B,q,G,X,wt)}function A0(w){let B=0;for(let q of w)q.texture!==null&&B++;return B}function Ko(w,B,q){B.isScene!==!0&&(B=Xt);let G=Yt.get(w),X=S.state.lights,wt=S.state.shadowsArray,Ft=X.state.version,Et=nt.getParameters(w,X.state,wt,B,q,S.state.lightProbeGridArray),Lt=nt.getProgramCacheKey(Et),qt=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,G.fog=B.fog;let Qt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=P.get(w.envMap||G.environment,Qt),G.envMapRotation=G.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",ue),qt=new Map,G.programs=qt,G.programVariants=new Map);let _e=qt.get(Lt);if(_e!==void 0){if(G.currentProgram===_e&&G.lightsStateVersion===Ft)return C0(w,Et),_e}else Et.uniforms=nt.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,q,Et),w.onBeforeCompile(Et,R),_e=nt.acquireProgram(Et,Lt),qt.set(Lt,_e),G.uniforms=Et.uniforms;let Bt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Bt.clippingPlanes=Q.uniform),C0(w,Et),G.needsLights=kx(w),G.lightsStateVersion=Ft,G.needsLights&&(Bt.ambientLightColor.value=X.state.ambient,Bt.sunLights.value=X.state.sun,Bt.sunLightShadows.value=X.state.sunShadow,Bt.directionalLights.value=X.state.directional,Bt.directionalLightShadows.value=X.state.directionalShadow,Bt.spotLights.value=X.state.spot,Bt.spotLightShadows.value=X.state.spotShadow,Bt.rectAreaLights.value=X.state.rectArea,Bt.ltc_1.value=X.state.rectAreaLTC1,Bt.ltc_2.value=X.state.rectAreaLTC2,Bt.pointLights.value=X.state.point,Bt.pointLightShadows.value=X.state.pointShadow,Bt.hemisphereLights.value=X.state.hemi,Bt.sunShadowMatrix.value=X.state.sunShadowMatrix,Bt.sunShadowCascade.value=X.state.sunShadowCascade,Bt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Bt.spotLightMatrix.value=X.state.spotLightMatrix,Bt.spotLightMap.value=X.state.spotLightMap,Bt.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=A0(S.state.lightProbeGridArray),G.currentProgram=_e,G.uniformsList=null,_e}function Fx(w,B,q,G,X){let wt=Yt.get(w),Ft=wt.currentProgram.id+","+G+","+X,Et=wt.programVariants.get(Ft);return Et===void 0?(Et=Ko(w,B,q),wt.programVariants.set(Ft,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=G,wt.toneMapping=X),Et}function R0(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=wo.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function C0(w,B){let q=Yt.get(w);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Ox(w,B,q,G,X){B.isScene!==!0&&(B=Xt),Jt.resetTextureUnits();let wt=B.fog,Ft=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?B.environment:null,Et=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ye.workingColorSpace,Lt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,qt=P.get(G.envMap||Ft,Lt),Qt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,_e=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Bt=!!q.morphAttributes.position,me=!!q.morphAttributes.normal,Qe=!!q.morphAttributes.color,He=Hi;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(He=R.toneMapping);let Oe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Sn=Oe!==void 0?Oe.length:0,Ot=Yt.get(G),Dn=S.state.lights;if(it===!0&&(pt===!0||w!==et)){let Ve=w===et&&G.id===W;Q.setState(G,w,Ve)}let Re=!1,Js=!1;G.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Dn.state.version||X.isBatchedMesh&&Ot.batching===!1||!X.isBatchedMesh&&Ot.batching===!0||X.isBatchedMesh&&Ot.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ot.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ot.instancing===!1||!X.isInstancedMesh&&Ot.instancing===!0||X.isSkinnedMesh&&Ot.skinning===!1||!X.isSkinnedMesh&&Ot.skinning===!0||X.isInstancedMesh&&Ot.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ot.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ot.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ot.instancingMorph===!1&&X.morphTexture!==null||Ot.envMap!==qt||G.fog===!0&&Ot.fog!==wt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==Q.numPlanes||Ot.numIntersection!==Q.numIntersection)||Ot.vertexAlphas!==Qt||Ot.vertexTangents!==_e||Ot.morphTargets!==Bt||Ot.morphNormals!==me||Ot.morphColors!==Qe||Ot.morphTargetsCount!==Sn||Ot.numLightProbeGrids!==A0(S.state.lightProbeGridArray)?Re=!0:(Ot.outputColorSpace!==Et||Ot.toneMapping!==He)&&(Js=!0):(Re=!0,Ot.__version=G.version);let wn=Ot.currentProgram;(Re===!0||Js===!0)&&(wn=Js===!0?Fx(G,B,X,Et,He):Ko(G,B,X),k&&G.isNodeMaterial&&k.onUpdateProgram(G,wn,Ot));let Cl=!1,bs=!1,Ks=!1,we=wn.getUniforms(),gn=Ot.uniforms;if(xt.useProgram(wn.program)&&(Cl=!0,bs=!0,Ks=!0),G.id!==W&&(W=G.id,bs=!0),Cl||et!==w){xt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),we.setValue(O,"projectionMatrix",w.projectionMatrix),we.setValue(O,"viewMatrix",w.matrixWorldInverse);let on=we.map.cameraPosition;on!==void 0&&on.setValue(O,Ht.setFromMatrixPosition(w.matrixWorld)),Ee.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&we.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),et!==w&&(et=w,bs=!0,Ks=!0)}if(Ot.needsLights&&(Dn.state.sunShadowMap.length>0&&we.setValue(O,"sunShadowMap",Dn.state.sunShadowMap,Jt),Dn.state.directionalShadowMap.length>0&&we.setValue(O,"directionalShadowMap",Dn.state.directionalShadowMap,Jt),Dn.state.spotShadowMap.length>0&&we.setValue(O,"spotShadowMap",Dn.state.spotShadowMap,Jt),Dn.state.pointShadowMap.length>0&&we.setValue(O,"pointShadowMap",Dn.state.pointShadowMap,Jt)),X.isSkinnedMesh){we.setOptional(O,X,"bindMatrix"),we.setOptional(O,X,"bindMatrixInverse");let Ve=X.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),we.setValue(O,"boneTexture",Ve.boneTexture,Jt))}X.isBatchedMesh&&(we.setOptional(O,X,"batchingTexture"),we.setValue(O,"batchingTexture",X._matricesTexture,Jt),we.setOptional(O,X,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",X._indirectTexture,Jt),we.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",X._colorsTexture,Jt));let pi=q.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&U.update(X,q,wn),(bs||Ot.receiveShadow!==X.receiveShadow)&&(Ot.receiveShadow=X.receiveShadow,we.setValue(O,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&B.environment!==null&&(gn.envMapIntensity.value=B.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=X2()),bs){if(we.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ot.needsLights&&Bx(gn,Ks),wt&&G.fog===!0&&vt.refreshFogUniforms(gn,wt),vt.refreshMaterialUniforms(gn,G,st,Nt,S.state.transmissionRenderTarget[w.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ve=M,on=0;for(let Pi of S.state.lightProbeGridArray)Pi.texture!==null&&(Ve.textures[on]=Pi.texture,Ve.min[on]=Pi.boundingBox.min,Ve.max[on]=Pi.boundingBox.max,Ve.resolution[on]=Pi.resolution,Ve.intensity[on]=Pi.intensity,on++);for(let Pi in Ve)Ve[Pi].length=on;gn.probesSH.value=Ve.textures,gn.probesMin.value=Ve.min,gn.probesMax.value=Ve.max,gn.probesResolution.value=Ve.resolution,gn.probesIntensity.value=Ve.intensity}wo.upload(O,R0(Ot),gn,Jt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(wo.upload(O,R0(Ot),gn,Jt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&we.setValue(O,"center",X.center),we.setValue(O,"modelViewMatrix",X.modelViewMatrix),we.setValue(O,"normalMatrix",X.normalMatrix),we.setValue(O,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Ve=G.uniformsGroups;for(let on=0,Pi=Ve.length;on<Pi;on++){let I0=Ve[on];Ct.update(I0,wn),Ct.bind(I0,wn)}}return wn}function Bx(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function kx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(w,B,q){let G=Yt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Yt.get(w.texture).__webglTexture=B,Yt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let q=Yt.get(w);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,q=0){Y=w,H=B,z=q;let G=null,X=!1,wt=!1;if(w){let Et=Yt.get(w);if(Et.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,Et.__webglFramebuffer),ot.copy(w.viewport),bt.copy(w.scissor),Wt=w.scissorTest,xt.viewport(ot),xt.scissor(bt),xt.setScissorTest(Wt),W=-1;return}else if(Et.__webglFramebuffer===void 0)Jt.setupRenderTarget(w);else if(Et.__hasExternalTextures)Jt.rebindTextures(w,Yt.get(w.texture).__webglTexture,Yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qt=w.depthTexture;if(Et.__boundDepthTexture!==Qt){if(Qt!==null&&Yt.has(Qt)&&(w.width!==Qt.image.width||w.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(wt=!0);let qt=Yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?G=qt[B][q]:G=qt[B],X=!0):w.samples>0&&Jt.useMultisampledRTT(w)===!1?G=Yt.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?G=qt[q]:G=qt,ot.copy(w.viewport),bt.copy(w.scissor),Wt=w.scissorTest}else ot.copy(Rt).multiplyScalar(st).round(),bt.copy(Dt).multiplyScalar(st).round(),Wt=zt;if(q!==0&&(G=C),xt.bindFramebuffer(O.FRAMEBUFFER,G)&&xt.drawBuffers(w,G),xt.viewport(ot),xt.scissor(bt),xt.setScissorTest(Wt),X){let Et=Yt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,Et.__webglTexture,q)}else if(wt){let Et=B;for(let Lt=0;Lt<w.textures.length;Lt++){let qt=Yt.get(w.textures[Lt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Lt,qt.__webglTexture,q,Et)}}else if(w!==null&&q!==0){let Et=Yt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Et.__webglTexture,q)}W=-1};function P0(w){let B=Yt.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Ee.textureFormatReadable(w.format),B.__typeReadable=Ee.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,q,G,X,wt,Ft,Et=0){if(!(w&&w.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let qt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Lt);try{let Qt=w.textures[Et],_e=Qt.format,Bt=Qt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Et);let me=P0(Qt);if(me.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-G&&q>=0&&q<=w.height-X&&O.readPixels(B,q,G,X,gt.convert(_e),gt.convert(Bt),wt)}finally{xt.bindFramebuffer(O.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,B,q,G,X,wt,Ft,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(B>=0&&B<=w.width-G&&q>=0&&q<=w.height-X){let qt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Lt);let Qt=w.textures[Et],_e=Qt.format,Bt=Qt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Et);let me=P0(Qt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Qe),O.bufferData(O.PIXEL_PACK_BUFFER,wt.byteLength,O.STREAM_READ),O.readPixels(B,q,G,X,gt.convert(_e),gt.convert(Bt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(O.READ_FRAMEBUFFER,qt);let He=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Qp(O,He,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Qe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,wt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Qe),O.deleteSync(He),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,q=0){let G=Math.pow(2,-q),X=Math.floor(w.image.width*G),wt=Math.floor(w.image.height*G),Ft=B!==null?B.x:0,Et=B!==null?B.y:0;Jt.setTexture2D(w,0),xt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Ft,Et,X,wt),xt.unbindTexture()},this.copyTextureToTexture=function(w,B,q=null,G=null,X=0,wt=0){let Ft,Et,Lt,qt,Qt,_e,Bt,me,Qe,He=w.isCompressedTexture?w.mipmaps[wt]:w.image;if(q!==null)Ft=q.max.x-q.min.x,Et=q.max.y-q.min.y,Lt=q.isBox3?q.max.z-q.min.z:1,qt=q.min.x,Qt=q.min.y,_e=q.isBox3?q.min.z:0;else{let we=Math.pow(2,-X);Ft=Math.floor(w.width*we),Et=Math.floor(w.height*we),w.isDataArrayTexture?Lt=He.depth:w.isData3DTexture?Lt=Math.floor(He.depth*we):Lt=1,qt=0,Qt=0,_e=0}G!==null?(Bt=G.x,me=G.y,Qe=G.z):(Bt=0,me=0,Qe=0);let Oe=gt.convert(B.format),Sn=gt.convert(B.type),Ot;B.isData3DTexture?(Jt.setTexture3D(B,0),Ot=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Jt.setTexture2DArray(B,0),Ot=O.TEXTURE_2D_ARRAY):(Jt.setTexture2D(B,0),Ot=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let Dn=xt.getParameter(O.UNPACK_ROW_LENGTH),Re=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),Js=xt.getParameter(O.UNPACK_SKIP_PIXELS),wn=xt.getParameter(O.UNPACK_SKIP_ROWS),Cl=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,He.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,He.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,qt),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,_e);let bs=w.isDataArrayTexture||w.isData3DTexture,Ks=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let we=Yt.get(w),gn=Yt.get(B),pi=Yt.get(we.__renderTarget),Ve=Yt.get(gn.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,pi.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let on=0;on<Lt;on++)bs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(w).__webglTexture,X,_e+on),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(B).__webglTexture,wt,Qe+on)),O.blitFramebuffer(qt,Qt,qt+Ft,Qt+Et,Bt,me,Bt+Ft,me+Et,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Yt.has(w)){let we=Yt.get(w),gn=Yt.get(B);xt.bindFramebuffer(O.READ_FRAMEBUFFER,N),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let pi=0;pi<Lt;pi++)bs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,we.__webglTexture,X,_e+pi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,we.__webglTexture,X),Ks?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gn.__webglTexture,wt,Qe+pi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gn.__webglTexture,wt),X!==0?O.blitFramebuffer(qt,Qt,qt+Ft,Qt+Et,Bt,me,Bt+Ft,me+Et,O.COLOR_BUFFER_BIT,O.NEAREST):Ks?O.copyTexSubImage3D(Ot,wt,Bt,me,Qe+pi,qt,Qt,Ft,Et):O.copyTexSubImage2D(Ot,wt,Bt,me,qt,Qt,Ft,Et);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ks?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Ot,wt,Bt,me,Qe,Ft,Et,Lt,Oe,Sn,He.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Ot,wt,Bt,me,Qe,He.width,He.height,Lt,Oe,He.data):O.texSubImage3D(Ot,wt,Bt,me,Qe,Ft,Et,Lt,Oe,Sn,He):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,wt,Bt,me,Ft,Et,Oe,Sn,He.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,wt,Bt,me,He.width,He.height,Oe,He.data):O.texSubImage2D(O.TEXTURE_2D,wt,Bt,me,Ft,Et,Oe,Sn,He);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Dn),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Js),xt.pixelStorei(O.UNPACK_SKIP_ROWS,wn),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,Cl),wt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Ot),xt.unbindTexture()},this.initRenderTarget=function(w){Yt.get(w).__webglFramebuffer===void 0&&Jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Jt.setTextureCube(w,0):w.isData3DTexture?Jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Jt.setTexture2DArray(w,0):Jt.setTexture2D(w,0),xt.unbindTexture()},this.resetState=function(){H=0,z=0,Y=null,xt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};function Xm(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ke;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Wm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let p=Wm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Wm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Bn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ln(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var q2=new Float64Array(1),PT=new Int32Array(q2.buffer);var Z={outline:3810323,skin:14063978,skinDark:11563338,hair:3351580,hairLight:4863787,bark:12156991,barkDark:9395498,barkLight:13869148,leaf:6265402,leafDark:4158e3,leafLight:10274387,bamboo:13673818,bambooDark:10648120,bambooLight:15321990,rope:11108683,stone:10197648,stoneDark:7697774,stoneLight:12434350,soil:10119746,soilDark:8016434,sand:14269830,grass:8827466,grassDark:6262840,white:16775920,cream:16180930,black:2760988,red:14241852,orange:15501876,yellow:16107068,green:5941064,blue:4163781,sky:9425126,purple:9069237,pink:15769768,metal:11844802,metalDark:8358546},Ao=new sr(new Uint8Array([150,205,255,255]),4,1,So);Ao.minFilter=Ao.magFilter=We;Ao.needsUpdate=!0;var Y2=new cr({vertexColors:!0,gradientMap:Ao}),df=new cr({vertexColors:!0,gradientMap:Ao,side:oi}),Os=(n,t={})=>new cr({color:n,gradientMap:Ao,...t}),Ym=!1,lf=new Map;function $m(n=.02,t=Z.outline,e=!1){let i=n+"_"+t+e;if(!lf.has(i)){let s=new Cn({color:t,side:Mn,vertexColors:e});s.onBeforeCompile=r=>{r.uniforms.uW={value:n},r.vertexShader=`uniform float uW;
attribute vec3 hullN;
`+r.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + hullN * uW;")},s.customProgramCacheKey=()=>"hull",lf.set(i,s)}return lf.get(i)}function Zm(n){let t=n.attributes.position,e=n.attributes.normal,i=new Map,s=o=>`${Math.round(t.getX(o)*500)},${Math.round(t.getY(o)*500)},${Math.round(t.getZ(o)*500)}`;for(let o=0;o<t.count;o++){let a=s(o),l=i.get(a)||[0,0,0];l[0]+=e.getX(o),l[1]+=e.getY(o),l[2]+=e.getZ(o),i.set(a,l)}let r=new Float32Array(t.count*3);for(let o=0;o<t.count;o++){let a=i.get(s(o)),l=Math.hypot(...a)||1;r[o*3]=a[0]/l,r[o*3+1]=a[1]/l,r[o*3+2]=a[2]/l}n.setAttribute("hullN",new ln(r,3))}var cf=new Vt,$2=new Te,Z2=new xn,J2=new I,qm=new I,hf=new te,uf=new te,at=class{constructor(){this.parts=[]}add(t,e=16777215,{p:i=[0,0,0],r:s=[0,0,0],s:r=1,top:o=null,m:a=null,flat:l=!1,paint:c=null}={}){let h=t.index?t.toNonIndexed():t.clone();for(let f of Object.keys(h.attributes))f!=="position"&&f!=="normal"&&h.deleteAttribute(f);qm.set(...typeof r=="number"?[r,r,r]:r),cf.compose(J2.set(...i),$2.setFromEuler(Z2.set(...s)),qm),a&&cf.premultiply(a),h.applyMatrix4(cf),l&&h.computeVertexNormals();let u=h.attributes.position.count,d=new Float32Array(u*3);hf.set(e),o!=null&&(uf.set(o),h.computeBoundingBox());for(let f=0;f<u;f++){let p=hf;if(o!=null){let{min:_,max:m}=h.boundingBox;p=hf.clone().lerp(uf,(h.attributes.position.getY(f)-_.y)/(m.y-_.y||1))}c&&(p=uf.set(c(h.attributes.position.getX(f),h.attributes.position.getY(f),h.attributes.position.getZ(f)))),d[f*3]=p.r,d[f*3+1]=p.g,d[f*3+2]=p.b}return h.setAttribute("color",new ln(d,3)),this.parts.push(h),this}geometry(){let t=Xm(this.parts);return this.parts.forEach(e=>e.dispose()),t}build({outline:t=.02,shadow:e=!0,material:i=Y2,outlineColor:s}={}){let r=this.geometry(),o=new ze(r,i);if(o.castShadow=e,o.receiveShadow=e,t&&(o.userData.hull=t,Ym||s)){Zm(r);let a=new ze(r,$m(t,s));a.raycast=()=>{},o.add(a)}return o}},K2=9071966;function un(n,t=1){let e=[];Ym||n.traverse(i=>{i.isMesh&&i.userData.hull&&!i.userData.edge&&e.push(i)});for(let i of e){i.userData.edge=!0,i.geometry.attributes.hullN||Zm(i.geometry);let s=new ze(i.geometry,$m(+(i.userData.hull*t).toFixed(4),K2,!0));s.raycast=()=>{},i.add(s)}return n}var A={box:(n,t,e)=>new Cs(n,t,e),rbox:(n,t,e,i=.08)=>{let s=new rr,r=-n/2+i,o=-t/2+i,a=n-2*i,l=t-2*i;s.moveTo(r,o),s.lineTo(r+a,o),s.lineTo(r+a,o+l),s.lineTo(r,o+l),s.closePath();let c=new _o(s,{depth:Math.max(.001,e-2*i),bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:3});return c.translate(0,0,-(e-2*i)/2),c},ball:(n=1,t=16)=>new Ne(n,t,Math.max(4,t*.7|0)),rock:(n=1,t=1,e=1)=>{let i=new ar(n,e),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=.82+.3*Qa(s.getX(r)+t,s.getY(r),s.getZ(r));s.setXYZ(r,s.getX(r)*o,s.getY(r)*o,s.getZ(r)*o)}return i.computeVertexNormals(),i},cyl:(n,t,e,i=16)=>new Bi(n,t,e,i),cone:(n,t,e=16)=>new Ea(n,t,e),torus:(n,t,e=24,i=Math.PI*2)=>new ki(n,t,8,e,i),capsule:(n,t,e=12)=>new Sa(n,t,6,e),lathe:(n,t=20)=>new lr(n.map(e=>new lt(e[0],e[1])),t),tube:(n,t=.05,e=24,i=!1,s=8)=>new ri(new Pn(n.map(r=>new I(...r)),i),e,t,s,i),slab:(n,t=.1,e=0)=>{let i=new _o(new rr(n.map(s=>new lt(s[0],s[1]))),{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return i.translate(0,0,-t/2),i}};function Si(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Qa(n,t,e){let i=Math.sin(Math.round(n*97)*12.9898+Math.round(t*97)*78.233+Math.round(e*97)*37.719)*43758.5453;return i-Math.floor(i)}var jn=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),kn=(n,t,e)=>n+(t-n)*e;function Qn(n,t,e,{repeat:i=null,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let o=new ss(r);return s&&(o.colorSpace=an),o.anisotropy=4,i&&(o.wrapS=o.wrapT=As,o.repeat.set(...i)),o}var ls=Math.PI,_r=-10.5,wi=10.5,Ue=-6.2,yr=11,Wn=7;function j2(n,t,e,i,[s,r,o],a=.5){let l=t/i,c=Math.round(e/l),h=Si(9);n.fillStyle=o,n.fillRect(0,0,t,e);for(let u=0;u<c;u++)for(let d=0;d<i;d++){let f=(d+u)%2===0,p=d*l,_=u*l,m=n.createLinearGradient(p,_,f?p+l:p,f?_:_+l);m.addColorStop(0,s),m.addColorStop(.5,r),m.addColorStop(1,s),n.fillStyle=m,n.fillRect(p+1.5,_+1.5,l-3,l-3),n.globalAlpha=a,n.strokeStyle=o,n.lineWidth=1.2;for(let g=1;g<4;g++){let y=g*l/4+(h()-.5)*2;n.beginPath(),f?(n.moveTo(p+2,_+y),n.lineTo(p+l-2,_+y)):(n.moveTo(p+y,_+2),n.lineTo(p+y,_+l-2)),n.stroke()}n.globalAlpha=1}}function Q2(n,t,e){let i=Si(4),s=8,r=e/s,o=["#a87748","#b58352","#9d6d40","#ae7d4d"];for(let a=0;a<s;a++){let l=-i()*t*.4,c=a*r;for(;l<t;){let h=t*(.42+i()*.3);n.save(),n.beginPath(),n.rect(l,c,h,r),n.clip(),n.fillStyle=o[i()*4|0],n.fillRect(l,c,h,r);for(let u=0;u<9;u++){let d=c+i()*r,f=l+i()*h*.5;n.strokeStyle=i()<.6?"rgba(92,56,28,.34)":"rgba(226,178,120,.4)",n.lineWidth=1.5+i()*2.5,n.beginPath(),n.moveTo(f,d),n.bezierCurveTo(f+h*.2,d-6+i()*12,f+h*.4,d-6+i()*12,f+h*.6,d),n.stroke()}n.fillStyle="rgba(240,200,145,.35)",n.fillRect(l,c,h,4),n.restore(),n.fillStyle="#5f3c20",n.fillRect(l,c,4,r),n.fillRect(l,c+r-5,h,5);for(let u of[.22,.78])for(let d of[16,h-14])n.beginPath(),n.arc(l+d,c+r*u,3.4,0,7),n.fill();l+=h}}}var cs={x0:-5.7,x1:-1.7,y0:2.3,y1:5.3,z:Ue},zh={x:0,z:.5,w:15.6,d:9.6};function tb(n,t,e){let s=t/104,r=Math.round(e/s),o=e/r,a=["#dfc690","#d6ba80"],l="#c59a66";for(let c=0;c<r;c++)for(let h=0;h<104;h++){let u=Math.min(h,103-h,c,r-1-c),d=u===4||u===5||u===9||u===10;n.fillStyle=d||u>5&&u<9&&(h+c)%6<3?l:a[(h+c)%2],n.fillRect(h*s,c*o,s+1,o+1),n.strokeStyle="rgba(140,98,48,.20)",n.lineWidth=2,n.beginPath(),(h+c)%2?(n.moveTo(h*s,c*o),n.lineTo(h*s+s,c*o)):(n.moveTo(h*s,c*o),n.lineTo(h*s,c*o+o)),n.stroke()}n.strokeStyle="#a5753c",n.lineWidth=14,n.strokeRect(5,5,t-10,e-10)}var Jm=(n,t,e,i,s=0,r=0)=>{let o=new ze(new On(n,t).rotateX(-ls/2),Os(16777215,{map:e}));return o.position.set(s,i,r),o.receiveShadow=!0,o.raycast=()=>{},o};function Bs(n,t,e,i=.16,s=13673818,r=1.25){let o=new I(...t),a=new I(...e).sub(o),l=a.length(),c=new Vt().compose(o,new Te().setFromUnitVectors(new I(0,1,0),a.normalize()),new I(1,1,1));n.add(A.cyl(i,i,l,12),s,{p:[0,l/2,0],m:c});for(let h=r*.6;h<l;h+=r)n.add(A.cyl(i*1.13,i*1.13,.07,12),15321990,{p:[0,h,0],m:c}),n.add(A.cyl(i*1.04,i*1.04,.05,12),9726255,{p:[0,h-.07,0],m:c})}function Km(n=1,t=.95){let e=new at,i=8,s=22;for(let r=0;r<i;r++){let o=r/(i-1),a=n*(.74+.26*Math.sin(o*1.7));for(let l=0;l<s;l++){let c=(l+r%2*.5)/s*ls*2;e.add(A.rbox(a*.31,t/i*1.06,.07,.02),(l+r)%2?12158015:14265442,{p:[Math.cos(c)*a,t*(o*.93+.05),Math.sin(c)*a],r:[0,-c+ls/2,0]})}}e.add(A.torus(n,.075,30),14727279,{p:[0,t,0],r:[ls/2,0,0]}),e.add(A.cyl(n*.8,n*.7,.04,20),8016937,{p:[0,.1,0]});for(let r of[-1,1])e.add(A.torus(.24,.055,14,ls),14727279,{p:[r*n*1.02,t,0],r:[0,ls/2,0]});return e.build({outline:.02})}function jm(n){let t=new ce;n.add(t),n.background=new te(7030054),t.add(new hr(16774108,11569760,1.55));let e=new ur(16771520,1.75);e.position.set(-6,13,5),e.target.position.set(0,0,0),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:1,far:30}),e.shadow.bias=-6e-4,e.shadow.normalBias=.03,t.add(e,e.target);let i=Qn(1024,1024,Q2,{repeat:[2,2]});i.anisotropy=8,t.add(Jm(wi-_r+3,yr-Ue,i,0,0,(yr+Ue)/2));let s=Qn(1560,960,tb);s.anisotropy=8,t.add(Jm(zh.w,zh.d,s,.03,zh.x,zh.z));let r=Qn(512,512,v=>j2(v,512,512,8,["#a77a42","#cfa566","#6f4a26"])),o=(v,L)=>{let R=r.clone();R.wrapS=R.wrapT=As,R.repeat.set(v/3.6,L/3.6),R.needsUpdate=!0;let D=new ze(new On(v,L),Os(16777215,{map:R}));return D.receiveShadow=!0,D.raycast=()=>{},D},a=(v,L,R,D,k,C=0)=>{let N=o(v,L);N.position.set(R,D,k),N.rotation.y=C,t.add(N)},{x0:l,x1:c,y0:h,y1:u}=cs;a(l-_r,Wn,(_r+l)/2,Wn/2,Ue),a(wi-c,Wn,(wi+c)/2,Wn/2,Ue),a(c-l,h,(l+c)/2,h/2,Ue),a(c-l,Wn-u,(l+c)/2,(Wn+u)/2,Ue),a(wi-_r,5,0,Wn+2.5,Ue-.02),a(yr-Ue,Wn,_r,Wn/2,(yr+Ue)/2,ls/2),a(yr-Ue,Wn,wi,Wn/2,(yr+Ue)/2,-ls/2);let d=new ze(new On(9,5),new Cn({map:Qn(720,400,v=>{let L=Si(6),R=v.createLinearGradient(0,0,0,400);R.addColorStop(0,"#bfe6ee"),R.addColorStop(1,"#fdf6d8"),v.fillStyle=R,v.fillRect(0,0,720,400),[["#b5d5ae",150,40],["#8cbf7d",205,48],["#5f9d55",265,56]].forEach(([D,k,C])=>{v.fillStyle=D;for(let N=0;N<24;N++)v.beginPath(),v.arc(N*32+L()*20,k+L()*C,34+L()*26,0,7),v.fill();v.fillRect(0,k+C,720,400)})})}));d.position.set(-3.7,3.1,Ue-3),d.scale.set(1.5,1,1),t.add(d);let f=new at,p=10119994;for(let v of[_r+.15,-.9,3.6,wi-.15])Bs(f,[v,0,Ue+.15],[v,Wn,Ue+.15],.2);for(let v of[-1.6,3.4])for(let L of[-1,1])Bs(f,[L*(wi-.12),0,v],[L*(wi-.12),Wn,v],.18);for(let v of[.16,Wn-.4]){Bs(f,[_r,v,Ue+.16],[wi,v,Ue+.16],.14,12817482,1.7);for(let L of[-1,1])Bs(f,[L*(wi-.16),v,Ue],[L*(wi-.16),v,yr],.14,12817482,1.7)}for(let v of[h,u])Bs(f,[l-.25,v,Ue+.1],[c+.25,v,Ue+.1],.13);for(let v of[l,c])Bs(f,[v,h,Ue+.1],[v,u,Ue+.1],.13);f.add(A.rbox(3.4,.14,.95,.04),p,{p:[6.9,3.3,Ue+.55],top:12421712});for(let v of[5.6,8.2])Bs(f,[v,3.25,Ue+.9],[v,2.5,Ue+.12],.07);f.add(A.lathe([[0,0],[.34,.02],[.48,.28],[.42,.55],[.3,.66],[.36,.76]],20),9390636,{p:[6.3,3.37,Ue+.55],top:11887932});for(let[v,L]of[[7.45,.75],[7.95,.55]])f.add(A.cyl(.19,.19,L,14),12174186,{p:[v,3.37+L/2,Ue+.55]}),f.add(A.cyl(.16,.16,.02,14),7166508,{p:[v,3.38+L,Ue+.55]});let _=f.build({outline:0});_.raycast=()=>{},t.add(_);let m=Qn(512,256,v=>{v.clearRect(0,0,512,256),v.filter="blur(6px)",v.fillStyle="#fff";for(let L=0;L<4;L++)v.beginPath(),v.moveTo(30+L*100,12),v.lineTo(118+L*100,12),v.lineTo(138+L*100,244),v.lineTo(50+L*100,244),v.fill()}),g=new ze(new On(7.5,5).rotateX(-ls/2),new Cn({map:m,color:16769696,transparent:!0,opacity:.13,depthWrite:!1,blending:za}));g.position.set(-4.6,.05,-2.2),g.rotation.y=-.3,g.raycast=()=>{},t.add(g);let y=26,E=Si(12),M=new Float32Array(y*3),T=Array.from({length:y},()=>[-7+E()*6,.4+E()*3.4,-5+E()*5,E()*6]),S=new ke;S.setAttribute("position",new ln(M,3));let x=new ya(S,new mo({color:16773312,size:.05,transparent:!0,opacity:.6,depthWrite:!1}));return x.raycast=()=>{},x.frustumCulled=!1,t.add(x),{sun:e,tick:v=>{T.forEach(([L,R,D,k],C)=>{M[C*3]=L+Math.sin(v*.2+k)*.5,M[C*3+1]=R+Math.sin(v*.3+k*2)*.3,M[C*3+2]=D+Math.cos(v*.17+k)*.4}),S.attributes.position.needsUpdate=!0}}}var Hh="M73.5 66.5A25 25 0 1 0 75 75V",Qm="V75A25 25 0 0 1 75 75A25 25 0 0 1 25 75",Ro={a:[Hh+"50V100"],b:["M25 0V100"+Qm],c:["M74 59A27 25 0 1 0 74 91"],d:[Hh+"0V100"],e:["M26 76H76A25 25 0 1 0 70 92"],f:["M74 14A18 18 0 0 0 40 22V100","M22 50H64"],g:[Hh+"50V127.5A20 21.25 0 0 1 36 135"],h:["M25 0V100V74A25 23 0 0 1 75 74V100"],i:["M50 50V100","M50 28V28.1"],j:["M58 50V127.5A16 20 0 0 1 27 131.25","M58 28V28.1"],k:["M30 0V100","M72 50L32 78L74 100"],l:["M50 0V100"],m:["M18 50V100V70A16 18 0 0 1 50 70V100V70A16 18 0 0 1 82 70V100"],n:["M25 50V100V74A25 23 0 0 1 75 74V100"],o:["M71.3 60.1A26 26 0 0 0 28.7 89.9A26 26 0 0 0 71.3 60.1"],p:["M25 50V150"+Qm],q:[Hh+"50V150L94 126.25"],r:["M30 50V100V74A22 22 0 0 1 70 60"],s:["M70 56C62 46 32 46 32 62C32 76 70 72 70 87C70 104 36 104 28 92"],t:["M45 15V100","M25 50H68"],u:["M25 50V76A25 24 0 0 0 75 76V50V100"],v:["M25 50L50 100L75 50"],w:["M14 50L32 100L50 62L68 100L86 50"],x:["M28 50L72 100","M72 50L28 100"],y:["M25 50V76A25 24 0 0 0 75 76V50V121C75 140 64 149 50 149C39 149 31 143 23 137"],z:["M28 50H72L28 100H72"]};function Vh(n,t=1.2){let e=document.createElementNS("http://www.w3.org/2000/svg","path");e.setAttribute("d",n);let i=e.getTotalLength(),s=Math.max(1,Math.round(i/t));return Array.from({length:s+1},(r,o)=>{let a=e.getPointAtLength(i*o/s);return[a.x,a.y]})}function tg(n,t=0,e=0,i=.062,s=null){let r=Ro[n].map(p=>Vh(p)),o=r.flat(),a=(p,_)=>_(...o.map(m=>m[p])),l=a(0,Math.min),c=a(0,Math.max),h=a(1,Math.min),u=a(1,Math.max),d=(l+c)/2,f=(p,_)=>[t+(p-d)*i,e+(_-100)*i];return{ch:n,k:i,at:f,cx:t,cz:f(0,75)[1],base:e,pic:s?[...f(s[0],s[1]),...f(s[2],s[3])]:null,strokes:r.map(p=>p.map(_=>f(..._))),x0:f(l,0)[0],x1:f(c,0)[0],z0:f(0,h)[1],z1:f(0,u)[1]}}var eg=29;function el(n,t,e,i){let s=[...n].map(u=>tg(u,0,e,i)),r=s.map(u=>u.x1-u.x0),o=r.reduce((u,d)=>u+d,0)+eg*i*(n.length-1),a=t-o/2,l=s.map((u,d)=>{let f=tg(n[d],a+r[d]/2,e,i);return a+=r[d]+eg*i,f}),c=Math.min(...l.map(u=>u.z0)),h=Math.max(...l.map(u=>u.z1));return{word:n,k:i,cx:t,cz:e-25*i,base:e,letters:l,owner:l.flatMap((u,d)=>u.strokes.map(()=>d)),strokes:l.flatMap(u=>u.strokes),x0:t-o/2,x1:t+o/2,z0:c,z1:h,pic:[t-o/2,c,t+o/2,h]}}var tl=9;var ng=[50,90];function ig(n){let t=(222-264*n)*Math.PI/180,e=41+3.6*Math.abs(Math.sin(n*tl*Math.PI));return[50+e*1.08*Math.cos(t),47-e*Math.sin(t)]}var ff=n=>n.map(t=>t.toFixed(1)).join(" "),BT="M36 82"+Array.from({length:tl*8+1},(n,t)=>"L"+ff(ig(t/(tl*8)))).join("")+"L64 82L68 96H32Z",kT=Array.from({length:tl-1},(n,t)=>{let[e,i]=ig((t+1)/tl);return`M${ff([ng[0]+(e-50)*.16,ng[1]+(i-90)*.12])}L${ff([e,i])}`}).join("");var Gh=Math.PI,mf="#c2351f",gf="#3a2413",il=(n,t,e)=>{let i=new ze(new On(n,t).rotateX(-Gh/2),e);return i.receiveShadow=!0,i};function ag(n,t,e,i,s,r=13,o=null){n.lineCap=n.lineJoin="round";for(let a of el(t,e,i,s).letters){let[l,c]=a.at(0,0);n.save(),n.translate(l,c),n.scale(s,s),n.lineWidth=r,n.strokeStyle=o||("aeiou".includes(a.ch)?mf:gf);for(let h of Ro[a.ch])n.stroke(new Path2D(h));n.restore()}}var sg=[14241852,4163781,15501876,5941064,15776058,9069237],pf=[],Io={},rg=null,vr=.62,Po=null;function lg(n,t){if(n.clearRect(0,0,192,192),n.fillStyle="#fff6df",n.beginPath(),n.roundRect(4,4,184,184,26),n.fill(),n.font="700 200px Readable",!Po){let r=[..."abcdefghijklmnopqrstuvwxyz"].map(c=>n.measureText(c)),o=Math.max(...r.map(c=>c.actualBoundingBoxAscent)),a=Math.max(...r.map(c=>c.actualBoundingBoxDescent)),l=Math.max(...r.map(c=>c.actualBoundingBoxRight+c.actualBoundingBoxLeft));Po={up:o,down:a,k:Math.min(162/(o+a),158/l)}}let e=n.measureText(t),i=Po.k;n.save(),n.translate(96,96+(Po.up-Po.down)/2*i),n.scale(i,i),n.fillStyle="aeiou".includes(t)?mf:gf;let s=-(e.actualBoundingBoxRight-e.actualBoundingBoxLeft)/2;n.fillText(t,s,0),n.restore()}function cg(){Po=null;for(let n in Io){let t=Io[n].map;lg(t.image.getContext("2d"),n),t.needsUpdate=!0}}function sl(n){let t=(n.charCodeAt(0)-97)%sg.length;if(!pf[t]){let s=new at;s.add(A.rbox(1,vr,1,.08),sg[t],{p:[0,vr/2,0]});for(let r of[-1,1])s.add(A.box(.68,.36,.01),16180930,{p:[0,vr/2,r*.5]}),s.add(A.box(.01,.36,.68),16180930,{p:[r*.5,vr/2,0]});pf[t]=un(s.build({outline:.028})),rg=new On(.86,.86).rotateX(-Gh/2)}Io[n]||(Io[n]=Os(16777215,{map:Qn(192,192,s=>lg(s,n)),transparent:!0}),Io[n].map.anisotropy=8);let e=new ce,i=new ze(rg,Io[n]);return i.position.y=vr+.004,i.receiveShadow=!0,e.add(pf[t].clone(),i),e.userData.ch=n,e}function hg(n,t){let e=new at,i=9396019,s=.24;e.add(A.box(n,.1,t),8015659,{p:[0,.05,0]});for(let r of[-1,1])e.add(A.rbox(n+s*2,.42,s,.06),i,{p:[0,.21,r*(t/2+s/2)],top:12158032}),e.add(A.rbox(s,.42,t,.06),i,{p:[r*(n/2+s/2),.21,0],top:12158032});return e.build({outline:0})}function xf(n,t){let e=new ce,i=new at,s=n*t+.25;return i.add(A.rbox(s,.16,t+.22,.05),11039807,{p:[0,.08,0],top:13606240}),e.add(i.build({outline:0})),e.userData.holes=Array.from({length:n},(r,o)=>{let a=il(t*.88,t*.88,new Cn({color:7029539}));return a.position.set((o-(n-1)/2)*t,.166,0),e.add(a),a}),e}var Lo=1.34,eb=[["#5aa748","#a7d58c"],["#8e9aa3","#e3e9ed"],["#c98f1d","#ffe07a"],["#7a4fb5","#ffb3e0"]];function nb(n,t,e){n.font="700 200px Readable",n.textAlign="left",n.textBaseline="alphabetic";let i=[..."bdfhklgjpqy"].map(l=>n.measureText(l)),s=Math.max(...i.map(l=>l.actualBoundingBoxAscent)),r=Math.max(...i.map(l=>l.actualBoundingBoxDescent)),o=n.measureText(t).width,a=Math.min(100/s,48/r,300/o);n.save(),n.translate(e-o*a/2,432),n.scale(a,a),[...t].forEach((l,c)=>{n.fillStyle="aeiou".includes(l)?mf:gf;let h=n.measureText(t.slice(0,c)).width;n.fillText(l,h,0)}),n.restore()}function _f(n,t,e=0,i=0,s=0){let r=new ce,o=new at,[a,l]=eb[e];o.add(A.rbox(1,.05,Lo,.022),a,{p:[0,.025,0]}),r.add(un(o.build({outline:.018})));let c=Qn(384,514,(u,d,f)=>{let p=u.createLinearGradient(0,0,d,f);p.addColorStop(0,l),p.addColorStop(.5,a),p.addColorStop(1,l),u.fillStyle=e?p:a,u.fillRect(0,0,d,f),u.fillStyle="#fffaf0",u.beginPath(),u.roundRect(24,24,d-48,f-48,30),u.fill(),u.fillStyle="#e9f3dc",u.beginPath(),u.roundRect(42,42,d-84,270,22),u.fill(),s?u.drawImage(t,79,82,226,226):u.drawImage(t,62,47,260,260),nb(u,n,d/2);for(let _=0;_<s;_++)u.beginPath(),u.arc(d/2+(_-(s-1)/2)*34,66,11,0,7),u.fillStyle=_<i?"#ffc933":"#fffaf0",u.fill(),u.lineWidth=4,u.strokeStyle="#3a2413",u.stroke()});c.anisotropy=8;let h=il(.97,Lo-.03,Os(16777215,{map:c}));return h.position.y=.053,r.add(h),r.userData.word=n,r}var Co=[1.16,1.5];function ug(n,t,e,i,s,r){n.fillStyle=s,n.fillRect(0,0,t,e);let o=t/r;n.fillStyle=i;for(let a=0;a*o<e;a++)for(let l=0;l<r;l++)(l+a)%2&&(n.beginPath(),n.roundRect(l*o+1.5,a*o+1.5,o-3,o-3,5),n.fill())}function dg(n,t,e,i,s){n.beginPath();for(let r=0;r<10;r++){let o=r*Math.PI/5-Gh/2,a=r%2?i*.48:i;n.lineTo(t+Math.cos(o)*a,e+Math.sin(o)*a)}n.closePath(),n.fillStyle=s,n.fill()}var og=null;function fg(n){og||(og=Os(16777215,{map:Qn(256,343,(e,i,s)=>{e.fillStyle="#7a4d22",e.fillRect(0,0,i,s),e.save(),e.beginPath(),e.roundRect(14,14,i-28,s-28,20),e.clip(),ug(e,i,s,"#e6c78a","#c9975a",9),e.restore(),e.fillStyle="#fff6df",e.beginPath(),e.arc(i/2,s/2,62,0,7),e.fill(),dg(e,i/2,s/2+3,46,"#e08a2c")})}));let t=il(.97,Lo-.03,og);return t.rotation.z=Gh,t.position.y=-.003,n.add(t),n}function yf([n,t]){let e=new ce,i=new at;i.add(A.rbox(1.7,.3,2,.1),t,{p:[0,.15,0]}),i.add(A.rbox(1.84,.16,.42,.07),13210448,{p:[0,.32,-.8]}),e.add(un(i.build({outline:.02})));let s=il(1.56,1.4,Os(16777215,{map:Qn(256,230,(r,o,a)=>{ug(r,o,a,n,t,8),r.fillStyle="#fff6df",r.beginPath(),r.arc(o/2,a/2+8,62,0,7),r.fill(),dg(r,o/2,a/2+11,46,"#ffc933")})}));return s.position.set(0,.304,.22),e.add(s),e}function pg(n,t){let e=new ce,i=n*Co[0]+.16,s=t*Co[1]+.16,r=.95,o=.13,a=new at,l=10117940,c=12618318;a.add(A.box(i,.1,s),7292196,{p:[0,.05,0]}),a.add(A.box(i,.04,s),12028239,{p:[0,.5,0]});for(let p of[-1,1]){for(let _=0;_<2;_++)a.add(A.rbox(i+o*2,r/2-.02,o,.035),l,{p:[0,r*(_+.5)/2,p*(s/2+o/2)],top:c}),a.add(A.rbox(o,r/2-.02,s,.035),l,{p:[p*(i/2+o/2),r*(_+.5)/2,0],top:c});for(let _ of[-1,1])a.add(A.rbox(.3,r+.03,.05,.02),7292196,{p:[p*(i/2-.05),r/2,_*(s/2+o+.015)]})}for(let p=1;p<n;p++)a.add(A.box(.05,.14,s),l,{p:[(p-n/2)*Co[0],.58,0],top:c});for(let p=1;p<t;p++)a.add(A.box(i,.14,.05),l,{p:[0,.58,(p-t/2)*Co[1]],top:c});a.add(A.torus(.13,.035,16),14727279,{p:[0,r*.62,s/2+o+.04]}),e.add(un(a.build({outline:.02})));let h=new ce,u=new at,d=s+o*2;for(let p=0;p<3;p++)u.add(A.rbox(i+o*2+.12,.12,d/3-.02,.035),l,{p:[0,.06,d*(p+.5)/3],top:c});for(let p of[-1,1])u.add(A.rbox(.26,.07,d-.1,.025),7292196,{p:[p*i*.34,.14,d/2]});h.add(un(u.build({outline:.02}))),h.position.set(0,r,-s/2-o),e.add(h);let f=[];for(let p=0;p<t;p++)for(let _=0;_<n;_++)f.push(new I((_-(n-1)/2)*Co[0],.56,(p-(t-1)/2)*Co[1]));return e.userData={lid:h,cells:f,W:i,D:s,H:r,open(p){h.rotation.x=-p*1.95}},e}function vf(n,t,e=190){let i=new ce,s=new at,r=.26,o=10117940,a=13342040;for(let u of[-1,1])s.add(A.rbox(n+r*2,.24,r,.06),o,{p:[0,.12,u*(t/2+r/2)],top:a}),s.add(A.rbox(r,.24,t+.02,.06),o,{p:[u*(n/2+r/2),.12,0],top:a});s.add(A.box(n,.1,t),3029560,{p:[0,.05,0]}),i.add(un(s.build({outline:.025})));let l=document.createElement("canvas");l.width=Math.round(n*e),l.height=Math.round(t*e);let c=new ss(l);c.colorSpace=an,c.anisotropy=8;let h=il(n,t,new Cn({map:c}));return h.position.y=.112,i.add(h),i.userData={c:l,tex:c,face:h,w:n,d:t},i}function Mf(n,t,e){n.globalAlpha=1,n.fillStyle="#33433f",n.fillRect(0,0,t,e);let i=Si(8);for(let s=0;s<26;s++)n.save(),n.translate(i()*t,i()*e),n.rotate(-.4+i()*.5),n.fillStyle=`rgba(214,226,218,${.012+i()*.025})`,n.beginPath(),n.ellipse(0,0,60+i()*t*.18,14+i()*40,0,0,7),n.fill(),n.restore()}var nl=null;function mg(n,t="#fbf7ea"){if(nl||(nl={}),!nl[t]){let e=document.createElement("canvas");e.width=e.height=128;let i=e.getContext("2d"),s=Si(3);i.fillStyle=t,i.fillRect(0,0,128,128),i.globalCompositeOperation="destination-out";for(let r=0;r<900;r++)i.globalAlpha=.25+s()*.55,i.fillRect(s()*128,s()*128,1+s()*2.2,1+s()*2.2);nl[t]=e}return n.createPattern(nl[t],"repeat")}function gg(){let n=new at;n.add(A.cyl(.13,.115,.95,14),15985884,{p:[0,.475,0],top:16777215});let t=new ce;return t.add(un(n.build({outline:.02}))),t}function xg(){let n=new ce,t=new at,e=Z.skin,i=c=>new I(...c),s=new I(0,1,0),r=(c,h,u,d=u,f=e)=>{let p=i(c),_=i(h).sub(p),m=_.length(),g=new Vt().compose(p.clone().addScaledVector(_,.5),new Te().setFromUnitVectors(s,_.normalize()),new I(1,1,1));t.add(A.cyl(d,u,m,14),f,{m:g}),t.add(A.ball(u,14),f,{p:c}),t.add(A.ball(d,14),f,{p:h})},o=(c,h)=>{for(let u=1;u<c.length;u++)r(c[u-1],c[u],h*(1.06-.06*u),h*(1-.06*u))};t.add(A.ball(1,24),e,{p:[.72,.5,1.42],s:[.55,.34,.66],r:[0,.2,0]}),t.add(A.ball(1,18),e,{p:[.4,.42,1.55],s:[.36,.28,.48],r:[0,-.2,0]}),o([[1.12,.48,1.12],[1.2,.46,.78],[.92,.24,.72]],.145),o([[.92,.58,.98],[.95,.56,.56],[.64,.28,.52]],.165),o([[.66,.66,.92],[.6,.68,.46],[.27,.34,.3]],.172),o([[.38,.72,.96],[.24,.9,.52],[.1,.56,.2]],.168),o([[.24,.5,1.5],[-.12,.58,.98],[-.03,.5,.42]],.18),t.add(A.ball(.1,12),15778976,{p:[.12,.68,.27],s:[.85,.5,1.15],r:[.9,0,0]}),t.add(A.ball(.1,12),15778976,{p:[-.1,.63,.5],s:[.85,.5,1.2],r:[.35,0,.5]}),r([.82,.5,1.9],[2,.75,9],.32,.5);let a=c=>{let h=(c-1.9)/7.1;return[.82+1.18*h,.5+.25*h,c,.32+.18*h]};for(let[c,h,u,d]of[[2.75,13,.07,[8014372,14265186]],[3.55,15,.115,[Z.leaf,Z.leafLight]],[3.72,15,.115,[Z.leafLight,Z.leaf]]]){let[f,p,_,m]=a(c);for(let g=0;g<h;g++){let y=g/h*6.283;t.add(A.ball(u,8),d[g%2],{p:[f+Math.cos(y)*m*1.05,p+Math.sin(y)*m*1.05,_],s:u>.1?[1,1,1.25]:1})}}n.add(un(t.build({outline:.035})));let l=gg();return l.quaternion.setFromUnitVectors(s,i([.2,.86,.46]).normalize()),l.scale.setScalar(1.12),n.add(l),n.userData.chalk=l,n.traverse(c=>{c.raycast=()=>{}}),n}function _g(){let n=new ce,t=Z.skin,e=r=>{let o=new at,a=new I(0,1,0),l=f=>new I(f[0],f[1],f[2]),c=(f,p,_,m=_)=>{let g=l(f),y=l(p).sub(g),E=y.length();o.add(A.cyl(m,_,E,14),t,{m:new Vt().compose(g.clone().addScaledVector(y,.5),new Te().setFromUnitVectors(a,y.normalize()),new I(1,1,1))}),o.add(A.ball(_,14),t,{p:f}),o.add(A.ball(m,14),t,{p})},h=f=>f*r;o.add(A.ball(1,24),t,{p:[0,0,0],s:[.56,.24,.62]}),o.add(A.ball(1,18),t,{p:[h(-.2),0,.2],s:[.34,.22,.42]}),[[-.36,-.36,-.46,-1.12,.15],[-.12,-.46,-.15,-1.32,.16],[.13,-.44,.17,-1.24,.155],[.36,-.32,.48,-.94,.13]].forEach(([f,p,_,m,g])=>{c([h(f),.02,p],[h(_),0,m],g,g*.9),o.add(A.ball(.085,10),15778976,{p:[h(_),g*.72,m-.03],s:[.95,.45,1.2]})}),c([h(-.36),.02,.22],[h(-.72),.06,-.12],.18,.16),c([h(-.72),.06,-.12],[h(-.8),.08,-.46],.16,.14),c([0,0,.45],[0,0,7.5],.3,.46);for(let[f,p]of[[1.5,[Z.leaf,Z.leafLight]],[1.68,[Z.leafLight,Z.leaf]]])for(let _=0;_<14;_++){let m=_/14*6.283;o.add(A.ball(.11,8),p[_%2],{p:[Math.cos(m)*.35,Math.sin(m)*.35,f],s:[1,1,1.25]})}let u=new ce;u.add(un(o.build({outline:.035}))),u.rotation.z=-.8*r;let d=new ce;return d.add(u),d.rotation.y=.42*r,n.add(d),d},i=e(1),s=e(-1);return n.userData.open=r=>{i.position.x=.36+r*.62,s.position.x=-i.position.x,i.rotation.y=.42-r*.16,s.rotation.y=-i.rotation.y},n.userData.open(1),n.traverse(r=>{r.raycast=()=>{}}),n}var yg=[[1210684,3520610],[11087658,15228238],[2449308,5218272],[12157474,16043866],[12080666,16091962],[6240913,10121168]];function ib(){let t=[[.36,.19,0],[.435,.187,0],[.48,.15,.004],[.505,.08,.018],[.54,0,.032]],e=[0,.19,0],i=[];for(let[r,o,a]of t)for(let l=0;l<84;l++){let c=l/84*6.28318,h=r+a*Math.cos(c*21);e.push(Math.sin(c)*h,o,Math.cos(c)*h)}for(let r=0;r<84;r++){i.push(0,1+r,1+(r+1)%84);for(let o=0;o<t.length-1;o++){let a=1+o*84+r,l=1+o*84+(r+1)%84,c=a+84,h=l+84;i.push(a,c,l,l,c,h)}}let s=new ke;return s.setAttribute("position",new ae(e,3)),s.setIndex(i),s.computeVertexNormals(),s}var bf=[];function Sf(n){let t=n%yg.length;if(!bf[t]){let[e,i]=yg[t],s=new at;s.add(ib(),e,{top:i}),s.add(A.torus(.36,.02,32),16777215,{p:[0,.192,0],r:[Math.PI/2,0,0],s:[1,1,.5]}),s.add(A.slab(Array.from({length:10},(r,o)=>{let a=o%2?.1:.23,l=o/10*6.28318+Math.PI/2;return[Math.cos(l)*a,Math.sin(l)*a]}),.02),16777215,{p:[0,.195,0],r:[-Math.PI/2,0,0]}),bf[t]=un(s.build({outline:.02}))}return bf[t].clone()}var Ef=384,vg=288;function sb(n,{girl:t,adult:e,moustache:i},s,r){n.clearRect(0,0,Ef,vg);let o=Ef/2,a=146,l=74,c=e?22:30,h=e?28:41,u=r||s==="happy";for(let f of[-1,1]){let p=o+f*l;n.lineCap="round",n.lineJoin="round",n.strokeStyle="#3b281c",n.lineWidth=t?5:8,n.beginPath();let _=s==="wow"?-10:s==="think"?f*5:0;if(n.moveTo(p-25,a-60+_+(f<0?3:-4)),n.quadraticCurveTo(p,a-74+_,p+25,a-60+_+(f<0?-4:3)),n.stroke(),u)n.strokeStyle="#2c1c14",n.lineWidth=8,n.beginPath(),s==="happy"?(n.moveTo(p-25,a+12),n.quadraticCurveTo(p,a-24,p+25,a+12)):(n.moveTo(p-25,a+4),n.quadraticCurveTo(p,a+18,p+25,a+4)),n.stroke();else{n.fillStyle="#fffdf8",n.beginPath(),n.ellipse(p,a,c,h,0,0,7),n.fill();let m=n.createLinearGradient(0,a-h,0,a+h);m.addColorStop(0,"#24140d"),m.addColorStop(.55,"#4f2f1c"),m.addColorStop(1,"#9a6236"),n.fillStyle=m,n.beginPath(),n.ellipse(p-f*3,a+2,c*.8,h*.86,0,0,7),n.fill(),n.fillStyle="#1a0e09",n.beginPath(),n.ellipse(p-f*3,a,c*.4,h*.45,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.ellipse(p-f*3-8,a-14,8.5,10.5,0,0,7),n.fill(),n.beginPath(),n.arc(p-f*3+9,a+15,4.5,0,7),n.fill(),n.strokeStyle="#2c1c14",n.lineWidth=t?9:7,n.beginPath(),n.moveTo(p-c-1,a-12),n.quadraticCurveTo(p,a-h-13,p+c+1,a-12),n.stroke(),t&&(n.lineWidth=5,n.beginPath(),n.moveTo(p+f*c,a-14),n.lineTo(p+f*(c+11),a-24),n.moveTo(p+f*(c+1),a-6),n.lineTo(p+f*(c+12),a-11),n.stroke())}n.fillStyle=`rgba(236,110,86,${t?.42:.26})`,n.beginPath(),n.ellipse(o+f*108,a+56,25,14,0,0,7),n.fill()}n.strokeStyle="rgba(110,60,34,.75)",n.lineWidth=5,n.beginPath(),n.moveTo(o-6,a+44),n.quadraticCurveTo(o,a+50,o+6,a+44),n.stroke();let d=a+78;if(s==="happy"||s==="talk"){let f=s==="happy"?26:16;n.fillStyle="#7c2a20",n.beginPath(),n.moveTo(o-30,d-8),n.quadraticCurveTo(o,d-1,o+30,d-8),n.quadraticCurveTo(o+22,d+f,o,d+f),n.quadraticCurveTo(o-22,d+f,o-30,d-8),n.fill(),n.save(),n.clip(),n.fillStyle="#fffaf2",n.fillRect(o-30,d-12,60,13),n.fillStyle="#e2736a",n.beginPath(),n.ellipse(o,d+f,16,9,0,0,7),n.fill(),n.restore(),n.strokeStyle="#4b2318",n.lineWidth=4,n.stroke()}else if(s==="wow")n.fillStyle="#7c2a20",n.beginPath(),n.ellipse(o,d+2,10,13,0,0,7),n.fill();else{n.strokeStyle="#5b2c1d",n.lineWidth=6,n.beginPath();let f=s==="think"?10:21;n.moveTo(o-f,d-4),n.quadraticCurveTo(o,d+(s==="think"?-4:13),o+f,d-4),n.stroke()}i&&(n.fillStyle="#2e2019",n.beginPath(),n.moveTo(o,a+58),n.quadraticCurveTo(o+26,a+52,o+40,a+74),n.quadraticCurveTo(o+18,a+74,o,a+67),n.quadraticCurveTo(o-18,a+74,o-40,a+74),n.quadraticCurveTo(o-26,a+52,o,a+58),n.fill())}function Do(n,t,e,i,{seg:s=22,tear:r=.05,depth:o=.8,seed:a=1,slit:l=!1}={}){let c=new Bi(t,n,i-e,s,4,!0),h=c.attributes.position,u=Si(a),d=Array.from({length:s},()=>u());for(let f=0;f<h.count;f++){let p=f%(s+1)%s,_=(h.getY(f)+(i-e)/2)/(i-e),m=1+(p%2?.05:-.02)*(1-_),g=h.getY(f);_<.02&&(g+=d[p]*r+(l&&p%5===0?.09:0)),h.setXYZ(f,h.getX(f)*m,g+(e+i)/2,h.getZ(f)*m*o)}return c.computeVertexNormals(),c}function wf(n,t,e,i=.034,s=26){let r=new Pn(t.map(c=>new I(...c)),e),o=new Te,a=new Vt,l=new I(1,0,0);for(let c=0;c<s;c++){let h=(c+.5)/s,u=r.getPointAt(h),d=r.getTangentAt(h);o.setFromUnitVectors(l,d);for(let f of[-1,1])a.compose(u,o,new I(1,1,1)),n.add(A.ball(i,6),(c+(f>0?1:0))%2?Z.leaf:Z.leafLight,{p:[0,f*i*.55,0],r:[0,0,f*.7],s:[1.45,.75,.75],m:a})}}var rb=(n,t,e=1,i=16238899)=>{for(let s=0;s<5;s++){let r=s*1.2566;n.add(A.ball(.052*e,6),i,{p:[Math.cos(r)*.058*e,Math.sin(r)*.058*e,0],r:[0,0,r],s:[1.15,.8,.42],m:t})}n.add(A.ball(.028*e,8),15239714,{p:[0,0,.022*e],m:t})};function Mr(n={}){let{girl:t=!1,adult:e=!1,moustache:i=!1,baby:s=!1}=n,r=new ce,o=new ce;r.add(o);let a=t?5:3,l=new at;l.add(A.capsule(.15,.2),Z.skin,{p:[0,.62,0],s:[1,1,.8]}),l.add(A.cyl(.062,.075,.14,12),Z.skin,{p:[0,.87,0]}),t?(l.add(Do(.285,.18,.17,.5,{seed:4,tear:.05}),Z.barkDark,{top:Z.bark}),l.add(Do(.255,.165,.34,.57,{seed:9,tear:.07,slit:!0}),Z.bark,{top:Z.barkLight}),l.add(Do(.172,.155,.5,.83,{seed:2,tear:0}),Z.bark,{top:Z.barkLight})):(l.add(Do(.25,.165,.38,.56,{seed:7,tear:.07,slit:!0}),Z.barkDark,{top:Z.bark}),l.add(Do(.176,.165,.5,.83,{seed:2,tear:0}),Z.bark,{top:Z.barkLight}),l.add(A.ball(.17,14),Z.barkDark,{p:[0,.42,0],s:[1,.55,.85]})),l.add(A.ball(.165,14),Z.barkLight,{p:[0,.775,0],s:[1.08,.5,.82]}),l.add(A.box(.012,.24,.02),Z.barkDark,{p:[0,.68,.135]});let c=(C,N,F)=>Array.from({length:12},(H,z)=>[Math.cos(z/12*6.283)*C,N,Math.sin(z/12*6.283)*C*F]);if(wf(l,c(.196,.525,.84),!0,.036,24),!t){wf(l,[[.165,.83,.03],[.1,.76,.145],[0,.67,.165],[-.1,.58,.155],[-.18,.53,.06],[-.13,.62,-.13],[0,.72,-.155],[.12,.81,-.1]],!0,.031,34);for(let C of[-1,0,1])l.add(A.ball(.05,8),Z.leaf,{p:[C*.045,.445,.185],s:[.55,1.3,.3],r:[0,0,C*.35]})}for(let C=0;C<17;C++){let N=C/16,F=kn(-1.35,1.35,N);l.add(A.ball(C===8?.026:.018,6),C%2?8014372:14265186,{p:[Math.sin(F)*.108,.865-Math.cos(F)*.105,.09+Math.cos(F)*.062]})}if(s){l.add(A.ball(.15,14),13199690,{p:[.05,.64,.2],s:[1.25,.8,.75],r:[0,0,.35]}),l.add(A.ball(.1,14),Z.skin,{p:[.15,.74,.25]}),l.add(A.ball(.102,12),Z.hair,{p:[.16,.765,.235]});for(let C of[-1,1])l.add(A.ball(.013,6),Z.black,{p:[.148+C*.035,.73,.345],s:[1.2,.5,.6]})}o.add(l.build({outline:.011,material:df}));let h=[-1,1].map(C=>{let N=new at;N.add(A.capsule(.056,.2),Z.skin,{p:[0,-.2,0]}),N.add(A.ball(.075,12),Z.skin,{p:[0,-.355,.04],s:[.82,.5,1.4]});for(let H=0;H<4;H++)N.add(A.ball(.02,6),Z.skin,{p:[(H-1.5)*.03,-.368,.137-Math.abs(H-1)*.008]});t||N.add(Do(.112,.105,-.17,.06,{seed:5,tear:.03,depth:1,seg:12}),Z.barkDark,{top:Z.bark});let F=new ce;return F.add(N.build({outline:.011,material:df})),F.position.set(C*.088,.39,0),o.add(F),F}),u=[-1,1].map(C=>{let N=new at;N.add(A.capsule(.047,.24),Z.skin,{p:[0,-.15,0]}),N.add(A.ball(.055,10),Z.skin,{p:[0,-.335,.004],s:[.85,1.05,.7]}),N.add(A.capsule(.016,.03,5),Z.skin,{p:[-C*.04,-.325,.03],r:[.3,0,-C*.7]});for(let H=0;H<3;H++)N.add(A.capsule(.0165,.035,6),Z.skin,{p:[(H-1)*.027,-.39,.004]});(C>0||t)&&wf(N,c(.054,-.1,1),!0,.017,10);let F=new ce;return F.add(N.build({outline:.011})),F.position.set(C*.168,.79,0),F.rotation.z=C*.5,o.add(F),F}),d=new ce;d.position.y=.92,o.add(d);let f=.335,p=.29,_=new at;_.add(A.ball(f,26),Z.skin,{p:[0,p,0],s:[1,.93,.94]}),_.add(A.ball(f*.72,18),Z.skin,{p:[0,p-.13,.045],s:[1.08,.78,.98]});for(let C of[-1,1])_.add(A.ball(.07,12),Z.skin,{p:[C*.332,p-.03,-.01],s:[.5,1,.8]}),_.add(A.ball(.04,8),Z.skinDark,{p:[C*.352,p-.03,.012],s:[.4,1,.8]});d.add(_.build({outline:.012}));let m=document.createElement("canvas");m.width=Ef,m.height=vg;let g=m.getContext("2d"),y=new ss(m);y.colorSpace=an,y.anisotropy=4;let E=new Ne(f*1.012,24,18,Math.PI/2-.92,1.84,.98,1.36),M=new ze(E,new Cn({map:y,transparent:!0,depthWrite:!1}));M.position.set(0,p,.012),M.scale.set(1,.95,.97),M.raycast=()=>{},d.add(M);let T=Si(a*7),S=new at,x=(C,N,F,H,z=.96,Y=0)=>{let W=new I(...C).normalize(),et=W.clone().multiplyScalar(f*z),ot=W.clone();ot.y-=Y,ot.normalize();let bt=new Te().setFromUnitVectors(new I(0,1,0),ot),Wt=new Vt().compose(new I(et.x,et.y*.96+p,et.z*.96),bt,new I(1,1,1));S.add(new Ne(1,6,5),H,{s:[F,N,F*.7],m:Wt,flat:!0})};S.add(new Ne(f*1.05,16,10,0,Math.PI*2,0,1.52),Z.hair,{p:[0,p+.012,-.018],r:[-.3,0,0],s:[1.01,.98,1],flat:!0,top:Z.hairLight});let v=()=>T()<.4?Z.hairLight:Z.hair;if(t){let C=e?0:1;for(let N=0;N<3;N++)for(let F=0;F<15;F++){let H=Math.PI-.32+F/14*(Math.PI+.64),z=Math.sin(F*1.9+N)*.02,Y=f*(1.02+N*.03);!C&&N>0||S.add(new Ne(1,6,5),v(),{p:[Math.cos(H)*Y+z,p-.06-N*.145,Math.sin(H)*Y*.92-.015],s:[.078,.135,.062],r:[0,-H,z*6],flat:!0})}for(let N of[-1,1])for(let F=0;F<5;F++){let H=1.57-N*(.14+F*.25);x([Math.cos(H),.78-F*.11,Math.sin(H)],.12,.066,F%2?Z.hair:Z.hairLight,1.02,1+F*.12)}for(let N=0;N<16;N++){let F=T()*6.283;x([Math.cos(F)*.6,.85,Math.sin(F)*.6-.1],.1,.1,v(),.95,.9)}e&&S.add(new Ne(.15,9,7),Z.hair,{p:[0,p+.31,-.14],flat:!0,top:Z.hairLight})}else{for(let C=0;C<34;C++){let N=T()*6.283,F=.35+T()*.65,H=Math.sqrt(1-Math.min(1,F*F));x([Math.cos(N)*H,F,Math.sin(N)*H-.05],.11+T()*.045,.085,v(),.98,.5*(1-F))}for(let C=0;C<12;C++){let N=Math.PI+.35+C/11*(Math.PI-.7);x([Math.cos(N),-.1-T()*.12,Math.sin(N)],.13,.075,v(),.98,1.6)}if(e||[[-.62,.58,.72],[-.3,.68,.86],[.02,.72,.88],[.34,.66,.84],[.64,.56,.7]].forEach((C,N)=>x(C,.125,.07,N%2?Z.hair:Z.hairLight,1.03,1.35)),!e)for(let C of[-1,1])x([C*.95,.12,.36],.11,.05,Z.hair,1,2.6)}d.add(S.build({outline:.012}));let L=new at,R=-.13;if(t)for(let N=0;N<30;N++){let F=N/30*6.283,H=p+.205+Math.sin(F)*-.012,z=new Vt().compose(new I(Math.cos(F)*.35,H,Math.sin(F)*.335-.01),new Te().setFromEuler(new xn(0,-F+Math.PI/2,0)),new I(1,1,1));L.add(A.ball(.07,6),[Z.leaf,Z.leafDark,Z.leafLight][N%3],{p:[0,N%2?.025:-.02,.012],r:[.3,0,(N%2?1:-1)*.75],s:[1.15,.5,.28],m:z}),N%4===1&&(!e||N<16)&&(z.multiply(new Vt().makeTranslation(0,.006,.045)),rb(L,z,1.25,e?15895949:16238899))}else{for(let N=0;N<34;N++){let F=N/34*6.283,H=Math.cos(F),z=Math.sin(F),Y=p+.168+z*R*.3;L.add(A.box(.074,.088,.022),N%2?15125387:13806950,{p:[H*.367,Y,z*.352-.006],r:[0,-F+Math.PI/2,0]});for(let W of[-1,1])L.add(A.box(.078,.008,.012),10253624,{p:[H*.38,Y,z*.365-.006],r:[0,-F+Math.PI/2,W*.7]})}for(let N of[-.047,.047])L.add(A.torus(.366,.011,34),11832392,{p:[0,p+.168+N,-.006],r:[Math.PI/2-R*.82,0,0],s:[1,.96,1]})}d.add(L.build({outline:.008})),e&&(d.scale.setScalar(.8),o.scale.set(1.08,1.22,1.08),d.scale.y=.8/1.13),r.traverse(C=>{C.isMesh&&(C.castShadow=C!==M&&!!C.userData.hull)}),d.traverse(C=>{C.isMesh&&(C.receiveShadow=!1)});let D={look:"smile",blink:!1,nextBlink:1+T()*2,pose:"idle",t0:0,talk:0},k=()=>{sb(g,{girl:t,adult:e,moustache:i},D.look,D.blink),y.needsUpdate=!0};return k(),r.userData={arms:u,legs:h,head:d,body:o,look(C){D.look!==C&&(D.look=C,k())},pose(C){D.pose=C,D.t0=D.t},get poseName(){return D.pose},say(C){D.talk=C},tick(C,N){D.t=C;let F=C-D.t0,H=t?1.3:0;if(C>D.nextBlink&&(D.blink=!D.blink,D.nextBlink=C+(D.blink?.13:1.8+Math.random()*2.8),k()),D.talk>0){D.talk-=N;let mt=Math.floor(C*7)%2===0;D.look!=="happy"&&r.userData.look(mt&&D.talk>0?"talk":"smile")}let z=Math.sin(C*2.1+H);o.position.y=0;let Y=[0,0],W=[-.42-z*.03,.42+z*.03],et=z*.02,ot=Math.sin(C*.8+H)*.05,bt=[0,0],Wt=0,J=1+z*.006;if(D.pose==="hold"&&(Y=[-1.15+z*.03,-1.15-z*.03],W=[.12,-.12],et+=.12),D.pose==="basket"&&(Y=[-.95,-.95],W=[.18,-.18]),D.pose==="sit"&&(bt=[-1.35+.12*Math.sin(C*2.2),-1.35-.12*Math.sin(C*2.2)],Y=[-.95,-.95],W=[.2,-.2]),D.pose==="sitcheer"&&(bt=[-1.35,-1.35],W=[-2.6+.25*Math.sin(C*13),2.6-.25*Math.sin(C*13)],Wt=.05*Math.abs(Math.sin(C*7))),D.pose==="wave"&&(W[1]=2.45+.35*Math.sin(C*9),ot+=.08),D.pose==="sitwave"&&(bt=[-1.35,-1.35],Y=[-.95,0],W=[.2,2.45+.35*Math.sin(C*9)],ot+=.08),D.pose==="cheer"){let mt=Math.abs(Math.sin(F*6.2));Wt=mt*.2,W=[-2.55+.2*Math.sin(C*12),2.55-.2*Math.sin(C*12)],bt=[-.3*mt,.25*mt],J=.96+mt*.07}if(D.pose==="pull"){let mt=Math.sin(Math.min(1,F*1.6)*Math.PI);Y=[-1.15-mt*.5,-1.15-mt*.5],W=[.12,-.12],o.rotation.x=-mt*.18}else o.rotation.x*=.85;if(D.pose==="walk"){let mt=Math.sin(C*13);bt=[mt*.75,-mt*.75],Y=[-mt*.7,mt*.7],W=[-.22,.22],Wt=Math.abs(Math.cos(C*13))*.05,ot=Math.sin(C*6.5)*.04}D.pose==="carry"&&(Y=[0,0],W=[-2.72,2.72],et=-.12,Wt=.015*Math.sin(C*4));let _t=Math.min(1,N*(D.pose==="walk"?22:11));u.forEach((mt,Nt)=>{mt.rotation.x+=(Y[Nt]-mt.rotation.x)*_t,mt.rotation.z+=(W[Nt]-mt.rotation.z)*_t}),h.forEach((mt,Nt)=>{mt.rotation.x+=(bt[Nt]-mt.rotation.x)*_t}),d.rotation.x+=(et-d.rotation.x)*_t,d.rotation.z+=(ot-d.rotation.z)*_t,o.position.y=Wt,o.scale.y=(e?1.22:1)*J}},un(r,1.3)}var Tf={dad:()=>{let n=Mr({adult:!0,moustache:!0});n.userData.look("happy");let t=new ce,e=Mr({});return e.scale.setScalar(.62),e.position.set(.52,0,.12),e.userData.look("happy"),e.userData.arms[0].rotation.z=-1.5,e.userData.arms[1].rotation.z=2.3,n.position.x=-.12,n.userData.arms[1].rotation.z=.62,t.add(n,e),t},mum:()=>Mr({adult:!0,girl:!0,baby:!0}),kid:()=>{let n=new ce,t=Mr({});return t.userData.look("happy"),t.userData.arms[1].rotation.z=2.4,t.userData.arms[0].rotation.z=-2.4,n.add(t),n}};function Mg(n,t=160){let e=new ar(.06,0),i=new _a(e,new Cn({fog:!1}),t),s=Array.from({length:t},()=>({life:0})),r=new _n,o=new te;i.frustumCulled=!1,i.raycast=()=>{};for(let c=0;c<t;c++)r.scale.setScalar(0),r.updateMatrix(),i.setMatrixAt(c,r.matrix),i.setColorAt(c,o.set(16777215));n.add(i);let a=0,l=(c,h,u,d,f,{up:p=3,out:_=1.6,life:m=.8,grav:g=8,size:y=1}={})=>{for(let E=0;E<d;E++){let M=s[a],T=Math.random()*6.283,S=Math.random()*_;Object.assign(M,{x:c,y:h,z:u,vx:Math.cos(T)*S,vz:Math.sin(T)*S,vy:p*(.45+Math.random()*.7),life:m,max:m,grav:g,size:y*(.6+Math.random()*.8)}),i.setColorAt(a,o.set(f[E%f.length])),a=(a+1)%t}i.instanceColor.needsUpdate=!0};return{drops:(c,h,u=22,d=1)=>l(c,.1,h,u,[16777215,13498354,10479330],{up:3*d,out:1.6*d,size:1.05*d}),stars:(c,h,u,d=34)=>l(c,h,u,d,[16767050,16773808,16751194,10478186,16777215],{up:3.4,out:2.4,life:1.15,grav:4.5,size:1.5}),tick:c=>{s.forEach((h,u)=>{h.life<=0&&h.dead||(h.life-=c,h.life>0?(h.dead=!1,h.vy-=h.grav*c,h.x+=h.vx*c,h.y+=h.vy*c,h.z+=h.vz*c,r.position.set(h.x,h.y,h.z),r.rotation.set(h.life*5,u,0),r.scale.setScalar(h.size*Math.min(1,h.life/h.max*1.8))):(h.dead=!0,r.scale.setScalar(0)),r.updateMatrix(),i.setMatrixAt(u,r.matrix))}),i.instanceMatrix.needsUpdate=!0}}}var dn=Math.PI,No=n=>new I(...n),ob=new I(0,1,0),bg=1905938;function us(n,t=0,e=0){let i=n.geometry();i.rotateY(t),i.rotateX(e),i.computeBoundingBox();let s=i.boundingBox.getSize(new I),r=1/Math.max(s.x,s.y,s.z);i.scale(r,r,r);let o=new at;return o.parts=[i],o.build({outline:.018})}var ks=(n,t=n)=>{let e=t<.07?8:t<.15?11:t<.3?14:18;return new Ne(n,e,Math.round(e*.65))},re=(n,t,e,i,s)=>n.add(ks(1,Math.max(...i)),t,{p:e,s:i,r:s});function br(n,t,e,i,s,r=i,o=i<.03?5:8){let a=No(e).sub(No(t)),l=a.length(),c=new Te().setFromUnitVectors(ob,a.normalize()),h=new Vt().compose(No(t).add(No(e)).multiplyScalar(.5),c,new I(1,1,1));n.add(A.cyl(r,i,l,o),s,{m:h})}function hs(n,t,e,i,s,r=i){br(n,t,e,i,s,r,i<.06?7:12),n.add(ks(i),s,{p:t}),n.add(ks(r),s,{p:e})}function Sr(n,t,e,i,s=.09,r=0){let o=new Vt().makeRotationY(r).setPosition(t,e,i);n.add(new Ne(s,12,8),bg,{s:[.92,1.1,.6],m:o}),n.add(new Ne(s*.36,6,4),16777215,{p:[s*.3,s*.42,s*.58],m:o})}function Xh(n,t,e,i){let s=new at;i(s);let r=new Vt().compose(No(t),new Te().setFromEuler(new xn(...e)),new I(1,1,1));for(let o of s.parts)o.applyMatrix4(r),n.parts.push(o)}function Uo(n,t,e,i,s,r=i){br(n,t,e,i,s,r,7),n.add(ks(r),s,{p:e})}var rl=(n,t=28,e=1)=>new Pn(n.map(i=>new I(i[0]*e,i[1],0)),!0).getPoints(t).slice(0,-1).map(i=>[i.x,i.y]);function Wh(n,t,e){let i=[],s=[],r=t+1;for(let a=0;a<=e;a++)for(let l=0;l<=t;l++)i.push(...n(l/t,a/e));for(let a=0;a<e;a++)for(let l=0;l<t;l++){let c=a*r+l;s.push(c,c+1,c+r,c+1,c+r+1,c+r)}let o=new ke;return o.setAttribute("position",new ae(i,3)),o.setIndex(s),o.computeVertexNormals(),o}var ol=(n,t,e,i,s=0)=>[e,i,n[2]+s+t[2]*Math.sqrt(Math.max(0,1-((e-n[0])/t[0])**2-((i-n[1])/t[1])**2))];function ab(){let n=new at,t=6467644,e=4164140,i=15134637,s=[0,.7,.12],r=[.5,.3,.38];re(n,t,[0,.42,-.08],[.43,.38,.42]),re(n,i,[0,.36,.13],[.33,.3,.27]),re(n,t,s,r),n.add(A.tube([-1,-.75,-.4,0,.4,.75,1].map(o=>ol(s,r,o*.36,.585+.1*o*o,.004)),.017,20,!1,5),2906656);for(let o of[-1,1]){re(n,t,[o*.26,.96,.14],[.17,.17,.16]),re(n,16774864,[o*.265,.975,.215],[.125,.125,.1]),Sr(n,o*.265,.975,.295,.078,o*.1),re(n,e,ol(s,r,o*.06,.8),[.02,.018,.014]),re(n,t,[o*.47,.29,-.08],[.21,.28,.36],[.25,0,o*.25]);for(let[a,l]of[[.42,.14],[.28,.24]])re(n,e,[o*.57,a,l-.03],[.06,.05,.04],[0,o*.6,0]);for(let a of[-.35,.2,.75])Uo(n,[o*.52,.055,.15],[o*(.52+Math.sin(a)*.3),.045,.15+Math.cos(a)*.3],.05,e,.06);hs(n,[o*.29,.45,.2],[o*.25,.09,.4],.09,t,.07);for(let a of[-.7,0,.7])Uo(n,[o*.25,.05,.4],[o*.25+Math.sin(a)*.15,.04,.42+Math.cos(a)*.14],.036,e,.045)}return us(n,-.2,.08)}function lb(){let n=new at,t=15226415,e=12139038,i=16767400,s=[0,.5,0],r=[.6,.36,.42];re(n,t,s,r),re(n,i,[0,.38,.06],[.48,.24,.37]),n.add(A.tube([-1,-.5,0,.5,1].map(a=>ol(s,r,a*.13,.53+.05*a*a,.01)),.017,12,!1,5),7020048);for(let[a,l]of[[-.3,.72],[.3,.72],[0,.79]])re(n,16091740,ol(s,r,a,l,-.005),[.05,.035,.03],[-.6,0,0]);let o=rl([[-.06,-.2],[.1,-.19],[.23,-.02],[.24,.2],[.13,.42],[.08,.27],[.01,.17],[-.06,.26],[-.12,.36],[-.2,.16],[-.18,-.06]],34);for(let a of[-1,1])br(n,[a*.17,.75,.2],[a*.19,1.02,.26],.035,t),re(n,16777215,[a*.19,1.07,.27],[.115,.12,.1]),Sr(n,a*.185,1.07,.345,.07,0),hs(n,[a*.45,.6,.2],[a*.82,.68,.3],.075,e),hs(n,[a*.82,.68,.3],[a*.86,.88,.32],.075,e,.065),Xh(n,[a*.86,1.08,.33],[0,0,a*.12],l=>l.add(A.slab(o.map(c=>[c[0]*a*-1.15,c[1]*1.15]),.18,.012),t)),[[.24,.62,.3,.5,.6,.02,.62],[.1,.8,.4,.3,.86,.02,.4],[-.05,.9,.52,.02,1.07,.06,.06],[-.18,.92,.66,-.25,1.2,.24,-.3]].forEach(([l,c,h,u,d,f,p])=>{Uo(n,[a*.4,.4,l],[a*c,h,u],.058,t,.055),Uo(n,[a*c,h,u],[a*d,f,p],.055,e,.018)});return us(n,0,.12)}function cb(){let n=new at,t=16775920,e=14278626,i=16093986;re(n,t,[-.05,.52,0],[.56,.34,.36],[0,0,.06]),re(n,t,[.26,.62,0],[.27,.3,.27]),n.add(A.tube([[.28,.6,0],[.42,.88,0],[.38,1.1,0],[.42,1.3,0]],.145,14,!1,12),t),re(n,t,[.45,1.36,0],[.24,.22,.21]),re(n,i,[.74,1.33,0],[.24,.05,.145],[0,0,-.06]),re(n,i,[.64,1.37,0],[.13,.085,.115],[0,0,-.3]),re(n,14251029,[.7,1.285,0],[.18,.035,.11],[0,0,-.1]),re(n,t,[-.55,.68,0],[.28,.14,.19],[0,0,-.55]),n.add(A.tube([[-.5,.74,0],[-.72,.94,0],[-.66,1.1,0],[-.5,1.07,0],[-.5,.95,0]],.04,18,!1,6),e),n.add(ks(.04),e,{p:[-.5,.95,0]});for(let s of[-1,1]){re(n,e,[-.1,.6,s*.3],[.36,.2,.1],[0,0,-.16]);for(let[r,o,a]of[[-.36,.7,.2],[-.34,.6,.19],[-.29,.51,.16]])re(n,e,[r,o,s*.3],[a,.055,.07],[0,0,-.35]);Sr(n,.54,1.42,s*.175,.062,s>0?.35:dn-.35),br(n,[.02,.28,s*.15],[.04,.05,s*.15],.042,i),n.add(A.slab([[-.08,-.05],[.24,-.14],[.21,-.05],[.27,0],[.21,.05],[.24,.14],[-.08,.05]],.03,.015),i,{p:[.04,.03,s*.15],r:[-dn/2,0,0]})}return us(n,-.4)}function hb(){let n=new at,t=16766010,e=15905820,i=15762470;re(n,t,[0,.52,-.04],[.42,.36,.4]),re(n,16770688,[0,.47,.16],[.28,.25,.23]),re(n,t,[0,.98,.05],[.36,.34,.34]),n.add(A.cone(.085,.19,10),i,{p:[0,.94,.45],r:[dn/2+.12,0,0]});for(let[s,r]of[[-.05,.45],[0,0],[.05,-.45]])re(n,e,[s*1.5,1.36,.04],[.03,.1,.03],[0,0,r]);n.add(A.cone(.12,.26,10),e,{p:[0,.66,-.44],r:[-.9,0,0]});for(let s of[-1,1]){Sr(n,s*.17,1.03,.345,.065,s*.35),re(n,16756821,ol([0,.98,.05],[.36,.34,.34],s*.235,.91,-.01),[.055,.04,.02],[0,s*.7,0]),re(n,e,[s*.42,.54,0],[.085,.22,.2],[.35,0,s*.42]),br(n,[s*.15,.24,0],[s*.15,.04,.03],.03,i);for(let r of[-.6,0,.6])hs(n,[s*.15,.03,.03],[s*.15+Math.sin(r)*.17,.028,.03+Math.cos(r)*.18],.028,i,.022)}return us(n,-.24,.05)}function ub(){let n=new at,t=11569758,e=7294515,i=14863264,s=13480074,r=[[.06,.4],[.42,.52],[.86,.42],[1.2,.12],[1.16,-.1],[.8,-.16],[.4,-.14],[.06,.02]],o=[[.06,.1],[.45,0],[.82,-.18],[.84,-.46],[.56,-.66],[.26,-.5],[.08,-.2]],a=(l,c,h,u)=>l.map(d=>[h+(d[0]-h)*c,u+(d[1]-u)*c]);for(let l of[-1,1]){n.add(A.slab(rl(o,20,l),.05,.015),e,{p:[0,0,-.08]}),n.add(A.slab(rl(a(o,.84,.35,-.25),20,l),.05,.012),i,{p:[0,0,-.06]}),n.add(A.slab(rl(r,22,l),.05,.015),e),n.add(A.slab(rl(a(r,.87,.5,.15),22,l),.05,.012),t,{p:[0,0,.02]});let c=(d,f,p,_)=>n.add(A.tube(d.map(m=>[m[0]*l,m[1],_]),f,7,!1,5),p);c([[.87,.3],[.94,.12],[.86,-.06]],.036,i,.048),c([[.36,.4],[.43,.18],[.36,-.04]],.036,e,.048),c([[.3,-.4],[.54,-.46],[.71,-.3]],.036,t,-.033);for(let[d,f,p]of[[.11,e,.05],[.075,i,.065],[.04,bg,.08]])n.add(A.cyl(d,d,.03,11),f,{p:[l*.64,.17,p],r:[dn/2,0,0]});let h=[[.07,.66,.1],[.2,.88,.12],[.4,1.02,.12],[.6,1.04,.12]],u=new Pn(h.map(d=>No([d[0]*l,d[1],d[2]])));n.add(new ri(u,12,.02,5),e);for(let d=1;d<=8;d++){let f=.1+d*.105,p=u.getPoint(f),_=u.getTangent(f),m=.13*Math.sin(dn*Math.min(1,.2+f*.78));for(let g of[-1,1])br(n,[p.x,p.y,p.z],[p.x+(_.x*.5-_.y*g)*m,p.y+(_.y*.5+_.x*g)*m,p.z],.013,e,.009,3)}Sr(n,l*.1,.59,.21,.058,l*.4)}for(let l=0;l<5;l++)re(n,l%2?10122316:s,[0,.02-l*.125,.06],[.165-l*.02,.1,.15-l*.018]);re(n,s,[0,.26,.08],[.21,.24,.18]),re(n,15324852,[0,.56,.1],[.16,.14,.14]);for(let l=0;l<9;l++){let c=dn*(l/8);re(n,15785920,[Math.cos(c)*.17,.44-Math.sin(c)*.07,.1+Math.sin(c)*.12],[.04,.09,.045],[.3*Math.sin(c),0,Math.cos(c)*.5])}return us(n,0,-.12)}function db(){let n=new at,t=16763176,e=3351836,i=13888759,s=6;for(let r=0;r<s;r++)n.add(new Ne(1,20,3,0,dn*2,dn*r/s,dn/s),r%2?t:e,{p:[-.32,.5,0],s:[.33,.56,.33],r:[0,0,dn/2+.12]});n.add(A.cone(.045,.16,8),e,{p:[-.92,.43,0],r:[0,0,dn/2+.12]}),re(n,15773726,[.24,.6,0],[.29,.29,.29]),re(n,t,[.6,.62,0],[.27,.28,.28]);for(let r of[-1,1])Sr(n,.74,.68,r*.2,.085,r>0?.75:dn-.75),n.add(A.tube([[.68,.85,r*.09],[.76,1.05,r*.13],[.92,1.12,r*.16]],.022,10,!1,5),e),re(n,e,[.92,1.12,r*.16],[.045,.045,.045]),[[.4,.5],[.24,.24],[.08,-.08]].forEach(([o,a])=>{hs(n,[o,.4,r*.15],[(o+a)/2+.03,.22,r*.27],.03,e),hs(n,[(o+a)/2+.03,.22,r*.27],[a,.07,r*.25],.03,e,.024)}),Xh(n,[.22,.84,r*.1],[r*.5,0,0],o=>{o.add(ks(1,.3),i,{p:[-.16,.36,0],s:[.21,.42,.025],r:[0,0,.42]}),o.add(ks(1,.3),12180718,{p:[-.38,.17,-r*.03],s:[.14,.31,.022],r:[0,0,1.05]})});return us(n,-.5)}function fb(){let n=new at,t=11102266,e=16774370,i=4864044,s=9141096;re(n,t,[-.05,.86,0],[.55,.32,.28]),re(n,e,[-.12,.8,0],[.24,.335,.295]),re(n,t,[.32,.92,0],[.24,.29,.25]),hs(n,[.36,.98,0],[.62,1.32,0],.18,t,.13);for(let r of[-1,1]){for(let o of[-.42,.32])hs(n,[o,.72,r*.16],[o+(o<0?-.03:.01),.36,r*.16],.115,t,.07),br(n,[o+(o<0?-.03:.01),.38,r*.16],[o+.01,.08,r*.16],.066,e,.058),n.add(A.cyl(.062,.08,.12,10),i,{p:[o+.02,.06,r*.16]});n.add(A.tube([[.64,1.5,r*.07],[.6,1.72,r*.1],[.46,1.86,r*.15],[.3,1.87,r*.19]],.05,14,!1,8),s),hs(n,[.3,1.87,r*.19],[.2,1.82,r*.21],.05,s,.038),Uo(n,[.2,1.82,r*.21],[.12,1.74,r*.225],.038,s,.018),Xh(n,[.6,1.43,r*.13],[r*.35,0,0],o=>{re(o,t,[-.04,0,r*.15],[.085,.055,.18]),re(o,15776160,[-.015,.012,r*.16],[.07,.035,.13])}),Sr(n,.82,1.47,r*.125,.058,r>0?.5:dn-.5),re(n,i,[1.045,1.31,r*.055],[.022,.018,.02])}return re(n,t,[.76,1.43,0],[.25,.165,.155],[0,0,-.38]),re(n,e,[.94,1.31,0],[.13,.11,.115],[0,0,-.38]),Uo(n,[.89,1.24,0],[.86,1.02,0],.08,e,.028),re(n,t,[-.62,1.1,0],[.07,.17,.075],[0,0,.5]),re(n,e,[-.68,1.2,0],[.05,.09,.055],[0,0,.5]),us(n,-.5)}function pb(){let n=new at,t=9,e=1.2,i=o=>(a,l)=>{let c=(a*2-1)*e*(o?-1:1),h=Math.abs(Math.cos(a*t*dn+dn/2)),u=.06+l*.94,d=u*(.98+.07*h*l)*(1-.1*(c/e)**2),f=Math.sin(dn*Math.min(1,u*.93))*.3*Math.cos(c/e*dn/2)**.6;return[Math.sin(c)*d,Math.cos(c)*d,o?-f*.5:f+.055*h*u+.01]},s=[16771538,16229772,16765880,15631728,16767424,15964802],r=(o,a)=>{let l=Math.hypot(o,a)/(1-.1*(Math.atan2(o,a)/e)**2);return s[Math.min(5,Math.floor(l*5.6))]};return n.add(Wh(i(0),t*8,17),16777215,{paint:r}),n.add(Wh(i(1),36,6),15971741),n.add(A.slab([[-.27,-.05],[.27,-.05],[.24,.17],[-.24,.17]],.07,.03),15765625,{p:[0,0,-.03]}),re(n,16769224,[0,.03,.05],[.13,.085,.07]),us(n,-.15,-.05)}function mb(){let n=new at,t=6074428,e=4889136,i=13231498,s=1.7,r=l=>.56*Math.sin(dn*Math.pow(l,.72))**.85*(1-.12*l),o=(l,c)=>.16*Math.sin(dn*c)+.35*Math.abs(l)*(1-.35*Math.abs(l))-.12,a=(l,c,h=0)=>{let u=l*r(c);return[u,c*s,o(u,c)+h]};return Xh(n,[0,0,0],[0,0,-.5],l=>{l.add(Wh((c,h)=>a(c*2-1,h),16,26),t,{paint:c=>c<0?t:e}),l.add(Wh((c,h)=>a(1-c*2,h,-.035),10,20),4161324),l.add(A.tube([[.1,-.42,-.1],[.03,-.2,-.1],...[0,.2,.4,.6,.8,.97].map(c=>a(0,c,.005))],.034,30,!1,7),i),l.add(ks(.034),i,{p:[.1,-.42,-.1]});for(let c of[.1,.24,.38,.52,.65])for(let h of[-1,1])l.add(A.tube([0,.3,.6,.86].map(u=>a(h*u,c+.13*u,.006)),.016,8,!1,5),i)}),us(n,0,-.1)}var Sg={frog:ab,crab:lb,duck:cb,chick:hb,moth:ub,bee:db,goat:fb,shell:pb,leaf:mb};var Xe=Math.PI,ds=n=>new I(...n),wg=new I(0,1,0);function ai(n,t=0,e=0){let i=n.geometry();i.rotateY(t),i.rotateX(e),i.computeBoundingBox();let s=i.boundingBox.getSize(new I),r=1/Math.max(s.x,s.y,s.z);i.scale(r,r,r);let o=new at;return o.parts=[i],o.build({outline:.018})}var qh=(n,t=n)=>{let e=t<.07?8:t<.15?11:t<.3?14:18;return new Ne(n,e,Math.round(e*.65))},zs=(n,t,e,i,s)=>n.add(qh(1,Math.max(...i)),t,{p:e,s:i,r:s});function ti(n,t,e,i,s,r=i,o=i<.03?5:8){let a=ds(e).sub(ds(t)),l=a.length(),c=new Te().setFromUnitVectors(wg,a.normalize()),h=new Vt().compose(ds(t).add(ds(e)).multiplyScalar(.5),c,new I(1,1,1));n.add(A.cyl(r,i,l,o),s,{m:h})}function wr(n,t,e,i,s,r=i){ti(n,t,e,i,s,r,i<.06?7:12),n.add(qh(i),s,{p:t}),n.add(qh(r),s,{p:e})}function Yh(n,t,e,i){let s=new at;i(s);let r=new Vt().compose(ds(t),new Te().setFromEuler(new xn(...e)),new I(1,1,1));for(let o of s.parts)o.applyMatrix4(r),n.parts.push(o)}var Fo=(n,t,e=24,i=Xe*2)=>new ki(n,t,t<.04?5:8,e,i);function $h(n,t,e,i=!1){let s=new On(1,1,t,e),r=s.attributes.position;for(let o=0;o<r.count;o++)r.setXYZ(o,...n(r.getX(o)+.5,r.getY(o)+.5));if(i){let o=s.index;for(let a=0;a<o.count;a+=3){let l=o.getX(a);o.setX(a,o.getX(a+1)),o.setX(a+1,l)}}return s.computeVertexNormals(),s}function gb(n,t,e,i,s=32,r=16){let o=new Pn(t.map(ds)),a=new ri(o,s,1,r),l=a.attributes.position,c=a.attributes.normal;for(let d=0;d<l.count;d++){let f=Math.floor(d/(r+1))/s,p=o.getPointAt(f),_=e(f);l.setXYZ(d,p.x+c.getX(d)*_,p.y+c.getY(d)*_,p.z+c.getZ(d)*_)}n.add(a,16777215);let h=n.parts[n.parts.length-1].attributes.color,u=new te;for(let d=0;d<h.count;d++)u.set(i((Math.floor(d/(6*r))+.5)/s)),h.setXYZ(d,u.r,u.g,u.b)}var Eg=(n=14)=>new wa(1,n),Tg=(n=14)=>A.lathe([[.001,0],[.14,.03],[.26,.12],[.32,.27],[.3,.42],[.2,.62],[.09,.83],[.001,1]],n);function Ag(n,t,e,i,s,r){n.add(Tg(r),3117014,{p:[t,e,i],s,top:8177904}),zs(n,16777215,[t-s*.12,e+s*.32,i+s*.26],[s*.05,s*.09,s*.035],[0,-.4,0])}function xb(){let n=new at,t=16186111,e=2842536;n.add(A.lathe([[.001,0],[.5,0],[.55,.04],[.55,.96]],36),t),n.add(A.lathe([[.5,.96],[.48,.3],[.001,.28]],36),11124182),n.add(Fo(.53,.05,36),e,{p:[0,.96,0],r:[Xe/2,0,0]}),n.add(Fo(.525,.04,36),e,{p:[0,.04,0],r:[Xe/2,0,0]}),n.add(A.tube([[.5,.82,0],[.8,.86,0],[1,.68,0],[.98,.36,0],[.78,.18,0],[.5,.2,0]],.08,28,!1,10),e);let i=0;for(let s=0;s<9;s++)for(let r=0;r<4;r++){let o=(s+r%2*.5+Qa(s,r,1)*.45)/9*Xe*2,a=.19+r*.195+Qa(s,r,2)*.09,l=.022+Qa(s,r,3)*.024;i++%7!==3&&n.add(Eg(12),4159680,{p:[Math.sin(o)*.555,a,Math.cos(o)*.555],r:[0,o,0],s:[l*1.15,l*1.3,1]})}return ai(n,.3,.3)}function _b(){let n=new at,t=12174540,e=8951456,i=Z.red;ti(n,[-.82,.8,0],[-.74,.8,0],.3,e,.27,24),ti(n,[-.75,.8,0],[0,.8,0],.13,t,.13,18),ti(n,[-.55,.8,0],[-.43,.8,0],.18,e,.18,6),n.add(A.tube([[-.1,.8,0],[.22,.82,0],[.46,.72,0],[.54,.48,0],[.54,.34,0]],.13,22,!1,16),t),n.add(A.cyl(.17,.17,.13,20),e,{p:[.54,.33,0]}),n.add(A.cyl(.115,.115,.02,16),3950415,{p:[.54,.262,0]}),zs(n,t,[0,.82,0],[.21,.2,.2]),n.add(A.cyl(.12,.16,.18,18),e,{p:[0,1.02,0]}),ti(n,[0,1.05,0],[0,1.28,0],.06,t,.06,12);for(let s of[0,Xe/2])Yh(n,[0,1.29,0],[0,s+.5,0],r=>wr(r,[-.3,0,0],[.3,0,0],.075,i));return zs(n,i,[0,1.31,0],[.13,.11,.13]),Ag(n,.54,-.27,0,.42,16),ai(n,.25,.12)}function yb(){let n=new at,t=10474474,e=7320790,i=16054783;return Yh(n,[.24,0,.2],[0,0,0],s=>{s.add(A.lathe([[.001,0],[.27,0],[.3,.03],[.308,.13]],28),e),s.add(A.lathe([[.308,.13],[.373,.83]],28),i),s.add(A.lathe([[.373,.83],[.39,1],[.355,1],[.34,.82]],28),t),s.add(Fo(.373,.022,32),e,{p:[0,1,0],r:[Xe/2,0,0]}),s.add(A.cyl(.345,.345,.02,28),i,{p:[0,.89,0]})}),Yh(n,[-.36,0,-.3],[0,.3,0],s=>{s.add(A.box(.3*2,1,.3*2),3835596,{p:[0,.5,0]}),s.add(A.box(.3*2+.012,.16,.3*2+.012),i,{p:[0,.09,0]}),s.add(A.slab([[-.3,0],[.3,0],[.03,.3],[-.03,.3]],.3*2),3108784,{p:[0,1,0],r:[0,Xe/2,0]}),s.add(A.box(.3*2,.16,.06),i,{p:[0,1.36,0]}),s.add(Tg(16),i,{p:[-.05,.4,.3],s:[.52,.5,.1]})}),ai(n,0,.2)}function vb(){let n=new at,t=11883308,e=16312253,i=16246464,s=8008472,r=9,o=l=>.5+.09*Math.sin(l/.95*Xe);n.add(A.lathe([[.001,0],[.5,0],...[.1,.25,.4,.55,.7,.85].map(l=>[o(l),l]),[.5,.95],[.001,.95]],36),t),n.add(A.lathe([[.535,.86],[.545,.95],[.5,1],[.3,1.015],[.001,1.02]],36),i),n.add(Fo(.545,.045,36),s,{p:[0,.87,0],r:[Xe/2,0,0]}),n.add(Fo(.52,.05,36),s,{p:[0,.07,0],r:[Xe/2,0,0]}),n.add(Eg(32),15519122,{p:[0,1.024,0],r:[-Xe/2,0,0],s:[.27,.27,1]});let a=(l,c,h=.012)=>[Math.sin(l)*(o(c)+h),c,Math.cos(l)*(o(c)+h)];for(let l=0;l<r;l++){let c=l/r*Xe*2,h=Xe/r;for(let u of[-1,1])n.add(A.tube([a(c,.86,.04),a(c+u*h*.33,.62),a(c+u*h*.67,.34),a(c+u*h,.09,.05)],.023,8,!1,5),e);zs(n,Z.yellow,a(c,.86,.05),[.045,.045,.045])}return ai(n,.1,.42)}function Mb(){let n=new at,t=14700607,e=16774108,i=16103470,s=[[-.22,1.35,0],[-.22,1,0],[-.22,.62,0],[-.13,.33,0],[.12,.19,0],[.42,.15,0],[.72,.14,0]],r=a=>a>.85?.235*Math.sqrt(Math.max(1e-4,1-((a-.85)/.15)**2)):.27-.035*Math.min(1,a/.4)+.045*Math.exp(-(((a-.55)/.12)**2)),o=new at;gb(o,s,r,a=>a>.82?i:a<.12||Math.floor((a-.12)/.0875)%2?t:e,64,18),zs(o,i,[-.235,.255,0],[.225,.215,.222],[0,0,-.75]),o.add(A.lathe([[.27,0],[.315,.03],[.32,.24],[.29,.28],[.24,.26],[.235,.2],[.001,.18]],24),i,{p:[-.22,1.16,0]}),o.add(A.cyl(.24,.24,.02,24),9185824,{p:[-.22,1.36,0]});for(let a of o.parts)a.scale(1,1,.8),n.parts.push(a);return ai(n,-.25,.22)}function bb(){let n=new at,t=15906092,e=13733656;n.add(new ki(.5,.085,12,48),t,{p:[0,.5,0],s:[1,1,1.35]}),n.add(A.cyl(.24,.12,.17,16),e,{p:[0,1.07,0]}),n.add(A.cyl(.33,.13,.22,8),14826062,{p:[0,1.24,0],flat:!0,top:15750762}),n.add(A.cyl(.2,.33,.14,8),16746388,{p:[0,1.42,0],flat:!0}),n.add(A.cyl(.195,.195,.012,8),16762058,{p:[0,1.493,0],flat:!0});for(let s=0;s<4;s++){let r=s/4*Xe*2+Xe/4;wr(n,[Math.sin(r)*.17,1.08,Math.cos(r)*.17],[Math.sin(r)*.325,1.37,Math.cos(r)*.325],.035,t)}return ai(n,.42,.24)}function Sb(n,t){let e=new Ne(n,16,11),i=e.attributes.position,s=e.attributes.normal;for(let r=0;r<i.count;r++){let o=s.getX(r),a=s.getY(r),l=s.getZ(r),c=1+.055*Math.sin(o*8+t*2)*Math.sin(a*8+t)+.055*Math.sin(l*8+t*3)*Math.cos(a*6);i.setXYZ(r,i.getX(r)*c,i.getY(r)*c,i.getZ(r)*c)}return e}function wb(){let n=new at,t=10118712,e=8146472;n.add(A.lathe([[.27,0],[.19,.12],[.145,.3],[.125,.6],[.12,1]],14),t);for(let o=0;o<6;o++){let a=o/6*Xe*2+.25,l=o%2?t:e;wr(n,[Math.sin(a)*.08,.36,Math.cos(a)*.08],[Math.sin(a)*.24,.09,Math.cos(a)*.24],.07,l,.075),wr(n,[Math.sin(a)*.24,.09,Math.cos(a)*.24],[Math.sin(a)*.42,.035,Math.cos(a)*.42],.075,l,.035)}for(let[o,a,l]of[[-.42,1.1,.12],[.45,1.12,.08],[.05,1.25,-.2]])ti(n,[0,.66,0],[o,a,l],.075,t,.05);let i=4164149,s=5743932,r=8175690;for(let[o,a,l,c,h,u]of[[-.5,1.12,.05,.36,i,1],[.52,1.14,.02,.36,i,2],[0,1.2,-.28,.46,i,3],[.03,1.13,.28,.36,s,4],[-.34,1.47,.08,.39,s,5],[.36,1.47,.08,.38,s,6],[.02,1.75,0,.4,r,7],[-.62,1.22,.24,.2,s,8],[.62,1.24,.22,.2,s,9]])n.add(Sb(c*1.04,u),h,{p:[o,a,l],s:[1.06,.9,1],top:h===i?5939260:h===s?8568908:10802782});return ai(n,0,.08)}function Eb(){let n=new at,t=11035180,e=14262362,i=15778426,s=1.15,r=d=>.36*Math.pow(Math.max(0,1-Math.pow(Math.abs(d),2.6)),.75),o=d=>.3*Math.pow(Math.abs(d),4),a=d=>.4+.24*Math.pow(Math.abs(d),2.4),l=(d,f)=>(p,_)=>{let m=p*2-1,g=(_-.5)*Xe;return[m*s*(f?.97:1),a(m)-(a(m)-o(m)-f)*Math.cos(g),r(m)*d*Math.sin(g)]};n.add($h(l(1,0),32,12),t),n.add($h(l(.88,.07),32,10,!0),e);for(let d of[-1,1]){let f=[];for(let _=0;_<=16;_++){let m=_/8-1;f.push([m*s,a(m),d*r(m)*.96])}n.add(A.tube(f,.034,32,!1,6),i);let p=[];for(let _=0;_<=12;_++){let m=(_/6-1)*.86,g=1.02;p.push([m*s,a(m)-(a(m)-o(m))*Math.cos(g),d*r(m)*Math.sin(g)*1.005])}n.add(A.tube(p,.014,24,!1,5),8078108),zs(n,i,[d*s,a(1)+.01,0],[.06,.07,.06])}for(let d of[-.45,.42])n.add(A.box(.2,.045,r(d)*1.8),i,{p:[d*s,.37,0]});let c=[-.28,.98,-.3],h=[.42,.18,.62];ti(n,c,h,.034,9062944,.034,8),wr(n,[c[0]-.09,c[1]-.005,c[2]-.02],[c[0]+.09,c[1]+.01,c[2]+.02],.04,9062944);let u=new Te().setFromUnitVectors(wg,ds(c).sub(ds(h)).normalize());return n.add(A.slab([[-.05,.12],[-.13,-.04],[-.14,-.26],[-.07,-.38],[.07,-.38],[.14,-.26],[.13,-.04],[.05,.12]],.03,.015),15226170,{m:new Vt().compose(ds(h),u,new I(1,1,1))}),ai(n,-.4,.3)}function Tb(){let n=new at,t=e=>.27*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(e-.35)/1.2),2.4)));return Yh(n,[0,0,0],[0,0,-.3],e=>{let i=[[.001,.1]];for(let r=0;r<=12;r++){let o=.15+r/12*1.4;i.push([Math.max(.001,t(o)*.95),o])}e.add(A.lathe(i,18),15178263);for(let r=0;r<13;r++){let o=.42+r*.088,a=t(o);for(let l=0;l<11;l++){let c=(l+r%2*.5)/11*Xe*2,h=Math.max(.45,a/.27);e.add(new Ne(1,6,3),(l*5+r*3)%7?16764723:16769130,{p:[Math.sin(c)*a*.97,o,Math.cos(c)*a*.97],r:[0,c,0],s:[.079*h,.05,.055]})}}zs(e,16767050,[0,1.53,0],[.075,.06,.075]);let s=(r,o,a,l,c,h=.85,u=0)=>{let d=f=>(p,_)=>{let m=_*2-1,g=.12+u+.2*Math.sin(Math.min(1,p*2.6)*Xe/2)+a*p*p*p,y=h*Math.pow(Math.sin(Xe*Math.min(1,.16+p*.84)),.7)*.3/Math.max(.3,g),E=r+m*y,M=g+f*(1-m*m);return[Math.sin(E)*M,p*o-a*.5*p*p*p,Math.cos(E)*M]};e.add($h((f,p)=>d(.03)(p,f),6,12),l,{top:c}),e.add($h((f,p)=>d(-.02)(p,f),6,12,!0),12179831)};s(Xe,1.05,.1,5216823,7649348,1.5),s(-1.55,1.12,.55,5216823,8832078,1.25,.02),s(1.55,1.05,.5,5216823,8832078,1.25,.02),s(0,.62,.06,6269247,10145882,1.5,.04),zs(e,5216823,[0,.1,0],[.2,.15,.2]),ti(e,[0,-.14,0],[0,.08,0],.075,8826188,.09,12)}),ai(n,0,.08)}function Ab(){let n=new at,t=6588852,e=11718122;for(let[i,s,r,o]of[[-.62,1.1,0,.27],[-.3,1.27,0,.36],[.16,1.36,-.02,.43],[.56,1.14,0,.32],[-.1,1.06,.12,.31],[.26,1.05,.14,.29],[-.38,1.03,.1,.25]])n.add(qh(1,1),t,{p:[i,s,r],s:[o,o*.9,o*.85],top:e});for(let[i,s]of[[-.6,.38],[-.2,.42],[.2,.4],[.6,.42],[-.4,.02],[0,0],[.4,.03]])Ag(n,i,s,.05,.3,12);return ai(n,0,.05)}function Rb(){let n=new at,t=16038190,e=14258970,i=16768883,s=[Xe/2,0,0],r=.09;n.add(A.cyl(.6,.6,r*2,80),e,{r:s,paint:(o,a)=>Math.round(Math.atan2(a,o)/Xe*40)%2?13140495:16236348});for(let o of[-1,1]){n.add(Fo(.55,.055,48),i,{p:[0,0,o*r]}),n.add(A.cyl(.52,.52,.02,40),t,{p:[0,0,o*(r+.002)],r:s});let a=[];for(let l=0;l<10;l++){let c=l/10*Xe*2+Xe/2,h=l%2?.17:.37;a.push([Math.cos(c)*h,Math.sin(c)*h])}n.add(A.slab(a,.03,.022),i,{p:[0,0,o*(r+.018)]})}return ai(n,.42,.1)}function Cb(){let n=new at,t=12614202,e=14721112,i=9853226;for(let r of[-1,1])ti(n,[r*.38,0,.36],[r*.35,.72,.33],.05,t,.06,10),wr(n,[r*.38,.02,-.4],[r*.35,.74,-.33],.05,t,.055),wr(n,[r*.35,.74,-.33],[r*.37,1.56,-.45],.055,t,.055),ti(n,[r*.37,.3,.34],[r*.37,.3,-.37],.035,i);ti(n,[-.36,.42,.34],[.36,.42,.34],.035,i),ti(n,[-.36,.42,-.36],[.36,.42,-.36],.035,i),n.add(A.rbox(.94,.11,.88,.04),e,{p:[0,.77,0]});let s=r=>-.33-(r-.74)*.146;n.add(A.rbox(.72,.2,.07,.03),e,{p:[0,1.45,s(1.45)],r:[-.145,0,0]}),n.add(A.box(.7,.09,.055),e,{p:[0,1,s(1)],r:[-.145,0,0]});for(let r of[-.18,0,.18])ti(n,[r,1,s(1)],[r,1.4,s(1.4)],.035,t);return ai(n,-.5,.2)}var Rg={mug:xb,tap:_b,milk:yb,drum:vb,sock:Mb,ring:bb,tree:wb,boat:Eb,corn:Tb,rain:Ab,coin:Rb,chair:Cb};var tt=Math.PI,fs=n=>new I(...n),Cg=new I(0,1,0),Me=1905938;function ie(n,t=0,e=0){let i=n.geometry();i.rotateY(t),i.rotateX(e),i.computeBoundingBox();let s=i.boundingBox.getSize(new I),r=1/Math.max(s.x,s.y,s.z);i.scale(r,r,r);let o=new at;return o.parts=[i],o.build({outline:.018})}var Hn=(n,t=n)=>{let e=t<.07?8:t<.15?11:t<.3?14:18;return new Ne(n,e,Math.round(e*.65))},rt=(n,t,e,i,s)=>n.add(Hn(1,Math.max(...i)),t,{p:e,s:i,r:s});function oe(n,t,e,i,s,r=i,o=i<.03?5:8){let a=fs(e).sub(fs(t)),l=a.length(),c=new Te().setFromUnitVectors(Cg,a.normalize()),h=new Vt().compose(fs(t).add(fs(e)).multiplyScalar(.5),c,new I(1,1,1));n.add(A.cyl(r,i,l,o),s,{m:h})}function fn(n,t,e,i,s,r=i){oe(n,t,e,i,s,r,i<.06?7:12),n.add(Hn(i),s,{p:t}),n.add(Hn(r),s,{p:e})}function Xi(n,t,e,i,s=.09,r=0){let o=new Vt().makeRotationY(r).setPosition(t,e,i);n.add(new Ne(s,12,8),Me,{s:[.92,1.1,.6],m:o}),n.add(new Ne(s*.36,6,4),16777215,{p:[s*.3,s*.42,s*.58],m:o})}function zn(n,t,e,i){let s=new at;i(s);let r=new Vt().compose(fs(t),new Te().setFromEuler(new xn(...e)),new I(1,1,1));for(let o of s.parts)o.applyMatrix4(r),n.parts.push(o)}var ge=(n,t,e=24,i=tt*2)=>new ki(n,t,t<.04?5:8,e,i),Oo=(n,t,e=.1)=>A.slab([[-n/2,0],[n/2,0],[0,t]],e,.035);function Zh(n,t,e,i,s){n.add(A.cyl(s,s,s*.6,18),Me,{p:[t,e,i],r:[tt/2,0,0]}),n.add(A.cyl(s*.45,s*.45,s*.68,14),Z.metal,{p:[t,e,i],r:[tt/2,0,0]})}function Pb(){let n=new at,t=15903035,e=12084765,i=Z.white;rt(n,t,[0,.42,-.05],[.36,.45,.34]),rt(n,i,[0,.4,.2],[.2,.3,.12]);for(let r of[-1,1]){fn(n,[r*.13,.4,.24],[r*.14,.07,.34],.085,t),rt(n,i,[r*.14,.06,.38],[.11,.07,.12]),rt(n,t,[r*.3,.2,0],[.17,.2,.25]),zn(n,[r*.27,1.27,.02],[0,0,-r*.3],o=>{o.add(Oo(.32,.34),t),o.add(Oo(.17,.2,.04),Z.pink,{p:[0,.04,.085]})}),Xi(n,r*.18,1.04,.43,.105,r*.25);for(let o of[-1,1])oe(n,[r*.2,.89+o*.025,.49],[r*.53,.9+o*.075,.45],.008,9067058);rt(n,i,[r*.085,.86,.43],[.12,.095,.09])}rt(n,t,[0,1.02,.08],[.48,.4,.4]),rt(n,Z.pink,[0,.915,.525],[.055,.04,.035]);for(let r of[-.14,0,.14])rt(n,e,[r*.9,1.33,.355],[.028,.1,.045],[-.7,0,0]);let s=[[.1,.15,-.35],[.55,.18,-.3],[.68,.55,-.2],[.58,.86,-.15],[.72,1.02,-.12]];n.add(A.tube(s,.095,24),t),rt(n,e,s[4],[.11,.11,.11]);for(let r of[.45,.62])n.add(ge(.335,.028,24,tt*.5),e,{p:[0,r,-.05],r:[tt/2,0,-tt*.25-tt/2]});return ie(n,-.22)}function Ib(){let n=new at,t=7031438,e=4862312,i=9069237;for(let s of[-1,1]){let r=[[.18,.2],[.5,.55],[1.08,.5],[.96,.2],[.93,-.15],[.76,.02],[.62,-.28],[.46,-.04],[.24,-.22]];n.add(A.slab(r.map(o=>[o[0]*s,o[1]]),.07,.015),e,{p:[0,.75,-.05]}),oe(n,[s*.2,.95,0],[s*.52,1.3,0],.04,i),oe(n,[s*.52,1.3,0],[s*1.07,1.25,0],.04,i,.022),oe(n,[s*.52,1.3,.01],[s*.62,.49,.01],.022,i),oe(n,[s*.52,1.3,.01],[s*.93,.62,.01],.022,i),zn(n,[s*.24,1.12,.05],[0,0,-s*.38],o=>{o.add(Oo(.28,.45),t),o.add(Oo(.14,.27,.04),Z.pink,{p:[0,.05,.085]})}),Xi(n,s*.14,1,.33,.1,s*.2),n.add(A.cone(.035,.09,8),Z.white,{p:[s*.065,.79,.355],r:[tt,0,0]}),fn(n,[s*.13,.45,.02],[s*.14,.28,.06],.055,e)}return rt(n,t,[0,.66,0],[.27,.32,.24]),rt(n,11900627,[0,.62,.18],[.16,.2,.09]),rt(n,t,[0,.98,.05],[.38,.32,.31]),rt(n,Z.pink,[0,.89,.36],[.06,.045,.04]),n.add(ge(.085,.018,12,tt),Me,{p:[0,.855,.34],r:[0,0,tt]}),ie(n)}function Lb(){let n=new at,t=10133672,e=14211290,i=15768224;rt(n,t,[-.12,.4,0],[.55,.34,.32],[0,0,.12],22),rt(n,e,[-.05,.27,.03],[.4,.2,.31]),rt(n,t,[.42,.58,.02],[.3,.27,.27]),n.add(A.cone(.21,.42,18),t,{p:[.72,.52,.02],r:[0,0,-tt/2-.18]}),rt(n,i,[.935,.485,.02],[.065,.065,.065]);for(let r of[-1,1]){zn(n,[.3,.88,r*.22],[r*.2,.55,0],o=>{rt(o,t,[0,0,0],[.23,.24,.06]),rt(o,i,[0,-.01,.045],[.16,.17,.035])}),Xi(n,.57,.66,.02+r*.215,.085,r>0?.45:tt-.45);for(let o of[-.09,.07])oe(n,[.76,.5,r*.1],[.82,.5+o,r*.45],.014,Me);rt(n,i,[.3,.08,r*.2],[.13,.06,.09]),rt(n,i,[-.33,.08,r*.23],[.15,.065,.1]),rt(n,t,[-.35,.3,r*.22],[.25,.24,.15])}let s=[[-.6,.34,0],[-.95,.13,.1],[-1.18,.18,.25],[-1.25,.5,.2],[-1.05,.75,.12],[-.85,.7,.1]];return n.add(A.tube(s,.05,40),i),n.add(Hn(.05),i,{p:s[5]}),ie(n,-.35)}function Db(){let n=new at,t=16774884,e=15390126,i=Z.red;rt(n,t,[-.05,.6,0],[.5,.39,.36],[0,0,.08],24),rt(n,t,[.25,.76,0],[.29,.33,.28]),rt(n,t,[.35,1.08,0],[.26,.26,.24]);for(let[s,r,o]of[[.35,.36,0],[.75,.32,.09],[.02,.3,-.09]])rt(n,s>.3?t:e,[-.45-Math.cos(s)*.12,.76+Math.sin(s)*.18,o],[r,.12,.09],[0,0,tt-s]);for(let[s,r,o]of[[.24,1.33,.085],[.36,1.39,.105],[.48,1.32,.08]])rt(n,i,[s,r,0],[o,o*1.1,.065]);n.add(A.cone(.1,.24,14),Z.orange,{p:[.67,1.06,0],r:[0,0,-tt/2-.1]}),rt(n,i,[.55,.92,0],[.065,.12,.06]);for(let s of[-1,1]){Xi(n,.46,1.14,s*.205,.075,s>0?.4:tt-.4),rt(n,e,[-.08,.62,s*.33],[.3,.2,.09],[0,0,-.12]);for(let r of[0,1])rt(n,e,[-.3,.57-r*.09,s*.32],[.17,.06,.07],[0,0,-.25]);oe(n,[.02,.32,s*.14],[.04,.05,s*.14],.045,Z.orange);for(let r of[-.5,0,.5])fn(n,[.04,.045,s*.14],[.04+Math.cos(r)*.2,.035,s*.14+Math.sin(r)*.16],.032,Z.orange)}return ie(n,-.45)}function Nb(){let n=new at,t=16162990,e=14710154,i=11027804;rt(n,t,[-.22,.55,0],[.62,.45,.44]),rt(n,t,[.32,.72,.02],[.42,.4,.4]),zn(n,[.68,.64,.05],[0,tt/2,0],r=>{r.add(A.cyl(.19,.2,.2,24),e,{r:[tt/2,0,0],s:[1,1,.82]});for(let o of[-.07,.07])rt(r,i,[o,0,.11],[.038,.062,.025])});for(let r of[-1,1]){Xi(n,.65,.86,.02+r*.19,.075,r>0?.75:tt-.75),zn(n,[.32,1.03,r*.25],[r*.55,tt/2,0],o=>{o.add(Oo(.27,.3),t),o.add(Oo(.14,.18,.04),e,{p:[0,.04,.085]})});for(let o of[-.55,.18])fn(n,[o,.35,r*.24],[o,.09,r*.25],.11,t),n.add(A.cyl(.11,.115,.08,14),i,{p:[o,.05,r*.25]})}let s=[];for(let r=0;r<=20;r++){let o=r/20,a=o*tt*3.4;s.push([-.82-o*.2,.7+Math.sin(a)*.12+o*.06,Math.cos(a)*.11])}return n.add(A.tube(s,.035,48),e),ie(n,-.6)}function Ub(){let n=new at,t=11036730,e=6108704,i=15981748;rt(n,t,[0,.45,-.08],[.37,.47,.35]),rt(n,i,[0,.45,.18],[.22,.32,.12]);for(let s of[-1,1])fn(n,[s*.16,.45,.22],[s*.17,.07,.33],.1,t),rt(n,i,[s*.17,.065,.39],[.13,.08,.14]),rt(n,t,[s*.33,.2,-.02],[.18,.21,.27]),rt(n,e,[s*.53,1.02,.03],[.15,.37,.12],[0,0,s*.28]),Xi(n,s*.18,1.19,.46,.095,s*.25),rt(n,e,[s*.19,1.33,.43],[.09,.028,.04],[0,0,s*.2]);return rt(n,t,[0,1.13,.1],[.46,.42,.4]),rt(n,i,[0,.97,.45],[.25,.18,.24]),rt(n,Me,[0,1.07,.685],[.105,.072,.06]),oe(n,[0,1.03,.69],[0,.93,.685],.014,Me),rt(n,15229038,[0,.82,.58],[.09,.14,.05],[-.25,0,0]),rt(n,Z.red,[0,.77,.08],[.31,.065,.31]),rt(n,Z.yellow,[0,.69,.39],[.075,.075,.04]),fn(n,[.2,.25,-.35],[.62,.62,-.3],.1,t,.055),ie(n,-.22)}function Fb(){let n=new at;n.add(new Ne(.6,26,10,0,tt*2,0,tt/2),14826286,{p:[0,.25,-.1],s:[1,.85,1.1]}),rt(n,Me,[0,.26,-.1],[.56,.09,.62]);let e=(s,r)=>.25+.51*Math.sqrt(Math.max(0,1-(s/.6)**2-((r+.1)/.66)**2)),i=[];for(let s=0;s<=10;s++){let r=-.76+s*.13;i.push([0,e(0,r)+.005,r])}n.add(A.tube(i,.022,18,!1,6),Me);for(let s of[-1,1])for(let[r,o,a]of[[.26,.2,.11],[.4,-.18,.12],[.2,-.46,.11]]){let l=new I(r/.36,(e(r,o)-.25)/.2601,(o+.1)/.4356).normalize();l.x*=s;let c=new Te().setFromUnitVectors(Cg,l),h=new Vt().compose(fs([s*r,e(r,o),o]),c,fs([1,1,1]));n.add(Hn(a),Me,{s:[1,.22,1],m:h})}rt(n,Me,[0,.42,.55],[.34,.28,.24]);for(let s of[-1,1]){rt(n,Z.white,[s*.14,.49,.755],[.11,.125,.05],[0,s*.3,0]),Xi(n,s*.135,.48,.8,.075,s*.3),n.add(A.tube([[s*.12,.65,.57],[s*.2,.92,.62],[s*.36,1,.68]],.025,14),Me),n.add(Hn(.06),Me,{p:[s*.36,1,.68]});for(let[r,o]of[[.25,.25],[-.1,0],[-.45,-.22]])fn(n,[s*.45,.25,r],[s*.73,.2,r+o*.6],.045,Me),fn(n,[s*.73,.2,r+o*.6],[s*.84,.035,r+o],.04,Me)}return n.add(ge(.09,.018,12,tt),Z.white,{p:[0,.35,.79],r:[0,0,tt]}),ie(n,-.3,.3)}function Ob(){let n=new at,t=15254116,e=12819010;n.add(A.lathe([[.01,.09],[.45,.1],[.8,.04],[1,.07],[1.02,.11],[.98,.13],[.78,.11],[.47,.17],[.45,.45],[.38,.6],[.22,.68],[.001,.7]],36),t);for(let[i,s]of[[.99,.125],[.82,.11],[.64,.14]])n.add(ge(i,.016,40),e,{p:[0,s,0],r:[tt/2,0,0]});n.add(ge(.34,.014,32),e,{p:[0,.632,0],r:[tt/2,0,0]}),n.add(A.cyl(.467,.485,.17,36),Z.red,{p:[0,.265,0]});for(let i of[-1,1])rt(n,Z.red,[i*.14,.27,.5],[.14,.085,.045],[0,0,i*.3]),n.add(A.slab([[-.05,0],[.05,0],[.08,-.25],[0,-.19],[-.08,-.25]],.035),Z.red,{p:[i*.07,.25,.53],r:[-.75,0,i*.35]});return rt(n,11875626,[0,.27,.525],[.06,.07,.04]),ie(n,0,.12)}function Bb(){let n=new at,t=3114704,e=2056092,i=Z.yellow;n.add(A.rbox(.9,1.05,.46,.2),t,{p:[0,.54,0]}),n.add(A.rbox(.68,.46,.22,.09),i,{p:[0,.34,.27]}),n.add(A.box(.56,.04,.02),Me,{p:[0,.47,.39]}),n.add(A.box(.05,.13,.04),Z.metal,{p:[.19,.41,.405]}),n.add(ge(.36,.022,24,tt),Me,{p:[0,.72,.24],s:[1,.55,1]}),n.add(A.box(.05,.14,.04),Z.metal,{p:[-.24,.81,.265]}),n.add(ge(.17,.055,16,tt),e,{p:[0,1.06,-.04]});for(let s of[-1,1])n.add(A.rbox(.18,.42,.3,.07),e,{p:[s*.5,.31,0]}),n.add(A.tube([[s*.3,1.02,-.2],[s*.56,.88,-.22],[s*.62,.55,-.18],[s*.45,.14,-.2]],.065,20),e);return ie(n,-.45)}function kb(){let n=new at,t=4870232,e=11187388;n.add(A.lathe([[.001,0],[.56,0],[.7,.2],[.65,.21],[.54,.07],[.001,.07]],40),t),n.add(ge(.675,.032,40),e,{p:[0,.21,0],r:[tt/2,0,0]});let i=[];for(let s=0;s<32;s++){let r=s/32*tt*2,o=.33+.055*Math.sin(r*4+.6)+.025*Math.sin(r*3);i.push([Math.cos(r)*o,Math.sin(r)*o])}return n.add(A.slab(i,.03,.012),Z.white,{p:[0,.095,0],r:[-tt/2,0,0]}),rt(n,16757278,[.02,.12,.02],[.165,.12,.165]),rt(n,16777215,[-.035,.228,.06],[.04,.015,.03]),oe(n,[.64,.15,0],[.86,.2,0],.055,e),fn(n,[.86,.2,0],[1.46,.32,0],.085,9064232,.1),n.add(ge(.045,.018,12),e,{p:[1.42,.405,0],r:[tt/2,0,0]}),ie(n,-.45,.6)}function zb(){let n=new at,t=16245678,e=15125644,i=9424868,s=7319111,r=.56,o=.38,a=Math.sin(o)*r/2;[-1,0,1].forEach(h=>{zn(n,[h*r*(1+Math.cos(o))/2,.6,h?a:0],[0,-h*o,0],u=>{u.add(A.box(r+.01,1.15,.05),h?e:t),u.add(A.box(r-(h?.07:0),1,.02),i,{p:[-h*.02,0,.03]});let d=(f,p,_)=>u.add(A.slab(f,.02),p,{p:[0,0,_]});h===-1&&d([[-.19,.4],[.08,.44],[.2,.24],[.05,.1],[.14,-.06],[-.04,-.14],[-.2,.06]],s,.048),h===0&&d([[-.2,-.16],[.04,-.08],[.2,-.2],[.18,-.42],[-.06,-.45],[-.22,-.34]],s,.048),h===1&&d([[-.12,.34],[.14,.4],[.2,.14],[.06,-.02],[-.16,.1]],s,.048)})});let l=[[-.6,.62],[-.48,.45],[-.3,.34],[-.14,.4],[0,.55],[.13,.71],[.3,.8],[.46,.74]],c=h=>Math.max(0,(Math.abs(h)-r/2)*Math.tan(o))+.08;for(let h=0;h<l.length-1;h++){let u=l[h],d=l[h+1],f=p=>{let _=u[0]+(d[0]-u[0])*p;return[_,u[1]+(d[1]-u[1])*p,c(_)]};oe(n,f(.15),f(.7),.022,7027228)}for(let h of[tt/4,-tt/4])n.add(A.box(.3,.075,.03),Z.red,{p:[.6,.77,c(.6)+.025],r:[0,-o,h]});return rt(n,Z.orange,[-.61,.63,c(-.61)],[.06,.06,.03]),ie(n,0,-.18)}function Hb(){let n=new at,t=3124894,e=12577525,i=[[-1,.25],[1,.25],[1.03,.6],[.82,.72],[.55,1.14],[.4,1.2],[-.92,1.2],[-1.02,1.05]];n.add(A.slab(i,.72,.07),t);for(let s of[-1,1]){let r=s*.435;n.add(A.slab([[.28,.75],[.74,.75],[.5,1.11],[.28,1.11]],.025),e,{p:[0,0,r]});for(let o of[-.2,-.68])n.add(A.rbox(.4,.36,.03,.012),e,{p:[o,.93,r]});n.add(A.box(1.95,.08,.025),Z.white,{p:[0,.58,r]}),n.add(A.box(.025,.42,.02),2060134,{p:[.22,.48,r+s*.012]}),n.add(A.box(.14,.04,.03),Me,{p:[.08,.68,r+s*.01]});for(let o of[-.62,.62])Zh(n,o,.25,s*.43,.25);rt(n,16773280,[1.07,.46,s*.26],[.05,.09,.11]),rt(n,Z.red,[-1.07,.55,s*.29],[.035,.1,.07])}return n.add(A.box(.03,.42,.62),e,{p:[.75,.96,0],r:[0,0,.58]}),n.add(A.rbox(.16,.14,.88,.04),Z.metal,{p:[1.02,.29,0]}),n.add(A.rbox(.16,.14,.88,.04),Z.metal,{p:[-1.02,.29,0]}),ie(n,-.45)}function Vb(){let n=new at,t=9322344,e=6957644,i=16226860,s=[[.001,-.75],[.07,-.7],[.2,-.52],[.31,-.2],[.33,.12],[.27,.42],[.14,.62],[.04,.75],[.001,.77]],r=(o,a,l=1)=>{zn(n,o,a,c=>{c.add(A.lathe(s,20),t,{s:l});for(let[h,u,d]of[[-.3,.3,.295],[.15,-.5,.33],[.4,.8,.275],[-.05,1.2,.33]])rt(c,e,[Math.sin(u)*d*l,h*l,Math.cos(u)*d*l],[.07*l,.02*l,.035*l],[0,u,0])})};return r([-.05,.62,-.28],[0,0,tt/2-.25]),r([-.3,.3,.18],[0,.3,tt/2+.05]),zn(n,[.55,.34,.36],[0,-1.05,.12],o=>{o.add(A.lathe([[.001,-.55],[.1,-.5],[.24,-.32],[.32,0]],24),t,{r:[0,0,-tt/2]}),zn(o,[0,0,0],[0,0,0],a=>{a.add(A.cyl(.32,.32,.04,28),t,{r:[0,0,tt/2]}),a.add(A.cyl(.27,.27,.04,28),i,{p:[.02,0,0],r:[0,0,tt/2]}),a.add(ge(.15,.016,24),16761690,{p:[.043,0,0],r:[0,tt/2,0]})})}),fn(n,[.66,.77,-.45],[.92,.85,-.45],.04,e,.025),ie(n,-.15,.12)}function Gb(){let n=new at,t=11036719,e=8210976;n.add(A.rbox(1.6,.18,.95,.04),t,{p:[0,.3,0]}),n.add(A.rbox(1.52,.2,.87,.08),Z.white,{p:[.01,.47,0]}),n.add(A.rbox(1,.16,.97,.07),Z.red,{p:[.29,.56,0]}),n.add(A.rbox(.17,.19,.99,.06),Z.cream,{p:[-.21,.57,0]});for(let i of[.08,.42,.72])n.add(A.box(.08,.02,.95),Z.yellow,{p:[i,.645,0]});n.add(A.rbox(.36,.19,.66,.09),9358832,{p:[-.53,.66,0],r:[0,0,.14]});for(let i of[-.47,.47])n.add(A.rbox(.14,1.04,.14,.04),e,{p:[-.84,.52,i]}),n.add(Hn(.095),t,{p:[-.84,1.08,i]}),n.add(A.rbox(.14,.66,.14,.04),e,{p:[.82,.33,i]}),n.add(Hn(.085),t,{p:[.82,.69,i]});return n.add(A.rbox(.09,.56,.86,.03),t,{p:[-.84,.66,0]}),n.add(A.rbox(.09,.28,.86,.03),t,{p:[.82,.36,0]}),ie(n,-.6)}function Wb(){let n=new at,t=2388944,e=1460876;n.add(A.cone(.035,.11,14),Me,{p:[0,.055,0],r:[tt,0,0]}),n.add(A.cyl(.13,.035,.27,24),Z.metal,{p:[0,.245,0]}),n.add(A.cyl(.14,.14,.34,24),e,{p:[0,.55,0]});for(let s of[.46,.55,.64])n.add(ge(.14,.016,24),Me,{p:[0,s,0],r:[tt/2,0,0]});n.add(A.cyl(.13,.13,.86,24),t,{p:[0,1.13,0]}),n.add(A.cyl(.15,.15,.4,24),e,{p:[0,1.75,0]}),n.add(A.cyl(.152,.152,.06,24),Z.metal,{p:[0,1.57,0]}),n.add(A.cyl(.07,.07,.17,16),Z.metal,{p:[0,2.02,0]}),n.add(A.rbox(.09,.1,.14,.025),e,{p:[.15,1.9,0]}),n.add(A.rbox(.065,.68,.1,.022),e,{p:[.22,1.6,0]}),n.add(Hn(.05),e,{p:[.2,1.3,0]});let i=n.geometry();return i.rotateZ(-.75),n.parts=[i],ie(n)}function Xb(){let n=new at,t=10116908,e=14702639,i=16775920,s=.6,r=.78;return zn(n,[.25,1.25,0],[.38,0,-.25],a=>{a.add(ge(s,.055,40),e,{r:[tt/2,0,0]});let l=(u,d)=>{let f=s*Math.cos(u*tt/2*.86);return[Math.cos(d)*f,-r*Math.sin(u*tt/2),Math.sin(d)*f]},c=12,h=4;for(let u=0;u<h;u++)for(let d=0;d<c;d++){let f=d/c*tt*2,p=u/h,_=(u+1)/h,m=tt/c;oe(a,l(p,f+u*m),l(_,f+(u+1)*m),.019,i,.019,5),oe(a,l(p,f+u*m),l(_,f+(u-1)*m),.019,i,.019,5)}for(let u=0;u<c;u++){let d=tt/c*h,f=u/c*tt*2+d,p=f+tt*2/c;oe(a,l(1,f),l(1,p),.019,i,.019,5)}}),fn(n,[-.3,1.1,.02],[-1.05,.1,.25],.07,t,.065),fn(n,[-.87,.34,.195],[-1.08,.06,.26],.095,3114704),ie(n)}function qb(){let n=new at,t=9067052,e=16777215,i=[0,1,0],s=8,r=(a,l,c=0)=>{let h=a/s*tt*2+tt/8;return[i[0]+Math.cos(h)*l,i[1]+Math.sin(h)*l,c]};n.add(A.cyl(.92,.92,.04,s),3428459,{p:[0,1,-.08],r:[tt/2,0,0],s:1});for(let a=0;a<s;a++){oe(n,i,r(a,.94),.018,e,.018,6);for(let u of[.28,.5,.72]){let d=r(a,u),f=r(a+1,u),p=[(d[0]+f[0])/2*.92,1+((d[1]+f[1])/2-1)*.92,0];oe(n,d,p,.018,e,.018,6),oe(n,p,f,.018,e,.018,6)}let l=r(a,.98),c=r(a+1,.98),h=[(c[0]-l[0])*.1,(c[1]-l[1])*.1];oe(n,[l[0]-h[0],l[1]-h[1],a%2*.03],[c[0]+h[0],c[1]+h[1],a%2*.03],.055,t),a%3===0&&rt(n,Z.leaf,[l[0]*1.08,1+(l[1]-1)*1.08,.06],[.14,.07,.03],[0,0,a/s*tt*2+.9])}let o=[.12,.82,.12];oe(n,[o[0],1.7,.03],[o[0],o[1],.1],.015,e),rt(n,3877450,o,[.18,.17,.13]);for(let a of[-1,1]){Xi(n,o[0]+a*.065,o[1]+.02,o[2]+.125,.05),rt(n,Z.white,[o[0]+a*.065,o[1]+.02,o[2]+.11],[.062,.07,.03]);for(let[l,c]of[[.09,.22],[.03,.07],[-.04,-.09],[-.1,-.23]]){let h=[o[0]+a*.27,o[1]+l+(c>0?.09:.02),o[2]];fn(n,[o[0]+a*.12,o[1]+l,o[2]],h,.022,Me),fn(n,h,[o[0]+a*.36,o[1]+c,o[2]],.022,Me)}}return ie(n)}function Yb(){let n=new at,t=Z.skin,e=3108800,i=2051984,s=new Pn([[-.22,1.34,0],[-.07,1.1,0],[.04,.83,0],[0,.58,0],[-.09,.36,0],[-.11,.2,0]].map(fs)),r=[.23,.2,.155,.17,.115,.125],o=30,a=16,l=new ri(s,o,1,a),c=l.attributes.position,h=new I;for(let u=0;u<=o;u++){let d=s.getPointAt(u/o),f=u/o*5,p=Math.min(4,f|0),_=r[p]+(r[p+1]-r[p])*(f-p);for(let m=0;m<=a;m++){let g=u*(a+1)+m;h.fromBufferAttribute(c,g).sub(d).multiplyScalar(_).add(d),c.setXYZ(g,h.x,h.y,h.z)}}l.computeVertexNormals(),n.add(l,t),rt(n,t,[.1,.13,0],[.36,.13,.18]),rt(n,t,[-.13,.17,0],[.14,.17,.14]);for(let u=0;u<4;u++)rt(n,t,[.5-u*.05,.1-u*.008,.15-u*.1],[.095-u*.009,.085-u*.007,.052]);return oe(n,[-.32,1.5,0],[-.11,1.18,0],.29,e,.26,20),oe(n,[-.125,1.2,0],[-.085,1.14,0],.278,i,.278,20),n.add(Hn(.29),e,{p:[-.32,1.5,0]}),ie(n,-.4)}function $b(n,t,e,i){for(let[s,r]of i)for(let[o,a,l]of[[.16,0,e],[.115,.075,t]]){let c=s.map(h=>[h[0],h[1],a]);if(n.add(A.tube(c,o,r?32:28,r,12),l),!r)for(let h of[c[0],c[c.length-1]])n.add(Hn(o,.14),l,{p:h})}}function Zb(){let n=new at;return $b(n,16763436,14711580,[[[[-.82,1.15],[-.65,1.3],[-.53,1.42]],!1],[[[-.53,1.42],[-.53,1],[-.53,.6],[-.53,.18]],!1],[[[.3,1.42],[.58,1.22],[.66,.8],[.58,.38],[.3,.18],[.02,.38],[-.06,.8],[.02,1.22]],!0]]),ie(n,-.2)}function Jb(){let n=new at,t=16251388,e=Z.red,i=2842506;n.add(A.lathe([[.001,-1.1],[.09,-1.05],[.2,-.65],[.26,-.2],[.26,.55],[.22,.82],[.13,.99],[.001,1.06]],28),t,{r:[0,0,-tt/2]});for(let s=-.45;s<.55;s+=.19)for(let r of[-1,1])rt(n,i,[s,.08,r*.252],[.055,.065,.025]);rt(n,i,[.8,.13,0],[.13,.085,.2],[0,0,-.35]);for(let s of[-1,1]){let r=(o,a,l)=>n.add(A.slab(o.map(c=>[c[0],c[1]*s]),.06,.015),a,{p:[0,l,0],r:[tt/2,0,0]});r([[.35,.18],[-.35,1.2],[-.62,1.2],[-.25,.18]],e,-.07),r([[-.68,.1],[-1,.56],[-1.14,.56],[-1,.1]],e,.06),oe(n,[-.2,-.22,s*.52],[.2,-.22,s*.52],.12,Z.metal,.13,18),rt(n,Me,[.205,-.22,s*.52],[.02,.095,.095])}return n.add(A.slab([[-.62,.15],[-.98,.78],[-1.2,.78],[-1.06,.1]],.07,.015),e),n.add(A.box(1.55,.04,.53),4163781,{p:[-.02,-.04,0]}),ie(n,-.6,.22)}function Kb(){let n=new at,t=14233919,e=10231088;n.add(A.slab([[-.85,.12],[-.4,.2],[0,.17],[.4,.2],[.85,.12],[.5,-.22],[0,-.33],[-.5,-.22]],.1),7148834),n.add(A.slab([[-.62,.14],[0,.11],[.62,.14],[.5,-.03],[-.5,-.03]],.06),Z.white,{p:[0,0,.08]});for(let s of[-.3,0,.3])n.add(A.box(.016,.13,.02),13616316,{p:[s,.055,.115]});let i=(s,r,o,a)=>{let l=new Pn(s.map(p=>fs([p[0],p[1],a]))),c=36,h=12,u=new ri(l,c,r,h),d=u.attributes.position,f=new I;for(let p=0;p<=c;p++){let _=l.getPointAt(p/c),m=.3+.7*Math.pow(Math.sin(tt*(.04+.92*p/c)),.6);for(let g=0;g<=h;g++){let y=p*(h+1)+g;f.fromBufferAttribute(d,y).sub(_).multiplyScalar(m).add(_),d.setXYZ(y,f.x,f.y,f.z)}}u.computeVertexNormals(),n.add(u,o);for(let p of[0,1])rt(n,o,l.getPoint(p).toArray(),[r*.45,r*.45,r*.45])};i([[-.9,.17],[-.6,.3],[-.27,.4],[0,.26],[.27,.4],[.6,.3],[.9,.17]],.16,t,.09),i([[-.88,.12],[-.55,-.2],[0,-.38],[.55,-.2],[.88,.12]],.22,t,.08);for(let s of[-1,1])rt(n,e,[s*.93,.19,.08],[.06,.05,.05]);return rt(n,16755120,[-.24,-.39,.255],[.14,.05,.025],[0,0,-.1]),rt(n,16755120,[-.33,.42,.23],[.09,.033,.02],[0,0,.3]),ie(n)}function jb(){let n=new at,t=15021359;n.add(A.cone(.055,.62,16),Z.metal,{p:[0,.31,0],r:[tt,0,0]}),n.add(A.cyl(.055,.055,.3,16),Z.metal,{p:[0,.76,0]}),n.add(A.lathe([[.001,.86],[.28,.87],[.3,.93],[.26,.98],[.14,1.04],[.13,1.18],[.2,1.27],[.001,1.28]],28),t),n.add(Hn(.36),t,{p:[0,1.52,0]}),rt(n,16777215,[-.13,1.65,.3],[.08,.1,.04],[-.35,-.4,0]);let e=n.geometry();return e.rotateZ(-.6),e.rotateX(.2),n.parts=[e],ie(n)}function Qb(){let n=new at,t=12174283,e=8819356,i=3112912;n.add(A.cyl(.52,.52,.84,36),t,{p:[0,.42,0]});for(let o of[.03,.1,.74,.81])n.add(ge(.525,.024,36),e,{p:[0,o,0],r:[tt/2,0,0]});n.add(A.cyl(.535,.535,.55,36),i,{p:[0,.42,0]}),n.add(ge(.51,.028,36),Z.white,{p:[0,.845,0],r:[tt/2,0,0]}),n.add(A.cyl(.48,.48,.02,36),5661292,{p:[0,.845,0]});let s=[];for(let o=0;o<=20;o++){let a=o/20*tt*2;s.push([.07+Math.cos(a)*.25,Math.sin(a)*.15])}let r=(o,a,l)=>{let c=A.slab(o,.02),h=c.attributes.position;for(let u=0;u<h.count;u++){let d=h.getX(u)/.535,f=l+h.getZ(u);h.setXYZ(u,Math.sin(d)*f,h.getY(u)+.42,Math.cos(d)*f)}c.computeVertexNormals(),n.add(c,a)};for(let o=-.18;o<.32;o+=.05){let a=l=>.16*Math.sqrt(Math.max(0,1-((l-.07)/.25)**2));r([[o,-a(o)],[o+.051,-a(o+.051)],[o+.051,a(o+.051)],[o,a(o)]],16767050,.552)}for(let o=-.32;o<-.14;o+=.045){let a=l=>.025+(-.14-l)*.75;r([[o,-a(o)],[o+.046,-a(o+.046)],[o+.046,a(o+.046)],[o,a(o)]],16767050,.552)}return rt(n,Me,[.35,.46,.47],[.035,.04,.025],[0,.6,0]),zn(n,[0,.86,-.49],[-.35,0,0],o=>{o.add(A.cyl(.49,.49,.045,36),t,{p:[0,.47,0],r:[tt/2,0,0]});for(let a of[.44,.28])o.add(ge(a,.02,32),e,{p:[0,.47,.035]});o.add(ge(.09,.028,16),e,{p:[0,.75,.06]})}),ie(n,-.12)}function tS(){let n=new at,t=4168266,e=2846262,i=5223514,s=new Bi(.64,.5,1.2,4,1,!1,tt/4);n.add(s,t,{p:[0,.74,0],flat:!0}),n.add(A.rbox(1.02,.12,1.02,.04),e,{p:[0,1.34,0]}),n.add(A.box(.8,.05,.8),Me,{p:[0,1.4,0]}),zn(n,[0,1.45,-.5],[-.3,0,0],r=>{r.add(A.rbox(1.06,.13,1.08,.05),i,{p:[0,.03,.53]}),r.add(A.rbox(.76,.08,.76,.03),t,{p:[0,.12,.54]}),r.add(A.rbox(.45,.08,.09,.03),e,{p:[0,.02,1.11]})});for(let r of[-.27,0,.27])oe(n,[r*.85,.24,.375],[r,1.18,.455],.04,e);for(let r of[-1,1])Zh(n,r*.42,.18,-.36,.18);return n.add(A.rbox(.56,.09,.12,.03),e,{p:[0,1.36,-.6]}),ie(n,-.45)}function eS(){let n=new at,t=14701626,e=11023394,i=9081498;n.add(A.lathe([[.001,0],[.56,0],[.66,.07],[.7,.2],[.7,.7],[.001,.7]],36),t),n.add(ge(.7,.042,40),Z.metal,{p:[0,.7,0],r:[tt/2,0,0]}),n.add(A.lathe([[.72,.73],[.7,.78],[.5,.9],[.22,.97],[.001,.98]],36),t),n.add(ge(.715,.028,40),i,{p:[0,.755,0],r:[tt/2,0,0]}),n.add(A.cyl(.07,.1,.11,16),Me,{p:[0,1.01,0]}),rt(n,Me,[0,1.11,0],[.17,.09,.17]);for(let s of[-1,1])n.add(ge(.17,.06,18,tt),Me,{p:[s*.69,.52,0],r:[tt/2,0,-s*tt/2]});for(let s of[.18,.27])n.add(ge(.705,.02,40),e,{p:[0,s,0],r:[tt/2,0,0]});return ie(n,-.12)}function nS(){let n=new at,t=9065512,e=6371610,i=15781002,s=12157504;oe(n,[-.8,.4,0],[.8,.4,0],.4,t,.4,24);for(let r of[-1,1]){oe(n,[r*.79,.4,0],[r*.83,.4,0],.355,i,.355,28);for(let o of[.26,.16,.06])n.add(ge(o,.018,28),s,{p:[r*.833,.4,0],r:[0,tt/2,0]})}for(let r=0;r<9;r++){let o=r/9*tt*2+.2,a=.4+Math.sin(o)*.395,l=Math.cos(o)*.395,c=(r*4%9-4)*.07;oe(n,[c-.33,a,l],[c+.33,a,l],.028,e)}oe(n,[-.15,.7,0],[-.28,.98,.08],.11,t,.09,14),oe(n,[-.278,.975,.078],[-.29,1,.085],.075,i,.075,14),oe(n,[.3,.75,.05],[.52,1.05,.12],.03,e);for(let[r,o,a]of[[.66,1.1,.25],[.44,1.15,1.9]])rt(n,Z.leaf,[r,o,.13],[.18,.09,.035],[0,0,a]);return ie(n,-.65)}function iS(){let n=new at,t=11561514,e=2829104,i=2771562,s=[[-.95,.12,0],[-.45,.68,0],[.05,1.18,0],[.45,1.45,0],[.8,1.52,0],[1.02,1.36,0]],r=[.055,.048,.04,.034,.03];for(let o=0;o<s.length-1;o++)fn(n,s[o],s[o+1],r[o],t);return fn(n,[-1.02,.04,0],[-.68,.42,0],.085,e),oe(n,[-.48,.64,0],[-.34,.51,0],.035,e),n.add(A.cyl(.2,.2,.14,24),Z.red,{p:[-.29,.45,.02],r:[tt/2,0,0]}),n.add(A.cyl(.11,.11,.17,18),Z.metal,{p:[-.29,.45,.02],r:[tt/2,0,0]}),fn(n,[-.29,.45,.13],[-.14,.33,.14],.028,e),n.add(Hn(.055),e,{p:[-.14,.33,.15]}),oe(n,[1.02,1.36,0],[1.02,.36,0],.016,i),rt(n,Z.red,[1.02,.74,0],[.13,.15,.13]),rt(n,Z.white,[1.02,.66,0],[.133,.09,.133]),n.add(ge(.11,.028,18,tt*1.35),5661292,{p:[.91,.26,0],r:[0,0,tt*.82]}),oe(n,[1.02,.37,0],[1.02,.25,0],.028,5661292),ie(n)}function sS(){let n=new at,t=[16050898,14865328,16775398];oe(n,[0,.62,0],[0,2.1,0],.055,3114704),n.add(Hn(.075),2056090,{p:[0,2.1,0]}),oe(n,[0,.5,0],[0,.72,0],.13,Z.red,.09),oe(n,[-.24,.52,0],[.24,.52,0],.1,Z.red);for(let e=0;e<2;e++)for(let i=0;i<9;i++){let s=(i-4)/4,r=e?.1:-.08;n.add(A.tube([[s*.24,.52,r*.6],[s*.4,.4,r*1.8],[s*.52,.16,r*2.2],[s*.62+.03*(i%2),.03,r*2.6]],.062,8,!1,6),t[(i+e)%3])}return ie(n,.35)}function rS(){let n=new at,t=16766514,e=16226846;n.add(A.cyl(.58,.58,.24,40),t,{r:[tt/2,0,0]}),rt(n,t,[0,0,.09],[.55,.55,.16]);for(let i=0;i<10;i++){let s=i/10*tt*2+tt/2;n.add(A.slab([[-.14,0],[.14,0],[.025,.34],[-.025,.34]],.1,.035),e,{p:[Math.cos(s)*.68,Math.sin(s)*.68,0],r:[0,0,s-tt/2]})}for(let i of[-1,1])Xi(n,i*.19,.11,.235,.085,i*.15),rt(n,16218218,[i*.33,-.09,.2],[.09,.06,.04],[0,i*.5,0]);return n.add(ge(.19,.033,20,tt),9059094,{p:[0,-.07,.25],r:[.2,0,tt]}),ie(n)}function oS(){let n=new at,t=16761631,e=12577525;n.add(A.rbox(2.2,.92,.82,.13),t,{p:[0,.75,0]}),n.add(A.rbox(.42,.45,.8,.09),t,{p:[1.2,.52,0]}),n.add(A.rbox(1.9,.12,.7,.05),Z.white,{p:[-.05,1.23,0]});for(let i of[-1,1]){let s=i*.415;for(let r of[-.84,-.46,-.08,.3])n.add(A.rbox(.3,.32,.03,.012),e,{p:[r,.93,s]});n.add(A.rbox(.3,.72,.03,.012),e,{p:[.77,.74,s]}),n.add(A.box(.025,.72,.025),Me,{p:[.77,.74,s+i*.018]});for(let r of[.66,.48])n.add(A.box(1.65,.05,.025),Me,{p:[-.27,r,s]});for(let r of[-.65,.8])Zh(n,r,.27,i*.42,.27);rt(n,16774320,[1.41,.52,i*.24],[.035,.08,.09]),rt(n,Z.red,[-1.1,.55,i*.27],[.03,.09,.07])}return n.add(A.box(.03,.4,.64),e,{p:[1.105,.94,0]}),n.add(A.rbox(.14,.13,.86,.04),Me,{p:[1.39,.31,0]}),n.add(A.rbox(.14,.13,.86,.04),Me,{p:[-1.11,.31,0]}),ie(n,-.45)}function aS(){let n=new at,t=3119064,e=Z.white;n.add(A.lathe([[.001,0],[.4,0],[.47,.06],[.52,1],[.49,1.04],[.45,1],[.42,.8],[.001,.8]],36),t),n.add(ge(.485,.035,36),e,{p:[0,1.015,0],r:[tt/2,0,0]}),n.add(A.cyl(.445,.445,.05,36),9062946,{p:[0,.905,0]}),n.add(ge(.3,.085,24,tt*1.15),t,{p:[.5,.54,0],r:[0,0,-tt*.575]});for(let i of[-1,1])rt(n,e,[i*.085,.57,.49],[.11,.11,.035]);return n.add(A.slab([[-.19,.545],[.19,.545],[0,.32]],.05),e,{p:[0,0,.482]}),ie(n,-.15,.2)}function lS(){let n=new at,t=Z.bamboo,e=Z.bambooDark,i=12947260,s=10119720;for(let r of[-.6,.6])for(let o of[-.42,.42])oe(n,[r,0,o],[r,.6,o],.065,e);n.add(A.box(1.5,.12,1.1),e,{p:[0,.6,0]}),n.add(A.box(1.28,.64,.86),t,{p:[0,.98,-.02]});for(let r=-.62;r<=.63;r+=.155)oe(n,[r,.67,.42],[r,1.3,.42],.035,Z.bambooLight);n.add(A.box(.36,.52,.06),4860948,{p:[-.05,.92,.45]}),n.add(A.box(.24,.22,.05),4860948,{p:[.41,1.05,.45]});for(let r of[-1,1])zn(n,[0,1.92,0],[r*.78,0,0],o=>{o.add(A.box(1.66,.11,.92),i,{p:[0,0,r*.45]});for(let[a,l]of[[.34,s],[.62,s],[.9,s]])o.add(A.box(1.7,.05,.09),l,{p:[0,.065,r*a]});for(let a=-.76;a<.8;a+=.19)o.add(A.cone(.085,.17,6),s,{p:[a,0,r*.97],r:[r*tt/2,0,0]})});for(let r of[-.6,.6])n.add(A.slab([[-.45,0],[.45,0],[0,.56]],.06),t,{p:[r,1.3,-.01],r:[0,tt/2,0]});oe(n,[-.88,1.94,0],[.88,1.94,0],.07,s);for(let r of[-.27,.17])oe(n,[r,0,.95],[r,.7,.54],.042,Z.bambooLight);for(let r=1;r<=4;r++){let o=r/4.6;oe(n,[-.27,.7*o,.95-.41*o],[.17,.7*o,.95-.41*o],.035,Z.bambooLight)}return ie(n,-.45)}function cS(){let n=new at,t=14659686,e=11961404,i=11555375,s=o=>{let a=o/.75;return Math.abs(a)>=1?.001:.36*Math.sqrt(1-Math.pow(Math.abs(a),2.6))*(1-.25*Math.exp(-a*a*14))},r=[];for(let o=0;o<=28;o++){let a=-.75*Math.cos(o/28*tt);r.push([Math.max(.001,s(a)),a])}return zn(n,[-.3,.75,-.12],[0,0,-.55],o=>{o.add(A.lathe(r,20),t);for(let a of[-.55,-.38,-.2,0,.2,.38,.55])o.add(ge(s(a),.015,20),e,{p:[0,a,0],r:[tt/2,0,0]});for(let a=0;a<8;a++){let l=a/8*tt*2,c=[];for(let h=-.72;h<=.73;h+=.12)c.push([Math.sin(l)*s(h),h,Math.cos(l)*s(h)]);o.add(A.tube(c,.015,14,!1,4),e)}}),zn(n,[.33,.3,.34],[-.45,0,1.15],o=>{let a=new lr(r.map(l=>new lt(l[0],l[1])),20,tt/2,tt);o.add(a,t,{s:[1,1,.75]}),o.add(A.slab(r.map(l=>[l[0],l[1]]).concat(r.slice().reverse().map(l=>[-l[0],l[1]])),.03),16178340);for(let l of[-.33,.33])rt(o,i,[0,l,.07],[.215,.29,.17]);for(let l of[-.33,.33])rt(o,14715490,[-.07,l+.08,.232],[.035,.08,.015])}),ie(n)}function hS(){let n=new at,t=8014892,e=6240288;for(let[i,s,r]of[[0,0,.7],[.55,.12,.45],[-.55,.1,.48],[.2,-.3,.45],[-.2,.32,.45]])rt(n,t,[i,.02,s],[r,.07,r*.78]);for(let[i,s,r]of[[.05,0,.5],[.5,.14,.24],[-.5,.08,.27]])rt(n,e,[i,.055,s],[r,.055,r*.7]);rt(n,12159586,[-.15,.1,-.12],[.2,.02,.06],[0,.3,0]);for(let[i,s,r,o]of[[.2,.2,.1,.16],[.05,.16,-.05,.13],[-.35,.13,.15,.1],[.62,.34,0,.055],[-.62,.3,0,.05],[.35,.48,.05,.045],[-.2,.42,.1,.05]])rt(n,t,[i,s,r],[o,o,o]);for(let i of[-1,1])rt(n,4860440,[.45+i*.09,.09,.32],[.05,.04,.11],[0,.2,0]);return ie(n)}function uS(){let n=new at,t=12880456,e=16;for(let i=0;i<e;i++){let s=i/e*tt*2;n.add(A.rbox(.3,.72,.09,.03),i%2?t:11367476,{p:[Math.cos(s)*.72,.36,Math.sin(s)*.72],r:[0,tt/2-s,0]})}for(let i of[.16,.54])n.add(ge(.77,.035,34),Z.metalDark,{p:[0,i,0],r:[tt/2,0,0]});n.add(A.cyl(.68,.68,.04,30),7325405,{p:[0,.56,0]}),n.add(ge(.4,.018,28),15268863,{p:[.05,.585,0],r:[tt/2,0,0]});for(let i of[-1,1])n.add(ge(.17,.045,18,tt),9067052,{p:[i*.8,.66,0],r:[0,tt/2,0]});for(let[i,s,r]of[[-.35,.3,.15],[-.18,.4,.11],[-.44,.12,.1],[.3,-.25,.12]])rt(n,16777215,[i,.62,s],[r,r,r]);return ie(n,0,.12)}function dS(){let n=new at,t=15775290,e=Z.white;n.add(A.lathe([[.001,0],[.42,0],[.55,.2],[.56,.5],[.4,.85],[.34,1.05],[.44,1.28],[.39,1.26],[.29,1.05],[.001,1]],32),t),n.add(A.cone(.17,.42,12),t,{p:[-.42,1.2,0],r:[0,0,.95],s:[1,1,.8]}),n.add(A.tube([[.36,1.15,0],[.75,1.12,0],[.86,.75,0],[.5,.38,0]],.075,18,!1,8),14259498),n.add(A.cyl(.32,.32,.03,24),9427178,{p:[0,1.1,0]});for(let i=0;i<9;i++){let s=i/9*tt*2;rt(n,i%2?e:15033916,[Math.cos(s)*.555,.38,Math.sin(s)*.555],[.07,.07,.07])}return ie(n,.2,.12)}function fS(){let n=new at,t=3843760,e=15660276;n.add(A.cyl(.36,.44,.09,24),t,{p:[0,.045,0]}),oe(n,[0,.05,0],[0,.85,0],.055,Z.metal),n.add(A.capsule(.15,.22),t,{p:[0,1.25,-.16],r:[tt/2,0,0]}),oe(n,[0,.8,0],[0,1.2,-.1],.08,t);for(let i=0;i<3;i++){let s=i*2.094+.5;n.add(A.ball(1,14),8376552,{p:[Math.cos(s)*.27,1.25+Math.sin(s)*.27,.1],s:[.27,.17,.03],r:[.25,0,s]})}n.add(ge(.6,.045,36),t,{p:[0,1.25,.12]}),n.add(ge(.36,.014,30),e,{p:[0,1.25,.2]});for(let i=0;i<12;i++){let s=i/12*tt*2;oe(n,[Math.cos(s)*.1,1.25+Math.sin(s)*.1,.22],[Math.cos(s)*.59,1.25+Math.sin(s)*.59,.14],.014,e)}rt(n,Z.red,[0,1.25,.23],[.12,.12,.06]);for(let i=0;i<3;i++)rt(n,[Z.red,Z.yellow,e][i],[(i-1)*.12,.1,.3],[.04,.03,.04]);return ie(n,.25)}function pS(){let n=new at;[13191482,15775290,3116943,16180930,13191482,16180930,3116943,15775290,13191482].forEach((e,i)=>n.add(A.box(.2,.05,1.15),e,{p:[(i-4)*.2,.03,0]}));for(let e=-1;e<=1;e++)n.add(A.box(.24,.03,.24),16180930,{p:[e*.5,.062,0],r:[0,tt/4,0]}),n.add(A.box(.13,.03,.13),13191482,{p:[e*.5,.074,0],r:[0,tt/4,0]});for(let e of[-1,1])for(let i=0;i<9;i++)n.add(A.cyl(.02,.026,.17,5),16180930,{p:[e*.97,.025,(i-4)*.13],r:[0,0,tt/2]});return ie(n)}function mS(){let n=new at,t=3812392,e=14263401,i=16103498;rt(n,t,[0,.45,-.04],[.42,.46,.38]),n.add(ge(.17,.05,18,tt),i,{p:[0,.64,.33],r:[-.25,0,tt]});for(let s of[-1,1])fn(n,[s*.28,.18,.12],[s*.36,.1,.42],.14,t,.13),rt(n,e,[s*.37,.12,.54],[.09,.1,.03]),fn(n,[s*.36,.66,.06],[s*.46,.36,.28],.115,t,.1);rt(n,t,[0,1.1,.04],[.42,.37,.36]),rt(n,e,[0,1,.33],[.23,.17,.17]),rt(n,Me,[0,1.07,.49],[.085,.06,.05]),n.add(A.tube([[-.08,.94,.47],[0,.91,.49],[.08,.94,.47]],.014,8,!1,5),Me);for(let s of[-1,1])rt(n,t,[s*.33,1.38,0],[.13,.13,.07]),rt(n,e,[s*.33,1.38,.05],[.075,.075,.04]),rt(n,Z.white,[s*.17,1.16,.335],[.085,.095,.05]),Xi(n,s*.165,1.16,.375,.062,s*.25),rt(n,15239794,[s*.29,1.01,.27],[.05,.032,.03]);return ie(n)}function gS(){let n=new at,t=5216826,e=3832368,i=15691658;n.add(A.tube([[0,0,0],[.05,.4,0],[-.03,.8,0],[0,1.1,0]],.06,16,!1,8),t);for(let s of[-1,1])rt(n,s>0?t:7321160,[s*.32,.38+(s>0?.14:0),.05],[.34,.055,.16],[.35,0,s*.6]);n.add(A.lathe([[.001,0],[.22,.08],[.32,.32],[.26,.6],[.1,.86],[.001,.95]],22),i,{p:[0,1.08,0],top:16757693});for(let s=0;s<3;s++){let r=s*2.094;n.add(A.tube([[Math.cos(r)*.32,1.42,Math.sin(r)*.32],[Math.cos(r+.6)*.27,1.68,Math.sin(r+.6)*.27],[Math.cos(r+1.3)*.08,1.96,Math.sin(r+1.3)*.08]],.025,12,!1,5),13191274)}for(let s=0;s<5;s++){let r=s*1.257+.3;rt(n,s%2?t:e,[Math.cos(r)*.25,1.24,Math.sin(r)*.25],[.1,.24,.05],[Math.sin(r)*.35,tt/2-r,-Math.cos(r)*.35])}return ie(n)}function xS(){let n=new at,t=14239034,e=Z.white;return n.add(new Ne(.6,26,14,0,tt*2,0,tt/2),t,{s:[1,.92,1.05]}),n.add(new Ne(.612,12,12,tt*.25,tt*.5,.12,tt/2-.14),e,{s:[1,.92,1.05]}),rt(n,11875114,[0,.03,.72],[.55,.055,.5],[.16,0,0]),rt(n,t,[0,.065,.72],[.54,.045,.49],[.16,0,0]),rt(n,e,[0,.56,0],[.075,.05,.075]),n.add(ge(.605,.025,34),11875114,{p:[0,.02,0],r:[tt/2,0,0],s:[1,1.05,1]}),rt(n,3108784,[0,.3,.575],[.15,.15,.05],[-.4,0,0]),ie(n,.5,.15)}function _S(){let n=new at,t=.06;n.add(A.rbox(1,1.3,.1,.03),3112888,{p:[0,.65,-.02]}),n.add(A.box(.9,1.12,.08),16776692,{p:[0,.6,.03]});for(let e=0;e<6;e++)n.add(ge(.065,.02,14),Z.metalDark,{p:[(e-2.5)*.155,1.26,0],r:[0,tt/2,0]});for(let e=0;e<4;e++)n.add(A.box(e===3?.42:.7,.028,.02),9418968,{p:[e===3?-.14:0,1-e*.14,.075]});n.add(ge(.13,.022,20),15695164,{p:[.2,.28,.075]});for(let e=0;e<8;e++){let i=e*tt/4;oe(n,[.2+Math.cos(i)*.17,.28+Math.sin(i)*.17,.075],[.2+Math.cos(i)*.235,.28+Math.sin(i)*.235,.075],.014,15695164)}return n.add(A.box(.3,.25,.09),3112888,{p:[0,.03,-.2],r:[.9,0,0]}),ie(n,.15,-.14)}function yS(){let n=new at,t=14237743,e=Z.white,i=10476778;n.add(A.rbox(2.1,.42,.95,.12),t,{p:[0,.48,0]}),n.add(A.slab([[-.72,0],[.62,0],[.34,.46],[-.52,.46]],.72,.05),t,{p:[0,.68,0]});for(let s of[-1,1])n.add(A.slab([[-.56,0],[-.08,0],[-.08,.3],[-.42,.3]],.03),i,{p:[0,.76,s*.415]}),n.add(A.slab([[0,0],[.45,0],[.26,.3],[0,.3]],.03),i,{p:[0,.76,s*.415]}),n.add(A.box(1.9,.09,.02),e,{p:[0,.5,s*.48]}),n.add(A.box(.14,.04,.04),Z.metal,{p:[-.12,.62,s*.48]});n.add(A.box(.03,.34,.62),i,{p:[.53,.93,0],r:[0,0,.54]});for(let s of[-.62,.62])for(let r of[-.42,.42])Zh(n,s,.25,r,.25);for(let s of[-1,1])rt(n,16773280,[1.04,.52,s*.31],[.05,.09,.1]),rt(n,9051928,[-1.04,.52,s*.31],[.04,.07,.09]);return n.add(A.box(.08,.1,.9),Z.metal,{p:[1.05,.33,0]}),ie(n,-.45,.06)}function vS(){let n=new at;n.add(new Ne(.62,28,14,0,tt*2,0,tt/2),13202988,{p:[0,.16,0],s:[1.05,.82,1.05],top:15377486}),n.add(A.cyl(.65,.56,.18,30),15978378,{p:[0,.09,0]});for(let t=0;t<20;t++){let e=t*2.4,i=.1+t/20*.95,s=Math.cos(i),r=Math.sin(i);rt(n,16774095,[Math.cos(e)*r*.655,.16+s*.512,Math.sin(e)*r*.655],[.045,.022,.028],[.3,e,0])}return n.add(A.cyl(.86,.72,.06,32),16777215,{p:[0,-.03,0]}),n.add(ge(.84,.025,34),4163781,{p:[0,0,0],r:[tt/2,0,0]}),ie(n,0,.14)}function MS(){let n=new at,t=13,e=9,i=.115,s=[15257491,14071148,11031855];n.add(A.box(t*i+.06,.03,e*i+.06),12159557,{p:[0,.015,0]});for(let c=0;c<t;c++)for(let h=0;h<e;h++){let u=Math.abs(h-(e-1)/2)+Math.abs((c+1)%6-3);n.add(A.box(i*.94,.03,i*.94),u===3?s[2]:s[(c+h)%2],{p:[(c-(t-1)/2)*i,.035+(c+h)%2*.006,(h-(e-1)/2)*i]})}let r=-t*i/2-.02,o=e*i+.06,a=.135;n.add(A.cyl(a,a,o,22),s[1],{p:[r,a+.02,0],r:[tt/2,0,0]});for(let c=0;c<e;c++)for(let h=0;h<8;h++){let u=(h+c%2*.5)/8*tt*2;n.add(A.box(.085,.02,i*.94),h%4===0?s[2]:s[0],{p:[r+Math.sin(u)*a,a+.02+Math.cos(u)*a,(c-(e-1)/2)*i],r:[0,0,-u]})}let l=[];for(let c=0;c<=26;c++){let h=c/26*tt*4.4,u=.025+c/26*.1;l.push([r+Math.cos(h)*u,a+.02+Math.sin(h)*u,o/2+.006])}return n.add(A.tube(l,.011,60,!1,5),8016422),ie(n,-.42,.72)}function bS(){let n=new at,t=6267832,e=16049080,i=15698492,s=4029072;n.add(Hn(1,1),e,{p:[0,.5,0],s:[.72,.4,.2],top:t}),n.add(A.slab([[0,-.05],[-.34,-.36],[-.27,0],[-.34,.36],[0,.05]],.06,.025),i,{p:[-.62,.5,0]}),n.add(A.slab([[-.3,0],[.26,0],[.02,.2],[-.32,.22]],.045,.02),i,{p:[0,.85,0]}),n.add(A.slab([[-.14,0],[.12,0],[-.12,-.17]],.045,.02),i,{p:[-.12,.13,0]});for(let r of[-1,1]){rt(n,16777215,[.46,.58,r*.145],[.085,.085,.045]),rt(n,Me,[.475,.58,r*.185],[.05,.055,.02]),rt(n,16777215,[.492,.602,r*.2],[.018,.018,.01]),n.add(A.slab([[0,.06],[-.24,.12],[-.2,-.1]],.03,.015),i,{p:[.17,.44,r*.205],r:[0,r*.3,0]});for(let[o,a]of[[.12,.62],[-.06,.66],[-.24,.62],[.02,.5],[-.17,.5],[-.36,.52]])n.add(ge(.062,.011,10,tt),s,{p:[o,a,r*.2*Math.sqrt(Math.max(.1,1-(o/.72)**2-((a-.5)/.4)**2))+r*.004],r:[0,r>0?0:tt,tt/2*(r>0,1)]});n.add(A.tube([[.3,.72,r*.155],[.255,.55,r*.188],[.3,.36,r*.165]],.012,10,!1,5),s)}return n.add(ge(.06,.014,10,tt*.8),Me,{p:[.655,.46,.06],r:[0,.9,tt*1.05]}),ie(n,-.18)}var SS={mat:MS,fish:bS,...Sg,...Rg,...Tf,mud:hS,tub:uS,jug:dS,fan:fS,rug:pS,cub:mS,bud:gS,cap:xS,pad:_S,car:yS,bun:vS,cat:Pb,bat:Ib,rat:Lb,hat:Ob,bag:Bb,pan:kb,map:zb,van:Hb,yam:Vb,hen:Db,bed:Gb,pen:Wb,net:Xb,web:qb,leg:Yb,ten:Zb,jet:Jb,pig:Nb,lip:Kb,pin:jb,tin:Qb,bin:tS,dog:Ub,pot:eS,log:nS,rod:iS,mop:sS,sun:rS,bus:oS,cup:aS,bug:Fb,hut:lS,nut:cS};function Af(n){let t=SS[n](),e=new Rn().setFromObject(t,!0),i=e.getSize(new I),s=e.getCenter(new I),r=1/Math.max(i.x,i.y,i.z),o=new ce;o.add(t),t.position.set(-s.x,-e.min.y,-s.z),o.scale.setScalar(r);let a=new ce;return a.add(o),a.name=n,Tf[n]?a:un(a)}var al=44;function Cf(n,t,e){let i=el(n,0,0,1),s=i.x1-i.x0,r=Math.min(e*.76/1.5,t*.86/Math.max(1,s/100)),o=r/100,a=(e-1.5*r)/2+r,l=el(n,t/2,a,o);return{fs:r,x:l.x0,base:a,top:a-r,mid:a-r/2,low:a+r/2,width:l.x1-l.x0,letters:l.letters.map(c=>[c.x0,c.x1]),strokes:l.strokes,owner:l.owner,pen:r*.115}}var wS={trace:{tolC:.2,tolP:.36,global:.2,nx:.12,ny:.08,scales:[1],ok:{skelDist:.14,inkDist:.2,letterDist:.2,letterCov:.85,letterPrec:.5,len:2.8}},free:{tolC:.22,tolP:.32,nx:.2,ny:.16,scales:[.85,1,1.15],carry:1,drift:.45,ownPlaced:!0,tieMargin:0,aspect:.3,ok:{skelDist:.15,inkDist:.15,letterDist:.3,letterCov:.8,letterPrec:.3,len:3}}};function Kh({word:n,mode:t,strokes:e,W:i,H:s,debug:r=!1}){let o=n.length,a=(T,S=0,x=new Array(o).fill(0))=>({ok:!1,score:S,letterScores:x,reason:T}),l=(e||[]).map(T=>T.pts||[]).filter(T=>T.length);if(!l.length)return a("empty");let c=Cf(n,i,s),h=t==="free",u=wS[h?"free":"trace"],d=1/0,f=1/0,p=-1/0,_=-1/0;for(let T of l)for(let[S,x]of T)S<d&&(d=S),S>p&&(p=S),x<f&&(f=x),x>_&&(_=x);let m=p-d,g=_-f,y,E;if(h){if(Math.max(m,g)<Math.min(i,s)*.08)return a("small");if(y=Pg(n,c,i,s,!0),E=RS(y,l,[d,f,p,_],u),!E)return a("shape")}else{if(Math.max(m,g)<c.fs*.25)return a("small");y=Pg(n,c,i,s,!1);let T=y.k;E=Dg(l.map(S=>S.map(([x,v])=>[x*T,v*T])))}let M=Lg(y,E,u,!0);return r?M.debug={tpl:y,ink:E}:delete M.pose,M}var Er=6,ES=Math.PI/Er;function Jh(n){return Math.round(n/ES)%Er}function Ig(n,t,e,i=0,s=t){i=Math.max(0,Math.floor(i)),s=Math.min(t,Math.ceil(s));let r=Math.max(1,s-i),o=[];for(let a=0;a<Er;a++)o.push(new Uint8Array(r*e));for(let[a,l,c]of n){let h=Math.round(a)-i,u=Math.round(l);if(h<0||u<0||h>=r||u>=e||c===-2)continue;let d=u*r+h;if(c<0){for(let p of o)p[d]=1;continue}let f=Jh(c);o[f][d]=1,o[(f+1)%Er][d]=1,o[(f+Er-1)%Er][d]=1}return{x0:i,w:r,h:e,f:o.map(a=>Ng(a,r,e))}}function Rf(n,t,e,i){let s=Math.round(t)-n.x0,r=Math.round(e);if(s<0||r<0||s>=n.w||r>=n.h)return 1e9;let o=r*n.w+s;if(i<0){let a=1e9;for(let l of n.f)l[o]<a&&(a=l[o]);return a}return n.f[Jh(i)][o]}function TS(n,t,e,i,s){i=Math.max(0,Math.floor(i)),s=Math.min(t,Math.ceil(s));let r=Math.max(1,s-i),o=new Uint8Array(r*e);for(let[a,l]of n){let c=Math.round(a)-i,h=Math.round(l);c>=0&&h>=0&&c<r&&h<e&&(o[h*r+c]=1)}return{x0:i,w:r,h:e,f:[Ng(o,r,e)]}}function AS(n,t){if(t===-2)return!1;if(n<0||t<0)return!0;let e=Math.abs(Jh(n)-Jh(t));return e<=1||e===Er-1}function Lg(n,t,e,i,s=!0){let{gw:r,gh:o,letters:a,u:l}=n,c=a.length,h=t.pts,u=e.tolC*l,d=e.tolP*l,f=.6*l,p=Ig(h,r,o),_=0,m=0;if(i&&e.global){let st=e.global*l,Tt=st/4,se=-1,Rt=0;for(let Dt=-st;Dt<=st+1e-6;Dt+=Tt)for(let zt=-st;zt<=st+1e-6;zt+=Tt){let $=0;for(let it of a)for(let pt=0;pt<it.pts.length;pt+=2){let[ct,Ht,yt]=it.pts[pt];Rf(p,ct+zt,Ht+Dt,yt)<=u&&$++}let ft=Math.abs(zt)+Math.abs(Dt);($>se||$===se&&ft<Rt)&&(se=$,Rt=ft,_=zt,m=Dt)}}let g=i?e.nx*l:0,y=i?e.ny*l:0,E=i?e.scales:[1],M=[],T=[],S=0;for(let st of a)S+=st.pts.length;let x=(st,Tt,se)=>{let Rt={hit:-1,dx:Tt,dy:se,s:1,cost:0},Dt=y/2||1;for(let zt of E)for(let $=se-y;$<=se+y+1e-6;$+=Dt){let ft=0;for(let[pt,ct,Ht]of st.pts)Rf(p,st.cx+(pt-st.cx)*zt+Tt,st.cy+(ct-st.cy)*zt+$,Ht)<=u&&ft++;let it=(y?Math.abs($-se)/y:0)+Math.abs(Math.log(zt))*3;(ft>Rt.hit||ft===Rt.hit&&it<Rt.cost)&&(Rt={hit:ft,dx:Tt,dy:$,s:zt,cost:it})}return Rt};{let st=_;for(let Tt=0;Tt<c;Tt++){let se=a[Tt],Rt=e.carry?Math.max(-e.drift*l,Math.min(e.drift*l,e.carry*st)):_;if(!se.pts.length){M.push(null),T.push(1);continue}let Dt=null,zt=g/4||1;for(let $=Rt-g;$<=Rt+g+1e-6;$+=zt){let ft=x(se,$,m);ft.cost+=g?Math.abs($-Rt)/g:0,(!Dt||ft.hit>Dt.hit||ft.hit===Dt.hit&&ft.cost<Dt.cost)&&(Dt=ft)}M.push(Dt),T.push(Dt.hit/se.pts.length),st=Dt.dx}}let v=(st,Tt,se,Rt,Dt=M[st],zt=a[st].F)=>{if(!Dt)return 1e9;let $=a[st];return Rf(zt,$.cx+(Tt-$.cx-Dt.dx)/Dt.s,$.cy+(se-$.cy-Dt.dy)/Dt.s,Rt)*Dt.s},L=0,R=0,D=new Array(c).fill(1),k=new Array(c).fill(0);if(s){let st=a.map((it,pt)=>M[pt]?e.ownPlaced?M[pt]:{dx:_,dy:m,s:1}:null),Tt=(e.tieMargin??.06)*l,se=a.map(()=>[]),Rt=a.map(()=>[0,0]),Dt=new Float32Array(h.length*c);h.forEach(([it,pt,ct],Ht)=>{let yt=!1,Xt=f;for(let ee=0;ee<c;ee++){Dt[Ht*c+ee]=Math.min(v(ee,it,pt,-1,st[ee],a[ee].PF),3*l);let pe=v(ee,it,pt,ct);pe<Xt&&(Xt=pe),pe<=d&&(yt=!0)}yt&&L++,R+=Xt});let zt=new Float64Array(c);for(let it=0;it<h.length;){let pt=it;for(;pt<h.length&&h[pt][3]===h[it][3];)pt++;zt.fill(0);for(let yt=it;yt<pt;yt++)for(let Xt=0;Xt<c;Xt++)zt[Xt]+=Dt[yt*c+Xt];let ct=0;for(let yt=1;yt<c;yt++)zt[yt]<zt[ct]&&(ct=yt);let Ht=pt-it;if(zt[ct]/Ht<=l){for(let yt=0;yt<c;yt++)if(zt[yt]/Ht<=zt[ct]/Ht+Tt)for(let Xt=it;Xt<pt;Xt++)se[yt].push(h[Xt]);Rt[ct][0]+=Ht;for(let yt=it;yt<pt;yt++)v(ct,h[yt][0],h[yt][1],h[yt][2])<=d&&Rt[ct][1]++}it=pt}let $=f*f,ft=u*u;for(let it=0;it<c;it++){D[it]=Rt[it][0]>=4?Rt[it][1]/Rt[it][0]:1;let pt=M[it];if(!pt)continue;let ct=a[it],Ht=se[it],yt=0,Xt=0;for(let[ee,pe,O]of ct.pts){let je=ct.cx+(ee-ct.cx)*pt.s+pt.dx,he=ct.cy+(pe-ct.cy)*pt.s+pt.dy,Ee=$;for(let[xt,Ye,Yt]of Ht){let Jt=xt-je,P=Ye-he,b=Jt*Jt+P*P;b<Ee&&AS(O,Yt)&&(Ee=b)}Ee<=ft&&yt++,Xt+=Math.sqrt(Ee)}T[it]=yt/ct.pts.length,k[it]=Xt/ct.pts.length/l}}else for(let[st,Tt,se]of h)for(let Rt=0;Rt<c;Rt++)if(v(Rt,st,Tt,se)<=d){L++;break}let C=0,N=0,F=0;a.forEach((st,Tt)=>{C+=st.pts.length,N+=T[Tt]*st.pts.length,F+=k[Tt]*st.pts.length});let H=N/Math.max(C,1),z=L/Math.max(h.length,1),Y=t.len/Math.max(S,1),W=F/Math.max(C,1),et=h.length?R/h.length/l:1,ot=e.ok,bt=a.map((st,Tt)=>Math.max(k[Tt]/ot.letterDist,ot.letterCov?ot.letterCov/Math.max(T[Tt],.001):0,ot.letterPrec?ot.letterPrec/Math.max(D[Tt],.001):0)),Wt=Math.max(W/ot.skelDist,et/ot.inkDist,Y/ot.len,...bt),J=st=>CS(1-.5*st),_t=J(Wt),mt=bt.filter(st=>st>1).length,Nt=null;return mt>c/2&&W>ot.skelDist?Nt="shape":k.some((st,Tt)=>st>ot.letterDist||ot.letterCov&&T[Tt]<ot.letterCov)?Nt="missing-letter":et>ot.inkDist||Y>ot.len||mt?Nt="messy":W>ot.skelDist&&(Nt="shape"),{ok:!Nt,score:_t,letterScores:bt.map(J),reason:Nt,coverage:H,precision:z,lenRatio:Y,skelDist:W,inkDist:et,letterDist:k,letterCov:T,letterPrec:D,pose:M}}function RS(n,t,e,i){let{sb:s}=n,r=s[2]-s[0],o=s[3]-s[1],a=(e[1]+e[3])/2,l=0,c=0;for(let f of t)for(let p=1;p<f.length;p++){let _=f[p][0]-f[p-1][0],m=f[p][1]-f[p-1][1],g=Math.hypot(_,m);if(g===0)continue;let y=Math.atan2(m>0?-_:_,Math.abs(m));Math.abs(y)<.6&&(l+=y*g,c+=g)}let h=c?Math.max(-.35,Math.min(.35,l/c)):0,u=Math.abs(h)>.05?[h,0]:[0],d=null;for(let f of u){let p=Math.tan(f),_=1/0,m=-1/0;for(let N of t)for(let[F,H]of N){let z=F+p*(H-a);z<_&&(_=z),z>m&&(m=z)}let g=Math.max(m-_,1),y=Math.max(e[3]-e[1],1),E=r/g,M=o/y,T=E/M;if(T<.4||T>2.5)continue;let S=Math.log(T),x=Math.max(-i.aspect,Math.min(i.aspect,S));if(x!==S){let N=Math.sqrt(E*M);E=N*Math.exp(x/2),M=N*Math.exp(-x/2)}let v=(_+m)/2,L=(s[0]+s[2])/2,R=(s[1]+s[3])/2,D=Dg(t.map(N=>N.map(([F,H])=>[L+(F+p*(H-a)-v)*E,R+(H-a)*M])));if(u.length===1)return D;let k=Lg(n,D,i,!1,!1),C=k.coverage+k.precision;(!d||C>d.v)&&(d={v:C,ink:D})}return d&&d.ink}var ll=new Map;function Pg(n,t,e,i,s){let r=s?`f|${n}`:`t|${n}|${e}|${i}`;if(ll.has(r))return ll.get(r);let o=al/t.fs,a=Math.round(al*.6),l=s?Math.ceil(t.width*o)+a*2:Math.ceil(e*o)+1,c=s?Math.ceil(al*1.5)+a*2:Math.ceil(i*o)+1,h=s?a-t.x*o:0,u=s?a-t.top*o:0,d=[...n].map((g,y)=>{let E=Math.min(...Ro[g].flatMap(v=>Vh(v).map(L=>L[0]))),M=new Set,T=[];for(let v of Ro[g]){let L=Vh(v,100/al);L.forEach(([R,D],k)=>{let C=h+(t.letters[y][0]+(R-E)*t.fs/100)*o,N=u+(t.base+(D-100)*t.fs/100)*o,F=Math.round(C)+","+Math.round(N);if(M.has(F))return;M.add(F);let H=L[Math.max(0,k-1)],z=L[Math.min(L.length-1,k+1)],Y=L.length<3?-1:Math.atan2(z[1]-H[1],z[0]-H[0]);if(L.length>=3){for(;Y<0;)Y+=Math.PI;for(;Y>=Math.PI;)Y-=Math.PI}T.push([C,N,Y])})}let S=T.map(v=>v[0]),x=v=>T.reduce((L,R)=>L+R[v],0)/T.length;return{pts:T,x0:Math.min(...S),x1:Math.max(...S),cx:x(0),cy:x(1)}}),f=d.flatMap(g=>g.pts),p=al/2;for(let g of d)g.F=Ig(g.pts,l,c,g.x0-1.6*p,g.x1+1.6*p),g.PF=TS(g.pts,l,c,g.x0-1.6*p,g.x1+1.6*p);let _=(g,y)=>g(...f.map(E=>E[y])),m={k:o,gw:l,gh:c,letters:d,sb:[_(Math.min,0),_(Math.min,1),_(Math.max,0),_(Math.max,1)],u:p};return ll.size>60&&ll.clear(),ll.set(r,m),m}function CS(n){return n<0?0:n>1?1:n}function Dg(n){let t=[],e=0,i=0;for(let s of n){let r=[s[0]];for(let h=1;h<s.length;h++){let[u,d]=r[r.length-1],[f,p]=s[h],_=Math.hypot(f-u,p-d);if(_<.35)continue;e+=_;let m=Math.ceil(_/.7);for(let g=1;g<=m;g++)r.push([u+(f-u)*g/m,d+(p-d)*g/m])}if(i++,r.length<3){for(let[h,u]of r)t.push([h,u,-2,i]);continue}let o=r.length,a=new Float32Array(o),l=new Float32Array(o);for(let h=1;h<o;h++){let u=Math.atan2(r[h][1]-r[h-1][1],r[h][0]-r[h-1][0]);a[h]=Math.cos(2*u),l[h]=Math.sin(2*u)}o>1&&(a[0]=a[1],l[0]=l[1]);let c=6;for(let h=0;h<o;h++){let u=0,d=0,f=0;for(let _=Math.max(0,h-c);_<=Math.min(o-1,h+c);_++)u+=a[_],d+=l[_],f++;u/=f,d/=f;let p;u*u+d*d<.3?p=-2:(p=.5*Math.atan2(d,u),p<0&&(p+=Math.PI),p>=Math.PI&&(p-=Math.PI)),h%13===12&&i++,t.push([r[h][0],r[h][1],p,i])}}return{pts:t,len:e}}function Ng(n,t,e){let s=new Float32Array(t*e);for(let o=0;o<s.length;o++)s[o]=n[o]?0:1e9;let r=Math.SQRT2;for(let o=0;o<e;o++)for(let a=0;a<t;a++){let l=o*t+a,c=s[l];a>0&&s[l-1]+1<c&&(c=s[l-1]+1),o>0&&(s[l-t]+1<c&&(c=s[l-t]+1),a>0&&s[l-t-1]+r<c&&(c=s[l-t-1]+r),a<t-1&&s[l-t+1]+r<c&&(c=s[l-t+1]+r)),s[l]=c}for(let o=e-1;o>=0;o--)for(let a=t-1;a>=0;a--){let l=o*t+a,c=s[l];a<t-1&&s[l+1]+1<c&&(c=s[l+1]+1),o<e-1&&(s[l+t]+1<c&&(c=s[l+t]+1),a<t-1&&s[l+t+1]+r<c&&(c=s[l+t+1]+r),a>0&&s[l+t-1]+r<c&&(c=s[l+t-1]+r)),s[l]=c}return s}function Ug(n){if(!("serviceWorker"in navigator)||!location.protocol.startsWith("http"))return()=>{};let t=navigator.serviceWorker,e=null,i=0,s=0,r=()=>{if(!(!s||!n())){try{if(+sessionStorage.getItem("writeme-tried")>=s)return;sessionStorage.setItem("writeme-tried",s)}catch{return}location.reload()}},o=()=>caches.keys().then(l=>{let c=Math.max(0,...l.map(h=>+(/^writeme-3d-v(\d+)$/.exec(h)||[])[1]||0));c>4&&(s=c,r())}).catch(()=>{}),a=()=>{r(),e&&!document.hidden&&Date.now()-i>1e4&&(i=Date.now(),e.update().catch(()=>{}))};return t.addEventListener("controllerchange",o),document.addEventListener("visibilitychange",a),addEventListener("pageshow",a),t.register("sw.js").then(l=>{e=l,l.active&&!l.installing&&!l.waiting&&o()}).catch(()=>{}),a}var Fg=navigator.userAgent.includes("EduSemaiHubApp"),PS=matchMedia("(pointer: coarse)").matches,ps=0,ul=!1,Pf=0,cl=null,hl=()=>!1,dl=!1,jh=!1,If=()=>history.state&&history.state.back||0;function Lf(){if(!(!cl||Fg||ul))if(hl())ps&&(ul=!0,history.go(-ps),clearTimeout(Pf),Pf=setTimeout(()=>{ul=!1,ps=If()},700));else for(;ps<8;)history.pushState({back:++ps},"")}function IS(){jh&&!document.fullscreenElement&&(jh=!1,document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{})),setTimeout(Lf,30)}function Og(){dl=!0,setTimeout(()=>{dl=!1},1500),document.exitFullscreen().catch(()=>{})}function Bg(n){if(cl=n.back,hl=n.first||hl,ps=If(),Fg){window.hubBack=()=>(cl(),!0);return}addEventListener("popstate",()=>{let t=ps;if(ps=If(),ul){ul=!1,clearTimeout(Pf);return}ps<t&&(cl(),hl()&&Lf())});for(let t of["pointerup","click","keydown"])addEventListener(t,e=>{e.isTrusted&&(e.target.closest&&e.target.closest("[data-leave]")&&(jh=!1),IS())},!0);document.addEventListener("fullscreenchange",()=>{if(document.fullscreenElement){dl=!1;return}if(dl||!PS){dl=!1;return}setTimeout(()=>{document.hidden||document.fullscreenElement||(jh=!0,cl(),hl()&&Lf())},150)})}var ms=window.parent!==window&&window.name==="all-games",ml=n=>window.parent.postMessage({allGames:n},"*"),fl=["../00-all-games/","../edusemaihub/"],Uf="",pl=null;location.protocol.startsWith("http")?/\/\d\d-[^/]*\/[^/]*$/.test(location.pathname)||fl.reverse():fl.pop();function zg(n){if(n>=fl.length)return;let t=new Image;t.onload=()=>{Uf=fl[n],pl&&pl()},t.onerror=()=>zg(n+1),t.src=fl[n]+"here.png"}ms||zg(0);var Df=!1,Hg=()=>{Df||(Df=!0,setTimeout(()=>{Df=!1},1500),ms?ml("home"):location.href=Uf+"index.html")};function Vg(n){pl=()=>{pl=null,n(Hg)},(ms||Uf)&&pl()}var kg='fill="none" stroke-linecap="round" stroke-linejoin="round"',LS=n=>`<path d="${n}" ${kg} stroke="#3a2413" stroke-width="19"/><path d="${n}" ${kg} stroke="#fffaf0" stroke-width="9"/>`,Gg=n=>`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="5" y="9" width="90" height="82" rx="15" fill="#4fa3c7" stroke="#3a2413" stroke-width="6"/>${LS(n)}</svg>`,DS=Gg("M46 54 L24 75 M24 57 V75 H43 M54 46 L76 25 M57 25 H76 V43"),NS=Gg("M22 77 L43 57 M25 57 H43 V75 M78 23 L57 43 M57 25 V43 H75"),tu=!!document.fullscreenElement,eu=ms||!!document.fullscreenEnabled,Qh=[],US=()=>{if(ms)return ml("screen");document.fullscreenElement?Og():document.documentElement.requestFullscreen().catch(()=>{})};function Ff(){Qh=Qh.filter(n=>n.fresh||n.b.isConnected);for(let n of Qh){let t=tu?n.small:n.big,e=n.b.querySelector("i");if(e&&(e.innerHTML=tu?NS:DS),n.b.setAttribute("aria-label",t.replace(/<[^>]+>/g," ")),n.b.hidden=!eu,n.b.style.display=eu?"":"none",n.names){let i=n.b.querySelector("."+n.names);i||(i=document.createElement("span"),i.className=n.names,n.b.append(i)),i.innerHTML=t}}}function Wg(n,{big:t="Full screen",small:e="Small screen",names:i=""}={}){if(!eu)return null;let s={b:n(US),big:t,small:e,names:i,fresh:!0};return Qh.push(s),Ff(),setTimeout(()=>{s.fresh=!1},1e3),s.b}document.addEventListener("fullscreenchange",()=>{ms||(tu=!!document.fullscreenElement,Ff())});addEventListener("message",n=>{if(!(!ms||n.source!==window.parent||!n.data)){if(n.data.allGames==="back"){ml("heard"),Nf()?Hg():Xg();return}n.data.allGames==="state"&&(tu=!!n.data.full,eu=!!n.data.can,Ff())}});var Nf=()=>!!document.querySelector(".layer.title");function Xg(){let n=[...document.querySelectorAll(".layer [data-back]"),...document.querySelectorAll(".layer .corner.l button")].find(t=>t.getClientRects().length&&!t.disabled);n&&n.click()}if(ms)for(let n of["pointerup","click","keydown"])addEventListener(n,t=>{t.isTrusted&&ml("touch")},!0);else Bg({back:()=>{Nf()||Xg()},first:Nf});ms&&ml("hello");var gl=[..."abcdefghijklmnopqrstuvwxyz"],Of={sh:"sh",ch:"ch",th:"th",ng:"ng",ck:"k",ll:"l",ee:"e-long",ea:"e-long",oa:"o-long",ai:"a-long",oi:"oi",or:"or",air:"air"},xl="cat hen dog pig rat bat bug cub pan pot cup mug jug tin bed mat rug mop bin tub tap fan hut bag pen pin pad map cap hat ten mum dad kid leg lip sun mud log rod net web nut yam bus van car jet".split(" "),FS=xl.map(n=>[...n].join(" ")).join(",")+",f r o g,c r a b,m i l k,d r u m,d u ck,s o ck,f i sh,sh e ll,ch i ck,m o th,r i ng,t r ee,b ee,l ea f,g oa t,b oa t,c or n,r ai n,c oi n,ch air",Bo=Object.fromEntries(FS.split(",").map(n=>{let t=n.trim().split(" ");return[t.join(""),t]})),li=Object.keys(Bo),qg=li.filter(n=>!xl.includes(n)),OS=[...gl,...Object.keys(Of)],Yg=n=>Bo[n].flatMap((t,e)=>[...t].map(()=>e));for(let n of li)for(let t of Bo[n])if(!OS.includes(t))throw new Error("no sound for "+t+" in "+n);var Se='stroke="#3a2413" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',Ze=(n,t="0 0 100 100")=>`<svg viewBox="${t}" aria-hidden="true">${n}</svg>`,BS=Array.from({length:126},(n,t)=>{let e=t/126*6.28318,i=41+3*Math.cos(e*21);return(t?"L":"M")+(50+Math.cos(e)*i).toFixed(1)+" "+(50+Math.sin(e)*i).toFixed(1)}).join("")+"Z",Xn={play:Ze('<g stroke-linejoin="round" stroke-linecap="round"><path d="M30 25 L72 50 L30 75 Z" fill="#3a2413" stroke="#3a2413" stroke-width="26"/><path d="M30 25 L72 50 L30 75 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="10"/></g>'),next:Ze('<g stroke-linejoin="round" stroke-linecap="round"><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#3a2413" stroke="#3a2413" stroke-width="20"/><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="5"/></g>'),again:Ze(`<path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#3a2413" stroke-width="21" stroke-linecap="round"/><path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#fffaf0" stroke-width="11" stroke-linecap="round"/><path d="M58 38 L88 40 L80 11 Z" fill="#fffaf0" ${Se}/>`),home:Ze(`<path d="M22 82 V46 H78 V82 Z" fill="#d9ad66" ${Se}/><path d="M42 82 V58 H58 V82" fill="#5b3a20" ${Se}/><path d="M8 51 L50 14 L92 51 L80 55 L50 32 L20 55 Z" fill="#fffaf0" ${Se}/>`),ear:Ze(`<path d="M27 45 C24 12 76 8 75 42 C74 60 60 60 59 76 C57 94 34 94 33 76" fill="#d59a6c" ${Se}/><path d="M39 46 C38 28 62 26 61 43 C60 54 49 53 50 64" fill="none" ${Se}/>`),full:Ze('<path d="M18 38 V18 H38 M62 18 H82 V38 M82 62 V82 H62 M38 82 H18 V62" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'),star:Ze(`<path d="M50 8 L62 37 L93 39 L69 59 L77 90 L50 73 L23 90 L31 59 L7 39 L38 37 Z" fill="var(--c,#ffc933)" ${Se}/>`),hand:Ze('<path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 Z" fill="#c98a5c" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 C34 16 34 14 36 12 Z" fill="#c98a5c" stroke="#3a2413" stroke-width="4.5" stroke-linejoin="round"/>'),music:Ze(`<path d="M36 72 V22 L80 13 V62" fill="none" stroke="#3a2413" stroke-width="19" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="25" cy="73" rx="15" ry="12" fill="#fffaf0" ${Se}/><ellipse cx="69" cy="63" rx="15" ry="12" fill="#fffaf0" ${Se}/><path d="M36 72 V22 L80 13 V62" fill="none" stroke="#fffaf0" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`),nomusic:Ze('<g opacity=".55"><path d="M36 72 V22 L80 13 V62" fill="none" stroke="#3a2413" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="25" cy="73" rx="15" ry="12" fill="#3a2413"/><ellipse cx="69" cy="63" rx="15" ry="12" fill="#3a2413"/></g><path d="M14 14 L86 86" stroke="#3a2413" stroke-width="19" stroke-linecap="round"/><path d="M14 14 L86 86" stroke="#e4574a" stroke-width="10" stroke-linecap="round"/>'),ok:Ze('<path d="M18 54 L40 76 L82 26" fill="none" stroke="#3a2413" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 54 L40 76 L82 26" fill="none" stroke="#fffaf0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'),back:Ze(`<path d="M86 38 H50 V18 L12 50 L50 82 V62 H86 Z" fill="#fffaf0" ${Se}/>`),speak:Ze(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fffaf0" ${Se}/><path d="M64 36 Q74 50 64 64 M76 25 Q94 50 76 75" fill="none" stroke="#3a2413" stroke-width="15" stroke-linecap="round"/><path d="M64 36 Q74 50 64 64 M76 25 Q94 50 76 75" fill="none" stroke="#fffaf0" stroke-width="7" stroke-linecap="round"/>`),wipe:Ze(`<path d="M14 40 L62 14 L88 56 L40 84 Z" fill="#f4cf5a" ${Se}/><path d="M14 40 L40 84 L34 90 L8 48 Z" fill="#d98a3c" ${Se}/><path d="M52 92 H92 M70 78 H94" stroke="#3a2413" stroke-width="6" stroke-linecap="round"/><circle cx="42" cy="44" r="4" fill="#b9892c"/><circle cx="60" cy="36" r="4" fill="#b9892c"/><circle cx="56" cy="56" r="4" fill="#b9892c"/>`),box:Ze(`<g transform="rotate(-16 30 60)"><rect x="14" y="16" width="34" height="50" rx="5" fill="#5aa748" ${Se}/><rect x="21" y="23" width="20" height="30" rx="2" fill="#fff6df"/></g><g transform="rotate(16 70 60)"><rect x="52" y="16" width="34" height="50" rx="5" fill="#3f88c5" ${Se}/><rect x="59" y="23" width="20" height="30" rx="2" fill="#fff6df"/></g><rect x="32" y="6" width="36" height="56" rx="5" fill="#ec8a34" ${Se}/><rect x="39" y="13" width="22" height="32" rx="2" fill="#fff6df"/><path d="M50 18 L53 25 L60 26 L55 31 L56 38 L50 34.500 L44 38 L45 31 L40 26 L47 25 Z" fill="#ffc933" stroke="#3a2413" stroke-width="2" stroke-linejoin="round"/><path d="M11 54 H89 L85 94 H15 Z" fill="#b9783f" ${Se}/><path d="M15 75 H85" stroke="#8a5527" stroke-width="4"/><rect x="5" y="47" width="90" height="13" rx="5" fill="#e0ab68" ${Se}/>`),pack:Ze(`<path d="M18 34 L26 12 H74 L82 34 Z" fill="#e0ab68" ${Se}/><rect x="14" y="32" width="72" height="60" rx="9" fill="var(--c,#7cc05c)" ${Se}/><path d="M32 34 V90 M50 34 V90 M68 34 V90 M16 52 H84 M16 72 H84" stroke="var(--d,#4f8f38)" stroke-width="5"/><path d="M26 33 H74" stroke="#3a2413" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="62" r="17" fill="#fff6df" ${Se}/><path d="M50 51 L53.500 58 L61 59 L55.500 64 L57 72 L50 68 L43 72 L44.500 64 L39 59 L46.500 58 Z" fill="#ffc933"/>`),help:Ze(`<path d="M16 62 C16 30 34 12 48 22 C62 32 40 62 58 62 C68 62 74 48 84 34" fill="none" stroke="#3a2413" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 14"/><circle cx="16" cy="62" r="8" fill="#7fe06a" ${Se}/><g transform="translate(42 36) scale(.62)"><path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 C34 16 34 14 36 12 Z" fill="#c98a5c" stroke="#3a2413" stroke-width="7" stroke-linejoin="round"/></g>`),mix:Ze(`<rect x="20" y="24" width="30" height="46" rx="5" fill="#5aa748" ${Se} transform="rotate(-12 35 47)"/><rect x="46" y="22" width="32" height="48" rx="5" fill="#fff6df" ${Se} transform="rotate(8 62 46)"/><path d="M12 82 H78" stroke="#3a2413" stroke-width="15" stroke-linecap="round"/><path d="M12 82 H78" stroke="#fffaf0" stroke-width="6" stroke-linecap="round"/><path d="M74 70 L94 82 L74 94 Z" fill="#fffaf0" ${Se}/>`),all:Ze(`<rect x="8" y="30" width="28" height="42" rx="5" fill="#5aa748" ${Se} transform="rotate(-18 22 51)"/><rect x="62" y="30" width="28" height="42" rx="5" fill="#3f88c5" ${Se} transform="rotate(18 76 51)"/><rect x="22" y="18" width="28" height="46" rx="5" fill="#d9503c" ${Se} transform="rotate(-6 36 41)"/><rect x="48" y="18" width="28" height="46" rx="5" fill="#ffc933" ${Se} transform="rotate(6 62 41)"/><path d="M12 84 H78" stroke="#3a2413" stroke-width="15" stroke-linecap="round"/><path d="M12 84 H78" stroke="#fffaf0" stroke-width="6" stroke-linecap="round"/><path d="M74 72 L94 84 L74 96 Z" fill="#fffaf0" ${Se}/>`),plus:Ze('<path d="M50 18 V82 M18 50 H82" stroke="#3a2413" stroke-width="27" stroke-linecap="round"/><path d="M50 18 V82 M18 50 H82" stroke="#fffaf0" stroke-width="15" stroke-linecap="round"/>'),bin:Ze(`<path d="M24 34 H76 L71 90 H29 Z" fill="#b9c4c9" ${Se}/><path d="M16 30 H84" stroke="#3a2413" stroke-width="12" stroke-linecap="round"/><path d="M38 24 V12 H62 V24" fill="none" ${Se}/><path d="M42 46 V78 M58 46 V78" ${Se}/>`),no:Ze('<path d="M24 24 L76 76 M76 24 L24 76" stroke="#3a2413" stroke-width="27" stroke-linecap="round"/><path d="M24 24 L76 76 M76 24 L24 76" stroke="#fffaf0" stroke-width="15" stroke-linecap="round"/>'),cap:Ze(`<path d="${BS}" fill="#d9503c" ${Se}/><circle cx="50" cy="50" r="27" fill="none" stroke="#fffaf0" stroke-width="4"/><path d="M50 32 L55 45 L69 45 L58 54 L62 67 L50 59 L38 67 L42 54 L31 45 L45 45 Z" fill="#fffaf0"/>`)};var Bf=["frog","cub","cat","bat","bee","moth","crab","fish","duck","chick","goat","bug"],yl=["#9ad873","#86cdf2","#ffd058","#ff9f8c","#c6a6f0","#f7f0dc"],_l=[2,3,4],$g=["","Silver","Gold","Legendary"],kS=5,ko=[{id:"small",name:"Small",price:5,cards:3,hard:.15,sure:0,fresh:0,colour:["#7cc05c","#4f8f38"]},{id:"big",name:"Big",price:15,cards:5,hard:.35,sure:1,fresh:1,colour:["#5fa9de","#2f73ad"]},{id:"super",name:"Super",price:30,cards:5,hard:.6,sure:2,fresh:3,colour:["#a984dd","#7149ad"]}],zS=n=>n[Math.random()*n.length|0],Zg=n=>{n=[...n];for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n};function nu(n,t){let e={};return Zg(xl.filter(i=>i.length===3)).slice(0,kS).forEach(i=>{e[i]={lv:0,n:0}}),{face:n,colour:t,caps:0,cards:e}}function Jg(n){return(Array.isArray(n)?n:[]).filter(t=>t&&Bf.includes(t.face)).map(t=>{let e={};for(let s of li){let r=t.cards&&t.cards[s];r&&(e[s]={lv:Math.max(0,Math.min(3,r.lv|0)),n:Math.max(0,r.n|0)})}let i={face:t.face,colour:Math.max(0,t.colour|0)%yl.length,caps:Math.max(0,t.caps|0),cards:e};return Object.keys(e).length||(i.cards=nu(t.face,0).cards),i})}function HS(n,t){let e=n.cards[t];return e?e.lv>=3?(n.caps+=1,{word:t,kind:"cap",lv:3,n:0}):(e.n++,e.n>=_l[e.lv]?(e.n=0,e.lv++,{word:t,kind:"up",lv:e.lv,n:0}):{word:t,kind:"copy",lv:e.lv,n:e.n,of:_l[e.lv]}):(n.cards[t]={lv:0,n:0},{word:t,kind:"new",lv:0,n:0})}function Kg(n,t){if(n.caps<t.price)return null;n.caps-=t.price;let e=[];for(let i=0;i<t.cards;i++){let s=i<t.sure||Math.random()<t.hard,r=e.map(h=>h.word),o=s?qg:xl,a=h=>h.filter(u=>!n.cards[u]),l=i<t.fresh,c=a(o);if(!c.length&&l&&(c=a(li)),!c.length||!l&&Math.random()>.6){let h=o.filter(d=>n.cards[d]&&!r.includes(d)),u=h.filter(d=>n.cards[d].lv<3);h.length?c=u.length?u:h:c.length||(c=o)}e.push(HS(n,zS(c)))}return Zg(e)}var $f={};Hx($f,{blend:()=>Yf,debug:()=>qS,fx:()=>Gt,hush:()=>Tr,isMuted:()=>WS,musicOff:()=>ou,mute:()=>GS,setMusic:()=>au,sound:()=>Ml,start:()=>vl,word:()=>Yi});var xe,zo,Hs,Qg,Vf,Gf=!1,Wf=null,kf=null,qi={ph:{},w:{}},Hf=[],VS=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e.buffer},zf=n=>new Promise((t,e)=>xe.decodeAudioData(VS(n),t,e));function jg(n,t){let e=n.getChannelData(0),i=n.sampleRate,s=Math.max(1,i*.005|0),r=0;for(let f=0;f<e.length;f++)r=Math.max(r,Math.abs(e[f]));let o=f=>{let p=0;for(let _=f;_<f+s&&_<e.length;_++)p=Math.max(p,Math.abs(e[_]));return p>r*(t?.03:.012)},a=0,l=e.length-s;for(;a<l&&!o(a);)a+=s;for(;l>a&&!o(l);)l-=s;a=Math.max(0,a-i*.01|0),l=Math.min(e.length,l+i*.03|0);let c=xe.createBuffer(1,Math.max(1,l-a),i),h=c.getChannelData(0),u=r?Math.min(.85/r,t?5:1.5):1,d=i*.006;for(let f=0;f<h.length;f++)h[f]=e[a+f]*u*Math.min(1,f/d,(h.length-1-f)/(d*3));return c}function vl(n){if(kf)return xe.state!=="running"&&xe.resume(),kf;xe=new(window.AudioContext||window.webkitAudioContext),xe.resume();let t=(s,r)=>{let o=xe.createGain();return o.gain.value=s,o.connect(r),o};zo=t(Gf?0:1,xe.destination),Hs=t(1e-4,zo),Qg=t(.88,zo),Vf=t(.5,zo);let e=window.FT_SOUNDS,i=[];for(let s in e.ph)i.push(zf(e.ph[s]).then(r=>{qi.ph[s]=jg(r,e.own.ph.includes(s))}));for(let s in e.w)i.push(zf(e.w[s]).then(r=>{qi.w[s]=e.own.w.includes(s)?jg(r,!0):r}));return n||zf(e.music.d).then(s=>{qi.music=s;let r=Wf=xe.createBufferSource();r.buffer=s,r.loop=!0,r.loopStart=e.music.start,r.loopEnd=e.music.start+e.music.len,r.connect(Hs),r.start(0,r.loopStart),Hs.gain.setTargetAtTime(ru?1e-4:su,xe.currentTime,1.2)}).catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden?xe.suspend():xe.resume()}),kf=Promise.all(i)}var su=.34;function Xf(n){if(!Wf||ru)return;let t=xe.currentTime,e=Hs.gain;e.cancelScheduledValues(t),e.setTargetAtTime(su*.16,t,.05),e.setTargetAtTime(su,t+n+.35,.5)}function Tr(){if(!xe)return;let n=xe.currentTime;Hf.forEach(({s:t,g:e})=>{try{e.gain.setTargetAtTime(0,n,.006),t.stop(n+.04)}catch{}}),Hf=[]}function qf(n,t=0){if(!n)return 0;let e=xe.createBufferSource(),i=xe.createGain();return e.buffer=n,e.connect(i),i.connect(Qg),e.start(xe.currentTime+t),Hf.push({s:e,g:i}),n.duration}function Ml(n){if(!xe)return 0;Tr();let t=qf(qi.ph[n]);return Xf(t),t}function Yi(n){if(!xe)return 0;Tr();let t=qf(qi.w[n],.05);return Xf(t),t}function Yf(n){if(!xe)return{steps:[],total:0};Tr();let t=[],e=.05;for(let[i,s]of n.entries()){let r=qf(qi.ph[s],e);t.push({i,at:e,len:r}),e+=r+.02}return e+=.3,Xf(e),{steps:t,total:e}}function GS(n){Gf=n,zo&&zo.gain.setTargetAtTime(n?0:1,xe.currentTime,.03)}var WS=()=>Gf,ru=!1,ou=()=>ru;function au(n){ru=!n,Wf&&(Hs.gain.cancelScheduledValues(xe.currentTime),Hs.gain.setTargetAtTime(n?su:1e-4,xe.currentTime,.2))}function tn(n,t,e,i,{type:s="sine",to:r=n,mod:o=0}={}){let a=xe.currentTime+t,l=xe.createOscillator(),c=xe.createGain();l.type=s,l.frequency.setValueAtTime(n,a),l.frequency.exponentialRampToValueAtTime(r,a+e),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+.008),c.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c),c.connect(Vf),l.start(a),l.stop(a+e+.02),o&&tn(n*2.76,t,e*.35,i*.3)}var iu;function sn(n,t,e,i,s){if(!iu){iu=xe.createBuffer(1,xe.sampleRate,xe.sampleRate);let c=iu.getChannelData(0);for(let h=0;h<c.length;h++)c[h]=Math.random()*2-1}let r=xe.currentTime+n,o=xe.createBufferSource(),a=xe.createBiquadFilter(),l=xe.createGain();o.buffer=iu,o.loop=!0,a.type="bandpass",a.Q.value=.8,a.frequency.setValueAtTime(i,r),a.frequency.exponentialRampToValueAtTime(s,r+t),l.gain.setValueAtTime(e,r),l.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(a),a.connect(l),l.connect(Vf),o.start(r),o.stop(r+t)}var XS={tap:()=>tn(392,0,.14,.4,{mod:1}),splash:()=>{sn(0,.35,.45,1800,500),tn(420,.02,.12,.2,{to:900}),tn(520,.13,.1,.14,{to:1150})},small:()=>{sn(0,.16,.2,1500,800),tn(600,0,.08,.14,{to:1100})},in:()=>{sn(0,.25,.3,900,400),[294,370].forEach((n,t)=>tn(n,.1+t*.08,.25,.4,{mod:1}))},yes:()=>[587,740,880,1175].forEach((n,t)=>tn(n,t*.09,.4,.34,{mod:1})),no:()=>{tn(294,0,.2,.3,{mod:1}),tn(247,.15,.28,.3,{mod:1})},star:()=>[880,1175,1480].forEach((n,t)=>tn(n,t*.06,.4,.26,{mod:1})),chalk:()=>sn(0,.11,.05,2600,2e3),pick:()=>{tn(430,0,.05,.3,{to:520}),sn(0,.04,.2,1500,1e3)},tick:()=>{tn(620,0,.035,.22,{to:560}),sn(0,.02,.14,2200,1500)},block:()=>{tn(205,0,.12,.75,{to:120}),tn(510,0,.05,.3,{to:420}),sn(0,.035,.5,1300,500)},clap:()=>{sn(0,.07,.6,1500,900),sn(.006,.05,.35,2600,1700)},cap:()=>{tn(1750,0,.16,.16,{mod:1}),tn(2430,.02,.2,.1)},card:()=>sn(0,.16,.16,1400,3e3),open:()=>{sn(0,.2,.42,1100,3400),[523,784].forEach((n,t)=>tn(n,.12+t*.1,.3,.3,{mod:1}))},flip:()=>{sn(0,.09,.4,1e3,2600),sn(.13,.12,.34,2600,1200)},fresh:()=>[784,988,1319].forEach((n,t)=>tn(n,t*.07,.3,.26,{mod:1})),copy:()=>tn(659,0,.2,.24,{mod:1}),level:()=>{[523,659,784,1047].forEach((n,t)=>tn(n,t*.08,.36,.3,{mod:1})),sn(.24,.3,.08,3e3,5e3)},lid:()=>{tn(170,0,.22,.3,{to:230}),sn(0,.3,.12,500,900)},wipe:()=>{sn(0,.22,.12,900,1500),sn(.2,.22,.1,1500,900)},wave:()=>{sn(0,1.7,.02,300,900),sn(.35,1.9,.34,900,420),sn(1.5,2.2,.16,2200,700)},win:()=>[[294,0],[370,.14],[440,.28],[587,.42],[440,.62],[587,.76],[740,.76],[880,.76]].forEach(([n,t])=>tn(n,t,.6,.32,{mod:1}))};function Gt(n){xe&&xe.state==="running"&&XS[n]()}var qS=()=>({state:xe&&xe.state,ph:Object.fromEntries(Object.entries(qi.ph).map(([n,t])=>[n,+t.duration.toFixed(2)])),w:Object.keys(qi.w).length,music:qi.music&&qi.music.duration,musicGain:Hs&&Hs.gain.value});var mu=location.search==="?test",ox=(n,t)=>{if(mu)return t;try{return JSON.parse(localStorage.getItem("writeme3d-"+n))??t}catch{return t}},ax=(n,t)=>{if(!mu)try{localStorage.setItem("writeme3d-"+n,JSON.stringify(t))}catch{}},Ci=Jg(ox("players",[])),c0={},De=null,wl=()=>{if(ax("players",Ci),De)for(let n of li)c0[n]=De.cards[n]?De.cards[n].lv:0};mu&&(De=nu("frog",0),De.cards={mat:{lv:0,n:1},fish:{lv:0,n:0},cat:{lv:1,n:2},sun:{lv:2,n:3},hut:{lv:3,n:0}},Ci.push(De),wl());au(ox("music",!0)!==!1);var ys=(n,t=document)=>t.querySelector(n),lx=ys("#ui");function ve(n,t="",e="",i=lx){let s=document.createElement(n);return s.className=t,s.innerHTML=e,i&&i.append(s),s}function Je(n,t,e,i,s,r=e){let o=ve("button",n,(t?`<i>${Xn[t]}</i>`:"")+(e?`<span>${e}</span>`:""),i);return o.setAttribute("aria-label",r),o.addEventListener("click",a=>{o.isConnected&&(vl(),Ms=0,s(a,o))}),o}var hi=null;function ui(n){return hi&&hi.remove(),hi=ve("div","layer "+n),lx.prepend(hi),hi}var Ar=ys("#view"),Ai=new ja({canvas:Ar,antialias:!0,powerPreference:"high-performance"});Ai.shadowMap.enabled=!0;Ai.shadowMap.type=dr;var bl=Math.min(devicePixelRatio||1,2),cx=36,vn=new oo,Le=new An(cx,1,.5,160),hx=jm(vn),gu=Mg(vn),Ei=xg(),gs=new ce,ni=Mr({});gs.add(ni);vn.add(gs,Ei);Ei.visible=!1;var bn=0,Ir=[],Ms=0,be=(n,t)=>{let e={end:bn+n,fn:t};return Ir.push(e),e},$S={io:n=>n*n*(3-2*n),out:n=>1-(1-n)**3,line:n=>n,in:n=>n*n,pop:n=>n<1?1-Math.cos(n*7.5)*Math.exp(-n*4.6):1},Pe=(n,t,e,i="io")=>{let s={start:bn,end:bn+n,sec:n,step:t,fn:e,ease:$S[i]};return Ir.push(s),t(0),s},xu=n=>{Ir=Ir.filter(t=>t!==n)};function ZS(){for(let n of Ir.slice())Ir.includes(n)&&(n.step&&n.step(n.ease(jn((bn-n.start)/n.sec))),bn>=n.end&&(xu(n),n.fn&&n.fn()))}var Ae=!1,Ce="title",Ln=null,Zt=null,Fe=null,tx={wide:{w:12.9,h:8.5,t:[0,0,0],card:[-4.75,-1.45,2],hear:[0,.84],strip:[1.45,-3.05],pitch:1.3,tray:[1.45,.78],cols:7,cell:1.27,block:1.13,slate:[1.45,.15,9,4.1],spot:[-4.75,2.8,2.7],hand:1.12,rest:[6.75,2.3],boxAt:[9.4,-4.2]},tall:{w:6.7,h:12.4,t:[0,0,0],card:[-2.15,-3.72,1.7],hear:[.88,.2],strip:[0,-1.85],pitch:1.1,tray:[0,1.95],cols:6,cell:1.03,block:.93,slate:[0,1.25,5.9,4.3],spot:[1.5,-3.45,2.2],hand:.86,rest:[1.9,5.5],boxAt:[7.5,-6]}},qe=()=>Ae?tx.tall:tx.wide,lu={wide:{seat:[2,-1.5,2.7],box:[5.1,-1.9]},tall:{seat:[-.3,-1.15,2.45],box:[2.05,-3.6]}},_s=(cs.x0+cs.x1)/2;lu.room={seat:[_s,.3,2.3],box:[_s+2.75,-.05]};var Sl=()=>Ae?Ce==="title"?lu.tall:lu.room:lu.wide,Rr=.52,JS={title:()=>Ae?{t:[0,.6,Le.aspect>.5?-1.85:-2.3],a:.95,w:7.4,h:12.5}:{t:[0,1,-.35],a:1,w:12.4,h:8.3},room:()=>Ae?{t:[_s,1.2,-2.1],a:1.08,w:8.2,h:12}:{t:[.1,2.3,-2.2],a:1.14,w:13,h:9.4},shop:()=>({t:[_s,Ae?3:3.45,cs.z],a:1.42,w:4.7,h:5.9}),box:()=>{let[n,t]=Sl().box,{W:e,D:i}=Fe.userData;return{t:[n,.35,t-(Ae?.25:.3)],a:.5,w:(e+1.1)*Rr,h:(i+(Ae?3.4:2.3))*Rr}},pack:()=>Ae?{t:[0,0,0],a:.002,w:6.7,h:11.4,fov:10}:{t:[0,0,0],a:.002,w:11.8,h:7.2,fov:10},play:()=>{let n=qe();return{t:n.t,a:.002,w:n.w,h:n.h,fov:10}}};function KS(){let n=JS[Ce]();return{t:new I(...n.t),a:n.a,s:Math.max(n.h/2,n.w/2/Le.aspect),f:n.fov||cx}}function _u(n,t){let e=KS();if(!Ln||t)Ln=e;else{let s=1-Math.exp(-n*3.6);Ln.t.lerp(e.t,s),Ln.a+=(e.a-Ln.a)*s,Ln.s+=(e.s-Ln.s)*s,Ln.f+=(e.f-Ln.f)*s}Le.fov!==Ln.f&&(Le.fov=Ln.f,Le.updateProjectionMatrix());let i=Ln.s/Math.tan(Le.fov*Math.PI/360);Le.position.set(0,Math.cos(Ln.a),Math.sin(Ln.a)).multiplyScalar(i).add(Ln.t),Le.lookAt(Ln.t),Le.updateMatrixWorld()}function ux(){let n=innerWidth,t=innerHeight,e=Ae;Ai.setPixelRatio(bl),Ai.setSize(n,t,!1),Le.aspect=n/t,Ae=Le.aspect<1,Le.updateProjectionMatrix(),(!Fe||e!==Ae)&&aw(),Zt&&Rx(),Vn&&dw(!0),yu(!0),_u(0,!0),Ce==="box"&&e!==Ae&&$s(!0)}var Zf=new I,Gs=new I,ei=(n,t,e)=>(Zf.set(n,t,e).project(Le),[(Zf.x+1)/2*innerWidth,(1-Zf.y)/2*innerHeight]);function yu(n,t=0){let e=Sl().seat,i=n?1:1-Math.exp(-t*5);gs.position.x+=(tw()-gs.position.x)*i,gs.position.y=.03,gs.visible=vu>.02&&Ce!=="shop",gs.position.z+=(e[1]-gs.position.z)*i,fx(i),ni.scale.setScalar(e[2]),ni.position.y=-.27*e[2],ni.rotation.y=.12;let s=Ce==="play"||Ce==="pack"?qe().boxAt:Sl().box;Fe.position.x+=(s[0]-Fe.position.x)*i,Fe.position.z+=(s[1]-Fe.position.z)*i,jS(n?1:t)}var Ws={to:null},xs=_g();vn.add(xs);xs.visible=!1;function jS(n){if(!Zt||Ce!=="play"){Ei.visible=!1;return}let e=qe(),i=Gs.set(e.rest[0]+1.5,.3,e.rest[1]+5);Ws.to&&!Ei.visible&&(Ei.visible=!0,Ei.position.copy(i),Ei.scale.setScalar(e.hand)),Ei.visible&&(Ei.position.lerp(Ws.to||i,1-Math.exp(-n*(Ws.to?30:6))),!Ws.to&&Ei.position.distanceTo(i)<.4&&(Ei.visible=!1))}function QS(){let n=qe(),t=n.slate[0],e=n.slate[1]+n.slate[3]/2-.1,i=xs.userData;xs.scale.setScalar(n.hand*1.15),xs.visible=!0,i.open(1),Pe(.3,s=>xs.position.set(t,1.2,e+(1-s)*5),null,"out");for(let s=0;s<5;s++)be(.3+s*.24,()=>{Pe(.09,r=>i.open(1-r),()=>{Gt("clap"),Pe(.13,r=>i.open(r),null,"out")},"in")});be(1.6,()=>Pe(.35,s=>xs.position.set(t,1.2,e+s*6),()=>{xs.visible=!1},"in"))}var rn=new ce;vn.add(rn);var vu=1;{let n=vf(3.3,2.1,150),{c:t,tex:e}=n.userData,i=t.getContext("2d");Mf(i,t.width,t.height),ag(i,"abc",t.width/2,226,1.45,11,"#fbf7ea"),e.needsUpdate=!0,n.position.set(-.15,.04,1.15),n.rotation.x=.1,rn.add(n),n.position.y=.15,rn.slate=n;let s=Km(.95,.85);rn.add(s),rn.basket=s;let r=new ce;rn.add(r),rn.inside=r,[["m",-.35,.2,.3],["s",.3,.25,-.4],["o",0,-.35,.8],["t",.05,.1,1.9]].forEach(([o,a,l,c],h)=>{let u=sl(o);u.scale.setScalar(.52),u.position.set(a,.5+(h===3?.3:0),l),u.rotation.set(.3-h*.2,c,.25*(h-1.5)),r.add(u)}),rn.loose=[["a",.25],["p",-.4],["e",.6],["n",-.2]].map(([o,a])=>{let l=sl(o);return l.scale.setScalar(.62),l.rotation.y=a,rn.add(l),l})}var dx=()=>!Ae&&Ce!=="title",tw=()=>dx()?.25:Sl().seat[0];function fx(n=1){let t=(a,l,c)=>{a.position.x+=(l-a.position.x)*n,a.position.z+=(c-a.position.z)*n},e=dx(),i=Ae&&Ce!=="title",s=_s;t(rn.slate,i?s:Ae?-.15:e?.3:2.05,i?4.3:Ae?1.1:1.15);let r=i?[s-2.75,.3]:Ae?[-2.2,-2.9]:e?[-4.5,-1.5]:[.1,-1.9],o=i?[[s-2.95,4.2],[s-2.3,5.3],[s+2.3,4.3],[s+2.9,5.3]]:Ae?[[-2.55,.9],[2,.2],[2.35,1.6],[-2.1,2.5]]:e?[[-2.55,.35],[-2.1,1.75],[2.75,.6],[2.65,1.9]]:[[-.35,.75],[-.05,1.95],[4.3,.7],[4.85,1.75]];rn.basket.position.y=.03,t(rn.basket,...r),rn.inside.position.copy(rn.basket.position),rn.loose.forEach((a,l)=>{a.position.y=.03,t(a,...o[l])})}var Jf={},pn=null;function Mu(n){if(Jf[n])return Jf[n];if(!pn){pn=new ja({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),pn.setSize(320,320,!1),pn.sc=new oo,pn.sc.add(new hr(16775406,12623984,2.1));let r=new ur(16773336,2);r.position.set(-3,6,7),pn.sc.add(r),pn.cam=new An(20,1,.5,30)}let t=Af(n);pn.sc.add(t);let e=new Rn().setFromObject(t).getCenter(new I),i=new Rn().setFromObject(t).getSize(new I);pn.cam.position.set(e.x,e.y+.55,e.z+3.15*Math.max(i.x,i.y)+i.z/2),pn.cam.lookAt(e),pn.render(pn.sc,pn.cam);let s=document.createElement("canvas");return s.width=s.height=320,s.getContext("2d").drawImage(pn.domElement,0,0),pn.sc.remove(t),Jf[n]=s}var Xo=()=>{pn&&(pn.dispose(),pn.forceContextLoss(),pn=null)},Vs=ve("div","say"),Kf=ve("div","hand",Xn.hand);Vs.setAttribute("role","status");var hu=!1,px=0,e0=null;function mn(n,t=4,e=ni){e0=e,hu=!!n,px=bn+t,Vs.classList.toggle("on",hu),n&&(Vs.innerHTML=n)}var n0=null,mx=0,Ke=(n,t=3)=>{n0=n,mx=t,Ms=0},qs=n=>()=>{if(!n.isConnected)return null;let t=n.getBoundingClientRect();return[t.left+t.width*.62,t.top+t.height*.62]},qo=(n,t=.4)=>()=>(n.getWorldPosition(Gs),ei(Gs.x,Gs.y+t,Gs.z+.1));function ew(){let n=e0.userData.head.localToWorld(new I(0,.3,0)),t=ei(n.x,n.y,n.z),e=innerHeight/2/Math.tan(Le.fov*Math.PI/360)/Le.position.distanceTo(n)*e0.scale.x*.42;return[t[0],t[1],e]}function nw(){if(hu&&bn>px&&mn(null),hu){let[t,e,i]=ew(),s=Vs.offsetWidth,r=Vs.offsetHeight,o,a;if(Vs.classList.toggle("plain",Ce==="play"),Ce==="play"){let[l,c]=qe().spot,h=Zt.big?1.35:0,u=ei(l,.1,c-h);o=jn(u[0]-s/2,8,innerWidth-s-8),a=u[1]-r/2}else o=jn(t-s/2,8,innerWidth-s-8),a=Math.max(8,e-i-r-14),Vs.style.setProperty("--tail",jn((t-o)/s*100,14,86)+"%");Vs.style.transform=`translate(${o|0}px,${a|0}px)`}for(let[t,e]of h0){let i=e();t.style.transform=`translate(${jn(i[0]-t.offsetWidth/2,6,innerWidth-t.offsetWidth-6)|0}px,${jn(i[1],6,innerHeight-t.offsetHeight-10)|0}px)`}if(rw(),Vn)for(let[t,e]of Vn.tags){let i=ei(e.position.x,.2,e.position.z+e.scale.x*.8);t.style.transform=`translate(${jn(i[0]-t.offsetWidth/2,4,innerWidth-t.offsetWidth-4)|0}px,${i[1]-t.offsetHeight*.35|0}px)`}if(Zt&&Zt.hear.isConnected){let[t,e,i]=qe().card,s=qe().hear,r=ei(t+s[0]*i,.1,e+s[1]*i*Lo),o=Zt.hear.offsetWidth/2,a=ei(t+i/2,.1,e+i*Lo/2);Zt.hear.style.transform=`translate(${Math.max(4,r[0]-o,Ae?a[0]+8:0)}px,${Ae?r[1]-o:Math.max(r[1]-o,a[1]+10)}px)`}let n=n0&&Ms>mx&&!(Zt&&Zt.hold)?n0():null;if(Kf.classList.toggle("on",!!n),n){let t=Math.abs(Math.sin(bn*3.4));Kf.style.transform=`translate(${n[0]-Kf.offsetWidth*.4+t*7}px,${n[1]-6+t*12}px) rotate(-14deg)`}}function bu(n){Je("btn round small",ou()?"nomusic":"music","",n,(t,e)=>{let i=ou();au(i),ax("music",i),ys("i",e).innerHTML=Xn[i?"music":"nomusic"]},"Music")}var Ys=(n,t,e="home",i="Home")=>{Je("btn round small",e,"",ve("div","corner l","",n),()=>{Gt("tap"),t()},i);let s=ve("div","corner r","",n);return bu(s),s},Cr=new ce,yn=Mr({girl:!0,adult:!0}),Zi=[];vn.add(Cr);{let n=cs,t=new at;t.add(A.rbox(n.x1-n.x0+.5,.13,1,.04),10117940,{p:[_s,n.y0+.13,n.z+.35],top:12618318}),Cr.add(un(t.build({outline:.02}))),yn.scale.setScalar(2.5),yn.position.set(_s,.42,n.z-1.5),Cr.add(yn),ko.forEach((e,i)=>{let s=yf(e.colour);s.scale.setScalar(.48),s.rotation.x=Math.PI/2-.12,s.userData.home=new I(_s+(i-1)*1.28,n.y0+.69,n.z+.4),s.position.copy(s.userData.home),Cr.add(s),Zi.push(s)})}var iw=[0,1,2].map(()=>{let n=new xa(new uo({map:Qn(128,128,t=>{t.clearRect(0,0,128,128);let e=t.createRadialGradient(64,64,8,64,64,64);e.addColorStop(0,"rgba(255,240,150,1)"),e.addColorStop(.55,"rgba(255,226,110,.6)"),e.addColorStop(1,"rgba(255,220,90,0)"),t.fillStyle=e,t.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));return n.raycast=()=>{},n.visible=!1,vn.add(n),n}),sw=()=>[[Fe,.5,-.35,4.2],[rn.basket,.5,-.5,3.6],[yn,2.9,-.35,4.4]];function rw(){let n=Ce==="room"&&hi.classList.contains("hub");sw().forEach(([t,e,i,s],r)=>{let o=iw[r];o.visible=n,n&&(t.getWorldPosition(o.position),o.position.y+=e,o.position.z+=i,o.scale.set(s,s*.85,1),o.material.opacity=.62+Math.sin(bn*2.6)*.22)})}var h0=[],u0=(n,t,e,i,s,r)=>{let o=ve("div","pin","",n),a=Je(e,null,"",o,i,s);return a.innerHTML=t,h0.push([o,r]),a},ow=(n,t)=>{let e=n.getBoundingClientRect();return new I((e.left+e.width*.2)/innerWidth*2-1,1-(e.top+e.height/2)/innerHeight*2,.5).unproject(Le).sub(Le.position).normalize().multiplyScalar(t).add(Le.position)};function El(n){let t=ve("div","caps",`<i>${Xn.cap}</i><b>${De?De.caps:0}</b>`,n);return t.setAttribute("aria-label","Bottle caps"),t}function Ri(n){n&&n.removeFromParent()}var Tl=null,gx=[];function di(){Ir=[],h0=[],Tl=null,gx.splice(0).forEach(Ri),Zi.forEach(n=>{n.position.copy(n.userData.home),n.rotation.set(Math.PI/2-.12,0,0),n.scale.setScalar(.48)}),yn.userData.pose("idle"),yn.userData.look("smile"),Tr(),mn(null),Ke(null),Ws.to=null,xs.visible=!1,Vn&&(Vn.all.forEach(Ri),Vn=null),Zt&&(Zt.all.forEach(Ri),Zt.slate&&Zt.slate.userData.tex.dispose(),Zt=null),ni.userData.pose("sit"),ni.userData.look("smile"),xx(vu)}function xx(n){vu=n;for(let t of[rn,gs])t.visible=n>.02,t.scale.setScalar(Math.max(.001,n));Cr.visible=n>.02}var Yo=n=>{let t=vu;t!==+n&&Pe(.35,e=>xx(kn(t,+n,e)))},Vo=0,Ji=[];function aw(){Ri(Fe),Ji.length=0,Fe=pg(...Ae?[3,3]:[5,2]),Fe.scale.setScalar(Rr);let[n,t]=Sl().box;Fe.position.set(n,.03,t),Fe.userData.open(Vo),vn.add(Fe),fx(),d0()}var $i=0,Lr=()=>De?li.filter(n=>De.cards[n]).sort((n,t)=>n.length-t.length):[],_x=()=>Math.max(1,Math.ceil(Lr().length/Fe.userData.cells.length)),yx=n=>{let t=De&&De.cards[n]||{lv:0,n:0};return _f(n,Mu(n),t.lv,t.n,De&&De.cards[n]&&_l[t.lv]||0)},lw=n=>{n.traverse(t=>{t.material&&t.material.map&&t.parent&&t.parent.userData.word&&(t.material.map.dispose(),t.material.dispose())}),Ri(n)};function d0(){Ji.forEach(lw),Ji.length=0,$i=jn($i,0,_x()-1);let n=Fe.userData.cells.length;Lr().slice($i*n,$i*n+n).forEach((t,e)=>{let i=yx(t);i.position.copy(Fe.userData.cells[e]),Fe.add(i),Ji.push(i)}),Xo()}function Nr(n,t){let e=Vo,i=+n;if(e===i)return t&&t();Gt("lid"),Pe(.55,s=>{Vo=kn(e,i,s),Fe.userData.open(Vo)},t,n?"out":"io")}var vx=()=>{};function $o(){di(),Ce="title",Yo(!0),Nr(!1),ni.userData.pose("sitwave"),be(2.4,()=>ni.userData.pose("sit"));let n=ui("title");ve("div","logo",'<h1><img src="logo.png" alt="Write Me" draggable="false"></h1>',n);let t=ve("div","menu","",n),e=Je("btn go","play","Play",t,()=>{Gt("yes"),vs()});Je("btn","ear","Letter sounds",t,Mx);let i=ve("div","corner r","",n);bu(i),Wg(s=>Je("btn round small","full","",i,s,"Full screen")),Vg(s=>{n.isConnected&&(n.classList.add("homed"),Je("btn round small","home","",ve("div","corner l","",n),()=>{Gt("tap"),s()},"All games"))}),ve("div","ver","v"+4,n),Ke(qs(e),2.5),vx()}function Mx(){di(),Ce="title";let n=ui("board");ve("h2","","Tap a letter. Listen!",n);let t=ve("div","letters","",n),e=0,i=[...gl,...Object.keys(Of)].map(s=>{let r="aeiou".includes(s),o=Je(`letter ${r?"v":""} ${s.length>1?"team":""}`,null,"",t,()=>{let a=++e;vl().then(()=>{if(!(a!==e||!o.isConnected)){for(let l of t.children)l.classList.remove("lit");o.classList.add("lit","heard"),be(Math.max(.45,Ml(s)),()=>{a===e&&o.classList.remove("lit")})}}),Ke(null)},"letter "+s);return o.innerHTML=`<span class="az">${[...s].map(a=>"aeiou".includes(a)?`<u>${a}</u>`:a).join("")}</span>`,o})[0];Ys(n,$o),Ke(qs(i),2)}var jf={},cw=n=>jf[n]||(jf[n]=Mu(n).toDataURL()),Al=(n,t="")=>`<i class="face ${t}" style="background:${yl[n.colour]}"><img src="${cw(n.face)}" alt="" draggable="false"></i>`,Dr=(n,t,e,i,s="")=>{let r=Je("tile "+s,null,"",t,e,i);return r.innerHTML=n,r};function vs(n=!1){if(!Ci.length)return uu();di(),Ce="title",Nr(!1);let t=ui("board pick");Ys(t,n?()=>vs():$o,n?"back":"home",n?"Back":"Home"),ve("h2","",n?"Remove who?":"Who is playing?",t);let e=ve("div","tiles","",t),i=Ci.map(l=>Dr(Al(l)+(n?`<em class="cross">${Xn.no}</em>`:`<span class="mini"><i>${Xn.cap}</i>${l.caps}</span>`),e,()=>{if(Gt("tap"),n)return hw(l);Sx(l)},l.face));if(Xo(),n)return;let s=Dr(`<i class="face plus">${Xn.plus}</i><span class="mini">New</span>`,e,()=>{Gt("tap"),uu()},"New player");Ke(qs(i[0]),3);let r=Je("btn round small","bin","",ys(".corner.r",t),()=>{},"Hold to remove a player"),o=null,a=ve("div","tip","Hold",r);r.addEventListener("pointerdown",()=>{a.classList.add("on"),o=be(1.2,()=>{Gt("tap"),vs(!0)})});for(let l of["pointerup","pointerleave","pointercancel"])r.addEventListener(l,()=>{xu(o),be(.8,()=>a.classList.remove("on"))})}function hw(n){di(),Ce="title";let t=ui("board pick");ve("h2","","Remove this player?",t),ve("div","one",Al(n,"big"),t),ve("p","note","All cards and caps will be gone.",t);let e=ve("div","row","",t);Je("btn","back","No",e,()=>{Gt("tap"),vs()}).dataset.back="",Je("btn","bin","Yes",e,()=>{Gt("wipe"),Ci.splice(Ci.indexOf(n),1),De===n&&(De=null),wl(),vs()})}var i0=(n,t)=>Ci.some(e=>e.face===n&&e.colour===t),uw=n=>yl.every((t,e)=>i0(n,e));function uu(){di(),Ce="title",Nr(!1);let n=ui("board pick");Ys(n,Ci.length?()=>vs():$o,Ci.length?"back":"home","Back"),ve("h2","","Pick your animal",n);let t=ve("div","tiles","",n);for(let e of Bf)uw(e)||Dr(Al({face:e,colour:5}),t,()=>{Gt("tap"),bx(e)},e);Xo()}function bx(n){di(),Ce="title";let t=ui("board pick");Ys(t,uu,"back","Back"),ve("h2","","Pick your colour",t);let e=ve("div","tiles few","",t);yl.forEach((i,s)=>{i0(n,s)||Dr(Al({face:n,colour:s}),e,()=>{if(i0(n,s))return;let r=nu(n,s);Ci.push(r),Gt("yes"),Sx(r)},"colour "+(s+1))})}function Sx(n){De=n,$i=0,g0.clear(),wl(),Zo()}function Zo(){di(),Ce="room",Yo(!0),Nr(!1),Xs=null;let n=ui("hub"),t=ve("div","corner l","",n);Je("btn round small","home","",t,()=>{Gt("tap"),$o()},"Home"),Dr(Al(De),t,()=>{Gt("tap"),vs()},"Change player","me"),El(n),bu(ve("div","corner r","",n)),Xo();let e=a=>()=>{Gt("tap"),a()},i=(a,l,c,h,u,d)=>u0(n,`<i>${Xn[a]}</i><span>${l}</span>`,"btn sign",e(d),l,()=>(c.getWorldPosition(Gs),ei(Gs.x,h,Gs.z+u))),s=i("box","My box",Fe,0,Fe.userData.D/2*Rr+(Ae?.1:.75),()=>$s());i("mix","Mix",rn.basket,0,Ae?.95:1.55,f0);let r=i("pack","Shop",Zi[1],cs.y0-.05,.4,Su),o=De.caps>=ko[0].price;o?(yn.userData.pose("wave"),yn.userData.look("happy"),mn("Buy a pack!",4,yn)):mn("Pick a card!",3),Ke(qs(o?r:s),3)}function f0(){di(),Ce="room";let n=ui("board pick");Ys(n,Zo,"back","Back"),ve("h2","","Mix the cards",n);let t=ve("div","packs mixes","",n),e=Dr(`<i class="art">${Xn.mix}</i><b>My cards</b><small>${Lr().length} words</small>`,t,()=>{Gt("yes"),s0("mine")},"My cards","pack");Dr(`<i class="art">${Xn.all}</i><b>All words</b><small>${li.length} words</small>`,t,()=>{Gt("yes"),s0("all")},"All words","pack"),Ke(qs(e),3)}var Xs=null,p0="";function wx(){let n=(Xs==="mine"?Lr():li).filter((t,e,i)=>i.length<2||t!==p0);return n[Math.random()*n.length|0]}function s0(n){Xs=n,Go(wx())}function $s(n){if(di(),Xs=null,Ce="box",Yo(!0),n!==!0){let r=Lr().indexOf(p0);r>=0&&($i=Math.floor(r/Fe.userData.cells.length))}d0();let t=ui("boxes");Ys(t,Zo,"back","Back"),El(t),ve("h2","","Pick a card",t),ve("div","count",`${Lr().length} / ${li.length}`,t);let e=r=>()=>{Gt("card"),$i+=r,$s(!0)},i=(r,o,a)=>{let l=u0(t,`<i>${Xn[o]}</i>`,"btn round turn",e(r),a,()=>{let{W:c,D:h}=Fe.userData,u=Ae?ei(Fe.position.x+r*(c/2-.55)*Rr,0,Fe.position.z+(h/2+.3)*Rr):ei(Fe.position.x+r*(c/2+.3)*Rr,.5,Fe.position.z);return Ae?[u[0],u[1]+10]:[u[0]+r*(l.offsetWidth/2+8),u[1]-l.offsetHeight/2]});return l};$i>0&&i(-1,"back","Cards before"),$i<_x()-1&&i(1,"next","More cards");let s=()=>Ke(qo(Ji.find(r=>!g0.has(r.userData.word))||Ji[0],0),3);n===!0&&Vo===1?s():Nr(!0,s)}function Su(){di(),Ce="shop",Yo(!0),Nr(!1);let n=ui("shop");Ys(n,Zo,"back","Back");let t=Tl={busy:!1,count:El(n),tags:[]},e=null;ko.forEach((i,s)=>{let r=i.price-De.caps,o=u0(n,`<span class="price"><i>${Xn.cap}</i>${i.price}</span><small>${i.cards} cards</small>`,"tile price-tag"+(r>0?" poor":""),()=>m0(s),`${i.name} pack, ${i.cards} cards, ${i.price} caps`,()=>{let a=Zi[s].userData.home;return ei(a.x,cs.y0-.02,a.z+.62)});t.tags.push(o),r<=0&&(e??(e=s))}),yn.userData.look("happy"),yn.userData.pose("wave"),be(1.6,()=>yn.userData.pose("idle")),mn(e===null?"Win more caps!":"Which pack?",60,yn),e!==null&&Ke(qo(Zi[e],.5),3)}function m0(n){let t=Tl,e=ko[n],i=Zi[n];if(!t||t.busy)return;let s=De.caps;if(s<e.price){Gt("no");let c=e.price-s;mn(`${c} more cap${c>1?"s":""}!`,60,yn),t.busy=!0,Pe(.35,h=>{i.position.x=i.userData.home.x+Math.sin(h*19)*.07*(1-h)},()=>{t.busy=!1},"line");return}let r=Kg(De,e);if(!r)return;t.busy=!0,wl(),Ke(null),mn(null),ys(".corner.l",hi).remove();for(let c of t.tags)c.classList.add("gone");let o=Math.max(.07,Math.min(.2,1.9/e.price)),a=new I(_s,2.85,cs.z+.75),l=s;yn.userData.pose("hold"),Pe(.35,c=>{i.position.y=i.userData.home.y+Math.sin(c*Math.PI)*.25});for(let c=0;c<e.price;c++)be(.35+c*o,()=>{let h=Sf(c),u=ow(t.count,6);vn.add(h),gx.push(h),ys("b",t.count).textContent=--l,h.position.copy(u),h.scale.setScalar(.25),Pe(.42,d=>{h.position.lerpVectors(u,a,d),h.position.y+=Math.sin(d*Math.PI)*.5,h.rotation.set(1.35,d*3,0),h.scale.setScalar(.25+d*.1)},()=>{Ri(h),(o>.1||c%2===0)&&Gt("cap")},"line")});be(.35+e.price*o+.5,()=>{yn.userData.pose("cheer"),mn("Thank you!",3,yn),Gt("yes")}),be(.35+e.price*o+1.3,()=>{let c=i.position.clone(),h=Le.position.clone().lerp(c,.35);h.y-=.2,Gt("card"),Pe(.55,u=>{i.position.lerpVectors(c,h,u),i.position.y+=Math.sin(u*Math.PI)*.5,i.rotation.z=Math.sin(u*Math.PI)*.4},()=>fw(e,r),"io")})}var Vn=null;function Ex(n){let t=Ae?1.75:1.85,e=Ae?2.05:2.2,i=Ae&&n>3?[3,n-3]:[n],s=[];return i.forEach((r,o)=>{for(let a=0;a<r;a++)s.push([(a-(r-1)/2)*e,(o-(i.length-1)/2)*3.35-.1])}),{s:t,out:s}}function dw(n){let t=Vn;if(!t||!n)return;let{s:e,out:i}=Ex(t.got.length);t.cards.forEach((s,r)=>{s.position.x=i[r][0],s.position.z=i[r][1],s.scale.setScalar(e)})}function fw(n,t){di(),Ce="pack",Yo(!1);let e=ui("play opens"),i=Vn={got:t,cards:[],tags:[],left:t.length,dock:ve("div","dock","",e),pack:yf(n.colour),all:[]};(r=>(vn.add(r),i.all.push(r),r))(i.pack),i.pack.scale.setScalar(1.7),bu(ve("div","corner r","",e)),i.count=El(e),Pe(.5,r=>{i.pack.position.set(0,.1,(1-r)*6)},()=>{i.ready=!0,Ke(qo(i.pack,.3),.8)},"out")}function Tx(){let n=Vn;n.ready=!1,Ke(null),Gt("lid"),Pe(.35,t=>{n.pack.rotation.y=Math.sin(t*25)*.09},()=>{Gt("small"),gu.stars(0,.8,0,40),Ri(n.pack);let{s:t,out:e}=Ex(n.got.length);n.got.forEach((i,s)=>{let r=fg(_f(i.word,Mu(i.word),i.lv,i.kind==="copy"?i.n:0,i.lv<3?_l[i.lv]:0));vn.add(r),n.all.push(r),n.cards.push(r),r.scale.setScalar(t),r.rotation.z=Math.PI,r.userData.i=s,be(s*.12,()=>{Gt("card"),Pe(.4,o=>r.position.set(e[s][0]*o,.15+Math.sin(o*Math.PI),e[s][1]*o),()=>{r.userData.closed=!0},"out")})}),Xo(),be(n.got.length*.12+.5,()=>Ke(()=>{let i=n.cards.find(s=>s.userData.closed);return i?qo(i,.1)():null},1))},"line")}function Ax(n){let t=Vn,e=t.got[n.userData.i];n.userData.closed=!1,Ms=0,Tr(),t.turn=n,Gt("flip"),Pe(.4,i=>{n.rotation.z=Math.PI*(1-i),n.position.y=.15+Math.sin(i*Math.PI)*1.2},()=>{if(Vn!==t)return;(e.kind==="new"||e.kind==="up")&&gu.stars(n.position.x,.7,n.position.z,e.kind==="up"?40:18),t.turn===n&&Gt({new:"fresh",up:"level",copy:"copy",cap:"cap"}[e.kind]),n.userData.seen=!0;let s=e.kind==="new"?"New!":e.kind==="up"?$g[e.lv]+"!":e.kind==="cap"?`<i>${Xn.cap}</i>+1`:`${e.n} / ${e.of}`,r=ve("div","tag "+e.kind,s,hi);t.tags.push([r,n]),e.kind==="cap"&&(ys("b",t.count).textContent=De.caps),be({new:.5,up:.68}[e.kind]||.28,()=>{Vn===t&&t.turn===n&&Yi(e.word)}),!--t.left&&be(1.2,()=>{let o=De.caps>=ko[0].price;o&&(Je("btn","pack","Packs",t.dock,()=>{Gt("tap"),Su()}).dataset.back="");let a=Je("btn go","box","My box",t.dock,()=>{Gt("tap"),$i=0,$s()});o||(a.dataset.back=""),Ke(qs(a),2.5)})})}var g0=new Set,pw=(n,t)=>{let i=Math.ceil(26/t.cols),s=Math.floor(n/t.cols),r=s===i-1?26-s*t.cols:t.cols;return[(n%t.cols-(r-1)/2)*t.cell,(s-(i-1)/2)*t.cell]};function Go(n,t){let e=t;e&&vn.attach(e),di(),Ce="play",Yo(!1),Vo&&Nr(!1),p0=n;let i=qe(),s=[],r=u=>(vn.add(u),s.push(u),u),o=Yg(n),a=Zt={word:n,own:o,parts:Bo[n],phase:"in",all:s,add:r,slots:Array(n.length).fill(null),miss:0,flying:null,hold:null,strokes:[],fails:0,mode:c0[n]?"free":"trace"},l=ui("play");Ys(l,()=>Xs?Zo():$s(),Xs?"back":"box",Xs?"Back":"My box"),a.count=El(l),a.dock=ve("div","dock","",l),a.hear=Je("btn round small hear","speak","",l,()=>{["spell","write","end"].includes(a.phase)&&(Pr(a.card,.25),Yi(n))},"Hear the word"),a.card=r(e||yx(n)),Xo(),a.strip=r(xf(n.length,i.pitch)),a.tray=r(new ce),a.blocks={};for(let u of gl){let d=sl(u);a.blocks[u]=d,a.tray.add(d)}let c={p:a.card.position.clone(),s:a.card.scale.x,y:a.card.rotation.y};Rx();let h={p:a.card.position.clone(),s:a.card.scale.x};a.strip.scale.setScalar(.001),a.tray.scale.setScalar(.001),a.hear.style.visibility="hidden",e||(c.p.set(h.p.x,5,h.p.z),c.s=h.s),Gt("open"),Pe(.8,u=>{a.card.position.lerpVectors(c.p,h.p,u),a.card.position.y+=Math.sin(u*Math.PI)*2.2,a.card.scale.setScalar(kn(c.s,h.s,u)),a.card.rotation.z=Math.sin(u*Math.PI)*.25},()=>{a.hear.style.visibility="";let u=Yi(n);Pr(a.card,.3),Pe(.45,d=>{a.strip.scale.setScalar(Math.max(.001,d)),a.tray.scale.setScalar(Math.max(.001,d))},null,"pop"),be(.45,()=>{a.phase="spell",r0(5)}),be(u+.2,()=>{a.phase==="spell"&&mn("Spell it!",3)})})}function Rx(){let n=Zt,t=qe();if(n.card.position.set(t.card[0],.08,t.card[1]),n.card.scale.setScalar(t.card[2]),n.card.rotation.set(0,0,0),n.shape!==Ae){if(n.shape!==void 0){let i=n.strip.scale.x;Ri(n.strip),n.strip=n.add(xf(n.word.length,t.pitch)),n.strip.scale.setScalar(i),n.frame&&n.frame.removeFromParent()}let e=Math.ceil(26/t.cols);if(n.frame=hg(t.cols*t.cell+.12,e*t.cell+.12),n.tray.add(n.frame),gl.forEach((i,s)=>{let[r,o]=pw(s,t),a=n.blocks[i];a.position.set(r,.1,o),a.scale.setScalar(t.block)}),n.slate){let i=n.L,s=n.slate;Cx(),n.strokes=n.strokes.map(r=>Object.assign(r.map(([o,a])=>[n.L.x+(o-i.x)*n.L.fs/i.fs,n.L.base+(a-i.base)*n.L.fs/i.fs]),{col:r.col})),s.userData.tex.dispose(),Ri(s),xu(n.demo),n.demo=null,n.hold=null,Jo()}n.shape=Ae}n.strip.position.set(t.strip[0],.03,t.strip[1]),n.tray.position.set(t.tray[0],.03,t.tray[1]),n.slots.forEach((e,i)=>{e&&(e.position.copy(Ti(i)),e.scale.setScalar(t.block))})}function Ti(n){let t=Zt,e=qe(),i=t.own[n],s=t.own.map((a,l)=>a===i?l:-1).filter(a=>a>=0),r=(s[0]+s.at(-1))/2,o=s.length>1&&s.every(a=>t.slots[a])&&t.joined&&t.joined.has(i);return new I(e.strip[0]+(kn(n,r,o?.13:0)-(t.word.length-1)/2)*e.pitch,.19,e.strip[1])}var mw=n=>n===Zt.card?qe().card[2]:qe().block;function Pr(n,t=.5,e=.42){let i=n.userData.rest??(n.userData.rest=n.position.y),s=Zt;Pe(e,r=>{if(s!==Zt)return;let o=Math.sin(r*Math.PI);n.position.y=i+o*t,n.scale.setScalar(mw(n)*(1+o*t*.28))},()=>{n.position.y=i},"line")}var x0=n=>n.slots.findIndex(t=>!t);function r0(n){let t=Zt;Ke(()=>{let e=x0(t);return t.phase==="spell"&&e>=0?qo(t.blocks[t.word[e]],.5)():null},n)}function gw(n){let t=Zt,e=sl(n),i=t.blocks[n];return i.getWorldPosition(e.position),e.scale.setScalar(qe().block),i.visible=!1,t.add(e),Gt("pick"),e}function xw(n){let t=Zt.blocks[n],e=qe().block;t.visible=!0,Pe(.22,i=>t.scale.setScalar(Math.max(.001,e*i)),()=>t.scale.setScalar(qe().block),"out")}function o0(n,t,e,i,s){let r=n.position.clone(),o=n.scale.x,a=n.rotation.x,l=n.rotation.z;Pe(e,c=>{let h=Math.sin(c*Math.PI)*i,u=qe().block;n.position.lerpVectors(r,t,c),n.position.y+=h,n.scale.setScalar(kn(o,u,c)),n.rotation.x=a*(1-c),n.rotation.z=l*(1-c)},s,i?"line":"in")}function a0(n){Gt("block");let t=qe().block;Pe(.2,e=>{let i=Math.sin(e*Math.PI*2)*(1-e);n.scale.set(t*(1+.1*i),t*(1-.3*i),t*(1+.1*i))},()=>n.scale.setScalar(qe().block),"line")}function ex(n){Zt.slots.forEach((e,i)=>{if(!e||i===n||!e.userData.down)return;let s=Math.sign(i-n)*.07/Math.abs(i-n);Pe(.16,r=>{e.position.x=Ti(i).x+Math.sin(r*Math.PI)*s},()=>{e.position.x=Ti(i).x},"line")})}function du(n,t,e){let i=Zt;o0(t,i.blocks[n].getWorldPosition(new I),.24,.5,()=>{Ri(t),i.blocks[n].visible=!0,a0(i.blocks[n]),e&&e()})}var nx=(n=Zt.hold)=>{let t=Zt,e=n.at,i=-1,s=qe().pitch*.8;return t.slots.forEach((r,o)=>{if(r)return;let a=Ti(o),l=Math.hypot(a.x-e.x,a.z-e.z);l<s&&(s=l,i=o)}),i};function _w(n){let t=Zt,e=t&&t.hold;if(!e||!e.copy)return;let i=e.copy,s=qe().pitch,r=1-Math.exp(-n*24);e.up+=(1-e.up)*r;let o=null,a=s*.5,l=-1;e.moved&&t.slots.forEach((M,T)=>{if(M)return;let S=Ti(T),x=Math.hypot(S.x-e.at.x,S.z-e.at.z);x<a&&(a=x,o=S,l=x<s*.36?T:-1)}),l!==e.on&&(e.on=l,l>=0&&Gt("tick"));let c=o?.76*(1-(a/(s*.5))**2)**2:0,h=kn(e.at.x,o?o.x:0,c),u=kn(e.at.z,o?o.z:0,c),d=i.position.x,f=i.position.z,p=1-Math.exp(-n*30);e.dip+=(c-e.dip)*r,i.position.set(kn(d,h,p),.19+.7*e.up*(1-.6*e.dip),kn(f,u,p));let _=(i.position.x-d)/n,m=(i.position.z-f)/n,g=1-.75*e.dip,y=(M,T)=>M+(T-M)*(1-Math.exp(-n*(Math.abs(T)>Math.abs(M)||T*M<0?16:4.5))),E=Math.min(1,Math.hypot(_,m)/5)*g;e.air=y(e.air,E),i.rotation.z=y(i.rotation.z,jn(-_*.055,-.55,.55)*g),i.rotation.x=y(i.rotation.x,jn(m*.055,-.55,.55)*g),i.position.y+=.9*e.air,i.scale.setScalar(qe().block)}function yw(n){let t=Zt,e=t.slots[n];return t.slots[n]=null,e.userData.down=!1,Gt("pick"),t.own.forEach((i,s)=>{let r=t.slots[s];if(i!==t.own[n]||!r||!r.userData.down)return;let o=r.position.x;Pe(.14,a=>{t.slots[s]===r&&(r.position.x=kn(o,Ti(s).x,a))})}),e}function cu(n,t,e,i,s=-1){let r=Zt,o=r.word[t]===n,a=i?.09:.24,l=i?0:.8;if(Ms=0,!o)return r.flying?du(n,e):(r.flying=e,r.miss++,o0(e,Ti(t),a,l,()=>{a0(e),ex(t),be(.16,()=>{Gt("no");let h=e.position.x;Pe(.3,u=>{e.position.x=h+Math.sin(u*19)*.12*(1-u)},()=>du(n,e,()=>{r.flying=null,r.miss>=2&&r.phase==="spell"&&(mn("Look at the card!",2.5),r0(.4))}),"line")})}));r.slots[t]=e,r.miss=0;let c=x0(r)<0;c?(r.phase="join",Ke(null)):r0(6),s<0&&be(.12,()=>xw(n)),o0(e,Ti(t),a,l,()=>{let h=qe().strip[1];Pe(.14,p=>{r.strip.position.z=h+Math.sin(p*Math.PI)*.06},()=>{r.strip.position.z=qe().strip[1]},"line"),e.position.copy(Ti(t)),e.userData.down=!0,a0(e),ex(t);let u=r.own[t],d=r.own.map((p,_)=>p===u?_:-1).filter(p=>p>=0),f=.24;d.length>1&&d.every(p=>r.slots[p])&&((r.joined||(r.joined=new Set)).add(u),f=.55,d.forEach(p=>{let _=r.slots[p];_.userData.down=!1,be(.18,()=>{let m=_.position.x,g=Ti(p).x;Pe(.14,y=>{_.position.x=kn(m,g,y)},()=>{_.userData.down=!0,p===d[0]&&Gt("tick")},"in")})})),d.every(p=>r.slots[p])&&be(f,()=>{(r.phase==="spell"||c)&&Ml(r.parts[u])}),c&&be(f+1,vw)})}function vw(){let n=Zt,{steps:t,total:e}=Yf(n.parts);for(let i of t)be(i.at,()=>n.own.forEach((s,r)=>{s===i.i&&(n.slots[r].userData.rest=.19,Pr(n.slots[r],.45,.32))}));be(e+.05,()=>{let i=Yi(n.word);mn(`${n.word}!`,i+.8),Pr(n.card,.3),n.slots.forEach((s,r)=>be(r*.05,()=>Pr(s,.5))),be(i+.7,Sw)})}var Mw=["#ffcf4d","#8fe0ff"],_0="#dfe8e2";function Cx(){let n=Zt,[t,e,i,s]=qe().slate;n.slate=n.add(vf(i,s,135)),n.slate.position.set(t,.03,e);let{c:r}=n.slate.userData;n.L=Cf(n.word,r.width,r.height),n.back=document.createElement("canvas"),n.back.width=r.width,n.back.height=r.height;let o=n.back.getContext("2d");Mf(o,r.width,r.height),o.lineWidth=3;for(let[a,l,c]of[[n.L.top,.3,[16,14]],[n.L.mid,.4,[16,14]],[n.L.base,.8,[]],[n.L.low,.22,[16,14]]])o.strokeStyle=`rgba(232,240,232,${l})`,o.setLineDash(c),o.beginPath(),o.moveTo(24,a),o.lineTo(r.width-24,a),o.stroke();o.setLineDash([])}function l0(n,t){let e=n.own[t];return n.parts[e].length<2?_0:Mw[n.parts.slice(0,e).filter(i=>i.length>1).length%2]}var Px=(n,t)=>{n.beginPath(),n.moveTo(...t[0]),t.length<3&&n.lineTo(t[0][0]+.1,t[0][1]);for(let e of t)n.lineTo(...e);n.stroke()};function Jo(){let n=Zt,{c:t,tex:e}=n.slate.userData,i=t.getContext("2d"),s=n.L;i.drawImage(n.back,0,0),i.lineCap=i.lineJoin="round",(n.mode==="trace"||n.showHelp)&&(s.strokes.forEach((r,o)=>{i.strokeStyle=l0(n,s.owner[o]),i.globalAlpha=l0(n,s.owner[o])===_0?.34:.55,i.lineWidth=s.pen*1.25,Px(i,r)}),i.globalAlpha=1,s.strokes.forEach((r,o)=>{s.owner[o]!==s.owner[o-1]&&(i.fillStyle="#7fe06a",i.beginPath(),i.arc(r[0][0],r[0][1],s.pen*.42,0,7),i.fill())}));for(let r of n.strokes)wu(i,r,r.col);e.needsUpdate=!0}function bw(n){let t=Zt;if(t.mode!=="trace")return;let e=t.L.letters.map(([s,r])=>Math.max(s-n[0],n[0]-r,0)),i=l0(t,e.indexOf(Math.min(...e)));return i===_0?void 0:i}function wu(n,t,e){n.lineCap=n.lineJoin="round",n.strokeStyle=mg(n,e),n.lineWidth=Zt.L.pen,Px(n,t)}function Sw(){let n=Zt;n.phase="swap",Gt("wipe"),Cx(),Jo(),n.slate.scale.setScalar(.001),Pe(.35,t=>{n.tray.scale.setScalar(Math.max(.001,1-t))},()=>{n.tray.visible=!1,Pe(.45,t=>n.slate.scale.setScalar(Math.max(.001,t)),null,"pop"),be(.4,()=>{n.phase="write",ww(),mn(n.mode==="trace"?"Now write it!":"Write it alone!",3.5),n.mode==="trace"&&fu()})})}function ww(){let n=Zt;n.dock.innerHTML="",Je("btn","wipe","Clean",n.dock,()=>{n.phase==="write"&&(Gt("wipe"),Wo(),n.strokes=[],n.ready=!1,Jo())}),n.mode==="free"&&(n.help=Je("btn","help","Help",n.dock,Ew)),n.ok=Je("btn go calm","ok","Done",n.dock,()=>Ix())}function Ew(){let n=Zt;n.phase!=="write"||n.hold||(Gt("tap"),Ke(null),Wo(),n.strokes=[],n.helps=(n.helps||0)+1,n.helps>1?(n.mode="trace",n.help.remove(),mn("Trace it!",3)):(n.showHelp=!0,mn("Look!",3)),Jo(),Yi(n.word),fu())}var Eu=([n,t])=>{let e=Zt,i=e.slate.userData,s=i.w/i.c.width;return[e.slate.position.x-i.w/2+n*s,.16,e.slate.position.z-i.d/2+t*s]};function fu(n=null){let t=Zt,e=t.L,i=e.strokes.map((c,h)=>[c,e.owner[h]]).filter(c=>!n||n.includes(c[1])),s=0;Wo();let{c:r,tex:o}=t.slate.userData,a=r.getContext("2d"),l=()=>{if(s>=i.length){t.demo=be(.5,()=>{Wo(),Ke(()=>t.phase==="write"&&!t.strokes.length?ei(...Eu(e.strokes[0][0])):null,2.5)});return}let[c]=i[s++],h=0;t.demo=Pe(Math.max(.12,c.length/75),u=>{let d=Math.round(u*(c.length-1));d>=h&&(wu(a,c.slice(Math.max(0,h-1),d+1),"#9fe88a"),o.needsUpdate=!0,h=d),Tw(c[d])},()=>{t.demo=be(.12,l)},"line")};t.demo=be(.35,l)}function Wo(){let n=Zt;n.demo&&(xu(n.demo),n.demo=null,n.showHelp=!1,Ws.to=null,Jo())}function Tw(n){let[t,e,i]=Eu(n);Ws.to=new I(t,e,i)}function Ix(){let n=Zt;if(n.phase!=="write"||n.hold)return;Wo();let{c:t}=n.slate.userData,e=Kh({word:n.word,mode:n.mode,strokes:n.strokes.map(a=>({pts:a})),W:t.width,H:t.height});if(n.last=e,e.ok)return Aw();if(Gt("no"),n.fails++,e.reason==="empty"){mn("Write here!",2.5),n.mode==="trace"?fu():Ke(()=>ei(...Eu([t.width*.3,n.L.mid])),.2);return}let i=n.L,s=e.letterScores.map((a,l)=>a<.5?l:-1).filter(a=>a>=0);(!s.length||e.reason==="shape"||n.mode==="free")&&(s=[...n.word].map((a,l)=>l)),n.mode==="free"&&n.fails>=2&&(n.mode="trace",n.help&&n.help.remove());let r=a=>{let l=a.reduce((c,h)=>c+h[0],0)/a.length;return i.letters.map(([c,h])=>Math.abs((c+h)/2-l)).reduce((c,h,u,d)=>h<d[c]?u:c,0)},o=s.length===n.word.length?[]:n.strokes.filter(a=>!s.includes(r(a)));n.strokes=o,n.ready=!1,mn(s.length===n.word.length?"Try again!":`Try <b>${s.map(a=>n.word[a]).join(" ")}</b> again!`,3.5),Jo(),n.mode==="trace"&&fu(s),n.ok.classList.add("calm")}function Aw(){let n=Zt,t=qe();n.phase="win",mn(null),Ke(null),Ws.to=null,n.dock.innerHTML="",g0.add(n.word),De.caps+=n.word.length,wl(),Gt("win"),QS();let e=n.add(Af(n.word)),[i,s,r]=t.spot;e.rotation.x=-1.35,n.big=e,e.scale.setScalar(1);let o=new Rn().setFromObject(e),a=o.getSize(new I),l=o.getCenter(new I);r=Math.min(r,2.6/a.x,(Ae?1.9:2.3)/a.z),Pe(.8,c=>{e.scale.setScalar(Math.max(.001,r*c)),e.position.set(i-l.x*r,.3+c*.6,s-l.z*r)},null,"pop"),gu.stars(i,1.5,s,46),be(2,()=>{let c=Yi(n.word);Ae&&mn(`${n.word}!`,c+1.5),be(c+.25,()=>Rw(n))})}function Rw(n){let t=De.caps-n.word.length;[...n.word].forEach((e,i)=>be(i*.32,()=>{let s=n.add(Sf(i)),r=Ti(i);s.scale.setScalar(.9),Gt("cap"),Pe(.4,o=>s.position.set(r.x,.9+o*1.6,r.z+.2),()=>{let o=s.position.clone(),a=n.count.getBoundingClientRect(),l=new I((a.left+a.width*.2)/innerWidth*2-1,1-(a.top+a.height/2)/innerHeight*2,.5).unproject(Le).sub(Le.position).normalize().multiplyScalar(Le.position.distanceTo(o)).add(Le.position);Pe(.45,c=>{s.position.lerpVectors(o,l,c),s.rotation.x=c*5,s.scale.setScalar(kn(.9,.45,c))},()=>{Ri(s),ys("b",n.count).textContent=++t,n.count.classList.remove("hit"),n.count.offsetWidth,n.count.classList.add("hit"),Gt("star")})},"out")})),be(n.word.length*.32+1.1,()=>{n.phase="end";let e=()=>Je("btn","again","Again",n.dock,()=>{Gt("tap"),Go(n.word)});if(Xs){let s=()=>Go(wx());e(),Je("btn go","next","Next",n.dock,()=>{Gt("tap"),s()}),be(4,s);return}Je("btn","box","My box",n.dock,()=>{Gt("tap"),$s()}),e();let i=Je("btn go","next","Next",n.dock,()=>{Gt("tap");let s=Lr(),r=s.indexOf(n.word);Go(s[(r+1)%s.length])});Ke(qs(i),2.5)})}var ci=new ka,ix=new lt,sx=new $n(new I(0,1,0),0),Cw=new I,y0=n=>{ix.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),ci.setFromCamera(ix,Le)},v0=n=>(sx.constant=-n,ci.ray.intersectPlane(sx,Cw)),Ho=(n,t)=>{for(;n&&!t.includes(n);)n=n.parent;return n},Lx=n=>{y0(n);let t=Zt,e=t.slate.userData,i=v0(.142),s=e.c.width/e.w;return[(i.x-t.slate.position.x+e.w/2)*s,(i.z-t.slate.position.z+e.d/2)*s]};Ar.addEventListener("pointerdown",n=>{if(vl(),Ms=0,y0(n),Ce==="title"&&hi.classList.contains("title")){ci.intersectObject(Fe,!0)[0]&&(Gt("yes"),vs());return}if(Ce==="room"&&hi.classList.contains("hub")){let e=(...i)=>ci.intersectObjects(i,!0)[0];e(Fe)?(Gt("tap"),$s()):e(rn.basket,rn.inside)?(Gt("tap"),f0()):e(Cr)?(Gt("tap"),Su()):e(ni)&&(Gt("tick"),ni.userData.pose("sitwave"),mn("Hello!",2),be(1.6,()=>ni.userData.pose("sit")));return}if(Ce==="shop"&&Tl){let e=ci.intersectObjects(Zi,!0)[0],i=e&&Ho(e.object,Zi);i&&m0(Zi.indexOf(i));return}if(Ce==="box"){let e=ci.intersectObjects(Ji,!0)[0],i=e&&Ho(e.object,Ji);i&&Go(i.userData.word,i);return}if(Ce==="pack"&&Vn){let e=Vn;if(e.ready&&ci.intersectObject(e.pack,!0)[0])return Tx();let i=e.cards.filter(c=>c.userData.closed),s=ci.intersectObjects(i,!0)[0],r=s&&Ho(s.object,i);if(r)return Ax(r);let o=e.cards.filter(c=>c.userData.seen),a=ci.intersectObjects(o,!0)[0],l=a&&Ho(a.object,o);l&&(e.turn=l,Yi(l.userData.word));return}let t=Zt;if(!(!t||t.hold)){if(["spell","write","end"].includes(t.phase)&&ci.intersectObject(t.card,!0)[0]){Pr(t.card,.25),Yi(t.word);return}if(t.phase==="write"||t.phase==="end"){let e=ci.intersectObjects(t.slots,!0)[0],i=e&&Ho(e.object,t.slots);if(i){let s=t.own[t.slots.indexOf(i)];t.heard=t.parts[s],Ml(t.heard),t.slots.forEach((r,o)=>{t.own[o]===s&&Pr(r,.25)});return}}if(t.phase==="spell"){let e=t.slots.filter(o=>o&&o.userData.down),i=[...Object.values(t.blocks),...e],s=ci.intersectObjects(i,!0)[0],r=s&&Ho(s.object,i);if(r){let o=e.includes(r)?t.slots.indexOf(r):-1,a=o>=0?yw(o):gw(r.userData.ch),l=v0(.9),c=a.position.clone();t.hold={id:n.pointerId,ch:r.userData.ch,x:n.clientX,y:n.clientY,copy:a,at:c,off:c.clone().sub(l),up:0,dip:0,air:0,on:-1,moved:!1,from:o};try{Ar.setPointerCapture(n.pointerId)}catch{}}}else if(t.phase==="write"){let e=t.slate.userData,i=Lx(n);if(i[0]<-20||i[1]<-20||i[0]>e.c.width+20||i[1]>e.c.height+20)return;Wo(),Ke(null),t.hold={id:n.pointerId,line:[i]},t.hold.line.col=bw(i),t.strokes.push(t.hold.line),wu(e.c.getContext("2d"),[i],t.hold.line.col),e.tex.needsUpdate=!0;try{Ar.setPointerCapture(n.pointerId)}catch{}}}});Ar.addEventListener("pointermove",n=>{let t=Zt,e=t&&t.hold;if(!(!e||e.id!==n.pointerId)){if(Ms=0,e.line){let i=t.slate.userData,s=i.c.getContext("2d"),r=n.getCoalescedEvents?n.getCoalescedEvents():[];r.length||(r=[n]);let o=e.line.length;for(let a of r){let l=Lx(a),c=e.line.at(-1);l[0]=jn(l[0],0,i.c.width),l[1]=jn(l[1],0,i.c.height),Math.hypot(l[0]-c[0],l[1]-c[1])>2.5&&e.line.push(l)}e.line.length>o&&(wu(s,e.line.slice(o-1),e.line.col),i.tex.needsUpdate=!0,bn-(t.scratch||0)>.09&&(t.scratch=bn,Gt("chalk")));return}Math.hypot(n.clientX-e.x,n.clientY-e.y)>10&&(e.moved=!0),e.moved&&(y0(n),e.at.copy(v0(.9)).add(e.off))}});function Dx(n,t){let e=Zt,i=e&&e.hold;if(!i||i.id!==n.pointerId)return;if(e.hold=null,i.line){let{c:r}=e.slate.userData;e.phase==="write"&&!e.ready&&Kh({word:e.word,mode:e.mode,strokes:e.strokes.map(o=>({pts:o})),W:r.width,H:r.height}).ok&&(e.ready=!0,e.ok.classList.remove("calm"),Ke(qs(e.ok),1));return}if(i.from>=0){let r=i.moved&&!t?nx(i):-1,o=r>=0&&e.word[r]===i.ch?r:i.from;return r>=0&&o!==r&&Gt("no"),cu(i.ch,o,i.copy,i.moved&&o===r,i.from)}if(e.phase!=="spell"||t)return du(i.ch,i.copy);if(!i.moved)return cu(i.ch,x0(e),i.copy);let s=nx(i);s>=0?cu(i.ch,s,i.copy,!0):du(i.ch,i.copy)}Ar.addEventListener("pointerup",n=>Dx(n));Ar.addEventListener("pointercancel",n=>Dx(n,!0));addEventListener("contextmenu",n=>n.preventDefault());addEventListener("keydown",()=>{Ms=0});addEventListener("resize",ux);var rx=0,Qf=0,t0=0;function pu(n){bn+=n,Ms+=n,ZS(),yu(!1,n),ni.userData.tick(bn,n),Cr.visible&&yn.userData.tick(bn,n),_w(n),hx.tick(bn),gu.tick(n),_u(n),Ce==="box"&&Ji.forEach((t,e)=>{t.position.y=.56+.05+Math.sin(bn*2.4+e*.7)*.05}),Zt&&Zt.big&&(Zt.big.rotation.z=Math.sin(bn*2)*.1),nw()}function Nx(n){if(requestAnimationFrame(Nx),window.__ft&&window.__ft.freeze)return;let t=(n-rx)/1e3||0;rx=n,pu(Math.min(t,.05)),Ai.render(vn,Le),t<.5&&++t0>60&&(Qf+=t>.03?1:0,t0>150&&(Qf>45&&(bl>.8?(bl=Math.max(.75,bl-.35),Ai.setPixelRatio(bl),Ai.setSize(innerWidth,innerHeight,!1)):hx.sun.castShadow=!1),t0=60,Qf=0))}Promise.all(["400 40px Readable","700 200px Readable"].map(n=>document.fonts.load(n))).catch(()=>{}).then(()=>{cg(),ux(),$o(),yu(!0),_u(0,!0),pu(.016),Ai.render(vn,Le),requestAnimationFrame(Nx);let n=ys("#load");n.style.opacity=0,setTimeout(()=>n.remove(),600)});mu&&(window.__ft={step:n=>{for(let t=0;t<n;t+=.03)pu(Math.min(.03,n));Ai.render(vn,Le)},snap:()=>{yu(!0),_u(0,!0),pu(.01),Ai.render(vn,Le)},info:()=>Ai.info.render,get game(){return Zt},get view(){return Ce},get caps(){return De.caps},set caps(n){De.caps=n},get me(){return De},get opening(){return Vn},get shopping(){return Tl},buy:m0,mixScreen:f0,wares:Zi,players:Ci,who:vs,hub:Zo,shop:Su,endless:s0,pickFace:uu,pickColour:bx,burst:Tx,flip:Ax,fillBox:d0,picture:Mu,ALL_WORDS:li,CARDS:Bo,A:$f,play:Go,title:$o,practice:Mx,boxScreen:$s,project:ei,slateXY:Eu,on3:qo,cards:Ji,level:c0,scene:vn,cam:Le,check:Ix,putBlock:cu,BLOCK_H:vr,checkWriting:Kh});vx=Ug(()=>!!hi&&hi.classList.contains("title"));})();
