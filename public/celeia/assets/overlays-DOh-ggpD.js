var Rt=Object.defineProperty;var Wt=(n,e,t)=>e in n?Rt(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var W=(n,e,t)=>Wt(n,typeof e!="symbol"?e+"":e,t);import{S as ot,f as Oe,b as It,l as Ot,d as ht,s as Ft,g as Nt,_ as Vt}from"./index-Dp16YH-h.js";import{y as qt,z as fe,A as Ke,E as we,J as Gt,q as Fe,K as it,V,k as ke,L as Le,U as jt,a as rt,O as Re,i as at,X as Ce,Y as Ht,p as be,b as Yt,F as ct,r as Zt,B as Ae,m as Be,h as Se,e as Me,Z as Qe,_ as lt,G as pt,$ as Xt,c as Et,D as $t,g as Kt,I as Qt,R as Jt}from"./three.module-CkEHOY_Y.js";function dt(n){const{canvas:e}=n;let t=!0;const s=e&&typeof IntersectionObserver<"u"?new IntersectionObserver(([o])=>{t=o.isIntersecting&&o.intersectionRatio>0,t&&n.requestRedraw()}):null;return e&&(s==null||s.observe(e)),{active:()=>{var o;return t&&!((o=globalThis.document)!=null&&o.hidden)},dispose:()=>s==null?void 0:s.disconnect()}}const mt=new Fe,Pe=new V;class ft extends qt{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],s=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(s),this.setAttribute("position",new fe(e,3)),this.setAttribute("uv",new fe(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,s=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),s.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const s=new Ke(t,6,1);return this.setAttribute("instanceStart",new we(s,3,0)),this.setAttribute("instanceEnd",new we(s,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const s=new Ke(t,6,1);return this.setAttribute("instanceColorStart",new we(s,3,0)),this.setAttribute("instanceColorEnd",new we(s,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Gt(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fe);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),mt.setFromBufferAttribute(t),this.boundingBox.union(mt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new it),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const s=this.boundingSphere.center;this.boundingBox.getCenter(s);let o=0;for(let d=0,i=e.count;d<i;d++)Pe.fromBufferAttribute(e,d),o=Math.max(o,s.distanceToSquared(Pe)),Pe.fromBufferAttribute(t,d),o=Math.max(o,s.distanceToSquared(Pe));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}Re.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new rt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Le.line={uniforms:jt.merge([Re.common,Re.fog,Re.line]),vertexShader:`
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
		`};class ut extends ke{constructor(e){super({type:"LineMaterial",uniforms:jt.clone(Le.line.uniforms),vertexShader:Le.line.vertexShader,fragmentShader:Le.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const qe=new Ce,gt=new V,yt=new V,Z=new Ce,X=new Ce,le=new Ce,Ge=new V,He=new be,$=new Ht,bt=new V,De=new Fe,Ue=new it,de=new Ce;let ue,ve;function vt(n,e,t){return de.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),de.multiplyScalar(1/de.w),de.x=ve/t.width,de.y=ve/t.height,de.applyMatrix4(n.projectionMatrixInverse),de.multiplyScalar(1/de.w),Math.abs(Math.max(de.x,de.y))}function en(n,e){const t=n.matrixWorld,s=n.geometry,o=s.attributes.instanceStart,d=s.attributes.instanceEnd,i=Math.min(s.instanceCount,o.count);for(let r=0,l=i;r<l;r++){$.start.fromBufferAttribute(o,r),$.end.fromBufferAttribute(d,r),$.applyMatrix4(t);const a=new V,c=new V;ue.distanceSqToSegment($.start,$.end,c,a),c.distanceTo(a)<ve*.5&&e.push({point:c,pointOnLine:a,distance:ue.origin.distanceTo(c),object:n,face:null,faceIndex:r,uv:null,uv1:null})}}function tn(n,e,t){const s=e.projectionMatrix,d=n.material.resolution,i=n.matrixWorld,r=n.geometry,l=r.attributes.instanceStart,a=r.attributes.instanceEnd,c=Math.min(r.instanceCount,l.count),p=-e.near;ue.at(1,le),le.w=1,le.applyMatrix4(e.matrixWorldInverse),le.applyMatrix4(s),le.multiplyScalar(1/le.w),le.x*=d.x/2,le.y*=d.y/2,le.z=0,Ge.copy(le),He.multiplyMatrices(e.matrixWorldInverse,i);for(let b=0,x=c;b<x;b++){if(Z.fromBufferAttribute(l,b),X.fromBufferAttribute(a,b),Z.w=1,X.w=1,Z.applyMatrix4(He),X.applyMatrix4(He),Z.z>p&&X.z>p)continue;if(Z.z>p){const S=Z.z-X.z,A=(Z.z-p)/S;Z.lerp(X,A)}else if(X.z>p){const S=X.z-Z.z,A=(X.z-p)/S;X.lerp(Z,A)}Z.applyMatrix4(s),X.applyMatrix4(s),Z.multiplyScalar(1/Z.w),X.multiplyScalar(1/X.w),Z.x*=d.x/2,Z.y*=d.y/2,X.x*=d.x/2,X.y*=d.y/2,$.start.copy(Z),$.start.z=0,$.end.copy(X),$.end.z=0;const f=$.closestPointToPointParameter(Ge,!0);$.at(f,bt);const u=Yt.lerp(Z.z,X.z,f),m=u>=-1&&u<=1,g=Ge.distanceTo(bt)<ve*.5;if(m&&g){$.start.fromBufferAttribute(l,b),$.end.fromBufferAttribute(a,b),$.start.applyMatrix4(i),$.end.applyMatrix4(i);const S=new V,A=new V;ue.distanceSqToSegment($.start,$.end,A,S),t.push({point:A,pointOnLine:S,distance:ue.origin.distanceTo(A),object:n,face:null,faceIndex:b,uv:null,uv1:null})}}}class Ne extends at{constructor(e=new ft,t=new ut({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,s=e.attributes.instanceEnd,o=new Float32Array(2*t.count);for(let i=0,r=0,l=t.count;i<l;i++,r+=2)gt.fromBufferAttribute(t,i),yt.fromBufferAttribute(s,i),o[r]=r===0?0:o[r-1],o[r+1]=o[r]+gt.distanceTo(yt);const d=new Ke(o,2,1);return e.setAttribute("instanceDistanceStart",new we(d,1,0)),e.setAttribute("instanceDistanceEnd",new we(d,1,1)),this}raycast(e,t){const s=this.material.worldUnits,o=e.camera;o===null&&!s&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const d=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ue=e.ray;const i=this.matrixWorld,r=this.geometry,l=this.material;ve=l.linewidth+d,r.boundingSphere===null&&r.computeBoundingSphere(),Ue.copy(r.boundingSphere).applyMatrix4(i);let a;if(s)a=ve*.5;else{const p=Math.max(o.near,Ue.distanceToPoint(ue.origin));a=vt(o,p,l.resolution)}if(Ue.radius+=a,ue.intersectsSphere(Ue)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),De.copy(r.boundingBox).applyMatrix4(i);let c;if(s)c=ve*.5;else{const p=Math.max(o.near,De.distanceToPoint(ue.origin));c=vt(o,p,l.resolution)}De.expandByScalar(c),ue.intersectsBox(De)!==!1&&(s?en(this,t):tn(this,o,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(qe),this.material.uniforms.resolution.value.set(qe.z,qe.w))}}function xe(n,e,t){var s,o;return((o=(s=n.userData).heightAt)==null?void 0:o.call(s,e,t))??237}async function Je(n,e){const t=await fetch(n,{signal:e});if(!t.ok)throw new Error(`HTTP ${t.status} for ${n}`);return t.json()}function kt(n,e){var d;const t=n.target,s=(d=t==null?void 0:t.getBoundingClientRect)==null?void 0:d.call(t);if(!(s!=null&&s.width)||!s.height)return null;const o=new Zt;return o.setFromCamera(new rt((n.clientX-s.left)/s.width*2-1,1-(n.clientY-s.top)/s.height*2),e),o}const{easting:wt,northing:xt}=ot;function nn(n){const[e,t,s,o]=n.bbox;return new Fe(new V(e-wt,200,xt-o),new V(s-wt,900,xt-t))}class Ct{constructor(e,t,s,o){W(this,"loaded",new Map);W(this,"pending",new Map);W(this,"failed",new Map);W(this,"index");W(this,"nextCheck",0);this.url=e,this.decode=t,this.release=s,this.redraw=o}request(e,t,s){if(this.pending.has(e)||performance.now()<(this.failed.get(e)??0))return;const o=new AbortController;this.pending.set(e,o),Je(t,o.signal).then(d=>{o.signal.aborted||s(d)}).catch(d=>{o.signal.aborted||(this.failed.set(e,performance.now()+3e4),console.warn("Overlay unavailable",t,d))}).finally(()=>{this.pending.get(e)===o&&(this.pending.delete(e),this.nextCheck=0,this.redraw())})}update(e,t){if(performance.now()<this.nextCheck)return;if(this.nextCheck=performance.now()+180,!this.index){this.request("index",this.url,c=>{const{tiles:p,overviews:b}=c,x=new Map;for(const[h,f]of Object.entries({...b,2:p}))x.set(Number(h),f.map(u=>({tile:u,box:nn(u)})));this.index=x});return}const s=t==="low-memory",o=new ct().setFromProjectionMatrix(new be().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),d=e.getWorldDirection(new V);d.multiplyScalar((e.position.y-240)/Math.max(.1,-d.y)).add(e.position);const i=e.position.distanceTo(d),r=i>4e3?0:i>2e3?1:2,l=(this.index.get(r)??this.index.get(2)).filter(({box:c})=>o.intersectsBox(c)).sort((c,p)=>c.box.distanceToPoint(d)-p.box.distanceToPoint(d)).slice(0,s?r===0?12:10:28),a=new Set(l.map(({tile:c})=>c.key));for(const[c,p]of this.pending)a.has(c)||p.abort();for(const[c,p]of this.loaded)a.has(c)||(this.release(p.data),this.loaded.delete(c));for(const{tile:c}of l){if(this.pending.size>=(s?2:4))break;this.loaded.has(c.key)||this.request(c.key,c.url,p=>{this.loaded.set(c.key,{tile:c,data:this.decode(p,c)})})}}clear(){for(const e of this.pending.values())e.abort();this.pending.clear();for(const{data:e}of this.loaded.values())this.release(e);this.loaded.clear(),this.nextCheck=0}bytes(){let e=0;for(const{tile:t}of this.loaded.values())e+=t.bytes;return e}}function sn(n,e,t,s,o){const d=[0];for(let c=3;c<e.length;c+=3)d.push(d.at(-1)+Math.hypot(e[c]-e[c-3],e[c+2]-e[c-1]));let i=0;for(const c of n)i=Math.imul(i^c.charCodeAt(0),16777619);const r=(i>>>0)/4294967296,l=s/3.6,a=t*d.at(-1)/(3600*l);return{xyz:e,distance:d,phase:r,speed:l,count:Math.min(24,Math.floor(a+r)),twoWay:!o,minor:t<100}}class on{constructor(){W(this,"positions",new Ae(new Float32Array(3*1200),3));W(this,"frustum",new ct);W(this,"matrix",new be);W(this,"point",new V);W(this,"next",0);W(this,"lastTime",NaN);W(this,"lastQuality");W(this,"projection",new be);W(this,"object",new Be(new Se().setAttribute("position",this.positions),new ke({depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:`void main(){
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_PointSize=5.;
    }`,fragmentShader:`void main(){
      float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(mix(vec3(1.,.96,.79),vec3(.008,.04,.05),smoothstep(.20,.35,r)),1.-smoothstep(.35,.5,r));
      #include <colorspace_fragment>
    }`})));this.object.frustumCulled=!1,this.object.name="traffic-particles",this.object.renderOrder=25,this.object.geometry.setDrawRange(0,0),this.object.raycast=()=>{}}invalidate(){this.lastTime=NaN}update(e,t,s,o){const d=o==="low-memory",i=performance.now();if(i<this.next||(this.projection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),+s===this.lastTime&&o===this.lastQuality&&this.projection.equals(this.matrix)))return!1;this.matrix.copy(this.projection),this.lastTime=+s,this.lastQuality=o,this.next=i+(d?50:30);const r=t.position.y>1800,l=d?300:1200,a=+s/1e3;this.frustum.setFromProjectionMatrix(this.matrix);let c=0;e:for(const{data:p}of e)for(const b of p.tracks){if(!b.count||r&&b.minor)continue;const{distance:x,xyz:h,phase:f}=b,u=x.at(-1),m=r?Math.ceil(b.count/3):b.count;for(let g=0;g<m;g++){const S=b.twoWay&&(g+(f>.5?1:0))%2?-1:1,A=a*b.speed/u*S+f+g/m,N=(A-Math.floor(A))*u;let D=1;for(;x[D]<N;)D++;const P=x[D]-x[D-1];if(!P)continue;const L=D*3-3,O=h[L+3]-h[L],M=h[L+5]-h[L+2],y=(N-x[D-1])/P,v=b.twoWay?S*1.6/P:0;if(this.point.set(h[L]+O*y-M*v,h[L+1]+(h[L+4]-h[L+1])*y,h[L+2]+M*y+O*v),!!this.frustum.containsPoint(this.point)&&(this.positions.setXYZ(c++,this.point.x,this.point.y,this.point.z),c===l))break e}}return this.positions.needsUpdate=!0,this.object.geometry.setDrawRange(0,c),!0}dispose(){this.object.removeFromParent(),this.object.geometry.dispose(),this.object.material.dispose()}}const Bt=[5,3,2,2,5,16,43,73,65,46,46,47,51,59,68,79,72,61,45,33,26,21,0,9],rn=Bt.reduce((n,e)=>n+e,0),St=[.72,1.05,1.06,1.07,1.08,1.13,.89];function an(n){const e=Oe(n),t=e.slice(0,10),s=Number(e.slice(11,13));return{day:new Date(t+"T00:00Z").getUTCDay(),hour:s,ms:+n}}function cn(n,e){let t=1;const s=[];for(const c of n.restrictions??[])Date.parse(c.validFrom)<=e.ms&&e.ms<=Date.parse(c.validTo)&&(t=Math.min(c.factor,t),s.push(c.id));const o=Math.min(.12,n.night/St[4]),d=e.hour===22?o:(1-o)*Bt[e.hour]/rn,i=n.daily*d*St[e.day],r=Math.round(Math.min(i,n.lanes*1600)*t),l=t===0?0:Math.round(n.speed*Math.sqrt(t)/(1+.5*(i/(n.lanes*1600))**2)),a=t===0?4:r<100?0:r<500?1:r<1e3?2:3;return{flow:r,speed:l,category:a,capacity:t,limits:s}}function ln(n,e,t,s){return n==="crashes"?e.year===(s??Number(Oe(t).slice(0,4))):!(n.startsWith("planning-")&&!e.validFrom||typeof e.validFrom=="string"&&!(Date.parse(e.validFrom)<=+t)||typeof e.validTo=="string"&&!(+t<=Date.parse(e.validTo)))}function Ye(n,e){const t=n.id==="traffic-flow"?an(e):null,s=n.id.startsWith("planning-")||n.id==="events"||n.id==="closures",o=n.id==="crashes",d=s||o?Oe(e):"";return{instant:e,traffic:t,year:Number(d.slice(0,4)),key:t?String(Math.floor(+e/36e5)):o?d.slice(0,4):d.slice(0,10)}}function dn(n,e,t){var i;if(!ln(n.id,e,t.instant,t.year))return null;if(t.traffic){const r=e,{flow:l,speed:a,category:c,capacity:p,limits:b}=cn(r,t.traffic);return{...e,color:n.legend.items[c].color,vehiclesHour:l,speedKmh:a,capacityPct:Math.round(p*100),restrictions:b.join(", "),epistemic:"simulated"}}if(e.color)return e;const s=n.legend.items;let o;if(n.id==="parking"||n.id==="parking-prices")o=(i=s.find(r=>String(e.ime_cone).startsWith(r.label)))==null?void 0:i.label;else if(n.id.startsWith("heating-"))o=e.name;else if(n.id.startsWith("planning-"))o=e.class;else return e;const d=s.find(r=>r.label===o)??s.find(r=>r.label==="Drugo");return d?{...e,color:d.color}:e}function fn(n,e){if(n==="bus-stops"){const t=e.name||e.timetableName;return{...e,name:t,stopName:t}}return n.startsWith("parking")?{...e,occupancy:"unavailable"}:n.startsWith("heating-")||n.includes("-demand-")?{...e,districtHeating:"unavailable"}:n==="crashes"&&e.partialYear?{...e,coverage:"Delno leto / Partial year: "+e.coverageEnd}:n==="traffic-flow"?{...e,note:"Simulacija po štetjih DRSI / Simulated from DRSI counts"}:e}const Mt=72,zt=(n,e)=>n+e*65536;function un(n,e){return(e?11:9)+3*Math.min(1,n/5e3)}function hn(n,e){const t=n.members.length,s=(e+4)/Math.sin(Math.PI/t);for(let o=0;o<t;o++){const d=2*Math.PI*o/t;n.members[o].x=n.x+s*Math.cos(d),n.members[o].y=n.y+s*Math.sin(d)}}class _t{constructor(){W(this,"buckets",new Map);W(this,"pool",[]);W(this,"votes",new Map);W(this,"visible",[])}layout(e){var s,o;for(const d of this.buckets.values())d.length=0;this.visible.length=0;let t=0;for(const d of e){if(!d.radius)continue;const i=(s=this.pool)[o=t++]??(s[o]={members:[],x:0,y:0,radius:0,color:""});for(i.members.length=0,i.members.push(d),i.x=d.x,i.y=d.y,i.radius=d.radius;;){const r=Math.floor(i.x/Mt),l=Math.floor(i.y/Mt);let a=1/0,c=-1,p;for(let f=r-1;f<=r+1;f++)for(let u=l-1;u<=l+1;u++){const m=this.buckets.get(zt(f,u));if(m)for(let g=0;g<m.length;g++){const S=m[g],A=(S.x-i.x)**2+(S.y-i.y)**2,N=d.previous&&d.previous===S.members[0].previous;A<a&&A<(i.radius+S.radius+(N?5:2))**2&&(a=A,p=m,c=g)}}if(!p){const f=zt(r,l);let u=this.buckets.get(f);u||this.buckets.set(f,u=[]),u.push(i);break}const b=p[c];p[c]=p[p.length-1],p.pop();const x=i.members.length+b.members.length,h=b.members.length/x;if(i.x+=(b.x-i.x)*h,i.y+=(b.y-i.y)*h,i.members.length<b.members.length){const f=i.members;i.members=b.members,b.members=f}for(const f of b.members)i.members.push(f);b.members.length=0,i.radius=Math.min(32,16+Math.log2(x)*2)}}for(let d=0;d<t;d++){const i=this.pool[d];if(!i.members.length)continue;this.visible.push(i),this.votes.clear();let r=0;for(const l of i.members){l.previous=i.members[0];const a=(this.votes.get(l.color)??0)+1;this.votes.set(l.color,a),a>r&&(r=a,i.color=l.color)}}return this.visible}}const We=" 0123456789AB";function pn(){if(typeof document>"u")return null;const n=document.createElement("canvas");n.width=We.length*40,n.height=64;const e=n.getContext("2d");e.textAlign="center",e.textBaseline="middle",e.font="bold 60px Arial, sans-serif";for(let s=1;s<We.length;s++)e.fillText(We[s],s*40+20,34,36);const t=new lt(n);return t.flipY=!1,t}class Pt{constructor(e,t=!1){W(this,"screen");W(this,"ink");W(this,"tint",new Me);W(this,"texture",pn());W(this,"object");this.screen=new Ae(new Float32Array(e*4),4).setUsage(Qe),this.ink=new Ae(new Float32Array(e*4),4).setUsage(Qe);const s=new Se().setAttribute("position",new Ae(new Float32Array(e*3),3)).setAttribute("screenCircle",this.screen).setAttribute("ink",this.ink);this.object=new Be(s,new ke({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{atlas:{value:this.texture},dpr:{value:1},corner:{value:t?.3:1}},vertexShader:`
        attribute vec4 screenCircle, ink;
        varying vec4 fill;
        varying vec2 label;
        uniform float dpr;
        void main() {
          fill = ink;
          label = screenCircle.zw;
          gl_Position = vec4(screenCircle.xy, 0., 1.);
          if (label.x == 0.) gl_Position.x = 2.;
          gl_PointSize = label.x * dpr;
        }`,fragmentShader:`
        uniform sampler2D atlas;
        uniform float dpr, corner;
        varying vec4 fill;
        varying vec2 label;
        void main() {
          vec2 p = (gl_PointCoord - .5) * label.x;
          float bend = label.x * .5 * corner;
          float edge = bend - length(max(abs(p) - label.x * .5 + bend, 0.));
          vec3 dark = vec3(.003,.009,.02);
          vec3 color = mix(dark, vec3(1.), smoothstep(1.4,2.4,edge));
          color = mix(color, fill.rgb, smoothstep(3.4,4.4,edge));
          if (label.y > 0.) {
            float pitch = min(13., (label.x - 10.) / label.y);
            float slot = p.x / pitch + label.y * .5;
            float y = p.y / (pitch * 1.6) + .5;
            if (slot >= 0. && slot < label.y && y >= 0. && y < 1.) {
              float glyph = mod(floor(fill.a / exp2(4. * floor(slot))), 16.);
              float alpha = textureLod(atlas, vec2((glyph + fract(slot)) / 13., y), log2(40. / (pitch * dpr))).a;
              float luminance = dot(fill.rgb, vec3(.2126,.7152,.0722));
              color = mix(color, luminance > .18 ? vec3(0.) : vec3(1.), alpha);
            }
          }
          gl_FragColor = vec4(color, smoothstep(0.,1.,edge));
          #include <colorspace_fragment>
        }`})),this.object.frustumCulled=!1,this.object.renderOrder=30,this.object.raycast=()=>{},this.object.onBeforeRender=o=>{this.object.material.uniforms.dpr.value=o.getPixelRatio()}}begin(){this.screen.array.fill(0)}put(e,t,s,o,d,i=""){let r=0;for(let p=i.length-1;p>=0;p--)r=r*16+We.indexOf(i[p]);const{r:l,g:a,b:c}=this.tint.set(d);this.ink.setXYZW(e,l,a,c,r),this.screen.setXYZW(e,t.x*2/s-1,1-t.y*2/o,t.radius*2,i.length)}end(e){this.screen.needsUpdate=this.ink.needsUpdate=!0,this.object.geometry.setDrawRange(0,e)}dispose(){var e;this.object.removeFromParent(),this.object.geometry.dispose(),this.object.material.dispose(),(e=this.texture)==null||e.dispose()}}function mn(n,e,t){let s=0,o=0,d=0;for(let i=1;i<n.length;i++)s+=Math.max(0,t-(n[i]-n[i-1])*e),o+=s,n[i]===0&&(d=s);return d-o/n.length}function gn(n){const e=new Map,t=[];function s(l,a){const c=l+"/"+a.x+"/"+a.z;let p=e.get(c);return p||(p={world:a,screen:new V,dx:0,dy:0,degree:0},e.set(c,p)),p}const o=new Set;for(const l of n)for(let a=1;a<l.path.length;a++){const c=s(l.route,l.path[a-1]),p=s(l.route,l.path[a]);if(c===p)continue;const b=c.world.x+"/"+c.world.z,x=p.world.x+"/"+p.world.z,h=l.route+"/"+(b<x?b+"/"+x:x+"/"+b);o.has(h)||(o.add(h),t.push({a:c,b:p,line:l,lanes:[0]}))}const d=new Map,i=new Set,r=[...t].sort((l,a)=>a.a.world.distanceToSquared(a.b.world)-l.a.world.distanceToSquared(l.b.world));for(const l of r){const{a:{world:a},b:{world:c},line:p}=l,b=c.x-a.x,x=c.z-a.z,h=Math.hypot(b,x),f=(a.x+c.x)/2,u=(a.z+c.z)/2;d.clear();let m=!1;for(const g of t){if(g===l)continue;const S=g.a.world,A=g.b.world;if(f<Math.min(S.x,A.x)-85||f>Math.max(S.x,A.x)+85||u<Math.min(S.z,A.z)-85||u>Math.max(S.z,A.z)+85)continue;const N=A.x-S.x,D=A.z-S.z,P=b*N+x*D;if(Math.abs(P)<.96*h*Math.hypot(N,D))continue;const L=((f-S.x)*b+(u-S.z)*x)/P;if(L<0||L>1)continue;const O=((S.z+L*D-u)*b-(S.x+L*N-f)*x)/h;if(Math.abs(O)>85)continue;const M=g.line.route;if(M===p.route){Math.abs(O)<2&&i.has(g)&&Math.min(L,1-L)*Math.abs(P)>=.48*h*h&&(m=!0);continue}const y=M>p.route?1:-Math.sign(P);Math.abs(O)<Math.abs(d.get(M)??1/0)&&d.set(M,Math.abs(O)<.01?y*.01:O)}m||(l.lanes.push(...d.values()),l.lanes.sort((g,S)=>g-S),l.a.degree++,l.b.degree++,i.add(l))}return{segments:t.filter(l=>i.has(l)),nodes:[...e.values()]}}class yn{constructor(e,t){W(this,"nodes");W(this,"segments");W(this,"geometry");W(this,"labels",new Pt(128,!0));W(this,"badges",[]);W(this,"count",0);W(this,"normal",new V);W(this,"world",new V);W(this,"stroke");W(this,"casing");W(this,"rim");const{nodes:s,segments:o}=gn(t);this.nodes=s,this.segments=o;const d=[],i=new Me;for(const{line:l}of o)i.set(l.color).toArray(d,d.length),i.toArray(d,d.length);this.geometry=new ft().setPositions(new Float32Array(o.length*6)).setColors(d);const r=(l,a)=>{const c=new Ne(this.geometry,new ut({color:a??16777215,vertexColors:a===void 0,depthTest:!1,depthWrite:!1,transparent:!0,fog:!1}));return c.frustumCulled=!1,c.renderOrder=l,c.raycast=()=>{},e.add(c),c};this.casing=r(20,529701),this.rim=r(21,16777215),this.stroke=r(22),this.stroke.userData.features=o.map(l=>l.line.feature),this.labels.object.renderOrder=32,e.add(this.labels.object)}update(e,t,s,o){this.stroke.material.linewidth=o,this.casing.material.linewidth=o+5,this.rim.material.linewidth=o+2;for(const r of this.nodes){const l=r.screen.copy(r.world).project(e);l.x=(1+l.x)*t/2,l.y=(1-l.y)*s/2,r.dx=r.dy=0}for(const{a:r,b:l,lanes:a}of this.segments){if(a.length<2)continue;const c=l.screen.x-r.screen.x,p=l.screen.y-r.screen.y,b=Math.hypot(c,p);if(b<.01)continue;const x=-p/b,h=c/b,f=this.normal.subVectors(l.world,r.world);f.set(-f.z,0,f.x).normalize().add(r.world).project(e);const u=((1+f.x)*t/2-r.screen.x)*x+((1-f.y)*s/2-r.screen.y)*h,m=Math.sign(u)*mn(a,Math.abs(u),o+2);r.dx+=m*x,r.dy+=m*h,l.dx+=m*x,l.dy+=m*h}for(const r of this.nodes)r.degree&&(r.screen.x+=r.dx/r.degree,r.screen.y+=r.dy/r.degree);const{instanceStart:d,instanceEnd:i}=this.geometry.attributes;for(let r=0;r<this.segments.length;r++){const{a:l,b:a}=this.segments[r];for(let c=0;c<2;c++){const p=(c?a:l).screen,b=this.world.set(2*p.x/t-1,1-2*p.y/s,p.z).unproject(e);(c?i:d).setXYZ(r,b.x,b.y,b.z)}}d.needsUpdate=!0}placeBadges(e,t,s){var d,i;this.count=0;const o=e<600?20:18;this.labels.begin();for(const{a:r,b:l,line:a}of this.segments){if(r.screen.z>1||l.screen.z>1)continue;const c=l.screen.x-r.screen.x,p=l.screen.y-r.screen.y,b=Math.min(120,Math.ceil(Math.hypot(c,p)/24));e:for(let x=0;x<b&&this.count<128;x++){const h=(x+.5)/b,f=r.screen.x+c*h,u=r.screen.y+p*h;if(f<o||f>e-o||u<o||u>t-o)continue;for(let g=0;g<this.count;g++){const S=this.badges[g],A=S.line.route===a.route?330:o*2+16;if((S.x-f)**2+(S.y-u)**2<A**2)continue e}for(const g of s)if((g.x-f)**2+(g.y-u)**2<(o+g.radius+4)**2)continue e;const m=(d=this.badges)[i=this.count]??(d[i]={x:f,y:u,radius:o,line:a});m.x=f,m.y=u,m.radius=o,m.line=a,this.labels.put(this.count++,m,e,t,a.color,a.route)}}this.labels.end(this.count)}pick(e,t){for(let d=0;d<this.count;d++){const i=this.badges[d];if((e-i.x)**2+(t-i.y)**2<=i.radius**2)return i.line}let s=this.stroke.material.linewidth/2+5,o;for(const{a:{screen:d},b:{screen:i},line:r}of this.segments){if(d.z>1||i.z>1)continue;const l=i.x-d.x,a=i.y-d.y,c=Math.max(0,Math.min(1,((e-d.x)*l+(t-d.y)*a)/(l*l+a*a))),p=Math.hypot(d.x+c*l-e,d.y+c*a-t);p<s&&(s=p,o=r)}return o}dispose(){this.labels.dispose();for(const e of[this.stroke,this.rim,this.casing])e.removeFromParent(),e.material.dispose();this.geometry.dispose()}}const{easting:je,northing:Ee}=ot,Te=new WeakMap,et=new Set(["hot-water","gas-network","electricity-network","sewer-network","water-network"]),bn=new Set(["Glavni plinovod","Glavni vodovod","Vročevod","Visoka napetost · 110 kV in več"]),vn=new Set(["Razvodni vodovod","Srednja napetost · 10–20 kV"]);function Dt(n){for(const e of n.children)(e instanceof at||e instanceof Be)&&(e.userData.casing||e.geometry.dispose(),e.material.dispose());n.clear()}function wn(n,e,t){n.revision=e.userData.terrainRevision;for(const s of n.group.children){if(!(s instanceof Ne)||s.userData.casing)continue;const{instanceStart:o,instanceEnd:d}=s.geometry.attributes;for(const i of[o,d])for(let r=0;r<i.count;r++){const l=xe(e,i.getX(r)+je,Ee-i.getZ(r));i.setY(r,l+1.8)}o.needsUpdate=!0,s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}for(const{path:s}of n.routes)for(const o of s)o.y=xe(e,o.x+je,Ee-o.z)+1.8;for(const{world:s,index:o}of n.sites)s.y=xe(e,s.x+je,Ee-s.z)+4,t==null||t.object.geometry.attributes.position.setY(o,s.y)}function Ze(n,e,t,s,o){var f;Dt(n.group),n.key=o.key,n.tracks.length=0,n.sites.length=n.routes.length=n.strokes.length=0;const d=new Map,i=[],r=[],l=new Me;n.revision=e.userData.terrainRevision;const a=[],c=[],p=[],b=[],x=[];function h([u,m],g){return[u-je,xe(e,u,m)+g,Ee-m]}for(const u of n.features){const m=dn(t,u.properties,o);if(!m)continue;const g=m===u.properties?u:{...u,properties:m},S=l.set(typeof m.color=="string"?m.color:((f=t.legend.items[0])==null?void 0:f.color)??"#f8ae43").toArray();if(g.type==="Point"){if(t.id!=="crashes"&&t.id!=="traffic-counters"&&!m.count&&!t.id.includes("-demand-")){n.sites.push({feature:g,tile:s,world:new V().fromArray(h(g.coordinates,4)),x:0,y:0,radius:0,index:0,color:"#"+l.getHexString()});continue}a.push(...h(g.coordinates,4)),b.push(g),r.push(...S),p.push(t.id==="crashes"?Math.min(2.4,Math.sqrt(Number(m.count)||1)):1)}else if(g.type==="LineString"){if(t.id==="celebus-routes"&&m.route){n.routes.push({feature:g,tile:s,route:String(m.route),color:"#"+l.getHexString(),path:g.coordinates.map(v=>new V().fromArray(h(v,1.8)))});continue}const A=String(m.name),N=bn.has(A)?6.5:vn.has(A)?5:et.has(t.id)?4:3.2;let D=d.get(N);D||d.set(N,D={lines:[],colors:[],features:[]});const{lines:P,colors:L,features:O}=D;let M=h(g.coordinates[0],1.8);const y=o.traffic?[...M]:null;for(let v=1;v<g.coordinates.length;v++){const w=h(g.coordinates[v],1.8);P.push(...M,...w),L.push(...S,...S),y==null||y.push(...w),O.push(g),M=w}y&&Number(m.speedKmh)>0&&n.tracks.push(sn(g.id,y,Number(m.vehiclesHour),Number(m.speedKmh),!!m.oneway))}else if(g.type==="Polygon"){const A=g.coordinates.map(P=>P.map(([L,O])=>new rt(L,O))),N=Xt.triangulateShape(A[0],A.slice(1)),D=A.flat().map(P=>h([P.x,P.y],1));for(const[P,L,O]of N)c.push(...D[P],...D[L],...D[O]),x.push(g),i.push(...S,...S,...S)}}for(const[u,{lines:m,colors:g,features:S}]of d){if(!m.length)continue;const A=new ft().setPositions(m).setColors(g);for(const N of[!0,!1]){const D=new ut({vertexColors:!N,color:N?595237:16777215,linewidth:u+(N?3:0),dashed:!!o.traffic,dashSize:[68,34,16][Number(s.key[0])]??16,gapSize:[24,12,6][Number(s.key[0])]??6,transparent:!0,fog:!1,depthWrite:!1,depthTest:!et.has(t.id)&&!o.traffic}),P=new Ne(A,D);N?(o.traffic&&P.computeLineDistances(),P.raycast=()=>{},P.userData.casing=!0):P.userData={tile:s,features:S},P.renderOrder=(N?11:17)+u,n.strokes.push({material:D,base:u,casing:N}),n.group.add(P)}}if(c.length){const u=new Se().setAttribute("position",new fe(c,3));u.setAttribute("color",new fe(i,3));const m=new Et({vertexColors:!0,side:$t,transparent:!0,opacity:.53,depthWrite:!1}),g=new at(u,m);g.userData={tile:s,features:x},g.renderOrder=10,n.group.add(g)}if(a.length){const u=new Se().setAttribute("position",new fe(a,3));u.setAttribute("tint",new fe(r,3)),u.setAttribute("weight",new fe(p,1));const m=new ke({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{size:{value:0},heat:{value:t.id==="crashes"},counter:{value:t.id==="traffic-counters"}},vertexShader:`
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
        }`}),g=new Be(u,m);g.onBeforeRender=S=>{const A=t.id==="crashes"?28:S.domElement.clientWidth<600?26:22;m.uniforms.size.value=A*S.getPixelRatio()},g.userData={tile:s,features:b},g.renderOrder=30,n.group.add(g)}}function Ln(n){let e,t,s,o,d,i=n.defaultVisible,r;const l=new pt,a=n.id==="traffic-flow"?new on:null;a&&l.add(a.object);let c=Ye(n,new Date(0)),p=-1/0;l.name=n.id;let b=!0,x=[],h=new _t,f,u,m;const g=new be,S=new be,A=new V;let N=0,D=0;function P(){const y=Te.get(s);y&&n.id==="bus-stops"&&(y.stops=[]),y&&u&&(y.routes=void 0),u==null||u.dispose(),u=void 0,f==null||f.dispose(),f=void 0,x=[],h=new _t,b=!0}function L(){e==null||e.clear(),P()}function O(y,v){var T;const w=(m==null?void 0:m.clientWidth)||1e3,E=(m==null?void 0:m.clientHeight)||1e3;if(g.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),!v&&!b&&g.equals(S)&&w===N&&E===D)return;S.copy(g),N=w,D=E;const z=Te.get(s);if(b){P();const k=[];for(const{data:U}of e.loaded.values())x.push(...U.sites),k.push(...U.routes);if(x.length){x.sort((_,F)=>_.feature.id<F.feature.id?-1:_.feature.id>F.feature.id?1:0),f=new Pt(x.length);const U=f.object.geometry.attributes.position;f.object.userData.features=x.map((_,F)=>(_.index=F,U.setXYZ(F,_.world.x,_.world.y,_.world.z),_.feature)),l.add(f.object)}k.length&&(k.sort((U,_)=>U.route.localeCompare(_.route)||U.tile.key.localeCompare(_.tile.key)),u=z.routes=new yn(l,k)),b=!1}const R=Math.max(35,(y.position.y-237)/Math.max(.1,y.matrixWorld.elements[9])),j=Math.min(1,1200/R);for(const{data:k}of e.loaded.values())for(const{material:U,base:_,casing:F}of k.strokes){const C=_>4?4+(_-4)*.55:_;U.linewidth=C+(_*1.26-C)*j+(F?3:0)}if(f){const k=un(R,w<600);for(const _ of x){const F=A.copy(_.world).applyMatrix4(g);_.x=(1+F.x)*w/2,_.y=(1-F.y)*E/2,_.radius=Math.abs(F.z)>1||_.x<-64||_.x>w+64||_.y<-64||_.y>E+64?0:_.feature.properties.name==="Vir toplote"?k*1.5:k}let U=!1;for(const _ of h.layout(x))_.members.length>1&&y.position.distanceTo(_.members[0].world)<40&&(hn(_,k),U=!0);U&&h.layout(x),f.begin();for(const _ of h.visible){const F=_.members.length;f.put(_.members[0].index,_,w,E,_.color,F>1?String(F):"")}f.end(x.length)}n.id==="bus-stops"&&(z.stops=h.visible),u==null||u.update(y,w,E,4.5+j*1.5),(u||n.id==="bus-stops")&&((T=z.routes)==null||T.placeBadges(w,E,z.stops))}function M(y,v){for(const w of h.visible){if((y-w.x)**2+(v-w.y)**2>(w.radius+2)**2)continue;const E=w.members[0];if(w.members.length===1)return E;const{__celeia:z}=globalThis;if(!z||z.scene!==s||z.controls.getDistance()<=36)return E;let R=0;A.set(0,0,0);for(const T of w.members)A.add(T.world),R=Math.max(R,Math.hypot(T.x-w.x,T.y-w.y));A.divideScalar(w.members.length);const j=Math.max(35,z.controls.getDistance()*Math.min(.4,R/60));return z.select(null),z.flyTo(A.x+je,Ee-A.z,j),null}}return{init(y,v){t=v,m=v.canvas,a&&(r=dt(v)),s=y,s.add(l),Te.has(s)||Te.set(s,{stops:[]}),e=new Ct(n.tileIndexUrl,(w,E)=>{var T;const{features:z}=w;if(!Array.isArray(z))throw new Error("Invalid vector tile");const R=a?z.flatMap(k=>Array.isArray(k.properties.restrictions)?k.properties.restrictions.flatMap(U=>[Date.parse(U.validFrom),Date.parse(U.validTo)+1]):[]):[],j={features:z,sites:[],routes:[],strokes:[],group:new pt,revision:-1,key:"",tracks:[],transitions:R};return Ze(j,s,n,E,c),b=!0,(n.id==="parking"||n.id==="parking-prices")&&E.attributesUrl&&!((T=z[0])!=null&&T.properties.color)&&Je(E.attributesUrl).then(k=>{var U;if(j.group.parent){for(const _ of z)_.properties.ime_cone=(U=k[_.id])==null?void 0:U.ime_cone;Ze(j,s,n,E,c),b=!0,t.requestRedraw()}}).catch(()=>{}),a==null||a.invalidate(),l.add(j.group),j},w=>{a==null||a.invalidate(),b=!0,l.remove(w.group),Dt(w.group)},t.requestRedraw),d=v.onMemoryPressure(L),o=v.registerPicker(n.id,async(w,{camera:E})=>{if(!i||!l.visible)return null;const z=kt(w,E);if(!z)return null;z.params.Line2={threshold:5};const R=w.target.getBoundingClientRect(),j=w.clientX-R.left,T=w.clientY-R.top,k=M(j,T);if(k===null)return null;let U=k??(u==null?void 0:u.pick(j,T));if(!U){let q=function(I){var Q;return((Q=I.pointOnLine)==null?void 0:Q.distanceTo(I.point))??I.distanceToRay??I.distance};const ee=Math.max(50,(z.ray.origin.y-235)/Math.max(.1,-z.ray.direction.y));z.params.Points.threshold=24*ee/(E.projectionMatrix.elements[5]*R.height),l.traverse(I=>{I instanceof Ne&&I.material.resolution.set(R.width,R.height)});const te=z.intersectObjects(l.children,!0).sort((I,Q)=>q(I)-q(Q))[0];if(!te)return null;const{tile:J,features:H}=te.object.userData,K=H[te.index??te.faceIndex??-1];if(!K)return null;U={tile:J,feature:K}}const{tile:_,feature:F}=U,C=_.attributesUrl?await Je(_.attributesUrl).catch(()=>null):null,B={source:n.attribution.source,...F.properties,...C==null?void 0:C[F.id]};return{featureId:F.id,layerId:n.id,properties:fn(n.id,B),source:n.attribution,epistemic:B.epistemic??n.epistemic}})},setVisible(y){i=l.visible=y,y||(L(),a==null||a.object.geometry.setDrawRange(0,0))},update(y,v){if(r&&!r.active())return;const w=i&&It(n,y.instant);if(l.visible!==w&&t.requestRedraw(),l.visible=w,!l.visible)return;const E=+y.instant;Math.floor(p/6e4)!==Math.floor(E/6e4)&&(c=Ye(n,y.instant)),e.update(v,t.getQuality());let z=!1;for(const{tile:R,data:j}of e.loaded.values()){const T=j.transitions.some(U=>p<U!=E<U);T&&(c=Ye(n,y.instant));const k=j.revision!==s.userData.terrainRevision;k&&(et.has(n.id)||n.id==="celebus-routes")?z||(wn(j,s,b?void 0:f),z=!0,t.requestRedraw()):(T||j.key!==c.key||k)&&(a==null||a.invalidate(),Ze(j,s,n,R,c),b=!0,t.requestRedraw())}O(v,z),p=E,a!=null&&a.update(e.loaded.values(),v,y.instant,t.getQuality())&&t.requestRedraw()},trimMemory:L,getMemoryEstimate:()=>((e==null?void 0:e.bytes())??0)*5,dispose(){o==null||o(),d==null||d(),L(),r==null||r.dispose(),a==null||a.dispose(),l.removeFromParent()}}}const At=32,Ut=new Map(Object.entries(Ot).map(([n,{color:e}],t)=>[n,{color:new Me(e),index:t}]));function xn(){if(!globalThis.document)return null;const n=document.createElement("canvas");n.width=n.height=384;const e=n.getContext("2d");e.textAlign="center",e.textBaseline="middle";for(const[s,{index:o}]of Ut)e.font="bold "+(s.length===1?51:44)+"px Arial, sans-serif",e.fillText(s,48+o%4*96,51+Math.floor(o/4)*96,62);const t=new lt(n);return t.flipY=!1,t}function Sn(n){var h;const e=new Se;for(const f of["position","tint","badge"])e.setAttribute(f,new Ae(new Float32Array(3*n),3));e.setDrawRange(0,0);const t=new ke({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{numbers:{value:xn()},pixelRatio:{value:1}},vertexShader:`
      attribute vec3 tint, badge;
      uniform float pixelRatio;
      varying vec3 fill;
      varying vec2 cell;
      void main() {
        fill = tint;
        cell = vec2(mod(badge.x, 4.), floor(badge.x / 4.));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        gl_Position.y += badge.y * gl_Position.w;
        gl_PointSize = badge.z * pixelRatio;
        if (badge.z == 0.) gl_Position = vec4(2.,2.,2.,1.);
      }`,fragmentShader:`
      uniform sampler2D numbers;
      varying vec3 fill;
      varying vec2 cell;
      void main() {
        float r = .35 + length(max(abs(gl_PointCoord - .5) - .35, 0.));
        float glyph = texture2D(numbers, (cell + gl_PointCoord) / 4.).a;
        vec3 ink = dot(fill,vec3(.2126,.7152,.0722)) > .18 ? vec3(.002,.009,.018) : vec3(1.);
        vec3 col = mix(fill, ink, glyph);
        col = mix(col,vec3(1.),smoothstep(.392,.425,r));
        col = mix(col,vec3(.01,.025,.05),smoothstep(.451,.48,r));
        gl_FragColor = vec4(col,1.-smoothstep(.464,.5,r));
        #include <colorspace_fragment>
      }`}),s=new Be(e,t);s.onBeforeRender=f=>{t.uniforms.pixelRatio.value=f.getPixelRatio()},s.frustumCulled=!1,s.renderOrder=40,s.name="transit";const{position:o,tint:d,badge:i}=e.attributes,r=new V,l=new V,a=new Me;function c(f,u,m,g,S,A,N,D){const P=u[2]==="city"?Ut.get(u[1]):void 0,L=(P==null?void 0:P.color)??a.set(m.color);if(o.setXYZ(f,g.x,g.y,g.z),d.setXYZ(f,L.r,L.g,L.b),i.setXYZ(f,0,0,0),!P)return;r.copy(g).applyMatrix4(A);let O=r.y;for(let v=0;v<8;v++)l.set(m.length*(v&1?.5:-.5),v&2?m.height:0,m.width*(v&4?.5:-.5)),O=Math.max(O,l.applyMatrix4(S).applyMatrix4(A).y);const M=O+(At+6)/N;let y=At;for(let v=0;v<f;v++){if(!i.getZ(v))continue;l.fromBufferAttribute(o,v).applyMatrix4(A);const w=Math.hypot((r.x-l.x)*D,M-l.y-i.getY(v))*N/2;y=Math.min(y,2*w-i.getZ(v)-2)}y>=23&&i.setXYZ(f,P.index,M-r.y,y)}function p(){var f;e.dispose(),(f=t.uniforms.numbers.value)==null||f.dispose(),t.dispose()}const b=(h=t.uniforms.numbers.value)==null?void 0:h.image,x=36*n+(b?b.width*b.height*4*4/3:0);return{object:s,badgeBytes:x,placeBadge:c,disposeBadges:p}}const me="#ffcb05",ye="#07377a",ie="#fafcff",Y="#0c141d",Mn="#223948",tt=1024,nt=512,Ie=76,_e={right:[8,245],left:[8,501],front:[773,245],back:[773,501]};function zn(n,e,t){if(!globalThis.document)return null;const s=document.createElement("canvas");s.width=tt,s.height=nt;const o=s.getContext("2d");o.fillStyle=ie,o.fillRect(0,0,tt,nt);function d([h,f]){o.setTransform(Ie,0,0,-Ie,h,f)}function i(h,f,u,m,g,S=0){o.fillStyle=h,o.beginPath(),o.roundRect(f,u,m,g,S),o.fill()}function r(h,f,u,m,g,S,A=!1){o.save(),o.translate(u,m),o.scale(A?-.01:.01,-.01),o.font="900 "+g*100+"px Arial, sans-serif",o.fillStyle=h,o.textAlign="center",o.fillText(f,0,0,S*100),o.restore()}function l(h,...f){o.fillStyle=h,o.beginPath();for(const[u,m]of f)o.lineTo(u,m);o.fill()}function a(h,f,u){o.fillStyle=me,o.beginPath();for(let m=0;m<10;m++){const g=m%2?u*.4:u;o.lineTo(h+g*Math.sin(m*Math.PI/5),f+g*Math.cos(m*Math.PI/5))}o.fill()}const c=()=>{const h=o.createLinearGradient(0,1.15,0,2.64);return h.addColorStop(0,"#101f2a"),h.addColorStop(.55,Mn),h.addColorStop(1,"#567183"),h};function p(h,f,u,m){i(Y,h,f,u,m,.055),i(c(),h+.055,f+.065,u-.11,m-.13,.04),l("#b7e5ff16",[h+.07,f+m-.09],[h+u*.52,f+m-.09],[h+u*.27,f+.08],[h+.07,f+.08]),i("#7395a6",h+.065,f+m-.09,u-.13,.018)}function b(h,f,u){for(let m=0;m<u;m++){const g=h+m*f/u;p(g,.27,f/u,2.22),i("#606e76",g,.25,.018,2.24),i("#c2cbd1",g,.24,f/u,.06),i(Y,g,1.01,f/u,.33)}r(me,"CELEBUS",h+f/2,1.075,.23,f-.08)}for(const h of[!0,!1]){if(d(h?_e.right:_e.left),n){i(ye,-.05,0,e+.1,1.12),i("#4581b6",0,.38,e,.035),i(Y,0,.97,e,.026),i(me,-.05,1.01,e+.1,.33),i(Y,.7,1.34,e,1.42);for(let f=0;f<6;f++)p(.84+f*1.45,1.34,1.45,1.29);i(Y,.16,1.35,.82,1.4,.31);for(let f=0;f<7;f++)for(let u=0;u<4;u++)i("#33424a",.24+u*.16+f%2*.07,1.46+f*.17,.13,.14,.05);if(i(ie,1.08,1.53,.54,.86,.18),i(Y,1.105,1.56,.49,.8,.17),a(1.35,1.8,.12),a(1.24,2.1,.105),a(1.46,2.1,.105),r(ie,"Celje",2.26,1.71,.53,1.16,!h),r(ie,"0",5.2,1.58,1.04,.7),r(ie,"emisij",h?5.99:4.41,1.83,.32,.92,!h),r(ie,"100% ELECTRIC",7.24,2.65,.125,1.7,!h),h)b(2.94,1.34,2),b(8.12,1.15,2);else for(const f of[3.45,7.78])i(ie,f-.73,1.01,1.46,.33),r(me,"CELEBUS",f,1.07,.265,1.4,!0)}else{i("#ccd6df",0,.29,e,.07),i(Y,.12,1.31,6.63,1.38);for(let f=0;f<5;f++)p(.14+f*1.32,1.33,1.32,1.3);i(me,4.25,1.05,2.63,.26),i(ye,4.25,.89,2.63,.17);for(let f=0;f<5;f++)a(5.15+f*.36,1.01,.115);i(ye,4.04,.24,1,1.1),r(ie,"CELE",4.54,1.01,.32,.95,!h),r(ie,"BUS",4.54,.7,.35,.95,!h),i("#758a9d",5,.29,.023,2.33),h&&b(4.02,1.03,1),l(me,[6.74,1.1],[6.76,1.46],[7.8,1.46],[7.8,.98]),l(Y,[6.83,1.18],[7.8,.95],[7.8,.81],[7.52,.84]),l("#e9f4ff",[6.92,1.12],[7.8,.95],[7.8,.84],[7.54,.87]),i(Y,7.02,.57,.78,.105,.05),i(Y,5.51,1.47,.024,1.1),i(Y,1.53,2.27,3.8,.036)}for(const f of[.09,e-.18])i("#ff9634",f,.65,.1,.05)}for(const h of[!0,!1]){d(h?_e.front:_e.back);const f=t/2;if(n)i(ye,-.05,0,t+.1,1.02),h?(i(me,-.04,1.02,t+.08,.21),p(0,1.16,t,1.7),i(Y,0,2.45,t,.42),r("#ffe3a2","CELJE",f,2.53,.27,1.6)):(p(.44,2.05,t-.88,.8),r(ye,"Celje",f,1.55,.29,1.4)),r(me,"CELEBUS",f,h?.65:1.085,.28,h?1.4:1.95);else if(p(.02,1.46,t-.04,1.27),h){i(ye,-.03,.81,t+.06,.24);for(let u=0;u<3;u++)i("#5082b7",.39,.84+u*.059,t-.78,.019);i(me,-.03,1.02,t+.06,.45),r(ye,"CELEBUS",f,1.26,.087,1.14),r(ie,"IVECO",f,1.075,.102,.61),i(Y,.44,.47,t-.88,.18,.09)}else r(ye,"CELEBUS",f,1.05,.22,1.5);if(h){const u=n?1.24:1.53;for(const m of[.2,f+.04])l(Y,[m,u+.11],[m+.8,u+.02],[m+.82,u+.05],[m,u+.144])}for(const u of[.21,t-.21]){if(h&&!n){i(Y,u-.17,.83,.34,.2,.07),i("#ffface",u-.15,.86,.3,.14,.06),i(Y,u-.14,.43,.28,.21,.08),i(ie,u-.08,.49,.1,.1,.05);continue}const m=h?.73:.83;i(Y,u-.145,m-.27,.29,.49,.1),i(h?"#ffface":"#ff2a21",u-.11,m,.22,.15,.065),i(ie,u-.05,m-.18,.1,.1,.05)}i("#bbc5d2",f-.25,.28,.5,.12),r(Y,"CE",f,.3,.1,.34)}const x=new lt(s);return x.colorSpace=Kt,x.anisotropy=4,x}const st={daily:{length:7.8,width:2.18,height:2.93,axles:[-2.05,2.59],color:"#ffffff"},eway:{length:9.5,width:2.33,height:3.32,axles:[-2.59,2.44],color:"#ffffff"},bus:{length:12,width:2.5,height:3.35,axles:[-3.3,3.3],color:"#ffb72b"},szBus:{length:12,width:2.5,height:3.35,axles:[-3.3,3.3],color:"#af98ff"},rail:{length:23,width:3,height:4,axles:[-8,8],color:"#44caff"}};function _n([n,,e]){if(e!=="city")return e;let t=0;for(let s=0;s<n.length;s++)t=31*t+n.charCodeAt(s)|0;return(t>>>0)%5===0?"eway":"daily"}function An(n,e){const{length:t,width:s,axles:o,height:d,color:i}=st[n],r=n==="eway",l=r||n==="daily",a=t/2,c=s/2,p=[],b=[],x=[],h=[],f=new Me;function u(M,y,v=1,w){const E=p.length/3;f.set(y).multiplyScalar(v);for(const[z,R,j]of M)if(p.push(z,R,j),b.push(f.r,f.g,f.b,1),w){const[T,k]=_e[w],U=w==="front"?c-j:w==="back"?c+j:a+z;x.push((T+U*Ie)/tt,1-(k-R*Ie)/nt)}else x.push(.98,.5);for(let z=2;z<M.length;z++)h.push(E,E+z-1,E+z)}function m(M,y,v=!1){let w=[];for(const[E,z,R,j,T]of M){const k=[[z+T,E,j],[R-T,E,j],[R,E,j-T],[R,E,T-j],[R-T,E,-j],[z+T,E,-j],[z,E,T-j],[z,E,j-T]];if(w.length){const U=["right","front","front","front","left","back","back","back"],_=[.83,.9,.98,.8,.73,.63,.71,.78];for(let F=0;F<8;F++){const C=(F+1)%8;u([w[F],w[C],k[C],k[F]],y,_[F],v?U[F]:void 0)}}else u([...k].reverse(),"#1a2026");w=k}u(w,y)}function g(M,y,v,w,E,z,R){const j=M-w/2,T=M+w/2,k=v-z/2,U=v+z/2,_=y+E;u([[j,_,U],[T,_,U],[T,_,k],[j,_,k]],R),u([[j,y,k],[T,y,k],[T,y,U],[j,y,U]],R,.46);for(const[F,C]of[[j,T],[T,j]]){const[B,q]=F===j?[U,k]:[k,U];u([[F,y,B],[C,y,B],[C,_,B],[F,_,B]],R,.76),u([[C,y,B],[C,y,q],[C,_,q],[C,_,B]],R,.88)}}const S="#131d29",A="#f5f8fc";if(r){m([[.21,-a,a,c-.045,.23],[.44,-a,a,c,.16],[2.65,-a,a,c,.16],[2.88,-a+.07,a-.11,c-.045,.2]],i,!0),m([[2.88,-4.32,3.07,1.04,.26],[3.18,-4.08,2.77,.97,.27],[3.32,-3.77,2.38,.83,.25]],A);for(let M=0;M<3;M++)g(-2.87+M*1.99,3.32,0,1.93,.018,1.42,"#e1e9ef");for(let M=0;M<8;M++)g(2.94+M*.095,2.89,0,.056,.035,1.53,"#84909b")}else if(l){m([[.24,-a,a-.08,c-.08,.18],[.53,-a,a,c,.17],[1.04,-a,a,c,.23],[1.21,-a,a-.14,c,.23],[1.46,-a,a-1.02,c,.18],[2.67,-a+.04,a-1.47,c-.04,.18],[2.83,-a+.11,a-1.65,c-.11,.21],[2.91,-a+.26,a-1.8,c-.28,.23]],i,!0);for(const M of[-2.5,.8])g(M,2.91,0,.71,.04,.64,"#d7e1e8")}else{const M=n==="rail",y=M?1.3:.2;m([[.3,-a,a,c-.12,.32],[.68,-a,a,c,.25],[1.48,-a,a,c,.25]],i),m([[1.48,-a,a,c,.25],[d-.38,-a+y,a-y,c,.25]],"#1c344b"),m([[d-.38,-a+y,a-y,c,.25],[d,-a+y+.17,a-y-.17,c-.2,.27]],i);for(let v=-a+y+.4;v<a-y;v+=1.45)g(v,1.47,0,.095,d-1.84,s+.015,i);M&&g(0,d,0,t-6,.12,1.67,"#4782a4");for(const v of[-1,1])g(a,.87,v*.84,.035,.2,.36,"#fffada")}for(const M of[-1,1]){if(l){const y=r?a-.14:a-1.56,v=r?2.54:1.97;g(y,v,M*(c+.12),.075,.07,.44,S),g(y,v-.43,M*(c+.31),.16,.48,.18,S),g(y-.08,v-.39,M*(c+.31),.03,.35,.126,"#95aeb9")}for(const y of o){let v=function(z,R,j){const T=[];for(let k=0;k<16;k++){const U=M*k*Math.PI/8;T.push([y+z*Math.cos(U),w+z*Math.sin(U),M*(c+R)])}return u(T,j),T};const w=n==="daily"?.39:.49,E=v(w,.04,"#11161e");for(let z=0;z<E.length;z++){const R=E[z],j=E[(z+1)%E.length];u([j,R,[R[0],R[1],M*(c-.27)],[j[0],j[1],M*(c-.27)]],"#232630")}v(w*.68,.05,"#495261"),v(w*.61,.056,"#cdd4db"),v(w*.44,.07,"#4e5864"),v(w*.25,.08,"#d4dfe8")}}const N=[[-a,0,c],[a,0,c],[a,0,-c],[-a,0,-c]],D=p.length/3;for(const[M,y]of[[.88,.55],[1.11,0]])for(const[v,,w]of N)p.push(v*M,.02,w*M),b.push(.01,.02,.04,y),x.push(.98,.5);h.push(D,D+1,D+2,D,D+2,D+3);for(let M=0;M<4;M++){const y=D+M,v=D+(M+1)%4;h.push(y,y+4,v+4,y,v+4,v)}const P=new Se;P.setAttribute("position",new fe(p,3)),P.setAttribute("color",new fe(b,4)),P.setAttribute("uv",new fe(x,2)),P.setIndex(h);const L=new Et({vertexColors:!0,fog:!1,transparent:!0,map:l?zn(r,t,s):null}),O=new Qt(P,L,e);return O.name=n,O.count=0,O.instanceMatrix.setUsage(Qe),O.frustumCulled=!1,O.renderOrder=35,O}const jn={sl:"Prikazana vrsta vozila je zgolj ponazoritev.",en:"The vehicle type shown is illustrative."},{easting:En,northing:kn}=ot,Xe=192,$e={sl:"Položaj po voznem redu, ne v živo (brez GPS)",en:"Position from timetable, not live GPS"};function Cn(n){const{legs:e,trips:t,paths:s}=n;if(!Array.isArray(e)||!Array.isArray(t)||!Array.isArray(s))throw new Error("Invalid transit tile");const o=s.map(r=>{const l=new Float32Array(r.length);for(let a=1;a<r.length;a++)l[a]=l[a-1]+Math.hypot(r[a][0]-r[a-1][0],r[a][1]-r[a-1][1]);return{path:r,distances:l,length:l[l.length-1]}});if(!e.every(([r,l,a,c])=>{var p;return l>r&&t[a]&&((p=o[c])==null?void 0:p.path.length)}))throw new Error("Invalid timetable segment");const d=new Float64Array(e.length);for(let r=0;r<e.length;r++)d[r]=Math.max(r?d[r-1]:0,e[r][1]);function i(r){const l=new Int32Array(e.length).fill(-1),a=new Map;for(let c=0;c<e.length;c++){const p=r?e.length-1-c:c,[b,x,h]=e[p],f=t[h][0],u=a.get(f);if(u!==void 0&&(r?e[u][0]===x:e[u][1]===b)){const m=e[u][3];l[p]=o[m].length?m:l[u]}a.set(f,p)}return l}return{legs:e,trips:t,lines:o,ends:d,before:i(!1),after:i(!0)}}function Bn(n,e){let t=0,s=n.length;for(;t<s;){const o=t+s>>>1;n[o]<=e?t=o+1:s=o}return t}function ze(n,e,t){const{path:s,distances:o}=n;if(e<=0)return t.set(s[0][0],0,s[0][1]);if(e>=n.length){const[p,b]=s[s.length-1];return t.set(p,0,b)}let d=1;for(;o[d]<e;)d++;const[i,r]=s[d-1],[l,a]=s[d],c=(e-o[d-1])/(o[d]-o[d-1]);return t.set(i+(l-i)*c,0,r+(a-r)*c)}function Rn(){const{object:n,badgeBytes:e,placeBadge:t,disposeBadges:s}=Sn(Xe),{position:o,badge:d}=n.geometry.attributes,i=new Map;let r=0;function l(C){var ee;const B=An(C,Xe);B.geometry.computeBoundingBox(),n.add(B),i.set(C,B),r+=B.instanceMatrix.array.byteLength+B.geometry.index.array.byteLength;for(const ae of Object.values(B.geometry.attributes))r+=ae.array.byteLength;const q=(ee=B.material.map)==null?void 0:ee.image;return q&&(r+=q.width*q.height*4*4/3),B}const a=[];let c=0;const p=new V,b=new V,x=new V,h=new V,f=new V,u=new V,m=new V,g=new V,S=new ct,A=new it,N=new be,D=new be,P=new Jt;let L,O,M,y,v,w,E=[],z="",R="",j=-1,T=!1,k;function U(C,B,q,ee,ae,te){const J=st[ee],H=C.lines[C.legs[B][3]],K=H.length*q,I=C.lines[C.before[B]],Q=C.lines[C.after[B]];ze(H,K,p),K<4&&I?ze(I,I.length+K-4,x):ze(H,K-4,x),K+4>H.length&&Q?ze(Q,K+4-H.length,b):ze(H,K+4,b),h.subVectors(b,x),h.lengthSq()||h.set(1,0,0),h.z*=-1,h.normalize(),f.set(-h.z,0,h.x);const ne=ee==="rail"?0:1.6,oe=p.x+f.x*ne,G=p.z-f.z*ne,[re,he]=J.axles,se=xe(O,oe+h.x*re,G-h.z*re),pe=xe(O,oe+h.x*he,G-h.z*he);h.y=(pe-se)/(he-re),p.set(oe-En,se-re*h.y+.035,kn-G),h.normalize(),u.crossVectors(f,h);const ce=g.subVectors(p,ae.position).dot(m),ge=Math.abs(h.dot(m)),Tt=J.length*Math.sqrt(Math.max(0,1-ge*ge))+ge*J.height,Lt=34*ce/(te*Math.min(Tt,J.length)),Ve=Math.pow(1+Lt**6,1/6);return A.center.copy(p).addScaledVector(u,J.height*Ve/2),A.radius=J.length*Ve*.6,S.intersectsSphere(A)?(D.makeBasis(h,u,f).scale(g.setScalar(Ve)).setPosition(p),!0):!1}function _(){var C;y==null||y.clear();for(const B of i.values())B.removeFromParent(),B.dispose(),B.geometry.dispose(),(C=B.material.map)==null||C.dispose(),B.material.dispose();i.clear(),r=c=a.length=0,n.geometry.setDrawRange(0,0)}function F(C){E=[],z=C,Ft(C).then(B=>{z!==C||T||(E=B,M.requestRedraw())}).catch(B=>console.warn("Transit calendar unavailable",B))}return{init(C,B){M=B,k=dt(B),L=B.canvas,O=C,O.add(n),y=new Ct("/sim/transit/index.json",Cn,()=>{},B.requestRedraw),w=B.onMemoryPressure(_),v=B.registerPicker("transit",(q,{camera:ee})=>{if(!n.visible||!c)return null;const ae=kt(q,ee);if(!ae)return null;const te=q.target.getBoundingClientRect();let J=14;const H=[];for(let G=0;G<c;G++){p.fromBufferAttribute(o,G).project(ee);const re=te.left+(1+p.x)*te.width/2-q.clientX,he=te.top+(1-p.y)*te.height/2-q.clientY;if(d.getZ(G)&&Math.hypot(re,he-d.getY(G)*te.height/2)<=d.getZ(G)/2){H.length=0,H.push(a[G]);break}let se=Math.hypot(re,he);if(se>14){const{mesh:pe,instance:ce}=a[G];if(pe.getMatrixAt(ce,D),P.copy(ae.ray).applyMatrix4(D.invert()),!P.intersectsBox(pe.geometry.boundingBox))continue;se=14}se<J-.1&&(H.length=0,J=se),se<=J+.1&&H.push(a[G])}const K=H[0];if(!K)return null;const[I,Q,ne,,oe]=K.trip;return{featureId:K.base+"-"+I,layerId:"transit",epistemic:"scheduled",source:{source:ht[ne],license:"Public access. Verify reuse rights before redistribution.",url:ne==="city"?"https://www.nomago.si/mestni-promet/celje/vozni-red":"https://dujpp.si/gtfs/dujpp-ijpp.zip"},properties:{name:Q+" → "+oe,tripId:I,mode:ne,route:Q,headsign:oe,line:Q,destination:oe,...H.length>1?{departures:H.map(({trip:G})=>G[1]+" → "+G[4]).join(", ")}:{},source:ht[ne],timestamp:R,positionLabel:$e,...ne==="city"?{vehicleNote:jn}:{},position:$e.sl+" / "+$e.en}}})},setVisible(C){if(n.visible=C,!C){y==null||y.clear(),c=0,n.geometry.setDrawRange(0,0);for(const B of i.values())B.count=0}},update(C,B){if(!n.visible||!k.active())return;const q=B,ee=+C.instant/1e3;if(Math.floor(ee)!==j){j=Math.floor(ee),R=C.instant.toISOString();const I=Oe(C.instant).slice(0,10);I!==z&&F(I),C.playing||M.requestRedraw()}const ae=M.getQuality(),te=ae==="low-memory"?64:Xe;c=0;for(const I of i.values())I.count=0;const J=(L==null?void 0:L.clientHeight)||1e3;q.getWorldDirection(m);const H=q.projectionMatrix.elements[5]/q.projectionMatrix.elements[0],K=J*q.projectionMatrix.elements[5]/2;E.length&&y.update(q,ae),S.setFromProjectionMatrix(N.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse));e:for(const I of E){const Q=ee-I.base;for(const{data:ne}of y.loaded.values())for(let oe=Bn(ne.ends,Q);oe<ne.legs.length;oe++){const G=ne.legs[oe],re=G[0];if(re>Q)break;const he=G[1],se=ne.trips[G[2]];if(he<=Q||!I.services.has(se[3]))continue;const pe=_n(se);if(!U(ne,oe,(Q-re)/(he-re),pe,q,K))continue;const ce=i.get(pe)??l(pe);ce.setMatrixAt(ce.count,D),t(c,se,st[pe],A.center,D,N,J,H);const ge=a[c]??(a[c]={trip:se,base:I.base,mesh:ce,instance:ce.count});if(ge.trip=se,ge.base=I.base,ge.mesh=ce,ge.instance=ce.count++,++c===te)break e}}for(const I of i.values())I.visible=I.count>0,I.visible&&(I.instanceMatrix.needsUpdate=!0);for(const I of Object.values(n.geometry.attributes))I.needsUpdate=!0;n.geometry.setDrawRange(0,c)},trimMemory:_,getMemoryEstimate:()=>r+e+4*((y==null?void 0:y.bytes())??0),dispose(){T=!0,k==null||k.dispose(),v==null||v(),w==null||w(),_(),n.removeFromParent(),s()}}}function Pn(n){var o;if(!n)return null;const e=n.kind==="forecast",t=e&&(n.snow??0)>0,s=60*(n.rainMm??0)/n.intervalMinutes;return{windKmh:n.windKmh??0,fog:e&&((o=n.symbol)!=null&&o.endsWith("FG"))?.65:0,rain:t?0:Math.min(1,Math.sqrt(s/5)),snow:t?Math.min(1,Math.sqrt((n.snow??0)/2)):0}}function Wn(){let n,e=!0,t,s=-1,o=0;function d(){var i,r;s=-1,o++,(r=n==null?void 0:(i=n.userData).setWeather)==null||r.call(i,null)}return{init(i,r){t=dt(r),n=i},setVisible(i){e=i,e||d()},update({instant:i}){if(!e||!t.active())return;const r=Math.floor(+i/18e5);if(s===r)return;s=r;const l=++o;Nt(i).then(a=>{var c,p;l===o&&((p=(c=n.userData).setWeather)==null||p.call(c,Pn(a)))})},dispose(){t==null||t.dispose(),d()}}}async function In(n,e="sl"){return(await Vt(async()=>{const{historyChart:t}=await import("./history-CTkClzdo.js");return{historyChart:t}},[])).historyChart(n,e)}export{Ln as createTrafficLayer,Rn as createTransitLayer,Ln as createVectorLayer,Wn as createWeatherLayer,In as historyChart};
