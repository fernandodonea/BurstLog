import { useState } from "react";
import PromptDisplay from "../components/Prompt";
import WritingPhase from "./WritingPhase";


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
            <PromptDisplay text={task.text}></PromptDisplay>


            {step==="reading" && (
                <button type="button" onClick={()=> setStep("writing")}>
                    Done Reading
                </button>

            )}


            {step==="writing" && (
                <>
                    <WritingPhase></WritingPhase>
                    <button type="button" onClick={nextTask}>
                        {buttonLabel}
                    </button>
                </>
            )}






        </div>

    );
}