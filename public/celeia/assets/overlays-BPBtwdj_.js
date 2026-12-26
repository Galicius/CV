var Fe=Object.defineProperty;var Ne=(i,e,t)=>e in i?Fe(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var j=(i,e,t)=>Ne(i,typeof e!="symbol"?e+"":e,t);import{S as he,f as te,b as qe,d as be,s as Ge,g as Ve,_ as He}from"./index-gypbVRi0.js";import{y as Xe,z as N,A as ue,E as V,J as Ye,q as ie,K as Pe,V as C,k as ne,L as Z,U as Te,a as me,O as J,i as ge,X as Y,Y as $e,p as X,b as Ke,F as ve,r as Qe,B as je,m as se,h as ee,G as xe,e as H,Z as Ze,c as Je,D as et}from"./three.module-BXI90Vaj.js";function we(i){const{canvas:e}=i;let t=!0;const n=e&&typeof IntersectionObserver<"u"?new IntersectionObserver(([s])=>{t=s.isIntersecting&&s.intersectionRatio>0,t&&i.requestRedraw()}):null;return e&&(n==null||n.observe(e)),{active:()=>{var s;return t&&!((s=globalThis.document)!=null&&s.hidden)},dispose:()=>n==null?void 0:n.disconnect()}}const Se=new ie,$=new C;class Ce extends Xe{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new N(e,3)),this.setAttribute("uv",new N(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new ue(t,6,1);return this.setAttribute("instanceStart",new V(n,3,0)),this.setAttribute("instanceEnd",new V(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new ue(t,6,1);return this.setAttribute("instanceColorStart",new V(n,3,0)),this.setAttribute("instanceColorEnd",new V(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ye(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ie);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Se.setFromBufferAttribute(t),this.boundingBox.union(Se))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pe),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($)),$.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}J.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new me(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Z.line={uniforms:Te.merge([J.common,J.fog,J.line]),vertexShader:`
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
		`};class Be extends ne{constructor(e){super({type:"LineMaterial",uniforms:Te.clone(Z.line.uniforms),vertexShader:Z.line.vertexShader,fragmentShader:Z.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const oe=new Y,_e=new C,Me=new C,U=new Y,P=new Y,R=new Y,re=new C,ae=new X,T=new $e,Ae=new C,K=new ie,Q=new Pe,W=new Y;let O,q;function ze(i,e,t){return W.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),W.multiplyScalar(1/W.w),W.x=q/t.width,W.y=q/t.height,W.applyMatrix4(i.projectionMatrixInverse),W.multiplyScalar(1/W.w),Math.abs(Math.max(W.x,W.y))}function tt(i,e){const t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let c=0,l=a;c<l;c++){T.start.fromBufferAttribute(s,c),T.end.fromBufferAttribute(r,c),T.applyMatrix4(t);const d=new C,o=new C;O.distanceSqToSegment(T.start,T.end,o,d),o.distanceTo(d)<q*.5&&e.push({point:o,pointOnLine:d,distance:O.origin.distanceTo(o),object:i,face:null,faceIndex:c,uv:null,uv1:null})}}function it(i,e,t){const n=e.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,c=i.geometry,l=c.attributes.instanceStart,d=c.attributes.instanceEnd,o=Math.min(c.instanceCount,l.count),h=-e.near;O.at(1,R),R.w=1,R.applyMatrix4(e.matrixWorldInverse),R.applyMatrix4(n),R.multiplyScalar(1/R.w),R.x*=r.x/2,R.y*=r.y/2,R.z=0,re.copy(R),ae.multiplyMatrices(e.matrixWorldInverse,a);for(let m=0,b=o;m<b;m++){if(U.fromBufferAttribute(l,m),P.fromBufferAttribute(d,m),U.w=1,P.w=1,U.applyMatrix4(ae),P.applyMatrix4(ae),U.z>h&&P.z>h)continue;if(U.z>h){const M=U.z-P.z,u=(U.z-h)/M;U.lerp(P,u)}else if(P.z>h){const M=P.z-U.z,u=(P.z-h)/M;P.lerp(U,u)}U.applyMatrix4(n),P.applyMatrix4(n),U.multiplyScalar(1/U.w),P.multiplyScalar(1/P.w),U.x*=r.x/2,U.y*=r.y/2,P.x*=r.x/2,P.y*=r.y/2,T.start.copy(U),T.start.z=0,T.end.copy(P),T.end.z=0;const S=T.closestPointToPointParameter(re,!0);T.at(S,Ae);const v=Ke.lerp(U.z,P.z,S),E=v>=-1&&v<=1,y=re.distanceTo(Ae)<q*.5;if(E&&y){T.start.fromBufferAttribute(l,m),T.end.fromBufferAttribute(d,m),T.start.applyMatrix4(a),T.end.applyMatrix4(a);const M=new C,u=new C;O.distanceSqToSegment(T.start,T.end,u,M),t.push({point:u,pointOnLine:M,distance:O.origin.distanceTo(u),object:i,face:null,faceIndex:m,uv:null,uv1:null})}}}class Le extends ge{constructor(e=new Ce,t=new Be({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let a=0,c=0,l=t.count;a<l;a++,c+=2)_e.fromBufferAttribute(t,a),Me.fromBufferAttribute(n,a),s[c]=c===0?0:s[c-1],s[c+1]=s[c]+_e.distanceTo(Me);const r=new ue(s,2,1);return e.setAttribute("instanceDistanceStart",new V(r,1,0)),e.setAttribute("instanceDistanceEnd",new V(r,1,1)),this}raycast(e,t){const n=this.material.worldUnits,s=e.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;O=e.ray;const a=this.matrixWorld,c=this.geometry,l=this.material;q=l.linewidth+r,c.boundingSphere===null&&c.computeBoundingSphere(),Q.copy(c.boundingSphere).applyMatrix4(a);let d;if(n)d=q*.5;else{const h=Math.max(s.near,Q.distanceToPoint(O.origin));d=ze(s,h,l.resolution)}if(Q.radius+=d,O.intersectsSphere(Q)===!1)return;c.boundingBox===null&&c.computeBoundingBox(),K.copy(c.boundingBox).applyMatrix4(a);let o;if(n)o=q*.5;else{const h=Math.max(s.near,K.distanceToPoint(O.origin));o=ze(s,h,l.resolution)}K.expandByScalar(o),O.intersectsBox(K)!==!1&&(n?tt(this,t):it(this,s,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(oe),this.material.uniforms.resolution.value.set(oe.z,oe.w))}}function Re(i,e,t){var n,s;return((s=(n=i.userData).heightAt)==null?void 0:s.call(n,e,t))??237}async function fe(i,e){const t=await fetch(i,{signal:e});if(!t.ok)throw new Error(`HTTP ${t.status} for ${i}`);return t.json()}function We(i,e){var r;const t=i.target,n=(r=t==null?void 0:t.getBoundingClientRect)==null?void 0:r.call(t);if(!(n!=null&&n.width)||!n.height)return null;const s=new Qe;return s.setFromCamera(new me((i.clientX-n.left)/n.width*2-1,1-(i.clientY-n.top)/n.height*2),e),s}const{easting:Ee,northing:De}=he;function nt(i){const[e,t,n,s]=i.bbox;return new ie(new C(e-Ee,200,De-s),new C(n-Ee,900,De-t))}class Oe{constructor(e,t,n,s){j(this,"loaded",new Map);j(this,"pending",new Map);j(this,"failed",new Map);j(this,"index");j(this,"nextCheck",0);this.url=e,this.decode=t,this.release=n,this.redraw=s}request(e,t,n){if(this.pending.has(e)||performance.now()<(this.failed.get(e)??0))return;const s=new AbortController;this.pending.set(e,s),fe(t,s.signal).then(r=>{s.signal.aborted||n(r)}).catch(r=>{s.signal.aborted||(this.failed.set(e,performance.now()+3e4),console.warn("Overlay unavailable",t,r))}).finally(()=>{this.pending.get(e)===s&&(this.pending.delete(e),this.nextCheck=0,this.redraw())})}update(e,t){if(performance.now()<this.nextCheck)return;if(this.nextCheck=performance.now()+180,!this.index){this.request("index",this.url,o=>{const{tiles:h,overviews:m}=o,b=new Map;for(const[w,S]of Object.entries({...m,2:h}))b.set(Number(w),S.map(v=>({tile:v,box:nt(v)})));this.index=b});return}const n=t==="low-memory",s=new ve().setFromProjectionMatrix(new X().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),r=e.getWorldDirection(new C);r.multiplyScalar((e.position.y-240)/Math.max(.1,-r.y)).add(e.position);const a=e.position.distanceTo(r),c=a>4e3?0:a>2e3?1:2,l=(this.index.get(c)??this.index.get(2)).filter(({box:o})=>s.intersectsBox(o)).sort((o,h)=>o.box.distanceToPoint(r)-h.box.distanceToPoint(r)).slice(0,n?c===0?12:10:28),d=new Set(l.map(({tile:o})=>o.key));for(const[o,h]of this.pending)d.has(o)||h.abort();for(const[o,h]of this.loaded)d.has(o)||(this.release(h.data),this.loaded.delete(o));for(const{tile:o}of l){if(this.pending.size>=(n?2:4))break;this.loaded.has(o.key)||this.request(o.key,o.url,h=>{this.loaded.set(o.key,{tile:o,data:this.decode(h,o)})})}}clear(){for(const e of this.pending.values())e.abort();this.pending.clear();for(const{data:e}of this.loaded.values())this.release(e);this.loaded.clear(),this.nextCheck=0}bytes(){let e=0;for(const{tile:t}of this.loaded.values())e+=t.bytes;return e}}function st(i,e,t,n,s){const r=[0];for(let o=3;o<e.length;o+=3)r.push(r.at(-1)+Math.hypot(e[o]-e[o-3],e[o+2]-e[o-1]));let a=0;for(const o of i)a=Math.imul(a^o.charCodeAt(0),16777619);const c=(a>>>0)/4294967296,l=n/3.6,d=t*r.at(-1)/(3600*l);return{xyz:e,distance:r,phase:c,speed:l,count:Math.min(24,Math.floor(d+c)),twoWay:!s,minor:t<100}}class ot{constructor(){j(this,"positions",new je(new Float32Array(3*1200),3));j(this,"frustum",new ve);j(this,"matrix",new X);j(this,"point",new C);j(this,"next",0);j(this,"lastTime",NaN);j(this,"lastQuality");j(this,"projection",new X);j(this,"object",new se(new ee().setAttribute("position",this.positions),new ne({depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`void main(){
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_PointSize=5.;
    }`,fragmentShader:`void main(){
      float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(mix(vec3(1.,.96,.79),vec3(.008,.04,.05),smoothstep(.20,.35,r)),1.-smoothstep(.35,.5,r));
      #include <colorspace_fragment>
    }`})));this.object.frustumCulled=!1,this.object.name="traffic-particles",this.object.renderOrder=25,this.object.geometry.setDrawRange(0,0),this.object.raycast=()=>{}}invalidate(){this.lastTime=NaN}update(e,t,n,s){const r=s==="low-memory",a=performance.now();if(a<this.next||(this.projection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),+n===this.lastTime&&s===this.lastQuality&&this.projection.equals(this.matrix)))return!1;this.matrix.copy(this.projection),this.lastTime=+n,this.lastQuality=s,this.next=a+(r?50:30);const c=t.position.y>1800,l=r?300:1200,d=+n/1e3;this.frustum.setFromProjectionMatrix(this.matrix);let o=0;e:for(const{data:h}of e)for(const m of h.tracks){if(!m.count||c&&m.minor)continue;const{distance:b,xyz:w,phase:S}=m,v=b.at(-1),E=c?Math.ceil(m.count/3):m.count;for(let y=0;y<E;y++){const M=m.twoWay&&(y+(S>.5?1:0))%2?-1:1,u=d*m.speed/v*M+S+y/E,p=(u-Math.floor(u))*v;let f=1;for(;b[f]<p;)f++;const D=b[f]-b[f-1];if(!D)continue;const x=f*3-3,A=w[x+3]-w[x],_=w[x+5]-w[x+2],g=(p-b[f-1])/D,z=m.twoWay?M*1.6/D:0;if(this.point.set(w[x]+A*g-_*z,w[x+1]+(w[x+4]-w[x+1])*g,w[x+2]+_*g+A*z),!!this.frustum.containsPoint(this.point)&&(this.positions.setXYZ(o++,this.point.x,this.point.y,this.point.z),o===l))break e}}return this.positions.needsUpdate=!0,this.object.geometry.setDrawRange(0,o),!0}dispose(){this.object.removeFromParent(),this.object.geometry.dispose(),this.object.material.dispose()}}const Ie=[5,3,2,2,5,16,43,73,65,46,46,47,51,59,68,79,72,61,45,33,26,21,0,9],rt=Ie.reduce((i,e)=>i+e,0),Ue=[.72,1.05,1.06,1.07,1.08,1.13,.89];function at(i){const e=te(i),t=e.slice(0,10),n=Number(e.slice(11,13));return{day:new Date(t+"T00:00Z").getUTCDay(),hour:n,ms:+i}}function ct(i,e){let t=1;const n=[];for(const o of i.restrictions??[])Date.parse(o.validFrom)<=e.ms&&e.ms<=Date.parse(o.validTo)&&(t=Math.min(o.factor,t),n.push(o.id));const s=Math.min(.12,i.night/Ue[4]),r=e.hour===22?s:(1-s)*Ie[e.hour]/rt,a=i.daily*r*Ue[e.day],c=Math.round(Math.min(a,i.lanes*1600)*t),l=t===0?0:Math.round(i.speed*Math.sqrt(t)/(1+.5*(a/(i.lanes*1600))**2)),d=t===0?4:c<100?0:c<500?1:c<1e3?2:3;return{flow:c,speed:l,category:d,capacity:t,limits:n}}function lt(i,e,t,n){return i==="crashes"?e.year===(n??Number(te(t).slice(0,4))):!(i.startsWith("planning-")&&!e.validFrom||typeof e.validFrom=="string"&&!(Date.parse(e.validFrom)<=+t)||typeof e.validTo=="string"&&!(+t<=Date.parse(e.validTo)))}function ce(i,e){const t=i.id==="traffic-flow"?at(e):null,n=i.id.startsWith("planning-")||i.id==="events"||i.id==="closures",s=i.id==="crashes",r=n||s?te(e):"";return{instant:e,traffic:t,year:Number(r.slice(0,4)),key:t?String(Math.floor(+e/36e5)):s?r.slice(0,4):r.slice(0,10)}}function dt(i,e,t){var a;if(!lt(i.id,e,t.instant,t.year))return null;if(t.traffic){const c=e,{flow:l,speed:d,category:o,capacity:h,limits:m}=ct(c,t.traffic);return{...e,color:i.legend.items[o].color,vehiclesHour:l,speedKmh:d,capacityPct:Math.round(h*100),restrictions:m.join(", "),epistemic:"simulated"}}if(e.color)return e;const n=i.legend.items;let s;if(i.id==="parking"||i.id==="parking-prices")s=(a=n.find(c=>String(e.ime_cone).startsWith(c.label)))==null?void 0:a.label;else if(i.id.startsWith("heating-"))s=e.name;else if(i.id.startsWith("planning-"))s=e.class;else return e;const r=n.find(c=>c.label===s)??n.find(c=>c.label==="Drugo");return r?{...e,color:r.color}:e}function ut(i,e){if(i==="bus-stops"){const t=e.name||e.timetableName;return{...e,name:t,stopName:t}}return i.startsWith("parking")?{...e,occupancy:"unavailable"}:i.startsWith("heating-")||i.includes("-demand-")?{...e,districtHeating:"unavailable"}:i==="crashes"&&e.partialYear?{...e,coverage:"Delno leto / Partial year · "+e.coverageEnd}:i==="traffic-flow"?{...e,note:"Simulacija · Simulated · DRSI / Promet.si"}:e}const{easting:ft,northing:pt}=he;function ke(i){for(const e of i.children)(e instanceof ge||e instanceof se)&&(e.geometry.dispose(),e.material.dispose());i.clear()}function le(i,e,t,n,s){var M;ke(i.group),i.key=s.key,i.tracks.length=0;const r=[],a=[],c=[],l=new H;i.revision=e.userData.terrainRevision;const d=[],o=[],h=[],m=[],b=[],w=[],S=[];function v([u,p],f){return[u-ft,Re(e,u,p)+f,pt-p]}for(const u of i.features){const p=dt(t,u.properties,s);if(!p)continue;const f=p===u.properties?u:{...u,properties:p},D=l.set(typeof p.color=="string"?p.color:((M=t.legend.items[0])==null?void 0:M.color)??"#f8ae43").toArray();if(f.type==="Point")o.push(...v(f.coordinates,4)),w.push(f),c.push(...D),m.push(t.id==="crashes"?Math.min(2.4,Math.sqrt(Number(p.count)||1)):p.name==="Vir toplote"?2.4:1);else if(f.type==="LineString"){let x=v(f.coordinates[0],1.8);const A=s.traffic?[...x]:null;for(let _=1;_<f.coordinates.length;_++){const g=v(f.coordinates[_],1.8);d.push(...x,...g),r.push(...D,...D),A==null||A.push(...g),b.push(f),x=g}A&&Number(p.speedKmh)>0&&i.tracks.push(st(f.id,A,Number(p.vehiclesHour),Number(p.speedKmh),!!p.oneway))}else if(f.type==="Polygon"){const x=f.coordinates.map(g=>g.map(([z,L])=>new me(z,L))),A=Ze.triangulateShape(x[0],x.slice(1)),_=x.flat().map(g=>v([g.x,g.y],1));for(const[g,z,L]of A)h.push(..._[g],..._[z],..._[L]),S.push(f),a.push(...D,...D,...D)}}const E=t.id==="hot-water",y=t.id==="celebus-routes"||E;if(d.length){const u=new Ce().setPositions(d).setColors(r),p=new Be({vertexColors:!0,linewidth:y||s.traffic?3.2:1.75,dashed:!!s.traffic,dashSize:[68,34,16][Number(n.key[0])]??16,gapSize:[24,12,6][Number(n.key[0])]??6,transparent:!0,opacity:y?.94:.68,depthWrite:!1,depthTest:!y&&!s.traffic}),f=new Le(u,p);s.traffic&&f.computeLineDistances(),f.userData={tile:n,features:b},f.renderOrder=20,i.group.add(f)}if(h.length){const u=new ee().setAttribute("position",new N(h,3));u.setAttribute("color",new N(a,3));const p=new Je({vertexColors:!0,side:et,transparent:!0,opacity:.53,depthWrite:!1}),f=new ge(u,p);f.userData={tile:n,features:S},f.renderOrder=10,i.group.add(f)}if(o.length){const u=new ee().setAttribute("position",new N(o,3));u.setAttribute("tint",new N(c,3)),u.setAttribute("weight",new N(m,1));const p=new ne({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{size:{value:t.id==="bus-stops"?13:t.id==="crashes"?28:t.id==="traffic-counters"?19:t.id==="ev-chargers"?18:t.id==="nextbike"?15:11},heat:{value:t.id==="crashes"},counter:{value:t.id==="traffic-counters"}},vertexShader:`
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
        }`}),f=new se(u,p);f.userData={tile:n,features:w},f.renderOrder=30,i.group.add(f)}}function At(i){let e,t,n,s,r,a=i.defaultVisible,c;const l=new xe,d=i.id==="traffic-flow"?new ot:null;d&&l.add(d.object);let o=ce(i,new Date(0)),h=-1/0;return l.name=i.id,{init(m,b){t=b,d&&(c=we(b)),n=m,n.add(l),e=new Oe(i.tileIndexUrl,(w,S)=>{var M;const{features:v}=w;if(!Array.isArray(v))throw new Error("Invalid vector tile");const E=d?v.flatMap(u=>Array.isArray(u.properties.restrictions)?u.properties.restrictions.flatMap(p=>[Date.parse(p.validFrom),Date.parse(p.validTo)+1]):[]):[],y={features:v,group:new xe,revision:-1,key:"",tracks:[],transitions:E};return le(y,n,i,S,o),(i.id==="parking"||i.id==="parking-prices")&&S.attributesUrl&&!((M=v[0])!=null&&M.properties.color)&&fe(S.attributesUrl).then(u=>{var p;if(y.group.parent){for(const f of v)f.properties.ime_cone=(p=u[f.id])==null?void 0:p.ime_cone;le(y,n,i,S,o),t.requestRedraw()}}).catch(()=>{}),d==null||d.invalidate(),l.add(y.group),y},w=>{d==null||d.invalidate(),l.remove(w.group),ke(w.group)},t.requestRedraw),r=b.onMemoryPressure(()=>e.clear()),s=b.registerPicker(i.id,async(w,{camera:S})=>{if(!a||!l.visible)return null;const v=We(w,S);if(!v)return null;v.params.Line2={threshold:5};const E=w.target.getBoundingClientRect(),y=Math.max(50,(v.ray.origin.y-235)/Math.max(.1,-v.ray.direction.y));v.params.Points.threshold=20*y/(S.projectionMatrix.elements[5]*E.height),l.traverse(g=>{g instanceof Le&&g.material.resolution.set(E.width,E.height)});const M=v.intersectObjects(l.children,!0);function u(g){var z;return((z=g.pointOnLine)==null?void 0:z.distanceTo(g.point))??g.distanceToRay??g.distance}const p=M.sort((g,z)=>u(g)-u(z))[0];if(!p)return null;const{tile:f,features:D}=p.object.userData,x=D[p.index??p.faceIndex??-1];if(!x)return null;const A=f.attributesUrl?await fe(f.attributesUrl).catch(()=>null):null,_={source:i.attribution.source,...x.properties,...A==null?void 0:A[x.id]};return{featureId:x.id,layerId:i.id,properties:ut(i.id,_),source:i.attribution,epistemic:_.epistemic??i.epistemic}})},setVisible(m){a=l.visible=m,m||(e==null||e.clear(),d==null||d.object.geometry.setDrawRange(0,0))},update(m,b){if(c&&!c.active())return;const w=a&&qe(i,m.instant);if(l.visible!==w&&t.requestRedraw(),l.visible=w,!l.visible)return;const S=+m.instant;Math.floor(h/6e4)!==Math.floor(S/6e4)&&(o=ce(i,m.instant)),e.update(b,t.getQuality());for(const{tile:v,data:E}of e.loaded.values()){const y=E.transitions.some(M=>h<M!=S<M);y&&(o=ce(i,m.instant)),(y||E.key!==o.key||E.revision!==n.userData.terrainRevision)&&(d==null||d.invalidate(),le(E,n,i,v,o),t.requestRedraw())}h=S,d!=null&&d.update(e.loaded.values(),b,m.instant,t.getQuality())&&t.requestRedraw()},trimMemory:()=>e==null?void 0:e.clear(),getMemoryEstimate:()=>((e==null?void 0:e.bytes())??0)*5,dispose(){s==null||s(),r==null||r(),e==null||e.clear(),c==null||c.dispose(),d==null||d.dispose(),l.removeFromParent()}}}const ht={city:new H("#f66356"),bus:new H("#ffb72b"),rail:new H("#44caff"),szBus:new H("#af98ff")},{easting:mt,northing:gt}=he,pe=192,de={sl:"Položaj po voznem redu, brez GPS",en:"Timetable position, not GPS"};function vt(i){const{legs:e,trips:t,paths:n}=i;if(!Array.isArray(e)||!Array.isArray(t)||!Array.isArray(n))throw new Error("Invalid transit tile");const s=n.map(a=>{const c=new Float32Array(a.length);for(let l=1;l<a.length;l++)c[l]=c[l-1]+Math.hypot(a[l][0]-a[l-1][0],a[l][1]-a[l-1][1]);return{path:a,distances:c}});if(!e.every(([a,c,l,d])=>{var o;return c>a&&t[l]&&((o=s[d])==null?void 0:o.path.length)}))throw new Error("Invalid timetable segment");const r=new Float64Array(e.length);for(let a=0;a<e.length;a++)r[a]=Math.max(a?r[a-1]:0,e[a][1]);return{legs:e,trips:t,lines:s,ends:r}}function wt(i,e){let t=0,n=i.length;for(;t<n;){const s=t+n>>>1;i[s]<=e?t=s+1:n=s}return t}function yt(i,e,t){const{path:n,distances:s}=i,r=e*s[s.length-1];if(!r)return t.set(n[0][0],0,n[0][1]);let a=1;for(;s[a]<r;)a++;const[c,l]=n[a-1],[d,o]=n[a],h=(r-s[a-1])/(s[a]-s[a-1]);return t.set(c+(d-c)*h,0,l+(o-l)*h)}function bt(){const i=new ee;for(const n of["position","tint"])i.setAttribute(n,new je(new Float32Array(3*pe),3));i.setDrawRange(0,0);const e=new ne({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),t=new se(i,e);return t.frustumCulled=!1,t.renderOrder=40,t.name="transit",t}function zt(){const i=bt(),{position:e,tint:t}=i.geometry.attributes,n=[];let s=0;const r=new C,a=new ve,c=new X;let l,d,o,h,m,b=[],w="",S="",v=-1,E=!1,y;function M(u){b=[],w=u,Ge(u).then(p=>{w!==u||E||(b=p,d.requestRedraw())}).catch(p=>console.warn("Transit calendar unavailable",p))}return{init(u,p){d=p,y=we(p),l=u,l.add(i),o=new Oe("/sim/transit/index.json",vt,()=>{},p.requestRedraw),m=p.onMemoryPressure(()=>o.clear()),h=p.registerPicker("transit",(f,{camera:D})=>{if(!i.visible||!s||!We(f,D))return null;const A=f.target.getBoundingClientRect();let _=14;const g=[];for(let B=0;B<s;B++){r.fromBufferAttribute(e,B).project(D);const F=Math.hypot(A.left+(1+r.x)*A.width/2-f.clientX,A.top+(1-r.y)*A.height/2-f.clientY);F<_-.1&&(g.length=0,_=F),F<=_+.1&&g.push(n[B])}const z=g[0];if(!z)return null;const[L,I,k,,G]=z.trip;return{featureId:z.base+"-"+L,layerId:"transit",epistemic:"scheduled",source:{source:be[k],license:"Public access. Verify reuse rights before redistribution.",url:k==="city"?"https://www.nomago.si/mestni-promet/celje/vozni-red":"https://dujpp.si/gtfs/dujpp-ijpp.zip"},properties:{name:I+" · "+G,tripId:L,mode:k,route:I,headsign:G,line:I,destination:G,...g.length>1?{departures:g.map(({trip:B})=>B[1]+" · "+B[4]).join(" / ")}:{},source:be[k],timestamp:S,positionLabel:de,position:de.sl+" / "+de.en}}})},setVisible(u){i.visible=u,u||(o==null||o.clear(),s=0,i.geometry.setDrawRange(0,0))},update(u,p){if(!i.visible||!y.active())return;const f=p,D=+u.instant/1e3;if(Math.floor(D)!==v){v=Math.floor(D),S=u.instant.toISOString();const _=te(u.instant).slice(0,10);_!==w&&M(_),u.playing||d.requestRedraw()}const x=d.getQuality(),A=x==="low-memory"?64:pe;s=0,b.length&&o.update(f,x),a.setFromProjectionMatrix(c.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse));e:for(const _ of b){const g=D-_.base;for(const{data:z}of o.loaded.values())for(let L=wt(z.ends,g);L<z.legs.length;L++){const I=z.legs[L],k=I[0];if(k>g)break;const G=I[1],B=z.trips[I[2]];if(G<=g||!_.services.has(B[3])||(yt(z.lines[I[3]],(g-k)/(G-k),r),r.set(r.x-mt,Re(l,r.x,r.z)+6,gt-r.z),!a.containsPoint(r)))continue;const F=ht[B[2]];e.setXYZ(s,r.x,r.y,r.z),t.setXYZ(s,F.r,F.g,F.b);const ye=n[s]??(n[s]={trip:B,base:_.base});if(ye.trip=B,ye.base=_.base,++s===A)break e}}e.needsUpdate=t.needsUpdate=!0,i.geometry.setDrawRange(0,s)},trimMemory:()=>o==null?void 0:o.clear(),getMemoryEstimate:()=>24*pe+4*((o==null?void 0:o.bytes())??0),dispose(){E=!0,y==null||y.dispose(),h==null||h(),m==null||m(),o==null||o.clear(),i.removeFromParent(),i.geometry.dispose(),i.material.dispose()}}}function xt(i){var s;if(!i)return null;const e=i.kind==="forecast",t=e&&(i.snow??0)>0,n=60*(i.rainMm??0)/i.intervalMinutes;return{windKmh:i.windKmh??0,fog:e&&((s=i.symbol)!=null&&s.endsWith("FG"))?.65:0,rain:t?0:Math.min(1,Math.sqrt(n/5)),snow:t?Math.min(1,Math.sqrt((i.snow??0)/2)):0}}function Et(){let i,e=!0,t,n=-1,s=0;function r(){var a,c;n=-1,s++,(c=i==null?void 0:(a=i.userData).setWeather)==null||c.call(a,null)}return{init(a,c){t=we(c),i=a},setVisible(a){e=a,e||r()},update({instant:a}){if(!e||!t.active())return;const c=Math.floor(+a/18e5);if(n===c)return;n=c;const l=++s;Ve(a).then(d=>{var o,h;l===s&&((h=(o=i.userData).setWeather)==null||h.call(o,xt(d)))})},dispose(){t==null||t.dispose(),r()}}}async function Dt(i,e="sl"){return(await He(async()=>{const{historyChart:t}=await import("./history-DoxqE4c1.js");return{historyChart:t}},[])).historyChart(i,e)}export{At as createTrafficLayer,zt as createTransitLayer,At as createVectorLayer,Et as createWeatherLayer,Dt as historyChart};
