import { useRef } from "react";
import { useFlexKeyLogger } from "../keylogger/FlexKeyLogger";

import WritingEditor from "../components/WritingEditor"
import ExportPanel from "../components/ExportPanel"

export default function WritingPhase() {
    const textAreaRef = useRef(null);
    const submitButtonRef = useRef(null);
 
    const downloadcsvRef = useRef(null);
    const downloadidfxRef = useRef(null);
    const downloadtextRef = useRef(null);

    //chemam aici hook-ul nu in App
    //automatically atach event listeners when components mount
    useFlexKeyLogger({
        textAreaRef,
        submitButtonRef, 
        downloadcsvRef,
        downloadidfxRef, 
        downloadtextRef
    })



    return (
        <>
            <WritingEditor  editorRef={textAreaRef} submitButtonRef={submitButtonRef}/>

            <ExportPanel 
                downloadcsvRef={downloadcsvRef}
                downloadidfxRef={downloadidfxRef}
                downloadtextRef={downloadtextRef}
            />
        </>
    );
}