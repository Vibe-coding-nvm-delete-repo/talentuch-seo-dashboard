const sources = {"SAP": "https://www.talentuch.com/sap", "Dynamics": "https://www.talentuch.com/microsoft-dynamics-recruitment-agency", "ERP": "https://www.talentuch.com/erp", "Pricing": "https://www.talentuch.com/pricing-and-plans"};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function num(v){ const n = parseFloat(v); return isNaN(n) ? -1 : n; }

/* One shared table component for every tab: sort, search, filters. */
function makeTable(mount, title, rows, cols, filterDefs, intro){
  const state = { q:'', sortKey: cols[0].key, dir: 1, filters:{} };
  mount.innerHTML = '<h2></h2><p class="lead"></p><div class="controls"><input type="search" aria-label="Search table" placeholder="Search this table"><button class="reset">Clear filters</button><span role="status" class="count"></span></div><div class="twrap"><table><thead><tr></tr></thead><tbody></tbody></table><p class="empty" hidden>No matches. Clear the filters or try another search.</p></div><p class="note">Choose a column heading to sort.</p>';
  mount.querySelector('h2').textContent = title;
  if (intro) mount.querySelector('.lead').textContent = intro; else mount.querySelector('.lead').remove();
  const input = mount.querySelector('input[type=search]');
  const countEl = mount.querySelector('.count');
  const thead = mount.querySelector('thead tr');
  const tbody = mount.querySelector('tbody');
  const ctrl = mount.querySelector('.controls');
  const sels = {};
  (filterDefs || []).forEach(f => {
    const sel = document.createElement('select');
    sel.setAttribute('aria-label', f.label);
    sel.innerHTML = '<option value="">' + esc(f.label) + ': all</option>' + [...new Set(rows.map(r => r[f.key]))].filter(Boolean).sort().map(v => '<option>' + esc(v) + '</option>').join('');
    sel.addEventListener('change', () => { state.filters[f.key] = sel.value; draw(); });
    ctrl.insertBefore(sel, ctrl.querySelector('.reset'));
    sels[f.key] = sel;
  });
  cols.forEach(c => {
    const th = document.createElement('th');
    th.tabIndex = 0;
    if(c.num)th.className='num';
    if(c.key===state.sortKey)th.setAttribute('aria-sort','ascending');
    th.innerHTML = esc(c.label) + '<span class="arr"></span>';
    th.title = 'Sort by ' + c.label;
    if (c.key === state.sortKey) th.querySelector('.arr').textContent = '▲';
    const toggle = () => {
      if (state.sortKey === c.key) state.dir *= -1; else { state.sortKey = c.key; state.dir = 1; }
      thead.querySelectorAll('.arr').forEach(a => a.textContent = '');
      th.querySelector('.arr').textContent = state.dir > 0 ? '▲' : '▼';
      thead.querySelectorAll('th').forEach(t=>t.removeAttribute('aria-sort'));
      th.setAttribute('aria-sort',state.dir===1?'ascending':'descending');
      draw();
    };
    th.addEventListener('click', toggle);
    th.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    thead.appendChild(th);
  });
  let debounce = null;
  input.addEventListener('input', () => { clearTimeout(debounce); debounce = setTimeout(() => { state.q = input.value.trim().toLowerCase(); draw(); }, 80); });
  function draw(){
    let out = rows;
    for (const k in state.filters) if (state.filters[k]) out = out.filter(r => r[k] === state.filters[k]);
    if (state.q) out = out.filter(r => [...cols,{key:'Recheck'}].some(c => String(r[c.key] ?? '').toLowerCase().includes(state.q)));
    const col = cols.find(c => c.key === state.sortKey);
    out = out.slice().sort((a, b) => {
      if (col && col.num) { const d = (num(a[state.sortKey]) - num(b[state.sortKey])) * state.dir; return d !== 0 ? d : String(a.Page ?? a.Domain ?? a.Category ?? '').localeCompare(String(b.Page ?? b.Domain ?? b.Category ?? '')); }
      return String(a[state.sortKey] ?? '').localeCompare(String(b[state.sortKey] ?? '')) * state.dir;
    });
    mount.querySelector('.empty').hidden=out.length>0;
    countEl.textContent = out.length + ' of ' + rows.length + ' rows';
    const frag = document.createDocumentFragment();
    for (const r of out) {
      const tr = document.createElement('tr');
      let html = '';
      for (const c of cols) {
        const v = r[c.key] ?? '';
        if(c.key==='Category' && !r.ID) html+='<td><a href="#pages/'+encodeURIComponent(v)+'">'+esc(v)+'</a></td>';
        else if(c.key==='Status'||c.key==='Evidence') html+='<td><span class="tag '+(/UNVERIFIED|Title only|Needs|Confirm|Hub copy/.test(v)?'warn':'')+'">'+esc(v)+'</span></td>';
        else if (c.key==='Source') html += '<td><a href="'+esc(v)+'">'+(r.Page?'Open ↗':esc(new URL(v).hostname.replace(/^www\./,'')))+'</a></td>';
        else if (c.num) html += '<td class="num">' + esc(v) + '</td>';
        else if (c.cls) html += '<td class="' + c.cls + '">' + esc(v) + '</td>';
        else html += '<td>' + esc(v) + '</td>';
      }
      tr.innerHTML = html;
      Array.from(tr.cells).forEach((td,i)=>td.dataset.label=cols[i].label);
      if(r.Recheck){
        const note=document.createElement('small');
        note.className='check';
        note.textContent=r.Recheck;
        tr.cells[5].prepend(note);
      }
      frag.appendChild(tr);
    }
    tbody.replaceChildren(frag);
    mount.querySelector('.twrap').scrollTop=0;
  }
  function clear(){
    clearTimeout(debounce);
    input.value=state.q='';
    for(const select of Object.values(sels))select.value='';
    state.filters={};
    draw();
  }
  ctrl.querySelector('.reset').onclick=()=>{
    clear();
    if(location.hash.includes('/')) history.replaceState(null,'',location.hash.split('/')[0]);
  };
  draw();
  return { clear, setFilter: (k, v) => { state.filters[k] = v; if (sels[k]) sels[k].value = v; draw(); } };
}

