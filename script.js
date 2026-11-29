const menuButton=document.querySelector('.menu-btn');
const navLinks=document.querySelector('.nav-links');
menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',open)});

const modal=document.getElementById('lessonModal');
document.getElementById('lessonPreview').addEventListener('click',()=>modal.classList.add('open'));
document.querySelector('.modal-close').addEventListener('click',()=>modal.classList.remove('open'));
modal.addEventListener('click',event=>{if(event.target===modal)modal.classList.remove('open')});

const feedback=document.querySelector('.answer-feedback');
document.querySelectorAll('[data-answer]').forEach(button=>button.addEventListener('click',()=>{
  const correct=button.dataset.answer==='correct';
  feedback.textContent=correct?'Correct — the cell membrane controls transport.':'Not quite — try another answer.';
  feedback.style.color=correct?'#63705a':'#9a5a3c';
  if(correct){const progress=JSON.parse(localStorage.getItem('natibioProgress')||'{}');progress['Cell Biology']=true;localStorage.setItem('natibioProgress',JSON.stringify(progress))}
}));

const search=document.getElementById('courseSearch');
search.addEventListener('input',()=>{const term=search.value.toLowerCase().trim();document.querySelectorAll('.course-card').forEach(card=>{card.style.display=card.dataset.title.includes(term)?'block':'none'})});

const progress=JSON.parse(localStorage.getItem('natibioProgress')||'{}');
document.querySelectorAll('[data-course]').forEach(button=>button.addEventListener('click',()=>{
  document.getElementById('modalTitle').textContent=button.dataset.course;
  document.querySelector('.lesson-intro').textContent=`This ${button.dataset.course} course starts with the essential ideas and builds toward practical understanding.`;
  modal.classList.add('open');
  if(progress[button.dataset.course])button.textContent='Reviewed ✓';
}));

document.addEventListener('keydown',event=>{if(event.key==='Escape')modal.classList.remove('open')});
