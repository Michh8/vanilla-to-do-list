export function validateTaskText(taskText) {
  const normalizedText = taskText.trim();

  if (!normalizedText) {
    throw new Error('Por favor escribe una tarea');
  }

  return normalizedText;
}
