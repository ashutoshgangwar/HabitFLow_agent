import { ChatOllama } from "@langchain/community/chat_models/ollama";
import { HumanMessage, AIMessage } from "@langchain/core/messages";

const llm = new ChatOllama({
  model: "mistral",
});

const messages = [
  new HumanMessage("My name is Ashutosh"),
  new AIMessage("Nice to meet you Ashutosh"),
  new HumanMessage("What is my name?")
];

const response = await llm.invoke(messages);

console.log('AI Response-------', response.content);
