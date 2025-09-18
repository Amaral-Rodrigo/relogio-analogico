// Seleciona cada um dos ponteiros do relógio
const hourHand = document.querySelector('.hand.hour');
const minuteHand = document.querySelector('.hand.minutes');
const secondHand = document.querySelector('.hand.seconds');

// Esta função define a rotação de um elemento com base em uma porcentagem
const setRotation = (element, rotationPercentage) => {
  element.style.setProperty('--rotation', rotationPercentage * 360);
};

// Esta é a função principal que calcula a hora e move os ponteiros
const setClock = () => {
  const currentDate = new Date();
  
  // Calcula a porcentagem de rotação para cada ponteiro
  // O cálculo dos ponteiros de minuto e hora leva em conta a posição do ponteiro anterior
  const secondsPercentage = currentDate.getSeconds() / 60;
  const minutesPercentage = (currentDate.getSeconds() / 60 + currentDate.getMinutes()) / 60;
  const hoursPercentage = (currentDate.getMinutes() / 60 + currentDate.getHours()) / 12;

  // Aplica a rotação a cada ponteiro
  setRotation(secondHand, secondsPercentage);
  setRotation(minuteHand, minutesPercentage);
  setRotation(hourHand, hoursPercentage);
};

// Chama a função imediatamente para ajustar o relógio ao carregar a página
setClock();

// Atualiza o relógio a cada 1000 milissegundos (1 segundo)
setInterval(setClock, 1000);