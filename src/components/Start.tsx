import type { Topic } from "../quiz.type" 
import { useState } from "react"


type StartProps = {
    onStart: (topic: Topic) => void
}

export default function Start(props: StartProps){
    const topics: { id: Topic; label: string }[] = [
        { id: "javascript-basics", label: "JavaScript Basics" },
        { id: "arrays-and-objects", label: "Arrays and Objects" },
        { id: "functions", label: "Functions" },
        { id: "async", label: "Asynchronous JavaScript" },
    ];

    const [currentTopic, setCurrentTopic] = useState<Topic | null>(null)

    return(
        <section>
            <ul>
                {topics.map(topic => {
                    return <li key={topic.id}><button className={`border rounded-lg px-4 py-2 cursor-pointer ${
                        currentTopic === topic.id
                            ? "bg-indigo-600 text-white border-indigo-600"
                            : "bg-white text-gray-900 border-gray-300"
                    }`} 
              onClick={() => setCurrentTopic(topic.id)}>{topic.label}</button></li>
                })}
            </ul>
            <button 
            disabled={currentTopic === null}
            className="mt-6 rounded-lg bg-indigo-600 px-5 py-2 text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => {if(currentTopic === null) return;
            props.onStart(currentTopic)}}>Start training</button>
        </section>
    )
}