/** Descarga un texto como archivo, generado en el navegador (sin pasar por ningún servidor). */
export function downloadText(fileName: string, content: string, mimeType = 'text/plain'): void {
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  // Se libera en el siguiente ciclo para no cancelar la descarga en algunos navegadores.
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}
