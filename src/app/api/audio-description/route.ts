import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic()

export async function POST(request: Request) {
  try {
    const { chartType, title, data, filters } = await request.json()

    const filtersText = Object.entries(filters as Record<string, string>)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ')

    const dataText = JSON.stringify(data, null, 2)

    const prompt =
      `Você é um especialista em acessibilidade digital. ` +
      `Gere uma audiodescrição concisa e objetiva em português (pt-BR) para um gráfico de ${chartType === 'bar' ? 'barras' : chartType === 'line' ? 'linhas' : 'pizza'}.\n\n` +
      `Título: ${title}\n` +
      `Filtros aplicados: ${filtersText}\n` +
      `Dados do gráfico:\n${dataText}\n\n` +
      `Instruções:\n` +
      `- Descreva os valores de forma ordenada e clara\n` +
      `- Destaque o valor máximo e mínimo\n` +
      `- Mencione tendências ou padrões relevantes\n` +
      `- Seja direto: máximo 5 frases curtas\n` +
      `- Não use markdown, apenas texto simples\n` +
      `- Comece diretamente com a descrição, sem introdução`

    const message = await client.messages.create({
      model: 'claude-opus-4-8',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    })

    const description = message.content
      .filter((b) => b.type === 'text')
      .map((b) => (b as { type: 'text'; text: string }).text)
      .join('')

    return Response.json({ description })
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[audio-description]', message)
    return Response.json({ error: message }, { status: 500 })
  }
}
