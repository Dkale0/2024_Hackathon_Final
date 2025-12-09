// utils/gameHelpers.js
export const openADOGame = (onComplete) => {
  const adoGameWindow = window.open('/ado-game', 'ADOGame', 'width=800,height=600');
  
  window.addEventListener('message', (event) => {
    if (event.data === 'adoGameComplete') {
      onComplete();
      adoGameWindow.close();
    }
  });
};