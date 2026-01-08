import { useOutletContext } from "react-router";
import { useEffect } from "react";

export default function Home() {
    const title = useOutletContext();

    useEffect(() => {
        title("Home");
    }, [title]);

    return <section id="jumbotron">
                <h2>SavvyCoders JavaScript Fullstack Bootcamp</h2>
                <a href="index.html">"Call to Action" "Button"</a>
            </section>
}