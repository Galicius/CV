var ke=Object.defineProperty;var Ne=(i,e,t)=>e in i?ke(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var T=(i,e,t)=>Ne(i,typeof e!="symbol"?e+"":e,t);import{S as he,f as te,a as qe,p as be,s as Ge,g as Ve,_ as He}from"./index-DquRYXym.js";import{y as Xe,z as k,A as ue,E as V,J as Ye,q as ie,K as Pe,V as C,j as ne,L as Z,U as je,a as me,O as J,h as ge,X as Y,Y as $e,o as X,b as Ke,F as ve,r as Qe,g as Te,l as se,B as ee,G as xe,p as H,Z as Ze,c as Je,D as et}from"./three.module-C2zNkJh8.js";function we(i){const{canvas:e}=i;let t=!0;const n=e&&typeof IntersectionObserver<"u"?new IntersectionObserver(([s])=>{t=s.isIntersecting&&s.intersectionRatio>0,t&&i.requestRedraw()}):null;return e&&(n==null||n.observe(e)),{active:()=>{var s;return t&&!((s=globalThis.document)!=null&&s.hidden)},dispose:()=>n==null?void 0:n.disconnect()}}const Se=new ie,$=new C;class Ce extends Xe{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new k(e,3)),this.setAttribute("uv",new k(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new ue(t,6,1);return this.setAttribute("instanceStart",new V(n,3,0)),this.setAttribute("instanceEnd",new V(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new ue(t,6,1);return this.setAttribute("instanceColorStart",new V(n,3,0)),this.setAttribute("instanceColorEnd",new V(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ye(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ie);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Se.setFromBufferAttribute(t),this.boundingBox.union(Se))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pe),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($)),$.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}J.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new me(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Z.line={uniforms:je.merge([J.common,J.fog,J.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class Be extends ne{constructor(e){super({type:"LineMaterial",uniforms:je.clone(Z.line.uniforms),vertexShader:Z.line.vertexShader,fragmentShader:Z.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const oe=new Y,_e=new C,Me=new C,U=new Y,P=new Y,L=new Y,re=new C,ae=new X,j=new $e,Ae=new C,K=new ie,Q=new Pe,R=new Y;let W,N;function ze(i,e,t){return R.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),R.multiplyScalar(1/R.w),R.x=N/t.width,R.y=N/t.height,R.applyMatrix4(i.projectionMatrixInverse),R.multiplyScalar(1/R.w),Math.abs(Math.max(R.x,R.y))}function tt(i,e){const t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let c=0,l=a;c<l;c++){j.start.fromBufferAttribute(s,c),j.end.fromBufferAttribute(r,c),j.applyMatrix4(t);const d=new C,o=new C;W.distanceSqToSegment(j.start,j.end,o,d),o.distanceTo(d)<N*.5&&e.push({point:o,pointOnLine:d,distance:W.origin.distanceTo(o),object:i,face:null,faceIndex:c,uv:null,uv1:null})}}function it(i,e,t){const n=e.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,c=i.geometry,l=c.attributes.instanceStart,d=c.attributes.instanceEnd,o=Math.min(c.instanceCount,l.count),p=-e.near;W.at(1,L),L.w=1,L.applyMatrix4(e.matrixWorldInverse),L.applyMatrix4(n),L.multiplyScalar(1/L.w),L.x*=r.x/2,L.y*=r.y/2,L.z=0,re.copy(L),ae.multiplyMatrices(e.matrixWorldInverse,a);for(let h=0,x=o;h<x;h++){if(U.fromBufferAttribute(l,h),P.fromBufferAttribute(d,h),U.w=1,P.w=1,U.applyMatrix4(ae),P.applyMatrix4(ae),U.z>p&&P.z>p)continue;if(U.z>p){const m=U.z-P.z,f=(U.z-p)/m;U.lerp(P,f)}else if(P.z>p){const m=P.z-U.z,f=(P.z-p)/m;P.lerp(U,f)}U.applyMatrix4(n),P.applyMatrix4(n),U.multiplyScalar(1/U.w),P.multiplyScalar(1/P.w),U.x*=r.x/2,U.y*=r.y/2,P.x*=r.x/2,P.y*=r.y/2,j.start.copy(U),j.start.z=0,j.end.copy(P),j.end.z=0;const M=j.closestPointToPointParameter(re,!0);j.at(M,Ae);const g=Ke.lerp(U.z,P.z,M),A=g>=-1&&g<=1,S=re.distanceTo(Ae)<N*.5;if(A&&S){j.start.fromBufferAttribute(l,h),j.end.fromBufferAttribute(d,h),j.start.applyMatrix4(a),j.end.applyMatrix4(a);const m=new C,f=new C;W.distanceSqToSegment(j.start,j.end,f,m),t.push({point:f,pointOnLine:m,distance:W.origin.distanceTo(f),object:i,face:null,faceIndex:h,uv:null,uv1:null})}}}class Le extends ge{constructor(e=new Ce,t=new Be({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let a=0,c=0,l=t.count;a<l;a++,c+=2)_e.fromBufferAttribute(t,a),Me.fromBufferAttribute(n,a),s[c]=c===0?0:s[c-1],s[c+1]=s[c]+_e.distanceTo(Me);const r=new ue(s,2,1);return e.setAttribute("instanceDistanceStart",new V(r,1,0)),e.setAttribute("instanceDistanceEnd",new V(r,1,1)),this}raycast(e,t){const n=this.material.worldUnits,s=e.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;W=e.ray;const a=this.matrixWorld,c=this.geometry,l=this.material;N=l.linewidth+r,c.boundingSphere===null&&c.computeBoundingSphere(),Q.copy(c.boundingSphere).applyMatrix4(a);let d;if(n)d=N*.5;else{const p=Math.max(s.near,Q.distanceToPoint(W.origin));d=ze(s,p,l.resolution)}if(Q.radius+=d,W.intersectsSphere(Q)===!1)return;c.boundingBox===null&&c.computeBoundingBox(),K.copy(c.boundingBox).applyMatrix4(a);let o;if(n)o=N*.5;else{const p=Math.max(s.near,K.distanceToPoint(W.origin));o=ze(s,p,l.resolution)}K.expandByScalar(o),W.intersectsBox(K)!==!1&&(n?tt(this,t):it(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(oe),this.material.uniforms.resolution.value.set(oe.z,oe.w))}}function Re(i,e,t){var n,s;return((s=(n=i.userData).heightAt)==null?void 0:s.call(n,e,t))??237}async function fe(i,e){const t=await fetch(i,{signal:e});if(!t.ok)throw new Error(`HTTP ${t.status} for ${i}`);return t.json()}function We(i,e){var r;const t=i.target,n=(r=t==null?void 0:t.getBoundingClientRect)==null?void 0:r.call(t);if(!(n!=null&&n.width)||!n.height)return null;const s=new Qe;return s.setFromCamera(new me((i.clientX-n.left)/n.width*2-1,1-(i.clientY-n.top)/n.height*2),e),s}const{easting:Ee,northing:De}=he;function nt(i){const[e,t,n,s]=i.bbox;return new ie(new C(e-Ee,200,De-s),new C(n-Ee,900,De-t))}class Oe{constructor(e,t,n,s){T(this,"loaded",new Map);T(this,"pending",new Map);T(this,"failed",new Map);T(this,"index");T(this,"nextCheck",0);this.url=e,this.decode=t,this.release=n,this.redraw=s}request(e,t,n){if(this.pending.has(e)||performance.now()<(this.failed.get(e)??0))return;const s=new AbortController;this.pending.set(e,s),fe(t,s.signal).then(r=>{s.signal.aborted||n(r)}).catch(r=>{s.signal.aborted||(this.failed.set(e,performance.now()+3e4),console.warn("Overlay unavailable",t,r))}).finally(()=>{this.pending.get(e)===s&&(this.pending.delete(e),this.nextCheck=0,this.redraw())})}update(e,t){if(performance.now()<this.nextCheck)return;if(this.nextCheck=performance.now()+180,!this.index){this.request("index",this.url,o=>{const{tiles:p,overviews:h}=o,x=new Map;for(const[v,M]of Object.entries({...h,2:p}))x.set(Number(v),M.map(g=>({tile:g,box:nt(g)})));this.index=x});return}const n=t==="low-memory",s=new ve().setFromProjectionMatrix(new X().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),r=e.getWorldDirection(new C);r.multiplyScalar((e.position.y-240)/Math.max(.1,-r.y)).add(e.position);const a=e.position.distanceTo(r),c=a>4e3?0:a>2e3?1:2,l=(this.index.get(c)??this.index.get(2)).filter(({box:o})=>s.intersectsBox(o)).sort((o,p)=>o.box.distanceToPoint(r)-p.box.distanceToPoint(r)).slice(0,n?c===0?12:10:28),d=new Set(l.map(({tile:o})=>o.key));for(const[o,p]of this.pending)d.has(o)||p.abort();for(const[o,p]of this.loaded)d.has(o)||(this.release(p.data),this.loaded.delete(o));for(const{tile:o}of l){if(this.pending.size>=(n?2:4))break;this.loaded.has(o.key)||this.request(o.key,o.url,p=>{this.loaded.set(o.key,{tile:o,data:this.decode(p,o)})})}}clear(){for(const e of this.pending.values())e.abort();this.pending.clear();for(const{data:e}of this.loaded.values())this.release(e);this.loaded.clear(),this.nextCheck=0}bytes(){let e=0;for(const{tile:t}of this.loaded.values())e+=t.bytes;return e}}function st(i,e,t,n,s){const r=[0];for(let o=3;o<e.length;o+=3)r.push(r.at(-1)+Math.hypot(e[o]-e[o-3],e[o+2]-e[o-1]));let a=0;for(const o of i)a=Math.imul(a^o.charCodeAt(0),16777619);const c=(a>>>0)/4294967296,l=n/3.6,d=t*r.at(-1)/(3600*l);return{xyz:e,distance:r,phase:c,speed:l,count:Math.min(24,Math.floor(d+c)),twoWay:!s,minor:t<100}}class ot{constructor(){T(this,"positions",new Te(new Float32Array(3*1200),3));T(this,"frustum",new ve);T(this,"matrix",new X);T(this,"point",new C);T(this,"next",0);T(this,"lastTime",NaN);T(this,"lastQuality");T(this,"projection",new X);T(this,"object",new se(new ee().setAttribute("position",this.positions),new ne({depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`void main(){
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_PointSize=5.;
    }`,fragmentShader:`void main(){
      float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(mix(vec3(1.,.96,.79),vec3(.008,.04,.05),smoothstep(.20,.35,r)),1.-smoothstep(.35,.5,r));
      #include <colorspace_fragment>
    }`})));this.object.frustumCulled=!1,this.object.name="traffic-particles",this.object.renderOrder=25,this.object.geometry.setDrawRange(0,0),this.object.raycast=()=>{}}invalidate(){this.lastTime=NaN}update(e,t,n,s){const r=s==="low-memory",a=performance.now();if(a<this.next||(this.projection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),+n===this.lastTime&&s===this.lastQuality&&this.projection.equals(this.matrix)))return!1;this.matrix.copy(this.projection),this.lastTime=+n,this.lastQuality=s,this.next=a+(r?50:30);const c=t.position.y>1800,l=r?300:1200,d=+n/1e3;this.frustum.setFromProjectionMatrix(this.matrix);let o=0;e:for(const{data:p}of e)for(const h of p.tracks){if(!h.count||c&&h.minor)continue;const{distance:x,xyz:v,phase:M}=h,g=x.at(-1),A=c?Math.ceil(h.count/3):h.count;for(let S=0;S<A;S++){const m=h.twoWay&&(S+(M>.5?1:0))%2?-1:1,f=d*h.speed/g*m+M+S/A,u=(f-Math.floor(f))*g;let w=1;for(;x[w]<u;)w++;const D=x[w]-x[w-1];if(!D)continue;const _=w*3-3,z=v[_+3]-v[_],y=v[_+5]-v[_+2],b=(u-x[w-1])/D,E=h.twoWay?m*1.6/D:0;if(this.point.set(v[_]+z*b-y*E,v[_+1]+(v[_+4]-v[_+1])*b,v[_+2]+y*b+z*E),!!this.frustum.containsPoint(this.point)&&(this.positions.setXYZ(o++,this.point.x,this.point.y,this.point.z),o===l))break e}}return this.positions.needsUpdate=!0,this.object.geometry.setDrawRange(0,o),!0}dispose(){this.object.removeFromParent(),this.object.geometry.dispose(),this.object.material.dispose()}}const Ie=[5,3,2,2,5,16,43,73,65,46,46,47,51,59,68,79,72,61,45,33,26,21,0,9],rt=Ie.reduce((i,e)=>i+e,0),Ue=[.72,1.05,1.06,1.07,1.08,1.13,.89];function at(i){const e=te(i),t=e.slice(0,10),n=Number(e.slice(11,13));return{day:new Date(t+"T00:00Z").getUTCDay(),hour:n,ms:+i}}function ct(i,e){let t=1;const n=[];for(const o of i.restrictions??[])Date.parse(o.validFrom)<=e.ms&&e.ms<=Date.parse(o.validTo)&&(t=Math.min(o.factor,t),n.push(o.id));const s=Math.min(.12,i.night/Ue[4]),r=e.hour===22?s:(1-s)*Ie[e.hour]/rt,a=i.daily*r*Ue[e.day],c=Math.round(Math.min(a,i.lanes*1600)*t),l=t===0?0:Math.round(i.speed*Math.sqrt(t)/(1+.5*(a/(i.lanes*1600))**2)),d=t===0?4:c<100?0:c<500?1:c<1e3?2:3;return{flow:c,speed:l,category:d,capacity:t,limits:n}}function lt(i,e,t,n){return i==="crashes"?e.year===(n??Number(te(t).slice(0,4))):!(i.startsWith("planning-")&&!e.validFrom||typeof e.validFrom=="string"&&!(Date.parse(e.validFrom)<=+t)||typeof e.validTo=="string"&&!(+t<=Date.parse(e.validTo)))}function ce(i,e){const t=i.id==="traffic-flow"?at(e):null,n=i.id.startsWith("planning-")||i.id==="events"||i.id==="closures",s=i.id==="crashes",r=n||s?te(e):"";return{instant:e,traffic:t,year:Number(r.slice(0,4)),key:t?String(Math.floor(+e/36e5)):s?r.slice(0,4):r.slice(0,10)}}function dt(i,e,t){var a;if(!lt(i.id,e,t.instant,t.year))return null;if(t.traffic){const c=e,{flow:l,speed:d,category:o,capacity:p,limits:h}=ct(c,t.traffic);return{...e,color:i.legend.items[o].color,vehiclesHour:l,speedKmh:d,capacityPct:Math.round(p*100),restrictions:h.join(", "),epistemic:"simulated"}}if(e.color)return e;const n=i.legend.items;let s;if(i.id==="parking"||i.id==="parking-prices")s=(a=n.find(c=>String(e.ime_cone).startsWith(c.label)))==null?void 0:a.label;else if(i.id.startsWith("heating-"))s=e.name;else if(i.id.startsWith("planning-"))s=e.class;else return e;const r=n.find(c=>c.label===s)??n.find(c=>c.label==="Drugo");return r?{...e,color:r.color}:e}function ut(i,e){if(i==="bus-stops"){const t=e.name||e.timetableName;return{...e,name:t,stopName:t}}return i.startsWith("parking")?{...e,occupancy:"unavailable"}:i.startsWith("heating-")||i.includes("-demand-")?{...e,districtHeating:"unavailable"}:i==="crashes"&&e.partialYear?{...e,coverage:"Delno leto / Partial year · "+e.coverageEnd}:i==="traffic-flow"?{...e,note:"Simulacija · Simulated · DRSI / Promet.si"}:e}const{easting:ft,northing:pt}=he;function Fe(i){for(const e of i.children)(e instanceof ge||e instanceof se)&&(e.geometry.dispose(),e.material.dispose());i.clear()}function le(i,e,t,n,s){var S;Fe(i.group),i.key=s.key,i.tracks.length=0;const r=[],a=[],c=[],l=new H;i.revision=e.userData.terrainRevision;const d=[],o=[],p=[],h=[],x=[],v=[],M=[];function g([m,f],u){return[m-ft,Re(e,m,f)+u,pt-f]}for(const m of i.features){const f=dt(t,m.properties,s);if(!f)continue;const u=f===m.properties?m:{...m,properties:f},w=l.set(typeof f.color=="string"?f.color:((S=t.legend.items[0])==null?void 0:S.color)??"#f8ae43").toArray();if(u.type==="Point")o.push(...g(u.coordinates,4)),v.push(u),c.push(...w),h.push(t.id==="crashes"?Math.min(2.4,Math.sqrt(Number(f.count)||1)):1);else if(u.type==="LineString"){let D=g(u.coordinates[0],1.8);const _=s.traffic?[...D]:null;for(let z=1;z<u.coordinates.length;z++){const y=g(u.coordinates[z],1.8);d.push(...D,...y),r.push(...w,...w),_==null||_.push(...y),x.push(u),D=y}_&&Number(f.speedKmh)>0&&i.tracks.push(st(u.id,_,Number(f.vehiclesHour),Number(f.speedKmh),!!f.oneway))}else if(u.type==="Polygon"){const D=u.coordinates.map(y=>y.map(([b,E])=>new me(b,E))),_=Ze.triangulateShape(D[0],D.slice(1)),z=D.flat().map(y=>g([y.x,y.y],1));for(const[y,b,E]of _)p.push(...z[y],...z[b],...z[E]),M.push(u),a.push(...w,...w,...w)}}const A=t.id==="celebus-routes";if(d.length){const m=new Ce().setPositions(d).setColors(r),f=new Be({vertexColors:!0,linewidth:A||s.traffic?3.2:1.75,dashed:!!s.traffic,dashSize:[68,34,16][Number(n.key[0])]??16,gapSize:[24,12,6][Number(n.key[0])]??6,transparent:!0,opacity:A?.94:.68,depthWrite:!1,depthTest:!A&&!s.traffic}),u=new Le(m,f);s.traffic&&u.computeLineDistances(),u.userData={tile:n,features:x},u.renderOrder=20,i.group.add(u)}if(p.length){const m=new ee().setAttribute("position",new k(p,3));m.setAttribute("color",new k(a,3));const f=new Je({vertexColors:!0,side:et,transparent:!0,opacity:.53,depthWrite:!1}),u=new ge(m,f);u.userData={tile:n,features:M},u.renderOrder=10,i.group.add(u)}if(o.length){const m=new ee().setAttribute("position",new k(o,3));m.setAttribute("tint",new k(c,3)),m.setAttribute("weight",new k(h,1));const f=new ne({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{size:{value:t.id==="bus-stops"?13:t.id==="crashes"?28:t.id==="traffic-counters"?19:t.id==="nextbike"?15:11},heat:{value:t.id==="crashes"},counter:{value:t.id==="traffic-counters"}},vertexShader:`
        attribute vec3 tint;
        attribute float weight;
        varying vec3 shade;
        uniform float size;
        void main() {
          shade = tint;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
          gl_PointSize = size*weight;
        }`,fragmentShader:`
        varying vec3 shade;
        uniform bool heat;
        uniform bool counter;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          vec3 fill = mix(shade, vec3(1.), smoothstep(.24,.30,d));
          fill = mix(fill, vec3(.01,.04,.05), smoothstep(.37,.43,d));
          gl_FragColor = vec4(fill, 1.-smoothstep(.42,.50,d));
          if (counter) {
            vec2 p = abs(gl_PointCoord - 0.5);
            float edge = max(p.x,p.y);
            vec3 ink = vec3(.005,.025,.05);
            vec3 body = mix(shade, ink, smoothstep(.34,.40,edge));
            if (p.y < .18 && abs(p.x-.11) < .045) body = ink;
            gl_FragColor = vec4(body,1.-smoothstep(.42,.49,edge));
          }
          if (heat) gl_FragColor=vec4(mix(vec3(1.,.55,.09),shade,smoothstep(.04,.3,d)),.76*(1.-smoothstep(.06,.50,d)));
          #include <colorspace_fragment>
        }`}),u=new se(m,f);u.userData={tile:n,features:v},u.renderOrder=30,i.group.add(u)}}function At(i){let e,t,n,s,r,a=i.defaultVisible,c;const l=new xe,d=i.id==="traffic-flow"?new ot:null;d&&l.add(d.object);let o=ce(i,new Date(0)),p=-1/0;return l.name=i.id,{init(h,x){t=x,d&&(c=we(x)),n=h,n.add(l),e=new Oe(i.tileIndexUrl,(v,M)=>{var m;const{features:g}=v;if(!Array.isArray(g))throw new Error("Invalid vector tile");const A=d?g.flatMap(f=>Array.isArray(f.properties.restrictions)?f.properties.restrictions.flatMap(u=>[Date.parse(u.validFrom),Date.parse(u.validTo)+1]):[]):[],S={features:g,group:new xe,revision:-1,key:"",tracks:[],transitions:A};return le(S,n,i,M,o),(i.id==="parking"||i.id==="parking-prices")&&M.attributesUrl&&!((m=g[0])!=null&&m.properties.color)&&fe(M.attributesUrl).then(f=>{var u;if(S.group.parent){for(const w of g)w.properties.ime_cone=(u=f[w.id])==null?void 0:u.ime_cone;le(S,n,i,M,o),t.requestRedraw()}}).catch(()=>{}),d==null||d.invalidate(),l.add(S.group),S},v=>{d==null||d.invalidate(),l.remove(v.group),Fe(v.group)},t.requestRedraw),r=x.onMemoryPressure(()=>e.clear()),s=x.registerPicker(i.id,async(v,{camera:M})=>{if(!a||!l.visible)return null;const g=We(v,M);if(!g)return null;g.params.Line2={threshold:5};const A=v.target.getBoundingClientRect(),S=Math.max(50,(g.ray.origin.y-235)/Math.max(.1,-g.ray.direction.y));g.params.Points.threshold=20*S/(M.projectionMatrix.elements[5]*A.height),l.traverse(b=>{b instanceof Le&&b.material.resolution.set(A.width,A.height)});const m=g.intersectObjects(l.children,!0);function f(b){var E;return((E=b.pointOnLine)==null?void 0:E.distanceTo(b.point))??b.distanceToRay??b.distance}const u=m.sort((b,E)=>f(b)-f(E))[0];if(!u)return null;const{tile:w,features:D}=u.object.userData,_=D[u.index??u.faceIndex??-1];if(!_)return null;const z=w.attributesUrl?await fe(w.attributesUrl).catch(()=>null):null,y={source:i.attribution.source,..._.properties,...z==null?void 0:z[_.id]};return{featureId:_.id,layerId:i.id,properties:ut(i.id,y),source:i.attribution,epistemic:y.epistemic??i.epistemic}})},setVisible(h){a=l.visible=h,h||(e==null||e.clear(),d==null||d.object.geometry.setDrawRange(0,0))},update(h,x){if(c&&!c.active())return;const v=a&&qe(i,h.instant);if(l.visible!==v&&t.requestRedraw(),l.visible=v,!l.visible)return;const M=+h.instant;Math.floor(p/6e4)!==Math.floor(M/6e4)&&(o=ce(i,h.instant)),e.update(x,t.getQuality());for(const{tile:g,data:A}of e.loaded.values()){const S=A.transitions.some(m=>p<m!=M<m);S&&(o=ce(i,h.instant)),(S||A.key!==o.key||A.revision!==n.userData.terrainRevision)&&(d==null||d.invalidate(),le(A,n,i,g,o),t.requestRedraw())}p=M,d!=null&&d.update(e.loaded.values(),x,h.instant,t.getQuality())&&t.requestRedraw()},trimMemory:()=>e==null?void 0:e.clear(),getMemoryEstimate:()=>((e==null?void 0:e.bytes())??0)*5,dispose(){s==null||s(),r==null||r(),e==null||e.clear(),c==null||c.dispose(),d==null||d.dispose(),l.removeFromParent()}}}const ht={city:new H("#f66356"),bus:new H("#ffb72b"),rail:new H("#44caff"),szBus:new H("#af98ff")},{easting:mt,northing:gt}=he,pe=192,de={sl:"Položaj po voznem redu, brez GPS",en:"Timetable position, not GPS"};function vt(i){const{legs:e,trips:t,paths:n}=i;if(!Array.isArray(e)||!Array.isArray(t)||!Array.isArray(n))throw new Error("Invalid transit tile");const s=n.map(a=>{const c=new Float32Array(a.length);for(let l=1;l<a.length;l++)c[l]=c[l-1]+Math.hypot(a[l][0]-a[l-1][0],a[l][1]-a[l-1][1]);return{path:a,distances:c}});if(!e.every(([a,c,l,d])=>{var o;return c>a&&t[l]&&((o=s[d])==null?void 0:o.path.length)}))throw new Error("Invalid timetable segment");const r=new Float64Array(e.length);for(let a=0;a<e.length;a++)r[a]=Math.max(a?r[a-1]:0,e[a][1]);return{legs:e,trips:t,lines:s,ends:r}}function wt(i,e){let t=0,n=i.length;for(;t<n;){const s=t+n>>>1;i[s]<=e?t=s+1:n=s}return t}function yt(i,e,t){const{path:n,distances:s}=i,r=e*s[s.length-1];if(!r)return t.set(n[0][0],0,n[0][1]);let a=1;for(;s[a]<r;)a++;const[c,l]=n[a-1],[d,o]=n[a],p=(r-s[a-1])/(s[a]-s[a-1]);return t.set(c+(d-c)*p,0,l+(o-l)*p)}function bt(){const i=new ee;for(const n of["position","tint"])i.setAttribute(n,new Te(new Float32Array(3*pe),3));i.setDrawRange(0,0);const e=new ne({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      attribute vec3 tint;
      varying vec3 fill;
      void main() {
        fill = tint;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        gl_PointSize = 23.;
      }`,fragmentShader:`
      varying vec3 fill;
      void main() {
        vec2 p = abs(gl_PointCoord - .5);
        float r = length(p);
        vec3 ink = vec3(.005,.023,.04);
        vec3 col = mix(fill, vec3(1.), smoothstep(.34,.38,r));
        col = mix(col,ink,smoothstep(.41,.46,r));
        if (length(max(p-vec2(.11,.15),0.)) < .07) col=ink;
        if (p.x < .13 && gl_PointCoord.y > .34 && gl_PointCoord.y < .51) col = vec3(1.);
        if (length(vec2(p.x-.10,gl_PointCoord.y-.61)) < .04) col = vec3(1.);
        gl_FragColor = vec4(col,1.-smoothstep(.46,.5,r));
        #include <colorspace_fragment>
      }`}),t=new se(i,e);return t.frustumCulled=!1,t.renderOrder=40,t.name="transit",t}function zt(){const i=bt(),{position:e,tint:t}=i.geometry.attributes,n=[];let s=0;const r=new C,a=new ve,c=new X;let l,d,o,p,h,x=[],v="",M="",g=-1,A=!1,S;function m(f){x=[],v=f,Ge(f).then(u=>{v!==f||A||(x=u,d.requestRedraw())}).catch(u=>console.warn("Transit calendar unavailable",u))}return{init(f,u){d=u,S=we(u),l=f,l.add(i),o=new Oe("/sim/transit/index.json",vt,()=>{},u.requestRedraw),h=u.onMemoryPressure(()=>o.clear()),p=u.registerPicker("transit",(w,{camera:D})=>{if(!i.visible||!s||!We(w,D))return null;const z=w.target.getBoundingClientRect();let y=14;const b=[];for(let B=0;B<s;B++){r.fromBufferAttribute(e,B).project(D);const F=Math.hypot(z.left+(1+r.x)*z.width/2-w.clientX,z.top+(1-r.y)*z.height/2-w.clientY);F<y-.1&&(b.length=0,y=F),F<=y+.1&&b.push(n[B])}const E=b[0];if(!E)return null;const[q,O,I,,G]=E.trip;return{featureId:E.base+"-"+q,layerId:"transit",epistemic:"scheduled",source:{source:be[I],license:"Public access. Verify reuse rights before redistribution.",url:I==="city"?"https://www.nomago.si/mestni-promet/celje/vozni-red":"https://dujpp.si/gtfs/dujpp-ijpp.zip"},properties:{name:O+" · "+G,tripId:q,mode:I,route:O,headsign:G,line:O,destination:G,...b.length>1?{departures:b.map(({trip:B})=>B[1]+" · "+B[4]).join(" / ")}:{},source:be[I],timestamp:M,positionLabel:de,position:de.sl+" / "+de.en}}})},setVisible(f){i.visible=f,f||(o==null||o.clear(),s=0,i.geometry.setDrawRange(0,0))},update(f,u){if(!i.visible||!S.active())return;const w=u,D=+f.instant/1e3;if(Math.floor(D)!==g){g=Math.floor(D),M=f.instant.toISOString();const y=te(f.instant).slice(0,10);y!==v&&m(y),f.playing||d.requestRedraw()}const _=d.getQuality(),z=_==="low-memory"?64:pe;s=0,x.length&&o.update(w,_),a.setFromProjectionMatrix(c.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse));e:for(const y of x){const b=D-y.base;for(const{data:E}of o.loaded.values())for(let q=wt(E.ends,b);q<E.legs.length;q++){const O=E.legs[q],I=O[0];if(I>b)break;const G=O[1],B=E.trips[O[2]];if(G<=b||!y.services.has(B[3])||(yt(E.lines[O[3]],(b-I)/(G-I),r),r.set(r.x-mt,Re(l,r.x,r.z)+6,gt-r.z),!a.containsPoint(r)))continue;const F=ht[B[2]];e.setXYZ(s,r.x,r.y,r.z),t.setXYZ(s,F.r,F.g,F.b);const ye=n[s]??(n[s]={trip:B,base:y.base});if(ye.trip=B,ye.base=y.base,++s===z)break e}}e.needsUpdate=t.needsUpdate=!0,i.geometry.setDrawRange(0,s)},trimMemory:()=>o==null?void 0:o.clear(),getMemoryEstimate:()=>24*pe+4*((o==null?void 0:o.bytes())??0),dispose(){A=!0,S==null||S.dispose(),p==null||p(),h==null||h(),o==null||o.clear(),i.removeFromParent(),i.geometry.dispose(),i.material.dispose()}}}function xt(i){var s;if(!i)return null;const e=i.kind==="forecast",t=e&&(i.snow??0)>0,n=60*(i.rainMm??0)/i.intervalMinutes;return{windKmh:i.windKmh??0,fog:e&&((s=i.symbol)!=null&&s.endsWith("FG"))?.65:0,rain:t?0:Math.min(1,Math.sqrt(n/5)),snow:t?Math.min(1,Math.sqrt((i.snow??0)/2)):0}}function Et(){let i,e=!0,t,n=-1,s=0;function r(){var a,c;n=-1,s++,(c=i==null?void 0:(a=i.userData).setWeather)==null||c.call(a,null)}return{init(a,c){t=we(c),i=a},setVisible(a){e=a,e||r()},update({instant:a}){if(!e||!t.active())return;const c=Math.floor(+a/18e5);if(n===c)return;n=c;const l=++s;Ve(a).then(d=>{var o,p;l===s&&((p=(o=i.userData).setWeather)==null||p.call(o,xt(d)))})},dispose(){t==null||t.dispose(),r()}}}async function Dt(i,e="sl"){return(await He(async()=>{const{historyChart:t}=await import("./history-DoxqE4c1.js");return{historyChart:t}},[])).historyChart(i,e)}export{At as createTrafficLayer,zt as createTransitLayer,At as createVectorLayer,Et as createWeatherLayer,Dt as historyChart};
