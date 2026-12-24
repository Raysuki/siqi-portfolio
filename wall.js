'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const studio=$('#studio'), shelf=$('#shelf'), player=$('#player'), sleeve=$('#sleeve'), platter=$('#platter'), wall=$('#wall'), strip=$('#strip'), arm=$('#arm'), sheet=$('#sheet'), paper=$('#paper'), light=$('#light'), song=$('#song');
const jpg=new Set(['bike','canva','cp','earth','earth-still','earth-3d','earth-elevator','earth-park']);
const asset=path=>path;
const photo=id=>asset('assets/'+id+(id.startsWith('photos/')?'':jpg.has(id)?'.jpeg':'.png'));
const icon=(id,flip=false)=>'<svg aria-hidden="true" class="'+(flip?'flip':'')+'"><use href="#i-'+id+'"/></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(2,'0'), wrap=i=>(i%projects.length+projects.length)%projects.length;
// Keep the physical jackets and artwork tied to stable project IDs.
const jackets={
 canva:[0,'游出天际','#ff8bb3'],quixote:[1,'堂吉诃德','#ffce63'],shining:[2,'以闪亮之名','#ffb5bb'],
 model:[3,'三维建模','#cbc1ed'],colink:[4,'CoLink','#459e99'],chando:[5,'自然堂','#8c75bc'],
 earth:[6,'流浪地球','#4d6889'],'brand-life':[7,'品牌养成','#f6856c'],wild:[8,'卡士乳业','#e6e1c9'],
 gala:[9,'春晚混剪','#c93c42'],ads:[10,'海外广告','#174945'],breakfast:[11,'满分早餐','#ffbb42'],
 characters:[12,'双子创星','#f4e5cf'],stitch:[13,'缝线','#20212b'],profileflow:[14,'简流','#8ba5ea'],
 lafuma:[15,'乐飞叶','#43838b'],personal:[16,'牛战士','#f695b5'],you:[17,'友U邦','#ecdbbe'],
 photography:[18,'旅途与日常','#ffa384']
};
projects.sort((a,b)=>a.cat-b.cat);
const jacket=i=>jackets[projects[i].id];
const labelInk=i=>[5,6,9,10,13,15].includes(jacket(i)[0])?'#fffcf2':'#17171c';
const uid=i=>'RS – '+pad(i+1);
// The contact sheet supplies all thumbnails immediately. Only visible, larger
// jackets request the detailed print, with the thumbnail retained underneath.
const fast=name=>asset('assets/fast/'+name+'.webp');
function art(i){
 const [slot,,tone]=jacket(i);
 const location=(slot%5*25)+'% '+(Math.floor(slot/5)*100/3)+'%';
 return '<span class="art" aria-hidden="true" data-id="'+projects[i].id+'" data-slot="'+slot+'" style="--jacket:'+tone+';--type:'+labelInk(i)+'"><span class="illustration" style="background-position:'+location+'"></span><span class="print"><b>'+uid(i)+'</b><i></i></span><span class="imprint">Raysuki'+icon('star')+'</span></span>';
}
function sharpenArt(el,priority='auto'){
 if(!el||el.querySelector('img'))return;
 const img=new Image();
 img.alt='';img.decoding='async';img.fetchPriority=priority;
 img.onload=()=>img.classList.add('ready');
 img.onerror=()=>img.remove();
 img.src=fast('cover-'+el.dataset.slot);
 el.querySelector('.illustration').append(img);
}
const tilesObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting&&entry.target.isConnected){
  tilesObserver.unobserve(entry.target);
  sharpenArt(entry.target);
 }
},{root:paper,rootMargin:'90px 0px'}):null;
const introMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const curve='cubic-bezier(.22,.78,.22,1)';
function move(el,keys,ms,delay=0,easing=curve){
 if(introMotion.matches||!el.animate)return;
 return el.animate(keys,{duration:ms,delay,easing,fill:'backwards'});
}
let pos=0,view='disc',cw=138,mode='',category=0,detail=-1,shown=[],zoom=0,toastTimer,layoutFrame,openedFrom='';
const rack=$('#rack');
const spines=projects.map((p,i)=>{
 if(p.cat!==projects[i-1]?.cat){
  const divider=document.createElement('button');
  divider.className='bookend';
  divider.dataset.category=p.cat;
  divider.setAttribute('aria-label','浏览分类 '+categories[p.cat]);
  divider.setAttribute('aria-haspopup','dialog');
  divider.title='查看'+categories[p.cat];
  divider.innerHTML='<i></i><span>'+esc(categories[p.cat])+'</span><b></b>';
  divider.onclick=()=>{hideTip();category=p.cat;route('index')};
  rack.append(divider);
 }
 const [,short,color]=jacket(i);
 let b=document.createElement('button');
 b.className='spine'; b.dataset.n=i;
 b.setAttribute('aria-label','取出 '+p.name+'，'+p.type);
 b.setAttribute('aria-pressed','false');
 b.style.cssText='--txt:'+labelInk(i)+';--spine:'+color+';--ht:'+(90+(11*i+7)%9)+'%;--tilt:'+((i*37)%17/12-.71)+'deg';
 b.innerHTML='<b>'+pad(i+1)+'</b><span>'+short+'</span>'+icon('record');
 b.addEventListener('click',()=>{hideTip();if(i===pos&&view==='disc')putBack();else pull(i,b)});
 b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))showTip(i,b)});
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')showTip(i,b)});
 b.addEventListener('pointerleave',hideTip);b.addEventListener('blur',hideTip);
 rack.append(b);return b;
});
rack.style.setProperty('--slots',rack.children.length);
function revealSpine(i){
 if(shelf.scrollWidth<=shelf.clientWidth)return;
 const el=spines[i],x=el.offsetLeft,edge=shelf.scrollLeft;
 const gutter=el.offsetWidth*1.4;
 if(x<edge+gutter || x+el.offsetWidth>edge+shelf.clientWidth-gutter){
  shelf.scrollLeft=x-shelf.clientWidth*.48;
 }
}
shelf.addEventListener('scroll',hideTip,{passive:true});
function showTip(i,b){
 const tip=$('#tip'),r=b.getBoundingClientRect(),p=projects[i];
 tip.innerHTML=esc(p.name)+'<span>'+p.type+'</span>';tip.hidden=false;
 tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,r.left+r.width/2-tip.offsetWidth/2))+'px';
 tip.style.top=(r.top-tip.offsetHeight-r.height*.12-9)+'px';
}
function hideTip(){$('#tip').hidden=true}
const covers=projects.map((p,i)=>{
 const b=document.createElement('button');
 b.className='cover';b.dataset.n=i;b.setAttribute('aria-label',p.name);
 b.innerHTML=art(i);strip.append(b);return b;
});
let wallTimer;
function refreshWallArt(){
 if(view!=='wall'||sheet.open)return;
 const show=Math.ceil(strip.clientWidth/(2.23*cw));
 for(let offset=-show;offset<=show;offset++){
  if(offset&&cw*devicePixelRatio<=144)continue;
  sharpenArt(covers[wrap(pos+offset)].firstElementChild,offset?'low':'high');
 }
}
function row(offset=0){
 covers.forEach((b,i)=>{
   const half=Math.floor(projects.length/2),n=wrap(i-pos+half)-half;
   const x=n*cw*1.115+Math.sign(n)*cw*.26;
   b.style.setProperty('--x',(x+offset)+'px');b.style.setProperty('--scale',n===0?1.42:1);
   b.style.opacity=Math.abs(n)>5?0:1;
   b.style.visibility=Math.abs(n)>6?'hidden':'visible';
   b.setAttribute('aria-pressed',i===pos);b.tabIndex=n===0?0:-1;
 });
 clearTimeout(wallTimer);
 if(view==='wall'&&!offset)wallTimer=setTimeout(refreshWallArt,110);
 const p=projects[pos];
 $('#centerName').innerHTML=p.type+'<small>'+esc(p.name)+'</small>';
}
function updateSpines(){
 spines.forEach((b,i)=>{b.setAttribute('aria-pressed',i===pos&&view==='disc');b.setAttribute('aria-label',i===pos&&view==='disc'?'收回 '+projects[i].name:'取出 '+projects[i].name+'，'+projects[i].type)});
 $$('#views [data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
 studio.dataset.mode=view;
 $$('.bookend').forEach(b=>b.classList.toggle('current',Number(b.dataset.category)===projects[pos].cat));
 revealSpine(pos);
}
function fit(){
 const w=studio.clientWidth,h=studio.clientHeight,ratio=w/h;
 const stack=(ratio<1.09||w<760&&ratio<1.21),phone=w<726&&stack;
 studio.classList.toggle('stack',stack);studio.classList.toggle('phone',phone);
 const rw=stack?Math.max(w*1.28,Math.min(w*1.46,h*1.24)):Math.max(w*1.155,Math.min(h*1.88,w*1.37));
 const rh=rw*(1340/2400);
 const safe=phone?getComputedStyle(studio):null;
 const topInset=phone?(parseFloat(safe.getPropertyValue('--safe-top'))||0):0;
 const bottomInset=phone?(parseFloat(safe.getPropertyValue('--safe-bottom'))||0):0;
 const lh=h-Math.max(bottomInset,Math.min(rh*.254,h*(stack?.196:.217)));
 const seam=lh-rh*(993/1340-.474);
 const header=Math.min(w*(phone?.927:stack?.824:.80),rw*.563);
 // Anchor the header to the visible viewport, never to the height of the room.
 const headY=phone?topInset+Math.max(27,Math.min(h*.046,40)):Math.max(stack?38:28,Math.min(h*.15,Math.max(seam,0)*.146+Math.min(h*.079,56)));
 const sh=phone?Math.min(h*.124,w*.277):Math.min(lh*.182,rw*.14,stack?h*.13:h*.151);
 const sw=phone?w*.89:Math.min(rw*.495,sh*6.5,w*.74);
 const availY=phone?headY+Math.max(68,Math.min(82,h*.105)):headY+(stack?h*.045:Math.min(h*.056,48));
 const endY=lh-sh*1.16;
 const d=stack?Math.min(w*.465,(endY-availY)*.587):Math.min(header*.326,(endY-availY)*.901,h*.375);
 const mid=availY+(endY-availY)*(phone?.50:.489);
 cw=Math.min(header*(stack?.31:.153),d*(stack?.615:.475));
 const css={'--headW':header,'--headY':headY,'--seam':seam,'--rw':rw,'--rh':rh,'--mid':mid,'--lh':lh,'--sh':sh,'--shelfW':sw,'--d':d,'--cw':cw,'--available':endY-availY};
 for(let [key,v] of Object.entries(css))studio.style.setProperty(key,v+'px');
 if(phone)studio.style.setProperty('--headW',(w*.914)+'px');
 row();hideTip();revealSpine(pos);
}
function scheduleFit(){
 cancelAnimationFrame(layoutFrame);
 layoutFrame=requestAnimationFrame(fit);
}
window.addEventListener('resize',scheduleFit);
window.addEventListener('pageshow',scheduleFit);
window.visualViewport?.addEventListener('resize',scheduleFit);
if('ResizeObserver' in window)new ResizeObserver(scheduleFit).observe(studio);
function projectTitle(p){
 return p.id==='shining'?'<span>游戏广告投放</span><span>与数据分析</span>':esc(p.type);
}
function fillRecord(){
 const p=projects[pos];
 $('#label').style.background=jacket(pos)[2];$('#label').style.color=labelInk(pos);
 if(sleeve.firstElementChild?.dataset.id!==p.id)sleeve.innerHTML=art(pos);
 if(!sheet.open&&view==='disc'&&!location.hash)sharpenArt(sleeve.firstElementChild,mode==='welcome'?'low':'high');
 sleeve.setAttribute('aria-label','查看作品 '+p.name);
 $('#captions').innerHTML='<div class="track"><span class="equalizer" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="numbers"><b>'+pad(pos+1)+'</b> / '+projects.length+'</span><i class="divider"></i>'+categories[p.cat]+'</div><h2 style="--titlesize:'+(p.type.length>10?'.099':'.116')+'">'+projectTitle(p)+'</h2><p>'+esc(p.name)+'</p>';
 updateSpines();row();
}
function clearFx(){
 for(const el of [sleeve,platter,arm,$('#panel'),wall,player])el.getAnimations().forEach(a=>a.cancel());
}
function keyFrom(rect,goal){
 const dx=rect.left+rect.width/2-goal.left-goal.width/2,dy=rect.top+rect.height/2-goal.top-goal.height/2;
 return 'translate3d('+dx+'px,'+dy+'px,0) scale('+Math.max(.01,rect.width/goal.width)+','+Math.max(.01,rect.height/goal.height)+')';
}
function pull(next,from,initial=false){
 const i=wrap(next);revealSpine(i);
 const source=from||spines[i], fromRect=source.getBoundingClientRect();
 const fromWall=view==='wall';
 clearFx();hideTip();player.inert=false;view='disc';pos=i;wall.hidden=true;player.hidden=false;
 fillRecord();
 if(fromRect.width&&fromRect.height){
   const finalRect=sleeve.getBoundingClientRect();
   const dx=fromRect.x+fromRect.width/2-finalRect.x-finalRect.width/2;
   const dy=fromRect.y+fromRect.height/2-finalRect.y-finalRect.height/2;
   const start={transform:keyFrom(fromRect,finalRect),filter:'brightness(.68)'};
   const mid={offset:.44,transform:'translate3d('+dx*.45+'px,'+dy*.33+'px,0) rotateY(-64deg) rotateZ(-3deg) scale(.65,.89)',filter:'brightness(.9)'};
   const end={transform:'translate3d(0,0,0) rotateY(0) scale(1)',filter:'brightness(1)'};
   move(sleeve,fromWall||initial?[{...start,opacity:.1},end]:[start,mid,end],initial?800:720,0,'cubic-bezier(.32,.7,.17,1)');
 }
 move(platter,[{transform:'translateX(-65%)',opacity:0},{opacity:1,offset:.18},{transform:'translateX(0)',opacity:1}],700,fromWall?260:405);
 move(arm,[{opacity:0,transform:'translateX(-18px)'},{opacity:1,transform:'none'}],460,675);
 move($('#panel'),[{opacity:0,transform:'translate3d(0,13px,0)'},{opacity:1,transform:'none'}],500,145);
}
function putBack(){
 if(view==='wall')return;
 song.pause();clearFx();hideTip();
 revealSpine(pos);
 const src=sleeve.getBoundingClientRect(),target=spines[pos].getBoundingClientRect();
 view='wall';updateSpines();wall.hidden=false;row();player.inert=true;
 move(platter,[{transform:'none'},{transform:'translateX(-67%)',opacity:0}],310);
 move(arm,[{opacity:1},{opacity:0}],200);
 move($('#panel'),[{opacity:1},{opacity:0,transform:'translateY(12px)'}],250);
 const back=move(sleeve,[{transform:'none'},{transform:keyFrom(target,src),filter:'brightness(.73)'}],488,192);
 const end=()=>{if(view==='wall')player.hidden=true;player.inert=false};
 if(back){for(let el of [arm,platter,$('#panel'),sleeve])el.getAnimations().forEach(a=>a.effect.updateTiming({fill:'both'}));back.onfinish=end;back.oncancel=()=>{player.inert=false}}else end();
 move(wall,[{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],580,365);
}
function step(dir){
 if(view==='disc'){pull(pos+dir);return}
 pos=wrap(pos+dir);row();updateSpines();
 move($('#centerName'),[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],355);
}
function musicUI(){
 const active=!song.paused;
 studio.classList.toggle('playing',active);
 $('#play').innerHTML=icon(active?'pause':'play');
 for(let b of [$('#vinyl'),$('#play')]){
   b.setAttribute('aria-label',(active?'暂停':'播放')+'背景音乐');b.title=b.getAttribute('aria-label')+'（空格）';
 }
}
song.volume=.43;song.addEventListener('playing',musicUI);song.addEventListener('pause',musicUI);
async function toggleMusic(){
 if(!song.paused){song.pause();return}
 if(view==='wall')pull(pos,covers[pos]);
 try{await song.play()}catch{toast('音频未能播放，可继续浏览作品')}
}
function toast(s){(sheet.open?sheet:document.body).append($('#toast'));$('#toast').textContent=s;$('#toast').classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('on'),2050)}
$('#play').onclick=$('#vinyl').onclick=toggleMusic;
$('#prev').onclick=$('#wprev').onclick=()=>step(-1);
$('#next').onclick=$('#wnext').onclick=()=>step(1);
$('#brand').onclick=()=>pull(0);
$('#inspect').onclick=sleeve.onclick=()=>route('project/'+projects[pos].id);
$('[data-view=disc]').onclick=()=>{if(view==='wall')pull(pos,covers[pos])};
$('[data-view=wall]').onclick=putBack;
$('#centerName').onclick=()=>pull(pos,covers[pos]);
let lastWheel=-999,ticks=0,lastEvent=-999;
studio.addEventListener('wheel',e=>{
 if(e.ctrlKey||sheet.open||e.target.closest('#mast'))return;
 if(e.target.closest('#shelf')&&shelf.scrollWidth>shelf.clientWidth){
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX))shelf.scrollLeft+=e.deltaY*(e.deltaMode?16:1);
  return;
 }
 const x=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 const now=performance.now();
 if(now-lastEvent>145)ticks=0;
 lastEvent=now;
 if((view==='disc'&&now-lastWheel<700)||(view==='wall'&&now-lastWheel<398))return;
 ticks+=x*(e.deltaMode?22:1);
 if(Math.abs(ticks)<29)return;
 step(ticks>0?1:-1);lastWheel=now;ticks=0;
},{passive:true});
let swallow=false;
function dragView(el,isRow){
 let start=null;
 el.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return;
  start={x:e.clientX,y:e.clientY,id:e.pointerId,drag:false};
 });
 el.addEventListener('pointermove',e=>{
  if(!start||start.id!==e.pointerId)return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;
  if(!start.drag&&Math.abs(dx)>9&&Math.abs(dx)>Math.abs(dy)){
   el.setPointerCapture(e.pointerId);start.drag=true;
   if(isRow)strip.classList.add('grab');
  }
  if(start.drag&&isRow)row(dx);
 });
 el.addEventListener('pointerup',e=>{
  if(!start||start.id!==e.pointerId)return;
  const dx=e.clientX-start.x;
  if(start.drag){
    swallow=true;setTimeout(()=>swallow=false,160);
    strip.classList.remove('grab');
    if(Math.abs(dx)>24)step(-Math.sign(dx)*(isRow?Math.max(1,Math.round(Math.abs(dx)/(cw*1.12))):1));else row();
  }
  start=null;
 });
 el.addEventListener('pointercancel',()=>{start=null;strip.classList.remove('grab');row()});
}
dragView(strip,true);dragView(player,false);
studio.addEventListener('click',e=>{if(swallow){e.preventDefault();e.stopImmediatePropagation();swallow=false}},true);
strip.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 const i=Number(b.dataset.n);if(i===pos)pull(i,b);else step(i-pos);
};


