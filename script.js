// scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), {threshold: .15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// floating dust particles
const c = document.getElementById('dust'), x = c.getContext('2d');
let W, H, P = [];
function size(){ W = c.width = innerWidth; H = c.height = innerHeight; }
addEventListener('resize', size); size();
for (let i = 0; i < 70; i++) P.push({x: Math.random()*W, y: Math.random()*H, r: Math.random()*1.4+.3, v: Math.random()*.25+.05});
(function loop(){
  x.clearRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,255,255,.45)';
  P.forEach(p => { p.y -= p.v; if (p.y < 0) { p.y = H; p.x = Math.random()*W; } x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); });
  requestAnimationFrame(loop);
})();

// parallax on plates
addEventListener('scroll', () => {
  document.querySelectorAll('.plate').forEach(p => {
    const r = p.getBoundingClientRect();
    p.style.translate = '0 ' + ((r.top - innerHeight/2) * -.06) + 'px';
  });
}, {passive: true});

// reviews slider (RTL-safe)
const t = document.getElementById('track');
document.getElementById('next').onclick = () => t.scrollBy({left: -340, behavior: 'smooth'});
document.getElementById('prev').onclick = () => t.scrollBy({left: 340, behavior: 'smooth'});
setInterval(() => {
  const end = Math.abs(t.scrollLeft) + t.clientWidth >= t.scrollWidth - 4;
  t.scrollTo({left: end ? 0 : t.scrollLeft - 340, behavior: 'smooth'});
}, 5000);

// booking form (front-end only for now)
document.getElementById('bookForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('ok').hidden = false;
  e.target.reset();
});
