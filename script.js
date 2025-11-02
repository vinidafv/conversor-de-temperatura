document.addEventListener('DOMContentLoaded', () => {
  const inputValor = document.querySelector('.input_valor');
  const input = document.querySelector('.input');
  const output = document.querySelector('.output');
  const btnConverter = document.getElementById('converter');
  const btnLimpar = document.getElementById('limpar');
  const resultadoDiv = document.querySelector('.resultado');
  const resultadoFinal = document.querySelector('.resultado_final');

  function converterTemperatura() {
    const valor = parseFloat(inputValor.value);
    const deUnidade = input.value.toLowerCase();
    const paraUnidade = output.value.toLowerCase();

    if (isNaN(valor)) {
      resultadoFinal.textContent = 'Por favor, insira um número válido';
      resultadoDiv.classList.add('mostrar');
      return;
    }

    let temperaturaConvertida;

    if (deUnidade === 'celsius') {
      if (paraUnidade === 'fahrenheit') {
        temperaturaConvertida = (valor * 9/5) + 32;
      } else if (paraUnidade === 'kelvin') {
        temperaturaConvertida = valor + 273.15;
      } else {
        temperaturaConvertida = valor;
      }
    } else if (deUnidade === 'fahrenheit') {
      if (paraUnidade === 'celsius') {
        temperaturaConvertida = (valor - 32) * 5/9;
      } else if (paraUnidade === 'kelvin') {
        temperaturaConvertida = (valor - 32) * 5/9 + 273.15;
      } else {
        temperaturaConvertida = valor;
      }
    } else if (deUnidade === 'kelvin') {
      if (paraUnidade === 'celsius') {
        temperaturaConvertida = valor - 273.15;
      } else if (paraUnidade === 'fahrenheit') {
        temperaturaConvertida = (valor - 273.15) * 9/5 + 32;
      } else {
        temperaturaConvertida = valor;
      }
    }

    const resultadoFormatado = temperaturaConvertida.toFixed(2);
    const simbolos = { celsius: '°C', fahrenheit: '°F', kelvin: 'K' };

    resultadoFinal.textContent = `${resultadoFormatado}${simbolos[paraUnidade]}`;
    resultadoDiv.classList.add('mostrar');
  }

  function limparResultado() {
    resultadoFinal.textContent = '---';
    resultadoDiv.classList.remove('mostrar');
    inputValor.value = '';
  }

  btnConverter.addEventListener('click', converterTemperatura);
  btnLimpar.addEventListener('click', limparResultado);

  inputValor.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      converterTemperatura();
    }
  });

  document.querySelector('form').addEventListener('submit', (e) => e.preventDefault());
});