$('#sources').innerHTML=Object.entries(sources).map(([k,v])=>'<a href="'+v+'">'+k+'</a>').join(' · ');
const categories=[...new Set(PAGES.map(p=>p.Category))].map(Category=>{
  const rows=PAGES.filter(p=>p.Category===Category);
  return {Category,Count:rows.length,Live:rows.filter(p=>p.Status==='Live page').length,Ideas:rows.filter(p=>p.Status==='Idea'||p.Status==='Reference idea').length,Review:rows.filter(p=>p.Status!=='Live page'&&!['Idea','Reference idea'].includes(p.Status)).length};
});
function cards(id,values){
  $(id).innerHTML=values.map(([label,v])=>'<div class="kpi"><div class="n">'+esc(v)+'</div><div class="l">'+esc(label)+'</div></div>').join('');
}
const cols=keys=>keys.map(key=>({key,label:key,num:['Count','Live','Ideas','Review'].includes(key)}));
makeTable($('#panel-categories'),'Categories',categories,cols(['Category','Count','Live','Ideas','Review']),[],
 'Counts refer to inventory rows. Choose a category to see its pages. Live counts individual pages only. Review includes groups, files, repeats and open decisions.');
const pagesTable=makeTable($('#panel-pages'),'Pages and ideas',PAGES,cols(['ID','Page','Category','Audience','Status','Notes','Source']),cols(['Category','Audience','Status']),
 'All 237 entries are here. A hub copy repeats an existing page. For ideas the link gives context only. It does not prove traffic, demand or an existing article.');
