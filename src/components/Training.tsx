import styles from "./Training.module.css"
import buttons from "../styles/buttons.module.css"
import QuestionCard from "./QuestionCard"
import { useState } from "react"
import { useParams } from "react-router-dom"
import type { Question, Rating } from "../quiz.type"
import type { Topic } from "../quiz.type"
import Finish from "./Finish"
import Start from "./Start"



export default function Training() {
  const [currentQuestion, setCurrentQuestion] = useState<number>(0)
  const [answerShowed, setAnswerShowed] = useState<boolean>(false)
  const [questions, setQuestions] = useState<Question[]>([])
  const [ratings, setRatings] = useState<Record<number, Rating>>({})
  const [isFinished, setIsfinished] = useState<boolean>(false)
  const [isStart, setIsStart] = useState<boolean>(true)
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isError, setIsError] = useState<boolean>(false)

  const { technology } = useParams();

  

  function handleFinish() {
    setCurrentQuestion(0)
    setIsfinished(false)
    setAnswerShowed(false)
    setRatings({})
    setSelectedTopic(null)
    setIsStart(true)
  }

  async function handleStart(topic: Topic) {
    setSelectedTopic(topic)

    try {
      setIsError(false)
      setIsLoading(true)
      const response = await fetch(`http://localhost:3001/questions?technology=${technology}&topic=${topic}`)

      if (!response.ok) {
        throw new Error("Failed to load questions");
      }

      const data = await response.json()

      setQuestions(data)
      setSelectedTopic(topic)
      setIsStart(false)
      setIsLoading(false)

    } catch (error) {
      setIsError(true)
      console.error(error);
    } finally {
      setIsLoading(false)
    }

  }

  

  

  if (isLoading) {
    return <p>Loading...</p>
  }

  if (isStart) {
    return (
      <section>
        <Start onStart={handleStart} />
        {isError && (
          <div>
            <p>Failed to load questions</p>
            <button onClick={() => {
              if (selectedTopic === null) return
              handleStart(selectedTopic); setIsError(false)
            }}>Try again</button>
          </div>
        )
        }

      </section>
    )
  }

  
  const filtredQuestions = questions.filter(question => {
    return question.topic === selectedTopic
  })

  function handleRepeat(){
    const problematicQuestions = filtredQuestions.filter(question => {
      const rating = ratings[question.id]
      return rating === "bad" || rating === "partially"
    })

    if(problematicQuestions.length === 0) return
    
    setQuestions(problematicQuestions)
    setCurrentQuestion(0)
    setAnswerShowed(false)
    setRatings({})
    setIsfinished(false)
  }

 

  if (isFinished) {
    return <Finish ratings={ratings} onFinish={handleFinish} onRepeat={handleRepeat}/>
  }

  if (filtredQuestions.length === 0) {
  return <p>No questions yet</p>;
}

  const question = filtredQuestions[currentQuestion]

  return (
    <div className={styles.training}>
      <QuestionCard question={question} questionNumber={currentQuestion + 1} questionsAmount={filtredQuestions.length} />
      {answerShowed ? (
        <div>
          <p className={styles.explanation}>{question.explanation}</p>
          <p>How well did you answer?</p>
          <div className={styles.ratingButtons}>
            <button
              className={`${styles.ratingButton} ${ratings[question.id] === "good" ? styles.good : ""
                }`}
              onClick={() => setRatings(previous => ({ ...previous, [question.id]: "good" }))}>
              Good
            </button>
            <button
              className={`${styles.ratingButton} ${ratings[question.id] === "partially" ? styles.partially : ""
                }`}
              onClick={() => setRatings(previous => ({ ...previous, [question.id]: "partially" }))}>
              Partially
            </button>
            <button
              className={`${styles.ratingButton} ${ratings[question.id] === "bad" ? styles.bad : ""
                }`}
              onClick={() => setRatings(previous => ({ ...previous, [question.id]: "bad" }))}>
              Bad
            </button>
          </div>
        </div>
      ) :
        <button onClick={() => setAnswerShowed(true)}>Show answer</button>}
      <button
        onClick={() => {
          setCurrentQuestion(previous => previous - 1);
          setAnswerShowed(false);
        }}
        disabled={currentQuestion === 0}
        className={buttons.primaryButton}>
        Previous
      </button>
      <button
        onClick={() => {
          setCurrentQuestion(previous => previous + 1);
          setAnswerShowed(false);
          if (currentQuestion + 1 === filtredQuestions.length) {
            setIsfinished(true)
          }
        }}
        disabled={ratings[question.id] === undefined}
        className={buttons.primaryButton}>
        {currentQuestion + 1 === filtredQuestions.length ? "Finish" : "Next"}
      </button>
    </div>
  )
}