import styles from "./Selection.module.css"
import buttons from "../styles/buttons.module.css"
import type { Topic } from "../quiz.type"
import type { TopicItem } from "../quiz.type"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"



type StartProps = {
    onStart: (topic: Topic) => void
}

export default function Start(props: StartProps) {
   
    const { technology } = useParams();

    const [currentTopic, setCurrentTopic] = useState<Topic | null>(null)
    const [topics, setTopics] = useState<TopicItem[]>([])

    useEffect(() => {
        async function loadTopics() {
            try {
                const response = await fetch(`http://localhost:3001/topics?technology=${technology}`)
                if (!response.ok) {
                    throw new Error("Failed to load questions");
                }
                const data = await response.json()
                setTopics(data)
            } catch (error) {
                console.error("Failed to load topics:", error);
            }
        }
        loadTopics()
        
    }, [technology])

    return (
        <section>
            <h1>Choose a topic</h1>
            <ul className={styles.grid}>
                {topics.map(topic => {
                    return (
                        <div className={`${styles.card} ${
                            currentTopic === topic.id ? styles.selected : ""
                        }`}>
                            {topic.image_url && <img src={topic.image_url} alt="topic picture" className={styles.image} />}
                            <li key={topic.id}>
                                <button className={styles.button}
                                    onClick={() => setCurrentTopic(topic.id)}>{topic.label}
                                </button>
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