const fs = require('fs');
const path = require('path');

function loadAgent(agentId) {
  const agentPath = path.join(__dirname, 'development', 'agents', `${agentId}.md`);
  if (!fs.existsSync(agentPath)) {
    console.error(`Agente "${agentId}" nao encontrado em ${agentPath}`);
    process.exit(1);
  }
  return fs.readFileSync(agentPath, 'utf-8');
}

function renderGreeting(agentId) {
  const agentContent = loadAgent(agentId);
  const nameMatch = agentContent.match(/^# (.+)$/m);
  const personaMatch = agentContent.match(/## Persona\n(.+?)(?:\n##|\n$)/s);

  const name = nameMatch ? nameMatch[1].trim() : agentId;
  const persona = personaMatch ? personaMatch[1].trim() : '';

  const greeting = `
=============================================
  ${name} ativado
=============================================

${persona}

Comandos disponiveis:
  *help          - Lista comandos
  *exit          - Sai do modo agente
  *task {name}   - Executa task
  *workflow {name} - Executa workflow

=============================================
  Digite *help para mais informacoes.
=============================================
`;

  return greeting;
}

const agentId = process.argv[2] || 'aios-master';
console.log(renderGreeting(agentId));
