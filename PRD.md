Crie uma PoC (Prova de conceito) que permita utilizar recurso de audio descrição em gráficos de forma interativa.

Código de exemplo que utilizei como base para essa pesquisa:
```
// Função para disparar a audiodescrição
const playAudioDescription = (text) => {
  if (!('speechSynthesis' in window)) {
    alert("Seu navegador não suporta síntese de fala.");
    return;
  }
  
  window.speechSynthesis.cancel(); // Cancela falas anteriores
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'pt-BR'; // Define o idioma
  utterance.rate = 1.0; // Velocidade da fala
  window.speechSynthesis.speak(utterance);
};
```