const competitorsTable=makeTable($('#panel-competitors'),'Recruiters and related sites',COMPS,cols(['ID','Firm','Type','Overlap','Evidence','Source']),cols(['Type','Evidence']),
 'Filter by ERP recruiting for the closest service overlap. Related brands, platforms and publishers are separate. Web review uses a separate copy of the linked page. Title only means the full text could not be confirmed. Entries are not unique company counts.');
function auditLink(panel,file,label){
 const a=document.createElement('a');
 a.href=file;
 a.textContent=label;
 a.download=file;
 $(panel+' .lead').append(' ',a);
}
auditLink('#panel-pages','page-review.csv','Download all 237 checks');
auditLink('#panel-competitors','competitor-review.csv','Download all 160 decisions, including exclusions');

// Local progress is a personal checklist. It cannot change a client's approval.
const steps=[
 ['Agree on the rules','Both teams','Before outreach','Set the fee, exclusions, meeting definition, minimum qualified meetings and maximum cost per meeting.','Record both teams’ written approval and the day 14 review date.'],
 ['Check the baseline and list','Talentuch','Before outreach','Compare the last 90 days with all available sales history by country and buyer type. Share current clients and active prospects.','Approve a dated list of US employers with an open in-house SAP role.'],
 ['Check readiness and cost','Provider','Before outreach','Verify each live vacancy, location and module. Remove duplicates, opt-outs and excluded accounts. Check sender setup and price the hours and tools.','Record the cost limit and resolve any list or sender issues before the first send.'],
 ['Run and track outreach','Provider and Talentuch','Days 1 to 14','Log sends, replies, bookings and qualified calls. Talentuch follows up within one business day. Divide provider costs by qualified meetings held.','Compare the rate and cost with the agreed targets. With zero meetings, cost per meeting is N/A.'],
 ['Review wins and cash','Both teams','Day 14 and monthly after','Separate open deals from paid wins. Match receipts and refunds to each referred client.','Expand only if agreed targets and costs hold up. If results are unclear, agree on a follow-up date. If a target is missed, review the list and offer before expanding.']
];
const storageKey='talentuch-pilot-20261224';
function noSave(){ $('#save-note').textContent='Progress lasts for this visit only. Client approval is UNVERIFIED.'; }
let saved=[];
try{const a=JSON.parse(localStorage.getItem(storageKey));if(Array.isArray(a))saved=a;}catch{noSave();}
$('#plan').innerHTML=steps.map(([name,who,when,task,exit],i)=>
 '<div class="item"><input type="checkbox" id="done-'+i+'" '+(saved[i]===true?'checked':'')+'><div><small>'+when+' · '+who+'</small><label for="done-'+i+'"><strong>'+(i+1)+'. '+name+'</strong></label><p>'+task+'</p><p><b style="display:inline">Finish</b> · '+exit+'</p></div></div>').join('');
