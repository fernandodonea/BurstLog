import "./ReadingText.css"

//textul literar afisat pentru task
export default function ReadingText({text}) {

    return (
        <section className="reading-text">
            <p>{text}</p>
        </section>
    );
}