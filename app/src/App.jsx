
import { useState } from 'react';
import TaskPhase from './phases/TaskPhase';
import corpus from "./data/corpus.json"
import './App.css'



function App() {

  
  const [phase, setPhase]=useState("initial") //in ce faza e: initial, task, done

  //la al catelea task am ajuns, intial primu
  const [taskIndex, setTaskIndex]=useState(0)


  //textul curent
  const currentTask=corpus[taskIndex]
  let islastTask=false;
  if (taskIndex===corpus.length-1) {
    islastTask=true
  } 

  function handleTask() {
    if (islastTask==true){
      setPhase("done")
    } else {
      setTaskIndex(taskIndex+1)
    }
  }
  
  
  


  return (
    <main>
      

      {phase==="initial" && (
        <>
          <h1>Welcome to BurstLog</h1>
          <button type='button' onClick={()=> setPhase("task")}>
            Start
          </button>
        </>
        

      )}

      {phase==="task" && (
        <TaskPhase 
        key={currentTask.id}
        task={currentTask}
        isLast={islastTask}
        nextTask={handleTask}
        >

        </TaskPhase>
      )}

      {phase==="done" && (
        <p>Multumim de participare :*</p>
      )}
      

    </main>

  );

}
  
export default App;