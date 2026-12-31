
import dotenv from "dotenv";
dotenv.config();

import { Pinecone } from "@pinecone-database/pinecone";

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});

const names = [
    "company-policy",
    "company-policy-vector",
    "company-policy-langchain",
];

for (const name of names) {
    const info = await pc.describeIndex(name);

    console.log(`\n========== ${name} ==========`);
    console.dir(info, { depth: null });
}
