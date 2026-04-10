let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
let filtro = 'todas';

function salvar() {
  localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function criarTarefa() {
  const input = document.getElementById('inputTarefa');
  const texto = input.value.trim();
  
  if (!texto) return alert("Escreve algo!");
  
  tarefas.unshift({
    id: Date.now(),
    texto,
    done: false
  });
  
  input.value = '';
  salvar();
  render();
}

function definirFiltro(f, btn) {
  filtro = f;
  
  document.querySelectorAll('.filters button')
    .forEach(b => b.classList.remove('active'));
  
  btn.classList.add('active');
  render();
}

function concluir(id) {
  const t = tarefas.find(t => t.id === id);
  t.done = !t.done;
  salvar();
  render();
}

function deletar(id) {
  tarefas = tarefas.filter(t => t.id !== id);
  salvar();
  render();
}

function limparConcluidas() {
  tarefas = tarefas.filter(t => !t.done);
  salvar();
  render();
}

function getTarefas() {
  if (filtro === 'pendentes') return tarefas.filter(t => !t.done);
  if (filtro === 'concluidas') return tarefas.filter(t => t.done);
  return tarefas;
}

function render() {
  const lista = document.getElementById('lista');
  const stats = document.getElementById('stats');
  
  const visiveis = getTarefas();
  const concluidas = tarefas.filter(t => t.done).length;
  
  stats.innerHTML = `${tarefas.length} tarefa(s) — ${concluidas} concluída(s)`;
  
  lista.innerHTML = visiveis.map(t => `
    <div class="task-item ${t.done ? 'done' : ''}">
      <div class="check" onclick="concluir(${t.id})"></div>
      <span class="task-text">${t.texto}</span>
      <div class="actions">
        <button onclick="deletar(${t.id})">✕</button>
      </div>
    </div>
  `).join('');
}

document.getElementById('inputTarefa')
  .addEventListener('keydown', e => {
    if (e.key === 'Enter') criarTarefa();
  });

render();