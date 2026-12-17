import { useState } from "react";
import WritingPhase from "./WritingPhase";
import ReadingText from "../components/ReadingText";
import "./TaskPhase.css"


/// Un task alterneaza intre partea de reading si cea de writing
/// In partea de reading, este afisat doar textul din corpus
/// In partea de writing, apare si WritingPhase (casuta cu keyloggerul in care user-ul scrie)
export default function TaskPhase({task, isLast, nextTask}) {
    const [step, setStep] = useState("reading") //partea de reading si partea de writing

    let buttonLabel;
    if (isLast) {
        buttonLabel="Finish"
    } else {
        buttonLabel="Next"
    }


    return (
        <div className="task">

            <ReadingText text={task.text}/>

            <div className="writing-region">

                
                {step==="reading" && (
                    <div className="actions">
                        <button type="button" className="primary" onClick={()=> setStep("writing")}>
                            Done Reading
                        </button>
                    </div>

                )}


                {step==="writing" && (
                    <>
                        <WritingPhase></WritingPhase>
                        <div className="actions">
                            <button type="button" onClick={nextTask}>
                                {buttonLabel}
                            </button>
                        </div>
                    </>
                )}


            </div>



        </div>

    );
}