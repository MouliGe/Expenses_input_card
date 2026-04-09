import { useState, useEffect } from "react";

function JokeCard() {
  const [joke, setJoke] = useState("");
  const [error, setError] = useState("");

  const getJoke = () => {
    setError("");

    fetch("https://v2.jokeapi.dev/joke/Programming?safe-mode")
      .then((res) => res.json())
      .then((data) => {
        if (data.type === "single") {
          setJoke(data.joke);
        } else {
          setJoke(data.setup + " ... " + data.delivery);
        }
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  useEffect(() => {
    getJoke();
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md text-center w-96">
      <h2 className="text-xl font-bold mb-4">😂Joke Generator</h2>

      {error ? (
        <p className="mb-4 text-red-500">{error}</p>
      ) : (
        <p className="mb-4">{joke}</p>
      )}

      <button
        onClick={getJoke}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        New Joke
      </button>
    </div>
  );
}

export default JokeCard;