
import dotenv from "dotenv";
dotenv.config();

import { Pinecone } from "@pinecone-database/pinecone";
import {
    PineconeEmbeddings,
    PineconeStore
} from "@langchain/pinecone";

export const Embedding = new PineconeEmbeddings({
    model: "multilingual-e5-large",
});

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});

export const pineconeIndex = pc.Index("company-policy-legacy");

export const namespace = "novabyte-policy";

export const getVectorStore = async () => {
    const vectorStore = await PineconeStore.fromExistingIndex(
        Embedding,
        {
            pineconeIndex,
            namespace,
        }
    );

    return vectorStore;
};