function progress(){
 const checks=Array.from(document.querySelectorAll('#plan input'),x=>x.checked);
 $('#progress').textContent=checks.filter(Boolean).length+' of '+checks.length+' checked';
 $('#progress-link').textContent=checks.slice(0,3).filter(Boolean).length+' of 3 checked →';
 $('#next').innerHTML=steps.slice(0,3).map(([name,who],i)=>'<div class="listrow"><span class="numdot">'+(checks[i]?'✓':i+1)+'</span><div><strong>'+name+'</strong><small>'+who+' · '+['Fees, success target and exclusions','Sales history and live US vacancies','Sender setup, hours and tools'][i]+'</small></div></div>').join('');
 return checks;
}
$('#plan').onchange=()=>{const checks=progress();try{localStorage.setItem(storageKey,JSON.stringify(checks));}catch{noSave();}};
progress();
const questions=[
 ['Provider capacity and cost','Provider',['How many sends and inboxes are available each day?','How many contacts can we verify each week?','How many hours at what hourly cost?','What income is the target and what fee is too low?','What do tools and lists cost?','Who books meetings?','How many meetings can we handle each week?','What is the limit on unpaid pilot hours?']],
 ['Sales history','Talentuch',['Which fee models and typical salaries apply?','How many qualified meetings become paid clients?','How long do clients pay?','What margin remains after delivery?','How long until the first payment?','Which company sizes, SAP modules and countries qualify?','Which accounts must we exclude?']],
 ['Deal terms','Both teams',['Which receipts and refunds count toward commission?','Which fee and commission mix works?','How long can a new lead qualify for referral credit?','How will both sides settle disputes?','When does partial credit apply?','Which payment channel and due date apply?','What meeting count and cost justify continuing?','Which sender names and domains are approved?']],
 ['Optional SEO','Both teams',['What does Search Console show today?','Which services are in scope?','What work and hours fit each tier?','Who publishes changes?','Do both teams accept three months with no guaranteed results?','Is there a bundle discount?']],
 ['Legal and admin','Both teams',['Which legal entities and governing state apply?','Who owns the work after cancellation?','What stays confidential and who may use the logo?','How will the parties handle taxes and contractor status?']]
];
$('#questions').innerHTML=questions.map(([title,owner,items])=>'<details><summary>'+title+' · '+items.length+' &nbsp; ('+owner+')</summary><ol>'+items.map(t=>'<li>'+t+'</li>').join('')+'</ol></details>').join('');
const pieces=[
 ['Live pages',['Live page'],'#087966'],
 ['Ideas',['Idea','Reference idea'],'#78c8b1'],
 ['Hub copies',['Hub copy'],'#e6aa4c'],
 ['Groups & file',['Live group','Live file'],'#7a86af'],
 ['Other review',['Confirm scope','Needs data','Planning note'],'#b6c8cb']
].map(([name,status,color])=>[name,PAGES.filter(r=>status.includes(r.Status)).length,color]);
let total=0;
const stops=pieces.map(([,n,color])=>{const start=total;total+=n;return color+' '+100*start/PAGES.length+'% '+100*total/PAGES.length+'%';});
$('#chart').innerHTML='<div class="ring" style="background:conic-gradient('+stops.join(',')+')"><div><strong>'+total+'</strong><small>entries</small></div></div><div class="legend">'+pieces.map(([label,n,c])=>'<div><i style="background:'+c+'"></i>'+label+'<b>'+n+'</b></div>').join('')+'</div>';
$('#firms').textContent=COMPS.filter(r=>r.Type==='ERP recruiting').length+' / '+COMPS.length;
const buttons=Array.from(document.querySelectorAll('#tabs button'));
for(const [name,n] of [['pages',PAGES.length],['competitors',COMPS.length]]){
 const b=document.querySelector('[data-tab="'+name+'"]');
 b.insertAdjacentHTML('beforeend','<b>'+n+'</b>');
}
function route(){
 const [slug,...parts]=location.hash.slice(1).split('/');
 const selected=buttons.find(b=>b.dataset.tab===slug)||buttons[0];
 buttons.forEach(b=>{b.classList.toggle('active',b===selected);b.removeAttribute('aria-current');});
 selected.setAttribute('aria-current','page');
 $('#crumb').textContent=selected.textContent.replace(/[0-9]+$/,'');
 document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active',p.id==='panel-'+selected.dataset.tab));
 let val='';
 try{val=decodeURIComponent(parts.join('/'));}catch{}
 if(slug==='pages'){
  pagesTable.clear();
  if(val==='hubs')pagesTable.setFilter('Status','Hub copy');
  else if(categories.some(c=>c.Category===val))pagesTable.setFilter('Category',val);
 }
 if(slug==='competitors'){
  competitorsTable.clear();
  if(val==='erp')competitorsTable.setFilter('Type','ERP recruiting');
 }
 window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 if(e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)return;
 const b=e.target.closest('#tabs button[data-tab], a[href^="#"]');
 if(!b)return;
 e.preventDefault();
 const hash=b.dataset.tab?'#'+b.dataset.tab:b.getAttribute('href');
 if(location.hash!==hash)history.pushState(null,'',hash);
 route();
});
window.addEventListener('hashchange',route);
route();
function preset(pilot){
 document.querySelectorAll('#panel-economics input').forEach(input=>input.value=input.defaultValue);
 $('#days').max=pilot?14:31;
 $('#days').value=pilot?'':22;
 $('#ec-fee').value=pilot?200:300;
 $('#mode').textContent=pilot?'UNVERIFIED pilot example. Enter actual sending days within the 14-day window. Replace example hours, costs and rates with pilot data.':'UNVERIFIED monthly example. The 22 sending days and $300 fee are illustrative. Change hours, tools and rates for the same period.';
 $('#days').dispatchEvent(new Event('input'));
}
$('#pilot-price').onclick=()=>preset(true);
$('#standard-price').onclick=()=>preset(false);
preset(false);


