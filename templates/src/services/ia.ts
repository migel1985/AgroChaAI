export interface IaResponse {
  success: boolean;
  respuesta: string;
  error?: string;
}

export async function hablarConIa(
  mensaje: string,
  descCapitulo: string, 
  capituloId?: number, 
  userId?: number
): Promise<IaResponse> {
  const response = await fetch('https://nonbotanical-stacy-uncriminally.ngrok-free.dev/agrosync-api/hablar_con_ia', {
    method: 'POST',
    headers: {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "69420" // Esto es lo que rompe el bloqueo
    },
    body: JSON.stringify({ 
      mensaje,
      descCapitulo, 
      capitulo_id: capituloId, 
      user_id: userId 
    })
  });

  if (!response.ok) {
    throw new Error('Error conectando con la IA');
  }
  
  return await response.json();
}
