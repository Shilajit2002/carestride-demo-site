'use strict';
const paths={
grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
cal:'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16',
people:'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M17 4a4 4 0 0 1 0 7 M20 21v-2a4 4 0 0 0-3-4',
home:'M3 11l9-8 9 8 M5 10v11h14V10 M10 21v-6h4v6',
cash:'M3 5h18v14H3z M3 9h18 M7 15h4',
chart:'M4 4v16h16 M8 16v-4 M12 16V8 M16 16v-7 M20 16V5',
bolt:'M13 2L4 14h7l-1 8 10-12h-7z',
case:'M3 7h18v14H3z M8 7V3h8v4 M3 13h18',
web:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M2 12h20 M12 2c5 5 5 15 0 20-5-5-5-15 0-20',
phone:'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2z',
msg:'M3 4h18v13H9l-6 4z M7 9h10 M7 13h6',
pulse:'M2 12h5l3-7 4 14 3-7h5',
check:'M4 12l5 5L20 6'};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[k]||paths.grid)+'"/></svg>';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const id=()=>crypto.randomUUID();
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const money=v=>'₹'+Number(v||0).toLocaleString('en-IN');
const dates=d=>d?new Date(d+'T12:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'—';
const time=t=>t?new Date('2000-01-01T'+t).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'}):'—';
const initials=s=>(s||'?').split(' ').slice(0,2).map(p=>p[0]).join('').toUpperCase();
const avatar=s=>'<span class="avatar">'+esc(initials(s))+'</span>';
const badge=(s,c='')=>'<span class="pill '+c+'">'+esc(s)+'</span>';
const color=s=>({Confirmed:'green',Completed:'green',Paid:'green',Verified:'green',Enabled:'green',Ready:'green',Requested:'orange','Needs assignment':'orange',Pending:'orange',Due:'orange',Scheduled:'blue','In progress':'blue',Cancelled:'red',Failed:'red'})[s]||'';
const status=s=>badge(s,color(s));
const mods=[['web','Website booking'],['manual','Manual booking'],['whatsapp','WhatsApp intake'],['phone','Phone intake'],['ai','AI-assisted intake'],['visits','Home-visit logs'],['payments','UPI and cash'],['followups','Follow-ups'],['commission','Overflow commissions'],['hrms','Practitioner HRMS'],['reports','Reporting']];
const service=(id,name,detail,area,mode='Home visit',live=true)=>({id,name,detail,area,mode,live,modules:mods.filter(([k])=>k!=='ai'&&(mode==='Home visit'||k!=='visits')).map(([k])=>k)});
const channels=['Website','Manual','WhatsApp','Phone','AI-assisted'];
const channelIcons={Website:'web',Manual:'cal',WhatsApp:'msg',Phone:'phone','AI-assisted':'bolt'};
const channelMods={Website:'web',Manual:'manual',WhatsApp:'whatsapp',Phone:'phone','AI-assisted':'ai'};
const staffTypes=['Physiotherapist','Doctor'];
const apStatuses=['Requested','Needs assignment','Confirmed','Completed','Cancelled'];
const taskStates=['Planned','In progress','Testing','Ready'];
const makeTask=(id,name,owner,dependency,state,detail)=>({id,name,owner,dependency,state,detail});
function seed(){
 const day=today();
 return {
  services:[service('s1','Home Physiotherapy','One-to-one physiotherapy and movement rehabilitation at home.','Salt Lake, New Town, and nearby Kolkata areas'),service('s2','Post-operative Rehabilitation','Physiotherapist-led follow-up and rehabilitation sessions after surgery.','Kolkata service area'),service('s3','Sports & Mobility Rehab','Movement and mobility sessions for people returning to everyday or sporting activity.','Kolkata service area'),service('s4','Clinic Consultation','In-person service planned for the clinic expansion.','Kolkata clinic location pending','Clinic visit',false)],
  patients:[{id:'p1',name:'Ananya Sen',phone:'Demo phone',area:'Salt Lake',notes:'Demo record'},{id:'p2',name:'Rahul Dutta',phone:'Demo phone',area:'New Town',notes:''},{id:'p3',name:'Mira Bose',phone:'Demo phone',area:'Kestopur',notes:''},{id:'p4',name:'Rohan Das',phone:'Demo phone',area:'Lake Town',notes:''}],
  staff:[{id:'t1',name:'Riya Basu',role:'Physiotherapist',qualification:'BPT',type:'Clinic team',area:'Salt Lake, New Town',days:'Mon,Tue,Wed,Thu,Fri,Sat',start:'09:00',end:'18:00',commission:0,hrms:'Team lead',public:true},{id:'t2',name:'Ishita Roy',role:'Physiotherapist',qualification:'Sample profile',type:'Overflow partner',area:'Kolkata',days:'Mon,Tue,Wed,Thu,Fri,Sat,Sun',start:'09:00',end:'19:00',commission:20,hrms:'Sample contractor profile',public:false}],
  appointments:[
   {id:'a1',patient:'p1',service:'s1',staff:'t1',date:day,time:'10:00',channel:'Website',status:'Confirmed',area:'Salt Lake'},
   {id:'a2',patient:'p2',service:'s2',staff:'t2',date:day,time:'11:30',channel:'WhatsApp',status:'Confirmed',area:'New Town'},
   {id:'a3',patient:'p3',service:'s1',staff:'',date:day,time:'14:00',channel:'Phone',status:'Needs assignment',area:'Kestopur'},
   {id:'a4',patient:'p4',service:'s3',staff:'',date:day,time:'16:30',channel:'Manual',status:'Requested',area:'Lake Town'}],
  visits:[],payments:[],followups:[{id:'f1',patient:'p2',date:day,status:'Due',notes:'Check availability for the next session.'}],settled:{},
  rules:{slot:60,lead:0,overflow:true,review:true,contact:'',email:''},
  tasks:[
   makeTask('r1','Manual operating workflow','Clinic lead','Service definitions and practitioner roster','Ready','Register patients, review intake, assign visits, and log payments.'),
   makeTask('r2','Public booking and staff access','Technology','Shared backend, access controls, and patient consent','In progress','Connect the booking request form to authenticated staff workflows across devices.'),
   makeTask('r3','WhatsApp appointment automation','Technology','WhatsApp Business provider, approved templates and consent','Planned','Capture inbound requests and queue confirmations and reminders.'),
   makeTask('r4','Phone intake automation','Technology','Telephony provider, consent and staff fallback','Planned','Capture a caller’s requested service, area and preferred slot for review.'),
   makeTask('r5','AI appointment assistant','Clinic lead','Structured intake, availability rules and safety review','Planned','Extract booking details, suggest a slot, and escalate uncertain requests for review.'),
   makeTask('r6','Clinic expansion','Clinic lead','Premises, staff roster and service availability','Planned','Enable clinic consultations and configure on-site rooms and shifts.')
  ]
 };
}
const key='carestride-clinic-demo-v1';
let db;
try{db=JSON.parse(localStorage.getItem(key))||seed()}catch{db=seed()}
let pract=db.staff[0]?.id, query='', filter='All';
const root=document.querySelector('#app'), modal=document.querySelector('#modal');
const patient=x=>db.patients.find(y=>y.id===x);
const therapist=x=>db.staff.find(y=>y.id===x);
const svc=x=>db.services.find(y=>y.id===x);
const appt=x=>db.appointments.find(y=>y.id===x);
const enabled=(s,m)=>svc(s)?.modules.includes(m);
const btn=(label,a,cls='')=>'<button class="'+cls+'" data-action="'+esc(a)+'">'+esc(label)+'</button>';
const nav=(label,p,cls='')=>'<a class="'+cls+'" href="#'+p+'">'+esc(label)+'</a>';
const mark=()=>'<span class="mark">'+icon('pulse')+'</span>';
const title=(t,d,a='')=>'<div class="heading"><div><h1>'+t+'</h1><p class="sub">'+d+'</p></div>'+a+'</div>';
const panel=(t,d,b,a='')=>'<section class="panel"><div class="panelhead"><div><h2>'+t+'</h2>'+(d?'<p class="sub">'+d+'</p>':'')+'</div>'+a+'</div>'+b+'</section>';
const table=(cols,rows)=>rows.length?'<div class="tablewrap"><table><thead><tr>'+cols.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'<p class="empty">No records to display.</p>';
const search=(label,choices=[])=>'<div class="toolbar"><input id="search" aria-label="'+label+'" placeholder="'+label+'" value="'+esc(query)+'">'+(choices.length?'<select id="filter" aria-label="Filter by status">'+['All',...choices].map(c=>'<option '+(c===filter?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select>':'')+'</div>';
const match=(...v)=>v.join(' ').toLowerCase().includes(query.trim().toLowerCase());
const counts=()=>channels.map(c=>[c,db.appointments.filter(a=>a.channel===c).length]);
const totalPayments=()=>db.payments.reduce((t,p)=>t+Number(p.amount),0);
const earnings=(only='')=>db.payments.map(p=>{
 const a=appt(p.appointment), h=therapist(p.creditedStaff);
 return {...p,a,h,cut:Number(p.creditedRate||0),fee:Math.round(Number(p.amount)*Number(p.creditedRate||0))/100};
}).filter(p=>p.h&&(!only||p.h.id===only));
function commit(note){
 try{localStorage.setItem(key,JSON.stringify(db))}catch{db=JSON.parse(localStorage.getItem(key)||'null')||seed();throw Error('Browser storage is unavailable or full. The change was not saved.')}
 toast(note);
}
function toast(note){const el=document.querySelector('#notice');el.textContent=note;clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.textContent='',4200)}
const routes=[
 ['CLINIC OPERATIONS',[['overview','Overview','grid'],['appointments','Appointments','cal'],['patients','Patients','people'],['visits','Home visits','home'],['followups','Follow-ups','check']]],
 ['MANAGEMENT',[['team','Practitioners','case'],['finance','Payments & commissions','cash'],['reports','Reports','chart'],['modules','Services & modules','grid'],['automation','Automation & rollout','bolt']]]];
function path(){return location.hash.slice(1)||'overview'}
function shell(p,body){
 const label=routes.flatMap(x=>x[1]).find(x=>x[0]===p)?.[1]||'Practitioner workspace';
 const item=([v,n,k])=>'<a class="navlink '+(p===v?'active':'')+'" href="#'+v+'" '+(p===v?'aria-current="page"':'')+'>'+icon(k)+esc(n)+'</a>';
 return '<div class="shell"><aside class="side" id="sidebar"><div class="logo-block"><a class="brand" href="#overview">'+mark()+'CareStride</a><div class="location">Kolkata · Home care</div></div>'+routes.map(([g,links])=>'<nav aria-label="'+g+'"><p class="navtitle">'+g+'</p>'+links.map(item).join('')+'</nav>').join('')+'<nav class="sidefoot" aria-label="Workspaces">'+item(['practitioner','Practitioner workspace','people'])+item(['public','Clinic website preview','web'])+'</nav></aside><main class="main"><header class="top"><div class="inline">'+btn('Menu','menu','menu')+'<span class="muted">Clinic workspace /</span> <strong>'+label+'</strong></div><div class="topright">'+nav('Clinic website','public','pill blue')+avatar('Clinic Lead')+'</div></header><div class="content"><div class="demo">Demo workspace · Use sample data. Records are saved in this browser.</div>'+body+'</div></main></div>';
}
function stats(items){return '<div class="stats">'+items.map(([k,label,v,d])=>'<div class="stat"><div class="tileicon">'+icon(k)+'</div><p class="muted">'+label+'</p><div class="metric">'+v+'</div><p class="muted">'+d+'</p></div>').join('')+'</div>'}
function apTable(rows,edit=true){
 return table(['Patient','Date & time','Service','Source','Status',...(edit?['']:[])],rows.map(a=>{
  const n=patient(a.patient)?.name||'Patient';
  return [avatar(n)+esc(n),esc(dates(a.date)+' · '+time(a.time)),esc(svc(a.service)?.name),esc(a.channel),status(a.status),...(edit?[btn('Open','appointment:'+a.id,'rowbtn')]:[])];
 }));
}
function overview(){
 const queue=db.appointments.filter(a=>!['Cancelled','Completed'].includes(a.status)).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 const ready=db.tasks.filter(t=>t.state==='Ready').length;
 const day=today();
 return '<div class="banner"><div><div class="eyebrow">Kolkata home physiotherapy</div><h1>Clinic operations</h1><p>Manage bookings, home visits, and your care team in one place.</p></div>'+btn('+ New appointment','appointment','primary')+'</div>'+
 stats([['cal','Today’s bookings',db.appointments.filter(a=>a.date===day&&a.status!=='Cancelled').length,dates(day)],['people','Registered patients',db.patients.length,'Patient directory'],['home','Awaiting assignment',queue.filter(a=>!a.staff).length,'Across booking channels'],['cash','Payments recorded',money(totalPayments()),'UPI and cash']])+
 '<div class="dashboard"><div>'+panel('Appointment queue','Open requests and confirmed sessions',apTable(queue.slice(0,6)),nav('All appointments','appointments','pill blue'))+
 panel('Follow-ups','Patient callbacks and next-session reminders',followupTable(db.followups.filter(a=>a.status!=='Completed').slice(0,4)),nav('View follow-ups','followups','pill blue'))+'</div><aside>'+
 panel('Booking sources','Recorded requests by intake channel','<div class="intake">'+counts().map(([c,n])=>'<div class="intake-row"><span class="tileicon">'+icon(channelIcons[c])+'</span><span>'+c+'</span><strong>'+n+'</strong></div>').join('')+'</div>')+
 panel('Implementation progress',ready+' of '+db.tasks.length+' initiatives ready','<div class="progress"><span style="width:'+Math.round(100*ready/db.tasks.length)+'%"></span></div>'+nav('View rollout plan','automation','pill blue'))+'</aside></div>';
}
function appointments(){return title('Appointments','Review requests, schedule sessions, and assign an available practitioner.',btn('+ New appointment','appointment','primary'))+panel('Bookings','',search('Search patients, services or channels',apStatuses)+apTable(db.appointments.filter(a=>match(patient(a.patient)?.name,svc(a.service)?.name,a.channel,therapist(a.staff)?.name)&&(filter==='All'||a.status===filter)).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))))}
function patients(){return title('Patients','Register patients and open their booking, visit, and follow-up history.',btn('+ Register patient','patient','primary'))+panel('Patient directory','',search('Search by name, area or phone')+table(['Patient','Phone','Locality','Appointments',''],db.patients.filter(p=>match(p.name,p.phone,p.area)).map(p=>[avatar(p.name)+esc(p.name),esc(p.phone),esc(p.area),db.appointments.filter(a=>a.patient===p.id).length,btn('Open record','patient:'+p.id,'rowbtn')])));}
function visits(){return title('Home visits','Track assigned sessions and record visit outcomes.',btn('+ Log visit','visit','primary'))+
 panel('Scheduled home visits','',apTable(db.appointments.filter(a=>svc(a.service)?.mode==='Home visit'&&a.status==='Confirmed')))+
 panel('Visit logs','',visitTable(db.visits));}
function visitTable(rows){return table(['Patient','Visit date','Practitioner','Outcome','Notes',''],rows.map(v=>{const a=appt(v.appointment);return [esc(patient(a?.patient)?.name),esc(dates(v.date)),esc(therapist(a?.staff)?.name),status(v.outcome),esc(v.notes),btn('Edit','visit:'+v.id,'rowbtn')]}))}
function followupTable(rows){return table(['Patient','Due date','Status','Action',''],rows.map(f=>[esc(patient(f.patient)?.name),esc(dates(f.date)),status(f.status),esc(f.notes),btn('Update','followup:'+f.id,'rowbtn')]))}
function followups(){return title('Follow-ups','Log callbacks, reminders, and next-session requests.',btn('+ Add follow-up','followup','primary'))+panel('Follow-up tracker','',followupTable(db.followups))}
function team(){return title('Practitioners','Manage physiotherapists, doctors, and overflow partners.',btn('+ Add practitioner','staff','primary'))+'<div class="grid">'+db.staff.map(h=>'<article class="module"><div class="panelhead">'+avatar(h.name)+badge(h.type,h.type==='Overflow partner'?'orange':'blue')+'</div><h2>'+esc(h.name)+'</h2><p class="sub">'+esc(h.role+' · '+h.qualification)+'</p><p class="lineitem">'+esc(h.area||'Service area pending')+'</p><p class="sub">'+esc(h.days||'No weekly availability')+' · '+esc(time(h.start)+'–'+time(h.end))+'</p><div class="actions" style="margin-top:14px">'+btn('Edit profile','staff:'+h.id,'rowbtn')+btn('View workspace','switch:'+h.id,'rowbtn')+'</div></article>').join('')+'</div>'}
function paymentTable(rows){return table(['Patient','Date','Method','Amount','Reference',''],rows.map(p=>[esc(patient(appt(p.appointment)?.patient)?.name),esc(dates(p.date)),badge(p.method,'blue'),money(p.amount),esc(p.ref||'—'),btn('Edit','payment:'+p.id,'rowbtn')]))}
function finance(){
 const partner=earnings().filter(p=>p.creditedType==='Overflow partner'&&p.fee>0);
 return title('Payments & commissions','Record UPI and cash collections, then track payouts to overflow therapists.',btn('+ Record payment','payment','primary'))+
 stats([['cash','Total collected',money(totalPayments()),'Recorded receipts'],['cash','UPI',money(db.payments.filter(p=>p.method==='UPI').reduce((t,p)=>t+Number(p.amount),0)),'Recorded receipts'],['cash','Cash',money(db.payments.filter(p=>p.method==='Cash').reduce((t,p)=>t+Number(p.amount),0)),'Recorded receipts'],['case','Commission due',money(partner.filter(p=>!db.settled[p.id]).reduce((t,p)=>t+p.fee,0)),'Overflow partners']])+
 panel('Payment ledger','',paymentTable(db.payments))+panel('Overflow commission ledger','Rates and practitioner credits are captured when the payment is recorded.',table(['Practitioner','Patient','Collection','Rate','Commission','Payout',''],partner.map(p=>[esc(p.h.name),esc(patient(p.a?.patient)?.name),money(p.amount),esc(p.cut+'%'),money(p.fee),status(db.settled[p.id]?'Paid':'Pending'),db.settled[p.id]?'':btn('Mark paid','settle:'+p.id,'rowbtn')])));
}
function reports(){
 return title('Reports','Review bookings, visits and collections across configured services.',btn('Export CSV','export'))+panel('Service activity','All recorded dates',table(['Service','Requests','Completed','Visit logs','Collected'],db.services.filter(s=>s.modules.includes('reports')).map(s=>{
 const a=db.appointments.filter(x=>x.service===s.id), keys=new Set(a.map(x=>x.id));
 return [esc(s.name),a.length,a.filter(x=>x.status==='Completed').length,db.visits.filter(x=>keys.has(x.appointment)).length,money(db.payments.filter(x=>keys.has(x.appointment)).reduce((t,p)=>t+Number(p.amount),0))];
 })))+panel('Intake breakdown','',table(['Channel','Bookings'],counts().map(([c,n])=>[esc(c),n])));
}
function modules(){
 return title('Services & modules','Configure booking channels and operating modules for each service.',btn('+ Add service','service','primary'))+'<div class="grid">'+db.services.map(s=>'<article class="module"><div class="panelhead">'+badge(s.mode,'blue')+status(s.live?'Enabled':'Planned')+'</div><h2>'+esc(s.name)+'</h2><p class="sub">'+esc(s.area)+'</p><p class="lineitem">'+esc(s.detail)+'</p>'+mods.map(([m,n])=>'<label><input type="checkbox" data-module="'+m+'" data-service="'+s.id+'" '+(s.modules.includes(m)?'checked':'')+'> '+n+'</label>').join('')+'<div class="actions" style="margin-top:12px">'+btn('Edit service','service:'+s.id,'rowbtn')+'</div></article>').join('')+'</div>';
}
function automation(){
 return title('Automation & rollout','Track manual workflows, automation dependencies, and your clinic expansion.',btn('+ Add initiative','task','primary'))+
 panel('Assignment and booking rules','Applied when a booking request is created or a practitioner is assigned.',table(['Rule','Setting'],[['Session duration',esc(db.rules.slot+' minutes')],['Website booking lead time',esc(db.rules.lead+' hours')],['Overflow assignment',db.rules.overflow?'Allowed':'Disabled'],['AI-assisted requests','Staff reviews each request']]),btn('Edit rules','rules','rowbtn'))+
 panel('Implementation tracker','Track owners, dependencies and readiness for each initiative.',table(['Initiative','Owner','Dependency','Status',''],db.tasks.map(t=>[esc(t.name),esc(t.owner),esc(t.dependency),status(t.state),btn('Open','task:'+t.id,'rowbtn')])))+
 panel('Role responsibilities','Workspace views for evaluating responsibilities.',table(['Role','Responsibilities'],[['Clinic lead','Service settings, team setup and automation rollout'],['Coordinator','Intake, scheduling, assignment and callbacks'],['Practitioner','Assigned appointments, patient list, visit logs and personal schedule'],['Finance','UPI and cash receipts, reporting and partner payouts']]));
}
function practitioner(){
 const h=therapist(pract)||db.staff[0];
 if(!h)return title('Practitioner workspace','Add a practitioner to get started.');
 const rows=db.appointments.filter(a=>a.staff===h.id), ids=new Set(rows.map(a=>a.patient)), e=earnings(h.id), sum=e.reduce((t,p)=>t+(p.creditedType==='Overflow partner'?p.fee:Number(p.amount)),0);
 return title('Practitioner workspace','Profile, assigned patients, schedule, and earnings.','<select id="pract" aria-label="Choose practitioner">'+db.staff.map(x=>'<option value="'+x.id+'" '+(x.id===h.id?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select>')+
 '<div class="pair">'+panel(esc(h.name),esc(h.role+' · '+h.qualification),'<p class="lineitem">'+esc(h.type+' · '+h.area)+'</p><p class="sub">'+esc(h.days+' · '+time(h.start)+'–'+time(h.end))+'</p>',btn('Edit profile','staff:'+h.id,'rowbtn'))+
 panel('HRMS & earnings','Practitioner profile and credited receipts','<p class="lineitem">'+esc(h.hrms||'No HRMS details entered')+'</p><p><strong>'+money(sum)+'</strong> '+(h.type==='Overflow partner'?'commission':'collections associated with visits')+'</p>')+'</div><div class="stack" style="margin-top:14px">'+
 panel('My appointments','Assigned sessions',apTable(rows))+
 panel('My patients','Patients with assigned sessions',table(['Patient','Locality',''],db.patients.filter(p=>ids.has(p.id)).map(p=>[esc(p.name),esc(p.area),btn('Open record','patient:'+p.id,'rowbtn')])))+
 panel('My visit logs','',visitTable(db.visits.filter(v=>appt(v.appointment)?.staff===h.id)),btn('+ Log visit','visit','rowbtn'))+'</div>';
}
function publicSite(p){
 const detail=p.startsWith('service/')?svc(p.split('/')[1]):null;
 const live=db.services.filter(s=>s.live);
 return '<div class="public"><header class="pubnav"><a class="brand" href="#public">'+mark()+'CareStride</a><div class="actions">'+nav('Services','public/services','pill')+nav('Our team','public/team','pill')+nav('Contact','public/contact','pill')+nav('Clinic workspace','overview','pill blue')+'</div></header><main class="pubwrap"><div class="demo">Clinic website preview · Booking requests appear in this browser’s appointment queue.</div>'+
 (detail&&detail.live?'<div class="pubhero"><p class="eyebrow">'+esc(detail.mode)+'</p><h1>'+esc(detail.name)+'</h1><p>'+esc(detail.detail)+'</p><p>'+esc(detail.area)+'</p>'+(enabled(detail.id,'web')?btn('Request an appointment','webbook:'+detail.id,'primary'):'')+'</div>':
 p==='public'?'<div class="pubhero"><p class="eyebrow">Physiotherapist-led care · Kolkata</p><h1>Physiotherapy in the comfort of your home.</h1><p>Choose a service and request a home visit. Our team reviews your location and preferred time before confirming an appointment.</p>'+btn('Request an appointment','webbook','primary')+'</div>':'')+
 (['public','public/services'].includes(p)?'<section><h2>Physiotherapy services</h2><div class="grid">'+live.map(s=>'<article class="service"><span class="tileicon">'+icon(s.mode==='Home visit'?'home':'case')+'</span><h3 style="margin-top:12px">'+esc(s.name)+'</h3><p class="sub">'+esc(s.detail)+'</p><p class="sub">'+esc(s.area)+'</p><div class="actions" style="margin-top:10px">'+nav('Service details','service/'+s.id,'pill blue')+'</div></article>').join('')+'</div></section>':'')+
 (['public','public/team'].includes(p)?'<section><h2>Meet the care team</h2><div class="grid">'+db.staff.filter(h=>h.public).map(h=>'<article class="service">'+avatar(h.name)+'<h3 style="margin-top:12px">'+esc(h.name)+'</h3><p class="sub">'+esc(h.role+' · '+h.qualification)+'</p><p class="sub">'+esc(h.area)+'</p></article>').join('')+'</div></section>':'')+
 (['public','public/contact'].includes(p)?'<section class="panel"><h2>Contact and coverage</h2><p>Kolkata home visits are confirmed after the team checks your locality and practitioner availability.</p><div class="actions">'+(db.rules.contact?'<a class="pill blue" href="tel:'+esc(db.rules.contact)+'">'+esc(db.rules.contact)+'</a>':'')+(db.rules.email?'<a class="pill blue" href="mailto:'+esc(db.rules.email)+'">'+esc(db.rules.email)+'</a>':'')+btn('Request a callback','callback')+'</div></section>':'')+
 (detail&&!detail.live?'<p>This service is currently unavailable.</p>':'')+'</main></div>';
}
const pages={overview,appointments,patients,visits,followups,team,finance,reports,modules,automation,practitioner};
function render(keepSearch=false){
 const p=path(), current=document.activeElement, pos=current?.selectionStart;
 root.innerHTML=p.startsWith('public')||p.startsWith('service/')?publicSite(p):shell(p,(pages[p]||overview)());
 if(keepSearch&&current?.id==='search'){const input=document.querySelector('#search');input?.focus();input?.setSelectionRange(pos,pos)}
}
const field=(name,label,value='',type='text',attrs='')=>'<label>'+label+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+attrs+'></label>';
const area=(name,label,value='')=>'<label class="full">'+label+'<textarea name="'+name+'" maxlength="2000">'+esc(value)+'</textarea></label>';
const check=(name,label,on)=>'<label class="full inline"><span>'+label+' <input name="'+name+'" type="checkbox" '+(on?'checked':'')+'></span></label>';
const select=(name,label,list,value='',placeholder='')=>'<label>'+label+'<select name="'+name+'" '+(placeholder?'required':'')+'>'+(placeholder?'<option value="">'+placeholder+'</option>':'')+list.map(item=>{
 const [k,n]=Array.isArray(item)?item:[item,item];
 return '<option value="'+esc(k)+'" '+(k===value?'selected':'')+'>'+esc(n)+'</option>';
}).join('')+'</select></label>';
const options=(rows,map=x=>x.name)=>rows.map(x=>[x.id,map(x)]);
const assignable=a=>db.staff.filter(h=>db.rules.overflow||h.type!=='Overflow partner'||h.id===a.staff);
const active=a=>!['Completed','Cancelled'].includes(a.status);
const mins=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
function validateAssignment(a, prior){
 if(!a.staff||!active(a))return;
 if(prior&&['date','time','staff','service','area'].every(k=>a[k]===prior[k])&&active(prior))return;
 const h=therapist(a.staff);
 if(!h)throw Error('Choose a practitioner.');
 if(!db.rules.overflow&&h.type==='Overflow partner')throw Error('Overflow assignment is disabled in booking rules.');
 const day=new Date(a.date+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'});
 const start=mins(a.time), duration=Number(db.rules.slot);
 if(!h.days.split(',').map(x=>x.trim()).includes(day)||start<mins(h.start)||start+duration>mins(h.end))throw Error('This slot is outside the practitioner’s working hours.');
 if(db.appointments.some(o=>o.id!==a.id&&o.date===a.date&&o.staff===a.staff&&active(o)&&Math.abs(mins(o.time)-start)<duration))throw Error('This practitioner already has an overlapping appointment.');
}
function upsert(arr,x){
 const index=arr.findIndex(y=>y.id===x.id);
 if(index<0)arr.push(x);else arr[index]=x;
}
function openForm(label,fields,save,extra='',action='Save changes'){
 modal.innerHTML='<form><div class="panelhead"><h2>'+label+'</h2><button type="button" class="rowbtn" data-action="close" aria-label="Close dialog">✕</button></div><div class="formgrid">'+fields+'</div><p class="error" role="alert"></p><div class="formactions"><button type="button" data-action="close">Cancel</button><button class="primary">'+action+'</button></div></form>'+extra;
 modal.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  try{const note=save(Object.fromEntries(new FormData(e.currentTarget)));commit(note||'Changes saved');modal.close();render()}
  catch(error){modal.querySelector('.error').textContent=error.message}
 };
 if(!modal.open)modal.showModal();
}
function apForm(aid,web=false,callback=false){
 const a=(!web&&appt(aid))||{}, optionsS=db.services.filter(s=>s.id===a.service||(s.live&&s.modules.some(m=>web?m==='web':Object.values(channelMods).includes(m))));
 const channel=web?'Website':a.channel||'Manual';
 if(!optionsS.length){toast('Enable a booking channel on an active service first.');return}
 const requestedService=a.service||(web?aid:'')||'';
 const person=web?field('name','Full name','','text','required maxlength="120"')+field('phone','Phone number','','tel','required maxlength="25" pattern="[+0-9 \\(\\)\\-]{8,25}"') : select('patient','Patient',options(db.patients),a.patient,'Choose patient');
 const fields=person+select('service','Service',options(optionsS),requestedService,'Choose service')+field('area','Locality',a.area,'text','required maxlength="120"')+
 field('date',callback?'Preferred callback date':'Appointment date',a.date||today(),'date','required')+field('time','Preferred time',a.time||'10:00','time','required')+
 (web?'':select('channel','Booking source',channels,channel)+select('staff','Practitioner',[['','Unassigned'],...options(assignable(a))],a.staff||'')+select('status','Status',apStatuses,a.status||'Requested'))+
 area('notes',callback?'Callback request':'Scheduling notes',a.notes);
 openForm(callback?'Request a callback':web?'Request an appointment':a.id?'Edit appointment':'New appointment',fields,form=>{
  const chosen=svc(form.service), source=web?'Website':form.channel;
  if((!a.id||a.service!==form.service||a.channel!==source)&&(!chosen?.live||!enabled(chosen.id,channelMods[source])))throw Error(source+' intake is disabled for this service. Choose an enabled source.');
  if(web&&new Date(form.date+'T'+form.time+':00+05:30').getTime()<Date.now()+Number(db.rules.lead)*3600000)throw Error('Choose a later slot that meets the website booking lead time.');
  const row={...a,...form,id:a.id||id(),channel:source,status:web?'Requested':form.status,staff:web?'':form.staff};
  if(row.status==='Confirmed'&&!row.staff)throw Error('Assign a practitioner before confirming the appointment.');
  if(source==='AI-assisted'&&!a.id&&['Confirmed','Completed'].includes(row.status))throw Error('Save this AI-assisted request for staff review before confirming it.');
  if(a.id&&db.visits.some(v=>v.appointment===a.id)&&(row.service!==a.service||row.patient!==a.patient||row.staff!==a.staff))throw Error('The patient, service and practitioner are fixed after a visit is logged.');
  validateAssignment(row,a.id?a:null);
  if(web){
   const normalize=v=>v.replace(/\D/g,'');
   let p=db.patients.find(p=>normalize(p.phone)===normalize(form.phone)&&p.name.toLowerCase()===form.name.trim().toLowerCase());
   if(!p){p={id:id(),name:form.name.trim(),phone:form.phone,area:form.area,notes:''};db.patients.push(p)}
   row.patient=p.id;delete row.name;delete row.phone;
   if(callback)row.notes='Callback requested. '+form.notes;
  }
  upsert(db.appointments,row);
  return web?'Request recorded. The clinic team will need to review and confirm it.':'Appointment saved.';
 },'',web?'Send request':a.id?'Save changes':'Create appointment');
 if(web)modal.querySelector('[name=service]').querySelectorAll('option').forEach(o=>{if(o.value&&!enabled(o.value,'web')&&o.value!==a.service)o.remove()});
}
function patientForm(k){
 const p=patient(k)||{};
 const history=p.id?'<div class="stack" style="margin-top:20px">'+panel('Appointments','',apTable(db.appointments.filter(a=>a.patient===p.id)))+panel('Visit history','',visitTable(db.visits.filter(v=>appt(v.appointment)?.patient===p.id)))+panel('Follow-up history','',followupTable(db.followups.filter(f=>f.patient===p.id)))+'</div>':'';
 openForm(p.id?'Patient record':'Register patient',field('name','Full name',p.name,'text','required maxlength="120"')+field('phone','Phone',p.phone,'tel','required maxlength="25"')+field('area','Locality',p.area,'text','required maxlength="120"')+area('notes','Patient record notes',p.notes),f=>{upsert(db.patients,{...p,...f,id:p.id||id()});return 'Patient record saved.'},history);
}
function staffForm(k){
 const h=therapist(k)||{};
 openForm(h.id?'Practitioner profile':'Add practitioner',
 field('name','Full name',h.name,'text','required maxlength="120"')+select('role','Practitioner type',staffTypes,h.role)+
 field('qualification','Qualification',h.qualification,'text','required maxlength="120"')+select('type','Team arrangement',['Clinic team','Overflow partner'],h.type)+
 field('area','Coverage areas',h.area,'text','maxlength="180"')+field('commission','Overflow commission (%)',h.commission??0,'number','required min="0" max="100" step=".01"')+
 field('days','Working days (Mon,Tue,…) ',h.days||'Mon,Tue,Wed,Thu,Fri','text','required maxlength="35"')+
 field('start','Shift starts',h.start||'09:00','time','required')+field('end','Shift ends',h.end||'18:00','time','required')+
 (db.services.some(s=>s.modules.includes('hrms'))?area('hrms','HRMS details (employment, leave or attendance)',h.hrms):'')+check('public','Show profile on clinic website',h.public),f=>{
  if(f.start>=f.end)throw Error('Shift end must be after shift start.');
  if(f.days.split(',').some(d=>!['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].includes(d.trim())))throw Error('Use day abbreviations such as Mon,Tue,Wed.');
  upsert(db.staff,{...h,...f,id:h.id||id(),public:!!f.public});return 'Practitioner profile saved.';
 });
}
const apOption=a=>(patient(a.patient)?.name||'Patient')+' · '+dates(a.date)+' · '+time(a.time);
function visitForm(k){
 const v=db.visits.find(x=>x.id===k)||{}, rows=db.appointments.filter(a=>v.id?a.id===v.appointment:(a.staff&&['Confirmed','Completed'].includes(a.status)&&svc(a.service)?.mode==='Home visit'&&enabled(a.service,'visits')&&(path()!=='practitioner'||a.staff===pract)));
 openForm('Home-visit log',select('appointment','Home visit',options(rows,apOption),v.appointment,'Choose appointment')+field('date','Visit date',v.date||today(),'date','required')+select('outcome','Outcome',['Completed','Rescheduled','Cancelled'],v.outcome)+area('notes','Visit notes',v.notes),f=>{
  const a=appt(f.appointment);
  if(db.visits.some(x=>x.id!==v.id&&x.appointment===a.id))throw Error('This appointment already has a visit log. Edit the existing log.');
  upsert(db.visits,{...v,...f,id:v.id||id()});
  if(f.outcome==='Completed')a.status='Completed';else if(f.outcome==='Cancelled')a.status='Cancelled';else {a.status='Requested'}
  return 'Visit log saved.';
 });
}
function followForm(k){
 const f=db.followups.find(x=>x.id===k)||{};
 const ids=new Set(db.appointments.filter(a=>enabled(a.service,'followups')).map(a=>a.patient));
 openForm('Follow-up',select('patient','Patient',options(db.patients.filter(p=>p.id===f.patient||ids.has(p.id))),f.patient,'Choose patient')+field('date','Due date',f.date||today(),'date','required')+select('status','Status',['Due','Scheduled','Completed'],f.status)+area('notes','Follow-up action',f.notes),data=>{upsert(db.followups,{...f,...data,id:f.id||id()});return 'Follow-up saved.'});
}
function paymentForm(k){
 const p=db.payments.find(x=>x.id===k)||{};
 if(db.settled[k]){toast('This payment is locked after its commission is marked paid.');return}
 const rows=db.appointments.filter(a=>a.id===p.appointment||(a.staff&&['Confirmed','Completed'].includes(a.status)&&enabled(a.service,'payments')));
 openForm('Record payment',select('appointment','Appointment',options(rows,apOption),p.appointment,'Choose appointment')+field('date','Payment date',p.date||today(),'date','required')+
 select('method','Method',['UPI','Cash'],p.method)+field('amount','Amount (₹)',p.amount,'number','required min=".01" step=".01"')+field('ref','Reference or receipt note',p.ref,'text','maxlength="120"'),f=>{
  if(f.method==='UPI'&&!f.ref.trim())throw Error('Enter a reference for the UPI payment.');
  if(f.method==='UPI'&&db.payments.some(x=>x.id!==p.id&&x.method==='UPI'&&x.ref.trim().toLowerCase()===f.ref.trim().toLowerCase()))throw Error('A UPI payment with this reference is already recorded.');
  const a=appt(f.appointment), h=therapist(a.staff);
  const credit=p.appointment===f.appointment?{creditedStaff:p.creditedStaff,creditedType:p.creditedType,creditedRate:p.creditedRate}:{creditedStaff:h?.id,creditedType:h?.type,creditedRate:h?.type==='Overflow partner'&&enabled(a.service,'commission')?h.commission:0};
  upsert(db.payments,{...p,...f,...credit,id:p.id||id()});
  return 'Payment recorded.';
 });
}
function serviceForm(k){
 const s=svc(k)||{};
 openForm('Service settings',field('name','Service name',s.name,'text','required maxlength="120"')+select('mode','Delivery mode',['Home visit','Clinic visit'],s.mode)+field('area','Coverage / location',s.area,'text','required maxlength="180"')+area('detail','Website description',s.detail)+check('live','Enable service and show it on the website',s.live),f=>{
  upsert(db.services,{...s,...f,id:s.id||id(),live:!!f.live,modules:s.modules||['manual','reports']});return 'Service saved.';
 });
}
function taskForm(k){
 const t=db.tasks.find(x=>x.id===k)||{};
 openForm('Rollout initiative',field('name','Initiative',t.name,'text','required maxlength="120"')+field('owner','Owner',t.owner,'text','required maxlength="120"')+select('state','Implementation status',taskStates,t.state)+field('dependency','Dependencies',t.dependency,'text','maxlength="240"')+area('detail','Implementation notes',t.detail),f=>{upsert(db.tasks,{...t,...f,id:t.id||id()});return 'Rollout initiative saved.'});
}
function rulesForm(){
 const r=db.rules;
 openForm('Booking rules',field('slot','Session duration (minutes)',r.slot,'number','required min="15" max="240"')+field('lead','Website lead time (hours)',r.lead,'number','required min="0" max="720"')+field('contact','Clinic phone',r.contact,'tel','maxlength="25" pattern="[+0-9 \\(\\)\\-]{8,25}"')+field('email','Clinic email',r.email,'email','maxlength="120"')+check('overflow','Allow assignments to overflow practitioners',r.overflow),f=>{
  db.rules={...r,...f,overflow:!!f.overflow};return 'Booking rules saved.';
 });
}
function exportCSV(){
 const rows=[['Service','Bookings','Completed','Home visit logs','Collected INR'],...db.services.filter(s=>s.modules.includes('reports')).map(s=>{
  const a=db.appointments.filter(x=>x.service===s.id), keys=new Set(a.map(x=>x.id));
  return [s.name,a.length,a.filter(x=>x.status==='Completed').length,db.visits.filter(x=>keys.has(x.appointment)).length,db.payments.filter(x=>keys.has(x.appointment)).reduce((t,p)=>t+Number(p.amount),0)];
 })];
 const safe=x=>'"'+String(x).replace(/^[\s]*[=+@-]/,"'$&").replace(/"/g,'""')+'"';
 const url=URL.createObjectURL(new Blob([rows.map(r=>r.map(safe).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='carestride-service-report.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
document.addEventListener('click',e=>{
 const node=e.target.closest('[data-action]');
 if(!node)return;
 const [action,k]=node.dataset.action.split(':');
 const actions={appointment:()=>apForm(k),webbook:()=>apForm(k,true),callback:()=>apForm('',true,true),patient:()=>patientForm(k),staff:()=>staffForm(k),visit:()=>visitForm(k),followup:()=>followForm(k),payment:()=>paymentForm(k),service:()=>serviceForm(k),task:()=>taskForm(k),rules:rulesForm,export:exportCSV,close:()=>modal.close(),menu:()=>document.querySelector('#sidebar').classList.toggle('open'),switch:()=>{pract=k;if(path()==='practitioner')render();else location.hash='practitioner'},settle:()=>openForm('Record commission payout',field('ref','Payout reference or note','','text','required maxlength="120"'),f=>{db.settled[k]={date:today(),ref:f.ref};return 'Commission marked paid.'},'','Record payout')};
 actions[action]?.();
});
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;render(true)}});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='filter'){filter=el.value;render()}
 if(el.id==='pract'){pract=el.value;render()}
 if(el.dataset.module){
  const s=svc(el.dataset.service), k=el.dataset.module;
  s.modules=el.checked?[...new Set([...s.modules,k])]:s.modules.filter(m=>m!==k);
  try{commit(el.checked?'Module enabled for '+s.name:'Module disabled for '+s.name)}catch(error){toast(error.message);render()}
 }
});
window.addEventListener('hashchange',()=>{query='';filter='All';if(modal.open)modal.close();render();window.scrollTo(0,0)});
window.addEventListener('storage',e=>{if(e.key===key&&!modal.open){db=JSON.parse(e.newValue)||seed();render()}});
render();
