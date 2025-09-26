import { describe, it, expect, vi } from 'vitest'
import { OllamaEmbeddings } from '@langchain/community/embeddings/ollama'
import { Ollama } from '@langchain/community/llms/ollama'
import config from '../src/config.js'

describe('Model configuration', () => {
  it('constructs embeddings with configured baseUrl', () => {
    const emb = new OllamaEmbeddings({ model: 'nomic-embed-text', baseUrl: config.ollama.baseUrl })
    expect(emb).toBeTruthy()
  })

  it('constructs llm with configured baseUrl', () => {
    const llm = new Ollama({ model: 'deepseek-r1', baseUrl: config.ollama.baseUrl })
    expect(llm).toBeTruthy()
  })
})


