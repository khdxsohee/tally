const KEY = 'tally.v1';
const list = document.getElementById('list');
const tpl = document.getElementById('tpl');
let state = load();

function load(){ try{ return JSON.parse(localStorage.getItem(KEY)) || []; }catch{ return []; } }
function save(){ localStorage.setItem(KEY, JSON.stringify(state)); }
function uid(){ return Math.random().toString(36).slice(2,9); }

function render(){
  list.innerHTML = '';
  state.forEach(c => {
    const node = tpl.content.firstElementChild.cloneNode(true);
    node.dataset.id = c.id;
    node.querySelector('.name').value = c.name;
    node.querySelector('.val').textContent = c.val;
    node.querySelector('.inc').onclick = () => bump(c.id, +1);
    node.querySelector('.dec').onclick = () => bump(c.id, -1);
    node.querySelector('.name').oninput = e => { c.name = e.target.value; save(); };
    node.querySelector('.del').onclick = () => { state = state.filter(x=>x.id!==c.id); save(); render(); };
    list.appendChild(node);
  });
}
function bump(id, d){
  const c = state.find(x=>x.id===id); if(!c) return;
  c.val += d; save(); render();
}
document.getElementById('add').onclick = () => {
  state.push({id: uid(), name: 'counter ' + (state.length+1), val: 0});
  save(); render();
};
render();