

export default function WritingEditor({editorRef, submitButtonRef}) {
    return (
        <section className="editor-section">
            <textarea
                id="editor-box"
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