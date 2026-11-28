import styles from "./QuestionCard.module.css"
import type { Question } from "../quiz.type"

type QuestionCardProps = {
    question: Question,
    questionNumber: number,
    questionsAmount: number
}

export default function QuestionCard(props: QuestionCardProps){
    return(
      <div className={styles.questionCard}>
        <p>{props.questionNumber}/{props.questionsAmount}</p>
        <h2>{props.question.text}</h2>
      </div>  
    )
}