// Sheets are readable with file:// and have addressable project anchors.
const byId=id=>projects.findIndex(p=>p.id===id);
const projectURL=i=>'#project/'+projects[wrap(i)].id;
const pdflink=()=>'<a class="action" href="'+asset('portfolio.pdf')+'" download="袁思琪-个人作品集.pdf">'+icon('download')+'下载作品集 PDF</a>';
const outside=(title,url)=>'<a class="action" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>';
const github=(repo='')=>outside(repo?'GitHub 仓库 ↗':'GitHub 主页 ↗','https://github.com/Raysuki'+(repo?'/'+repo:''));
const mail='853785107@qq.com';
const mailButton=()=>'<div class="address"><a href="mailto:'+mail+'">'+mail+'</a><button title="复制邮箱" aria-label="复制邮箱" data-copy>'+icon('copy')+'</button></div>';
function heading(c,en){return '<h2 class="display">'+c+' <em>'+en+'</em></h2>'}
function indexPage(){
 return heading('作品索引','Index')+'<div class="filters" role="group" aria-label="筛选作品">'+categories.map((c,i)=>'<button data-filter="'+i+'">'+c+'<sup>'+projects.filter(p=>!i||p.cat===i).length+'</sup></button>').join('')+'</div><div class="catalog"></div>';
}
function filter(n){
 tilesObserver?.disconnect();
 category=n;
 $$('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',n===i));
 $('.catalog').innerHTML=projects.map((p,i)=>n&&n!==p.cat?'':'<a class="tile" href="'+projectURL(i)+'">'+art(i)+'<div><strong>'+esc(p.type)+'</strong><p>'+esc(p.name)+'</p></div></a>').join('');
 for(const art of $$('.tile .art')){
  if(tilesObserver)tilesObserver.observe(art);else sharpenArt(art);
 }
 $$('.tile').forEach((b,i)=>move(b,[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],330,i*24));
}
const awarded=[['stitch','quixote',null,'breakfast'],['canva','chando',null,null]];
function awardsPage(){
 return heading('获奖经历','Awards')+honors.map(([year,list],i)=>'<section class="awards"><h3>'+year+'</h3><div>'+list.map(([title,prize,repo],j)=>{
 const item=awarded[i][j],tag=item||repo?'a':'div';
 const link=item?' href="#project/'+item+'"':repo?' href="https://github.com/Raysuki/'+repo+'" target="_blank" rel="noopener noreferrer"':'';
 return '<'+tag+link+' class="honor">'+(item?art(byId(item)):'<span class="awardStar">'+icon('star')+'</span>')+'<span>'+esc(title)+(repo?' <small>GitHub ↗</small>':'')+'</span><b>'+esc(prize)+'</b></'+tag+'>';
 }).join('')+'</div></section>').join('');
}
function portraitMarkup(){
 return '<div class="portrait"><span><img decoding="async" fetchpriority="high" src="'+fast('portrait')+'" alt="袁思琪"></span>'+icon('star')+'</div>';
}
function welcomePage(){
 return '<div class="welcome"><section class="entryBio"><h2 class="display">关于我 <em>About</em></h2>'+
 '<div class="identity">'+portraitMarkup()+'<div><h3>袁思琪</h3><i>Siqi Yuan</i></div></div>'+
 '<p class="school">中国传媒大学 · 计算广告实验班</p>'+
 '<p>我在本科阶段主修数据科学和广告学，学习品牌传播、数字营销和机器学习。课余时间，我自学了航拍、剪辑、三维建模、MMD 和游戏开发。</p>'+
 '<div class="scores"><span><b>3.82</b> / 4.00　GPA</span><span><b>91</b>　均分</span></div>'+
 '<div class="entryLinks"><a href="#about">完整介绍 '+icon('next')+'</a>'+github()+'</div></section>'+
 '<section class="entryAwards">'+awardsPage()+'</section></div>';
}
function aboutPage(){
 return '<div class="about">'+portraitMarkup()+'<div class="bio">'+heading('袁思琪','Siqi Yuan')+'<div class="bioDetails">'+
 '<p>我在中国传媒大学计算广告实验班读本科。在校期间，我主修数据科学和广告学相关课程，包括品牌传播、数字营销和机器学习等。</p><p>课余时间，我自学了航拍、剪辑、三维建模、MMD 和游戏开发，也在持续探索更多新领域。</p><p>我并非艺术专业出身，作品还有不足，感谢各位老师的包涵与指教。</p>'+
 '<div class="scores"><span><b>3.82</b> / 4.00　GPA</span><span><b>91</b>　均分</span></div>'+
 '<dl><dt>影像与设计</dt><dd>Photoshop、After Effects、Premiere Pro、Lightroom、Blender、剪映</dd><dt>AI 与数据</dt><dd>ChatGPT、Claude、Gemini、DeepSeek、Dify、SPSS、R</dd><dt>游戏开发</dt><dd>Unity、Godot、PlayKit</dd></dl>'+
 '<div class="bar-actions">'+pdflink()+github()+'<a href="#awards">获奖经历</a><a href="#contact">联系我</a></div></div></div></div>';
}
function contactPage(){
 return '<div class="contact">'+heading('联系我','Contact')+mailButton()+'<div class="bar-actions">'+pdflink()+outside('GitHub','https://github.com/Raysuki')+'</div></div>';
}
function panelAttrs(id){
 const info=previews.panels[id];
 if(!info)return 'src="'+photo(id)+'"';
 return 'width="'+info[0]+'" height="'+info[1]+'" src="'+fast('panel-'+id)+'" data-full="'+id+'"';
}
paper.addEventListener('error',e=>{
 const img=e.target;
 if(img.tagName==='IMG'&&img.dataset.full){
  const key=img.dataset.full;
  delete img.dataset.full;
  img.removeAttribute('srcset');
  img.src=photo(key);
 }
},true);
function thumb(part){
 const [file,caption]=part.split('|'),n=shown.length;
 shown.push([file,caption]);
 return '<button class="shot" data-zoom="'+n+'" aria-label="放大查看'+esc(caption)+'"><figure><div><img loading="lazy" decoding="async" '+panelAttrs(file)+' alt="'+esc(caption)+'">'+icon('open')+'</div><figcaption>'+esc(caption)+'</figcaption></figure></button>';
}
const otherProjects=i=>'<nav class="other"><a href="'+projectURL(i-1)+'">'+icon('next',true)+' 上一个项目</a><a href="'+projectURL(i+1)+'">下一个项目 '+icon('next')+'</a></nav>';
function galleryPage(i){
 const p=projects[i];
 const gallery=p.rows.map(row=>{
  const widths=row.map(([,,w,h])=>'minmax(0,'+(w/h)+'fr)').join(' ');
  return '<div class="photoRow" style="--cols:'+widths+'">'+row.map(([file,place,w,h,alt])=>{
   const n=shown.length;
   shown.push(['photos/'+file,place,alt,w,h]);
   return '<button type="button" class="shot photograph" data-zoom="'+n+'" aria-label="查看原图，'+esc(place)+'，'+esc(alt)+'"><figure><div style="background-image:url(data:image/webp;base64,'+previews.photos[file][1]+')"><img decoding="async" data-source="'+n+'" alt="'+esc(alt)+'" width="'+w+'" height="'+h+'">'+icon('open')+'</div><figcaption>'+esc(place)+'</figcaption></figure></button>';
  }).join('')+'</div>';
 }).join('');
 return '<div class="gallery"><div class="galleryHead"><div>'+heading(p.type,'Photography')+'<p>'+esc(p.name)+'　/　'+shown.length+' 张</p></div><button class="action" data-zoom="0">'+icon('open')+'逐张浏览</button></div>'+gallery+otherProjects(i)+'</div>';
}
// Reserve the original aspect ratio. Measure each actual cell, including mixed
// landscape and portrait rows, before letting the browser select a density.
function variants(id){
 const filename=id.slice(7);
 return previews.photos[filename][0].map(w=>[w,fast('p'+filename.split('.')[0]+'-'+w)]);
}
function fitPhoto(img){
 const rectWidth=Math.min(img.clientWidth,img.clientHeight*img.widthRatio);
 if(rectWidth>0)img.sizes=Math.ceil(rectWidth)+'px';
}
const gallerySize='ResizeObserver' in window?new ResizeObserver(entries=>{
 for(const {target} of entries)if(target.isConnected)fitPhoto(target);
}):null;
function requestPhoto(img){
 const [id,,,w,h]=shown[Number(img.dataset.source)];
 img.widthRatio=w/h;
 fitPhoto(img);
 gallerySize?.observe(img);
 img.dataset.full=id;
 const list=variants(id);
 img.fetchPriority=img.dataset.source==='0'?'high':'auto';
 img.srcset=list.map(([width,url])=>url+' '+width+'w').join(', ');
 img.src=list[0][1];
}
const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting||!entry.target.isConnected)continue;
  observer.unobserve(entry.target);
  requestPhoto(entry.target);
 }
},{root:paper,rootMargin:'180px 0px'}):null;
function loadGallery(){
 for(const img of $$('.photograph img')){
  if(observer&&img.dataset.source!=='0')observer.observe(img);
  else requestPhoto(img);
 }
}
function detailPage(i){
 let p=projects[i];shown=[];
 if(p.rows)return galleryPage(i);
 let analysis=p.analysis?'<div class="metrics">'+p.analysis.map(([key,desc])=>'<section><h3>'+esc(key)+'</h3><p>'+esc(desc)+'</p></section>').join('')+'</div>':'';
 let releases=p.releases?'<div class="releaseList">'+p.releases.map(([title,kind,count,file,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer"><img src="'+photo(file)+'" alt=""><b>'+esc(title)+'</b><span>'+kind+' · '+count+' 赞</span></a>').join('')+'</div>':'';
 let sections=p.panels.map(([title,text,photos,prize],n)=>(p.id==='shining'&&!n?'<div class="sample"><b>45</b><span>条素材<br>3 个渠道，每个渠道 15 条</span></div>':'')+'<section class="story"><h3>'+esc(title)+'</h3><p>'+esc(text)+'</p>'+(prize?'<div class="prize">'+icon('star')+esc(prize)+'</div>':'')+(photos.length?'<div class="pictures count'+photos.length+'">'+photos.map(thumb).join('')+'</div>':'')+'</section>').join('');
 return '<div class="detail"><aside><div class="mini">'+art(i)+'<span>'+uid(i)+'<br>'+categories[p.cat]+'</span></div><h2>'+projectTitle(p)+'</h2><h4>'+esc(p.name)+'</h4>'+(p.role?'<div class="role">'+esc(p.role)+'<br>'+esc(p.period)+'</div>':'')+'<p>'+esc(p.summary)+'</p><div class="bar-actions">'+(p.link?outside(...p.link):'')+(p.repo?github(p.repo):'')+'<a class="pdfpage" data-page="'+p.page+'" target="_blank" rel="noopener noreferrer" href="'+asset('portfolio.pdf')+'#page='+p.page+'">'+icon('book')+' PDF 第 '+p.page+' 页</a></div></aside><div class="stories">'+analysis+releases+sections+otherProjects(i)+'</div></div>';
}
function route(key){
 if(location.hash.slice(1)===key){display();return}
 if(key){location.hash=key}else{history.replaceState(null,'',location.href.split('#')[0]);display()}
}
function display(first=false){
 observer?.disconnect();
 tilesObserver?.disconnect();
 gallerySize?.disconnect();
 const key=first===true&&!location.hash?'welcome':location.hash.slice(1),[section,item]=key.split('/');
 const i=section==='project'?byId(item):-1;
 if(i<0&&!['index','contact','about','awards','welcome'].includes(section)){
  const entering=mode==='welcome';
  if(light.open)light.close();
  if(sheet.open){document.body.append($('#toast'));sheet.close()}
  mode='';detail=-1;openedFrom='';paper.replaceChildren();
  if(entering){
   pull(pos,spines[pos],true);
   sleeve.focus({preventScroll:true});
  }else if(view==='disc')sharpenArt(sleeve.firstElementChild,'high');
  else refreshWallArt();
  return;
 }
 if(light.open)light.close();
 if(i>=0&&['index','awards','welcome'].includes(mode))openedFrom=mode;
 if(i<0)openedFrom='';
 detail=i;mode=section;hideTip();
 const pages={welcome:welcomePage,index:indexPage,about:aboutPage,contact:contactPage,awards:awardsPage};
 const titles={welcome:'关于我和获奖经历',index:'作品索引',about:'关于我',contact:'联系我',awards:'获奖经历'};
 if(i>=0&&pos!==i){
   pos=i;fillRecord();
   if(view==='wall')row();
 }
 const label=i>=0?projects[i].name:titles[section];
 sheet.dataset.mode=mode;sheet.setAttribute('aria-label',label);
 $('#crumb').innerHTML=(i>=0?'<a href="#'+(openedFrom||'index')+'">'+icon('list')+titles[openedFrom||'index']+'</a> <span>/</span> '+pad(i+1)+' / '+projects.length:'<b>'+icon('star')+'Raysuki</b>');
 paper.innerHTML=i>=0?detailPage(i):pages[mode]();
 if(mode==='index')filter(category);
 if(!sheet.open)sheet.showModal();
 if(i>=0&&projects[i].rows)loadGallery();
 if(mode==='welcome'){
  $$('.entryAwards .honor').forEach((honor,index)=>move(honor,[{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],360,80+index*45));
 }
 paper.scrollTop=0;paper.focus({preventScroll:true});
 move(paper,[{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],320);
}
window.addEventListener('hashchange',display);
$('#close').onclick=$('#enter').onclick=()=>route('');
$$('[data-sheet="index"]').forEach(b=>b.addEventListener('click',()=>{category=0}));
sheet.addEventListener('cancel',e=>{e.preventDefault();route('')});
function outsideClick(el,handler){el.addEventListener('click',e=>{if(e.target!==el)return;let r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)handler()})}
outsideClick(sheet,()=>route(''));
$$('[data-sheet]').forEach(b=>b.onclick=()=>route(b.dataset.sheet));
async function copyAddress(){
 try{await navigator.clipboard.writeText(mail);toast('邮箱已复制')}
 catch{const rng=document.createRange();rng.selectNodeContents($('.address a'));const sel=getSelection();sel.removeAllRanges();sel.addRange(rng);toast(document.execCommand('copy')?'邮箱已复制':'邮箱已选中，请复制')}
}
// A fitted photo is screen-sized. Keep that image on screen during the
// full-resolution transfer and ignore stale loads after a swipe or close.
const quality=$('#quality'),rawPhoto=$('#rawPhoto');
let pending;
function cancelUpgrade(){
 if(pending){pending.onload=pending.onerror=null;pending.removeAttribute('src');pending=null}
 quality.textContent='';
}
function upgrade(img,url,full=false){
 if(!url||img.getAttribute('src')===url)return;
 cancelUpgrade();
 const next=new Image();pending=next;
 next.fetchPriority='high';next.decoding='async';
 if(full)quality.textContent='正在加载原图…';
 next.onload=()=>{
  if(pending!==next||!img.isConnected)return;
  pending=null;img.src=url;
  quality.textContent='';
 };
 next.onerror=()=>{
  if(pending!==next)return;
  pending=null;
  if(full)quality.textContent='原图加载失败，可重新放大或点“查看原图”';
 };
 next.src=url;
}
function imageAt(n){
 cancelUpgrade();
 zoom=(n+shown.length)%shown.length;const [id,cap,alt,w,h]=shown[zoom];
 const stage=$('.zoomed'),img=new Image(),isPhoto=!!w;
 img.alt=alt||cap;img.decoding='async';img.fetchPriority='high';
 stage.replaceChildren(img);
 $('.pager span').textContent=cap+'　'+(zoom+1)+' / '+shown.length;
 $('#before').hidden=$('#after').hidden=shown.length<2;
 rawPhoto.hidden=!isPhoto;
 if(!light.open)light.showModal();
 stage.scrollTo(0,0);
 if(isPhoto){
  const list=variants(id),target=Math.min(stage.clientWidth,stage.clientHeight*w/h)*devicePixelRatio;
  const best=(list.find(([size])=>size>=target*.95)||list.at(-1))[1];
  const cell=paper.querySelector('.photograph[data-zoom="'+zoom+'"] img');
  const cached=cell?.naturalWidth?cell.currentSrc:'';
  img.className='largePhoto';
  img.width=w;img.height=h;
  img.style.setProperty('--width',w+'px');img.style.setProperty('--ratio',w/h);
  img.style.backgroundImage='url(data:image/webp;base64,'+previews.photos[id.slice(7)][1]+')';
  img.onerror=()=>{img.onerror=null;img.src=photo(id)};
  img.src=cached||best;
  if(cached&&cached!==best&&Number(cached.match(/-(\d+)\.webp/)?.[1]||0)<target*.95)upgrade(img,best);
  rawPhoto.href=photo(id);
 }else img.src=photo(id);
 move(img,[{opacity:0,scale:'.975'},{opacity:1,scale:'1'}],240);
}
$('#before').onclick=()=>imageAt(zoom-1);$('#after').onclick=()=>imageAt(zoom+1);
$('#lightClose').onclick=()=>light.close();
light.addEventListener('close',()=>{if(!light.open){cancelUpgrade();$('.zoomed').replaceChildren();rawPhoto.removeAttribute('href')}});
$('.zoomed').onclick=e=>{
 const img=e.target,frame=e.currentTarget;
 if(!img.matches('img')){light.close();return}
 const rect=img.getBoundingClientRect();
 const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
 if(img.classList.toggle('large')){
  if(img.classList.contains('largePhoto'))upgrade(img,photo(shown[zoom][0]),true);
  frame.scrollTo(x*img.clientWidth-frame.clientWidth/2,y*img.clientHeight-frame.clientHeight/2);
 }else{cancelUpgrade();frame.scrollTo(0,0)}
};
let swipeX,swipeY;
$('.zoomed').addEventListener('touchstart',e=>{swipeX=e.touches[0].clientX;swipeY=e.touches[0].clientY},{passive:true});
$('.zoomed').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-swipeX;if(!$('.large')&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-swipeY))imageAt(zoom-Math.sign(dx))},{passive:true});
paper.onclick=e=>{
 let b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('data-filter'))filter(Number(b.dataset.filter));
 if(b.hasAttribute('data-zoom'))imageAt(Number(b.dataset.zoom));
 if(b.hasAttribute('data-copy'))copyAddress();
};
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
 let dir=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
 if(light.open){if(dir){imageAt(zoom+dir);e.preventDefault()}return}
 if(sheet.open&&mode==='welcome'&&e.key==='Enter'&&e.target===paper){e.preventDefault();route('');return}
 if(sheet.open){if(dir&&detail>=0){route(projectURL(detail+dir).slice(1));e.preventDefault()}return}
 if(dir){step(dir);e.preventDefault();return}
 if(e.key==='Escape'&&view==='disc'){putBack();return}
 if(e.code==='Space'&&(!e.target.closest('button,a')||e.target.matches('#play,#vinyl'))){e.preventDefault();if(!e.repeat)toggleMusic()}
 if(e.key==='Enter'&&!e.target.closest('button,a')){if(view==='wall')pull(pos,covers[pos]);else route('project/'+projects[pos].id)}
});
sleeve.addEventListener('pointermove',e=>{
 if(introMotion.matches||e.pointerType!=='mouse')return;
 const box=$('#deck').getBoundingClientRect();
 let x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5;
 sleeve.style.setProperty('--ry',(-4+x*10)+'deg');
 sleeve.style.setProperty('--rx',-y*9+'deg');
 sleeve.style.setProperty('--glow',(x+.5)*100+'%');
});
sleeve.addEventListener('pointerleave',()=>{
 sleeve.style.removeProperty('--ry');sleeve.style.removeProperty('--rx');
});
fit();
if(location.hash.startsWith('#project/')){
 const direct=byId(location.hash.split('/')[1]);if(direct>=0)pos=direct;
}
fillRecord();display(true);

