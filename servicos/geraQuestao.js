const servico_montaPergunta = (x, y, operador) => {
  if ( x > y) {
    return x + operador + y;
  } else {
    return y + operador + x;
  }
}

const servico_calculaRestultado = (x, y, oprerador) => {
  let resultado;

  let valorA;
  let valorB;

  if (x > y) {
    valorA = x;
    valorB = y;
  } else {
    valorA = y;
    valorB = x;
  }

  if (oprerador == '+') {
    resultado = valorA + valorB;
  } else if (oprerador == '-') {
    resultado = valorA - valorB;
  } else if (oprerador == 'x') {
    resultado = valorA * valorB;
  } else if (oprerador == '/') {
    const resto = valorA % valorB;
    resultado = (valorA - resto) / valorB;
  }

  return resultado;
}

const geraX = () => {
  return Math.floor(Math.random() * 99 + 1);
}

const geraY = () => {
  return Math.floor(Math.random() * 9 + 1);
}

const formataResultadoDecimal = (resultado) => {
  return parseFloat(resultado.toFixed(1));
}

export const verificaRespostaCerta = (respostaUsuario, respostaQuestao) => {
  if (respostaUsuario == respostaQuestao) {
    return true;
  } else {
    return false;
  }
}

export const retornaQuestao = () => {
  const operadores = ['+', '-', 'x', '/'];
  const operadoresSelecionados = operadores[Math.floor(Math.random() * operadores.length)];

  const x = geraX();
  const y = geraY();

  const pergunta = servico_montaPergunta(x, y, operadoresSelecionados);
  const resultado = servico_calculaRestultado(x, y, operadoresSelecionados);

  const questao = {Pergunta: pergunta, Resultado: resultado};

  return questao;
}