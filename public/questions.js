const ask = document.querySelector('#ask');
const answer = document.querySelector('#answer');
function respond(question) {
  const q = question.trim().toLowerCase();
  const project = work.find(p => q.includes(p.name.toLowerCase().split(' ')[0]));
  let message = 'Try a project name like AquaRunway, RepoViewfinder or PhoneBox. You can also ask about my skills, education or contact details.';
  if (project) message = project.body + ' ' + project.points.join(' ');
  else if (/contact|connect|email|hire|available|reach/.test(q)) message = 'Email me at Prashantlakhlan89@gmail.com or use the LinkedIn link in the contact section.';
  else if (/stack|skill|tech|language|tools|react|python/.test(q)) message = Array.from(document.querySelectorAll('.toolbox span'), el => el.textContent).join(' · ');
  else if (/college|study|education|about|university/.test(q)) message = document.querySelector('#about p').textContent;
  else if (/project|work|built/.test(q)) message = work.map(p=>p.name).join(' · ') + '. Select any project below for details.';
  answer.textContent = message;
  answer.hidden = false;
}
ask.onsubmit = e => { e.preventDefault(); respond(ask.elements[0].value); ask.reset(); };
document.querySelectorAll('.options button').forEach(b => b.onclick = () => respond(b.textContent));
