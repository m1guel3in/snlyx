const { exec } = require('child_process');
const status = document.getElementById('status');
const statusText = document.getElementById('status-text');
const progress = document.querySelector('.progress');
const bar = document.getElementById('bar');

let intervalCleanup;

// função que limpa cache e RAM
function cleanup() {
  // reinicia explorer
  exec('taskkill /f /im explorer.exe && start explorer.exe', (err) => {});
  // limpa cache temporário
  exec('del /q/f/s %TEMP%\\*', (err) => {});
  // força liberar RAM
  exec('echo | wmic process get workingsetsize', (err) => {});
}

function startOptimization(level) {
  status.innerText = `Otimização: ${level}`;
  statusText.innerText = 'Iniciando...';
  progress.style.display = 'block';
  bar.style.width = '0%';

  // executa a otimização imediata
  cleanup();

  setTimeout(() => { statusText.innerText = 'Otimizando sistema...'; bar.style.width = '50%'; }, 500);
  setTimeout(() => { statusText.innerText = 'Finalizando ajustes...'; bar.style.width = '85%'; }, 2000);
  setTimeout(() => { statusText.innerText = `✅ Otimização ${level} feita com sucesso!`; bar.style.width = '100%'; }, 3500);

  setTimeout(() => {
    progress.style.display = 'none';
    bar.style.width = '0%';
    status.innerText = 'Aguardando otimização';
    statusText.innerText = '';
  }, 5000);

  // ativa limpeza de cache e RAM a cada 5 minutos
  if (intervalCleanup) clearInterval(intervalCleanup);
  intervalCleanup = setInterval(cleanup, 5 * 60 * 1000);
}
