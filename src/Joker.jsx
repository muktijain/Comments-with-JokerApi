import { useState, useEffect } from "react";

export default function Joker() {
    let [joke, setJoke] = useState({});

    const URL = "https://v2.jokeapi.dev/joke/Any?type=twopart";
;
    const getNewJoke = async () => {
        let response = await fetch(URL);
        let jsonResponse = await response.json();
        setJoke({ setup: jsonResponse.setup, punchline: jsonResponse.delivery });
    };

    useEffect(() => {
        async function getFirstJoke() {
            let response = await fetch(URL);
            let jsonResponse = await response.json();
            console.log(jsonResponse);
            setJoke({ setup: jsonResponse.setup, punchline: jsonResponse.delivery });
        };
        getFirstJoke();
    }, []);

     if (!joke) return <h3>Loading...</h3>;

    return(
        <div>
            <h2><u>Joke</u></h2>
            <h3>{joke.setup}</h3>
            <h3>{joke.punchline}</h3>
            <button onClick={getNewJoke}>New One</button>
            <hr />
        </div>
    );
};