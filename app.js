'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const ico=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const jpg=new Set(['bike','canva','cp','earth','earth-still','earth-3d','earth-elevator','earth-park']);
const photo=id=>'assets/'+id+(jpg.has(id)?'.jpeg':'.png');
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const root=document.documentElement, hero=$('#home'), nav=$('.nav'), hamburger=$('#hamburger');
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(pointer:fine)');
let paused=reduce.matches;
try{const pref=localStorage.getItem('reel-motion');if(pref)paused=pref==='off'}catch(e){}
const motion=$('#motion');
function updateMotion(){
 root.classList.toggle('still',paused);root.classList.toggle('force',!paused);
 motion.title=paused?'开启动效':'暂停动效';motion.setAttribute('aria-label',motion.title);
}
updateMotion();
const navLinks=$$('nav a,.say'),anchors=navLinks.map(a=>$(a.hash));
function markSection(){
 nav.classList.toggle('stuck',scrollY>38);
 let cur=anchors.filter(s=>s.getBoundingClientRect().top<innerHeight*.36).pop()||hero;
 if(scrollY+innerHeight>document.documentElement.scrollHeight-20)cur=anchors.at(-1);
 navLinks.forEach(a=>{let on=a.hash==='#'+cur.id; a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
function menuOpen(on){nav.classList.toggle('open',on);hamburger.setAttribute('aria-expanded',on);hamburger.setAttribute('aria-label',on?'关闭导航':'展开导航')}
hamburger.onclick=()=>menuOpen(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!hamburger.contains(e.target))menuOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menuOpen(false);hamburger.focus()}});
window.addEventListener('scroll',markSection,{passive:true});
window.addEventListener('resize',()=>{markSection();if(innerWidth>790)menuOpen(false)});
let marquees=['Moving Image','Visual Design','Game Design','AI Products','Brand Strategy','Media Buying'];
$('.belt').innerHTML=('<span>'+marquees.map(s=>'<em>'+s+'</em>'+ico('spark')).join('')+'</span>').repeat(2);
$('#honors').innerHTML=honors.map(([year,list])=>'<section class="year enter"><h3>'+year+'</h3><div>'+list.map(([title,award])=>'<p><span>'+title+'</span><b>'+award+'</b></p>').join('')+'</div></section>').join('');
const visible=new IntersectionObserver(list=>{for(let item of list)if(item.isIntersecting){item.target.classList.remove('armed');visible.unobserve(item.target)}},{threshold:.04,rootMargin:'0px 0px -4% 0px'});
$$('.enter').forEach(el=>{el.classList.add('armed');visible.observe(el)});
// Gentle buoyancy, layered parallax, and a small field of drifting points.
const canvas=$('#dust'),ctx=canvas.getContext('2d'), art=$('.medusa'),intro=$('.intro');
let width,height,points=[],mx=0,my=0,tx=0,ty=0,frame=0,seen=true;
function fit(){
 width=hero.clientWidth;height=hero.clientHeight;
 let ratio=Math.min(2,window.devicePixelRatio||1);canvas.width=width*ratio;canvas.height=height*ratio;
 ctx.setTransform(ratio,0,0,ratio,0,0);
 points=Array.from({length:Math.min(135,Math.round(width/11))},()=>({x:Math.random(),y:Math.random(),depth:Math.random(),phase:Math.random()*6.28}));
}
function draw(ms){
 frame=0; if(!seen||paused||document.hidden||project.open)return;
 mx+=(tx-mx)*.046;my+=(ty-my)*.046;let t=ms/1000;
 const sy=Math.min(1,Math.max(0,-hero.getBoundingClientRect().top/height));
 art.style.transform='translate3d('+(mx*18+sy*26)+'px,'+(my*15+sy*height*.2)+'px,0) scale('+(1+.052*sy)+')';
 intro.style.transform='translateY('+(sy*height*.08)+'px)';intro.style.opacity=Math.min(1,1.4-sy*1.65);
 ctx.clearRect(0,0,width,height);
 for(const p of points){
  let x=p.x*width+Math.cos(t*.29+p.phase)*12+mx*p.depth*37;
  let y=((p.y*height+Math.sin(p.phase+t*.4)*8+my*p.depth*27-(t%3600)*(3+p.depth*6))%height+height)%height;
  let light=(.16+p.depth*.5)*(.75+.25*Math.sin(t*1.3+p.phase));
  ctx.fillStyle='rgba(255,183,211,'+light+')';ctx.beginPath();ctx.arc(x,y,.36+p.depth**4*1.36,0,Math.PI*2);ctx.fill();
 }
 frame=requestAnimationFrame(draw)
}
function request(){if(!frame&&!paused&&seen)frame=requestAnimationFrame(draw)}
function rest(){tx=0;ty=0}
hero.addEventListener('pointermove',e=>{if(fine.matches){tx=e.clientX/width-.5;ty=e.clientY/height-.5}});
hero.onpointerleave=rest;
motion.onclick=()=>{
 paused=!paused;updateMotion();try{localStorage.setItem('reel-motion',paused?'off':'on')}catch(e){}
 if(paused){ctx.clearRect(0,0,width,height);art.style.transform='';intro.style.transform='';intro.style.opacity='';rest()}else request()
};
window.addEventListener('resize',fit);document.addEventListener('visibilitychange',request);
new IntersectionObserver(events=>{seen=events[0].isIntersecting;request()}).observe(hero);
$('.magnetic').addEventListener('pointermove',function(e){if(paused||!fine.matches)return;const r=this.getBoundingClientRect();this.style.transform='translate('+((e.clientX-r.left-r.width/2)*.11)+'px,'+((e.clientY-r.top-r.height/2)*.18)+'px)'});
$('.magnetic').onpointerleave=function(){this.style.transform=''};
let category=0,expanded=false,mode='grid';
const filters=$('#filters'),grid=$('#catalog'),more=$('#more');
const matching=()=>projects.filter(p=>!category||p.cat===category);
filters.innerHTML=categories.map((c,i)=>'<button data-cat="'+i+'">'+c+(!i?'<sup>'+projects.length+'</sup>':'')+'</button>').join('');
const slideIn=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.remove('watch');slideIn.unobserve(e.target)}},{rootMargin:'0px 0px 8% 0px'});
function render(){
 slideIn.disconnect();
 $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.cat===category));
 $$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
 const pool=matching(),showAll=category||expanded||mode==='list',items=showAll?pool:pool.slice(0,6);
 grid.classList.toggle('list',mode==='list');
 grid.innerHTML=items.map((p,i)=>'<a class="tile" data-id="'+p.id+'" href="#project/'+p.id+'" style="--point:'+(p.point||'50% 50%')+';--wait:'+Math.min(i*.035,.24)+'s"><span class="art"><img alt="" loading="lazy" decoding="async" src="'+photo(p.cover)+'"><span class="peek">查看项目</span></span><span class="tile-copy"><strong>'+safe(p.type)+'</strong><small>'+safe(p.name)+'</small></span></a>').join('');
 if(mode==='grid'&&!paused)for(const tile of grid.children){if(tile.getBoundingClientRect().top>innerHeight){tile.classList.add('watch');slideIn.observe(tile)}}
 more.hidden=!!category||mode==='list';more.dataset.open=expanded;more.setAttribute('aria-expanded',expanded);
 more.innerHTML=(expanded?'收起作品':'查看全部 '+projects.length+' 个项目')+ico('add');
 $('#results').textContent=categories[category]+'，显示 '+items.length+' 个项目';
}
filters.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||+b.dataset.cat===category)return;category=+b.dataset.cat;expanded=false;render()});
$$('[data-mode]').forEach(b=>b.onclick=()=>{if(mode!==b.dataset.mode){mode=b.dataset.mode;render()}});
more.onclick=()=>{
 expanded=!expanded;render();
 if(!expanded)$('#work').scrollIntoView();
 else{let start=grid.children[6];start.focus({preventScroll:true});start.scrollIntoView({block:'center'})}
};
const project=$('#project'),zoom=$('#zoom'),article=$('article'),big=$('#picture');
let current=null,images=[],idx=0,opener=null;
function gallery(files){
 return '<div class="gallery">'+files.map((item,i)=>{
  let [file,cap]=item.split('|'),index=images.push({file,cap})-1;
  const wide=files.length===1||(!i&&files.length%2===1&&files.length!==3);
  return '<figure class="'+(wide?'wide':'')+'"><button data-img="'+index+'" aria-label="放大查看'+cap+'"><img src="'+photo(file)+'" alt="'+cap+'" loading="lazy"><span class="corner">'+ico('add')+'</span></button><figcaption>'+cap+'</figcaption></figure>'
 }).join('')+'</div>'
}
function projectNotes(p){
 if(p.analysis){
  return '<section class="case-notes"><div><h3>投放日报与账户优化</h3><p>每天在 BI 后台核对国服四端数据，对比不同代理商、转化目标和素材类型的投放表现。</p></div><dl>'+
   p.analysis.map(([label,desc])=>'<div><dt>'+safe(label)+'</dt><dd>'+safe(desc)+'</dd></div>').join('')+'</dl></section>';
 }
 if(p.releases){
  return '<section class="releases"><div class="release-intro"><h3>抖音作品</h3><p>4 条作品合计获赞约 <strong>14.1 万</strong> 次</p></div><div class="release-grid">'+
   p.releases.map(([title,format,likes,file,url])=>'<a class="release" target="_blank" rel="noopener noreferrer" href="'+safe(url)+'" aria-label="在抖音查看'+format+'《'+safe(title)+'》，获赞 '+likes+' 次"><span class="cover"><img alt="" src="'+photo(file)+'" loading="lazy"></span><span class="release-body"><strong>'+safe(title)+'</strong><span class="release-data"><span>看'+format+'</span><span>'+likes+' 赞</span></span></span></a>').join('')+'</div></section>';
 }
 return '';
}
function openProject(p){
 current=p;images=[];$('#crumb').textContent='袁思琪  /  '+categories[p.cat];article.dataset.case=p.id;
 let pool=matching();if(!pool.includes(p)||pool.length<2)pool=projects;
 const next=pool[(pool.indexOf(p)+1)%pool.length];
 const external=p.link?'<a class="primary" href="'+safe(p.link[1])+'" rel="noopener noreferrer" target="_blank">'+p.link[0]+'</a>':'';
 const credit=p.role?'<div class="credit"><span>'+safe(p.role)+'</span><span>'+p.period+'</span></div>':'';
 article.innerHTML='<div class="case-head"><div><h2 id="projectType">'+safe(p.type)+'</h2><p id="projectName">'+safe(p.name)+'</p>'+credit+'</div>'+
 (p.id==='shining'?'<img class="game-icon" src="'+photo(p.cover)+'" alt="以闪亮之名游戏图标">':'')+'</div>'+
 '<p class="detail-description">'+safe(p.summary)+'</p><div class="project-actions">'+external+'<a class="download" href="portfolio.pdf#page='+p.page+'" target="_blank" rel="noopener">'+ico('page')+'查看原稿 PDF</a></div>'+
 projectNotes(p)+
 p.panels.map(([ttl,info,pics,metric])=>'<section class="panel '+(!pics.length?'plain':'')+'"><div class="panel-copy"><h3>'+ttl+'</h3>'+(metric?'<span class="metric">'+metric+'</span>':'')+'<p>'+info+'</p></div>'+gallery(pics)+'</section>').join('')+
 '<div class="bottom-nav"><button class="back">返回作品</button><button data-next="'+next.id+'" class="next"><small>下一个项目</small>'+safe(next.type)+'<span>'+safe(next.name)+'</span></button></div>';
 if(!project.open)project.showModal();
 project.scrollTop=0;$('#exit').focus({preventScroll:true});
 if(!paused)article.animate([{opacity:.1,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.76,.2,1)'});
}
function route(){
 const id=location.hash.split('/')[1],p=location.hash.startsWith('#project/')&&projects.find(x=>x.id===id);
 if(zoom.open)zoom.close();
 if(p)openProject(p);else if(project.open){project.close();current=null;request();if(opener?.isConnected)opener.focus({preventScroll:true});opener=null}
}
function exit(){
 if(history.state?.portfolioDialog){history.back()}else{history.replaceState(null,'','#work');route();$('#work').scrollIntoView()}
}
grid.onclick=e=>{
 const a=e.target.closest('[data-id]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();opener=a;history.pushState({portfolioDialog:true},'',a.hash);route();
};
$('#exit').onclick=exit;project.addEventListener('cancel',e=>{e.preventDefault();exit()});
article.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.hasAttribute('data-img')){idx=+btn.dataset.img;showSlide();zoom.showModal()}
 else if(btn.dataset.next){history.replaceState(history.state,'','#project/'+btn.dataset.next);route()}
 else if(btn.classList.contains('back'))exit()
});
window.addEventListener('popstate',route);window.addEventListener('hashchange',()=>{if(current?.id!==location.hash.split('/')[1])route()});
function showSlide(delta=0){
 idx=(idx+delta+images.length)%images.length;const {file,cap}=images[idx];big.classList.remove('enlarged');
 big.innerHTML='<img alt="'+cap+'" src="'+photo(file)+'">';big.scrollTop=0;big.scrollLeft=0;
 $('.pager span').textContent=cap+(images.length>1?'  ·  '+(idx+1)+' / '+images.length:'');
 $('#prevImg').hidden=$('#nextImg').hidden=images.length===1;
}
$('#prevImg').onclick=()=>showSlide(-1);$('#nextImg').onclick=()=>showSlide(1);
$('.closeZoom').onclick=()=>zoom.close();
zoom.onkeydown=e=>{if(e.key==='ArrowLeft')showSlide(-1);if(e.key==='ArrowRight')showSlide(1)};
big.onclick=e=>{if(e.target===big){zoom.close();return}const box=e.target.getBoundingClientRect();let x=(e.clientX-box.x)/box.width,y=(e.clientY-box.y)/box.height;
 if(big.classList.toggle('enlarged')){big.scrollLeft=x*big.scrollWidth-big.clientWidth/2;big.scrollTop=y*big.scrollHeight-big.clientHeight/2}};
let touch;big.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
big.addEventListener('touchend',e=>{if(!touch||big.classList.contains('enlarged'))return;let end=e.changedTouches[0],dx=end.clientX-touch.clientX;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(end.clientY-touch.clientY)*1.5)showSlide(dx<0?1:-1)},{passive:true});
let notice;
$('#copyMail').onclick=async()=>{
 const address='853785107@qq.com';let copied=false;
 try{await navigator.clipboard.writeText(address);copied=true}catch(e){
 const r=document.createRange();r.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(r);
 try{copied=document.execCommand('copy')}catch(err){}if(copied)getSelection().removeAllRanges()}
 $('.toast').textContent=copied?'邮箱地址已复制':'已选中邮箱，请复制';$('.toast').classList.add('show');clearTimeout(notice);notice=setTimeout(()=>$('.toast').classList.remove('show'),2200)
};
render();fit();markSection();route();request();
window.addEventListener('load',()=>{if(location.hash&&!location.hash.includes('/')){const target=document.getElementById(location.hash.substring(1));if(target&&scrollY<2)target.scrollIntoView({behavior:'instant'})}markSection()});
