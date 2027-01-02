(() => {
  'use strict';
  const section = document.body.dataset.section;
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl = value => {const x=String(value||'').trim();return (x.startsWith('https://')||x.startsWith('http://')||x.startsWith('mailto:')||x.startsWith('./')||x.startsWith('/')||x.startsWith('assets/'))?esc(x):'';};
  const pageFiles = {education:['education'],projects:['projects'],publications:['publications'],experience:['experience'],training:['training'],skills:['skills'],recognition:['recognition']};
  async function json(path){const r=await fetch('data/'+path+'.json',{cache:'no-cache'});if(!r.ok)throw new Error(path+' data unavailable');return r.json();}
  async function load(){
    try{
      const keys=pageFiles[section];const values=await Promise.all(keys.map(json));const d=Object.fromEntries(keys.map((k,i)=>[k,values[i]]));
      const interestItems=section==='education'?await json('interests'):null;
      window.PORTFOLIO_EDIT_TEXT={};try{window.PORTFOLIO_EDIT_TEXT.interface=await json('site-interface');}catch(_){}
      if(section==='education'){
        const e=d.education;$('education-degree').textContent=e.degree;$('education-school').textContent=e.school;
        $('education-period').textContent=e.period;
        $('academic-record-grid').innerHTML=e.academicRecord.map(item=>'<article class="academic-record-item"><span>'+(item.label==='Average CGPA — last two years'?'Average CGPA — <em class="record-highlight">last two years (80 credits)</em>':esc(item.label))+'</span><strong>'+esc(item.value)+'</strong></article>').join('');
        $('academic-results-body').innerHTML=e.academicTerms.map(item=>'<tr><td>'+esc(item.term)+'</td><td>'+esc(item.examYear)+'</td><td>'+esc(item.point)+'</td></tr>').join('');
        $('course-group-grid').innerHTML=e.courseGroups.map((group,index)=>'<article class="course-group"><div class="course-group-index">0'+(index+1)+' /</div><h3>'+esc(group.category)+'</h3><ul>'+group.courses.map(course=>'<li>'+esc(course)+'</li>').join('')+'</ul></article>').join('');
        $('interests-list').innerHTML=interestItems.map((item,index)=>`<a class="interest-row" href="index.html#projects"><span class="interest-number">0${index+1}</span><h3>${esc(item.name)}</h3><p>${esc(item.detail)}</p><span class="interest-arrow" aria-hidden="true">↗</span></a>`).join('');
      }
      if(section==='publications'){
        $('publication-list').innerHTML=d.publications.map((p,i)=>'<article class="publication-row"><div class="publication-num">0'+(i+1)+'</div><div><p class="publication-type">'+esc(p.type)+' · '+esc(p.year)+'</p><h3>'+esc(p.title)+'</h3><p class="publication-note">'+esc(p.note)+'</p>'+(safeUrl(p.link)?'<a class="publication-resource" href="'+safeUrl(p.link)+'" target="_blank" rel="noopener noreferrer">View document ↗</a>':'')+'</div><span class="status-pill">'+esc(p.status)+'</span></article>').join('');
      }
      if(section==='experience'){
        const imageBase='IMAGES%20eca%20training/';
        const image=(name)=>imageBase+encodeURIComponent(name).replace(/%2F/g,'/');
        const card=(x)=>'<article class="exposure-card">'+(x.images?.length?'<div class="exposure-image'+(x.uncropped?' exposure-image-uncropped':'')+(x.images.length>1?' exposure-image-gallery exposure-image-gallery-'+x.images.length:'')+'" aria-label="'+esc(x.title||x.role||'Activity images')+'">'+x.images.map(name=>'<img src="'+image(name)+'" alt="'+esc(x.title||x.role||'Activity photo')+'" loading="lazy">').join('')+'</div>':'')+'<div class="exposure-card-body">'+(x.year?'<span class="exposure-meta">'+esc(x.year)+'</span>':'')+'<h3>'+esc(x.title||x.role)+'</h3>'+(x.place?'<strong>'+esc(x.place)+'</strong>':'')+(x.description?'<p>'+esc(x.description)+'</p>':'')+'</div></article>';
        const entries=d.experience;
        const business=entries.find(x=>x.role==='Practical business experience');
        const assistant=entries.find(x=>x.role==='Assistant Cultural Secretary');
        const treasurer=entries.find(x=>x.role==='Treasurer');
        const debate=entries.find(x=>x.role==='NDF BD Chittagong Divisional Debate Festival');
        const categories=[
          {title:'Business and Entrepreneurial Experience',items:business?[{...business,images:[]}]:[]},
          {title:'Club Activities',items:[...(assistant?[{...assistant,images:['GCAK.jpg']}]:[]),...(treasurer?[{...treasurer,images:['tresurer.jpg']}]:[])]},
          {title:'Debate and Public Speaking',items:debate?[{...debate,images:['NDF.png','CREST.jpg']}]:[]},
          {title:'Professional and Academic Engagement',items:[{images:['SEMINAR 1.jpg'],uncropped:true},{images:['SEMI 2.png'],uncropped:true},{images:['SEMI 3.jpg'],uncropped:true}]},
          {title:'Sports',items:[{title:'Sports Activities',images:['SPORT.jpg'],uncropped:true},{title:'Sports Activities',images:['SPORT 2.jpg'],uncropped:true}]},
          {title:'Volunteer Activities',items:[{title:'Volunteer Activities',images:['VOLUNTEER.jpg'],uncropped:true}]}
        ];
        $('experience-list').innerHTML=categories.map((group,index)=>'<section class="eca-category" aria-labelledby="eca-category-'+index+'"><h3 class="eca-category-heading" id="eca-category-'+index+'">'+esc(group.title)+'</h3>'+(group.items.length?'<div class="eca-category-grid">'+group.items.map(card).join('')+'</div>':'')+'</section>').join('');
      }
      if(section==='training'){
        const imageBase='IMAGES%20eca%20training/';
        const image=(name)=>imageBase+encodeURIComponent(name).replace(/%2F/g,'/');
        const imageMap={
          'Industrial Attachment · 7 days':['ATTACHMENT (2).jpg'],
          'Atomic Energy Research Establishment (AERE)':['atomic.jpg'],
          'HAMKO Company and Abdullah Battery Company Limited':['HAMKO.jpg'],
          'Data Analysis with Python and MATLAB':['EDGE.png'],
          'Occupational Safety, Health and Environment Management':['OCCUPATION.jpg'],
          'Environment Policy, Green Education, Leadership & Communication':['ENVIORNMENT.jpg']
        };
        const card=x=>'<article class="exposure-card"><div class="exposure-image"><img src="'+image(imageMap[x.name]?.[0]||'')+'" alt="'+esc(x.name)+'" loading="lazy"></div><div class="exposure-card-body">'+(x.year||x.detail?'<span class="exposure-meta">'+[x.year,x.detail].filter(Boolean).map(esc).join(' · ')+'</span>':'')+'<h3>'+esc(x.name)+'</h3><strong>'+esc(x.source)+'</strong>'+(x.description?'<p>'+esc(x.description)+'</p>':'')+'</div></article>';
        const categories=['Industrial Attachment','Industrial Visits','Training'];
        $('training-list').innerHTML=categories.map((category,index)=>{
          const items=d.training.filter(x=>x.category===category);
          return '<section class="training-category" aria-labelledby="training-category-'+index+'"><h3 class="training-category-heading" id="training-category-'+index+'">'+esc(category)+'</h3><div class="training-category-grid">'+items.map(card).join('')+'</div></section>';
        }).join('');
      }
      if(section==='skills'){
        const logoBase='https://raw.githubusercontent.com/DilshadSultana/DilshadSultana/main/assets/skills/';
        $('skills-grid').innerHTML=d.skills.map((x,i)=>'<div class="skill-group"><h3>'+esc(x.group)+'</h3><div class="skill-pills">'+x.items.map(skill=>'<span class="skill-pill"><img src="'+(skill.logo.startsWith('local:')?'assets/skills/'+skill.logo.slice(6):logoBase+skill.logo)+'" alt="" loading="lazy"><span>'+esc(skill.name)+'</span></span>').join('')+'</div></div>').join('');
      }
      if(section==='recognition')$('recognition-grid').innerHTML=d.recognition.map((x,i)=>'<div class="recognition-card"><span class="recognition-num">0'+(i+1)+' <i>✳</i></span><h3>'+esc(x.title)+'</h3><p>'+esc(x.detail)+'</p><span class="recognition-year">'+esc(x.year)+'</span></div>').join('');
      if(section==='projects')renderProjects(d.projects);
      const editKeys=[section, ...(section==='education'?['research']:[]), ...(section==='recognition'?['achievements']:[])];
      await Promise.all([...new Set(editKeys)].map(async k=>{try{const v=await json('site-'+k);window.PORTFOLIO_EDIT_TEXT[k]=v;}catch(_){}}));
      try{window.PORTFOLIO_EDIT_FONTS=await json('site-fonts');}catch(_){window.PORTFOLIO_EDIT_FONTS={styles:[]};}
      const editor=document.createElement('script');editor.src='site-editability.js';document.body.append(editor);
    }catch(error){console.error(error);const main=document.querySelector('main');if(main)main.insertAdjacentHTML('beforeend','<p role="alert">This section is temporarily unavailable. Please return to the homepage.</p>');}
  }
  function renderProjects(items){
    const categories=[
      'Undergraduate Thesis',
      'Solar Energy and Applications',
      'Nuclear Energy and Reactor Physics',
      'Building Energy Performance and Efficiency',
      'Selected Academic Coursework and Engineering Projects'
    ];
    const projects=items.map((p,i)=>({...p,id:'project-'+(i+1),number:String(i+1).padStart(2,'0'),tools:Array.isArray(p.tools)?p.tools:[]}));
    const ui=(key,fallback)=>window.PORTFOLIO_EDIT_TEXT?.interface?.[key]||fallback;
    $('project-filters').remove();
    $('project-grid').classList.add('project-category-list');
    $('project-grid').innerHTML=categories.map((category,index)=>{
      const group=projects.filter(p=>p.category===category);
      if(!group.length)return '';
      return '<section class="project-category" aria-labelledby="project-category-'+index+'"><div class="project-category-heading"><h2 id="project-category-'+index+'">'+esc(category)+'</h2></div><div class="project-category-grid">'+group.map(p=>'<button type="button" class="project-card '+(p.featured?'feature-card':'small-card')+'" data-project-id="'+p.id+'" aria-label="'+esc(ui('projectAria','Read about'))+' '+esc(p.title)+'"><div class="project-card-top"><span>'+esc(p.number)+' / '+esc(p.kind)+'</span><span class="card-arrow">↗</span></div><div class="project-graphic graphic-'+esc(p.visual||'cycle')+'" aria-hidden="true">'+(safeUrl(p.image)?'<img class="project-photo" src="'+safeUrl(p.image)+'" alt="" loading="lazy">':'')+'<span class="graphic-ring one"></span><span class="graphic-ring two"></span><span class="graphic-cross"></span><span class="graphic-identifier">'+esc(p.number)+' — '+esc(p.topic)+'</span></div><div class="project-card-body"><div class="project-tags"><span>'+esc(p.topic)+'</span><span>'+esc(p.year)+'</span></div><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><div class="project-card-bottom"><span class="project-metric">'+esc(p.metric)+'</span><span>'+esc(p.metricLabel)+'</span><span class="view-detail">'+esc(ui('explore','Explore →'))+'</span></div></div></button>').join('')+'</div></section>';
    }).join('');
    function open(id){
      const p=projects.find(x=>x.id===id);if(!p)return;
      $('dialog-content').innerHTML='<p class="section-eyebrow">'+esc(p.kind)+' / '+esc(p.year)+' / '+esc(p.topic)+'</p><h2 id="dialog-title">'+esc(p.title)+'</h2><p class="dialog-summary">'+esc(p.summary)+'</p>'+(safeUrl(p.image)?'<img class="dialog-project-image" src="'+safeUrl(p.image)+'" alt="Visual documentation for '+esc(p.title)+'" loading="lazy">':'')+'<div class="dialog-divider"></div><div class="dialog-section"><span>01 / Approach</span><p>'+esc(p.approach)+'</p></div><div class="dialog-section"><span>02 / Outcome</span><p>'+esc(p.outcome)+'</p></div><div class="dialog-section"><span>03 / Tools and methods</span><div class="dialog-tags">'+p.tools.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div></div>'+(safeUrl(p.link)?'<a class="button button-dark" target="_blank" rel="noopener noreferrer" href="'+safeUrl(p.link)+'">Open project document ↗</a>':'')+(safeUrl(p.repoLink)?'<a class="button button-dark" target="_blank" rel="noopener noreferrer" href="'+safeUrl(p.repoLink)+'">Open GitHub repository ↗</a>':'');
      const dlg=$('project-dialog');if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','');document.body.classList.add('dialog-open');
    }
    $('project-grid').addEventListener('click',e=>{const b=e.target.closest('[data-project-id]');if(b)open(b.dataset.projectId);});
    const dlg=$('project-dialog');const close=()=>{dlg.close?.();dlg.removeAttribute('open');document.body.classList.remove('dialog-open');};
    $('dialog-close').addEventListener('click',close);dlg.addEventListener('click',e=>{if(e.target===dlg)close();});dlg.addEventListener('close',()=>document.body.classList.remove('dialog-open'));
  }
  const nav=$('site-nav'),menu=$('menu-toggle');
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menu.classList.toggle('is-open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
  nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('is-open');menu.classList.remove('is-open');menu.setAttribute('aria-expanded','false');}});
  function progress(){const max=document.documentElement.scrollHeight-innerHeight;$('reading-progress').style.width=max>0?Math.min(100,scrollY/max*100)+'%':'0%';}
  addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);
  if('IntersectionObserver'in window){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('appeared');ob.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.section-heading,.project-card,.experience-item,.recognition-card').forEach(el=>{el.classList.add('reveal');ob.observe(el);});}
  load().then(progress);
})();