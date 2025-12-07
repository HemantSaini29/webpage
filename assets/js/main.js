// Minimal script for year and mobile nav
document.addEventListener('DOMContentLoaded', function(){
  const yearEls = ['year','year2','year3','year4','year5','year6','year7'];
  const y = new Date().getFullYear();
  yearEls.forEach(id => {
    const el = document.getElementById(id);
    if(el) el.textContent = y;
  });

  const navToggle = document.getElementById('navToggle');
  navToggle && navToggle.addEventListener('click', function(){
    const nav = document.querySelector('.nav');
    if(!nav) return;
    const shown = nav.style.display === 'flex';
    nav.style.display = shown ? 'none' : 'flex';
  });

  // Simple form handlers to prevent reload (demo)
  document.querySelectorAll('form').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      alert('Thank you — this demo form won\'t submit in the static demo. Replace action="#" with your backend or form provider.');
    });
  });
});
