import { useState, useEffect } from "react";

//promptul afisat pentru task
export function PromptDisplay({prompt}) {

    return (
        <section>
            <p>{prompt.text}</p>
        </section>
    );
}