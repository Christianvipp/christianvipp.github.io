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
    .play-plate{font:inherit;text-align:left;color:white;position:relative;display:block;width:100%;padding:0;border:0;overflow:hidden;background:radial-gradient(ellipse at 60% 70%,#43131f,#190f15 64%,#100e10);cursor:crosshair}
    .play-plate{height:clamp(150px,16vw,235px);border-bottom:1px solid #55363d}
    .play-plate:focus-visible{outline:2px solid white;outline-offset:-3px}
    .play-plate span{position:absolute;left:14px;bottom:10px;font:600 10px 'Syne',sans-serif;letter-spacing:.08em;background:#120d11dc;border:1px solid #78505b;border-radius:100px;padding:4px 10px;pointer-events:none}
    .ring,.ring::before,.ring::after{animation:none}
    .ambient-glow{display:none}
    .research-photo .photo-frame{display:block;position:relative;overflow:hidden;isolation:isolate}
    .photo-frame>img{visibility:visible}
    .photo-frame canvas,.photo-frame .photo-detail{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
    .research-photo .photo-frame img,.photo-frame canvas{transform:none;transition:none}
    .photo-detail{object-fit:cover;mask-image:linear-gradient(112deg,transparent 23%,black 42%,black 50%,transparent 72%);mask-size:230% 100%}
    .research-photo .photo-frame .photo-detail{filter:brightness(1.38) saturate(1.2)}
    .photo-frame .photo-detail,.photo-frame canvas{display:none}
    .photo-running .photo-frame{animation:var(--shot) var(--duration) ease-in-out infinite alternate}
    .photo-running .photo-detail{display:block;animation:light-pass 5s ease-in-out infinite alternate}
    .photo-running .robot-ready{display:block;filter:saturate(.88)}
    .photo-running summary:focus-visible .photo-frame,.photo-running[open] .photo-frame{animation-duration:calc(var(--duration) * .78)}
    @keyframes rack-travel{from{transform:scale(1.14) translate(-4%,1%)}to{transform:scale(1.23) translate(5%,-2%)}}
    @keyframes board-travel{from{transform:scale(1.09) translate(1%,2%)}to{transform:scale(1.32) translate(-4%,-4%)}}
    @keyframes robot-travel{from{transform:scale(1.04) translateY(1%)}to{transform:scale(1.10) translateY(-1.5%)}}
    @keyframes light-pass{from{mask-position:100% 0}to{mask-position:0 0}}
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
      const n=kind==='atlas'?20:kind==='vault'?13:16;
      for(let j=0;j<n;j++){
        const points=[],f=j/(n-1),phase=a*(.8+mode*.15)+px*2;
        if(kind==='atlas'){
          for(let k=0;k<=70;k++){
            const t=k/70,u=t*2-1;
            const envelope=Math.exp(-Math.pow((t-px)*3.1,2));
            const wave=Math.sin(t*7+phase+f*3)*.65+Math.cos(t*11-phase+f)*.35;
            points.push([u*w*.62,(f-.5)*h*.66-wave*envelope*h*(.13+.14*py)]);
          }
        }else if(kind==='panels'){
          const x=(f-.5)*w*.67,y=Math.sin(f*4+phase)*h*.11;
          points.push([x-9,-h*.23+y],[x+10,-h*.32+y],[x+10,h*.18+y],[x-9,h*.27+y],[x-9,-h*.23+y]);
        }else{
          const ang=phase*.28+mode*.38,box=Math.min(w*.22,h*.32),level=(f-.5)*box*1.35;
          for(let k=0;k<=4;k++){
            const b=ang+k*Math.PI/2+(kind==='vault'?f*.36:0);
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
  const presets=[['atlas','Reshape the terrain'],['panels','Shift the panels'],['chassis','Turn the chassis'],['vault','Fan the archive']];
  document.querySelectorAll('.workcard').forEach((link,i)=>{
    const [kind,label]=presets[i%presets.length],wrap=document.createElement('div'),visual=plate(kind,label,'play-plate');
    wrap.className='work-unit';link.before(wrap);wrap.append(visual,link);
    const play=instrument(visual,kind);
    link.addEventListener('pointerenter',()=>play(1800));link.addEventListener('focus',()=>play(1800));
  });
  const nav=document.querySelector('.top,.site-top');
  nav?.addEventListener('pointermove',e=>{if(!quiet)nav.style.setProperty('--nav-light',(100-e.clientX/innerWidth*100)+'%');});
  addEventListener('scroll',()=>root.style.setProperty('--page-read',(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+'%'),{passive:true});
  // Warp narrow bands of the original photograph around the neck. Mapping in
  // source coordinates keeps the pivot in place across portrait and wide crops.
  function robotPortrait(frame, photo) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};
    canvas.setAttribute('aria-hidden', 'true');
    frame.append(canvas);
    let active = false;
    let request = 0;
    let last = 0;
    let angle = 0;
    function paint(now) {
      request = 0;
      if (!active || !photo.naturalWidth) return;
      if (!last || now - last >= 40) {
        angle += Math.min(80, last ? now - last : 0) * .0014;
        last = now;
        const w = canvas.width, h = canvas.height;
        const iw = photo.naturalWidth, ih = photo.naturalHeight;
        const zoom = Math.max(w / iw, h / ih);
        const dw = iw * zoom, dh = ih * zoom;
        const ox = (w - dw) / 2, oy = (h - dh) * .4;
        ctx.drawImage(photo, ox, oy, dw, dh);
        const turn = Math.sin(angle) * .023;
        for (let row = 10; row < 70; row++) {
          const y = row / 100, band = ih / 100;
          const weight = Math.sin(Math.PI * (row - 10) / 60) ** 1.4;
          const drift = turn * weight;
          const source = [.25, .42, .69, .83];
          const target = [.25, .42 + drift, .69 + drift * .82, .83];
          for (let j = 0; j < 3; j++) {
            ctx.drawImage(photo, source[j]*iw, y*ih, (source[j+1]-source[j])*iw, band,
              ox+target[j]*dw, oy+y*dh, (target[j+1]-target[j])*dw+.35, dh/100+.45);
          }
        }
        canvas.classList.add('robot-ready');
      }
      request = requestAnimationFrame(paint);
    }
    function start() {
      if (active && !request && photo.naturalWidth) request = requestAnimationFrame(paint);
    }
    new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.max(1, Math.round(frame.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(frame.clientHeight * ratio));
      last = 0;
      start();
    }).observe(frame);
    photo.addEventListener('load', start);
    return enabled => {
      active = enabled;
      if (active) start();
      else { cancelAnimationFrame(request); request = 0; last = 0; }
    };
  }

  const shots = [
    {name:'rack-travel', duration:'5.8s'},
    {name:'board-travel', duration:'6.4s'},
    {name:'robot-travel', duration:'5.2s'}
  ];
  document.querySelectorAll('.research-photo').forEach((card, index) => {
    const photo = card.querySelector('summary img');
    const shot = shots[index];
    if (!photo || !shot) return;
    const frame = document.createElement('span');
    frame.className = 'photo-frame';
    photo.before(frame);
    frame.append(photo);
    card.style.setProperty('--shot', shot.name);
    card.style.setProperty('--duration', shot.duration);
    let togglePortrait;
    if (shot.name === 'robot-travel') {
      togglePortrait = robotPortrait(frame, photo);
    } else {
      const detail = photo.cloneNode(false);
      detail.alt = '';
      detail.setAttribute('aria-hidden','true');
      detail.className = 'photo-detail';
      frame.append(detail);
    }
    let visible = false;
    function refresh() {
      const running = visible && !quiet && !document.hidden;
      card.classList.toggle('photo-running', running);
      togglePortrait?.(running);
    }
    redraw.push(refresh);
    document.addEventListener('visibilitychange', refresh);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    }, {threshold:0}).observe(card);
  });
  applyMode();
})();
