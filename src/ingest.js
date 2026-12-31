
// import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
// import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
// import { PineconeStore } from "@langchain/pinecone";

// import { Embedding, pineconeIndex, namespace } from "./pinecone.js";

// // 1. Load PDF
// const loader = new PDFLoader("data/company-policy.pdf");

// const docs = await loader.load();

// console.log("PDF loaded successfully");

// // 2. Split documents into chunks
// const splitter = new RecursiveCharacterTextSplitter({
//     chunkSize: 500,
//     chunkOverlap: 100,
// });

// const chunks = await splitter.splitDocuments(docs);

// console.log("Chunks created:", chunks.length);

// // 3. Store chunks in Pinecone
// await PineconeStore.fromDocuments(chunks, Embedding, {
//     pineconeIndex,
//     namespace,
// });

// console.log("All data stored in vector DB");



import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";

import { Embedding, pineconeIndex, namespace } from "./pinecone.js";

try {
    // 1. Load PDF
    const loader = new PDFLoader("data/company-policy.pdf");
    const docs = await loader.load();

    console.log("PDF loaded successfully:", docs.length);

    // 2. Split documents
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 500,
        chunkOverlap: 100,
    });

    const chunks = await splitter.splitDocuments(docs);

    console.log("Chunks created:", chunks.length);

    // 3. Test embedding generation
    console.log("Testing embeddings...");

    const testEmbedding = await Embedding.embedQuery(
        "What is the company policy?"
    );

    console.log("Embedding dimension:", testEmbedding.length);

    // 4. Upload to Pinecone
    console.log("Starting Pinecone upload...");

    await PineconeStore.fromDocuments(
        chunks,
        Embedding,
        {
            pineconeIndex,
            namespace,
        }
    );

    console.log("Upload completed successfully!");

    // 5. Verify upload
    await new Promise(resolve => setTimeout(resolve, 2000));

    const stats = await pineconeIndex.describeIndexStats();

    console.log("Pinecone stats:", stats);
    console.log("Record count:", stats.namespaces?.[namespace]?.recordCount ?? 0);

} catch (error) {
    console.error("INGESTION ERROR:", error);
}
