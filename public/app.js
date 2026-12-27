const work = [
  {
    "name": "Burger King India",
    "type": "IT INTERN · INTERNAL TOOLS",
    "date": "July 2025",
    "role": "IT intern · Zonal office",
    "art": "burger",
    "body": "I built a React dashboard for the IT team to manage AppsFlyer deep links and QR codes for in-store ordering.",
    "stack": "React · Firebase · AppsFlyer · Papa Parse · Python",
    "points": [
      "Processed CSV uploads in bulk with Papa Parse.",
      "Automated repetitive file and folder management in Python.",
      "Contributed to the responsive table-ordering interface."
    ]
  },
  {
    "name": "Smart Shopping CMS",
    "type": "LEAD DEVELOPER · RETAIL SOFTWARE",
    "date": "March – July 2026",
    "role": "Lead developer",
    "art": "retail",
    "body": "I led development of a retail CMS that keeps product and inventory changes in sync across the application.",
    "stack": "Next.js · TypeScript · Cloud Firestore · XLSX · FigJam",
    "points": [
      "Mapped store workflows in FigJam before building the interface.",
      "Built the frontend and backend with Next.js and Firebase.",
      "Optimized Firestore operations for sub-second responses."
    ]
  },
  {
    "name": "AquaRunway",
    "type": "WATER PLANNING",
    "date": "DEC 2026 · WEB",
    "role": "Design and development",
    "art": "water",
    "body": "I built a planning tool that uses consumption history to forecast demand and schedule tanker bookings for housing societies.",
    "stack": "JavaScript · Demand forecasting · Dynamic programming",
    "repo": "AquaRunway",
    "url": "https://aquarunway.vercel.app",
    "points": [
      "Flagged shortages before stored water runs out.",
      "Checked the planner against every possible schedule in 105 small test cases.",
      "Kept imported readings on the device."
    ]
  },
  {
    "name": "RepoViewfinder",
    "type": "DEVELOPER TOOLS",
    "date": "DEC 2026 · WEB",
    "role": "Design and development",
    "art": "finder",
    "body": "I built a single workspace to review public GitHub repositories, spot open issues and save projects worth exploring.",
    "stack": "JavaScript · GitHub API · Supabase Auth",
    "repo": "RepoViewfinder",
    "url": "https://repoviewfinder.vercel.app",
    "points": [
      "Surfaced file changes and open issues in one view.",
      "Added GitHub and Vercel sign-in for saved workspaces.",
      "Kept session credentials in memory."
    ]
  },
  {
    "name": "PhoneBox",
    "type": "DESKTOP COMPANION",
    "date": "DEC 2026 · WINDOWS & MOBILE",
    "role": "Custom build on Ersin Koç’s open-source PhoneBox",
    "body": "I adapted Ersin Koç’s open-source PhoneBox into a local Windows companion for Samsung phones and iPhones.",
    "stack": "C# · .NET 10 · Windows · Browser UI",
    "art": "phone-project",
    "points": [
      "Added password pairing and timed device pauses.",
      "Enabled live screen sharing with paired browsers.",
      "Added scrolling controls for iPhone users."
    ]
  },
  {
    "name": "Pulse Link",
    "type": "WEARABLE WORKOUT PROTOTYPE",
    "date": "DEC 2026 · GALAXY WATCH & MOBILE",
    "role": "Workout tracking across a Galaxy Watch and phone dashboards",
    "body": "I built a Galaxy Watch workout logger that counts reps from motion and stores sets offline.",
    "stack": "Java · Wear OS · Android · Bluetooth · Web dashboard",
    "art": "pulse-project",
    "points": [
      "Added manual weight entry and exercise suggestions.",
      "Verified Bluetooth sync with a Samsung phone.",
      "Built a local Wi-Fi dashboard for iPhone browsers."
    ]
  },
  {
    "name": "KONARK 2026",
    "type": "EVENT PLATFORM",
    "date": "September 2025 – March 2026",
    "role": "iConnect core team · Sponsorship coordinator",
    "art": "fest",
    "body": "For the university’s annual festival, I oversaw development and deployment of a registration portal serving more than 1,000 participants.",
    "stack": "Next.js · React · Three.js · GSAP",
    "points": [
      "Coordinated technical operations for the Hackathon and Expo Zone.",
      "Managed sponsorship outreach with the iConnect team."
    ]
  }
];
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
const previews = {
  burger: '<img src="burger.svg" alt=""><div class="console">QR manager &nbsp; / &nbsp; AppsFlyer<hr><b>✓</b> CSV import &nbsp; → &nbsp; Deep links &nbsp; → &nbsp; QR</div>',
  retail: '<div class="sheet"><strong>Smart Shopping</strong><small>INVENTORY &nbsp; / &nbsp; LIVE</small><hr>Product catalog <b>✓</b><hr>Stock levels <b>✓</b><hr>Firestore sync <b>✓</b><div></div></div>',
  water: '<div class="gauge">72<small>%</small></div><small>STORAGE LEVEL</small>',
  finder: '<div class="console"><b>●</b> &nbsp; ● &nbsp; ● &nbsp; / RepoViewfinder<hr>$ git diff --stat<br><br>src / dashboard.js <b>++++</b><br>src / auth.js <b>+++</b><br>README.md <b>++</b><hr>↳ View commit</div>',
  'phone-project': '<div class="devices"><span>PC</span>······<span>iOS</span></div><small>LOCAL NETWORK · PAIRED</small>',
  'pulse-project': '<div class="watch">12<small>REPS</small></div><small>SET 03 &nbsp; / &nbsp; CURLS</small>',
  fest: '<div class="pass"><small>GJUS&amp;T &nbsp; / &nbsp; HISAR</small>KONARK<small>2026 &nbsp; · &nbsp; ENTRY PASS</small></div>'
};
for (const p of work) {
  const card = document.createElement('article');
  card.className = 'project';
  card.id = 'project-' + p.art;
  const link = p.repo ? '<a href="https://github.com/Bumblebee-byte/'+p.repo+'">GitHub ↗</a>' : '<time>'+p.date+'</time>';
  card.innerHTML = '<div class="preview" aria-hidden="true">'+previews[p.art]+'</div>'+
    '<div class="summary"><div class="meta"><span>'+p.type+'</span>'+link+'</div>'+
    '<h3>'+p.name+'</h3><p>'+p.body+'</p><ul>'+p.points.map(point=>'<li>'+point+'</li>').join('')+'</ul>'+
    '<div class="chips">'+p.stack.split(' · ').map(t=>'<span>'+t+'</span>').join('')+
    (p.url ? '<a href="'+p.url+'">Live site ↗</a>' : '')+'</div></div>';
  document.querySelector('#cards').append(card);
}
