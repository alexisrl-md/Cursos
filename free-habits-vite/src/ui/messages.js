import { DomainError } from '../domain/index.js';

export function showMessage(message, type = 'success') {
  const messageBox = document.getElementById('messageBox');
  messageBox.textContent = message;
  messageBox.className = `message-box ${type}`;

  setTimeout(() => {
    messageBox.classList.add('hidden');
  }, 3000);
}

export function safeAction(action, onSuccess, onError) {
  try {
    const result = action();
    if (onSuccess) {
      onSuccess(result);
    }
    return result;
  } catch (error) {
    let message = 'Error inesperado';

    if (error instanceof DomainError) {
      message = error.message;
      console.error(`[${error.code}] ${error.message}`);
    } else if (error instanceof Error) {
      message = error.message;
      console.error('Error:', error);
    }

    if (onError) {
      onError(error);
    }

    showMessage(message, 'error');
    return null;
  }
}
