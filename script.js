(function(){
  var themeBtn=document.getElementById('theme');
  var root=document.documentElement;
  var saved=localStorage.getItem('theme');
  var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;
  function apply(t){root.setAttribute('data-theme',t);localStorage.setItem('theme',t)}
  if(saved){apply(saved)}else if(prefersDark){apply('dark')}
  if(themeBtn){themeBtn.addEventListener('click',function(){var next=root.getAttribute('data-theme')==='dark'?'light':'dark';apply(next)})}
  var year=document.getElementById('year');
  if(year){year.textContent=new Date().getFullYear()}
})();