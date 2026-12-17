
import "./ExportPanel.css"

export default function ExportPanel({downloadcsvRef, downloadidfxRef, downloadtextRef}) {
    return (
        <section className="export-panel">

            <button ref={downloadcsvRef} type="button">
                    Download CSV
            </button>
            <button ref={downloadidfxRef} type="button">
                    Download IDFX
            </button>
            <button ref={downloadtextRef} type="button">
                    Download text
            </button>

        </section>

    );
}