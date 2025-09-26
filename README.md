# Vanilla RAG pipeline with Ollama and DeepSeek with Weaviate

This repository contains a minimal RAG pipeline using Ollama (DeepSeek for generation, nomic-embed-text for embeddings) with Weaviate as the vector store, plus Docker Compose and a GitHub Actions workflow.

## Structure

- `docker/` - Docker-related files (e.g., `compose.yml`)
- `src/` - Source code
- `tests/` - Test files
- `.github/workflows/` - CI/CD pipelines

## Quickstart

1. Build and run locally with Docker Compose:

   ```bash
   docker compose -f docker/compose.yml up --build
   ```

2. GitHub Actions will build and push an image to GHCR on pushes to `main`.


## Sample output

```text
npm start

> vanillarag@1.0.0 start
> node src/ragdemo.js

ℹ️ Schema already exists.
📥 Inserted: Azure AI-102 is about designing AI solutions with Cognitive Services.
📥 Inserted: DP-100 is focused on machine learning and data science with Azure ML.
Type your question, or 'exit' to quit.

You> hi what is azure
⠧ Thinking... 🔍 Retrieved context:
 Azure AI-102 is about designing AI solutions with Cognitive Services.
Azure AI-102 is about designing AI solutions with Cognitive Services.
⠴ Thinking... 🤖 Answer: <think>
Okay, I'm starting with the user's asking about Azure Cognitive Services, specifically mentioning "AI1 twice with typos probably meant Cognitive Services. Query has common typo. They say "AI designing solutions" twice too – maybe referring solutions development or implementation. Not clear. Query is just "hi" at end might typo or typo. Focus on the main part is Azure Cognitive Services.

User might be confused or new Azure or looking for basics. Could be developer or architecting services. Need to ask them clarify but response shouldn't assume too much. Just list common points to help. Mention it's about tools for building AI apps with services like speech, text etc. Keep it simple and positive inviting. Maybe they'll follow up with details if needed.
</think>
</think>
It looks like you're asking about **Azure Cognitive Services!**

Azure Cognitive Services are a set of tools from Microsoft that help you build AI features into apps like speech recognition, vision understanding natural language 
etc. for chatbots. Good for add intelligence to websites games or apps. Need details?
✅ Done.
You> exit
```


# VanilaRAGpipeline
