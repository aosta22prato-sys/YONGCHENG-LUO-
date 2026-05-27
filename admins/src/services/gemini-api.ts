export async function geminiGenerate(
  model: string,
  contents: any[],
  config?: any
): Promise<{ text: string; candidates: any[] }> {
  const response = await fetch('/api/gemini/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ model, contents, config })
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Gemini API error');
  }
  
  return response.json();
}

export async function geminiGenerateStream(
  model: string,
  contents: any[],
  config?: any,
  onChunk?: (text: string) => void
): Promise<string> {
  const response = await fetch('/api/gemini/generate-stream', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ model, contents, config })
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Gemini stream error');
  }
  
  const reader = response.body?.getReader();
  const decoder = new TextDecoder();
  let fullText = '';
  
  if (reader) {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value);
      fullText += chunk;
      if (onChunk) onChunk(chunk);
    }
  }
  
  return fullText;
}
