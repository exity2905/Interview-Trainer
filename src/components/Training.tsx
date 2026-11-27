import QuestionCard from "./QuestionCard"
import { useState } from "react"
import type { Question, Rating } from "../quiz.type"
import type { Topic } from "../quiz.type"
import Finish from "./Finish"
import Start from "./Start"



export default function Training () {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answerShowed, setAnswerShowed] = useState<boolean>(false)
  const [questions, setQuestions] = useState<Question[]>([])
  const [ratings, setRatings] = useState<Record<number, Rating>>({})
  const [isFinished, setIsfinished] = useState<boolean>(false)
  const [isStart, setIsStart] = useState<boolean>(true)
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null)

  

  function handleFinish(){
    setCurrentQuestion(0)
    setIsfinished(false)
    setAnswerShowed(false)
    setRatings({})
    setSelectedTopic(null)
    setIsStart(true)
  }

  async function handleStart(topic: Topic){
    try {
      const response = await fetch("http://localhost:3001/questions")

      if(!response.ok){
        throw new Error("Failed to load questions"); 
      }

      const data = await response.json()

      setQuestions(data)

      setSelectedTopic(topic)
      setIsStart(false)

    } catch (error) {
      console.error(error);
    }
    

    
  }

  if(isStart){
    return <Start onStart={handleStart}/>
  }

  if(isFinished){
    return <Finish ratings={ratings} onFinish={handleFinish}/>
  }
  const filtredQuestions = questions.filter(question => {
    return question.topic === selectedTopic
  })

  const question = filtredQuestions[currentQuestion]
 
  return (
    <div className="max-w-[720px] mx-auto mt-12 p-6 text-left">
      <QuestionCard question={question} questionNumber={currentQuestion + 1} questionsAmount={filtredQuestions.length}/>
      {answerShowed ? (
        <div>
          <p>{question.explanation}</p>
          <p>How well did you answer?</p>
          <div className="flex gap-3 mt-4">
            <button 
            className={`border rounded-lg px-4 py-2 cursor-pointer ${
              ratings[question.id] === "good"
                ? "bg-green-600 text-white"
                : "bg-white"
              }`}
              onClick={() => setRatings(previous => ({...previous, [question.id]: "good"}))}>
                Good
            </button>
            <button 
            className={`border rounded-lg px-4 py-2 cursor-pointer ${
              ratings[question.id] === "partially"
                ? "bg-yellow-600 text-white"
                : "bg-white"
              }`}
              onClick={() => setRatings(previous => ({...previous, [question.id]: "partially"}))}>
                Partially
            </button>
            <button 
            className={`border rounded-lg px-4 py-2 cursor-pointer ${
              ratings[question.id] === "bad"
                ? "bg-red-600 text-white"
                : "bg-white"
              }`}
              onClick={() => setRatings(previous => ({...previous, [question.id]: "bad"}))}>
                Bad
            </button>
          </div>
        </div>
      ) : 
      <button onClick={() => setAnswerShowed(true)}>Show answer</button>}
      <button 
        onClick={() =>{ 
        setCurrentQuestion(previous => previous - 1);
        setAnswerShowed(false);}}
        disabled={currentQuestion === 0}
        className="mt-6 rounded-lg bg-indigo-600 px-5 py-2 text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
          Previous
      </button>
      <button 
        onClick={() => {
          setCurrentQuestion(previous => previous + 1);
          setAnswerShowed(false);
          if(currentQuestion + 1 === filtredQuestions.length){
            setIsfinished(true)
          }}} 
          disabled={ratings[question.id] === undefined}
          className="mt-6 rounded-lg bg-indigo-600 px-5 py-2 text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
            {currentQuestion + 1 === filtredQuestions.length ? "Finish" : "Next"}   
      </button>
    </div>
  )
}