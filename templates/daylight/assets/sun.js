// The home page model. A small ray tracer in WebGL draws boxes and real shadows,
// and redraws only when the hour or the window changes. Edit BOXES to change the building.
(() => {
  const hero = document.querySelector('.hero'), canvas = document.getElementById('sun'), range = document.getElementById('hour');
  const out = hero.querySelector('output'), sky = hero.querySelector('.sky');

  const BOXES = [ // x0, y0, z0, x1, y1, z1
    [-6, -4, 0, 6.2, 4, .35], [2.2, .4, .35, 4.8, 3.2, 8], [1.2, -.4, 5.4, 5.6, 3.6, 5.75],
    [-5.6, .9, .35, -1, 1.15, 2.7], [-5.6, 1.15, .35, -5.35, 3.6, 2.7], [-5.35, 3.35, .35, -1, 3.6, 2.7], [-3.6, 1.15, 2.7, -1, 3.6, 2.95],
    [-5.6, -3.6, .35, -5.4, -.6, 3.6], [-4.7, -3.6, .35, -4.5, -.6, 3.6], [-3.8, -3.6, .35, -3.6, -.6, 3.6], [-2.9, -3.6, .35, -2.7, -.6, 3.6], [-5.6, -3.6, 3.6, -2.7, -.6, 3.8],
    [-1.4, -3.7, 3.2, 5.8, -.9, 3.45], [-1.1, -3.4, .35, -.85, -3.15, 3.2], [5.3, -3.4, .35, 5.55, -3.15, 3.2], [2.1, -3.4, .35, 2.35, -3.15, 3.2],
    [6.2, -2, 0, 6.8, 1.5, .28], [6.8, -2, 0, 7.4, 1.5, .18], [7.4, -2, 0, 8, 1.5, .09],
    [5.4, 1.6, .35, 5.8, 3.6, 3.4], [-1, 1.7, .35, 2.2, 3.2, 4.2], [3, -.9, 3.45, 4.4, -.1, 4.6],
  ];
  const n = BOXES.length;
  const vert = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const frag = `precision highp float;
uniform vec2 res,shift;uniform float zoom,dark;uniform vec3 sun,field,lit,shade,gshade,lo[${n}],hi[${n}];
const vec4 cyl=vec4(.5,2.4,1.25,6.4);const vec4 ball=vec4(8.6,-4.6,.95,.95);
float box(vec3 o,vec3 d,out vec3 nm,out int id){float best=1e5;nm=vec3(0.,0.,1.);id=-1;vec3 iv=1./d;
 for(int i=0;i<${n};i++){vec3 a=(lo[i]-o)*iv,b=(hi[i]-o)*iv,s=min(a,b),e=max(a,b);float t=max(s.x,max(s.y,s.z)),f=min(e.x,min(e.y,e.z));
  if(f>=t&&t>.001&&t<best){best=t;id=i;nm=t==s.x?vec3(-sign(d.x),0.,0.):t==s.y?vec3(0.,-sign(d.y),0.):vec3(0.,0.,-sign(d.z));}}return best;}
float rest(vec3 o,vec3 d,out vec3 nm,out int id){float best=1e5;id=-1;nm=vec3(0.,0.,1.);
 vec3 q=o-ball.xyz;float b=dot(q,d),D=b*b-dot(q,q)+ball.w*ball.w;if(D>0.){float t=-b-sqrt(D);if(t>.001){best=t;nm=(q+d*t)/ball.w;id=101;}}
 vec2 c=o.xy-cyl.xy;float a=dot(d.xy,d.xy),h=dot(c,d.xy);D=h*h-a*(dot(c,c)-cyl.z*cyl.z);if(D>0.){float t=(-h-sqrt(D))/a,z=o.z+t*d.z;if(t>.001&&t<best&&z<cyl.w&&z>0.){best=t;nm=vec3((c+d.xy*t)/cyl.z,0.);id=100;}
  t=(cyl.w-o.z)/d.z;vec2 k=c+d.xy*t;if(d.z<0.&&t>.001&&t<best&&dot(k,k)<cyl.z*cyl.z){best=t;nm=vec3(0.,0.,1.);id=100;}}
 return best;}
float hit(vec3 o,vec3 d,out vec3 nm,out int id){vec3 m;int k;float t=box(o,d,nm,id),u=rest(o,d,m,k);if(u<t){t=u;nm=m;id=k;}return t;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
 vec3 f=normalize(vec3(.62,.72,-.52)),r=normalize(cross(f,vec3(0.,0.,1.))),u=cross(r,f);vec3 sum=vec3(0.);
 for(int s=0;s<4;s++){float k=float(s);vec2 j=vec2(mod(k,2.),floor(k/2.))*.5-.25;
  vec2 q=((gl_FragCoord.xy+j)-.5*res)/res.y*zoom-shift;vec3 o=vec3(0.,0.,2.)+r*q.x+u*q.y-f*60.;vec3 nm;int id;
  float t=hit(o,f,nm,id),g=-o.z/f.z;bool ground=g<t;if(ground){t=g;nm=vec3(0.,0.,1.);id=-1;}
  vec3 p=o+f*t+nm*.004;float rn=fract(ign(gl_FragCoord.xy)+k*.25),an=6.2832*rn;
  vec3 l=normalize(sun+.014*vec3(cos(an),sin(an),cos(an*2.)));float nl=max(dot(nm,l),0.);vec3 a;int b;float v=nl>0.&&hit(p,l,a,b)>1e4?1.:0.;
  float ao=0.;for(int i=0;i<3;i++){float w=an+2.0944*float(i),z=.35+.25*float(i);vec3 h=normalize(vec3(cos(w)*sqrt(1.-z*z),sin(w)*sqrt(1.-z*z),z)+nm*.9);ao+=smoothstep(0.,4.,hit(p,h,a,b));}ao/=3.;
  vec3 c;if(ground){c=mix(gshade*(.8+.2*ao),field*(.86+.14*ao),v);}
  else{float side=.5+.5*nm.z+.18*nm.x;c=mix(shade*(.62+.38*ao)*(.86+.2*side),lit,v*(.35+.65*sqrt(nl)));
   if(id==101)c*=vec3(1.,.42,.34);
   if(id==1&&abs(nm.z)<.5){float w=abs(nm.x)>.5?p.y-.4:p.x-2.2;vec2 cell=vec2(w/.52,(p.z-.5)/.62),fr=fract(cell);vec2 ix=floor(cell);
    if(fr.x>.26&&fr.x<.74&&fr.y>.2&&fr.y<.8&&p.z<7.6){float on=step(.42,fract(sin(dot(ix,vec2(12.9,78.2)))*43758.5));c=mix(c*vec3(.42,.42,.52),mix(c*.3,vec3(1.,.78,.4),on),dark);}}}
  sum+=c;}
 gl_FragColor=vec4(sum/4.,1.);}`;

  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  // hour, page colour, text, sunlit surface, shaded surface, ground shadow
  const STOPS = [
    [5.5, '#5c4a86', '#fff1dc', '#f4b9b0', '#5a4c86', '#45366e'], [7, '#f6b9a6', '#2a1440', '#fff0e2', '#a57ba4', '#b8708c'],
    [9.5, '#f9d987', '#2a1440', '#fffaf0', '#b99a9d', '#cf9560'], [12.5, '#d6ecee', '#2a1440', '#ffffff', '#a3b4c8', '#92b7c6'],
    [15.5, '#f9d268', '#2a1440', '#fffaf0', '#b9929a', '#cb8a45'], [17, '#f8b93c', '#2a1440', '#fff3df', '#a8748f', '#bd6b3e'],
    [18.4, '#f0795a', '#2a1440', '#ffe6cc', '#8d5487', '#a63f5c'], [19.4, '#5c3a78', '#fff1dc', '#d79aa6', '#4b3272', '#3a2259'], [20.5, '#1e1f4d', '#fff1dc', '#6f70a6', '#2b2c63', '#121233'],
  ].map(s => [s[0], ...s.slice(1).map(hex)]);
  const at = h => {
    let i = 0; while (i < STOPS.length - 2 && h > STOPS[i + 1][0]) i++;
    const a = STOPS[i], b = STOPS[i + 1], t = Math.max(0, Math.min(1, (h - a[0]) / (b[0] - a[0])));
    return a.slice(1).map((c, k) => k === 1 ? (t < .5 ? c : b[2]) : c.map((x, j) => x + (b[k + 1][j] - x) * t));
  };
  const css = c => `rgb(${c.map(Math.round).join(' ')})`;

  const gl = canvas.getContext('webgl', { antialias: false, preserveDrawingBuffer: false });
  let prog, scale = 1, loc = {};
  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vert)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); prog = null; }
  }
  if (prog) {
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p');
    const p = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    ['res', 'shift', 'zoom', 'dark', 'sun', 'field', 'lit', 'shade', 'gshade', 'lo', 'hi'].forEach(k => { loc[k] = gl.getUniformLocation(prog, k); });
    gl.uniform3fv(loc.lo, BOXES.flatMap(b => b.slice(0, 3))); gl.uniform3fv(loc.hi, BOXES.flatMap(b => b.slice(3)));
  } else { canvas.hidden = true; hero.querySelector('.poster').hidden = false; }

  const words = hero.querySelectorAll('[data-k]');
  let lastReach = -1;
  const draw = () => {
    const h = +range.value, k = (h - 5.5) / 15, [field, ink, lit, shade, gshade] = at(h);
    const alt = Math.sin(Math.PI * k);
    hero.style.setProperty('--field', css(field)); hero.style.setProperty('--ink', css(ink));
    document.body.style.setProperty('--ink', css(ink));
    // Kashida: the headline is drawn out as the sun gets lower
    const reach = Math.round(7 * Math.pow(1 - Math.max(0, alt), 1.1));
    if (reach !== lastReach) { lastReach = reach; words.forEach(w => { w.textContent = w.dataset.k.replace('|', 'ـ'.repeat(reach)); }); }
    sky.style.setProperty('--sx', k * 100 + '%');
    sky.style.setProperty('--sy', (112 - 2 * 204 * k * (1 - k)) / 1.2 + '%');
    const m = Math.round(h * 12) * 5;
    range.setAttribute('aria-valuetext', `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
    if (touched) out.textContent = range.getAttribute('aria-valuetext');
    if (!prog) return;
    const w = canvas.clientWidth, hh = canvas.clientHeight, narrow = w < 860;
    const dpr = Math.min(devicePixelRatio || 1, 1.6) * scale;
    const W = Math.round(w * dpr), H = Math.round(hh * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    gl.viewport(0, 0, W, H);
    // sun travels from the left, behind the viewer, to the right
    const az = 2.6 + k * 2.9, el = .08 + .9 * alt * alt;
    gl.uniform3f(loc.sun, Math.cos(az) * Math.cos(el), Math.sin(az) * Math.cos(el), Math.sin(el));
    const zoom = narrow ? Math.max(21, 17.5 * hh / w) : Math.max(17.5, 27 * hh / w);
    gl.uniform2f(loc.res, W, H); gl.uniform1f(loc.zoom, zoom);
    if (narrow) gl.uniform2f(loc.shift, -.4, -zoom * .195); else gl.uniform2f(loc.shift, zoom * w / hh * .2, -1.3);
    gl.uniform1f(loc.dark, Math.max(0, Math.min(1, (h - 18) / 1.2)));
    const c = x => x.map(v => v / 255);
    gl.uniform3fv(loc.field, c(field)); gl.uniform3fv(loc.lit, c(lit)); gl.uniform3fv(loc.shade, c(shade)); gl.uniform3fv(loc.gshade, c(gshade));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  let touched = false, queued = false, intro = 0;
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } };
  range.addEventListener('input', () => { touched = true; cancelAnimationFrame(intro); ask(); });
  new ResizeObserver(ask).observe(canvas);

  // On slow graphics, draw fewer pixels
  draw();
  let slow = false;
  if (prog) {
    const px = new Uint8Array(4), t0 = performance.now();
    draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const ms = performance.now() - t0;
    if (ms > 60) { scale = .6; slow = ms > 250; draw(); }
  }
  // Opening: the sun moves from morning to late afternoon once
  if (prog && !slow && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const end = +range.value, t0 = performance.now();
    const step = now => { const t = Math.min(1, (now - t0) / 2400), k = 1 - Math.pow(1 - t, 3); range.value = 8 + (end - 8) * k; draw(); if (t < 1) intro = requestAnimationFrame(step); };
    intro = requestAnimationFrame(step);
  }
})();
