export type Topic = "javascript-basics" | "arrays-and-objects" | "functions" | "async";

export type Question = {
    topic: Topic,
    id: number,
    text: string,
    explanation: string
}

export type Rating = "good" | "partially" | "bad"


 