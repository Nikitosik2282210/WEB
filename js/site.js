document.getElementById('f').addEventListener('submit',function(ev){
ev.preventDefault();
try{var l=JSON.parse(localStorage.getItem('fv')||'[]');l.push({n:n.value,e:e.value,d:d.value});localStorage.setItem('fv',JSON.stringify(l))}catch(x){}
this.style.display='none';document.getElementById('ok').style.display='block'});
