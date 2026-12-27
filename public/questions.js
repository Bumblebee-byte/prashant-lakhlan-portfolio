const ask = document.querySelector('#ask');
const answer = document.querySelector('#answer');
function respond(question) {
  const q = question.trim().toLowerCase();
  const project = work.find(p => q.includes(p.name.toLowerCase().split(' ')[0]));
  let message = 'Try a project name like AquaRunway, RepoViewfinder or PhoneBox. You can also ask about my skills, education or contact details.';
  const matches = searchProjects(q);
  if (project) message = project.body + ' ' + project.points.join(' ');
  else if (/contact|connect|email|hire|available|reach/.test(q)) message = 'Email me at Prashantlakhlan89@gmail.com or use the LinkedIn link in the contact section.';
  else if (matches.length && !/your (stack|skills)/.test(q)) {
    answer.replaceChildren();
    for (const {project:p} of matches) {
      const a = document.createElement('a');
      a.href = '#project-' + p.art;
      a.textContent = p.name + ' ↗';
      a.style.textDecoration = 'underline';
      answer.append(a,document.createTextNode(' — ' + p.stack), document.createElement('br'));
    }
    answer.hidden = false;
    return;
  }
  else if (/stack|skill|tech|language|tools|react|python/.test(q)) message = Array.from(document.querySelectorAll('.toolbox span'), el => el.textContent).join(' · ');
  else if (/college|study|education|about|university/.test(q)) message = document.querySelector('#about p').textContent;
  else if (/project|work|built/.test(q)) message = work.map(p=>p.name).join(' · ') + '. Select any project below for details.';
  answer.textContent = message;
  answer.hidden = false;
}
ask.onsubmit = e => { e.preventDefault(); respond(ask.elements[0].value); ask.reset(); };
document.querySelectorAll('.options button').forEach(b => b.onclick = () => respond(b.textContent));
const stopWords = new Set('a an the and or your you do did have with for where how which what who use used project projects my me show about in on at is can tell of to'.split(' '));
function tokens(text) {
  return text.toLowerCase().match(/[a-z0-9]+#?/g)?.filter(t => !stopWords.has(t)) || [];
}
const corpus = work.map(p => tokens([p.name,p.stack,p.body,...p.points].join(' ')));
function vector(words) {
  const v = new Map();
  for (const term of words) {
    const hits = corpus.filter(doc => doc.includes(term)).length;
    const weight = 1 + Math.log((1 + corpus.length)/(1 + hits));
    v.set(term,(v.get(term)||0)+weight);
  }
  const length = Math.hypot(...v.values()) || 1;
  for (const [term,w] of v) v.set(term,w/length);
  return v;
}
const documents = corpus.map(vector);
function searchProjects(query) {
  const q = vector(tokens(query));
  return documents.map((doc,i) => ({
    project:work[i],
    score:[...q].reduce((sum,[key,w])=>sum+w*(doc.get(key)||0),0)
  })).filter(hit=>hit.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
}
document.querySelector('.example a').onclick = e => {
  e.preventDefault();
  ask.elements[0].value = 'Where did you use Firebase?';
  respond(ask.elements[0].value);
  answer.scrollIntoView({block:'center'});
};
