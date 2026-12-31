import llm from './src/llm.js';

// let prompt="What is Ai";
// let prompt="What is your name? Introduce your self. give me multiplication Table of 30";
let prompt="what is a transformer";
let response=await llm(prompt);
console.log(response.content);
