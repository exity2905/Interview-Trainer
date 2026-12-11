import styles from "./Finish.module.css"
import type { Rating } from "../quiz.type"

type FinishProps = {
    ratings: Record<number, Rating>,
    onFinish: () => void,
    onRepeat: () => void
}

export default function Finish(props : FinishProps){

    const goodCount = Object.values(props.ratings).filter(record => {
        return record === "good"
    }).length

    const partiallyCount = Object.values(props.ratings).filter(record => {
        return record === "partially"
    }).length

    const badCount = Object.values(props.ratings).filter(record => {
        return record === "bad"
    }).length

    return(
        <section className={styles.finish}>
            <h1>Training completed!</h1>
            <p>Good: {goodCount}</p>
            <p>Partially: {partiallyCount}</p>
            <p>Bad: {badCount}</p>
            <button onClick={props.onRepeat}>Repeat problematic questions</button>
            <button onClick={props.onFinish}>Start Again</button>
        </section>
    )
}