const fs = require('fs');
const path = require('path');
const minimist = require('minimist');

const argumentos = minimist(process.argv.slice(2));

const aluno = argumentos.aluno;
const servico = argumentos.servico;

if (!aluno || !servico) {
  console.log('Erro: informe o aluno e o serviço.');
  console.log('Exemplo: node app.js --aluno Felipe --servico "Acesso AAPM"');
  process.exit();
}

const caminhoPasta = path.join(__dirname, 'registros');
const caminhoArquivo = path.join(caminhoPasta, 'atendimentos.txt');

if (!fs.existsSync(caminhoPasta)) {
  fs.mkdirSync(caminhoPasta);
}

const registro = `Aluno: ${aluno} | Serviço: \n${servico}\n`;

fs.appendFileSync(caminhoArquivo, registro);

const historico = fs.readFileSync(caminhoArquivo, 'utf-8');

console.log('Atendimento registrado com sucesso.');
console.log('--- Histórico de Atendimentos ---');
console.log(historico);
