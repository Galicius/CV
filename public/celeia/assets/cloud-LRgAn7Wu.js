import{B as j,g,l as k,_ as I,E as h,$ as V,V as A,j as $}from"./three.module-C2zNkJh8.js";const C=`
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
`;function D(i,d){return new $({uniforms:{height:{value:1},spread:{value:d}},transparent:i,depthWrite:!i,vertexShader:`
    uniform float height,spread;
    attribute vec4 survey;
    varying vec3 rgb,conic;
    varying float diameter;
    ${i?"attribute vec3 axisA,axisB; attribute float thickness;":""}
    void main() {
      vec4 v=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*v;
      float pixels=.5*height*projectionMatrix[1][1]/max(.1,-v.z);
      float code=floor(survey.w*255.+.5);
      vec3 tint=code==6.?vec3(.74,.49,.35):code==9.?vec3(.15,.55,.69):
        code>=3.&&code<=5.?vec3(.19,.46,.24):vec3(.56,.49,.38);
      rgb=mix(survey.rgb,tint,${i?".11":".25"});
      ${i?C:"gl_PointSize=clamp(pixels*spread,1.4,8.);"}
    }`,fragmentShader:`
    varying vec3 rgb,conic;
    varying float diameter;
    void main() {
      vec2 p=gl_PointCoord-.5;
      ${i?`
        p*=vec2(1.,-1.)*diameter;
        float exponent=dot(conic,vec3(p.x*p.x,2.*p.x*p.y,p.y*p.y));
        if(exponent>6.76)discard;
        gl_FragColor=vec4(rgb,.92*exp(-.5*exponent));
      `:"if(dot(p,p)>.25)discard; gl_FragColor=vec4(rgb,1.);"}
    }`})}function q(i,d,z,B){const x=d?24:10;if(i.byteLength%x)throw Error("Invalid point tile");const o=Math.min(z,i.byteLength/x),c=new Float32Array(o*3),p=new Uint8Array(o*4),l=d?new Int16Array(o*7):void 0,U=new Uint8Array(i),m=new Uint16Array(i);for(let r=0;r<o;r++){const a=r*x/2;c[3*r]=m[a]*.02,c[3*r+1]=m[a+1]*.02,c[3*r+2]=-m[a+2]*.02;for(let t=0;t<4;t++)p[4*r+t]=U[r*x+6+t];if(l)for(let t=0;t<7;t++)l[r*7+t]=m[a+5+t]}const n=new j;n.setAttribute("position",new g(c,3)),n.setAttribute("survey",new g(p,4,!0));const v=new k(n,D(d,B));if(v.onBeforeRender=r=>{v.material.uniforms.height.value=r.domElement.height},l){const r=new I(l,7);n.setAttribute("axisA",new h(r,3,0)),n.setAttribute("axisB",new h(r,3,3)),n.setAttribute("thickness",new h(r,1,6));const a=new g(new Uint32Array(o),1).setUsage(V);n.setIndex(a);const t=new Uint32Array(512),u=new Uint16Array(o),y=new A,s=new A;n.computeBoundingSphere();const w=n.boundingSphere;v.onBeforeRender=(M,E,S)=>{if(v.material.uniforms.height.value=M.domElement.height,S.getWorldDirection(s),y.distanceToSquared(s)<1e-5)return;y.copy(s),t.fill(0);const P=s.dot(w.center),_=255/Math.max(.1,w.radius);for(let e=0;e<o;e++){const f=s.x*c[3*e]+s.y*c[3*e+1]+s.z*c[3*e+2];u[e]=256+(P-f)*_,t[u[e]]++}let b=0;for(let e=0;e<t.length;e++){const f=t[e];t[e]=b,b+=f}for(let e=0;e<o;e++)a.array[t[u[e]]++]=e;a.needsUpdate=!0}}return{object:v,count:o,bytes:o*(d?34:16)}}export{q as cloud};
