import { describe, it, expect } from 'vitest'
import { OllamaEmbeddings } from '@langchain/community/embeddings/ollama'
import { Ollama } from '@langchain/community/llms/ollama'
import config from '../src/config.js'

const maybe = process.env.INTEGRATION ? describe : describe.skip

maybe('Ollama integration', () => {
  it('can call embeddings endpoint', async () => {
    const emb = new OllamaEmbeddings({ model: 'nomic-embed-text', baseUrl: config.ollama.baseUrl })
    const vec = await emb.embedQuery('hello world')
    expect(Array.isArray(vec)).toBe(true)
    expect(vec.length).toBeGreaterThan(0)
  }, 60000)

  it('can generate with llm', async () => {
    const llm = new Ollama({ model: 'deepseek-r1', baseUrl: config.ollama.baseUrl })
    const out = await llm.invoke('Say hi in one short sentence')
    expect(typeof out).toBe('string')
    expect(out.length).toBeGreaterThan(0)
  }, 60000)
})


