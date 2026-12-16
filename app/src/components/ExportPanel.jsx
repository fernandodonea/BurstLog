
import { useEffect, useRef } from "react";


export default function ExportPanel({downloadcsvRef, downloadidfxRef, downloadtextRef}) {
    return (
        <section className="ExportPanel">

            <button ref={downloadcsvRef} type="button">
                    Donwload CSV
            </button>
            <button ref={downloadidfxRef} type="button">
                    Donwload IDFX
            </button>
            <button ref={downloadtextRef} type="button">
                    Donwload text
            </button>

        </section>

    );
}