import styles from "./Start.module.css"
import buttons from "../styles/buttons.module.css"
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
                    return <li key={topic.id}><button className={`${styles.topicButton} ${
                        currentTopic === topic.id ? styles.selected : ""
                    }`} 
              onClick={() => setCurrentTopic(topic.id)}>{topic.label}</button></li>
                })}
            </ul>
            <button 
            disabled={currentTopic === null}
            className={buttons.primaryButton}
            onClick={() => {if(currentTopic === null) return;
            props.onStart(currentTopic)}}>Start training</button>
        </section>
    )
}