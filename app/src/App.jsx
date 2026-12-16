import { useState } from 'react'
import {useFlexKeyLogger} from './keylogger/FlexKeyLogger'

//FlexKeyLogger attaches event listeners via React refs:
import { useRef } from "react";

import WritingEditor from './components/WritingEditor';
import ExportPanel from './components/ExportPanel';
import './App.css'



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
      <h1>Welcome to BurstLog</h1>

      <WritingEditor 
        editorRef={textAreaRef}
        submitButtonRef={submitButtonRef}
      />

      <ExportPanel
        downloadcsvRef={downloadcsvRef}
        downloadidfxRef={downloadidfxRef}
        downloadtextRef={downloadtextRef}
      />

    </main>

  );

}
  
export default App;