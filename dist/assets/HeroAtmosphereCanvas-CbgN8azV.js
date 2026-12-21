var C=Object.defineProperty;var b=(r,t,e)=>t in r?C(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var g=(r,t,e)=>b(r,typeof t!="symbol"?t+"":t,e);import{r as i,j as s}from"./vendor-motion-DJC27UpJ.js";import{C as A,S,a as M,A as E,u as P,M as y}from"./vendor-three-CBrSmhqT.js";class j extends i.Component{constructor(){super(...arguments);g(this,"state",{hasError:!1})}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?null:this.props.children}}function z({pointerRef:r}){const t=i.useRef(null),e=68,{positions:u,speeds:x,phases:f,sizes:h}=i.useMemo(()=>{const l=new Float32Array(e*3),v=new Float32Array(e),n=new Float32Array(e),c=new Float32Array(e);for(let o=0;o<e;o++)l[o*3]=(Math.random()-.5)*12,l[o*3+1]=(Math.random()-.5)*8,l[o*3+2]=(Math.random()-.5)*4,v[o]=.12+Math.random()*.25,n[o]=Math.random()*Math.PI*2,c[o]=.6+Math.random()*1.4;return{positions:l,speeds:v,phases:n,sizes:c}},[]),a=i.useMemo(()=>new S({transparent:!0,depthWrite:!1,blending:E,uniforms:{uTime:{value:0},uColorCream:{value:new M("#E9DFD0")},uColorCopper:{value:new M("#B77A4C")}},vertexShader:`
        attribute float aSize;
        attribute float aPhase;
        varying float vAlpha;
        varying float vMix;
        uniform float uTime;

        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (160.0 / -mvPosition.z);
          vAlpha = 0.22 + 0.18 * sin(uTime * 0.8 + aPhase);
          vMix = 0.5 + 0.5 * sin(aPhase * 2.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying float vMix;
        uniform vec3 uColorCream;
        uniform vec3 uColorCopper;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float soft = smoothstep(0.5, 0.05, dist);
          vec3 col = mix(uColorCopper, uColorCream, vMix);
          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `}),[]);return i.useEffect(()=>()=>{a.dispose()},[a]),P(({clock:l},v)=>{const n=t.current;if(!n)return;const c=Math.min(v,.05),o=l.getElapsedTime();a.uniforms.uTime.value=o;const w=n.geometry.getAttribute("position"),d=w.array;for(let m=0;m<e;m++){const p=m*3;d[p+1]+=x[m]*c,d[p]+=Math.sin(o*.35+f[m])*.08*c,d[p+1]>4.2&&(d[p+1]=-4.2,d[p]=(Math.random()-.5)*12)}w.needsUpdate=!0,n.rotation.y=y.lerp(n.rotation.y,r.current.x*.08,.04),n.rotation.x=y.lerp(n.rotation.x,-r.current.y*.05,.04)}),s.jsx("points",{ref:t,material:a,children:s.jsxs("bufferGeometry",{children:[s.jsx("bufferAttribute",{attach:"attributes-position",count:e,array:u,itemSize:3}),s.jsx("bufferAttribute",{attach:"attributes-aSize",count:e,array:h,itemSize:1}),s.jsx("bufferAttribute",{attach:"attributes-aPhase",count:e,array:f,itemSize:1})]})})}function D({active:r}){const[t,e]=i.useState(!1),u=i.useRef({x:0,y:0});return i.useEffect(()=>{const x=window.matchMedia("(prefers-reduced-motion: reduce)").matches,f=window.innerWidth<768;if(x||f)return;try{const a=document.createElement("canvas");(a.getContext("webgl2")||a.getContext("webgl"))&&e(!0)}catch{e(!1)}const h=a=>{u.current.x=a.clientX/window.innerWidth*2-1,u.current.y=a.clientY/window.innerHeight*2-1};return window.addEventListener("mousemove",h,{passive:!0}),()=>window.removeEventListener("mousemove",h)},[]),t?s.jsx(j,{children:s.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 z-10 opacity-30",children:s.jsx(A,{dpr:[1,1.5],camera:{position:[0,0,5.5],fov:45},frameloop:r?"always":"never",gl:{alpha:!0,antialias:!1,powerPreference:"low-power"},children:s.jsx(z,{pointerRef:u})})})}):null}export{D as HeroAtmosphereCanvas};
