(()=>{const els=[...document.querySelectorAll('[data-reveal]')];
if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('is-in'));return}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.05});
els.forEach(e=>io.observe(e))})();
