/* Each instrument renders a still on load. Frames run while an instrument
   is being played or while its release animation settles. */
(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const styles = document.createElement('style');
  styles.textContent = `
    .instrument{display:block;width:100%;height:100%;pointer-events:none}
    .work-unit{min-width:0;display:grid;grid-template-rows:auto 1fr;border:1px solid #55363d;border-radius:16px;overflow:hidden;background:#160e12;transition:border-color .3s}
    .work-unit:focus-within,.work-unit:hover{border-color:#ff6677}
    .work-unit .workcard{border:0;border-radius:0;min-height:220px;box-shadow:none;background:linear-gradient(145deg,#24181d,#101011)}
    .work-unit .workcard h3{margin-top:24px}
    .play-plate,.motion-strip{font:inherit;text-align:left;color:white;position:relative;display:block;width:100%;padding:0;border:0;overflow:hidden;background:radial-gradient(ellipse at 60% 70%,#43131f,#190f15 64%,#100e10);cursor:crosshair}
    .play-plate{height:clamp(150px,16vw,235px);border-bottom:1px solid #55363d}
    .play-plate:focus-visible,.motion-strip:focus-visible{outline:2px solid white;outline-offset:-3px}
    .play-plate span,.motion-strip span{position:absolute;left:14px;bottom:10px;font:600 10px 'Syne',sans-serif;letter-spacing:.08em;background:#120d11dc;border:1px solid #78505b;border-radius:100px;padding:4px 10px;pointer-events:none}
    .motion-strip{height:clamp(76px,10vw,130px);border-block:1px solid #523039}
    .statement>.motion-strip,.tracks>.motion-strip{margin-top:0}
    .about .motion-strip{grid-column:1/-1}
    .article-head .motion-strip,.page-header .motion-strip{margin:18px 0}
    .hero .visual{isolation:isolate}.hero .visual>.instrument{position:absolute;inset:0;z-index:-1}
    .motion-switch{font:600 11px 'Syne',sans-serif;color:white;background:#21171b;border:1px solid #73525b;border-radius:30px;padding:8px 12px;cursor:pointer}
    .motion-switch:hover{border-color:#ff687b}
    .top,.site-top{background-image:linear-gradient(105deg,transparent 30%,#ff29471c 49%,transparent 65%);background-size:230% 100%;background-position:var(--nav-light,100%) 0}
    :is(.article-body,.portfolio-index) h2{border-image:linear-gradient(90deg,#eb263b var(--page-read,0%),#3c3035 var(--page-read,0%)) 1}
    .quiet-site *,.quiet-site *::before,.quiet-site *::after{animation-play-state:paused!important;transition-duration:0s!important;scroll-behavior:auto!important}
    .quiet-site :is(.reveal,.inner-reveal){opacity:1!important;transform:none!important}
  `;
  document.head.append(styles);
  let quiet = preference.matches;
  try {quiet ||= localStorage.getItem('portfolio-motion') === 'quiet';} catch {}
  const redraw = [];
  const controls = document.createElement('button');
  controls.type = 'button';controls.className = 'motion-switch';
  const footer = document.querySelector('.site-footer-inner,.footer');
  footer?.append(controls);
  function applyMode(){
    root.classList.toggle('quiet-site',quiet);
    controls.textContent = quiet ? 'Enable motion' : 'Pause motion';
    redraw.forEach(refresh=>refresh());
  }
  controls.addEventListener('click',()=>{
    quiet=!quiet;
    try{localStorage.setItem('portfolio-motion',quiet?'quiet':'active');}catch{}
    applyMode();
  });
  preference.addEventListener('change',()=>{quiet=preference.matches;applyMode();});
  const tau=Math.PI*2;
  const palettes=['#ff5066','#ff8795','#ffd1cf','#d32848'];
  function instrument(host,kind){
    const c=document.createElement('canvas');
    c.className='instrument';c.setAttribute('aria-hidden','true');host.prepend(c);
    const g=c.getContext('2d');if(!g)return;
    let width=1,height=1,time=0,previous=0,raf=0,end=0,variant=0,px=.5,py=.5;
    const stroke=(points,color,weight=1)=>{
      g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
      g.strokeStyle=color;g.lineWidth=weight;g.stroke();
    };
    function render(){
      const w=width,h=height,a=quiet?0:time,mode=variant%4;
      const tint=palettes[mode],cx=w*(.45+px*.12),cy=h*(.42+py*.12);
      g.clearRect(0,0,w,h);
      g.save();g.translate(cx,cy);
      const n=kind==='atlas'?20:kind==='iris'?32:kind==='vault'?13:kind==='orbit'?7:kind==='signal'?12:16;
      for(let j=0;j<n;j++){
        const points=[],f=j/(n-1),phase=a*(.8+mode*.15)+px*2;
        if(kind==='atlas'||kind==='signal'){
          for(let k=0;k<=70;k++){
            const t=k/70,u=t*2-1;
            const envelope=Math.exp(-Math.pow((t-px)*3.1,2));
            const wave=kind==='atlas'?Math.sin(t*7+phase+f*3)*.65+Math.cos(t*11-phase+f)*.35:Math.sin(t*(18+mode*5)+phase*2+f*4);
            points.push([u*w*.62,(f-.5)*h*.66-wave*envelope*h*(.13+.14*py)]);
          }
        }else if(kind==='iris'||kind==='orbit'){
          const radius=Math.min(w*.36,h*.40);
          for(let k=0;k<=48;k++){
            const u=k/48,theta=kind==='iris'?tau*(f*.98+u*.36)+phase*.32:tau*u;
            const r=kind==='iris'?radius*(.29+u*.84):radius*(.63+f*.75);
            const sx=Math.cos(theta)*r,sy=Math.sin(theta)*r*(kind==='orbit'?.27+.29*f:.86);
            const spin=kind==='orbit'?f*2.7+phase*.18:0;
            points.push([sx*Math.cos(spin)-sy*Math.sin(spin),sx*Math.sin(spin)+sy*Math.cos(spin)]);
          }
        }else{
          const ang=phase*.28+mode*.38,box=Math.min(w*.22,h*.32),level=(f-.5)*box*1.35;
          for(let k=0;k<=4;k++){
            const b=ang+k*Math.PI/2+(kind==='vault'?f*.36:f*(.85+py*.9));
            points.push([Math.cos(b)*box,Math.sin(b)*box*.42+level]);
          }
        }
        g.globalAlpha=.35+f*.6;stroke(points,j%5===0?'#ffe9e8':tint,j%5===0?1.7:1);
        const step=Math.floor(((a*.25+f*.67+mode*.15)%1)*(points.length-1));
        if(j%3===0){const [x,y]=points[step];g.fillStyle='#ffdad9';g.fillRect(x-1.6,y-1.6,3.2,3.2);}
      }
      g.restore();
    }
    function tick(now){
      time+=Math.min(.05,(now-previous)/1000);previous=now;render();
      raf=!quiet&&now<end?requestAnimationFrame(tick):0;
    }
    function play(ms){
      if(quiet){render();return;}
      end=performance.now()+ms;
      if(!raf){previous=performance.now();raf=requestAnimationFrame(tick);}
    }
    const size=()=>{
      width=c.clientWidth;height=c.clientHeight;
      const dpi=Math.min(devicePixelRatio||1,2);
      c.width=Math.round(width*dpi);c.height=Math.round(height*dpi);
      g.setTransform(dpi,0,0,dpi,0,0);render();
    };
    new ResizeObserver(size).observe(c);size();redraw.push(render);
    host.addEventListener('pointermove',ev=>{
      if(quiet)return;
      const rect=host.getBoundingClientRect();
      px=(ev.clientX-rect.left)/rect.width;py=(ev.clientY-rect.top)/rect.height;play(1300);
    });
    host.addEventListener('focus',()=>play(1300));
    host.addEventListener('click',()=>{variant++;play(3200);});
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>{
        if(entries[0].isIntersecting){play(1900);observer.disconnect();}
      });observer.observe(host);
    }
    return ms=>play(ms);
  }
  function plate(kind,label,cls){
    const el=document.createElement('button');el.className=cls;el.type='button';
    const caption=document.createElement('span');caption.textContent=label+' ↻';el.append(caption);
    el.setAttribute('aria-label',label);return el;
  }
  const presets=[['atlas','Reshape the terrain'],['iris','Rotate the aperture'],['coil','Twist the chassis'],['vault','Fan the archive']];
  document.querySelectorAll('.workcard').forEach((link,i)=>{
    const [kind,label]=presets[i%presets.length],wrap=document.createElement('div'),visual=plate(kind,label,'play-plate');
    wrap.className='work-unit';link.before(wrap);wrap.append(visual,link);
    const play=instrument(visual,kind);
    link.addEventListener('pointerenter',()=>play(1800));link.addEventListener('focus',()=>play(1800));
  });
  const hero=document.querySelector('.hero .visual');
  if(hero)instrument(hero,'orbit');
  for(const [selector,kind,label] of [
    ['.statement','signal','Modulate the signal'],['.about','atlas','Shift the contours'],
    ['.article-head,.page-header','signal','Trace the waveform'],['.project-page','coil','Rotate the assembly']
  ]){
    const target=document.querySelector(selector);if(!target)continue;
    const el=plate(kind,label,'motion-strip');target.append(el);instrument(el,kind);
  }
  if(footer){const el=plate('orbit','Spin the orbits','motion-strip');footer.closest('footer').before(el);instrument(el,'orbit');}
  const nav=document.querySelector('.top,.site-top');
  nav?.addEventListener('pointermove',e=>{if(!quiet)nav.style.setProperty('--nav-light',(100-e.clientX/innerWidth*100)+'%');});
  addEventListener('scroll',()=>root.style.setProperty('--page-read',(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+'%'),{passive:true});
  // Render the release above the card edges so the burst can cross the grid.
  const layer=document.createElement('canvas');
  layer.setAttribute('aria-hidden','true');
  Object.assign(layer.style,{position:'fixed',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:'32'});
  document.body.append(layer);
  const ink=layer.getContext('2d');
  if(ink){
    let particles=[],frame=0,last=0;
    function fit(){
      const d=Math.min(devicePixelRatio||1,2);
      layer.width=Math.round(layer.clientWidth*d);layer.height=Math.round(layer.clientHeight*d);
      ink.setTransform(d,0,0,d,0,0);
    }
    fit();addEventListener('resize',fit,{passive:true});
    function release(now){
      const dt=Math.min(.04,(now-last)/1000);last=now;
      ink.clearRect(0,0,layer.clientWidth,layer.clientHeight);
      particles=quiet?[]:particles.filter(p=>p.life>0);
      for(const p of particles){
        p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=95*dt;p.spin+=p.turn*dt;
        ink.save();ink.translate(p.x,p.y);ink.rotate(p.spin);ink.globalAlpha=Math.min(1,Math.max(0,p.life*2.7));
        ink.strokeStyle=p.color;ink.fillStyle=p.color;ink.lineWidth=1.5;
        ink.beginPath();
        if(p.type==='neural'){ink.arc(0,0,p.size*.6,0,tau);ink.fill();ink.moveTo(0,0);ink.lineTo(p.size*2,0);}
        else if(p.type==='arm'){ink.rect(-p.size*.5,-p.size*.5,p.size,p.size);ink.moveTo(p.size,0);ink.lineTo(p.size*2,0);}
        else{ink.moveTo(-p.size*2,0);ink.lineTo(p.size,-p.size*.42);ink.lineTo(p.size*.5,p.size*.42);ink.closePath();}
        ink.stroke();ink.restore();
      }
      frame=particles.length?requestAnimationFrame(release):0;
    }
    function splash(target,x,y,count){
      if(quiet)return;
      const type=target.dataset.scene||'shard';
      for(let j=0;j<count;j++){
        const a=tau*(j+Math.random()*.7)/count,speed=85+Math.random()*245;
        particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-62,life:.45+Math.random()*.65,
          size:1.6+Math.random()*3,spin:a,turn:Math.random()*5-2.5,color:palettes[j%4],type});
      }
      particles=particles.slice(-100);
      if(!frame){last=performance.now();frame=requestAnimationFrame(release);}
    }
    for(const target of document.querySelectorAll('.field-cell,.play-plate,.motion-strip')){
      target.addEventListener('click',e=>{
        const rect=target.getBoundingClientRect();
        splash(target,e.detail?e.clientX:rect.left+rect.width/2,e.detail?e.clientY:rect.top+rect.height/2,36);
      });
      target.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')splash(target,e.clientX,e.clientY,12);});
    }
  }
  // A single continuous scene unfolds from a terrain scan into a helix and
  // then concentric orbits. Scrolling controls the shape; time drives its flow.
  const sceneCanvas = document.createElement('canvas');
  sceneCanvas.setAttribute('aria-hidden', 'true');
  sceneCanvas.className = 'scroll-environment';
  document.body.append(sceneCanvas);
  const homepage = !!document.querySelector('.hero');
  const sceneStyle = document.createElement('style');
  sceneStyle.textContent = `
    .scroll-environment {position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;mix-blend-mode:screen}
    .quiet-site .scroll-environment {display:none}
    .work-unit {perspective:900px}
    @media(prefers-reduced-motion:no-preference){
      html:not(.quiet-site) .work-unit .play-plate canvas {transform:perspective(700px) rotateX(var(--scene-tilt,0deg)) scale(1.05);transform-origin:center}
    }
  `;
  document.head.append(sceneStyle);
  const surface=sceneCanvas.getContext('2d');
  if(surface){
    let w=1,h=1,request=0,stamp=0,clock=0,px=.68,py=.5,aimX=px,aimY=py;
    const clamp=n=>Math.max(0,Math.min(1,n));
    const mix=(a,b,f)=>a+(b-a)*f;
    const smooth=n=>{const f=clamp(n);return f*f*(3-2*f);};
    let scroll=0,blend=0;
    function position(){
      scroll=clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));
      root.style.setProperty('--scene-tilt',((scroll-.4)*12).toFixed(2)+'deg');
    }
    function dimensions(){
      w=innerWidth;h=innerHeight;
      const d=Math.min(devicePixelRatio||1,1.5);
      sceneCanvas.width=Math.round(w*d);sceneCanvas.height=Math.round(h*d);
      surface.setTransform(d,0,0,d,0,0);position();
    }
    function paint(now){
      request=0;
      if(quiet||document.hidden){surface.clearRect(0,0,w,h);return;}
      request=requestAnimationFrame(paint);
      if(now-stamp<32)return;
      clock+=Math.min(.07,(now-stamp)/1000);stamp=now;
      px=mix(px,aimX,.09);py=mix(py,aimY,.09);blend=mix(blend,scroll,.14);
      surface.clearRect(0,0,w,h);
      const braid=smooth((blend-.08)/.38),orbit=smooth((blend-.52)/.38);
      const rows=homepage?(w<600?14:22):7, steps=w<600?48:78;
      const radius=Math.min(w*.38,h*.38);
      const mobile=w<680;
      const cx=w*(homepage?(mobile?.69:.76):1.03),cy=h*(homepage?.54:.56);
      const drift=clock*.48, alpha=homepage?(mobile?.44:.64):.22;
      surface.save();
      if(!homepage){surface.beginPath();surface.rect(0,0,w*.04,h);surface.rect(w*.94,0,w*.06,h);surface.clip();}
      for(let j=0;j<rows;j++){
        const f=j/(rows-1), angle=f*tau+drift;
        surface.beginPath();
        for(let i=0;i<=steps;i++){
          const u=i/steps,t=u*tau;
          const ridge=Math.sin(t*1.35+drift+f*2.7)*.10+Math.cos(t*2.4-drift*.6+f)*.045;
          const landX=w*(.06+u*1.1)+(f-.5)*w*.15;
          const landY=h*(.61+f*.42+ridge)-Math.sin(u*Math.PI)*h*.21;
          const helixX=cx+Math.sin(angle+t*1.3)*radius*(.52+u*.36);
          const helixY=h*(u*1.05-.025)+Math.cos(angle+t*1.3)*radius*.16;
          const ringX=cx+Math.cos(t+drift*.22)*radius*(.45+f*.8);
          const ringY=cy+Math.sin(t+drift*.22)*radius*(.28+f*.8)+Math.cos(t)*radius*(f-.5)*.8;
          let x=mix(mix(landX,helixX,braid),ringX,orbit);
          let y=mix(mix(landY,helixY,braid),ringY,orbit);
          const dx=px*w-x,dy=py*h-y,force=Math.exp(-(dx*dx+dy*dy)/(radius*radius*.52));
          x+=dx*force*.37;y+=dy*force*.37;
          if(i)surface.lineTo(x,y);else surface.moveTo(x,y);
        }
        surface.strokeStyle=j%6===0?'rgba(255,117,131,'+alpha+')':'rgba(242,31,63,'+alpha*.53+')';
        surface.lineWidth=j%6===0?1.5:.85;surface.stroke();
      }
      surface.restore();
    }
    function resume(){
      cancelAnimationFrame(request);request=0;stamp=performance.now();
      if(quiet||document.hidden)surface.clearRect(0,0,w,h);
      else request=requestAnimationFrame(paint);
    }
    addEventListener('pointermove',ev=>{aimX=ev.clientX/w;aimY=ev.clientY/h;},{passive:true});
    addEventListener('scroll',position,{passive:true});
    addEventListener('resize',dimensions,{passive:true});
    document.addEventListener('visibilitychange',resume);
    redraw.push(resume);dimensions();
  }
  applyMode();
})();
