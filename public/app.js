const work=[
 {name:'AquaRunway',type:'WATER PLANNING',date:'DEC 2026 · WEB',role:'Design and development',art:'water',graphic:'<div class="water-ring">72<sup>%</sup></div>',body:'When should a housing society book its next water tanker? AquaRunway uses consumption records to estimate demand, flag shortages and schedule deliveries.',result:'I checked the planner against every possible booking schedule in 105 small test cases. Imported readings stay on the device.',stack:'JavaScript · Demand forecasting · Dynamic programming',repo:'AquaRunway',url:'https://aquarunway.vercel.app'},
 {name:'RepoViewfinder',type:'DEVELOPER TOOLS',date:'DEC 2026 · WEB',role:'Design and development',art:'finder',graphic:'<div class="frame">&lt;/&gt;</div>',body:'I built a single workspace to review public GitHub repositories, spot open issues and save projects worth exploring.',result:'Developers can sign in with GitHub or Vercel and return to a saved workspace. Session credentials stay in memory while the tab is open.',stack:'JavaScript · GitHub API · Supabase Auth',repo:'RepoViewfinder',url:'https://repoviewfinder.vercel.app'},

 {"name":"PhoneBox","type":"DESKTOP COMPANION","date":"DEC 2026 · WINDOWS & MOBILE","role":"Custom build on Ersin Koç’s open-source PhoneBox","body":"Adapted PhoneBox into a local Windows companion for Samsung and iPhone. Added timed device pauses, password pairing for browsers, iPhone scrolling, and live screen sharing for paired devices.","result":"Verified the browser dashboard was responding on the laptop. Access stays on the local network; this case study does not expose a live dashboard.","stack":"C# · .NET 10 · Windows · Browser UI","art":"phone-project","graphic":"<div class=\"project-screen\"><b>PhoneBox</b><span>DESKTOP COMPANION</span><i></i><i></i><i></i></div>"},{"name":"Pulse Link","type":"WEARABLE WORKOUT PROTOTYPE","date":"DEC 2026 · GALAXY WATCH & MOBILE","role":"Workout tracking across a Galaxy Watch and phone dashboards","body":"Built offline workout logging with motion-based rep counting, exercise suggestions, and manual weight entry on the watch. Saved sets can sync to a paired Samsung phone over Bluetooth or appear in an iPhone browser dashboard over local Wi-Fi.","result":"Verified the Samsung Bluetooth connection on hardware. Exercise detection is experimental; the iPhone dashboard is browser-based and does not sync with Apple Health.","stack":"Java · Wear OS · Android · Bluetooth · Web dashboard","art":"pulse-project","graphic":"<div class=\"project-screen\"><b>Pulse Link</b><span>WORKOUT PROTOTYPE</span><svg viewBox=\"0 0 160 38\"><path d=\"M0 22h30l9-11 10 19 13-27 10 31 11-12h77\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/></svg></div>"},
 {name:'Smart Shopping CMS',type:'RETAIL SOFTWARE',date:'March – July 2026',role:'Lead developer',art:'retail',graphic:'<div class="receipt"><strong>Smart<br>Shopping</strong><hr>INVENTORY CMS<i class="barcode"></i></div>',body:'Retail staff need to see inventory changes as they happen. I mapped their workflows in FigJam, designed the interfaces and built the frontend and backend for a retail content management system.',result:'Cloud Firestore keeps product updates in sync across the application. I optimized data operations for sub-second response times.',stack:'Next.js · TypeScript · Cloud Firestore · FigJam'},
 {name:'KONARK 2026',type:'EVENT PLATFORM',date:'September 2025 – March 2026',role:'iConnect core team · Sponsorship coordinator',art:'fest',graphic:'<div class="ticket"><small>GJUS&amp;T HISAR</small><strong>KONARK</strong><small>2026 &nbsp; / &nbsp; EVENT PASS</small></div>',body:'For the university’s annual festival, I oversaw development and deployment of a registration portal serving more than 1,000 participants.',result:'Alongside the portal, I coordinated sponsorship outreach and technical operations for the Hackathon and Expo Zone.',stack:'Event registration · Technical operations'},
 {name:'Burger King India',type:'INTERNAL TOOLS',date:'July 2025',role:'IT intern · Zonal office',art:'admin',graphic:'<div class="window"><div class="bar">● ● ● &nbsp; Admin dashboard</div><div class="bars"><i style="height:30%"></i><i style="height:58%"></i><i style="height:44%"></i><i style="height:80%"></i><i style="height:68%"></i><i style="height:99%"></i></div></div>',body:'I built a React admin dashboard to help the IT team manage AppsFlyer QR codes and process CSV files in bulk. I also wrote Python scripts to automate repetitive directory and file management.',result:'I contributed to the table ordering system, focusing on responsive interfaces and data flow through the ordering experience.',stack:'React · Python · CSV processing'}
];
const modal=document.querySelector('dialog');
for(const project of work){
 const button=document.createElement('button');button.className='card';
 button.innerHTML='<div aria-hidden="true" class="art '+project.art+'">'+project.graphic+'</div><span class="type">'+project.type+'</span><h3>'+project.name+'</h3>';
 button.setAttribute('aria-haspopup','dialog');button.onclick=()=>{document.querySelector('#detail').innerHTML='<small>'+project.date+'</small><h2 id="case-title">'+project.name+'</h2><strong>'+project.role+'</strong><p>'+project.body+'</p><p>'+project.result+'</p><hr><p>'+project.stack+'</p>';if(project.repo) addLinks(project);modal.setAttribute('aria-labelledby','case-title');modal.showModal()};document.querySelector('#cards').append(button);
}
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});

function addLinks(project) {
  const links = document.createElement('div');
  links.className = 'project-links';
  for (const [label, href] of [['Open website ↗', project.url], ['GitHub ↗', 'https://github.com/Bumblebee-byte/' + project.repo]]) {
    const a = document.createElement('a');
    a.textContent = label;
    a.href = href;
    links.append(a);
  }
  document.querySelector('#detail').append(links);
}
async function refreshActivity() {
  if (document.hidden || location.protocol === 'file:') return;
  try {
    const response = await fetch('/api/projects');
    if (!response.ok) return;
    const repos = await response.json();
    if (!repos.length) return;
    const rows = repos.map(repo => {
      const row = document.createElement('a');
      row.href = 'https://github.com/Bumblebee-byte/' + encodeURIComponent(repo.name);
      const name = document.createElement('strong');
      name.textContent = repo.name;
      const meta = document.createElement('span');
      meta.textContent = (repo.language ? repo.language + ' · ' : '') + new Date(repo.pushed).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'}) + ' ↗';
      row.append(name,meta);
      return row;
    });
    document.querySelector('#recent').replaceChildren(...rows);
    document.querySelector('#activity').hidden = false;
  } catch { /* The selected work stays available offline. */ }
}
refreshActivity();
setInterval(refreshActivity, 180000);
document.addEventListener('visibilitychange', refreshActivity);
