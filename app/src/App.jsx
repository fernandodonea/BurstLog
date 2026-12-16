
import { useState } from 'react';
import WritingPhase from './phases/WritingPhase';
import './App.css'



function App() {

  const [phase, setPhase]=useState("initial")
  


  return (
    <main>
      <h1>Welcome to BurstLog</h1>

      {phase==="initial" && (
        <button type='button' onClick={()=> setPhase("writing")}>
          Start
        </button>

      )}

      {phase==="writing" && <WritingPhase/>}
      

    </main>

  );

}
  
export default App;