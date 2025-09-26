import weaviate from "weaviate-ts-client";
import { OllamaEmbeddings } from "@langchain/community/embeddings/ollama";
import { Ollama } from "@langchain/community/llms/ollama";
import { Document } from "@langchain/core/documents";
import { RunnableSequence } from "@langchain/core/runnables";
import config from "./config.js";
import { createInterface } from "readline/promises";
import { stdin as input, stdout as output } from "node:process";

// Lightweight spinner to indicate the app is working
function startSpinner(label = "Thinking") {
  const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
  let i = 0;
  const timer = setInterval(() => {
    const frame = frames[i = (i + 1) % frames.length];
    output.write(`\r${frame} ${label}... `);
  }, 80);
  return () => {
    clearInterval(timer);
    output.write("\r");
    console.log("✅ Done.           ");
  };
}

// 1. Connect to Weaviate
const client = weaviate.client({
  scheme: config.weaviate.scheme,
  host: config.weaviate.host,
});

// 2. Define embedding model (Ollama)
const embeddings = new OllamaEmbeddings({
  model: "nomic-embed-text", // use a local embedding model
  baseUrl: config.ollama.baseUrl,
});

// 3. Define LLM (Ollama)
const llm = new Ollama({
  model: "deepseek-r1", // you can use llama2, mistral, etc.
  baseUrl: config.ollama.baseUrl,
});

// 4. Ensure schema exists in Weaviate
async function initSchema() {
  const schema = {
    class: "Knowledge",
    vectorizer: "none", // we provide vectors ourselves
  };

  try {
    await client.schema.classCreator().withClass(schema).do();
    console.log("✅ Schema created.");
  } catch (err) {
    if (err.message.includes("already exists")) {
      console.log("ℹ️ Schema already exists.");
    } else {
      console.error("Schema error:", err);
    }
  }
}

// 5. Insert documents
async function addDocuments() {
  const docs = [
    new Document({ pageContent: "Azure AI-102 is about designing AI solutions with Cognitive Services." }),
    new Document({ pageContent: "DP-100 is focused on machine learning and data science with Azure ML." }),
  ];

  for (const doc of docs) {
    const vector = await embeddings.embedQuery(doc.pageContent);

    await client.data
      .creator()
      .withClassName("Knowledge")
      .withProperties({ content: doc.pageContent })
      .withVector(vector)
      .do();

    console.log(`📥 Inserted: ${doc.pageContent}`);
  }
}

// 6. Query pipeline (RAG)
async function queryRAG(query) {
  // Embed query
  const queryVector = await embeddings.embedQuery(query);

  // Search Weaviate
  const result = await client.graphql
    .get()
    .withClassName("Knowledge")
    .withFields("content")
    .withNearVector({ vector: queryVector })
    .withLimit(2)
    .do();

  const contextDocs = result.data.Get.Knowledge.map((d) => d.content).join("\n");

  console.log("🔍 Retrieved context:\n", contextDocs);

  // Combine into RAG prompt
  const ragChain = RunnableSequence.from([
    async (input) => `Context:\n${contextDocs}\n\nQuestion: ${input}\nAnswer:`,
    llm,
  ]);

  const answer = await ragChain.invoke(query);
  console.log("🤖 Answer:", answer);
}

// ---- Run interactive demo ----
(async () => {
  await initSchema();
  await addDocuments();

  const rl = createInterface({ input, output });
  console.log("Type your question, or 'exit' to quit.\n");
  try {
    // REPL loop
    // eslint-disable-next-line no-constant-condition
    while (true) {
      const userInput = (await rl.question("You> ")).trim();
      if (userInput.toLowerCase() === "exit") break;
      if (userInput.length === 0) continue;

      try {
        const stop = startSpinner();
        try {
          await queryRAG(userInput);
        } finally {
          stop();
        }
      } catch (err) {
        console.error("Query failed:", err?.message || err);
      }
    }
  } finally {
    rl.close();
  }
})();
