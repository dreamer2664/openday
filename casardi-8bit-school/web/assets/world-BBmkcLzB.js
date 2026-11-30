import{c as oa,S as di,N as yt,C as Xe,F as wr,V as He,R as sa,a as gt,w as kt,M as $t,W as rn,b as ot,L as cn,H as Ln,U as Zt,D as vt,B as St,d as un,t as la,e as ca,f as Un,p as fa,g as da,E as ua,h as pt,P as dn,A as pa,i as Fn,j as wt,k as Cn,l as ui,m as pn,n as hn,o as Lr,q as ha,r as Wt,s as Pn,u as ma,v as _a,x as ln,O as ga,y as va,z as Sa,G as Ea,I as Ma,J as xa,K as Ta,Q as Aa,T as Ra,X as ba,Y as Ca,Z as Pa,_ as wa,$ as La,a0 as Ua,a1 as Da,a2 as Ur,a3 as Dr,a4 as Bn,a5 as tn,a6 as Sn,a7 as Ia,a8 as qt,a9 as ya,aa as Na,ab as Oa,ac as Fa,ad as Ir,ae as Ba,af as Ga,ag as Ha,ah as Va,ai as We,aj as ka,ak as za,al as Wa,am as Ot,an as _n,ao as An,ap as it,aq as yr,ar as Kt,as as Pt,at as wn,au as Nr,av as Or,aw as Fr,ax as pi,ay as Xa,az as Ya,aA as qa,aB as Br,aC as Yt,aD as Ka,aE as $a,aF as Za,aG as Qa,aH as Ja,aI as Gr,aJ as ja,aK as Hr,aL as Vr,aM as Gn,aN as Hn,aO as Vn,aP as kn,aQ as Je,aR as Ai,aS as Ri,aT as bi,aU as Ci,aV as Pi,aW as wi,aX as Li,aY as Ui,aZ as Di,a_ as Ii,a$ as yi,b0 as Ni,b1 as Oi,b2 as Fi,b3 as Bi,b4 as Gi,b5 as Hi,b6 as Vi,b7 as ki,b8 as zi,b9 as Wi,ba as zn,bb as Xi,bc as Yi,bd as eo,be as qi,bf as Ki,bg as $i,bh as Jn,bi as jn,bj as ei,bk as ti,bl as ni,bm as ii,bn as ri,bo as to,bp as Zi,bq as no,br as Rn,bs as io,bt as Qi,bu as Ji,bv as ji,bw as ai,bx as oi,by as ro,bz as hi,bA as ao,bB as Dn,bC as oo,bD as so,bE as kr,bF as Qt,bG as er,bH as zr,bI as tr,bJ as Wr,bK as mn,bL as an,bM as lo,bN as Ut,bO as co,bP as fo,bQ as uo,bR as si,bS as _t,bT as po,bU as ho,bV as mo,bW as _o,bX as go,bY as vo,bZ as So,b_ as Eo,b$ as Mo,c0 as xo,c1 as To,c2 as Ao,c3 as Ro,c4 as bo,c5 as Co,c6 as Po,c7 as wo,c8 as Nt,c9 as Jt,ca as Lt,cb as Lo,cc as Uo,cd as Do,ce as Io,cf as yo,cg as No,ch as Xr,ci as Yr,cj as qr,ck as li,cl as Oo,cm as Fo,cn as Bo,co as Go,cp as Ho,cq as Vo,cr as ko,cs as zo,ct as Wo,cu as Xo,cv as Yo}from"./materials-Cqxg8koQ.js";import{G as ct,c as Ft,s as In,F as nt,d as Kr,o as qo,w as Wn,B as dt,a as Ko,S as Ie,r as mi,H as pe,p as nr,P as Mt,b as Dt,e as $o,f as Zo,l as Qo,g as Jo,E as jo,h as es}from"./index-Cd3NQQtH.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $r(){let e=null,n=!1,t=null,i=null;function s(o,_){t(o,_),i=e.requestAnimationFrame(s)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(s),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function ts(e){const n=new WeakMap;function t(d,S){const T=d.array,A=d.usage,M=T.byteLength,l=e.createBuffer();e.bindBuffer(S,l),e.bufferData(S,T,A),d.onUploadCallback();let p;if(T instanceof Float32Array)p=e.FLOAT;else if(T instanceof Uint16Array)d.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(T instanceof Int16Array)p=e.SHORT;else if(T instanceof Uint32Array)p=e.UNSIGNED_INT;else if(T instanceof Int32Array)p=e.INT;else if(T instanceof Int8Array)p=e.BYTE;else if(T instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(T instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+T);return{buffer:l,type:p,bytesPerElement:T.BYTES_PER_ELEMENT,version:d.version,size:M}}function i(d,S,T){const A=S.array,M=S.updateRanges;if(e.bindBuffer(T,d),M.length===0)e.bufferSubData(T,0,A);else{M.sort((p,x)=>p.start-x.start);let l=0;for(let p=1;p<M.length;p++){const x=M[l],g=M[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++l,M[l]=g)}M.length=l+1;for(let p=0,x=M.length;p<x;p++){const g=M[p];e.bufferSubData(T,g.start*A.BYTES_PER_ELEMENT,A,g.start,g.count)}S.clearUpdateRanges()}S.onUploadCallback()}function s(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function o(d){d.isInterleavedBufferAttribute&&(d=d.data);const S=n.get(d);S&&(e.deleteBuffer(S.buffer),n.delete(d))}function _(d,S){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const A=n.get(d);(!A||A.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const T=n.get(d);if(T===void 0)n.set(d,t(d,S));else if(T.version<d.version){if(T.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(T.buffer,d,S),T.version=d.version}}return{get:s,remove:o,update:_}}var ns=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,is=`#ifdef USE_ALPHAHASH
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
#endif`,rs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,as=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,os=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ss=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ls=`#ifdef USE_AOMAP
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
#endif`,cs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fs=`#ifdef USE_BATCHING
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
#endif`,ds=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,us=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ps=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hs=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ms=`#ifdef USE_IRIDESCENCE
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
#endif`,_s=`#ifdef USE_BUMPMAP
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
#endif`,gs=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ss=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Es=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ms=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ts=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,As=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rs=`#define PI 3.141592653589793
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
} // validated`,bs=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cs=`vec3 transformedNormal = objectNormal;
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
#endif`,Ps=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ws=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ls=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Us=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ds="gl_FragColor = linearToOutputTexel( gl_FragColor );",Is=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ys=`#ifdef USE_ENVMAP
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
#endif`,Ns=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Os=`#ifdef USE_ENVMAP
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
#endif`,Fs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bs=`#ifdef USE_ENVMAP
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
#endif`,Gs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hs=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ks=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zs=`#ifdef USE_GRADIENTMAP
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
}`,Ws=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xs=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ys=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qs=`uniform bool receiveShadow;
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
#endif`,Ks=`#ifdef USE_ENVMAP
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
#endif`,$s=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Js=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,js=`PhysicalMaterial material;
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
#endif`,el=`struct PhysicalMaterial {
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
}`,tl=`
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
#endif`,nl=`#if defined( RE_IndirectDiffuse )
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
#endif`,il=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,al=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ol=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ll=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dl=`#if defined( USE_POINTS_UV )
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
#endif`,ul=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ml=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_l=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gl=`#ifdef USE_MORPHTARGETS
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
#endif`,vl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,El=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ml=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Al=`#ifdef USE_NORMALMAP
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
#endif`,Rl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ll=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ul=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Il=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ol=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hl=`float getShadowMask() {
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
}`,Vl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kl=`#ifdef USE_SKINNING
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
#endif`,zl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wl=`#ifdef USE_SKINNING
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
#endif`,Xl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ql=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$l=`#ifdef USE_TRANSMISSION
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
#endif`,Zl=`#ifdef USE_TRANSMISSION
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
#endif`,Ql=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ec=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nc=`uniform sampler2D t2D;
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
}`,ic=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ac=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sc=`#include <common>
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
}`,lc=`#if DEPTH_PACKING == 3200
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
}`,cc=`#define DISTANCE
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
}`,fc=`#define DISTANCE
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
}`,dc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pc=`uniform float scale;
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
}`,hc=`uniform vec3 diffuse;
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
}`,mc=`#include <common>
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
}`,_c=`uniform vec3 diffuse;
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
}`,gc=`#define LAMBERT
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
}`,vc=`#define LAMBERT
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
}`,Sc=`#define MATCAP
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
}`,Ec=`#define MATCAP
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
}`,Mc=`#define NORMAL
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
}`,xc=`#define NORMAL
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
}`,Tc=`#define PHONG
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
}`,Ac=`#define PHONG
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
}`,Rc=`#define STANDARD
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
}`,bc=`#define STANDARD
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
}`,Cc=`#define TOON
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
}`,Pc=`#define TOON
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
}`,wc=`uniform float size;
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
}`,Lc=`uniform vec3 diffuse;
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
}`,Uc=`#include <common>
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
}`,Dc=`uniform vec3 color;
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
}`,Ic=`uniform float rotation;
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
}`,yc=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:ns,alphahash_pars_fragment:is,alphamap_fragment:rs,alphamap_pars_fragment:as,alphatest_fragment:os,alphatest_pars_fragment:ss,aomap_fragment:ls,aomap_pars_fragment:cs,batching_pars_vertex:fs,batching_vertex:ds,begin_vertex:us,beginnormal_vertex:ps,bsdfs:hs,iridescence_fragment:ms,bumpmap_pars_fragment:_s,clipping_planes_fragment:gs,clipping_planes_pars_fragment:vs,clipping_planes_pars_vertex:Ss,clipping_planes_vertex:Es,color_fragment:Ms,color_pars_fragment:xs,color_pars_vertex:Ts,color_vertex:As,common:Rs,cube_uv_reflection_fragment:bs,defaultnormal_vertex:Cs,displacementmap_pars_vertex:Ps,displacementmap_vertex:ws,emissivemap_fragment:Ls,emissivemap_pars_fragment:Us,colorspace_fragment:Ds,colorspace_pars_fragment:Is,envmap_fragment:ys,envmap_common_pars_fragment:Ns,envmap_pars_fragment:Os,envmap_pars_vertex:Fs,envmap_physical_pars_fragment:Ks,envmap_vertex:Bs,fog_vertex:Gs,fog_pars_vertex:Hs,fog_fragment:Vs,fog_pars_fragment:ks,gradientmap_pars_fragment:zs,lightmap_pars_fragment:Ws,lights_lambert_fragment:Xs,lights_lambert_pars_fragment:Ys,lights_pars_begin:qs,lights_toon_fragment:$s,lights_toon_pars_fragment:Zs,lights_phong_fragment:Qs,lights_phong_pars_fragment:Js,lights_physical_fragment:js,lights_physical_pars_fragment:el,lights_fragment_begin:tl,lights_fragment_maps:nl,lights_fragment_end:il,logdepthbuf_fragment:rl,logdepthbuf_pars_fragment:al,logdepthbuf_pars_vertex:ol,logdepthbuf_vertex:sl,map_fragment:ll,map_pars_fragment:cl,map_particle_fragment:fl,map_particle_pars_fragment:dl,metalnessmap_fragment:ul,metalnessmap_pars_fragment:pl,morphinstance_vertex:hl,morphcolor_vertex:ml,morphnormal_vertex:_l,morphtarget_pars_vertex:gl,morphtarget_vertex:vl,normal_fragment_begin:Sl,normal_fragment_maps:El,normal_pars_fragment:Ml,normal_pars_vertex:xl,normal_vertex:Tl,normalmap_pars_fragment:Al,clearcoat_normal_fragment_begin:Rl,clearcoat_normal_fragment_maps:bl,clearcoat_pars_fragment:Cl,iridescence_pars_fragment:Pl,opaque_fragment:wl,packing:Ll,premultiplied_alpha_fragment:Ul,project_vertex:Dl,dithering_fragment:Il,dithering_pars_fragment:yl,roughnessmap_fragment:Nl,roughnessmap_pars_fragment:Ol,shadowmap_pars_fragment:Fl,shadowmap_pars_vertex:Bl,shadowmap_vertex:Gl,shadowmask_pars_fragment:Hl,skinbase_vertex:Vl,skinning_pars_vertex:kl,skinning_vertex:zl,skinnormal_vertex:Wl,specularmap_fragment:Xl,specularmap_pars_fragment:Yl,tonemapping_fragment:ql,tonemapping_pars_fragment:Kl,transmission_fragment:$l,transmission_pars_fragment:Zl,uv_pars_fragment:Ql,uv_pars_vertex:Jl,uv_vertex:jl,worldpos_vertex:ec,background_vert:tc,background_frag:nc,backgroundCube_vert:ic,backgroundCube_frag:rc,cube_vert:ac,cube_frag:oc,depth_vert:sc,depth_frag:lc,distanceRGBA_vert:cc,distanceRGBA_frag:fc,equirect_vert:dc,equirect_frag:uc,linedashed_vert:pc,linedashed_frag:hc,meshbasic_vert:mc,meshbasic_frag:_c,meshlambert_vert:gc,meshlambert_frag:vc,meshmatcap_vert:Sc,meshmatcap_frag:Ec,meshnormal_vert:Mc,meshnormal_frag:xc,meshphong_vert:Tc,meshphong_frag:Ac,meshphysical_vert:Rc,meshphysical_frag:bc,meshtoon_vert:Cc,meshtoon_frag:Pc,points_vert:wc,points_frag:Lc,shadow_vert:Uc,shadow_frag:Dc,sprite_vert:Ic,sprite_frag:yc},oe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},bt={basic:{uniforms:_t([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:_t([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:_t([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:_t([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:_t([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:_t([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:_t([oe.points,oe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:_t([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:_t([oe.common,oe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:_t([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:_t([oe.sprite,oe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:_t([oe.common,oe.displacementmap,{referencePosition:{value:new He},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:_t([oe.lights,oe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};bt.physical={uniforms:_t([bt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const En={r:0,b:0,g:0},Ht=new zr,Nc=new $t;function Oc(e,n,t,i,s,o,_){const d=new Xe(0);let S=o===!0?0:1,T,A,M=null,l=0,p=null;function x(c){let h=c.isScene===!0?c.background:null;return h&&h.isTexture&&(h=(c.backgroundBlurriness>0?t:n).get(h)),h}function g(c){let h=!1;const C=x(c);C===null?r(d,S):C&&C.isColor&&(r(C,1),h=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,_):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,_),(e.autoClear||h)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function a(c,h){const C=x(h);C&&(C.isCubeTexture||C.mapping===Dn)?(A===void 0&&(A=new it(new Qt(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:er(bt.backgroundCube.uniforms),vertexShader:bt.backgroundCube.vertexShader,fragmentShader:bt.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(P,L,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(A)),Ht.copy(h.backgroundRotation),Ht.x*=-1,Ht.y*=-1,Ht.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ht.y*=-1,Ht.z*=-1),A.material.uniforms.envMap.value=C,A.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,A.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(Nc.makeRotationFromEuler(Ht)),A.material.toneMapped=ot.getTransfer(C.colorSpace)!==Je,(M!==C||l!==C.version||p!==e.toneMapping)&&(A.material.needsUpdate=!0,M=C,l=C.version,p=e.toneMapping),A.layers.enableAll(),c.unshift(A,A.geometry,A.material,0,0,null)):C&&C.isTexture&&(T===void 0&&(T=new it(new pi(2,2),new Ot({name:"BackgroundMaterial",uniforms:er(bt.background.uniforms),vertexShader:bt.background.vertexShader,fragmentShader:bt.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),T.geometry.deleteAttribute("normal"),Object.defineProperty(T.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(T)),T.material.uniforms.t2D.value=C,T.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,T.material.toneMapped=ot.getTransfer(C.colorSpace)!==Je,C.matrixAutoUpdate===!0&&C.updateMatrix(),T.material.uniforms.uvTransform.value.copy(C.matrix),(M!==C||l!==C.version||p!==e.toneMapping)&&(T.material.needsUpdate=!0,M=C,l=C.version,p=e.toneMapping),T.layers.enableAll(),c.unshift(T,T.geometry,T.material,0,0,null))}function r(c,h){c.getRGB(En,kr(e)),i.buffers.color.setClear(En.r,En.g,En.b,h,_)}function R(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),T!==void 0&&(T.geometry.dispose(),T.material.dispose(),T=void 0)}return{getClearColor:function(){return d},setClearColor:function(c,h=1){d.set(c),S=h,r(d,S)},getClearAlpha:function(){return S},setClearAlpha:function(c){S=c,r(d,S)},render:g,addToRenderList:a,dispose:R}}function Fc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=l(null);let o=s,_=!1;function d(m,w,Y,N,y){let J=!1;const z=M(N,Y,w);o!==z&&(o=z,T(o.object)),J=p(m,N,Y,y),J&&x(m,N,Y,y),y!==null&&n.update(y,e.ELEMENT_ARRAY_BUFFER),(J||_)&&(_=!1,h(m,w,Y,N),y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(y).buffer))}function S(){return e.createVertexArray()}function T(m){return e.bindVertexArray(m)}function A(m){return e.deleteVertexArray(m)}function M(m,w,Y){const N=Y.wireframe===!0;let y=i[m.id];y===void 0&&(y={},i[m.id]=y);let J=y[w.id];J===void 0&&(J={},y[w.id]=J);let z=J[N];return z===void 0&&(z=l(S()),J[N]=z),z}function l(m){const w=[],Y=[],N=[];for(let y=0;y<t;y++)w[y]=0,Y[y]=0,N[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:Y,attributeDivisors:N,object:m,attributes:{},index:null}}function p(m,w,Y,N){const y=o.attributes,J=w.attributes;let z=0;const ie=Y.getAttributes();for(const k in ie)if(ie[k].location>=0){const q=y[k];let re=J[k];if(re===void 0&&(k==="instanceMatrix"&&m.instanceMatrix&&(re=m.instanceMatrix),k==="instanceColor"&&m.instanceColor&&(re=m.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;z++}return o.attributesNum!==z||o.index!==N}function x(m,w,Y,N){const y={},J=w.attributes;let z=0;const ie=Y.getAttributes();for(const k in ie)if(ie[k].location>=0){let q=J[k];q===void 0&&(k==="instanceMatrix"&&m.instanceMatrix&&(q=m.instanceMatrix),k==="instanceColor"&&m.instanceColor&&(q=m.instanceColor));const re={};re.attribute=q,q&&q.data&&(re.data=q.data),y[k]=re,z++}o.attributes=y,o.attributesNum=z,o.index=N}function g(){const m=o.newAttributes;for(let w=0,Y=m.length;w<Y;w++)m[w]=0}function a(m){r(m,0)}function r(m,w){const Y=o.newAttributes,N=o.enabledAttributes,y=o.attributeDivisors;Y[m]=1,N[m]===0&&(e.enableVertexAttribArray(m),N[m]=1),y[m]!==w&&(e.vertexAttribDivisor(m,w),y[m]=w)}function R(){const m=o.newAttributes,w=o.enabledAttributes;for(let Y=0,N=w.length;Y<N;Y++)w[Y]!==m[Y]&&(e.disableVertexAttribArray(Y),w[Y]=0)}function c(m,w,Y,N,y,J,z){z===!0?e.vertexAttribIPointer(m,w,Y,y,J):e.vertexAttribPointer(m,w,Y,N,y,J)}function h(m,w,Y,N){g();const y=N.attributes,J=Y.getAttributes(),z=w.defaultAttributeValues;for(const ie in J){const k=J[ie];if(k.location>=0){let X=y[ie];if(X===void 0&&(ie==="instanceMatrix"&&m.instanceMatrix&&(X=m.instanceMatrix),ie==="instanceColor"&&m.instanceColor&&(X=m.instanceColor)),X!==void 0){const q=X.normalized,re=X.itemSize,ae=n.get(X);if(ae===void 0)continue;const me=ae.buffer,O=ae.type,F=ae.bytesPerElement,$=O===e.INT||O===e.UNSIGNED_INT||X.gpuType===Br;if(X.isInterleavedBufferAttribute){const te=X.data,fe=te.stride,xe=X.offset;if(te.isInstancedInterleavedBuffer){for(let Ee=0;Ee<k.locationSize;Ee++)r(k.location+Ee,te.meshPerAttribute);m.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ee=0;Ee<k.locationSize;Ee++)a(k.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,me);for(let Ee=0;Ee<k.locationSize;Ee++)c(k.location+Ee,re/k.locationSize,O,q,fe*F,(xe+re/k.locationSize*Ee)*F,$)}else{if(X.isInstancedBufferAttribute){for(let te=0;te<k.locationSize;te++)r(k.location+te,X.meshPerAttribute);m.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let te=0;te<k.locationSize;te++)a(k.location+te);e.bindBuffer(e.ARRAY_BUFFER,me);for(let te=0;te<k.locationSize;te++)c(k.location+te,re/k.locationSize,O,q,re*F,re/k.locationSize*te*F,$)}}else if(z!==void 0){const q=z[ie];if(q!==void 0)switch(q.length){case 2:e.vertexAttrib2fv(k.location,q);break;case 3:e.vertexAttrib3fv(k.location,q);break;case 4:e.vertexAttrib4fv(k.location,q);break;default:e.vertexAttrib1fv(k.location,q)}}}}R()}function C(){V();for(const m in i){const w=i[m];for(const Y in w){const N=w[Y];for(const y in N)A(N[y].object),delete N[y];delete w[Y]}delete i[m]}}function P(m){if(i[m.id]===void 0)return;const w=i[m.id];for(const Y in w){const N=w[Y];for(const y in N)A(N[y].object),delete N[y];delete w[Y]}delete i[m.id]}function L(m){for(const w in i){const Y=i[w];if(Y[m.id]===void 0)continue;const N=Y[m.id];for(const y in N)A(N[y].object),delete N[y];delete Y[m.id]}}function V(){v(),_=!0,o!==s&&(o=s,T(o.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:d,reset:V,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:a,disableUnusedAttributes:R}}function Bc(e,n,t){let i;function s(T){i=T}function o(T,A){e.drawArrays(i,T,A),t.update(A,i,1)}function _(T,A,M){M!==0&&(e.drawArraysInstanced(i,T,A,M),t.update(A,i,M))}function d(T,A,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,T,0,A,0,M);let p=0;for(let x=0;x<M;x++)p+=A[x];t.update(p,i,1)}function S(T,A,M,l){if(M===0)return;const p=n.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<T.length;x++)_(T[x],A[x],l[x]);else{p.multiDrawArraysInstancedWEBGL(i,T,0,A,0,l,0,M);let x=0;for(let g=0;g<M;g++)x+=A[g]*l[g];t.update(x,i,1)}}this.setMode=s,this.render=o,this.renderInstances=_,this.renderMultiDraw=d,this.renderMultiDrawInstances=S}function Gc(e,n,t,i){let s;function o(){if(s!==void 0)return s;if(n.has("EXT_texture_filter_anisotropic")===!0){const L=n.get("EXT_texture_filter_anisotropic");s=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function _(L){return!(L!==wt&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const V=L===Ln&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(L!==Zt&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Yt&&!V)}function S(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let T=t.precision!==void 0?t.precision:"highp";const A=S(T);A!==T&&(console.warn("THREE.WebGLRenderer:",T,"not supported, using",A,"instead."),T=A);const M=t.logarithmicDepthBuffer===!0,l=t.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),a=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),r=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),c=e.getParameter(e.MAX_VARYING_VECTORS),h=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,P=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:S,textureFormatReadable:_,textureTypeReadable:d,precision:T,logarithmicDepthBuffer:M,reverseDepthBuffer:l,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:a,maxAttributes:r,maxVertexUniforms:R,maxVaryings:c,maxFragmentUniforms:h,vertexTextures:C,maxSamples:P}}function Hc(e){const n=this;let t=null,i=0,s=!1,o=!1;const _=new Va,d=new We,S={value:null,needsUpdate:!1};this.uniform=S,this.numPlanes=0,this.numIntersection=0,this.init=function(M,l){const p=M.length!==0||l||i!==0||s;return s=l,i=M.length,p},this.beginShadows=function(){o=!0,A(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(M,l){t=A(M,l,0)},this.setState=function(M,l,p){const x=M.clippingPlanes,g=M.clipIntersection,a=M.clipShadows,r=e.get(M);if(!s||x===null||x.length===0||o&&!a)o?A(null):T();else{const R=o?0:i,c=R*4;let h=r.clippingState||null;S.value=h,h=A(x,l,c,p);for(let C=0;C!==c;++C)h[C]=t[C];r.clippingState=h,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=R}};function T(){S.value!==t&&(S.value=t,S.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function A(M,l,p,x){const g=M!==null?M.length:0;let a=null;if(g!==0){if(a=S.value,x!==!0||a===null){const r=p+g*4,R=l.matrixWorldInverse;d.getNormalMatrix(R),(a===null||a.length<r)&&(a=new Float32Array(r));for(let c=0,h=p;c!==g;++c,h+=4)_.copy(M[c]).applyMatrix4(R,d),_.normal.toArray(a,h),a[h+3]=_.constant}S.value=a,S.needsUpdate=!0}return n.numPlanes=g,n.numIntersection=0,a}}function Vc(e){let n=new WeakMap;function t(_,d){return d===ai?_.mapping=mn:d===oi&&(_.mapping=an),_}function i(_){if(_&&_.isTexture){const d=_.mapping;if(d===ai||d===oi)if(n.has(_)){const S=n.get(_).texture;return t(S,_.mapping)}else{const S=_.image;if(S&&S.height>0){const T=new ro(S.height);return T.fromEquirectangularTexture(e,_),n.set(_,T),_.addEventListener("dispose",s),t(T.texture,_.mapping)}else return null}}return _}function s(_){const d=_.target;d.removeEventListener("dispose",s);const S=n.get(d);S!==void 0&&(n.delete(d),S.dispose())}function o(){n=new WeakMap}return{get:i,dispose:o}}const nn=4,ir=[.125,.215,.35,.446,.526,.582],Xt=20,Xn=new lo,rr=new Xe;let Yn=null,qn=0,Kn=0,$n=!1;const zt=(1+Math.sqrt(5))/2,en=1/zt,ar=[new He(-zt,en,0),new He(zt,en,0),new He(-en,0,zt),new He(en,0,zt),new He(0,zt,-en),new He(0,zt,en),new He(-1,1,-1),new He(1,1,-1),new He(-1,1,1),new He(1,1,1)],kc=new He;class or{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,s=100,o={}){const{size:_=256,position:d=kc}=o;Yn=this._renderer.getRenderTarget(),qn=this._renderer.getActiveCubeFace(),Kn=this._renderer.getActiveMipmapLevel(),$n=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(_);const S=this._allocateTargets();return S.depthBuffer=!0,this._sceneToCubeUV(n,i,s,S,d),t>0&&this._blur(S,0,0,t),this._applyPMREM(S),this._cleanup(S),S}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Yn,qn,Kn),this._renderer.xr.enabled=$n,n.scissorTest=!1,Mn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===mn||n.mapping===an?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Yn=this._renderer.getRenderTarget(),qn=this._renderer.getActiveCubeFace(),Kn=this._renderer.getActiveMipmapLevel(),$n=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Ln,format:wt,colorSpace:Un,depthBuffer:!1},s=sr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sr(n,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zc(o)),this._blurMaterial=Wc(o,n,t)}return s}_compileMaterial(n){const t=new it(this._lodPlanes[0],n);this._renderer.compile(t,Xn)}_sceneToCubeUV(n,t,i,s,o){const S=new dn(90,1,t,i),T=[1,-1,1,1,1,1],A=[1,1,1,-1,-1,-1],M=this._renderer,l=M.autoClear,p=M.toneMapping;M.getClearColor(rr),M.toneMapping=yt,M.autoClear=!1;const x=new Ut({name:"PMREM.Background",side:St,depthWrite:!1,depthTest:!1}),g=new it(new Qt,x);let a=!1;const r=n.background;r?r.isColor&&(x.color.copy(r),n.background=null,a=!0):(x.color.copy(rr),a=!0);for(let R=0;R<6;R++){const c=R%3;c===0?(S.up.set(0,T[R],0),S.position.set(o.x,o.y,o.z),S.lookAt(o.x+A[R],o.y,o.z)):c===1?(S.up.set(0,0,T[R]),S.position.set(o.x,o.y,o.z),S.lookAt(o.x,o.y+A[R],o.z)):(S.up.set(0,T[R],0),S.position.set(o.x,o.y,o.z),S.lookAt(o.x,o.y,o.z+A[R]));const h=this._cubeSize;Mn(s,c*h,R>2?h:0,h,h),M.setRenderTarget(s),a&&M.render(g,S),M.render(n,S)}g.geometry.dispose(),g.material.dispose(),M.toneMapping=p,M.autoClear=l,n.background=r}_textureToCubeUV(n,t){const i=this._renderer,s=n.mapping===mn||n.mapping===an;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cr()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lr());const o=s?this._cubemapMaterial:this._equirectMaterial,_=new it(this._lodPlanes[0],o),d=o.uniforms;d.envMap.value=n;const S=this._cubeSize;Mn(t,0,0,3*S,2*S),i.setRenderTarget(t),i.render(_,Xn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const _=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),d=ar[(s-o-1)%ar.length];this._blur(n,o-1,o,_,d)}t.autoClear=i}_blur(n,t,i,s,o){const _=this._pingPongRenderTarget;this._halfBlur(n,_,t,i,s,"latitudinal",o),this._halfBlur(_,n,i,i,s,"longitudinal",o)}_halfBlur(n,t,i,s,o,_,d){const S=this._renderer,T=this._blurMaterial;_!=="latitudinal"&&_!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const A=3,M=new it(this._lodPlanes[s],T),l=T.uniforms,p=this._sizeLods[i]-1,x=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Xt-1),g=o/x,a=isFinite(o)?1+Math.floor(A*g):Xt;a>Xt&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${a} samples when the maximum is set to ${Xt}`);const r=[];let R=0;for(let L=0;L<Xt;++L){const V=L/g,v=Math.exp(-V*V/2);r.push(v),L===0?R+=v:L<a&&(R+=2*v)}for(let L=0;L<r.length;L++)r[L]=r[L]/R;l.envMap.value=n.texture,l.samples.value=a,l.weights.value=r,l.latitudinal.value=_==="latitudinal",d&&(l.poleAxis.value=d);const{_lodMax:c}=this;l.dTheta.value=x,l.mipInt.value=c-i;const h=this._sizeLods[s],C=3*h*(s>c-nn?s-c+nn:0),P=4*(this._cubeSize-h);Mn(t,C,P,3*h,2*h),S.setRenderTarget(t),S.render(M,Xn)}}function zc(e){const n=[],t=[],i=[];let s=e;const o=e-nn+1+ir.length;for(let _=0;_<o;_++){const d=Math.pow(2,s);t.push(d);let S=1/d;_>e-nn?S=ir[_-e+nn-1]:_===0&&(S=0),i.push(S);const T=1/(d-2),A=-T,M=1+T,l=[A,A,M,A,M,M,A,A,M,M,A,M],p=6,x=6,g=3,a=2,r=1,R=new Float32Array(g*x*p),c=new Float32Array(a*x*p),h=new Float32Array(r*x*p);for(let P=0;P<p;P++){const L=P%3*2/3-1,V=P>2?0:-1,v=[L,V,0,L+2/3,V,0,L+2/3,V+1,0,L,V,0,L+2/3,V+1,0,L,V+1,0];R.set(v,g*x*P),c.set(l,a*x*P);const m=[P,P,P,P,P,P];h.set(m,r*x*P)}const C=new _n;C.setAttribute("position",new An(R,g)),C.setAttribute("uv",new An(c,a)),C.setAttribute("faceIndex",new An(h,r)),n.push(C),s>nn&&s--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function sr(e,n,t){const i=new rn(e,n,t);return i.texture.mapping=Dn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mn(e,n,t,i,s){e.viewport.set(n,t,i,s),e.scissor.set(n,t,i,s)}function Wc(e,n,t){const i=new Float32Array(Xt),s=new He(0,1,0);return new Ot({name:"SphericalGaussianBlur",defines:{n:Xt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_i(),fragmentShader:`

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
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function lr(){return new Ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_i(),fragmentShader:`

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
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function cr(){return new Ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_i(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function _i(){return`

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
	`}function Xc(e){let n=new WeakMap,t=null;function i(d){if(d&&d.isTexture){const S=d.mapping,T=S===ai||S===oi,A=S===mn||S===an;if(T||A){let M=n.get(d);const l=M!==void 0?M.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==l)return t===null&&(t=new or(e)),M=T?t.fromEquirectangular(d,M):t.fromCubemap(d,M),M.texture.pmremVersion=d.pmremVersion,n.set(d,M),M.texture;if(M!==void 0)return M.texture;{const p=d.image;return T&&p&&p.height>0||A&&p&&s(p)?(t===null&&(t=new or(e)),M=T?t.fromEquirectangular(d):t.fromCubemap(d),M.texture.pmremVersion=d.pmremVersion,n.set(d,M),d.addEventListener("dispose",o),M.texture):null}}}return d}function s(d){let S=0;const T=6;for(let A=0;A<T;A++)d[A]!==void 0&&S++;return S===T}function o(d){const S=d.target;S.removeEventListener("dispose",o);const T=n.get(S);T!==void 0&&(n.delete(S),T.dispose())}function _(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:_}}function Yc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return n[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&kt("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qc(e,n,t,i){const s={},o=new WeakMap;function _(M){const l=M.target;l.index!==null&&n.remove(l.index);for(const x in l.attributes)n.remove(l.attributes[x]);l.removeEventListener("dispose",_),delete s[l.id];const p=o.get(l);p&&(n.remove(p),o.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function d(M,l){return s[l.id]===!0||(l.addEventListener("dispose",_),s[l.id]=!0,t.memory.geometries++),l}function S(M){const l=M.attributes;for(const p in l)n.update(l[p],e.ARRAY_BUFFER)}function T(M){const l=[],p=M.index,x=M.attributes.position;let g=0;if(p!==null){const R=p.array;g=p.version;for(let c=0,h=R.length;c<h;c+=3){const C=R[c+0],P=R[c+1],L=R[c+2];l.push(C,P,P,L,L,C)}}else if(x!==void 0){const R=x.array;g=x.version;for(let c=0,h=R.length/3-1;c<h;c+=3){const C=c+0,P=c+1,L=c+2;l.push(C,P,P,L,L,C)}}else return;const a=new(uo(l)?co:fo)(l,1);a.version=g;const r=o.get(M);r&&n.remove(r),o.set(M,a)}function A(M){const l=o.get(M);if(l){const p=M.index;p!==null&&l.version<p.version&&T(M)}else T(M);return o.get(M)}return{get:d,update:S,getWireframeAttribute:A}}function Kc(e,n,t){let i;function s(l){i=l}let o,_;function d(l){o=l.type,_=l.bytesPerElement}function S(l,p){e.drawElements(i,p,o,l*_),t.update(p,i,1)}function T(l,p,x){x!==0&&(e.drawElementsInstanced(i,p,o,l*_,x),t.update(p,i,x))}function A(l,p,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,l,0,x);let a=0;for(let r=0;r<x;r++)a+=p[r];t.update(a,i,1)}function M(l,p,x,g){if(x===0)return;const a=n.get("WEBGL_multi_draw");if(a===null)for(let r=0;r<l.length;r++)T(l[r]/_,p[r],g[r]);else{a.multiDrawElementsInstancedWEBGL(i,p,0,o,l,0,g,0,x);let r=0;for(let R=0;R<x;R++)r+=p[R]*g[R];t.update(r,i,1)}}this.setMode=s,this.setIndex=d,this.render=S,this.renderInstances=T,this.renderMultiDraw=A,this.renderMultiDrawInstances=M}function $c(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,_,d){switch(t.calls++,_){case e.TRIANGLES:t.triangles+=d*(o/3);break;case e.LINES:t.lines+=d*(o/2);break;case e.LINE_STRIP:t.lines+=d*(o-1);break;case e.LINE_LOOP:t.lines+=d*o;break;case e.POINTS:t.points+=d*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",_);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zc(e,n,t){const i=new WeakMap,s=new gt;function o(_,d,S){const T=_.morphTargetInfluences,A=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,M=A!==void 0?A.length:0;let l=i.get(d);if(l===void 0||l.count!==M){let v=function(){L.dispose(),i.delete(d),d.removeEventListener("dispose",v)};l!==void 0&&l.texture.dispose();const p=d.morphAttributes.position!==void 0,x=d.morphAttributes.normal!==void 0,g=d.morphAttributes.color!==void 0,a=d.morphAttributes.position||[],r=d.morphAttributes.normal||[],R=d.morphAttributes.color||[];let c=0;p===!0&&(c=1),x===!0&&(c=2),g===!0&&(c=3);let h=d.attributes.position.count*c,C=1;h>n.maxTextureSize&&(C=Math.ceil(h/n.maxTextureSize),h=n.maxTextureSize);const P=new Float32Array(h*C*4*M),L=new hi(P,h,C,M);L.type=Yt,L.needsUpdate=!0;const V=c*4;for(let m=0;m<M;m++){const w=a[m],Y=r[m],N=R[m],y=h*C*4*m;for(let J=0;J<w.count;J++){const z=J*V;p===!0&&(s.fromBufferAttribute(w,J),P[y+z+0]=s.x,P[y+z+1]=s.y,P[y+z+2]=s.z,P[y+z+3]=0),x===!0&&(s.fromBufferAttribute(Y,J),P[y+z+4]=s.x,P[y+z+5]=s.y,P[y+z+6]=s.z,P[y+z+7]=0),g===!0&&(s.fromBufferAttribute(N,J),P[y+z+8]=s.x,P[y+z+9]=s.y,P[y+z+10]=s.z,P[y+z+11]=N.itemSize===4?s.w:1)}}l={count:M,texture:L,size:new pt(h,C)},i.set(d,l),d.addEventListener("dispose",v)}if(_.isInstancedMesh===!0&&_.morphTexture!==null)S.getUniforms().setValue(e,"morphTexture",_.morphTexture,t);else{let p=0;for(let g=0;g<T.length;g++)p+=T[g];const x=d.morphTargetsRelative?1:1-p;S.getUniforms().setValue(e,"morphTargetBaseInfluence",x),S.getUniforms().setValue(e,"morphTargetInfluences",T)}S.getUniforms().setValue(e,"morphTargetsTexture",l.texture,t),S.getUniforms().setValue(e,"morphTargetsTextureSize",l.size)}return{update:o}}function Qc(e,n,t,i){let s=new WeakMap;function o(S){const T=i.render.frame,A=S.geometry,M=n.get(S,A);if(s.get(M)!==T&&(n.update(M),s.set(M,T)),S.isInstancedMesh&&(S.hasEventListener("dispose",d)===!1&&S.addEventListener("dispose",d),s.get(S)!==T&&(t.update(S.instanceMatrix,e.ARRAY_BUFFER),S.instanceColor!==null&&t.update(S.instanceColor,e.ARRAY_BUFFER),s.set(S,T))),S.isSkinnedMesh){const l=S.skeleton;s.get(l)!==T&&(l.update(),s.set(l,T))}return M}function _(){s=new WeakMap}function d(S){const T=S.target;T.removeEventListener("dispose",d),t.remove(T.instanceMatrix),T.instanceColor!==null&&t.remove(T.instanceColor)}return{update:o,dispose:_}}const Zr=new Fr,fr=new Lr(1,1),Qr=new hi,Jr=new To,jr=new xo,dr=[],ur=[],pr=new Float32Array(16),hr=new Float32Array(9),mr=new Float32Array(4);function on(e,n,t){const i=e[0];if(i<=0||i>0)return e;const s=n*t;let o=dr[s];if(o===void 0&&(o=new Float32Array(s),dr[s]=o),n!==0){i.toArray(o,0);for(let _=1,d=0;_!==n;++_)d+=t,e[_].toArray(o,d)}return o}function st(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function lt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function yn(e,n){let t=ur[n];t===void 0&&(t=new Int32Array(n),ur[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Jc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function jc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2fv(this.addr,n),lt(t,n)}}function ef(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(st(t,n))return;e.uniform3fv(this.addr,n),lt(t,n)}}function tf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4fv(this.addr,n),lt(t,n)}}function nf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;mr.set(i),e.uniformMatrix2fv(this.addr,!1,mr),lt(t,i)}}function rf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;hr.set(i),e.uniformMatrix3fv(this.addr,!1,hr),lt(t,i)}}function af(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;pr.set(i),e.uniformMatrix4fv(this.addr,!1,pr),lt(t,i)}}function of(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2iv(this.addr,n),lt(t,n)}}function lf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3iv(this.addr,n),lt(t,n)}}function cf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4iv(this.addr,n),lt(t,n)}}function ff(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function df(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2uiv(this.addr,n),lt(t,n)}}function uf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3uiv(this.addr,n),lt(t,n)}}function pf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4uiv(this.addr,n),lt(t,n)}}function hf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let o;this.type===e.SAMPLER_2D_SHADOW?(fr.compareFunction=Ir,o=fr):o=Zr,t.setTexture2D(n||o,s)}function mf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(n||Jr,s)}function _f(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(n||jr,s)}function gf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(n||Qr,s)}function vf(e){switch(e){case 5126:return Jc;case 35664:return jc;case 35665:return ef;case 35666:return tf;case 35674:return nf;case 35675:return rf;case 35676:return af;case 5124:case 35670:return of;case 35667:case 35671:return sf;case 35668:case 35672:return lf;case 35669:case 35673:return cf;case 5125:return ff;case 36294:return df;case 36295:return uf;case 36296:return pf;case 35678:case 36198:case 36298:case 36306:case 35682:return hf;case 35679:case 36299:case 36307:return mf;case 35680:case 36300:case 36308:case 36293:return _f;case 36289:case 36303:case 36311:case 36292:return gf}}function Sf(e,n){e.uniform1fv(this.addr,n)}function Ef(e,n){const t=on(n,this.size,2);e.uniform2fv(this.addr,t)}function Mf(e,n){const t=on(n,this.size,3);e.uniform3fv(this.addr,t)}function xf(e,n){const t=on(n,this.size,4);e.uniform4fv(this.addr,t)}function Tf(e,n){const t=on(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Af(e,n){const t=on(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Rf(e,n){const t=on(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function bf(e,n){e.uniform1iv(this.addr,n)}function Cf(e,n){e.uniform2iv(this.addr,n)}function Pf(e,n){e.uniform3iv(this.addr,n)}function wf(e,n){e.uniform4iv(this.addr,n)}function Lf(e,n){e.uniform1uiv(this.addr,n)}function Uf(e,n){e.uniform2uiv(this.addr,n)}function Df(e,n){e.uniform3uiv(this.addr,n)}function If(e,n){e.uniform4uiv(this.addr,n)}function yf(e,n,t){const i=this.cache,s=n.length,o=yn(t,s);st(i,o)||(e.uniform1iv(this.addr,o),lt(i,o));for(let _=0;_!==s;++_)t.setTexture2D(n[_]||Zr,o[_])}function Nf(e,n,t){const i=this.cache,s=n.length,o=yn(t,s);st(i,o)||(e.uniform1iv(this.addr,o),lt(i,o));for(let _=0;_!==s;++_)t.setTexture3D(n[_]||Jr,o[_])}function Of(e,n,t){const i=this.cache,s=n.length,o=yn(t,s);st(i,o)||(e.uniform1iv(this.addr,o),lt(i,o));for(let _=0;_!==s;++_)t.setTextureCube(n[_]||jr,o[_])}function Ff(e,n,t){const i=this.cache,s=n.length,o=yn(t,s);st(i,o)||(e.uniform1iv(this.addr,o),lt(i,o));for(let _=0;_!==s;++_)t.setTexture2DArray(n[_]||Qr,o[_])}function Bf(e){switch(e){case 5126:return Sf;case 35664:return Ef;case 35665:return Mf;case 35666:return xf;case 35674:return Tf;case 35675:return Af;case 35676:return Rf;case 5124:case 35670:return bf;case 35667:case 35671:return Cf;case 35668:case 35672:return Pf;case 35669:case 35673:return wf;case 5125:return Lf;case 36294:return Uf;case 36295:return Df;case 36296:return If;case 35678:case 36198:case 36298:case 36306:case 35682:return yf;case 35679:case 36299:case 36307:return Nf;case 35680:case 36300:case 36308:case 36293:return Of;case 36289:case 36303:case 36311:case 36292:return Ff}}class Gf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vf(t.type)}}class Hf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bf(t.type)}}class Vf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const s=this.seq;for(let o=0,_=s.length;o!==_;++o){const d=s[o];d.setValue(n,t[d.id],i)}}}const Zn=/(\w+)(\])?(\[|\.)?/g;function _r(e,n){e.seq.push(n),e.map[n.id]=n}function kf(e,n,t){const i=e.name,s=i.length;for(Zn.lastIndex=0;;){const o=Zn.exec(i),_=Zn.lastIndex;let d=o[1];const S=o[2]==="]",T=o[3];if(S&&(d=d|0),T===void 0||T==="["&&_+2===s){_r(t,T===void 0?new Gf(d,e,n):new Hf(d,e,n));break}else{let M=t.map[d];M===void 0&&(M=new Vf(d),_r(t,M)),t=M}}}class bn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=n.getActiveUniform(t,s),_=n.getUniformLocation(t,o.name);kf(o,_,this)}}setValue(n,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(n,i,s)}setOptional(n,t,i){const s=t[i];s!==void 0&&this.setValue(n,i,s)}static upload(n,t,i,s){for(let o=0,_=t.length;o!==_;++o){const d=t[o],S=i[d.id];S.needsUpdate!==!1&&d.setValue(n,S.value,s)}}static seqWithValue(n,t){const i=[];for(let s=0,o=n.length;s!==o;++s){const _=n[s];_.id in t&&i.push(_)}return i}}function gr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const zf=37297;let Wf=0;function Xf(e,n){const t=e.split(`
`),i=[],s=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let _=s;_<o;_++){const d=_+1;i.push(`${d===n?">":" "} ${d}: ${t[_]}`)}return i.join(`
`)}const vr=new We;function Yf(e){ot._getMatrix(vr,ot.workingColorSpace,e);const n=`mat3( ${vr.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(e)){case Wr:return[n,"LinearTransferOETF"];case Je:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Sr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=e.getShaderInfoLog(n).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const _=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Xf(e.getShaderSource(n),_)}else return s}function qf(e,n){const t=Yf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Kf(e,n){let t;switch(n){case Mo:t="Linear";break;case Eo:t="Reinhard";break;case So:t="Cineon";break;case vo:t="ACESFilmic";break;case go:t="AgX";break;case _o:t="Neutral";break;case mo:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xn=new He;function $f(){ot.getLuminanceCoefficients(xn);const e=xn.x.toFixed(4),n=xn.y.toFixed(4),t=xn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fn).join(`
`)}function Qf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Jf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=e.getActiveAttrib(n,s),_=o.name;let d=1;o.type===e.FLOAT_MAT2&&(d=2),o.type===e.FLOAT_MAT3&&(d=3),o.type===e.FLOAT_MAT4&&(d=4),t[_]={type:o.type,location:e.getAttribLocation(n,_),locationSize:d}}return t}function fn(e){return e!==""}function Er(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Mr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const jf=/^[ \t]*#include +<([\w\d./]+)>/gm;function ci(e){return e.replace(jf,td)}const ed=new Map;function td(e,n){let t=Oe[n];if(t===void 0){const i=ed.get(n);if(i!==void 0)t=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return ci(t)}const nd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xr(e){return e.replace(nd,id)}function id(e,n,t,i){let s="";for(let o=parseInt(n);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Tr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function rd(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===yr?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===ho?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Pt&&(n="SHADOWMAP_TYPE_VSM"),n}function ad(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case mn:case an:n="ENVMAP_TYPE_CUBE";break;case Dn:n="ENVMAP_TYPE_CUBE_UV";break}return n}function od(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case an:n="ENVMAP_MODE_REFRACTION";break}return n}function sd(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Co:n="ENVMAP_BLENDING_MULTIPLY";break;case bo:n="ENVMAP_BLENDING_MIX";break;case Ro:n="ENVMAP_BLENDING_ADD";break}return n}function ld(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function cd(e,n,t,i){const s=e.getContext(),o=t.defines;let _=t.vertexShader,d=t.fragmentShader;const S=rd(t),T=ad(t),A=od(t),M=sd(t),l=ld(t),p=Zf(t),x=Qf(o),g=s.createProgram();let a,r,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(a=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(fn).join(`
`),a.length>0&&(a+=`
`),r=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(fn).join(`
`),r.length>0&&(r+=`
`)):(a=[Tr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+S:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),r=[Tr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+T:"",t.envMap?"#define "+A:"",t.envMap?"#define "+M:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+S:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yt?"#define TONE_MAPPING":"",t.toneMapping!==yt?Oe.tonemapping_pars_fragment:"",t.toneMapping!==yt?Kf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,qf("linearToOutputTexel",t.outputColorSpace),$f(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fn).join(`
`)),_=ci(_),_=Er(_,t),_=Mr(_,t),d=ci(d),d=Er(d,t),d=Mr(d,t),_=xr(_),d=xr(d),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,a=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+a,r=["#define varying in",t.glslVersion===si?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===si?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);const c=R+a+_,h=R+r+d,C=gr(s,s.VERTEX_SHADER,c),P=gr(s,s.FRAGMENT_SHADER,h);s.attachShader(g,C),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(w){if(e.debug.checkShaderErrors){const Y=s.getProgramInfoLog(g).trim(),N=s.getShaderInfoLog(C).trim(),y=s.getShaderInfoLog(P).trim();let J=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,g,C,P);else{const ie=Sr(s,C,"vertex"),k=Sr(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+Y+`
`+ie+`
`+k)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(N===""||y==="")&&(z=!1);z&&(w.diagnostics={runnable:J,programLog:Y,vertexShader:{log:N,prefix:a},fragmentShader:{log:y,prefix:r}})}s.deleteShader(C),s.deleteShader(P),V=new bn(s,g),v=Jf(s,g)}let V;this.getUniforms=function(){return V===void 0&&L(this),V};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let m=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=s.getProgramParameter(g,zf)),m},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wf++,this.cacheKey=n,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=P,this}let fd=0;class dd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),_=this._getShaderCacheForMaterial(n);return _.has(s)===!1&&(_.add(s),s.usedTimes++),_.has(o)===!1&&(_.add(o),o.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new ud(n),t.set(n,i)),i}}class ud{constructor(n){this.id=fd++,this.code=n,this.usedTimes=0}}function pd(e,n,t,i,s,o,_){const d=new po,S=new dd,T=new Set,A=[],M=s.logarithmicDepthBuffer,l=s.vertexTextures;let p=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return T.add(v),v===0?"uv":`uv${v}`}function a(v,m,w,Y,N){const y=Y.fog,J=N.geometry,z=v.isMeshStandardMaterial?Y.environment:null,ie=(v.isMeshStandardMaterial?t:n).get(v.envMap||z),k=ie&&ie.mapping===Dn?ie.image.height:null,X=x[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const q=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,re=q!==void 0?q.length:0;let ae=0;J.morphAttributes.position!==void 0&&(ae=1),J.morphAttributes.normal!==void 0&&(ae=2),J.morphAttributes.color!==void 0&&(ae=3);let me,O,F,$;if(X){const Ze=bt[X];me=Ze.vertexShader,O=Ze.fragmentShader}else me=v.vertexShader,O=v.fragmentShader,S.update(v),F=S.getVertexShaderID(v),$=S.getFragmentShaderID(v);const te=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),xe=N.isInstancedMesh===!0,Ee=N.isBatchedMesh===!0,Ce=!!v.map,Fe=!!v.matcap,we=!!ie,b=!!v.aoMap,rt=!!v.lightMap,Be=!!v.bumpMap,Ge=!!v.normalMap,Me=!!v.displacementMap,qe=!!v.emissiveMap,Ae=!!v.metalnessMap,E=!!v.roughnessMap,f=v.anisotropy>0,B=v.clearcoat>0,Z=v.dispersion>0,j=v.iridescence>0,K=v.sheen>0,Te=v.transmission>0,ce=f&&!!v.anisotropyMap,_e=B&&!!v.clearcoatMap,ke=B&&!!v.clearcoatNormalMap,ne=B&&!!v.clearcoatRoughnessMap,ge=j&&!!v.iridescenceMap,Pe=j&&!!v.iridescenceThicknessMap,Le=K&&!!v.sheenColorMap,ve=K&&!!v.sheenRoughnessMap,Ve=!!v.specularMap,Ne=!!v.specularColorMap,Qe=!!v.specularIntensityMap,U=Te&&!!v.transmissionMap,se=Te&&!!v.thicknessMap,W=!!v.gradientMap,Q=!!v.alphaMap,ue=v.alphaTest>0,de=!!v.alphaHash,ye=!!v.extensions;let et=yt;v.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(et=e.toneMapping);const ut={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:me,fragmentShader:O,defines:v.defines,customVertexShaderID:F,customFragmentShaderID:$,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Ee,batchingColor:Ee&&N._colorsTexture!==null,instancing:xe,instancingColor:xe&&N.instanceColor!==null,instancingMorph:xe&&N.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Un,alphaToCoverage:!!v.alphaToCoverage,map:Ce,matcap:Fe,envMap:we,envMapMode:we&&ie.mapping,envMapCubeUVHeight:k,aoMap:b,lightMap:rt,bumpMap:Be,normalMap:Ge,displacementMap:l&&Me,emissiveMap:qe,normalMapObjectSpace:Ge&&v.normalMapType===so,normalMapTangentSpace:Ge&&v.normalMapType===oo,metalnessMap:Ae,roughnessMap:E,anisotropy:f,anisotropyMap:ce,clearcoat:B,clearcoatMap:_e,clearcoatNormalMap:ke,clearcoatRoughnessMap:ne,dispersion:Z,iridescence:j,iridescenceMap:ge,iridescenceThicknessMap:Pe,sheen:K,sheenColorMap:Le,sheenRoughnessMap:ve,specularMap:Ve,specularColorMap:Ne,specularIntensityMap:Qe,transmission:Te,transmissionMap:U,thicknessMap:se,gradientMap:W,opaque:v.transparent===!1&&v.blending===Rn&&v.alphaToCoverage===!1,alphaMap:Q,alphaTest:ue,alphaHash:de,combine:v.combine,mapUv:Ce&&g(v.map.channel),aoMapUv:b&&g(v.aoMap.channel),lightMapUv:rt&&g(v.lightMap.channel),bumpMapUv:Be&&g(v.bumpMap.channel),normalMapUv:Ge&&g(v.normalMap.channel),displacementMapUv:Me&&g(v.displacementMap.channel),emissiveMapUv:qe&&g(v.emissiveMap.channel),metalnessMapUv:Ae&&g(v.metalnessMap.channel),roughnessMapUv:E&&g(v.roughnessMap.channel),anisotropyMapUv:ce&&g(v.anisotropyMap.channel),clearcoatMapUv:_e&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ke&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ve&&g(v.sheenRoughnessMap.channel),specularMapUv:Ve&&g(v.specularMap.channel),specularColorMapUv:Ne&&g(v.specularColorMap.channel),specularIntensityMapUv:Qe&&g(v.specularIntensityMap.channel),transmissionMapUv:U&&g(v.transmissionMap.channel),thicknessMapUv:se&&g(v.thicknessMap.channel),alphaMapUv:Q&&g(v.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ge||f),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!J.attributes.uv&&(Ce||Q),fog:!!y,useFog:v.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:M,reverseDepthBuffer:fe,skinning:N.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ae,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:_.numPlanes,numClipIntersection:_.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:et,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===Je,decodeVideoTextureEmissive:qe&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===Je,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vt,flipSided:v.side===St,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ut.vertexUv1s=T.has(1),ut.vertexUv2s=T.has(2),ut.vertexUv3s=T.has(3),T.clear(),ut}function r(v){const m=[];if(v.shaderID?m.push(v.shaderID):(m.push(v.customVertexShaderID),m.push(v.customFragmentShaderID)),v.defines!==void 0)for(const w in v.defines)m.push(w),m.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(R(m,v),c(m,v),m.push(e.outputColorSpace)),m.push(v.customProgramCacheKey),m.join()}function R(v,m){v.push(m.precision),v.push(m.outputColorSpace),v.push(m.envMapMode),v.push(m.envMapCubeUVHeight),v.push(m.mapUv),v.push(m.alphaMapUv),v.push(m.lightMapUv),v.push(m.aoMapUv),v.push(m.bumpMapUv),v.push(m.normalMapUv),v.push(m.displacementMapUv),v.push(m.emissiveMapUv),v.push(m.metalnessMapUv),v.push(m.roughnessMapUv),v.push(m.anisotropyMapUv),v.push(m.clearcoatMapUv),v.push(m.clearcoatNormalMapUv),v.push(m.clearcoatRoughnessMapUv),v.push(m.iridescenceMapUv),v.push(m.iridescenceThicknessMapUv),v.push(m.sheenColorMapUv),v.push(m.sheenRoughnessMapUv),v.push(m.specularMapUv),v.push(m.specularColorMapUv),v.push(m.specularIntensityMapUv),v.push(m.transmissionMapUv),v.push(m.thicknessMapUv),v.push(m.combine),v.push(m.fogExp2),v.push(m.sizeAttenuation),v.push(m.morphTargetsCount),v.push(m.morphAttributeCount),v.push(m.numDirLights),v.push(m.numPointLights),v.push(m.numSpotLights),v.push(m.numSpotLightMaps),v.push(m.numHemiLights),v.push(m.numRectAreaLights),v.push(m.numDirLightShadows),v.push(m.numPointLightShadows),v.push(m.numSpotLightShadows),v.push(m.numSpotLightShadowsWithMaps),v.push(m.numLightProbes),v.push(m.shadowMapType),v.push(m.toneMapping),v.push(m.numClippingPlanes),v.push(m.numClipIntersection),v.push(m.depthPacking)}function c(v,m){d.disableAll(),m.supportsVertexTextures&&d.enable(0),m.instancing&&d.enable(1),m.instancingColor&&d.enable(2),m.instancingMorph&&d.enable(3),m.matcap&&d.enable(4),m.envMap&&d.enable(5),m.normalMapObjectSpace&&d.enable(6),m.normalMapTangentSpace&&d.enable(7),m.clearcoat&&d.enable(8),m.iridescence&&d.enable(9),m.alphaTest&&d.enable(10),m.vertexColors&&d.enable(11),m.vertexAlphas&&d.enable(12),m.vertexUv1s&&d.enable(13),m.vertexUv2s&&d.enable(14),m.vertexUv3s&&d.enable(15),m.vertexTangents&&d.enable(16),m.anisotropy&&d.enable(17),m.alphaHash&&d.enable(18),m.batching&&d.enable(19),m.dispersion&&d.enable(20),m.batchingColor&&d.enable(21),v.push(d.mask),d.disableAll(),m.fog&&d.enable(0),m.useFog&&d.enable(1),m.flatShading&&d.enable(2),m.logarithmicDepthBuffer&&d.enable(3),m.reverseDepthBuffer&&d.enable(4),m.skinning&&d.enable(5),m.morphTargets&&d.enable(6),m.morphNormals&&d.enable(7),m.morphColors&&d.enable(8),m.premultipliedAlpha&&d.enable(9),m.shadowMapEnabled&&d.enable(10),m.doubleSided&&d.enable(11),m.flipSided&&d.enable(12),m.useDepthPacking&&d.enable(13),m.dithering&&d.enable(14),m.transmission&&d.enable(15),m.sheen&&d.enable(16),m.opaque&&d.enable(17),m.pointsUvs&&d.enable(18),m.decodeVideoTexture&&d.enable(19),m.decodeVideoTextureEmissive&&d.enable(20),m.alphaToCoverage&&d.enable(21),v.push(d.mask)}function h(v){const m=x[v.type];let w;if(m){const Y=bt[m];w=ao.clone(Y.uniforms)}else w=v.uniforms;return w}function C(v,m){let w;for(let Y=0,N=A.length;Y<N;Y++){const y=A[Y];if(y.cacheKey===m){w=y,++w.usedTimes;break}}return w===void 0&&(w=new cd(e,m,v,o),A.push(w)),w}function P(v){if(--v.usedTimes===0){const m=A.indexOf(v);A[m]=A[A.length-1],A.pop(),v.destroy()}}function L(v){S.remove(v)}function V(){S.dispose()}return{getParameters:a,getProgramCacheKey:r,getUniforms:h,acquireProgram:C,releaseProgram:P,releaseShaderCache:L,programs:A,dispose:V}}function hd(){let e=new WeakMap;function n(_){return e.has(_)}function t(_){let d=e.get(_);return d===void 0&&(d={},e.set(_,d)),d}function i(_){e.delete(_)}function s(_,d,S){e.get(_)[d]=S}function o(){e=new WeakMap}return{has:n,get:t,remove:i,update:s,dispose:o}}function md(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Ar(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Rr(){const e=[];let n=0;const t=[],i=[],s=[];function o(){n=0,t.length=0,i.length=0,s.length=0}function _(M,l,p,x,g,a){let r=e[n];return r===void 0?(r={id:M.id,object:M,geometry:l,material:p,groupOrder:x,renderOrder:M.renderOrder,z:g,group:a},e[n]=r):(r.id=M.id,r.object=M,r.geometry=l,r.material=p,r.groupOrder=x,r.renderOrder=M.renderOrder,r.z=g,r.group=a),n++,r}function d(M,l,p,x,g,a){const r=_(M,l,p,x,g,a);p.transmission>0?i.push(r):p.transparent===!0?s.push(r):t.push(r)}function S(M,l,p,x,g,a){const r=_(M,l,p,x,g,a);p.transmission>0?i.unshift(r):p.transparent===!0?s.unshift(r):t.unshift(r)}function T(M,l){t.length>1&&t.sort(M||md),i.length>1&&i.sort(l||Ar),s.length>1&&s.sort(l||Ar)}function A(){for(let M=n,l=e.length;M<l;M++){const p=e[M];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:d,unshift:S,finish:A,sort:T}}function _d(){let e=new WeakMap;function n(i,s){const o=e.get(i);let _;return o===void 0?(_=new Rr,e.set(i,[_])):s>=o.length?(_=new Rr,o.push(_)):_=o[s],_}function t(){e=new WeakMap}return{get:n,dispose:t}}function gd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new He,color:new Xe};break;case"SpotLight":t={position:new He,direction:new He,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new He,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new He,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new He,halfWidth:new He,halfHeight:new He};break}return e[n.id]=t,t}}}function vd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Sd=0;function Ed(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Md(e){const n=new gd,t=vd(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let T=0;T<9;T++)i.probe.push(new He);const s=new He,o=new $t,_=new $t;function d(T){let A=0,M=0,l=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,x=0,g=0,a=0,r=0,R=0,c=0,h=0,C=0,P=0,L=0;T.sort(Ed);for(let v=0,m=T.length;v<m;v++){const w=T[v],Y=w.color,N=w.intensity,y=w.distance,J=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)A+=Y.r*N,M+=Y.g*N,l+=Y.b*N;else if(w.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(w.sh.coefficients[z],N);L++}else if(w.isDirectionalLight){const z=n.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const ie=w.shadow,k=t.get(w);k.shadowIntensity=ie.intensity,k.shadowBias=ie.bias,k.shadowNormalBias=ie.normalBias,k.shadowRadius=ie.radius,k.shadowMapSize=ie.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=w.shadow.matrix,R++}i.directional[p]=z,p++}else if(w.isSpotLight){const z=n.get(w);z.position.setFromMatrixPosition(w.matrixWorld),z.color.copy(Y).multiplyScalar(N),z.distance=y,z.coneCos=Math.cos(w.angle),z.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),z.decay=w.decay,i.spot[g]=z;const ie=w.shadow;if(w.map&&(i.spotLightMap[C]=w.map,C++,ie.updateMatrices(w),w.castShadow&&P++),i.spotLightMatrix[g]=ie.matrix,w.castShadow){const k=t.get(w);k.shadowIntensity=ie.intensity,k.shadowBias=ie.bias,k.shadowNormalBias=ie.normalBias,k.shadowRadius=ie.radius,k.shadowMapSize=ie.mapSize,i.spotShadow[g]=k,i.spotShadowMap[g]=J,h++}g++}else if(w.isRectAreaLight){const z=n.get(w);z.color.copy(Y).multiplyScalar(N),z.halfWidth.set(w.width*.5,0,0),z.halfHeight.set(0,w.height*.5,0),i.rectArea[a]=z,a++}else if(w.isPointLight){const z=n.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),z.distance=w.distance,z.decay=w.decay,w.castShadow){const ie=w.shadow,k=t.get(w);k.shadowIntensity=ie.intensity,k.shadowBias=ie.bias,k.shadowNormalBias=ie.normalBias,k.shadowRadius=ie.radius,k.shadowMapSize=ie.mapSize,k.shadowCameraNear=ie.camera.near,k.shadowCameraFar=ie.camera.far,i.pointShadow[x]=k,i.pointShadowMap[x]=J,i.pointShadowMatrix[x]=w.shadow.matrix,c++}i.point[x]=z,x++}else if(w.isHemisphereLight){const z=n.get(w);z.skyColor.copy(w.color).multiplyScalar(N),z.groundColor.copy(w.groundColor).multiplyScalar(N),i.hemi[r]=z,r++}}a>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=M,i.ambient[2]=l;const V=i.hash;(V.directionalLength!==p||V.pointLength!==x||V.spotLength!==g||V.rectAreaLength!==a||V.hemiLength!==r||V.numDirectionalShadows!==R||V.numPointShadows!==c||V.numSpotShadows!==h||V.numSpotMaps!==C||V.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=a,i.point.length=x,i.hemi.length=r,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=c,i.pointShadowMap.length=c,i.spotShadow.length=h,i.spotShadowMap.length=h,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=c,i.spotLightMatrix.length=h+C-P,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=L,V.directionalLength=p,V.pointLength=x,V.spotLength=g,V.rectAreaLength=a,V.hemiLength=r,V.numDirectionalShadows=R,V.numPointShadows=c,V.numSpotShadows=h,V.numSpotMaps=C,V.numLightProbes=L,i.version=Sd++)}function S(T,A){let M=0,l=0,p=0,x=0,g=0;const a=A.matrixWorldInverse;for(let r=0,R=T.length;r<R;r++){const c=T[r];if(c.isDirectionalLight){const h=i.directional[M];h.direction.setFromMatrixPosition(c.matrixWorld),s.setFromMatrixPosition(c.target.matrixWorld),h.direction.sub(s),h.direction.transformDirection(a),M++}else if(c.isSpotLight){const h=i.spot[p];h.position.setFromMatrixPosition(c.matrixWorld),h.position.applyMatrix4(a),h.direction.setFromMatrixPosition(c.matrixWorld),s.setFromMatrixPosition(c.target.matrixWorld),h.direction.sub(s),h.direction.transformDirection(a),p++}else if(c.isRectAreaLight){const h=i.rectArea[x];h.position.setFromMatrixPosition(c.matrixWorld),h.position.applyMatrix4(a),_.identity(),o.copy(c.matrixWorld),o.premultiply(a),_.extractRotation(o),h.halfWidth.set(c.width*.5,0,0),h.halfHeight.set(0,c.height*.5,0),h.halfWidth.applyMatrix4(_),h.halfHeight.applyMatrix4(_),x++}else if(c.isPointLight){const h=i.point[l];h.position.setFromMatrixPosition(c.matrixWorld),h.position.applyMatrix4(a),l++}else if(c.isHemisphereLight){const h=i.hemi[g];h.direction.setFromMatrixPosition(c.matrixWorld),h.direction.transformDirection(a),g++}}}return{setup:d,setupView:S,state:i}}function br(e){const n=new Md(e),t=[],i=[];function s(A){T.camera=A,t.length=0,i.length=0}function o(A){t.push(A)}function _(A){i.push(A)}function d(){n.setup(t)}function S(A){n.setupView(t,A)}const T={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:s,state:T,setupLights:d,setupLightsView:S,pushLight:o,pushShadow:_}}function xd(e){let n=new WeakMap;function t(s,o=0){const _=n.get(s);let d;return _===void 0?(d=new br(e),n.set(s,[d])):o>=_.length?(d=new br(e),_.push(d)):d=_[o],d}function i(){n=new WeakMap}return{get:t,dispose:i}}const Td=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ad=`uniform sampler2D shadow_pass;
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
}`;function Rd(e,n,t){let i=new wr;const s=new pt,o=new pt,_=new gt,d=new ka({depthPacking:za}),S=new Wa,T={},A=t.maxTextureSize,M={[un]:St,[St]:un,[vt]:vt},l=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Td,fragmentShader:Ad}),p=l.clone();p.defines.HORIZONTAL_PASS=1;const x=new _n;x.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new it(x,l),a=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let r=this.type;this.render=function(P,L,V){if(a.enabled===!1||a.autoUpdate===!1&&a.needsUpdate===!1||P.length===0)return;const v=e.getRenderTarget(),m=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),Y=e.state;Y.setBlending(Kt),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const N=r!==Pt&&this.type===Pt,y=r===Pt&&this.type!==Pt;for(let J=0,z=P.length;J<z;J++){const ie=P[J],k=ie.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const X=k.getFrameExtents();if(s.multiply(X),o.copy(k.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(o.x=Math.floor(A/X.x),s.x=o.x*X.x,k.mapSize.x=o.x),s.y>A&&(o.y=Math.floor(A/X.y),s.y=o.y*X.y,k.mapSize.y=o.y)),k.map===null||N===!0||y===!0){const re=this.type!==Pt?{minFilter:qt,magFilter:qt}:{};k.map!==null&&k.map.dispose(),k.map=new rn(s.x,s.y,re),k.map.texture.name=ie.name+".shadowMap",k.camera.updateProjectionMatrix()}e.setRenderTarget(k.map),e.clear();const q=k.getViewportCount();for(let re=0;re<q;re++){const ae=k.getViewport(re);_.set(o.x*ae.x,o.y*ae.y,o.x*ae.z,o.y*ae.w),Y.viewport(_),k.updateMatrices(ie,re),i=k.getFrustum(),h(L,V,k.camera,ie,this.type)}k.isPointLightShadow!==!0&&this.type===Pt&&R(k,V),k.needsUpdate=!1}r=this.type,a.needsUpdate=!1,e.setRenderTarget(v,m,w)};function R(P,L){const V=n.update(g);l.defines.VSM_SAMPLES!==P.blurSamples&&(l.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,l.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new rn(s.x,s.y)),l.uniforms.shadow_pass.value=P.map.texture,l.uniforms.resolution.value=P.mapSize,l.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(L,null,V,l,g,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(L,null,V,p,g,null)}function c(P,L,V,v){let m=null;const w=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(w!==void 0)m=w;else if(m=V.isPointLight===!0?S:d,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const Y=m.uuid,N=L.uuid;let y=T[Y];y===void 0&&(y={},T[Y]=y);let J=y[N];J===void 0&&(J=m.clone(),y[N]=J,L.addEventListener("dispose",C)),m=J}if(m.visible=L.visible,m.wireframe=L.wireframe,v===Pt?m.side=L.shadowSide!==null?L.shadowSide:L.side:m.side=L.shadowSide!==null?L.shadowSide:M[L.side],m.alphaMap=L.alphaMap,m.alphaTest=L.alphaTest,m.map=L.map,m.clipShadows=L.clipShadows,m.clippingPlanes=L.clippingPlanes,m.clipIntersection=L.clipIntersection,m.displacementMap=L.displacementMap,m.displacementScale=L.displacementScale,m.displacementBias=L.displacementBias,m.wireframeLinewidth=L.wireframeLinewidth,m.linewidth=L.linewidth,V.isPointLight===!0&&m.isMeshDistanceMaterial===!0){const Y=e.properties.get(m);Y.light=V}return m}function h(P,L,V,v,m){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&m===Pt)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);const N=n.update(P),y=P.material;if(Array.isArray(y)){const J=N.groups;for(let z=0,ie=J.length;z<ie;z++){const k=J[z],X=y[k.materialIndex];if(X&&X.visible){const q=c(P,X,v,m);P.onBeforeShadow(e,P,L,V,N,q,k),e.renderBufferDirect(V,null,N,q,P,k),P.onAfterShadow(e,P,L,V,N,q,k)}}}else if(y.visible){const J=c(P,y,v,m);P.onBeforeShadow(e,P,L,V,N,J,null),e.renderBufferDirect(V,null,N,J,P,null),P.onAfterShadow(e,P,L,V,N,J,null)}}const Y=P.children;for(let N=0,y=Y.length;N<y;N++)h(Y[N],L,V,v,m)}function C(P){P.target.removeEventListener("dispose",C);for(const V in T){const v=T[V],m=P.target.uuid;m in v&&(v[m].dispose(),delete v[m])}}}const bd={[ri]:ii,[ni]:jn,[ti]:Jn,[Pn]:ei,[ii]:ri,[jn]:ni,[Jn]:ti,[ei]:Pn};function Cd(e,n){function t(){let U=!1;const se=new gt;let W=null;const Q=new gt(0,0,0,0);return{setMask:function(ue){W!==ue&&!U&&(e.colorMask(ue,ue,ue,ue),W=ue)},setLocked:function(ue){U=ue},setClear:function(ue,de,ye,et,ut){ut===!0&&(ue*=et,de*=et,ye*=et),se.set(ue,de,ye,et),Q.equals(se)===!1&&(e.clearColor(ue,de,ye,et),Q.copy(se))},reset:function(){U=!1,W=null,Q.set(-1,0,0,0)}}}function i(){let U=!1,se=!1,W=null,Q=null,ue=null;return{setReversed:function(de){if(se!==de){const ye=n.get("EXT_clip_control");se?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT);const et=ue;ue=null,this.setClear(et)}se=de},getReversed:function(){return se},setTest:function(de){de?te(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(de){W!==de&&!U&&(e.depthMask(de),W=de)},setFunc:function(de){if(se&&(de=bd[de]),Q!==de){switch(de){case ri:e.depthFunc(e.NEVER);break;case ii:e.depthFunc(e.ALWAYS);break;case ni:e.depthFunc(e.LESS);break;case Pn:e.depthFunc(e.LEQUAL);break;case ti:e.depthFunc(e.EQUAL);break;case ei:e.depthFunc(e.GEQUAL);break;case jn:e.depthFunc(e.GREATER);break;case Jn:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Q=de}},setLocked:function(de){U=de},setClear:function(de){ue!==de&&(se&&(de=1-de),e.clearDepth(de),ue=de)},reset:function(){U=!1,W=null,Q=null,ue=null,se=!1}}}function s(){let U=!1,se=null,W=null,Q=null,ue=null,de=null,ye=null,et=null,ut=null;return{setTest:function(Ze){U||(Ze?te(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(Ze){se!==Ze&&!U&&(e.stencilMask(Ze),se=Ze)},setFunc:function(Ze,At,Ct){(W!==Ze||Q!==At||ue!==Ct)&&(e.stencilFunc(Ze,At,Ct),W=Ze,Q=At,ue=Ct)},setOp:function(Ze,At,Ct){(de!==Ze||ye!==At||et!==Ct)&&(e.stencilOp(Ze,At,Ct),de=Ze,ye=At,et=Ct)},setLocked:function(Ze){U=Ze},setClear:function(Ze){ut!==Ze&&(e.clearStencil(Ze),ut=Ze)},reset:function(){U=!1,se=null,W=null,Q=null,ue=null,de=null,ye=null,et=null,ut=null}}}const o=new t,_=new i,d=new s,S=new WeakMap,T=new WeakMap;let A={},M={},l=new WeakMap,p=[],x=null,g=!1,a=null,r=null,R=null,c=null,h=null,C=null,P=null,L=new Xe(0,0,0),V=0,v=!1,m=null,w=null,Y=null,N=null,y=null;const J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,ie=0;const k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=ie>=1):k.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=ie>=2);let X=null,q={};const re=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),me=new gt().fromArray(re),O=new gt().fromArray(ae);function F(U,se,W,Q){const ue=new Uint8Array(4),de=e.createTexture();e.bindTexture(U,de),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ye=0;ye<W;ye++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,Q,0,e.RGBA,e.UNSIGNED_BYTE,ue):e.texImage2D(se+ye,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ue);return de}const $={};$[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),$[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),$[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),_.setClear(1),d.setClear(0),te(e.DEPTH_TEST),_.setFunc(Pn),Be(!1),Ge(Zi),te(e.CULL_FACE),b(Kt);function te(U){A[U]!==!0&&(e.enable(U),A[U]=!0)}function fe(U){A[U]!==!1&&(e.disable(U),A[U]=!1)}function xe(U,se){return M[U]!==se?(e.bindFramebuffer(U,se),M[U]=se,U===e.DRAW_FRAMEBUFFER&&(M[e.FRAMEBUFFER]=se),U===e.FRAMEBUFFER&&(M[e.DRAW_FRAMEBUFFER]=se),!0):!1}function Ee(U,se){let W=p,Q=!1;if(U){W=l.get(se),W===void 0&&(W=[],l.set(se,W));const ue=U.textures;if(W.length!==ue.length||W[0]!==e.COLOR_ATTACHMENT0){for(let de=0,ye=ue.length;de<ye;de++)W[de]=e.COLOR_ATTACHMENT0+de;W.length=ue.length,Q=!0}}else W[0]!==e.BACK&&(W[0]=e.BACK,Q=!0);Q&&e.drawBuffers(W)}function Ce(U){return x!==U?(e.useProgram(U),x=U,!0):!1}const Fe={[ln]:e.FUNC_ADD,[_a]:e.FUNC_SUBTRACT,[ma]:e.FUNC_REVERSE_SUBTRACT};Fe[Po]=e.MIN,Fe[wo]=e.MAX;const we={[Ua]:e.ZERO,[La]:e.ONE,[wa]:e.SRC_COLOR,[Pa]:e.SRC_ALPHA,[Ca]:e.SRC_ALPHA_SATURATE,[ba]:e.DST_COLOR,[Ra]:e.DST_ALPHA,[Aa]:e.ONE_MINUS_SRC_COLOR,[Ta]:e.ONE_MINUS_SRC_ALPHA,[xa]:e.ONE_MINUS_DST_COLOR,[Ma]:e.ONE_MINUS_DST_ALPHA,[Ea]:e.CONSTANT_COLOR,[Sa]:e.ONE_MINUS_CONSTANT_COLOR,[va]:e.CONSTANT_ALPHA,[ga]:e.ONE_MINUS_CONSTANT_ALPHA};function b(U,se,W,Q,ue,de,ye,et,ut,Ze){if(U===Kt){g===!0&&(fe(e.BLEND),g=!1);return}if(g===!1&&(te(e.BLEND),g=!0),U!==io){if(U!==a||Ze!==v){if((r!==ln||h!==ln)&&(e.blendEquation(e.FUNC_ADD),r=ln,h=ln),Ze)switch(U){case Rn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ji:e.blendFunc(e.ONE,e.ONE);break;case Ji:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Qi:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Rn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ji:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Ji:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Qi:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}R=null,c=null,C=null,P=null,L.set(0,0,0),V=0,a=U,v=Ze}return}ue=ue||se,de=de||W,ye=ye||Q,(se!==r||ue!==h)&&(e.blendEquationSeparate(Fe[se],Fe[ue]),r=se,h=ue),(W!==R||Q!==c||de!==C||ye!==P)&&(e.blendFuncSeparate(we[W],we[Q],we[de],we[ye]),R=W,c=Q,C=de,P=ye),(et.equals(L)===!1||ut!==V)&&(e.blendColor(et.r,et.g,et.b,ut),L.copy(et),V=ut),a=U,v=!1}function rt(U,se){U.side===vt?fe(e.CULL_FACE):te(e.CULL_FACE);let W=U.side===St;se&&(W=!W),Be(W),U.blending===Rn&&U.transparent===!1?b(Kt):b(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),_.setFunc(U.depthFunc),_.setTest(U.depthTest),_.setMask(U.depthWrite),o.setMask(U.colorWrite);const Q=U.stencilWrite;d.setTest(Q),Q&&(d.setMask(U.stencilWriteMask),d.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),d.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),qe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Be(U){m!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),m=U)}function Ge(U){U!==to?(te(e.CULL_FACE),U!==w&&(U===Zi?e.cullFace(e.BACK):U===no?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):fe(e.CULL_FACE),w=U}function Me(U){U!==Y&&(z&&e.lineWidth(U),Y=U)}function qe(U,se,W){U?(te(e.POLYGON_OFFSET_FILL),(N!==se||y!==W)&&(e.polygonOffset(se,W),N=se,y=W)):fe(e.POLYGON_OFFSET_FILL)}function Ae(U){U?te(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function E(U){U===void 0&&(U=e.TEXTURE0+J-1),X!==U&&(e.activeTexture(U),X=U)}function f(U,se,W){W===void 0&&(X===null?W=e.TEXTURE0+J-1:W=X);let Q=q[W];Q===void 0&&(Q={type:void 0,texture:void 0},q[W]=Q),(Q.type!==U||Q.texture!==se)&&(X!==W&&(e.activeTexture(W),X=W),e.bindTexture(U,se||$[U]),Q.type=U,Q.texture=se)}function B(){const U=q[X];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{e.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{e.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{e.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{e.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{e.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{e.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(){try{e.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{e.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{e.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{e.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(U){me.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),me.copy(U))}function ve(U){O.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),O.copy(U))}function Ve(U,se){let W=T.get(se);W===void 0&&(W=new WeakMap,T.set(se,W));let Q=W.get(U);Q===void 0&&(Q=e.getUniformBlockIndex(se,U.name),W.set(U,Q))}function Ne(U,se){const Q=T.get(se).get(U);S.get(se)!==Q&&(e.uniformBlockBinding(se,Q,U.__bindingPointIndex),S.set(se,Q))}function Qe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),_.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),A={},X=null,q={},M={},l=new WeakMap,p=[],x=null,g=!1,a=null,r=null,R=null,c=null,h=null,C=null,P=null,L=new Xe(0,0,0),V=0,v=!1,m=null,w=null,Y=null,N=null,y=null,me.set(0,0,e.canvas.width,e.canvas.height),O.set(0,0,e.canvas.width,e.canvas.height),o.reset(),_.reset(),d.reset()}return{buffers:{color:o,depth:_,stencil:d},enable:te,disable:fe,bindFramebuffer:xe,drawBuffers:Ee,useProgram:Ce,setBlending:b,setMaterial:rt,setFlipSided:Be,setCullFace:Ge,setLineWidth:Me,setPolygonOffset:qe,setScissorTest:Ae,activeTexture:E,bindTexture:f,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:j,texImage2D:ge,texImage3D:Pe,updateUBOMapping:Ve,uniformBlockBinding:Ne,texStorage2D:ke,texStorage3D:ne,texSubImage2D:K,texSubImage3D:Te,compressedTexSubImage2D:ce,compressedTexSubImage3D:_e,scissor:Le,viewport:ve,reset:Qe}}function Pd(e,n,t,i,s,o,_){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,S=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),T=new pt,A=new WeakMap;let M;const l=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,f){return p?new OffscreenCanvas(E,f):Ao("canvas")}function g(E,f,B){let Z=1;const j=Ae(E);if((j.width>B||j.height>B)&&(Z=B/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(Z*j.width),Te=Math.floor(Z*j.height);M===void 0&&(M=x(K,Te));const ce=f?x(K,Te):M;return ce.width=K,ce.height=Te,ce.getContext("2d").drawImage(E,0,0,K,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+K+"x"+Te+")."),ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function a(E){return E.generateMipmaps}function r(E){e.generateMipmap(E)}function R(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function c(E,f,B,Z,j=!1){if(E!==null){if(e[E]!==void 0)return e[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=f;if(f===e.RED&&(B===e.FLOAT&&(K=e.R32F),B===e.HALF_FLOAT&&(K=e.R16F),B===e.UNSIGNED_BYTE&&(K=e.R8)),f===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.R8UI),B===e.UNSIGNED_SHORT&&(K=e.R16UI),B===e.UNSIGNED_INT&&(K=e.R32UI),B===e.BYTE&&(K=e.R8I),B===e.SHORT&&(K=e.R16I),B===e.INT&&(K=e.R32I)),f===e.RG&&(B===e.FLOAT&&(K=e.RG32F),B===e.HALF_FLOAT&&(K=e.RG16F),B===e.UNSIGNED_BYTE&&(K=e.RG8)),f===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.RG8UI),B===e.UNSIGNED_SHORT&&(K=e.RG16UI),B===e.UNSIGNED_INT&&(K=e.RG32UI),B===e.BYTE&&(K=e.RG8I),B===e.SHORT&&(K=e.RG16I),B===e.INT&&(K=e.RG32I)),f===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.RGB8UI),B===e.UNSIGNED_SHORT&&(K=e.RGB16UI),B===e.UNSIGNED_INT&&(K=e.RGB32UI),B===e.BYTE&&(K=e.RGB8I),B===e.SHORT&&(K=e.RGB16I),B===e.INT&&(K=e.RGB32I)),f===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),B===e.UNSIGNED_INT&&(K=e.RGBA32UI),B===e.BYTE&&(K=e.RGBA8I),B===e.SHORT&&(K=e.RGBA16I),B===e.INT&&(K=e.RGBA32I)),f===e.RGB&&B===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),f===e.RGBA){const Te=j?Wr:ot.getTransfer(Z);B===e.FLOAT&&(K=e.RGBA32F),B===e.HALF_FLOAT&&(K=e.RGBA16F),B===e.UNSIGNED_BYTE&&(K=Te===Je?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&n.get("EXT_color_buffer_float"),K}function h(E,f){let B;return E?f===null||f===hn||f===pn?B=e.DEPTH24_STENCIL8:f===Yt?B=e.DEPTH32F_STENCIL8:f===wn&&(B=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===hn||f===pn?B=e.DEPTH_COMPONENT24:f===Yt?B=e.DEPTH_COMPONENT32F:f===wn&&(B=e.DEPTH_COMPONENT16),B}function C(E,f){return a(E)===!0||E.isFramebufferTexture&&E.minFilter!==qt&&E.minFilter!==tn?Math.log2(Math.max(f.width,f.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?f.mipmaps.length:1}function P(E){const f=E.target;f.removeEventListener("dispose",P),V(f),f.isVideoTexture&&A.delete(f)}function L(E){const f=E.target;f.removeEventListener("dispose",L),m(f)}function V(E){const f=i.get(E);if(f.__webglInit===void 0)return;const B=E.source,Z=l.get(B);if(Z){const j=Z[f.__cacheKey];j.usedTimes--,j.usedTimes===0&&v(E),Object.keys(Z).length===0&&l.delete(B)}i.remove(E)}function v(E){const f=i.get(E);e.deleteTexture(f.__webglTexture);const B=E.source,Z=l.get(B);delete Z[f.__cacheKey],_.memory.textures--}function m(E){const f=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(f.__webglFramebuffer[Z]))for(let j=0;j<f.__webglFramebuffer[Z].length;j++)e.deleteFramebuffer(f.__webglFramebuffer[Z][j]);else e.deleteFramebuffer(f.__webglFramebuffer[Z]);f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer[Z])}else{if(Array.isArray(f.__webglFramebuffer))for(let Z=0;Z<f.__webglFramebuffer.length;Z++)e.deleteFramebuffer(f.__webglFramebuffer[Z]);else e.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&e.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let Z=0;Z<f.__webglColorRenderbuffer.length;Z++)f.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(f.__webglColorRenderbuffer[Z]);f.__webglDepthRenderbuffer&&e.deleteRenderbuffer(f.__webglDepthRenderbuffer)}const B=E.textures;for(let Z=0,j=B.length;Z<j;Z++){const K=i.get(B[Z]);K.__webglTexture&&(e.deleteTexture(K.__webglTexture),_.memory.textures--),i.remove(B[Z])}i.remove(E)}let w=0;function Y(){w=0}function N(){const E=w;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),w+=1,E}function y(E){const f=[];return f.push(E.wrapS),f.push(E.wrapT),f.push(E.wrapR||0),f.push(E.magFilter),f.push(E.minFilter),f.push(E.anisotropy),f.push(E.internalFormat),f.push(E.format),f.push(E.type),f.push(E.generateMipmaps),f.push(E.premultiplyAlpha),f.push(E.flipY),f.push(E.unpackAlignment),f.push(E.colorSpace),f.join()}function J(E,f){const B=i.get(E);if(E.isVideoTexture&&Me(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){const Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(B,E,f);return}}t.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+f)}function z(E,f){const B=i.get(E);if(E.version>0&&B.__version!==E.version){O(B,E,f);return}t.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+f)}function ie(E,f){const B=i.get(E);if(E.version>0&&B.__version!==E.version){O(B,E,f);return}t.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+f)}function k(E,f){const B=i.get(E);if(E.version>0&&B.__version!==E.version){F(B,E,f);return}t.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+f)}const X={[Dr]:e.REPEAT,[Ur]:e.CLAMP_TO_EDGE,[Da]:e.MIRRORED_REPEAT},q={[qt]:e.NEAREST,[Ia]:e.NEAREST_MIPMAP_NEAREST,[Sn]:e.NEAREST_MIPMAP_LINEAR,[tn]:e.LINEAR,[Bn]:e.LINEAR_MIPMAP_NEAREST,[cn]:e.LINEAR_MIPMAP_LINEAR},re={[Ha]:e.NEVER,[Ga]:e.ALWAYS,[Ba]:e.LESS,[Ir]:e.LEQUAL,[Fa]:e.EQUAL,[Oa]:e.GEQUAL,[Na]:e.GREATER,[ya]:e.NOTEQUAL};function ae(E,f){if(f.type===Yt&&n.has("OES_texture_float_linear")===!1&&(f.magFilter===tn||f.magFilter===Bn||f.magFilter===Sn||f.magFilter===cn||f.minFilter===tn||f.minFilter===Bn||f.minFilter===Sn||f.minFilter===cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,X[f.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,X[f.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,X[f.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,q[f.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,q[f.minFilter]),f.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,re[f.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===qt||f.minFilter!==Sn&&f.minFilter!==cn||f.type===Yt&&n.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||i.get(f).__currentAnisotropy){const B=n.get("EXT_texture_filter_anisotropic");e.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,s.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy}}}function me(E,f){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,f.addEventListener("dispose",P));const Z=f.source;let j=l.get(Z);j===void 0&&(j={},l.set(Z,j));const K=y(f);if(K!==E.__cacheKey){j[K]===void 0&&(j[K]={texture:e.createTexture(),usedTimes:0},_.memory.textures++,B=!0),j[K].usedTimes++;const Te=j[E.__cacheKey];Te!==void 0&&(j[E.__cacheKey].usedTimes--,Te.usedTimes===0&&v(f)),E.__cacheKey=K,E.__webglTexture=j[K].texture}return B}function O(E,f,B){let Z=e.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),f.isData3DTexture&&(Z=e.TEXTURE_3D);const j=me(E,f),K=f.source;t.bindTexture(Z,E.__webglTexture,e.TEXTURE0+B);const Te=i.get(K);if(K.version!==Te.__version||j===!0){t.activeTexture(e.TEXTURE0+B);const ce=ot.getPrimaries(ot.workingColorSpace),_e=f.colorSpace===Wt?null:ot.getPrimaries(f.colorSpace),ke=f.colorSpace===Wt||ce===_e?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ne=g(f.image,!1,s.maxTextureSize);ne=qe(f,ne);const ge=o.convert(f.format,f.colorSpace),Pe=o.convert(f.type);let Le=c(f.internalFormat,ge,Pe,f.colorSpace,f.isVideoTexture);ae(Z,f);let ve;const Ve=f.mipmaps,Ne=f.isVideoTexture!==!0,Qe=Te.__version===void 0||j===!0,U=K.dataReady,se=C(f,ne);if(f.isDepthTexture)Le=h(f.format===Cn,f.type),Qe&&(Ne?t.texStorage2D(e.TEXTURE_2D,1,Le,ne.width,ne.height):t.texImage2D(e.TEXTURE_2D,0,Le,ne.width,ne.height,0,ge,Pe,null));else if(f.isDataTexture)if(Ve.length>0){Ne&&Qe&&t.texStorage2D(e.TEXTURE_2D,se,Le,Ve[0].width,Ve[0].height);for(let W=0,Q=Ve.length;W<Q;W++)ve=Ve[W],Ne?U&&t.texSubImage2D(e.TEXTURE_2D,W,0,0,ve.width,ve.height,ge,Pe,ve.data):t.texImage2D(e.TEXTURE_2D,W,Le,ve.width,ve.height,0,ge,Pe,ve.data);f.generateMipmaps=!1}else Ne?(Qe&&t.texStorage2D(e.TEXTURE_2D,se,Le,ne.width,ne.height),U&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ne.width,ne.height,ge,Pe,ne.data)):t.texImage2D(e.TEXTURE_2D,0,Le,ne.width,ne.height,0,ge,Pe,ne.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){Ne&&Qe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,se,Le,Ve[0].width,Ve[0].height,ne.depth);for(let W=0,Q=Ve.length;W<Q;W++)if(ve=Ve[W],f.format!==wt)if(ge!==null)if(Ne){if(U)if(f.layerUpdates.size>0){const ue=tr(ve.width,ve.height,f.format,f.type);for(const de of f.layerUpdates){const ye=ve.data.subarray(de*ue/ve.data.BYTES_PER_ELEMENT,(de+1)*ue/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,W,0,0,de,ve.width,ve.height,1,ge,ye)}f.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,W,0,0,0,ve.width,ve.height,ne.depth,ge,ve.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,W,Le,ve.width,ve.height,ne.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?U&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,W,0,0,0,ve.width,ve.height,ne.depth,ge,Pe,ve.data):t.texImage3D(e.TEXTURE_2D_ARRAY,W,Le,ve.width,ve.height,ne.depth,0,ge,Pe,ve.data)}else{Ne&&Qe&&t.texStorage2D(e.TEXTURE_2D,se,Le,Ve[0].width,Ve[0].height);for(let W=0,Q=Ve.length;W<Q;W++)ve=Ve[W],f.format!==wt?ge!==null?Ne?U&&t.compressedTexSubImage2D(e.TEXTURE_2D,W,0,0,ve.width,ve.height,ge,ve.data):t.compressedTexImage2D(e.TEXTURE_2D,W,Le,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?U&&t.texSubImage2D(e.TEXTURE_2D,W,0,0,ve.width,ve.height,ge,Pe,ve.data):t.texImage2D(e.TEXTURE_2D,W,Le,ve.width,ve.height,0,ge,Pe,ve.data)}else if(f.isDataArrayTexture)if(Ne){if(Qe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,se,Le,ne.width,ne.height,ne.depth),U)if(f.layerUpdates.size>0){const W=tr(ne.width,ne.height,f.format,f.type);for(const Q of f.layerUpdates){const ue=ne.data.subarray(Q*W/ne.data.BYTES_PER_ELEMENT,(Q+1)*W/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Q,ne.width,ne.height,1,ge,Pe,ue)}f.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,Pe,ne.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Le,ne.width,ne.height,ne.depth,0,ge,Pe,ne.data);else if(f.isData3DTexture)Ne?(Qe&&t.texStorage3D(e.TEXTURE_3D,se,Le,ne.width,ne.height,ne.depth),U&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,Pe,ne.data)):t.texImage3D(e.TEXTURE_3D,0,Le,ne.width,ne.height,ne.depth,0,ge,Pe,ne.data);else if(f.isFramebufferTexture){if(Qe)if(Ne)t.texStorage2D(e.TEXTURE_2D,se,Le,ne.width,ne.height);else{let W=ne.width,Q=ne.height;for(let ue=0;ue<se;ue++)t.texImage2D(e.TEXTURE_2D,ue,Le,W,Q,0,ge,Pe,null),W>>=1,Q>>=1}}else if(Ve.length>0){if(Ne&&Qe){const W=Ae(Ve[0]);t.texStorage2D(e.TEXTURE_2D,se,Le,W.width,W.height)}for(let W=0,Q=Ve.length;W<Q;W++)ve=Ve[W],Ne?U&&t.texSubImage2D(e.TEXTURE_2D,W,0,0,ge,Pe,ve):t.texImage2D(e.TEXTURE_2D,W,Le,ge,Pe,ve);f.generateMipmaps=!1}else if(Ne){if(Qe){const W=Ae(ne);t.texStorage2D(e.TEXTURE_2D,se,Le,W.width,W.height)}U&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ge,Pe,ne)}else t.texImage2D(e.TEXTURE_2D,0,Le,ge,Pe,ne);a(f)&&r(Z),Te.__version=K.version,f.onUpdate&&f.onUpdate(f)}E.__version=f.version}function F(E,f,B){if(f.image.length!==6)return;const Z=me(E,f),j=f.source;t.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+B);const K=i.get(j);if(j.version!==K.__version||Z===!0){t.activeTexture(e.TEXTURE0+B);const Te=ot.getPrimaries(ot.workingColorSpace),ce=f.colorSpace===Wt?null:ot.getPrimaries(f.colorSpace),_e=f.colorSpace===Wt||Te===ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const ke=f.isCompressedTexture||f.image[0].isCompressedTexture,ne=f.image[0]&&f.image[0].isDataTexture,ge=[];for(let Q=0;Q<6;Q++)!ke&&!ne?ge[Q]=g(f.image[Q],!0,s.maxCubemapSize):ge[Q]=ne?f.image[Q].image:f.image[Q],ge[Q]=qe(f,ge[Q]);const Pe=ge[0],Le=o.convert(f.format,f.colorSpace),ve=o.convert(f.type),Ve=c(f.internalFormat,Le,ve,f.colorSpace),Ne=f.isVideoTexture!==!0,Qe=K.__version===void 0||Z===!0,U=j.dataReady;let se=C(f,Pe);ae(e.TEXTURE_CUBE_MAP,f);let W;if(ke){Ne&&Qe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,se,Ve,Pe.width,Pe.height);for(let Q=0;Q<6;Q++){W=ge[Q].mipmaps;for(let ue=0;ue<W.length;ue++){const de=W[ue];f.format!==wt?Le!==null?Ne?U&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue,0,0,de.width,de.height,Le,de.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue,Ve,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?U&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue,0,0,de.width,de.height,Le,ve,de.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue,Ve,de.width,de.height,0,Le,ve,de.data)}}}else{if(W=f.mipmaps,Ne&&Qe){W.length>0&&se++;const Q=Ae(ge[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,se,Ve,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ne){Ne?U&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ge[Q].width,ge[Q].height,Le,ve,ge[Q].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,ge[Q].width,ge[Q].height,0,Le,ve,ge[Q].data);for(let ue=0;ue<W.length;ue++){const ye=W[ue].image[Q].image;Ne?U&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue+1,0,0,ye.width,ye.height,Le,ve,ye.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue+1,Ve,ye.width,ye.height,0,Le,ve,ye.data)}}else{Ne?U&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Le,ve,ge[Q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,Le,ve,ge[Q]);for(let ue=0;ue<W.length;ue++){const de=W[ue];Ne?U&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue+1,0,0,Le,ve,de.image[Q]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue+1,Ve,Le,ve,de.image[Q])}}}a(f)&&r(e.TEXTURE_CUBE_MAP),K.__version=j.version,f.onUpdate&&f.onUpdate(f)}E.__version=f.version}function $(E,f,B,Z,j,K){const Te=o.convert(B.format,B.colorSpace),ce=o.convert(B.type),_e=c(B.internalFormat,Te,ce,B.colorSpace),ke=i.get(f),ne=i.get(B);if(ne.__renderTarget=f,!ke.__hasExternalTextures){const ge=Math.max(1,f.width>>K),Pe=Math.max(1,f.height>>K);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?t.texImage3D(j,K,_e,ge,Pe,f.depth,0,Te,ce,null):t.texImage2D(j,K,_e,ge,Pe,0,Te,ce,null)}t.bindFramebuffer(e.FRAMEBUFFER,E),Ge(f)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,j,ne.__webglTexture,0,Be(f)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,j,ne.__webglTexture,K),t.bindFramebuffer(e.FRAMEBUFFER,null)}function te(E,f,B){if(e.bindRenderbuffer(e.RENDERBUFFER,E),f.depthBuffer){const Z=f.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,K=h(f.stencilBuffer,j),Te=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=Be(f);Ge(f)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce,K,f.width,f.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,K,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,K,f.width,f.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,E)}else{const Z=f.textures;for(let j=0;j<Z.length;j++){const K=Z[j],Te=o.convert(K.format,K.colorSpace),ce=o.convert(K.type),_e=c(K.internalFormat,Te,ce,K.colorSpace),ke=Be(f);B&&Ge(f)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke,_e,f.width,f.height):Ge(f)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke,_e,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,_e,f.width,f.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(E,f){if(f&&f.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,E),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(f.depthTexture);Z.__renderTarget=f,(!Z.__webglTexture||f.depthTexture.image.width!==f.width||f.depthTexture.image.height!==f.height)&&(f.depthTexture.image.width=f.width,f.depthTexture.image.height=f.height,f.depthTexture.needsUpdate=!0),J(f.depthTexture,0);const j=Z.__webglTexture,K=Be(f);if(f.depthTexture.format===ui)Ge(f)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(f.depthTexture.format===Cn)Ge(f)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function xe(E){const f=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==E.depthTexture){const Z=E.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),Z){const j=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),f.__depthDisposeCallback=j}f.__boundDepthTexture=Z}if(E.depthTexture&&!f.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");fe(f.__webglFramebuffer,E)}else if(B){f.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[Z]),f.__webglDepthbuffer[Z]===void 0)f.__webglDepthbuffer[Z]=e.createRenderbuffer(),te(f.__webglDepthbuffer[Z],E,!1);else{const j=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=f.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,K)}}else if(t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=e.createRenderbuffer(),te(f.__webglDepthbuffer,E,!1);else{const Z=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=f.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,j)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(E,f,B){const Z=i.get(E);f!==void 0&&$(Z.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&xe(E)}function Ce(E){const f=E.texture,B=i.get(E),Z=i.get(f);E.addEventListener("dispose",L);const j=E.textures,K=E.isWebGLCubeRenderTarget===!0,Te=j.length>1;if(Te||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=f.version,_.memory.textures++),K){B.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(f.mipmaps&&f.mipmaps.length>0){B.__webglFramebuffer[ce]=[];for(let _e=0;_e<f.mipmaps.length;_e++)B.__webglFramebuffer[ce][_e]=e.createFramebuffer()}else B.__webglFramebuffer[ce]=e.createFramebuffer()}else{if(f.mipmaps&&f.mipmaps.length>0){B.__webglFramebuffer=[];for(let ce=0;ce<f.mipmaps.length;ce++)B.__webglFramebuffer[ce]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(Te)for(let ce=0,_e=j.length;ce<_e;ce++){const ke=i.get(j[ce]);ke.__webglTexture===void 0&&(ke.__webglTexture=e.createTexture(),_.memory.textures++)}if(E.samples>0&&Ge(E)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ce=0;ce<j.length;ce++){const _e=j[ce];B.__webglColorRenderbuffer[ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[ce]);const ke=o.convert(_e.format,_e.colorSpace),ne=o.convert(_e.type),ge=c(_e.internalFormat,ke,ne,_e.colorSpace,E.isXRRenderTarget===!0),Pe=Be(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe,ge,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,B.__webglColorRenderbuffer[ce])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),te(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),ae(e.TEXTURE_CUBE_MAP,f);for(let ce=0;ce<6;ce++)if(f.mipmaps&&f.mipmaps.length>0)for(let _e=0;_e<f.mipmaps.length;_e++)$(B.__webglFramebuffer[ce][_e],E,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,_e);else $(B.__webglFramebuffer[ce],E,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);a(f)&&r(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ce=0,_e=j.length;ce<_e;ce++){const ke=j[ce],ne=i.get(ke);t.bindTexture(e.TEXTURE_2D,ne.__webglTexture),ae(e.TEXTURE_2D,ke),$(B.__webglFramebuffer,E,ke,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,0),a(ke)&&r(e.TEXTURE_2D)}t.unbindTexture()}else{let ce=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ce,Z.__webglTexture),ae(ce,f),f.mipmaps&&f.mipmaps.length>0)for(let _e=0;_e<f.mipmaps.length;_e++)$(B.__webglFramebuffer[_e],E,f,e.COLOR_ATTACHMENT0,ce,_e);else $(B.__webglFramebuffer,E,f,e.COLOR_ATTACHMENT0,ce,0);a(f)&&r(ce),t.unbindTexture()}E.depthBuffer&&xe(E)}function Fe(E){const f=E.textures;for(let B=0,Z=f.length;B<Z;B++){const j=f[B];if(a(j)){const K=R(E),Te=i.get(j).__webglTexture;t.bindTexture(K,Te),r(K),t.unbindTexture()}}}const we=[],b=[];function rt(E){if(E.samples>0){if(Ge(E)===!1){const f=E.textures,B=E.width,Z=E.height;let j=e.COLOR_BUFFER_BIT;const K=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=i.get(E),ce=f.length>1;if(ce)for(let _e=0;_e<f.length;_e++)t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let _e=0;_e<f.length;_e++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[_e]);const ke=i.get(f[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ke,0)}e.blitFramebuffer(0,0,B,Z,0,0,B,Z,j,e.NEAREST),S===!0&&(we.length=0,b.length=0,we.push(e.COLOR_ATTACHMENT0+_e),E.depthBuffer&&E.resolveDepthBuffer===!1&&(we.push(K),b.push(K),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,b)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ce)for(let _e=0;_e<f.length;_e++){t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,Te.__webglColorRenderbuffer[_e]);const ke=i.get(f[_e]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,ke,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&S){const f=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[f])}}}function Be(E){return Math.min(s.maxSamples,E.samples)}function Ge(E){const f=i.get(E);return E.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function Me(E){const f=_.render.frame;A.get(E)!==f&&(A.set(E,f),E.update())}function qe(E,f){const B=E.colorSpace,Z=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Un&&B!==Wt&&(ot.getTransfer(B)===Je?(Z!==wt||j!==Zt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),f}function Ae(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(T.width=E.naturalWidth||E.width,T.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(T.width=E.displayWidth,T.height=E.displayHeight):(T.width=E.width,T.height=E.height),T}this.allocateTextureUnit=N,this.resetTextureUnits=Y,this.setTexture2D=J,this.setTexture2DArray=z,this.setTexture3D=ie,this.setTextureCube=k,this.rebindTextures=Ee,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Ge}function wd(e,n){function t(i,s=Wt){let o;const _=ot.getTransfer(s);if(i===Zt)return e.UNSIGNED_BYTE;if(i===Nr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Or)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Xa)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ya)return e.BYTE;if(i===qa)return e.SHORT;if(i===wn)return e.UNSIGNED_SHORT;if(i===Br)return e.INT;if(i===hn)return e.UNSIGNED_INT;if(i===Yt)return e.FLOAT;if(i===Ln)return e.HALF_FLOAT;if(i===Ka)return e.ALPHA;if(i===$a)return e.RGB;if(i===wt)return e.RGBA;if(i===Za)return e.LUMINANCE;if(i===Qa)return e.LUMINANCE_ALPHA;if(i===ui)return e.DEPTH_COMPONENT;if(i===Cn)return e.DEPTH_STENCIL;if(i===Ja)return e.RED;if(i===Gr)return e.RED_INTEGER;if(i===ja)return e.RG;if(i===Hr)return e.RG_INTEGER;if(i===Vr)return e.RGBA_INTEGER;if(i===Gn||i===Hn||i===Vn||i===kn)if(_===Je)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Gn)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Gn)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hn)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vn)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kn)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ai||i===Ri||i===bi||i===Ci)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Ai)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ri)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bi)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ci)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pi||i===wi||i===Li)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Pi||i===wi)return _===Je?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Li)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ui||i===Di||i===Ii||i===yi||i===Ni||i===Oi||i===Fi||i===Bi||i===Gi||i===Hi||i===Vi||i===ki||i===zi||i===Wi)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ui)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Di)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ii)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yi)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ni)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oi)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fi)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bi)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gi)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hi)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vi)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ki)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zi)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wi)return _===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zn||i===Xi||i===Yi)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(i===zn)return _===Je?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xi)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yi)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===eo||i===qi||i===Ki||i===$i)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(i===zn)return o.COMPRESSED_RED_RGTC1_EXT;if(i===qi)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ki)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$i)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Ld=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ud=`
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

}`;class Dd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t,i){if(this.texture===null){const s=new Fr,o=n.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Ot({vertexShader:Ld,fragmentShader:Ud,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Id extends ua{constructor(n,t){super();const i=this;let s=null,o=1,_=null,d="local-floor",S=1,T=null,A=null,M=null,l=null,p=null,x=null;const g=new Dd,a=t.getContextAttributes();let r=null,R=null;const c=[],h=[],C=new pt;let P=null;const L=new dn;L.viewport=new gt;const V=new dn;V.viewport=new gt;const v=[L,V],m=new pa;let w=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let F=c[O];return F===void 0&&(F=new Fn,c[O]=F),F.getTargetRaySpace()},this.getControllerGrip=function(O){let F=c[O];return F===void 0&&(F=new Fn,c[O]=F),F.getGripSpace()},this.getHand=function(O){let F=c[O];return F===void 0&&(F=new Fn,c[O]=F),F.getHandSpace()};function N(O){const F=h.indexOf(O.inputSource);if(F===-1)return;const $=c[F];$!==void 0&&($.update(O.inputSource,O.frame,T||_),$.dispatchEvent({type:O.type,data:O.inputSource}))}function y(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",y),s.removeEventListener("inputsourceschange",J);for(let O=0;O<c.length;O++){const F=h[O];F!==null&&(h[O]=null,c[O].disconnect(F))}w=null,Y=null,g.reset(),n.setRenderTarget(r),p=null,l=null,M=null,s=null,R=null,me.stop(),i.isPresenting=!1,n.setPixelRatio(P),n.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){o=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){d=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return T||_},this.setReferenceSpace=function(O){T=O},this.getBaseLayer=function(){return l!==null?l:p},this.getBinding=function(){return M},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(r=n.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",y),s.addEventListener("inputsourceschange",J),a.xrCompatible!==!0&&await t.makeXRCompatible(),P=n.getPixelRatio(),n.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,te=null,fe=null;a.depth&&(fe=a.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=a.stencil?Cn:ui,te=a.stencil?pn:hn);const xe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:o};M=new XRWebGLBinding(s,t),l=M.createProjectionLayer(xe),s.updateRenderState({layers:[l]}),n.setPixelRatio(1),n.setSize(l.textureWidth,l.textureHeight,!1),R=new rn(l.textureWidth,l.textureHeight,{format:wt,type:Zt,depthTexture:new Lr(l.textureWidth,l.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:a.stencil,colorSpace:n.outputColorSpace,samples:a.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}else{const $={antialias:a.antialias,alpha:!0,depth:a.depth,stencil:a.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:p}),n.setPixelRatio(1),n.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new rn(p.framebufferWidth,p.framebufferHeight,{format:wt,type:Zt,colorSpace:n.outputColorSpace,stencilBuffer:a.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(S),T=null,_=await s.requestReferenceSpace(d),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(O){for(let F=0;F<O.removed.length;F++){const $=O.removed[F],te=h.indexOf($);te>=0&&(h[te]=null,c[te].disconnect($))}for(let F=0;F<O.added.length;F++){const $=O.added[F];let te=h.indexOf($);if(te===-1){for(let xe=0;xe<c.length;xe++)if(xe>=h.length){h.push($),te=xe;break}else if(h[xe]===null){h[xe]=$,te=xe;break}if(te===-1)break}const fe=c[te];fe&&fe.connect($)}}const z=new He,ie=new He;function k(O,F,$){z.setFromMatrixPosition(F.matrixWorld),ie.setFromMatrixPosition($.matrixWorld);const te=z.distanceTo(ie),fe=F.projectionMatrix.elements,xe=$.projectionMatrix.elements,Ee=fe[14]/(fe[10]-1),Ce=fe[14]/(fe[10]+1),Fe=(fe[9]+1)/fe[5],we=(fe[9]-1)/fe[5],b=(fe[8]-1)/fe[0],rt=(xe[8]+1)/xe[0],Be=Ee*b,Ge=Ee*rt,Me=te/(-b+rt),qe=Me*-b;if(F.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(qe),O.translateZ(Me),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),fe[10]===-1)O.projectionMatrix.copy(F.projectionMatrix),O.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{const Ae=Ee+Me,E=Ce+Me,f=Be-qe,B=Ge+(te-qe),Z=Fe*Ce/E*Ae,j=we*Ce/E*Ae;O.projectionMatrix.makePerspective(f,B,Z,j,Ae,E),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function X(O,F){F===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(F.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let F=O.near,$=O.far;g.texture!==null&&(g.depthNear>0&&(F=g.depthNear),g.depthFar>0&&($=g.depthFar)),m.near=V.near=L.near=F,m.far=V.far=L.far=$,(w!==m.near||Y!==m.far)&&(s.updateRenderState({depthNear:m.near,depthFar:m.far}),w=m.near,Y=m.far),L.layers.mask=O.layers.mask|2,V.layers.mask=O.layers.mask|4,m.layers.mask=L.layers.mask|V.layers.mask;const te=O.parent,fe=m.cameras;X(m,te);for(let xe=0;xe<fe.length;xe++)X(fe[xe],te);fe.length===2?k(m,L,V):m.projectionMatrix.copy(L.projectionMatrix),q(O,m,te)};function q(O,F,$){$===null?O.matrix.copy(F.matrixWorld):(O.matrix.copy($.matrixWorld),O.matrix.invert(),O.matrix.multiply(F.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(F.projectionMatrix),O.projectionMatrixInverse.copy(F.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ha*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(l===null&&p===null))return S},this.setFoveation=function(O){S=O,l!==null&&(l.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(m)};let re=null;function ae(O,F){if(A=F.getViewerPose(T||_),x=F,A!==null){const $=A.views;p!==null&&(n.setRenderTargetFramebuffer(R,p.framebuffer),n.setRenderTarget(R));let te=!1;$.length!==m.cameras.length&&(m.cameras.length=0,te=!0);for(let Ee=0;Ee<$.length;Ee++){const Ce=$[Ee];let Fe=null;if(p!==null)Fe=p.getViewport(Ce);else{const b=M.getViewSubImage(l,Ce);Fe=b.viewport,Ee===0&&(n.setRenderTargetTextures(R,b.colorTexture,l.ignoreDepthValues?void 0:b.depthStencilTexture),n.setRenderTarget(R))}let we=v[Ee];we===void 0&&(we=new dn,we.layers.enable(Ee),we.viewport=new gt,v[Ee]=we),we.matrix.fromArray(Ce.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ce.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Ee===0&&(m.matrix.copy(we.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),te===!0&&m.cameras.push(we)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){const Ee=M.getDepthInformation($[0]);Ee&&Ee.isValid&&Ee.texture&&g.init(n,Ee,s.renderState)}}for(let $=0;$<c.length;$++){const te=h[$],fe=c[$];te!==null&&fe!==void 0&&fe.update(te,F,T||_)}re&&re(O,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),x=null}const me=new $r;me.setAnimationLoop(ae),this.setAnimationLoop=function(O){re=O},this.dispose=function(){}}}const Vt=new zr,yd=new $t;function Nd(e,n){function t(a,r){a.matrixAutoUpdate===!0&&a.updateMatrix(),r.value.copy(a.matrix)}function i(a,r){r.color.getRGB(a.fogColor.value,kr(e)),r.isFog?(a.fogNear.value=r.near,a.fogFar.value=r.far):r.isFogExp2&&(a.fogDensity.value=r.density)}function s(a,r,R,c,h){r.isMeshBasicMaterial||r.isMeshLambertMaterial?o(a,r):r.isMeshToonMaterial?(o(a,r),M(a,r)):r.isMeshPhongMaterial?(o(a,r),A(a,r)):r.isMeshStandardMaterial?(o(a,r),l(a,r),r.isMeshPhysicalMaterial&&p(a,r,h)):r.isMeshMatcapMaterial?(o(a,r),x(a,r)):r.isMeshDepthMaterial?o(a,r):r.isMeshDistanceMaterial?(o(a,r),g(a,r)):r.isMeshNormalMaterial?o(a,r):r.isLineBasicMaterial?(_(a,r),r.isLineDashedMaterial&&d(a,r)):r.isPointsMaterial?S(a,r,R,c):r.isSpriteMaterial?T(a,r):r.isShadowMaterial?(a.color.value.copy(r.color),a.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}function o(a,r){a.opacity.value=r.opacity,r.color&&a.diffuse.value.copy(r.color),r.emissive&&a.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(a.map.value=r.map,t(r.map,a.mapTransform)),r.alphaMap&&(a.alphaMap.value=r.alphaMap,t(r.alphaMap,a.alphaMapTransform)),r.bumpMap&&(a.bumpMap.value=r.bumpMap,t(r.bumpMap,a.bumpMapTransform),a.bumpScale.value=r.bumpScale,r.side===St&&(a.bumpScale.value*=-1)),r.normalMap&&(a.normalMap.value=r.normalMap,t(r.normalMap,a.normalMapTransform),a.normalScale.value.copy(r.normalScale),r.side===St&&a.normalScale.value.negate()),r.displacementMap&&(a.displacementMap.value=r.displacementMap,t(r.displacementMap,a.displacementMapTransform),a.displacementScale.value=r.displacementScale,a.displacementBias.value=r.displacementBias),r.emissiveMap&&(a.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,a.emissiveMapTransform)),r.specularMap&&(a.specularMap.value=r.specularMap,t(r.specularMap,a.specularMapTransform)),r.alphaTest>0&&(a.alphaTest.value=r.alphaTest);const R=n.get(r),c=R.envMap,h=R.envMapRotation;c&&(a.envMap.value=c,Vt.copy(h),Vt.x*=-1,Vt.y*=-1,Vt.z*=-1,c.isCubeTexture&&c.isRenderTargetTexture===!1&&(Vt.y*=-1,Vt.z*=-1),a.envMapRotation.value.setFromMatrix4(yd.makeRotationFromEuler(Vt)),a.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1,a.reflectivity.value=r.reflectivity,a.ior.value=r.ior,a.refractionRatio.value=r.refractionRatio),r.lightMap&&(a.lightMap.value=r.lightMap,a.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,a.lightMapTransform)),r.aoMap&&(a.aoMap.value=r.aoMap,a.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,a.aoMapTransform))}function _(a,r){a.diffuse.value.copy(r.color),a.opacity.value=r.opacity,r.map&&(a.map.value=r.map,t(r.map,a.mapTransform))}function d(a,r){a.dashSize.value=r.dashSize,a.totalSize.value=r.dashSize+r.gapSize,a.scale.value=r.scale}function S(a,r,R,c){a.diffuse.value.copy(r.color),a.opacity.value=r.opacity,a.size.value=r.size*R,a.scale.value=c*.5,r.map&&(a.map.value=r.map,t(r.map,a.uvTransform)),r.alphaMap&&(a.alphaMap.value=r.alphaMap,t(r.alphaMap,a.alphaMapTransform)),r.alphaTest>0&&(a.alphaTest.value=r.alphaTest)}function T(a,r){a.diffuse.value.copy(r.color),a.opacity.value=r.opacity,a.rotation.value=r.rotation,r.map&&(a.map.value=r.map,t(r.map,a.mapTransform)),r.alphaMap&&(a.alphaMap.value=r.alphaMap,t(r.alphaMap,a.alphaMapTransform)),r.alphaTest>0&&(a.alphaTest.value=r.alphaTest)}function A(a,r){a.specular.value.copy(r.specular),a.shininess.value=Math.max(r.shininess,1e-4)}function M(a,r){r.gradientMap&&(a.gradientMap.value=r.gradientMap)}function l(a,r){a.metalness.value=r.metalness,r.metalnessMap&&(a.metalnessMap.value=r.metalnessMap,t(r.metalnessMap,a.metalnessMapTransform)),a.roughness.value=r.roughness,r.roughnessMap&&(a.roughnessMap.value=r.roughnessMap,t(r.roughnessMap,a.roughnessMapTransform)),r.envMap&&(a.envMapIntensity.value=r.envMapIntensity)}function p(a,r,R){a.ior.value=r.ior,r.sheen>0&&(a.sheenColor.value.copy(r.sheenColor).multiplyScalar(r.sheen),a.sheenRoughness.value=r.sheenRoughness,r.sheenColorMap&&(a.sheenColorMap.value=r.sheenColorMap,t(r.sheenColorMap,a.sheenColorMapTransform)),r.sheenRoughnessMap&&(a.sheenRoughnessMap.value=r.sheenRoughnessMap,t(r.sheenRoughnessMap,a.sheenRoughnessMapTransform))),r.clearcoat>0&&(a.clearcoat.value=r.clearcoat,a.clearcoatRoughness.value=r.clearcoatRoughness,r.clearcoatMap&&(a.clearcoatMap.value=r.clearcoatMap,t(r.clearcoatMap,a.clearcoatMapTransform)),r.clearcoatRoughnessMap&&(a.clearcoatRoughnessMap.value=r.clearcoatRoughnessMap,t(r.clearcoatRoughnessMap,a.clearcoatRoughnessMapTransform)),r.clearcoatNormalMap&&(a.clearcoatNormalMap.value=r.clearcoatNormalMap,t(r.clearcoatNormalMap,a.clearcoatNormalMapTransform),a.clearcoatNormalScale.value.copy(r.clearcoatNormalScale),r.side===St&&a.clearcoatNormalScale.value.negate())),r.dispersion>0&&(a.dispersion.value=r.dispersion),r.iridescence>0&&(a.iridescence.value=r.iridescence,a.iridescenceIOR.value=r.iridescenceIOR,a.iridescenceThicknessMinimum.value=r.iridescenceThicknessRange[0],a.iridescenceThicknessMaximum.value=r.iridescenceThicknessRange[1],r.iridescenceMap&&(a.iridescenceMap.value=r.iridescenceMap,t(r.iridescenceMap,a.iridescenceMapTransform)),r.iridescenceThicknessMap&&(a.iridescenceThicknessMap.value=r.iridescenceThicknessMap,t(r.iridescenceThicknessMap,a.iridescenceThicknessMapTransform))),r.transmission>0&&(a.transmission.value=r.transmission,a.transmissionSamplerMap.value=R.texture,a.transmissionSamplerSize.value.set(R.width,R.height),r.transmissionMap&&(a.transmissionMap.value=r.transmissionMap,t(r.transmissionMap,a.transmissionMapTransform)),a.thickness.value=r.thickness,r.thicknessMap&&(a.thicknessMap.value=r.thicknessMap,t(r.thicknessMap,a.thicknessMapTransform)),a.attenuationDistance.value=r.attenuationDistance,a.attenuationColor.value.copy(r.attenuationColor)),r.anisotropy>0&&(a.anisotropyVector.value.set(r.anisotropy*Math.cos(r.anisotropyRotation),r.anisotropy*Math.sin(r.anisotropyRotation)),r.anisotropyMap&&(a.anisotropyMap.value=r.anisotropyMap,t(r.anisotropyMap,a.anisotropyMapTransform))),a.specularIntensity.value=r.specularIntensity,a.specularColor.value.copy(r.specularColor),r.specularColorMap&&(a.specularColorMap.value=r.specularColorMap,t(r.specularColorMap,a.specularColorMapTransform)),r.specularIntensityMap&&(a.specularIntensityMap.value=r.specularIntensityMap,t(r.specularIntensityMap,a.specularIntensityMapTransform))}function x(a,r){r.matcap&&(a.matcap.value=r.matcap)}function g(a,r){const R=n.get(r).light;a.referencePosition.value.setFromMatrixPosition(R.matrixWorld),a.nearDistance.value=R.shadow.camera.near,a.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Od(e,n,t,i){let s={},o={},_=[];const d=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function S(R,c){const h=c.program;i.uniformBlockBinding(R,h)}function T(R,c){let h=s[R.id];h===void 0&&(x(R),h=A(R),s[R.id]=h,R.addEventListener("dispose",a));const C=c.program;i.updateUBOMapping(R,C);const P=n.render.frame;o[R.id]!==P&&(l(R),o[R.id]=P)}function A(R){const c=M();R.__bindingPointIndex=c;const h=e.createBuffer(),C=R.__size,P=R.usage;return e.bindBuffer(e.UNIFORM_BUFFER,h),e.bufferData(e.UNIFORM_BUFFER,C,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,c,h),h}function M(){for(let R=0;R<d;R++)if(_.indexOf(R)===-1)return _.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(R){const c=s[R.id],h=R.uniforms,C=R.__cache;e.bindBuffer(e.UNIFORM_BUFFER,c);for(let P=0,L=h.length;P<L;P++){const V=Array.isArray(h[P])?h[P]:[h[P]];for(let v=0,m=V.length;v<m;v++){const w=V[v];if(p(w,P,v,C)===!0){const Y=w.__offset,N=Array.isArray(w.value)?w.value:[w.value];let y=0;for(let J=0;J<N.length;J++){const z=N[J],ie=g(z);typeof z=="number"||typeof z=="boolean"?(w.__data[0]=z,e.bufferSubData(e.UNIFORM_BUFFER,Y+y,w.__data)):z.isMatrix3?(w.__data[0]=z.elements[0],w.__data[1]=z.elements[1],w.__data[2]=z.elements[2],w.__data[3]=0,w.__data[4]=z.elements[3],w.__data[5]=z.elements[4],w.__data[6]=z.elements[5],w.__data[7]=0,w.__data[8]=z.elements[6],w.__data[9]=z.elements[7],w.__data[10]=z.elements[8],w.__data[11]=0):(z.toArray(w.__data,y),y+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,Y,w.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(R,c,h,C){const P=R.value,L=c+"_"+h;if(C[L]===void 0)return typeof P=="number"||typeof P=="boolean"?C[L]=P:C[L]=P.clone(),!0;{const V=C[L];if(typeof P=="number"||typeof P=="boolean"){if(V!==P)return C[L]=P,!0}else if(V.equals(P)===!1)return V.copy(P),!0}return!1}function x(R){const c=R.uniforms;let h=0;const C=16;for(let L=0,V=c.length;L<V;L++){const v=Array.isArray(c[L])?c[L]:[c[L]];for(let m=0,w=v.length;m<w;m++){const Y=v[m],N=Array.isArray(Y.value)?Y.value:[Y.value];for(let y=0,J=N.length;y<J;y++){const z=N[y],ie=g(z),k=h%C,X=k%ie.boundary,q=k+X;h+=X,q!==0&&C-q<ie.storage&&(h+=C-q),Y.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=h,h+=ie.storage}}}const P=h%C;return P>0&&(h+=C-P),R.__size=h,R.__cache={},this}function g(R){const c={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(c.boundary=4,c.storage=4):R.isVector2?(c.boundary=8,c.storage=8):R.isVector3||R.isColor?(c.boundary=16,c.storage=12):R.isVector4?(c.boundary=16,c.storage=16):R.isMatrix3?(c.boundary=48,c.storage=48):R.isMatrix4?(c.boundary=64,c.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),c}function a(R){const c=R.target;c.removeEventListener("dispose",a);const h=_.indexOf(c.__bindingPointIndex);_.splice(h,1),e.deleteBuffer(s[c.id]),delete s[c.id],delete o[c.id]}function r(){for(const R in s)e.deleteBuffer(s[R]);_=[],s={},o={}}return{bind:S,update:T,dispose:r}}class Fd{constructor(n={}){const{canvas:t=oa(),context:i=null,depth:s=!0,stencil:o=!1,alpha:_=!1,antialias:d=!1,premultipliedAlpha:S=!0,preserveDrawingBuffer:T=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:M=!1,reverseDepthBuffer:l=!1}=n;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=_;const x=new Uint32Array(4),g=new Int32Array(4);let a=null,r=null;const R=[],c=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=di,this.toneMapping=yt,this.toneMappingExposure=1;const h=this;let C=!1,P=0,L=0,V=null,v=-1,m=null;const w=new gt,Y=new gt;let N=null;const y=new Xe(0);let J=0,z=t.width,ie=t.height,k=1,X=null,q=null;const re=new gt(0,0,z,ie),ae=new gt(0,0,z,ie);let me=!1;const O=new wr;let F=!1,$=!1;this.transmissionResolutionScale=1;const te=new $t,fe=new $t,xe=new He,Ee=new gt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function we(){return V===null?k:1}let b=i;function rt(u,D){return t.getContext(u,D)}try{const u={alpha:!0,depth:s,stencil:o,antialias:d,premultipliedAlpha:S,preserveDrawingBuffer:T,powerPreference:A,failIfMajorPerformanceCaveat:M};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sa}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",de,!1),b===null){const D="webgl2";if(b=rt(D,u),b===null)throw rt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(u){throw console.error("THREE.WebGLRenderer: "+u.message),u}let Be,Ge,Me,qe,Ae,E,f,B,Z,j,K,Te,ce,_e,ke,ne,ge,Pe,Le,ve,Ve,Ne,Qe,U;function se(){Be=new Yc(b),Be.init(),Ne=new wd(b,Be),Ge=new Gc(b,Be,n,Ne),Me=new Cd(b,Be),Ge.reverseDepthBuffer&&l&&Me.buffers.depth.setReversed(!0),qe=new $c(b),Ae=new hd,E=new Pd(b,Be,Me,Ae,Ge,Ne,qe),f=new Vc(h),B=new Xc(h),Z=new ts(b),Qe=new Fc(b,Z),j=new qc(b,Z,qe,Qe),K=new Qc(b,j,Z,qe),Le=new Zc(b,Ge,E),ne=new Hc(Ae),Te=new pd(h,f,B,Be,Ge,Qe,ne),ce=new Nd(h,Ae),_e=new _d,ke=new xd(Be),Pe=new Oc(h,f,B,Me,K,p,S),ge=new Rd(h,K,Ge),U=new Od(b,qe,Ge,Me),ve=new Bc(b,Be,qe),Ve=new Kc(b,Be,qe),qe.programs=Te.programs,h.capabilities=Ge,h.extensions=Be,h.properties=Ae,h.renderLists=_e,h.shadowMap=ge,h.state=Me,h.info=qe}se();const W=new Id(h,b);this.xr=W,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const u=Be.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){const u=Be.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(u){u!==void 0&&(k=u,this.setSize(z,ie,!1))},this.getSize=function(u){return u.set(z,ie)},this.setSize=function(u,D,G=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=u,ie=D,t.width=Math.floor(u*k),t.height=Math.floor(D*k),G===!0&&(t.style.width=u+"px",t.style.height=D+"px"),this.setViewport(0,0,u,D)},this.getDrawingBufferSize=function(u){return u.set(z*k,ie*k).floor()},this.setDrawingBufferSize=function(u,D,G){z=u,ie=D,k=G,t.width=Math.floor(u*G),t.height=Math.floor(D*G),this.setViewport(0,0,u,D)},this.getCurrentViewport=function(u){return u.copy(w)},this.getViewport=function(u){return u.copy(re)},this.setViewport=function(u,D,G,H){u.isVector4?re.set(u.x,u.y,u.z,u.w):re.set(u,D,G,H),Me.viewport(w.copy(re).multiplyScalar(k).round())},this.getScissor=function(u){return u.copy(ae)},this.setScissor=function(u,D,G,H){u.isVector4?ae.set(u.x,u.y,u.z,u.w):ae.set(u,D,G,H),Me.scissor(Y.copy(ae).multiplyScalar(k).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(u){Me.setScissorTest(me=u)},this.setOpaqueSort=function(u){X=u},this.setTransparentSort=function(u){q=u},this.getClearColor=function(u){return u.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(u=!0,D=!0,G=!0){let H=0;if(u){let I=!1;if(V!==null){const ee=V.texture.format;I=ee===Vr||ee===Hr||ee===Gr}if(I){const ee=V.texture.type,le=ee===Zt||ee===hn||ee===wn||ee===pn||ee===Nr||ee===Or,he=Pe.getClearColor(),Se=Pe.getClearAlpha(),Ue=he.r,De=he.g,Re=he.b;le?(x[0]=Ue,x[1]=De,x[2]=Re,x[3]=Se,b.clearBufferuiv(b.COLOR,0,x)):(g[0]=Ue,g[1]=De,g[2]=Re,g[3]=Se,b.clearBufferiv(b.COLOR,0,g))}else H|=b.COLOR_BUFFER_BIT}D&&(H|=b.DEPTH_BUFFER_BIT),G&&(H|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Pe.dispose(),_e.dispose(),ke.dispose(),Ae.dispose(),f.dispose(),B.dispose(),K.dispose(),Qe.dispose(),U.dispose(),Te.dispose(),W.dispose(),W.removeEventListener("sessionstart",gi),W.removeEventListener("sessionend",vi),Bt.stop()};function Q(u){u.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const u=qe.autoReset,D=ge.enabled,G=ge.autoUpdate,H=ge.needsUpdate,I=ge.type;se(),qe.autoReset=u,ge.enabled=D,ge.autoUpdate=G,ge.needsUpdate=H,ge.type=I}function de(u){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function ye(u){const D=u.target;D.removeEventListener("dispose",ye),et(D)}function et(u){ut(u),Ae.remove(u)}function ut(u){const D=Ae.get(u).programs;D!==void 0&&(D.forEach(function(G){Te.releaseProgram(G)}),u.isShaderMaterial&&Te.releaseShaderCache(u))}this.renderBufferDirect=function(u,D,G,H,I,ee){D===null&&(D=Ce);const le=I.isMesh&&I.matrixWorld.determinant()<0,he=ea(u,D,G,H,I);Me.setMaterial(H,le);let Se=G.index,Ue=1;if(H.wireframe===!0){if(Se=j.getWireframeAttribute(G),Se===void 0)return;Ue=2}const De=G.drawRange,Re=G.attributes.position;let ze=De.start*Ue,Ke=(De.start+De.count)*Ue;ee!==null&&(ze=Math.max(ze,ee.start*Ue),Ke=Math.min(Ke,(ee.start+ee.count)*Ue)),Se!==null?(ze=Math.max(ze,0),Ke=Math.min(Ke,Se.count)):Re!=null&&(ze=Math.max(ze,0),Ke=Math.min(Ke,Re.count));const at=Ke-ze;if(at<0||at===1/0)return;Qe.setup(I,H,he,G,Se);let tt,Ye=ve;if(Se!==null&&(tt=Z.get(Se),Ye=Ve,Ye.setIndex(tt)),I.isMesh)H.wireframe===!0?(Me.setLineWidth(H.wireframeLinewidth*we()),Ye.setMode(b.LINES)):Ye.setMode(b.TRIANGLES);else if(I.isLine){let be=H.linewidth;be===void 0&&(be=1),Me.setLineWidth(be*we()),I.isLineSegments?Ye.setMode(b.LINES):I.isLineLoop?Ye.setMode(b.LINE_LOOP):Ye.setMode(b.LINE_STRIP)}else I.isPoints?Ye.setMode(b.POINTS):I.isSprite&&Ye.setMode(b.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)kt("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))Ye.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const be=I._multiDrawStarts,ft=I._multiDrawCounts,$e=I._multiDrawCount,Rt=Se?Z.get(Se).bytesPerElement:1,jt=Ae.get(H).currentProgram.getUniforms();for(let Et=0;Et<$e;Et++)jt.setValue(b,"_gl_DrawID",Et),Ye.render(be[Et]/Rt,ft[Et])}else if(I.isInstancedMesh)Ye.renderInstances(ze,at,I.count);else if(G.isInstancedBufferGeometry){const be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ft=Math.min(G.instanceCount,be);Ye.renderInstances(ze,at,ft)}else Ye.render(ze,at)};function Ze(u,D,G){u.transparent===!0&&u.side===vt&&u.forceSinglePass===!1?(u.side=St,u.needsUpdate=!0,vn(u,D,G),u.side=un,u.needsUpdate=!0,vn(u,D,G),u.side=vt):vn(u,D,G)}this.compile=function(u,D,G=null){G===null&&(G=u),r=ke.get(G),r.init(D),c.push(r),G.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(r.pushLight(I),I.castShadow&&r.pushShadow(I))}),u!==G&&u.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(r.pushLight(I),I.castShadow&&r.pushShadow(I))}),r.setupLights();const H=new Set;return u.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const ee=I.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){const he=ee[le];Ze(he,G,I),H.add(he)}else Ze(ee,G,I),H.add(ee)}),r=c.pop(),H},this.compileAsync=function(u,D,G=null){const H=this.compile(u,D,G);return new Promise(I=>{function ee(){if(H.forEach(function(le){Ae.get(le).currentProgram.isReady()&&H.delete(le)}),H.size===0){I(u);return}setTimeout(ee,10)}Be.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let At=null;function Ct(u){At&&At(u)}function gi(){Bt.stop()}function vi(){Bt.start()}const Bt=new $r;Bt.setAnimationLoop(Ct),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(u){At=u,W.setAnimationLoop(u),u===null?Bt.stop():Bt.start()},W.addEventListener("sessionstart",gi),W.addEventListener("sessionend",vi),this.render=function(u,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(D),D=W.getCamera()),u.isScene===!0&&u.onBeforeRender(h,u,D,V),r=ke.get(u,c.length),r.init(D),c.push(r),fe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),O.setFromProjectionMatrix(fe),$=this.localClippingEnabled,F=ne.init(this.clippingPlanes,$),a=_e.get(u,R.length),a.init(),R.push(a),W.enabled===!0&&W.isPresenting===!0){const ee=h.xr.getDepthSensingMesh();ee!==null&&Nn(ee,D,-1/0,h.sortObjects)}Nn(u,D,0,h.sortObjects),a.finish(),h.sortObjects===!0&&a.sort(X,q),Fe=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Fe&&Pe.addToRenderList(a,u),this.info.render.frame++,F===!0&&ne.beginShadows();const G=r.state.shadowsArray;ge.render(G,u,D),F===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=a.opaque,I=a.transmissive;if(r.setupLights(),D.isArrayCamera){const ee=D.cameras;if(I.length>0)for(let le=0,he=ee.length;le<he;le++){const Se=ee[le];Ei(H,I,u,Se)}Fe&&Pe.render(u);for(let le=0,he=ee.length;le<he;le++){const Se=ee[le];Si(a,u,Se,Se.viewport)}}else I.length>0&&Ei(H,I,u,D),Fe&&Pe.render(u),Si(a,u,D);V!==null&&L===0&&(E.updateMultisampleRenderTarget(V),E.updateRenderTargetMipmap(V)),u.isScene===!0&&u.onAfterRender(h,u,D),Qe.resetDefaultState(),v=-1,m=null,c.pop(),c.length>0?(r=c[c.length-1],F===!0&&ne.setGlobalState(h.clippingPlanes,r.state.camera)):r=null,R.pop(),R.length>0?a=R[R.length-1]:a=null};function Nn(u,D,G,H){if(u.visible===!1)return;if(u.layers.test(D.layers)){if(u.isGroup)G=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(D);else if(u.isLight)r.pushLight(u),u.castShadow&&r.pushShadow(u);else if(u.isSprite){if(!u.frustumCulled||O.intersectsSprite(u)){H&&Ee.setFromMatrixPosition(u.matrixWorld).applyMatrix4(fe);const le=K.update(u),he=u.material;he.visible&&a.push(u,le,he,G,Ee.z,null)}}else if((u.isMesh||u.isLine||u.isPoints)&&(!u.frustumCulled||O.intersectsObject(u))){const le=K.update(u),he=u.material;if(H&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),Ee.copy(u.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ee.copy(le.boundingSphere.center)),Ee.applyMatrix4(u.matrixWorld).applyMatrix4(fe)),Array.isArray(he)){const Se=le.groups;for(let Ue=0,De=Se.length;Ue<De;Ue++){const Re=Se[Ue],ze=he[Re.materialIndex];ze&&ze.visible&&a.push(u,le,ze,G,Ee.z,Re)}}else he.visible&&a.push(u,le,he,G,Ee.z,null)}}const ee=u.children;for(let le=0,he=ee.length;le<he;le++)Nn(ee[le],D,G,H)}function Si(u,D,G,H){const I=u.opaque,ee=u.transmissive,le=u.transparent;r.setupLightsView(G),F===!0&&ne.setGlobalState(h.clippingPlanes,G),H&&Me.viewport(w.copy(H)),I.length>0&&gn(I,D,G),ee.length>0&&gn(ee,D,G),le.length>0&&gn(le,D,G),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ei(u,D,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;r.state.transmissionRenderTarget[H.id]===void 0&&(r.state.transmissionRenderTarget[H.id]=new rn(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Ln:Zt,minFilter:cn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const ee=r.state.transmissionRenderTarget[H.id],le=H.viewport||w;ee.setSize(le.z*h.transmissionResolutionScale,le.w*h.transmissionResolutionScale);const he=h.getRenderTarget();h.setRenderTarget(ee),h.getClearColor(y),J=h.getClearAlpha(),J<1&&h.setClearColor(16777215,.5),h.clear(),Fe&&Pe.render(G);const Se=h.toneMapping;h.toneMapping=yt;const Ue=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),r.setupLightsView(H),F===!0&&ne.setGlobalState(h.clippingPlanes,H),gn(u,G,H),E.updateMultisampleRenderTarget(ee),E.updateRenderTargetMipmap(ee),Be.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Re=0,ze=D.length;Re<ze;Re++){const Ke=D[Re],at=Ke.object,tt=Ke.geometry,Ye=Ke.material,be=Ke.group;if(Ye.side===vt&&at.layers.test(H.layers)){const ft=Ye.side;Ye.side=St,Ye.needsUpdate=!0,Mi(at,G,H,tt,Ye,be),Ye.side=ft,Ye.needsUpdate=!0,De=!0}}De===!0&&(E.updateMultisampleRenderTarget(ee),E.updateRenderTargetMipmap(ee))}h.setRenderTarget(he),h.setClearColor(y,J),Ue!==void 0&&(H.viewport=Ue),h.toneMapping=Se}function gn(u,D,G){const H=D.isScene===!0?D.overrideMaterial:null;for(let I=0,ee=u.length;I<ee;I++){const le=u[I],he=le.object,Se=le.geometry,Ue=H===null?le.material:H,De=le.group;he.layers.test(G.layers)&&Mi(he,D,G,Se,Ue,De)}}function Mi(u,D,G,H,I,ee){u.onBeforeRender(h,D,G,H,I,ee),u.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),I.onBeforeRender(h,D,G,H,u,ee),I.transparent===!0&&I.side===vt&&I.forceSinglePass===!1?(I.side=St,I.needsUpdate=!0,h.renderBufferDirect(G,D,H,I,u,ee),I.side=un,I.needsUpdate=!0,h.renderBufferDirect(G,D,H,I,u,ee),I.side=vt):h.renderBufferDirect(G,D,H,I,u,ee),u.onAfterRender(h,D,G,H,I,ee)}function vn(u,D,G){D.isScene!==!0&&(D=Ce);const H=Ae.get(u),I=r.state.lights,ee=r.state.shadowsArray,le=I.state.version,he=Te.getParameters(u,I.state,ee,D,G),Se=Te.getProgramCacheKey(he);let Ue=H.programs;H.environment=u.isMeshStandardMaterial?D.environment:null,H.fog=D.fog,H.envMap=(u.isMeshStandardMaterial?B:f).get(u.envMap||H.environment),H.envMapRotation=H.environment!==null&&u.envMap===null?D.environmentRotation:u.envMapRotation,Ue===void 0&&(u.addEventListener("dispose",ye),Ue=new Map,H.programs=Ue);let De=Ue.get(Se);if(De!==void 0){if(H.currentProgram===De&&H.lightsStateVersion===le)return Ti(u,he),De}else he.uniforms=Te.getUniforms(u),u.onBeforeCompile(he,h),De=Te.acquireProgram(he,Se),Ue.set(Se,De),H.uniforms=he.uniforms;const Re=H.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(Re.clippingPlanes=ne.uniform),Ti(u,he),H.needsLights=na(u),H.lightsStateVersion=le,H.needsLights&&(Re.ambientLightColor.value=I.state.ambient,Re.lightProbe.value=I.state.probe,Re.directionalLights.value=I.state.directional,Re.directionalLightShadows.value=I.state.directionalShadow,Re.spotLights.value=I.state.spot,Re.spotLightShadows.value=I.state.spotShadow,Re.rectAreaLights.value=I.state.rectArea,Re.ltc_1.value=I.state.rectAreaLTC1,Re.ltc_2.value=I.state.rectAreaLTC2,Re.pointLights.value=I.state.point,Re.pointLightShadows.value=I.state.pointShadow,Re.hemisphereLights.value=I.state.hemi,Re.directionalShadowMap.value=I.state.directionalShadowMap,Re.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Re.spotShadowMap.value=I.state.spotShadowMap,Re.spotLightMatrix.value=I.state.spotLightMatrix,Re.spotLightMap.value=I.state.spotLightMap,Re.pointShadowMap.value=I.state.pointShadowMap,Re.pointShadowMatrix.value=I.state.pointShadowMatrix),H.currentProgram=De,H.uniformsList=null,De}function xi(u){if(u.uniformsList===null){const D=u.currentProgram.getUniforms();u.uniformsList=bn.seqWithValue(D.seq,u.uniforms)}return u.uniformsList}function Ti(u,D){const G=Ae.get(u);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function ea(u,D,G,H,I){D.isScene!==!0&&(D=Ce),E.resetTextureUnits();const ee=D.fog,le=H.isMeshStandardMaterial?D.environment:null,he=V===null?h.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Un,Se=(H.isMeshStandardMaterial?B:f).get(H.envMap||le),Ue=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,De=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Re=!!G.morphAttributes.position,ze=!!G.morphAttributes.normal,Ke=!!G.morphAttributes.color;let at=yt;H.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(at=h.toneMapping);const tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ye=tt!==void 0?tt.length:0,be=Ae.get(H),ft=r.state.lights;if(F===!0&&($===!0||u!==m)){const ht=u===m&&H.id===v;ne.setState(H,u,ht)}let $e=!1;H.version===be.__version?(be.needsLights&&be.lightsStateVersion!==ft.state.version||be.outputColorSpace!==he||I.isBatchedMesh&&be.batching===!1||!I.isBatchedMesh&&be.batching===!0||I.isBatchedMesh&&be.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&be.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&be.instancing===!1||!I.isInstancedMesh&&be.instancing===!0||I.isSkinnedMesh&&be.skinning===!1||!I.isSkinnedMesh&&be.skinning===!0||I.isInstancedMesh&&be.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&be.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&be.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&be.instancingMorph===!1&&I.morphTexture!==null||be.envMap!==Se||H.fog===!0&&be.fog!==ee||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==ne.numPlanes||be.numIntersection!==ne.numIntersection)||be.vertexAlphas!==Ue||be.vertexTangents!==De||be.morphTargets!==Re||be.morphNormals!==ze||be.morphColors!==Ke||be.toneMapping!==at||be.morphTargetsCount!==Ye)&&($e=!0):($e=!0,be.__version=H.version);let Rt=be.currentProgram;$e===!0&&(Rt=vn(H,D,I));let jt=!1,Et=!1,sn=!1;const je=Rt.getUniforms(),xt=be.uniforms;if(Me.useProgram(Rt.program)&&(jt=!0,Et=!0,sn=!0),H.id!==v&&(v=H.id,Et=!0),jt||m!==u){Me.buffers.depth.getReversed()?(te.copy(u.projectionMatrix),la(te),ca(te),je.setValue(b,"projectionMatrix",te)):je.setValue(b,"projectionMatrix",u.projectionMatrix),je.setValue(b,"viewMatrix",u.matrixWorldInverse);const mt=je.map.cameraPosition;mt!==void 0&&mt.setValue(b,xe.setFromMatrixPosition(u.matrixWorld)),Ge.logarithmicDepthBuffer&&je.setValue(b,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&je.setValue(b,"isOrthographic",u.isOrthographicCamera===!0),m!==u&&(m=u,Et=!0,sn=!0)}if(I.isSkinnedMesh){je.setOptional(b,I,"bindMatrix"),je.setOptional(b,I,"bindMatrixInverse");const ht=I.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),je.setValue(b,"boneTexture",ht.boneTexture,E))}I.isBatchedMesh&&(je.setOptional(b,I,"batchingTexture"),je.setValue(b,"batchingTexture",I._matricesTexture,E),je.setOptional(b,I,"batchingIdTexture"),je.setValue(b,"batchingIdTexture",I._indirectTexture,E),je.setOptional(b,I,"batchingColorTexture"),I._colorsTexture!==null&&je.setValue(b,"batchingColorTexture",I._colorsTexture,E));const Tt=G.morphAttributes;if((Tt.position!==void 0||Tt.normal!==void 0||Tt.color!==void 0)&&Le.update(I,G,Rt),(Et||be.receiveShadow!==I.receiveShadow)&&(be.receiveShadow=I.receiveShadow,je.setValue(b,"receiveShadow",I.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(xt.envMap.value=Se,xt.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&D.environment!==null&&(xt.envMapIntensity.value=D.environmentIntensity),Et&&(je.setValue(b,"toneMappingExposure",h.toneMappingExposure),be.needsLights&&ta(xt,sn),ee&&H.fog===!0&&ce.refreshFogUniforms(xt,ee),ce.refreshMaterialUniforms(xt,H,k,ie,r.state.transmissionRenderTarget[u.id]),bn.upload(b,xi(be),xt,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(bn.upload(b,xi(be),xt,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&je.setValue(b,"center",I.center),je.setValue(b,"modelViewMatrix",I.modelViewMatrix),je.setValue(b,"normalMatrix",I.normalMatrix),je.setValue(b,"modelMatrix",I.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const ht=H.uniformsGroups;for(let mt=0,On=ht.length;mt<On;mt++){const Gt=ht[mt];U.update(Gt,Rt),U.bind(Gt,Rt)}}return Rt}function ta(u,D){u.ambientLightColor.needsUpdate=D,u.lightProbe.needsUpdate=D,u.directionalLights.needsUpdate=D,u.directionalLightShadows.needsUpdate=D,u.pointLights.needsUpdate=D,u.pointLightShadows.needsUpdate=D,u.spotLights.needsUpdate=D,u.spotLightShadows.needsUpdate=D,u.rectAreaLights.needsUpdate=D,u.hemisphereLights.needsUpdate=D}function na(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(u,D,G){Ae.get(u.texture).__webglTexture=D,Ae.get(u.depthTexture).__webglTexture=G;const H=Ae.get(u);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(u,D){const G=Ae.get(u);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0};const ia=b.createFramebuffer();this.setRenderTarget=function(u,D=0,G=0){V=u,P=D,L=G;let H=!0,I=null,ee=!1,le=!1;if(u){const Se=Ae.get(u);if(Se.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(b.FRAMEBUFFER,null),H=!1;else if(Se.__webglFramebuffer===void 0)E.setupRenderTarget(u);else if(Se.__hasExternalTextures)E.rebindTextures(u,Ae.get(u.texture).__webglTexture,Ae.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){const Re=u.depthTexture;if(Se.__boundDepthTexture!==Re){if(Re!==null&&Ae.has(Re)&&(u.width!==Re.image.width||u.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(u)}}const Ue=u.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(le=!0);const De=Ae.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(De[D])?I=De[D][G]:I=De[D],ee=!0):u.samples>0&&E.useMultisampledRTT(u)===!1?I=Ae.get(u).__webglMultisampledFramebuffer:Array.isArray(De)?I=De[G]:I=De,w.copy(u.viewport),Y.copy(u.scissor),N=u.scissorTest}else w.copy(re).multiplyScalar(k).floor(),Y.copy(ae).multiplyScalar(k).floor(),N=me;if(G!==0&&(I=ia),Me.bindFramebuffer(b.FRAMEBUFFER,I)&&H&&Me.drawBuffers(u,I),Me.viewport(w),Me.scissor(Y),Me.setScissorTest(N),ee){const Se=Ae.get(u.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+D,Se.__webglTexture,G)}else if(le){const Se=Ae.get(u.texture),Ue=D;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Se.__webglTexture,G,Ue)}else if(u!==null&&G!==0){const Se=Ae.get(u.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Se.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(u,D,G,H,I,ee,le){if(!(u&&u.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Ae.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&le!==void 0&&(he=he[le]),he){Me.bindFramebuffer(b.FRAMEBUFFER,he);try{const Se=u.texture,Ue=Se.format,De=Se.type;if(!Ge.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=u.width-H&&G>=0&&G<=u.height-I&&b.readPixels(D,G,H,I,Ne.convert(Ue),Ne.convert(De),ee)}finally{const Se=V!==null?Ae.get(V).__webglFramebuffer:null;Me.bindFramebuffer(b.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(u,D,G,H,I,ee,le){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Ae.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&le!==void 0&&(he=he[le]),he){const Se=u.texture,Ue=Se.format,De=Se.type;if(!Ge.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=u.width-H&&G>=0&&G<=u.height-I){Me.bindFramebuffer(b.FRAMEBUFFER,he);const Re=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Re),b.bufferData(b.PIXEL_PACK_BUFFER,ee.byteLength,b.STREAM_READ),b.readPixels(D,G,H,I,Ne.convert(Ue),Ne.convert(De),0);const ze=V!==null?Ae.get(V).__webglFramebuffer:null;Me.bindFramebuffer(b.FRAMEBUFFER,ze);const Ke=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await fa(b,Ke,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Re),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,ee),b.deleteBuffer(Re),b.deleteSync(Ke),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(u,D=null,G=0){u.isTexture!==!0&&(kt("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,u=arguments[1]);const H=Math.pow(2,-G),I=Math.floor(u.image.width*H),ee=Math.floor(u.image.height*H),le=D!==null?D.x:0,he=D!==null?D.y:0;E.setTexture2D(u,0),b.copyTexSubImage2D(b.TEXTURE_2D,G,0,0,le,he,I,ee),Me.unbindTexture()};const ra=b.createFramebuffer(),aa=b.createFramebuffer();this.copyTextureToTexture=function(u,D,G=null,H=null,I=0,ee=null){u.isTexture!==!0&&(kt("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,u=arguments[1],D=arguments[2],ee=arguments[3]||0,G=null),ee===null&&(I!==0?(kt("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=I,I=0):ee=0);let le,he,Se,Ue,De,Re,ze,Ke,at;const tt=u.isCompressedTexture?u.mipmaps[ee]:u.image;if(G!==null)le=G.max.x-G.min.x,he=G.max.y-G.min.y,Se=G.isBox3?G.max.z-G.min.z:1,Ue=G.min.x,De=G.min.y,Re=G.isBox3?G.min.z:0;else{const Tt=Math.pow(2,-I);le=Math.floor(tt.width*Tt),he=Math.floor(tt.height*Tt),u.isDataArrayTexture?Se=tt.depth:u.isData3DTexture?Se=Math.floor(tt.depth*Tt):Se=1,Ue=0,De=0,Re=0}H!==null?(ze=H.x,Ke=H.y,at=H.z):(ze=0,Ke=0,at=0);const Ye=Ne.convert(D.format),be=Ne.convert(D.type);let ft;D.isData3DTexture?(E.setTexture3D(D,0),ft=b.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(E.setTexture2DArray(D,0),ft=b.TEXTURE_2D_ARRAY):(E.setTexture2D(D,0),ft=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,D.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,D.unpackAlignment);const $e=b.getParameter(b.UNPACK_ROW_LENGTH),Rt=b.getParameter(b.UNPACK_IMAGE_HEIGHT),jt=b.getParameter(b.UNPACK_SKIP_PIXELS),Et=b.getParameter(b.UNPACK_SKIP_ROWS),sn=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,tt.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,tt.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ue),b.pixelStorei(b.UNPACK_SKIP_ROWS,De),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Re);const je=u.isDataArrayTexture||u.isData3DTexture,xt=D.isDataArrayTexture||D.isData3DTexture;if(u.isDepthTexture){const Tt=Ae.get(u),ht=Ae.get(D),mt=Ae.get(Tt.__renderTarget),On=Ae.get(ht.__renderTarget);Me.bindFramebuffer(b.READ_FRAMEBUFFER,mt.__webglFramebuffer),Me.bindFramebuffer(b.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Gt=0;Gt<Se;Gt++)je&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ae.get(u).__webglTexture,I,Re+Gt),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ae.get(D).__webglTexture,ee,at+Gt)),b.blitFramebuffer(Ue,De,le,he,ze,Ke,le,he,b.DEPTH_BUFFER_BIT,b.NEAREST);Me.bindFramebuffer(b.READ_FRAMEBUFFER,null),Me.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(I!==0||u.isRenderTargetTexture||Ae.has(u)){const Tt=Ae.get(u),ht=Ae.get(D);Me.bindFramebuffer(b.READ_FRAMEBUFFER,ra),Me.bindFramebuffer(b.DRAW_FRAMEBUFFER,aa);for(let mt=0;mt<Se;mt++)je?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Tt.__webglTexture,I,Re+mt):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Tt.__webglTexture,I),xt?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ht.__webglTexture,ee,at+mt):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,ht.__webglTexture,ee),I!==0?b.blitFramebuffer(Ue,De,le,he,ze,Ke,le,he,b.COLOR_BUFFER_BIT,b.NEAREST):xt?b.copyTexSubImage3D(ft,ee,ze,Ke,at+mt,Ue,De,le,he):b.copyTexSubImage2D(ft,ee,ze,Ke,Ue,De,le,he);Me.bindFramebuffer(b.READ_FRAMEBUFFER,null),Me.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else xt?u.isDataTexture||u.isData3DTexture?b.texSubImage3D(ft,ee,ze,Ke,at,le,he,Se,Ye,be,tt.data):D.isCompressedArrayTexture?b.compressedTexSubImage3D(ft,ee,ze,Ke,at,le,he,Se,Ye,tt.data):b.texSubImage3D(ft,ee,ze,Ke,at,le,he,Se,Ye,be,tt):u.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,ee,ze,Ke,le,he,Ye,be,tt.data):u.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,ee,ze,Ke,tt.width,tt.height,Ye,tt.data):b.texSubImage2D(b.TEXTURE_2D,ee,ze,Ke,le,he,Ye,be,tt);b.pixelStorei(b.UNPACK_ROW_LENGTH,$e),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Rt),b.pixelStorei(b.UNPACK_SKIP_PIXELS,jt),b.pixelStorei(b.UNPACK_SKIP_ROWS,Et),b.pixelStorei(b.UNPACK_SKIP_IMAGES,sn),ee===0&&D.generateMipmaps&&b.generateMipmap(ft),Me.unbindTexture()},this.copyTextureToTexture3D=function(u,D,G=null,H=null,I=0){return u.isTexture!==!0&&(kt("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,u=arguments[2],D=arguments[3],I=arguments[4]||0),kt('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(u,D,G,H,I)},this.initRenderTarget=function(u){Ae.get(u).__webglFramebuffer===void 0&&E.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?E.setTextureCube(u,0):u.isData3DTexture?E.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?E.setTexture2DArray(u,0):E.setTexture2D(u,0),Me.unbindTexture()},this.resetState=function(){P=0,L=0,V=null,Me.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return da}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(n),t.unpackColorSpace=ot._getUnpackColorSpace()}}const Qn=[[nt.left,nt.back],[nt.right,nt.back],[nt.right,nt.wingFront],[nt.centerHalf,nt.wingFront],[nt.centerHalf,nt.front],[-nt.centerHalf,nt.front],[-nt.centerHalf,nt.wingFront],[nt.left,nt.wingFront]];function Cr(e){return Qn.map(([n,t],i)=>{const s=Qn[(i+7)%8],o=Qn[(i+1)%8];return[n+e*(Math.sign(t-s[1])+Math.sign(o[1]-t)),t-e*(Math.sign(n-s[0])+Math.sign(o[0]-n))]})}function Bd(e){const n=[],t=[];function i(d,S,T,A,M){const l=new Xe(M);for(const p of[d,S,T,d,T,A])n.push(...p),t.push(l.r,l.g,l.b)}const s=(d,S,T,A,M,l=!1)=>{const p=Cr(d),x=Cr(S);for(let g=0;g<8;g++){const a=(g+1)%8;let r=[[0,1]];if(l&&g===4){const c=x[g][0],h=x[a][0];r=[[0,(c-1.27)/(c-h)],[(c+1.27)/(c-h),1]]}const R=(c,h,C)=>[c[g][0]+(c[a][0]-c[g][0])*h,C,c[g][1]+(c[a][1]-c[g][1])*h];for(const[c,h]of r){const C=R(x,c,T),P=R(x,h,T),L=R(x,c,A),V=R(x,h,A),v=R(p,c,A),m=R(p,h,A),w=R(p,c,T),Y=R(p,h,T),N=typeof M=="function"?M(g):M;i(C,L,V,P,N),i(L,v,m,V,N),i(v,w,Y,m,N),i(w,C,P,Y,N),c>0&&i(w,v,L,C,N),h<1&&i(P,V,m,Y,N)}}};s(-.16,.4,8.32,8.5,"#e4d2b7"),s(-.16,.42,8.5,8.68,d=>d===0?"#8c8177":"#80534e"),s(-.17,.43,8.68,8.74,"#e2dbcb"),s(.16,.267,ct-.022,.77,"#ada999",!0),s(.16,.275,.77,.792,"#c9bfa9",!0);const o=new _n;o.setAttribute("position",new Nt(n,3)),o.setAttribute("color",new Nt(t,3)),o.computeVertexNormals();const _=new it(o,new Lt({vertexColors:!0}));_.castShadow=_.receiveShadow=!0,e.add(_)}function Gd(e,n){const t=[],i=[],s=[],o=In(801);function _(x,g,a,r){const R=new Xe(r);for(const c of[x,g,a])t.push(...c),i.push(R.r,R.g,R.b),s.push(c[0]*.4+c[1]*.2,c[2]*.33+c[1]*.43)}function d(x,g,a){for(let r=0;r<x.length;r++){const R=(r+1)%x.length,c=Array.isArray(a)?a[r%a.length]:a;_(x[r],g[r],g[R],c),_(x[r],g[R],x[R],c)}}function S(x,g,a,r,R){return Array.from({length:R},(c,h)=>[x+r*Math.cos(2*Math.PI*h/R),g,a+r*Math.sin(2*Math.PI*h/R)])}function T(x,g,a,r,R,c,h,C){d(S(x,a,g,h,7),S(r,c,R,C,7),["#715547","#82644d","#735747","#755c4d"])}function A(x,g,a,r,R,c){const C=Array.from({length:11},()=>.84+o()*.24);let P;[[.31,0,"#2b514b"],[.8,.08,"#326555"],[1,.35,"#427762"],[.88,.63,"#518568"],[.59,.85,"#588968"],[.25,.99,"#688f68"]].forEach(([L,V,v])=>{const m=C.map((w,Y)=>{const N=Y*2*Math.PI/11+c;return[x+Math.cos(N)*r*w*L,g+R*(V+(o()-.5)*.06),a+Math.sin(N)*r*.83*w*L]});if(P){const w=[v,v,new Xe(v).offsetHSL(.012,-.025,.017).getStyle(),v,new Xe(v).offsetHSL(0,.01,-.014).getStyle()];d(P,m,w)}else for(let w=0;w<11;w++)_([x,g,a],m[w],m[(w+1)%11],"#2c514d");P=m});for(let L=0;L<11;L++)_([x,g+R*1.01,a],P[(L+1)%11],P[L],"#64916c")}for(const[x,g,a]of[[-19.2,11.5,7.6],[19.65,12.05,7.45],[-19.6,-14,6.45],[19.25,-14.9,6.65]]){const r=ct;T(x,g,r,x+.16,g-.08,r+a*.66,.21,.12),n.box(x+.055,g,.54,.52,r,r+a,"albero");for(let R=0;R<6;R++){const c=R*2.399+o()*.4,h=R===5?.3:.17*a+o()*.5,C=Math.cos(c)*h,P=Math.sin(c)*h,L=r+a*(.62+o()*.12)+(R===5?a*.105:0);T(x+.1,g-.08,r+a*.38,x+C,g+P,L+.42,.11,.055),A(x+C,L,g+P,a*(.22+o()*.08),a*(.19+o()*.07),c)}}const M=new _n;M.setAttribute("position",new Nt(t,3)),M.setAttribute("color",new Nt(i,3)),M.setAttribute("uv",new Nt(s,2)),M.computeVertexNormals();const l=Jt(Ft(32,32,x=>{x.fillStyle="#f9faf3",x.fillRect(0,0,32,32);for(let g=0;g<58;g++)x.fillStyle=g%3?"#e4eee3":"#cfdecc",x.fillRect(o()*32|0,o()*32|0,1+(o()*3|0),1)}),!0),p=new it(M,new Lt({map:l,vertexColors:!0}));p.castShadow=p.receiveShadow=!0,e.add(p)}const Pr="#fff1cb",Tn="#302f43";function fi(e){const n=new Map,t=(_,d)=>(n.has(_)||n.set(_,new Ut({map:Jt(d()),side:vt})),n.get(_)),i=(_,d,S,T,A,M,l=0)=>{const p=new it(new pi(A,M),_);return p.position.set(d,S,T),p.rotation.y=l,e.add(p),p};return{plate:(_,d,S,T,A,M,l=0,p=Tn,x=Pr)=>{const g=_.split("|");return i(t(`t${_}${p}${x}`,()=>Ft(192,Math.max(30,g.length*26),(a,r,R)=>{a.fillStyle=p,a.fillRect(0,0,r,R),a.fillStyle=x,a.fillRect(3,3,2,2),a.fillRect(r-5,R-5,2,2),a.textAlign="center",a.textBaseline="middle";const c=Math.min(16,Math.floor(172/Math.max(...g.map(h=>h.length))));a.font=`${c}px "Press Start 2P", monospace`,g.forEach((h,C)=>a.fillText(h,r/2,R/2+(C-(g.length-1)/2)*24))})),d,S,T,A,M,l)},poster:(_,d,S,T,A,M,l,p,x,g=0)=>i(t(`p${d}${S}`,()=>Ft(96,128,(a,r,R)=>{a.fillStyle=Tn,a.fillRect(0,0,r,R),a.fillStyle=Pr,a.fillRect(3,3,90,122),a.fillStyle=T,a.fillRect(9,10,78,68),a.fillStyle="#ffffff48";for(let c=0;c<8;c++)a.fillRect(13+c*8,13,3,3);Kr(a,_,24,22,3),a.fillStyle=Tn,a.font=`${Math.min(9,Math.floor(80/d.length))}px "Press Start 2P", monospace`,a.fillText(d,9,91),a.font="bold 9px monospace",a.fillText(S,9,106),a.fillStyle=T,a.fillRect(9,116,60,3),a.fillStyle=Tn,a.fillRect(75,115,11,5)})),A,M,l,p,x,g),panel:i}}function Hd(e){const n=In(512),t=Ft(1024,256,s=>{for(let S=0;S<256;S++){const T=Math.min(1,Math.max(0,(S-22)/116)),A=Math.round(T*45)/45;s.fillStyle=`rgb(${Math.round(61+178*A)},${Math.round(116+85*A)},${Math.round(152+10*A)})`,s.fillRect(0,S,1024,1)}const o=(S,T,A,M,l)=>{s.fillStyle=l;for(let p=0;p<M;p++){const x=(p+.5)/M*2-1,g=Math.round(A*Math.sqrt(Math.max(0,1-x*x))/2);s.fillRect(Math.round(S-g),Math.round(T+p),g*2,1)}},_=Math.round(Math.atan2(27,34)/(Math.PI*2)*1024),d=Math.round(Math.acos(22/Math.hypot(34,22,27))/Math.PI*256);for(let S=-13;S<=13;S++)for(let T=-25;T<=25;T++){const A=(T/25)**2+(S/13)**2;A>1||A>.32&&(T+S)%2||(s.fillStyle=`rgba(255,229,169,${.27*(1-A)})`,s.fillRect(_+T,d+S,1,1))}o(_,d-2,12,5,"#fff3c6");for(let S=0;S<25;S++){const T=n()*1024|0,A=92+(n()*25|0);s.fillStyle="#e6e4ce55",s.fillRect(T,A,4+(n()*30|0),1)}for(let S=0;S<14;S++){const T=S*79+n()*22|0,A=68+(n()*49|0),M=.58+n()*.85;for(let l=0;l<5;l++){const p=Math.round((l-2)*13*M),x=(27+n()*17)*M,g=(5+(2-Math.abs(2-l))*3+n()*3)*M,a=A-g,r=l===4?"#f4f0dc":"#fff4db";o(T+p,a+2,x,g,"#c4dad9"),o(T+p-1,a,x,g*.88,r)}s.fillStyle="#e8eada",s.fillRect(T-16*M|0,A,35*M|0,2)}s.fillStyle="#426470";for(let S=0;S<10;S++){const T=n()*1024|0,A=82+n()*27|0;s.fillRect(T,A,2,1),s.fillRect(T+2,A+1,2,1),s.fillRect(T+4,A,2,1)}}),i=new it(new Lo(105,32,16),new Ut({map:Jt(t),side:St,depthWrite:!1,fog:!1}));i.renderOrder=-100,e.add(i)}function Vd(e,n,t){const i={box:(T,A,M,l,p,x,g,a,r)=>n.box(T,A,M+ct,l,p,x,g,a,r)},s=In(250),o="#4a7968",_="#774f43";i.box("quiete",0,-.27,0,148,.34,148),i.box("piazza",0,-.106,0,48,.18,40),Gd(e,t);for(const T of[-1,1])i.box("ink",T*22.8,-.008,0,.1,.012,37.9,"#c2b495");for(const T of[-18.9,18.9])i.box("ink",0,-.008,T,45.65,.012,.1,"#c2b495");function d(T,A,M,l){i.box("stone",T,.16,A,M,.32,l),i.box("gravel",T,.34,A,M-.17,.07,l-.17),t.box(T,A,M,l,0,.7,"parterre");for(let p=0;p<Math.floor(M*l*4);p++){const x=T+(s()-.5)*(M-.3),g=A+(s()-.5)*(l-.27),a=.12+s()*.22;if(i.box("ink",x,.4+a/2,g,.12,a,.12,o),i.box("ink",x+.06,.4+a*.44,g,.18,.05,.095,"#68a276",.65),p%3!==1){const r=p%2?"#dd7157":"#ecd177";i.box("ink",x,.42+a,g,.21,.062,.105,r,.23),i.box("ink",x,.42+a,g,.1,.063,.21,r,.23),i.box("ink",x,.465+a,g,.08,.035,.08,"#ffdc80")}}}for(const T of[-1,1])d(T*9.4,-12.6,4.1,1.7);d(0,-15.9,5.9,1.5);function S(T,A,M=0){const l=(p,x,g,a,r,R,c)=>i.box("ink",T+Math.cos(M)*p+Math.sin(M)*g,x,A-Math.sin(M)*p+Math.cos(M)*g,a,r,R,c,M);for(const p of[-.8,.8])l(p,.23,0,.15,.45,.49,"#39494a");for(let p=0;p<3;p++)l(0,.51,p*.16-.16,2.15,.11,.13,_);l(0,.86,-.24,2.15,.3,.1,"#b77e52");for(const p of[-.83,.83])l(p,.65,-.23,.08,.65,.08,"#39494a");t.box(T,A,M?.62:2.2,M?2.2:.62,0,1,"panca")}S(7,-10.55),S(-8.7,-10.48)}const It="#395458",kd="#53817a";function zd(e,n,t,i){const s=(...c)=>n.box(...c);function o(c,h,C,P,L,V,v,m=1,w="inside"){const Y=L*pe,N=v?.38:.3,y=(k,X,q,re,ae,me=N,O=0,F="#ffffff")=>{if(q<=X||ae<=re)return;const $=(X+q)/2;c==="x"?s(k,$,Y+(re+ae)/2,h+O,q-X,ae-re,me,F):s(k,h+O,Y+(re+ae)/2,$,me,ae-re,q-X,F)},J=v&&["center","wing","flank"].includes(w),z=(k,X,q,re,ae=!1)=>{if(v){if(re<=q)return;const O=J&&!ae?.19:0;!L&&q<.78&&(y("baseStone",k,X,q,Math.min(.78,re),N+.095,m*.047),q===0&&y("baseStone",k,X,ct-.04,0,N+.095,m*.047));const F=L?q:Math.max(q,.78);re>F&&y("facade",k,X,F,re,N+O,m*O/2,w==="rear"?"#e8e5db":ae&&J?"#f3e9dc":"#ffffff");return}y("plaster",k,X,q,re);const me=Math.min(re,.73);q<me&&y(v?"stone":"ink",k,X,q,me,N+.026,0,v?"#ffffff":kd),q<=.82&&re>=.84&&y("trim",k,X,.79,.845,N+.05)};let ie=C;for(const k of V.sort((X,q)=>X.m-q.m)){const{m:X,w:q,door:re}=k,ae=X-q/2,me=X+q/2,O=re?0:v?L?.69:1.03:1.05,F=re?k.h:v?w==="rear"?3.22:3.63:3.25;if(z(ie,ae,0,pe),z(ae,me,0,O,!0),z(ae,me,F,pe,!0),ie=me,re){for(const $ of[ae,me])y("wood",$-.055,$+.055,0,F,N+.12);y("wood",ae-.11,me+.11,F,F+.14,N+.12),y("brass",ae,me,.006,.025,N+.18);continue}if(v){const $=-m*.045;y("glazing",ae+.035,me-.035,O+.045,F-.04,.022,$,"#97a5a8");const te=w==="rear"?"#68665e":"#4f5653";for(const xe of[ae+.03,me-.03])y("ink",xe-.033,xe+.033,O,F,.11,$,te);const fe=q>1.41?3:2;for(let xe=1;xe<fe;xe++){const Ee=ae+q*xe/fe;y("ink",Ee-.02,Ee+.02,O+.035,F-.035,.075,$,te)}for(const xe of[O+.035,F-.5,F-.035])y("ink",ae,me,xe-.029,xe+.029,.099,$,te);if(y("limestone",ae-.075,me+.075,O-.065,O+.018,N+.15,m*.027),v){const xe=m*.027;for(let Ee=0;Ee<3;Ee++){const Ce=ae+q*.22+Ee*.038;y("glint",Ce,Ce+.095,F-.38-Ee*.085,F-.34-Ee*.085,.009,xe,"#b1c4c9")}}if(J)for(const xe of[ae-.033,me+.033])y("limestone",xe-.028,xe+.028,O,F,.075,m*(N/2+.018),"#e9e0d3");continue}y("glass",ae+.06,me-.06,O+.08,F-.04,.026,-m*.025,"#89bec1");for(const $ of[ae+.04,me-.04,X])y("ink",$-.045,$+.045,O,F,.12,0,It);for(const $ of[O+.04,O+.85,F-.06])y("ink",ae,me,$-.04,$+.04,.14,0,It);y("trim",ae-.14,me+.14,O-.12,O+.035,N+.27,.04*m),y("trim",ae-.12,me+.12,F,F+.12,N+.12,.025*m);for(const $ of[ae-.045,me+.045])y("trim",$-.045,$+.045,O,F,.14,m*N/2)}z(ie,P,0,pe)}const _=t.doorStates[0];for(const c of[0,1]){for(const h of qo()){const P=(["center","wing"].includes(h.face)?Wn.front:h.face==="rear"?Wn.back:h.face==="return"?[]:Wn.side).filter(L=>L>h.lo&&L<h.hi).map(L=>({m:L,w:h.face==="center"?1.16:h.face==="wing"?1.5:1.65}));h.face==="center"&&P.push(c?{m:0,w:2.27}:{m:0,w:_.w,door:!0,h:_.h}),o(h.axis,h.plane,h.lo,h.hi,c,P,!0,h.normal,h.face)}for(const h of[-1,1]){const C=t.doorStates.find(P=>P.floor===c&&P.x===h*dt.core);o("z",C.x,dt.back,dt.front,c,[{m:C.z,w:C.w,door:!0,h:C.h}],!1,h,"inside")}}const d=(c,h,C,P,L,V,v,m)=>s(c,(h+C)/2,V,(P+L)/2,C-h,v,L-P,m),S=Ie.half+.12;for(const c of Ko){if(d("tile",c.a,c.b,dt.back,c.front,-.105,.21),c.kind==="wing")d("plaster",c.a,c.b,dt.back,c.front,pe-.11,.22);else{for(const[h,C]of[[c.a,-S],[S,c.b]])d("plaster",h,C,dt.back,c.front,pe-.11,.22);for(const[h,C]of[[dt.back,Ie.end],[Ie.start,c.front]])d("plaster",-S,S,h,C,pe-.11,.22)}for(const h of mi){const C=Math.max(c.a,h.xmin+.17),P=Math.min(c.b,h.xmax-.17);P>C&&d(["plank","tealTile","lavTile","tile"][h.number-1],C,P,dt.back+.19,c.front-.19,pe*h.floor+.004,.016)}d("plaster",c.a,c.b,dt.back,c.front,2*pe+.06,.18),d("roofMat",c.a,c.b,dt.back,c.front,2*pe+.2,.105)}for(const c of[-1,1]){const h=c*(dt.core+S)/2;s("tile",h,pe+.004,0,dt.core-S,.016,15.65);for(const C of[0,1])s("ink",c*3.05,pe*C+.024,0,.105,.022,15.65,"#ad7961")}for(const[c,h]of[[dt.back+.18,Ie.end],[Ie.start,dt.front-.18]])d("tile",-S,S,c,h,pe+.004,.016);Bd(e);const T=5.55,A=3,M=A+T;d("facade",-nt.centerHalf,nt.centerHalf,A,M,8.91,.76),d("ink",-nt.centerHalf-.07,nt.centerHalf+.07,A-.05,M+.075,9.3,.075,"#aaa79d");for(const c of[-1,1])n.prism("baseStone",nr(c,.04),ct-.04,.57),n.prism("limestone",nr(c),.57,nt.finTop,"#ffffff",2.85),s("limestone",c*(nt.finX+.09),9.13,8.87,1.47,.86,1.61);d("limestone",-1.53,1.53,7.97,9.32,4.45,.74),d("limestone",-1.54,1.54,7.97,9.36,8.63,.54),d("limestone",-1.54,1.54,8.97,9.34,4.85,.075);for(const[c,h]of[[-.64,["#336e57","#eee4cf","#b64d46"]],[.58,["#37476f","#404e7b","#37476f"]]]){s("ink",c,5.46,9.08,.04,1.2,.04,"#8f897a");for(let C=0;C<3;C++)s("ink",c+.075+C*.13,5.74-C*.028,9.075-C*.024,.135,.43,.029,h[C])}s("ink",0,3.29,8.224,2.48,.46,.096,"#574e4c"),i.plate("LICEO CLASSICO STATALE|· ALFREDO CASARDI",0,3.29,8.281,2.26,.385,0,"#e6dfca","#40424c"),d("baseStone",-Mt.half,Mt.half,7.99,Mt.topZ,(ct-.02)/2,-ct+.02);for(let c=0;c<Mt.steps;c++){const h=ct+(c+1)*-ct/Mt.steps,C=Mt.topZ+(Mt.steps-c)*Mt.run;d("baseStone",-Mt.half,Mt.half,C-Mt.run,C,(ct-.02+h)/2,h-ct+.02),d("limestone",-Mt.half,Mt.half,C-.075,C+.004,h+.004,.009,"#c6c0ae")}const l=(Ie.start+Ie.end)/2,p=(Ie.start-Ie.end)/Ie.steps;for(let c=0;c<Ie.steps;c++){const h=(c+1)*pe/Ie.steps,C=Ie.start-(c+.5)*p;s("stone",0,h/2,C,Ie.half*2,h,p+.002),s("trim",0,h+.008,C+.016,Ie.half*2+.025,.032,p+.02),s("ink",0,h+.03,C+p*.33,Ie.half*2-.04,.014,.062,c%6===0?"#806a59":"#aa8e72")}const x=new Lt({color:"#577671"}),g=(c,h,C=.075)=>{const P=new He(...c),L=new He(...h),V=new it(new Qt(C,L.distanceTo(P),C),x);V.position.copy(P).lerp(L,.5),V.quaternion.setFromUnitVectors(new He(0,1,0),L.sub(P).normalize()),e.add(V)};for(const c of[-1,1]){const h=c*(Ie.half+.07);g([h,.91,Ie.start],[h,pe+.91,Ie.end],.115),g([h,.5,Ie.start],[h,pe+.5,Ie.end]);for(let C=0;C<=12;C++){const P=C/12;s("ink",h,pe*P+.47,Ie.start-P*(Ie.start-Ie.end),.075,.9,.075,It)}s("ink",c*(Ie.half+.155),pe+.92,l,.09,.12,Ie.start-Ie.end+.2,It),s("ink",c*(Ie.half+.155),pe+.4,l,.06,.06,Ie.start-Ie.end+.1,It);for(let C=0;C<=8;C++)s("ink",c*(Ie.half+.155),pe+.46,Ie.start-C,.065,.92,.065,It)}s("ink",0,pe+.92,Ie.start+.06,Ie.half*2+.18,.12,.1,It);for(const c of[-1.25,-.6,0,.6,1.25])s("ink",c,pe+.46,Ie.start+.06,.07,.92,.07,It);const a=Dt.x,r=Dt.z;for(const[c,h]of[[Ie.half+.1,a-Dt.w/2],[a+Dt.w/2,dt.core]])s("plaster",(c+h)/2,pe/2,r,h-c,pe,.22);s("plaster",a,(pe+Dt.h)/2,r,Dt.w,pe-Dt.h,.22);for(const c of[-1,1])s("brass",a+c*(Dt.w/2+.035),1.29,r,.085,2.58,.34),s("ink",a+c*1.25,2.92,r+.13,.12,.32,.09,"#ffc052");s("ink",a,2.99,r+.14,2.68,.65,.15,"#123842");const R=Ft(256,64,c=>{c.fillStyle="#f8da91",c.fillRect(0,0,256,64),c.fillStyle="#243f49",c.fillRect(3,3,250,58),c.fillStyle="#f7a760";for(let h=-14;h<=14;h++){const C=Math.floor(Math.sqrt(213.16-h*h));c.fillRect(27-C,31+h,2*C+1,1)}c.fillStyle="#744439",c.fillRect(13,30,29,2),c.fillRect(26,17,2,29);for(let h=-12;h<=12;h++){const C=Math.round(4*Math.cos(h/12*Math.PI/2));c.fillRect(18+C,31+h,1,1),c.fillRect(36-C,31+h,1,1)}c.fillStyle="#ffe1a3",c.textAlign="left",c.textBaseline="middle",c.font='25px "Press Start 2P",monospace',c.fillText("PALESTRA",49,24),c.font='10px "Press Start 2P",monospace',c.fillText("· CAMPO DA BASKET",53,47)});i.panel(new Ut({map:Jt(R)}),a,2.99,r+.222,2.63,.63);for(let c=0;c<3;c++)s("brass",a,.017,r+.46+c*.25,.52-c*.1,.02,.063);i.plate("GALLERIA 01",0,pe+1.85,-7.79,3.1,.5),i.plate("ARRIVEDERCI",0,3.34,7.78,2.5,.39,Math.PI);for(const c of[-5.94,5.15])s("trim",0,2*pe-.16,c,8.74,.28,.3),s("ink",0,2*pe-.308,c,8.72,.035,.28,"#bc9b82");for(const c of[0,1])for(const h of[-6,0,5.6])s("ink",2.8,pe*(c+1)-.15,h,.55,.16,1.45,"#7c837e"),s("ink",2.8,pe*(c+1)-.25,h,.47,.04,1.32,"#fff3d4")}function Wd(e,n,t,i){const s=(...l)=>n.box(...l),o="#30364b";function _(l,p,x,g){const a=[[.1,0],[.19,.045],[.11,.14],[.26,.28],[.33,.46],[.32,.61],[.23,.7],[.105,.78],[.112,.9],[.17,.92],[.18,.965],[.11,.965]],r=Jt(Ft(48,32,c=>{c.fillStyle="#b96747",c.fillRect(0,0,48,32);for(const h of[3,5,12,22,26])c.fillStyle=h===12?"#e2b282":"#493c47",c.fillRect(0,h,48,1);for(let h=0;h<8;h++)c.fillStyle="#66423e",c.fillRect(h*6,15,4,1),c.fillRect(h*6,16,1,3),c.fillRect(h*6,19,4,1),c.fillRect(h*6+3,17,1,3)}),!0),R=new it(new Io(a.map(([c,h])=>new pt(c*g,h*g)),10),new Lt({map:r,flatShading:!0}));R.position.set(l,p,x),R.castShadow=R.receiveShadow=!0,e.add(R);for(const c of[-1,1]){const h=new yo([[.13,.86],[.34,.85],[.37,.7],[.28,.57]].map(([P,L])=>new He(l+P*g*c,p+L*g,x))),C=new it(new No(h,5,.032*g,4,!1),new Lt({color:"#a66049"}));e.add(C)}}_(-11.05,1.53,6.06,1.03),_(-6.7,1.53,6.06,.77);const d=new Uo;d.moveTo(0,0),d.lineTo(2.53,0),d.lineTo(2.53,.73),d.quadraticCurveTo(2.33,1.48,1.72,1.55),d.quadraticCurveTo(1.4,1.62,1.24,2.34),d.quadraticCurveTo(.8,2.75,.12,2.45),d.lineTo(0,2.29),d.closePath();const S=new Do(d,{depth:.075,curveSegments:5,bevelEnabled:!1});S.rotateX(-Math.PI/2);const T=new it(S,new Lt({color:"#414055"}));T.rotation.z=.29,T.position.set(-10.69,pe+1.18,-4.24),T.castShadow=!0,e.add(T),s("brass",-8.55,pe+1.48,-5,.055,.69,.055),s("ink",-9.35,pe+1.27,-4.19,.77,.39,.09,o);for(const l of[-.17,.17]){s("ink",-9.35+l,pe+1.3,-4.135,.31,.3,.025,"#ffedc2");for(let p=0;p<4;p++)s("ink",-9.35+l,pe+1.23+p*.046,-4.118,.22,.012,.009,o)}s("brass",-9.5,pe+.14,-4.1,.43,.09,.25);for(const l of[-.09,.07])s("brass",-9.5+l,pe+.32,-4.22,.04,.44,.045);const A=l=>Jt(Ft(144,68,p=>{const x=l==="voices"?"#4b837e":"#625a80";if(p.fillStyle=x,p.fillRect(0,0,144,68),p.fillStyle="#c7b9a0",p.fillRect(3,3,138,1),p.fillRect(3,64,138,1),l==="voices"){for(const[g,a,r]of[[18,19,0],[59,39,1],[106,16,2]])p.fillStyle=["#f3d199","#e3aa89","#b7cfac"][r],p.fillRect(g,a,17,15),p.fillRect(g+3,a-3,10,4),p.fillRect(g+5,a+15,4,3),p.fillStyle="#355f66",p.fillRect(g+3,a+5,10,2),p.fillRect(g+3,a+9,8,1);p.fillStyle="#efe2bf";for(let g=0;g<8;g++)p.fillRect(37+g*3,27+g,2,1),p.fillRect(79+g*3,38-g,2,1)}else{for(let g=0;g<5;g++)p.fillStyle="#c2b4c7",p.fillRect(10,21+5*g,123,1);for(let g=0;g<6;g++){const a=16+g*20,r=32+g%3*4;p.fillStyle="#ffdf99",p.fillRect(a,r,6,3),p.fillRect(a+5,r-13,2,15),p.fillRect(a+7,r-13,3,1)}}}));for(const[l,p,x,g,a]of[["voices",4.679,2.03,-3.65,Math.PI/2],["note",-4.679,pe+2.2,2.25,-Math.PI/2]])i.panel(new Ut({map:A(l)}),p,x,g,3.6,1.7,a);for(const l of[-1,1])for(const p of[-5.9,-1.4]){const x=l*4.287;i.poster(l<0?"book":"voices",l<0?"LESSICO":"VOCI","COLLEZIONE / 00",l<0?"#c98972":"#8cad9d",x,1.84,p,1.12,1.44,l<0?Math.PI/2:-Math.PI/2)}for(const[l,p,x,g,a]of[[-3.7,-12.4,"frame","STAMPA","#b5a3b7"],[4.4,-12.4,"book","CARTA","#8fae97"]])s("wood",l,ct+.8,p,.14,1.6,.14),s("stone",l,ct+.09,p,.68,.18,.5),s("ink",l,ct+1.65,p,.96,1.2,.13,o),i.poster(x,g,"GIARDINO / ARTE",a,l,ct+1.65,p-.071,.91,1.15,Math.PI),i.plate("EX LIBRIS",l,ct+1.65,p+.071,.88,.4),t.box(l,p,.96,.5,ct,ct+2.26,"cartello");const M=new Lt({color:"#68675e"});for(const l of[-1,1]){const p=new He(l*(Ie.half+.016),.1,Ie.start),x=new He(l*(Ie.half+.016),pe+.1,Ie.end),g=new it(new Qt(.19,x.distanceTo(p)+.1,.15),M);g.position.copy(p).lerp(x,.5),g.quaternion.setFromUnitVectors(new He(0,1,0),x.sub(p).normalize()),e.add(g)}}function Xd(e,n,t,i){const s=In(174),o="#374951",_="#f7e6bd",d="#a47758",S=(...l)=>e.box(...l);function T(l,p,x,g,a,r=d){S("ink",l,x+.76,p,g,.13,a,r);for(const R of[-1,1])for(const c of[-1,1])S("ink",l+R*(g/2-.1),x+.37,p+c*(a/2-.1),.09,.73,.09,o);n.box(l,p,g,a,x,x+.83,"tavolo")}function A(l,p,x,g){S("ink",l,x+.43,p,.56,.09,.55,g),S("ink",l,x+.72,p-.24,.52,.45,.075,g);for(const a of[-1,1])for(const r of[-1,1])S("ink",l+a*.2,x+.22,p+r*.2,.06,.43,.06,o);n.box(l,p,.55,.55,x,x+.96,"sedia")}function M(l,p,x,g,a=0){const r=Math.cos(a),R=Math.sin(a),c=(h,C,P,L,V,v,m,w)=>S(h,l+C*r+L*R,x+P,p-C*R+L*r,V,v,m,w,a);c("wood",0,1.02,0,g,2.04,.42);for(let h=0;h<4;h++){const C=.1+h*.48;c("ink",0,C+.2,.221,g-.12,.4,.045,"#514049");let P=-g/2+.13;for(let L=0;P<g/2-.18;L++){const V=.1+s()*.095,v=.22+s()*.15;c("ink",P+V/2,C+v/2,.26,V,v,.16,["#bb775c","#d7b77e","#6c9d91","#72718c","#a36658"][L%5]),P+=V+.039}c("trim",0,C-.018,.23,g,.065,.19)}n.box(l,p,a?.8:g,a?g:.8,x,x+2.04,"libreria")}M(-4.99,-4.82,0,4.55,-Math.PI/2);for(const l of[-10.65,-7.5])T(l,-3.6,0,1.52,.9),A(l,-4.42,0,"#805b4c"),S("ink",l+.18,.85,-3.6,.36,.045,.29,_);for(const l of[-11.05,-6.7])S("trim",l,.16,6.06,.71,.32,.71),S("stone",l,.83,6.06,.4,1.1,.4),S("trim",l,1.44,6.06,.68,.18,.68),n.box(l,6.06,.7,.7,0,1.6,"colonna");t.plate("ALFA / BETA|PAROLE IN VIAGGIO",-4.682,2.09,.23,3.4,1.15,-Math.PI/2,"#375f59","#fff0bd"),T(9,-4.35,0,3.3,1.3,"#c7976b");for(const l of[7.8,9,10.2])for(const p of[-5.29,-3.42])A(l,p,0,p<-4?"#477e77":"#a26350");for(const l of[8.15,9.8])S("ink",l,.85,-4.33,.34,.027,.28,_);t.poster("voices","DIALOGO","ASCOLTO / 02","#86b7a1",4.683,2.04,6.07,1.45,1.93,Math.PI/2),S("ink",-9.45,pe+.99,-4.8,2.6,.31,1.75,"#343749"),S("ink",-9.83,pe+1.01,-5.75,1.85,.3,.92,"#343749"),S("ink",-10.04,pe+1.02,-6.32,1.22,.3,.53,"#343749");for(const[l,p]of[[-10.48,-4.34],[-8.44,-4.34],[-9.96,-6.2]])S("wood",l,pe+.46,p,.16,.92,.16);for(let l=0;l<21;l++){let p=-10.62+l*.115;S("ink",p,pe+1.03,-3.82,.108,.08,.37,"#fff1ce"),[2,6].includes(l%7)||S("ink",p+.057,pe+1.09,-3.91,.066,.08,.2,"#29283a")}n.box(-9.45,-5.09,2.65,3.05,pe,pe+1.23,"piano"),T(-9.43,-2.83,pe,1.12,.58,"#805e65");for(const l of[-11.5,-9.6,-7.7]){S("ink",l,pe+.13,4.5,.53,.08,.54,o),S("ink",l,pe+.68,4.5,.078,1.16,.078,o),S("ink",l,pe+1.32,4.5,.78,.61,.09,"#766c70"),S("ink",l,pe+1.34,4.557,.57,.43,.031,_);for(let p=0;p<4;p++)S("ink",l,pe+1.22+p*.068,4.579,.44,.017,.009,o);n.box(l,4.5,.72,.53,pe,pe+1.65,"leggio")}for(const l of[-3.78,.04,3.86]){S("ink",dt.left+.3,pe+2.42,l,.16,1.41,.84,"#ac949e");for(let p=0;p<4;p++)S("ink",dt.left+.393,pe+2.42,l-.32+p*.21,.042,1.25,.055,"#877c90")}M(5,5.66,pe,2.8,Math.PI/2);for(const l of[7,11])T(l,4.95,pe,1.85,.84,"#b68e65");for(const l of[7,11])S("ink",l,pe+.846,4.95,.61,.023,.45,_),S("ink",l,pe+.861,4.95,.45,.018,.29,"#9f9888");for(const l of mi){const p=l.floor*pe,x=l.side<0?Math.PI/2:-Math.PI/2,g=l.side*4.5-l.side*.212,a=l.doorZ;t.plate(`${String(l.number).padStart(2,"0")}  ${l.short.toUpperCase()}`,g,p+2.89,a,2.65,.42,x,l.accent,_),t.poster(l.symbol,l.short.toUpperCase(),"OFFICINA / 0"+l.number,l.accent,l.side*4.5-l.side*.211,p+1.72,a+2.05,.94,1.23,x);const r=$o.find(R=>R.id===l.id);S("ink",r.x,p+.12,r.z,1.12,.24,.89,o),S("plaster",r.x,p+.64,r.z,.9,.84,.7),S("brass",r.x,p+1.13,r.z,1.13,.14,.89),S("ink",r.x,p+1.63,r.z,.88,.99,.1,o);for(const[R,c]of[[.056,0],[-.056,Math.PI]])t.poster(l.symbol,l.short.toUpperCase(),(l.id==="archivio"?"TAVOLA":"TIMBRO")+" / 0"+l.number,l.accent,r.x,p+1.63,r.z+R,.83,.93,c);n.box(r.x,r.z,1.13,.89,p,p+2.15,r.id),i(r.id,r.x,p+1.37,r.z,1.13,1.63,.91)}S("ink",0,.016,5.68,2.7,.027,2.48,"#547f78");for(const l of[-1,1])S("ink",l*1.22,.034,5.68,.07,.014,2.32,"#e8cc8d");t.plate("LIVELLO 01|MUSICA + ARCHIVIO",0,pe+.64,Ie.start+.125,2.37,.42,0,"#405861","#ffe6ab")}function Yd(e){const n=e.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");return!!(t&&/swiftshader|llvmpipe|software raster/i.test(n.getParameter(t.UNMASKED_RENDERER_WEBGL)))}function qd(e,n,t,i){var V,v,m,w,Y;const s=[],o=new Map,_=new Map,d=128,S=new He,T=new He,A=new We,M=n.position.clone().normalize(),l=new Xe,p=new Xe,x=new Xe,g=[];for(const N of[...e.children]){const y=N.material,J=N.geometry;if(!N.isMesh||i.has(N)||!N.visible||!y.visible||y.transparent||y.alphaTest||Array.isArray(y)||y.side===St||!y.isMeshBasicMaterial&&!y.isMeshLambertMaterial||!J.attributes.normal||!J.attributes.uv||N.renderOrder<0||((v=(V=y.map)==null?void 0:V.image)==null?void 0:v.naturalWidth)>256||!y.vertexColors&&((m=y.map)!=null&&m.isTexture)&&!y.map.image)continue;const z=y.map?y:null;o.has(z)||(o.set(z,s.length),s.push(z));const ie=o.get(z),k=((w=y.map)==null?void 0:w.wrapS)===Dr,X=y.color;N.updateMatrixWorld(!0),A.getNormalMatrix(N.matrixWorld);const q=J.attributes.position,re=J.attributes.uv,ae=J.attributes.normal,me=J.attributes.color,O=((Y=J.index)==null?void 0:Y.array)??Array.from({length:q.count},(fe,xe)=>xe),F=new Float32Array(q.count*3),$=new Float32Array(q.count*3);for(let fe=0;fe<q.count;fe++){if(S.fromBufferAttribute(q,fe).applyMatrix4(N.matrixWorld).toArray(F,3*fe),l.copy(X),me&&y.vertexColors&&l.multiply(x.fromBufferAttribute(me,fe)),y.isMeshLambertMaterial){T.fromBufferAttribute(ae,fe).applyNormalMatrix(A),p.copy(t.groundColor).lerp(t.color,(T.y+1)/2).multiplyScalar(t.intensity/Math.PI);const xe=Math.max(0,T.dot(M))*n.intensity/Math.PI;l.r*=p.r+n.color.r*xe,l.g*=p.g+n.color.g*xe,l.b*=p.b+n.color.b*xe}l.convertLinearToSRGB().toArray($,3*fe)}const te=new Map;for(let fe=0;fe<O.length;fe+=3){const xe=O[fe]*3,Ee=O[fe+1]*3,Ce=O[fe+2]*3,Fe=(F[xe]+F[Ee]+F[Ce])/3,we=(F[xe+2]+F[Ee+2]+F[Ce+2])/3,b=[Math.floor((Fe+4)/10),Math.floor((we+4)/10),y.side===vt?2:0].join("/");_.has(b)||_.set(b,{p:[],c:[],u:[],i:[],s:y.side===vt?2:0});const rt=_.get(b);let Be=te.get(b);Be||te.set(b,Be=new Map);for(let Ge=0;Ge<3;Ge++){const Me=O[fe+Ge];let qe=Be.get(Me);qe===void 0&&(qe=rt.p.length/3,Be.set(Me,qe),rt.p.push(...F.subarray(Me*3,Me*3+3)),rt.c.push(...$.subarray(Me*3,Me*3+3)),rt.u.push(re.getX(Me),re.getY(Me),k?ie:-(ie+1))),rt.i.push(qe)}}g.push(N)}const a=new hi(new Uint8Array(d*d*4*s.length),d,d,s.length),r=document.createElement("canvas");r.width=r.height=d;const R=r.getContext("2d",{willReadFrequently:!0}),c=[];a.minFilter=a.magFilter=qt,a.wrapS=a.wrapT=Ur,a.colorSpace=Wt;function h(){var N;for(let y=0;y<s.length;y++){const J=(N=s[y])==null?void 0:N.map;if(c[y]===J&&y in c)continue;const z=J==null?void 0:J.image;z&&(!z.width||!z.height)||(c[y]=J,R.setTransform(1,0,0,1,0,0),R.fillStyle="white",R.fillRect(0,0,d,d),R.imageSmoothingEnabled=!1,z&&(R.setTransform(1,0,0,-1,0,d),R.drawImage(z,0,0,d,d)),a.image.data.set(R.getImageData(0,0,d,d).data,y*d*d*4),a.needsUpdate=!0)}}h();const C=new $t,P=new Ot({glslVersion:si,uniforms:{tiles:{value:a},clipFromWorld:{value:C}},vertexShader:"uniform mat4 clipFromWorld;in vec3 pigment;in vec3 tile;out vec3 clr;out vec2 st;flat out float layer;void main(){clr=pigment;st=tile.xy;layer=tile.z;gl_Position=clipFromWorld*vec4(position,1.);}",fragmentShader:"precision highp sampler2DArray;uniform sampler2DArray tiles;in vec3 clr;in vec2 st;flat in float layer;out vec4 ink;void main(){vec2 p=layer<0.?clamp(st,vec2(.001),vec2(.999)):fract(st);float i=layer<0.?-1.-layer:layer;vec3 a=texture(tiles,vec3(p,i)).rgb*clr;ink=vec4(a,1.);}"}),L=P.clone();L.uniforms.tiles.value=a,L.uniforms.clipFromWorld.value=C,L.side=vt;for(const N of _.values()){const y=new _n;y.setAttribute("position",new Nt(N.p,3)),y.setAttribute("pigment",new Nt(N.c,3)),y.setAttribute("tile",new Nt(N.u,3)),y.setIndex(N.i),y.computeBoundingSphere(),e.add(new it(y,N.s?L:P))}for(const N of g)N.visible=!1;return{refresh:h,clip:C}}function Kd(e,n){const t=e==="palestra",i=new Xr,s=new li(i,n),o=fi(i),_=[];i.background=new Xe("#c4b69a"),i.add(new Yr(16772556,11319229,2.35));const d=new qr(16768949,1.45);d.position.set(-4,8,5),i.add(d);const S=(A,M,l,p,x,g,a)=>s.box("ink",A,M,l,p,x,g,a),T=(A,M,l,p,x,g,a)=>{const r=new it(new Qt(x,g,a),new Ut({visible:!1}));r.position.set(M,l,p),r.userData.id=A,i.add(r),_.push(r)};s.box(t?"plank":"tile",0,-.12,0,16,.24,12);for(const A of[-1,1]){S(A*8,2.9,0,.22,5.8,12.2,"#dbd3b9"),S(0,2.9,A*6,16,5.8,.2,"#eee1c1"),S(A*7.85,1.12,0,.12,.72,12,t?"#356765":"#bb6046");for(let M=-6;M<=6;M+=3)S(M,4.3,A*5.86,2.45,1.42,.1,"#497784"),S(M,4.35,A*5.78,.08,1.48,.1,"#fff0c6")}S(0,5.92,0,16,.17,12,"#eddbbc");for(let A=-4;A<=4;A+=2)S(0,5.61,A,16,.34,.21,"#5e5e59"),S(0,5.34,A,5.2,.08,.27,"#fff4b3");if(t){for(const M of[-1,1]){S(M*5.45,.019,0,.06,.032,10.3,"#fff4dc"),S(0,.019,M*5.13,10.9,.032,.06,"#fff4dc");for(let x=0;x<3;x++){const g=M*(6.05+x*.67);S(g,.21+x*.26,0,.68,.42+x*.52,8.2,"#536763"),S(g,.45+x*.52,0,.72,.1,8.3,"#c49466")}const l=M*4.88;S(0,2.95,l,2.25,1.3,.13,"#e6ddbd"),S(0,2.81,l-M*.08,1,.64,.05,"#7b3e2f"),S(0,2.84,l-M*.12,.83,.47,.04,"#f0dfbd"),S(0,3,l+M*.48,.15,.17,1,"#405655");const p=new it(new Oo(.38,.052,5,16),new Lt({color:"#ce532c"}));p.rotation.x=Math.PI/2,p.position.set(0,2.45,l-M*.5),i.add(p);for(let x=0;x<10;x++){const g=x*Math.PI/5;S(.31*Math.cos(g),2.28,l-M*.5+.31*Math.sin(g),.04,.36,.04,"#fff1cb")}for(const x of[-1,1])S(x*1.45,.022,M*3.69,.06,.035,2.8,"#fff0d5");S(0,.022,M*2.31,2.9,.035,.06,"#fff0d5")}S(0,.021,0,10.9,.035,.06,"#fff0d5");const A=new it(new Fo(1.14,1.2,28),new Ut({color:"#fff1d8",side:vt}));A.rotation.x=-Math.PI/2,A.position.y=.046,i.add(A),o.plate("8-BIT HOOPS|PREMI E AL FERRO",0,1.42,-5.76,3.5,.78),T("gioca-hoops",0,1.86,-4.62,2.26,2.32,1.2)}else{const A=Ft(216,88,(M,l,p)=>{M.fillStyle="#283746",M.fillRect(0,0,l,p);for(let x=0;x<29;x++)M.fillStyle=x%2?"#748e92":"#efd59b",M.fillRect(x*37%l,x*23%54,2,2);M.fillStyle="#f2a258",M.fillRect(137,17,30,22);for(let x=0;x<13;x++){const g=8+x*7%22;M.fillStyle=x%2?"#467568":"#65937d",M.fillRect(x*18,62-g,18,g)}M.fillStyle="#d17756",M.fillRect(0,62,l,26);for(const[x,g]of["book","voices","note"].entries())Kr(M,g,30+x*67,43,2)});o.panel(new Ut({map:Jt(A)}),0,2.35,-5.8,11.5,4.1),o.plate("IL QUARTO SEGNO|TIMBRO FUORI SERIE",0,.75,-5.56,3.5,.62),T("bonus",0,1.8,-5.65,8,3.2,.3)}return S(3,1.35,5.76,1.9,2.7,.14,"#32645f"),S(3,1.08,5.62,1.6,.09,.1,"#deb970"),o.plate("USCITA|ATRIO",3,1.9,5.65,1.36,.57,Math.PI),T("uscita-annesso",3,1.38,5.65,2,2.8,.22),s.finish(),i.updateMatrixWorld(!0),{scene:i,targets:_}}function $d(e){const n={antialias:!1,alpha:!1,powerPreference:"high-performance"},t=e.getContext("webgl2",n);if(!t)throw Error("WebGL 2 non disponibile");const i=new Fd({canvas:e,context:t,...n});return i.outputColorSpace=di,i.setPixelRatio(1),i.shadowMap.enabled=!0,i.shadowMap.type=Bo,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,i}function Jd(e,n,t=$d(e)){const i=Yd(t),s=i||devicePixelRatio>2||navigator.hardwareConcurrency<=4;t.shadowMap.enabled=!s;const o=new Xr;o.background=new Xe("#a3cdd1"),o.fog=new Go("#b9c9bf",34,81);const _=new dn(66,1,.055,155);_.rotation.order="YXZ";const d=new Yr(14478079,15125694,2.25);o.add(d);const S=new qr(16760707,2.25);S.position.set(-34,22,27),S.castShadow=!0,Object.assign(S.shadow.camera,{left:-25,right:25,top:24,bottom:-24,near:1,far:110}),S.shadow.camera.updateProjectionMatrix(),S.shadow.mapSize.set(1536,1536),S.shadow.normalBias=.029,S.shadow.bias=-15e-5,o.add(S);let T=0,A=null;const M=Ho(()=>{T++,A==null||A.refresh()}),l=new li(o,M),p=fi(o);Hd(o),Vd(o,l,n);const x=[],g=new Ut({visible:!1});function a(X,q,re,ae,me,O,F,$=o){const te=new it(new Qt(me,O,F),g);return te.position.set(q,re,ae),te.userData.id=X,$.add(te),x.push(te),te}zd(o,l,n,p),Xd(l,n,p,a),Wd(o,l,n,p),l.finish();const r=new Vo().load(Zo,()=>{T++});r.colorSpace=di,r.magFilter=qt,p.panel(new Lt({map:r}),4.684,pe+2.07,2.12,3.14,2.18,Math.PI/2),p.plate("ARCHIVIO / 1936",4.684,pe+.79,2.12,2.42,.3,Math.PI/2);const R=new Map;for(const X of n.doorStates){R.set(X.id,[]);for(const q of Qo(X)){const[re,ae]=Jo(q,0),me=new ko;me.position.set(re,q.floor*pe,ae),o.add(me);const O=new li(me,M),F=q.w,$=q.h,te=q.id==="d-fronte",fe=te?"#385e58":q.double?"#235f66":mi.find(Ce=>Ce.id===q.room).accent;if(te){O.box("gateWood",F/2,$/2,0,F-.032,$,.112,"#b6aba5");for(const Ce of[-1,1]){const Fe=Ce*.064;for(const we of[.255,.745])for(const[b,rt]of[[.29,.44],[.75,.35]])O.box("gateWood",F*we,$*b,Fe,F*.408,$*rt,.034,"#ede1d4"),O.box("gateWood",F*we,$*b,Fe+Ce*.019,F*.347,$*rt-.13,.016,"#cfbda7");O.box("ink",F*.5,$*.5,Fe+Ce*.023,.043,$*.92,.03,"#423d3b"),O.box("brass",F*.83,1.01,Fe+Ce*.061,.175,.057,.073)}for(const Ce of[-1,1])for(const Fe of[.43,.57]){O.box("brass",F*Fe,1.2,Ce*.145,.048,.42,.06);for(const we of[1.02,1.38])O.box("brass",F*Fe,we,Ce*.11,.075,.067,.095)}}else if(q.double){O.box("ink",F/2,$/2,0,F-.025,$,.105,fe);for(const Ce of[-1,1])O.box("ink",F/2,1.8,.06*Ce,F*.7,.59,.03,"#183946"),O.box("ink",F/2,1.8,.08*Ce,F*.61,.49,.026,"#99c9ca"),O.box("ink",F*.71,1.8,.1*Ce,.035,.49,.018,"#d4e1c5"),O.box("brass",F*.68,1.12,.11*Ce,F*.49,.075,.072),O.box("ink",F/2,.31,.06*Ce,F-.12,.34,.032,"#c18851")}else{O.box("ink",F/2,$/2,0,F-.035,$,.105,fe);for(const Ce of[-1,1]){const Fe=Ce*.066;O.box("ink",F/2,$*.73,Fe,F*.73,$*.3,.026,"#8cafac");for(let we=1;we<=2;we++)O.box("ink",F*(.13+we*.24),$*.73,Fe+Ce*.026,.048,$*.3,.025,"#4b6965");O.box("ink",F/2,$*.41,Fe,F*.72,$*.21,.036,te?"#527567":"#b7a085"),O.box("brass",F*.84,.99,Fe+Ce*.035,.22,.062,.056),O.box("ink",F/2,.14,Fe,F*.81,.14,.024,"#c99e65")}}O.finish(),me.traverse(Ce=>{Ce.castShadow=!1}),a(q.id,F/2,$/2,0,F,$,.18,me);const xe=new zo(new Wo(new Qt(F-.025,$,.15)),new Xo({color:16765801}));xe.position.set(F/2,$/2,0),xe.visible=!1,me.add(xe);const Ee=!te&&fi(me).plate("VISITATA",F/2,.85,.09,F*.72,.18,0,"#285549","#fff0cd");Ee&&(Ee.visible=!1),R.get(q.id).push({g:me,ring:xe,badge:Ee,leaf:q})}}a("scala",0,1.1,Ie.start-.28,Ie.half*1.9,1.9,.62);const c=p.plate("ATELIER|FUORI SERIE",2.5,1.43,-8.43,1.7,2.45,Math.PI,"#345d57","#ffe5a0");c.visible=!1,a("segreto-ingresso",2.5,1.42,-8.54,1.7,2.5,.16);const h=new Yo,C=new Map,P=()=>{const X=n.p.annex;return X?(C.has(X)||C.set(X,Kd(X,M)),C.get(X)):null};i&&(A=qd(o,S,d,new Set([c,...x])));let L=540;function V(X=e.clientWidth||900,q=e.clientHeight||560,re=L){L=re,_.aspect=X/q,_.updateProjectionMatrix();const ae=i?1/Math.max(1,Math.ceil(X/L),Math.ceil(q/(L*.74))):Math.min(1,L/Math.max(1,X),Math.round(L*.74)/Math.max(1,q));t.setSize(Math.max(1,Math.round(X*ae)),Math.max(1,Math.round(q*ae)),!1)}o.traverse(X=>{X.updateMatrix(),X.matrixAutoUpdate=!1}),o.updateMatrixWorld(!0),o.matrixWorldAutoUpdate=!1;let v=null;function m(X=null){X!==v&&(R.has(v)&&R.get(v).forEach(q=>q.ring.visible=!1),v=X,R.has(X)&&R.get(X).forEach(q=>q.ring.visible=!0))}function w(){for(const X of n.doorStates)for(const{g:q,leaf:re}of R.get(X.id)){const ae=re.base+re.swing*X.amount*Math.PI/2;q.rotation.y!==ae&&(q.rotation.y=ae,q.updateMatrix(),q.updateMatrixWorld(!0))}}function Y(){const X=n.p;_.position.set(X.x,X.y+jo,X.z),_.rotation.set(X.pitch,X.yaw,0,"YXZ"),_.updateMatrixWorld()}const N=new pt,y=[];function J(X=0,q=0){h.setFromCamera(N.set(X,q),_),h.far=3.35;const re=P();y.length=0;for(const ae of h.intersectObjects((re==null?void 0:re.targets)||x,!1,y)){const me=ae.object.userData.id;if(!(me==="segreto-ingresso"&&!c.visible)&&(re||n.sight(n.p.x,n.p.z,ae.point.x,ae.point.z,n.p.y,me)))return me}return null}function z(){var q;const X=((q=P())==null?void 0:q.scene)||o;X===o&&A&&A.clip.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),t.render(X,_)}function ie(X,q){_.position.set(...X),_.lookAt(...q),_.updateMatrixWorld(),z()}function k(){return{position:_.position.toArray(),rotation:_.rotation.toArray().slice(0,3),room:es(n.p).name,scale:L,triangles:t.info.render.triangles,drawCalls:t.info.render.calls,frames:t.info.render.frame,width:e.width,height:e.height}}return V(),w(),Y(),z(),{visited(X){for(const q of R.values())for(const{badge:re,leaf:ae}of q)re&&(re.visible=X.includes(ae.room))},renderer:t,soft:i,scene:o,cam:_,resize:V,sync:w,highlight:m,playerCamera:Y,pick:J,render:z,aim:ie,pose:k,canvas:e,unlock(X){c.visible=X},get assetVersion(){return T}}}export{$d as makeRenderer,Jd as makeWorld};
