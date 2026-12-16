import { useState } from 'react'
import {useFlexKeyLogger} from './keylogger/FlexKeyLogger'
import './App.css'

//FlexKeyLogger attaches event listeners via React refs:
import { useRef } from "react";

function App() {

  const textAreaRef = useRef(null);
  const submitButtonRef = useRef(null);
 
  const downloadcsvRef = useRef(null);
  const downloadidfxRef = useRef(null);
  const downloadtextRef = useRef(null);

  //automatically atach event listeners when components mount
  useFlexKeyLogger({
    textAreaRef,
    submitButtonRef,
    downloadcsvRef,
    downloadidfxRef,
    downloadtextRef,
  });


  return (
    <main>
      <h1>Keylogger test</h1>
      <textarea
        ref={textAreaRef}
        spellCheck="false"
        placeholder="Enter your text here"
      />

      <div>
        <button ref={submitButtonRef} type="button">
          Done
        </button>
        <button ref={downloadcsvRef} type="button">
          Download CSV
        </button>
        <button ref={downloadidfxRef} type="button">
          Download IDFX
        </button>
        <button ref={downloadtextRef} type="button">
          Download Text
        </button>
      </div>

    </main>

  );

}
  
export default App;