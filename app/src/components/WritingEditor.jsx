import "./WritingEditor.css"

export default function WritingEditor({editorRef, submitButtonRef}) {
    return (
        <section className="writing-editor">
            <textarea
                ref={editorRef}
                spellCheck="false"
                placeholder="Continua paragraful cu cateva enunturi"
            />

            <div className="actions">
                <button ref={submitButtonRef} type="button" className="primary">
                    Done
                </button>

                
            </div>
            
        </section>

    );
}