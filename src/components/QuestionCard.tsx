import type { Question } from "../quiz.type"

type QuestionCardProps = {
    question: Question,
    questionNumber: number,
    questionsAmount: number
}

export default function QuestionCard(props: QuestionCardProps){
    return(
      <div>
        <p>{props.questionNumber}/{props.questionsAmount}</p>
        <h2>{props.question.text}</h2>
      </div>  
    )
}