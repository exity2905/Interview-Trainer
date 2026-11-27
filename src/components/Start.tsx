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
                    return <li key={topic.id}><button className={`topic-button ${
                        currentTopic === topic.id ? "topic-button--selected" : ""
                    }`} 
              onClick={() => setCurrentTopic(topic.id)}>{topic.label}</button></li>
                })}
            </ul>
            <button 
            disabled={currentTopic === null}
            className="primary-button"
            onClick={() => {if(currentTopic === null) return;
            props.onStart(currentTopic)}}>Start training</button>
        </section>
    )
}