import React, { useRef } from 'react'
import "./Quiz.css"
import {useState} from "react"
import { data } from '../../assets/data'

const QuizApp = () => {
  let[index,setIndex]=useState(0);
  let[question,setQuestion]=useState(data[0]);
  let[lock,setLock]=useState(false);
  let[score,setScore]=useState(0);
  let [result,setResult]=useState(false);
  let option1=useRef(null);
  let option2=useRef(null);
  let option3=useRef(null);
  let option4=useRef(null);

  let option_array=[option1,option2,option3,option4];
  const checkAns=(e,ans)=>{
   if(lock==false){
     if(question.ans===ans){
      e.target.classList.add("correct");
      setScore(prevScore=>prevScore+1);
    }
    else {
      e.target.classList.add("wrong");
      option_array[question.ans-1].current.classList.add("correct");
    }
    setLock(true);
   }
  }
  const next=()=>{
    if(lock===true){
      console.log("i was clicked");
      if(index===data.length-1){
        setResult(true);
        return 0;
      }
      setIndex(++index);
      setQuestion(data[index]);
      setLock(false);
      option_array.map((option)=>{
        option.current.classList.remove("wrong");
        option.current.classList.remove("correct");
        return null;
      })
    }
  }
  function resetGame(){
    setIndex(0);
    setScore(0);
    setLock(false);
    setResult(false);
    //  option_array.map((option)=>{
    //     option.current=null;
    //     return null;
    //   })
  }

  return (
    <div className='container'>
      <h1>Quiz App</h1>
      <hr />
      {result?<>
      <h1>Your score is {score} / {data.length}</h1>
      <button onClick={resetGame}>Reset</button>
      </>:<>
    <h2>{index+1}. {question.question}</h2>
    <ul>
      <li ref={option1}  onClick={(e)=>checkAns(e,1)}>{question.option1}</li>
      <li ref={option2} onClick={(e)=>checkAns(e,2)}>{question.option2}</li>
      <li ref={option3} onClick={(e)=>checkAns(e,3)}>{question.option3}</li>
      <li ref={option4} onClick={(e)=>checkAns(e,4)}>{question.option4}</li>
    </ul>
    <button onClick={next}>Next</button>
    <div className="index">{index+1} of {data.length} questions</div></>}
      
    </div>
  )
}

export default QuizApp