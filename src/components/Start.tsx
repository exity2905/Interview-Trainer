import styles from "./Start.module.css"
import buttons from "../styles/buttons.module.css"
import type { Topic } from "../quiz.type"
import { useState } from "react"


type StartProps = {
    onStart: (topic: Topic) => void
}

export default function Start(props: StartProps) {
    const topics: { id: Topic; label: string; image: string }[] = [
        { id: "javascript-basics", label: "JavaScript Basics", image: "./images/topics/javascript-basics.png" },
        { id: "arrays-and-objects", label: "Arrays and Objects", image: "./images/topics/arrays-and-objects.png" },
        { id: "functions", label: "Functions", image: "./images/topics/functions.png" },
        { id: "async", label: "Asynchronous JavaScript", image: "./images/topics/async.png" },
    ];

    const [currentTopic, setCurrentTopic] = useState<Topic | null>(null)

    return (
        <section>
            <h1>Choose a topic</h1>
            <ul className={styles.startContainer}>
                {topics.map(topic => {
                    return (
                        <div className={`${styles.topicCard} ${
                            currentTopic === topic.id ? styles.selected : ""
                        }`}>
                            <img src={topic.image} alt="topic picture" className={styles.topicImage} />
                            <li key={topic.id}>
                                <button className={styles.topicButton}
                                    onClick={() => setCurrentTopic(topic.id)}>{topic.label}</button>
                            </li>
                        </div>
                    )
                })}
            </ul>
            <button
                disabled={currentTopic === null}
                className={buttons.primaryButton}
                onClick={() => {
                    if (currentTopic === null) return;
                    props.onStart(currentTopic)
                }}>Start training</button>
        </section>
    )
}