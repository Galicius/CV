import{B as $,g as m,l as k,_ as I,E as g,$ as V,V as z,j as C}from"./three.module-C2zNkJh8.js";const D=`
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
    }`})}function L(r,d,x,B,U=!1){const l=d?24:10;if(r.byteLength%l)throw Error("Invalid point tile");const o=Math.min(x,r.byteLength/l),c=new Float32Array(o*3),h=new Uint8Array(o*4),y=d?new Int16Array(o*7):void 0,M=new Uint8Array(r),p=new Uint16Array(r);for(let i=0;i<o;i++){const a=i*l/2;c[3*i]=p[a]*.02,c[3*i+1]=p[a+1]*.02,c[3*i+2]=-p[a+2]*.02;for(let t=0;t<4;t++)h[4*i+t]=M[i*l+6+t];if(y)for(let t=0;t<7;t++)y[i*7+t]=p[a+5+t]}const n=new $;n.setAttribute("position",new m(c,3)),n.setAttribute("survey",new m(h,4,!0));const v=new k(n,E(d,B,U));if(v.onBeforeRender=i=>{v.material.uniforms.height.value=i.domElement.height},y){const i=new I(y,7);n.setAttribute("axisA",new g(i,3,0)),n.setAttribute("axisB",new g(i,3,3)),n.setAttribute("thickness",new g(i,1,6));const a=new m(new Uint32Array(o),1).setUsage(V);n.setIndex(a);const t=new Uint32Array(512),u=new Uint16Array(o),w=new z,s=new z;n.computeBoundingSphere();const b=n.boundingSphere;v.onBeforeRender=(S,F,P)=>{if(v.material.uniforms.height.value=S.domElement.height,P.getWorldDirection(s),w.distanceToSquared(s)<1e-5)return;w.copy(s),t.fill(0);const _=s.dot(b.center),j=255/Math.max(.1,b.radius);for(let e=0;e<o;e++){const f=s.x*c[3*e]+s.y*c[3*e+1]+s.z*c[3*e+2];u[e]=256+(_-f)*j,t[u[e]]++}let A=0;for(let e=0;e<t.length;e++){const f=t[e];t[e]=A,A+=f}for(let e=0;e<o;e++)a.array[t[u[e]]++]=e;a.needsUpdate=!0}}return{object:v,count:o,bytes:o*(d?34:16)}}export{L as cloud};