function calculator(panel,output,keys,compute){
 const fields=keys.map(key=>$(panel).querySelector('#'+key));
 const run=()=>{
   if(fields.some(x=>!x.value||!x.validity.valid||x.valueAsNumber>1e12)){
     if(output==='#ec-out')$('#balance').hidden=true;
     $(output).textContent=fields[0].id==='days'&&fields[0].max==='14'&&(!fields[0].value||!fields[0].validity.valid)?'Enter the actual number of sending days, from 0 to 14.':'Enter all values within range. Use 0 to 100 for percentages and whole numbers for counts.';
     return;
   }
   const results=compute(...fields.map(x=>x.valueAsNumber));
   cards(output,results);
 };
 fields.forEach(x=>x.addEventListener('input',run));
 run();
}
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2});
const count=n=>n.toLocaleString('en-US',{maximumFractionDigits:4});
calculator('#panel-economics','#ec-out',['days','ec-emails','ec-conv','ec-fee','ec-close','ec-comm','ec-monthly','ec-retention','ec-hours','ec-rate','ec-tools'],(days,daily,rate,fee,close,pct,monthly,months,hours,hourly,tools)=>{
 const sends=days*daily, held=sends*rate/100, clients=held*close/100;
 const commission=monthly*Math.min(months,12)*pct/100;
 const costs=hours*hourly+tools;
 const difference=Number((held*fee-costs).toFixed(2));
 const summary=difference<0?'Meeting fees fall short by '+money(-difference):difference>0?'Meeting fees exceed costs by '+money(difference):'Meeting fees match provider costs';
 $('#balance').hidden=false;
 $('#balance').innerHTML='<div class="eyebrow">Provider · Example period</div><h3>'+summary+'</h3><p>'+money(held*fee)+' in meeting fees against '+money(costs)+' in hours and tools. Future commission depends on actual client payments.</p>';
 return [['Emails sent',count(sends)],['Qualified meetings',count(held)],['New clients',count(clients)],['Meeting fees',money(held*fee)],
 ['Commission per referred client',money(commission)],['Talentuch fees per new client',clients?money(held*fee/clients+commission):'N/A'],
 ['Provider costs this period',money(costs)],
 ['Break-even fee per meeting',held?money(Math.ceil(Number((costs/held*100).toFixed(8)))/100):'N/A'],
 ['Whole meetings to cover costs',costs===0?'0':fee?Math.ceil(Number((costs/fee).toFixed(10))):'N/A'],['Provider balance before commission',money(difference)]];
});
$('#ec-note').textContent='Fractional results are averages. The break-even fee rounds up to a cent. Meeting fees alone must cover costs in the whole-meetings estimate. Provider costs and balance apply to the full period. N/A means a required divisor is zero. Commission assumes equal monthly payments starting with the first paid invoice.';
calculator('#panel-revenue','#seo-out',['visits','leads','wins','arpu','ev-life','ev-fee'],(visits,lead,win,price,months,fee)=>{
 const leads=visits*lead/100, clients=leads*win/100, revenue=clients*price;
 return [['Buyer leads',count(leads)],['New paying clients',count(clients)],['New monthly revenue',money(revenue)],['Total receipts for this group',money(revenue*months)],['Monthly SEO fee per new client',clients?money(fee/clients):'N/A']];
});
