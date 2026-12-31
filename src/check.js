import dotenv from "dotenv";
dotenv.config();

import { Pinecone } from "@pinecone-database/pinecone";

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});

const result = await pc.listIndexes();

console.log("Available Pinecone indexes:");

for (const index of result.indexes || []) {
    console.log({
        name: index.name,
        dimension: index.dimension,
        metric: index.metric,
        status: index.status,
    });
}