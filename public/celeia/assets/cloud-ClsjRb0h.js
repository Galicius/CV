import{h as j,B as f,m as I,a0 as V,E as h,Z as $,V as z,k as C}from"./three.module-CkEHOY_Y.js";const D=`
  vec3 axes[3];
  axes[0]=mat3(modelViewMatrix)*axisA*.001;
  axes[1]=mat3(modelViewMatrix)*axisB*.001;
  axes[2]=normalize(cross(axes[0],axes[1]))*thickness*.001;
  // Project the three PCA axes with the perspective Jacobian, then invert the 2D covariance.
  vec3 cov=vec3(.36,0.,.36);
  for(int i=0;i<3;i++){
    vec2 d=(axes[i].xy-axes[i].z*v.xy/v.z)*pixels*spread;
    cov+=vec3(d.x*d.x,d.x*d.y,d.y*d.y);
  }
  float det=max(.00001,cov.x*cov.z-cov.y*cov.y);
  conic=vec3(cov.z,-cov.y,cov.x)/det;
  diameter=clamp(5.2*sqrt(max(cov.x,cov.z)),2.,84.);
  gl_PointSize=diameter;
`;function E(r,d,x){return new C({uniforms:{height:{value:1},spread:{value:d}},transparent:r,depthWrite:!r,vertexShader:`
    uniform float height,spread;
    attribute vec4 survey;
    varying vec3 rgb,conic;
    varying float diameter,opacity;
    ${r?"attribute vec3 axisA,axisB; attribute float thickness;":""}
    void main() {
      vec4 v=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*v;
      float pixels=.5*height*projectionMatrix[1][1]/max(.1,-v.z);
      float code=floor(survey.w*255.+.5);
      vec3 tint=code==6.?vec3(.74,.49,.35):code==9.?vec3(.15,.55,.69):
        code>=3.&&code<=5.?vec3(.19,.46,.24):vec3(.56,.49,.38);
      opacity=${x?"survey.w":".92"};
      rgb=mix(survey.rgb,tint,${x?"0.":r?".11":".25"});
      ${r?D:"gl_PointSize=clamp(pixels*spread,1.4,8.);"}
    }`,fragmentShader:`
    varying vec3 rgb,conic;
    varying float diameter,opacity;
    void main() {
      vec2 p=gl_PointCoord-.5;
      ${r?`
        p*=vec2(1.,-1.)*diameter;
        float exponent=dot(conic,vec3(p.x*p.x,2.*p.x*p.y,p.y*p.y));
        if(exponent>6.76)discard;
        gl_FragColor=vec4(rgb,opacity*exp(-.5*exponent));
      `:"if(dot(p,p)>.25)discard; gl_FragColor=vec4(rgb,1.);"}
    }`})}function L(r,d,x,B,U=!1){const l=d?24:10;if(r.byteLength%l)throw Error("Invalid point tile");const o=Math.min(x,r.byteLength/l),c=new Float32Array(o*3),g=new Uint8Array(o*4),y=d?new Int16Array(o*7):void 0,M=new Uint8Array(r),m=new Uint16Array(r);for(let i=0;i<o;i++){const a=i*l/2;c[3*i]=m[a]*.02,c[3*i+1]=m[a+1]*.02,c[3*i+2]=-m[a+2]*.02;for(let t=0;t<4;t++)g[4*i+t]=M[i*l+6+t];if(y)for(let t=0;t<7;t++)y[i*7+t]=m[a+5+t]}const n=new j;n.setAttribute("position",new f(c,3)),n.setAttribute("survey",new f(g,4,!0));const v=new I(n,E(d,B,U));if(v.onBeforeRender=i=>{v.material.uniforms.height.value=i.domElement.height},y){const i=new V(y,7);n.setAttribute("axisA",new h(i,3,0)),n.setAttribute("axisB",new h(i,3,3)),n.setAttribute("thickness",new h(i,1,6));const a=new f(new Uint32Array(o),1).setUsage($);n.setIndex(a);const t=new Uint32Array(512),p=new Uint16Array(o),w=new z,s=new z;n.computeBoundingSphere();const b=n.boundingSphere;v.onBeforeRender=(S,F,P)=>{if(v.material.uniforms.height.value=S.domElement.height,P.getWorldDirection(s),w.distanceToSquared(s)<1e-5)return;w.copy(s),t.fill(0);const k=s.dot(b.center),_=255/Math.max(.1,b.radius);for(let e=0;e<o;e++){const u=s.x*c[3*e]+s.y*c[3*e+1]+s.z*c[3*e+2];p[e]=256+(k-u)*_,t[p[e]]++}let A=0;for(let e=0;e<t.length;e++){const u=t[e];t[e]=A,A+=u}for(let e=0;e<o;e++)a.array[t[p[e]]++]=e;a.needsUpdate=!0}}return{object:v,count:o,bytes:o*(d?34:16)}}export{L as cloud};
