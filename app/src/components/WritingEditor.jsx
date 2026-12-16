import { useState, useEffect } from "react";

export default function WritingEditor({editorRef, submitButtonRef}) {
    return (
        <section className="editor-section">
            <textarea
                ref={editorRef}
                spellCheck="false"
                placeholder="Continua paragraful cu un enunt"
            />

            <div>
                <button ref={submitButtonRef} type="button">
                    Done
                </button>

                
            </div>
            
        </section>

    );
}