const services=['Service 1: Technology Solution', 'Service 2: Technology Solution', 'Service 3: Technology Solution', 'Service 4: Technology Solution', 'Service 5: Technology Solution', 'Service 6: Technology Solution', 'Service 7: Technology Solution', 'Service 8: Technology Solution', 'Service 9: Technology Solution', 'Service 10: Technology Solution', 'Service 11: Technology Solution', 'Service 12: Technology Solution', 'Service 13: Technology Solution', 'Service 14: Technology Solution', 'Service 15: Technology Solution', 'Service 16: Technology Solution', 'Service 17: Technology Solution', 'Service 18: Technology Solution', 'Service 19: Technology Solution', 'Service 20: Technology Solution', 'Service 21: Technology Solution', 'Service 22: Technology Solution', 'Service 23: Technology Solution', 'Service 24: Technology Solution', 'Service 25: Technology Solution', 'Service 26: Technology Solution', 'Service 27: Technology Solution', 'Service 28: Technology Solution', 'Service 29: Technology Solution', 'Service 30: Technology Solution', 'Service 31: Technology Solution', 'Service 32: Technology Solution', 'Service 33: Technology Solution', 'Service 34: Technology Solution', 'Service 35: Technology Solution', 'Service 36: Technology Solution', 'Service 37: Technology Solution', 'Service 38: Technology Solution', 'Service 39: Technology Solution', 'Service 40: Technology Solution', 'Service 41: Technology Solution', 'Service 42: Technology Solution', 'Service 43: Technology Solution', 'Service 44: Technology Solution', 'Service 45: Technology Solution', 'Service 46: Technology Solution', 'Service 47: Technology Solution', 'Service 48: Technology Solution', 'Service 49: Technology Solution', 'Service 50: Technology Solution', 'Service 51: Technology Solution', 'Service 52: Technology Solution'];
const wrap=document.getElementById('services');
const search=document.getElementById('search');
function render(q=''){
wrap.innerHTML='';
services.filter(s=>s.toLowerCase().includes(q.toLowerCase())).forEach(s=>{
 const d=document.createElement('div');
 d.className='card';
 d.innerHTML=`<h3>${s}</h3><p>Professional solution by KLARITYXPERT.</p><button>Learn More</button>`;
 wrap.appendChild(d);
});
}
search.oninput=e=>render(e.target.value);
render();
