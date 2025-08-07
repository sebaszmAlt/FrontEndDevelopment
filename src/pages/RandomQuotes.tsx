import { useState, useEffect } from "react";
import "../styles/RandomQuotesStyle.css";

function RandomQuotes() {
  const [frase, setFrase] = useState<{ quote: string; author: string }>();
  const [colorOne, setColorOne] = useState([0, 0, 0]);
  const [colorTwo, setColorTwo] = useState([0, 0, 0]);

  const quotes = [
    {
      quote: "Be yourself; everyone else is already taken.",
      author: "Oscar Wilde",
    },
    {
      quote:
        "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
      author: "Albert Einstein",
    },
    { quote: "So many books, so little time.", author: "Frank Zappa" },
    {
      quote: "A room without books is like a body without a soul.",
      author: "Marcus Tullius Cicero",
    },
    {
      quote: "You only live once, but if you do it right, once is enough.",
      author: "Mae West",
    },
    {
      quote: "Be the change that you wish to see in the world.",
      author: "Mahatma Gandhi",
    },
    {
      quote:
        "In three words I can sum up everything I've learned about life: it goes on.",
      author: "Robert Frost",
    },
    {
      quote: "If you tell the truth, you don't have to remember anything.",
      author: "Mark Twain",
    },
    {
      quote: "A friend is someone who knows all about you and still loves you.",
      author: "Elbert Hubbard",
    },
    {
      quote:
        "To live is the rarest thing in the world. Most people exist, that is all.",
      author: "Oscar Wilde",
    },
    {
      quote: "Without music, life would be a mistake.",
      author: "Friedrich Nietzsche",
    },
    {
      quote: "Always forgive your enemies; nothing annoys them so much.",
      author: "Oscar Wilde",
    },
    {
      quote: "We accept the love we think we deserve.",
      author: "Stephen Chbosky",
    },
    {
      quote: "It is never too late to be what you might have been.",
      author: "George Eliot",
    },
    {
      quote:
        "Life isn't about finding yourself. Life is about creating yourself.",
      author: "George Bernard Shaw",
    },
    {
      quote: "The only way to do great work is to love what you do.",
      author: "Steve Jobs",
    },
    {
      quote:
        "Success is not final, failure is not fatal: It is the courage to continue that counts.",
      author: "Winston S. Churchill",
    },
    {
      quote: "I have not failed. I've just found 10,000 ways that won't work.",
      author: "Thomas A. Edison",
    },
    {
      quote: "It does not matter how slowly you go as long as you do not stop.",
      author: "Confucius",
    },
    { quote: "Everything you can imagine is real.", author: "Pablo Picasso" },
    {
      quote: "Do what you can, with what you have, where you are.",
      author: "Theodore Roosevelt",
    },
    {
      quote: "Life is what happens to us while we are making other plans.",
      author: "Allen Saunders",
    },
    {
      quote:
        "Happiness is not something ready made. It comes from your own actions.",
      author: "Dalai Lama",
    },
    { quote: "Peace begins with a smile.", author: "Mother Teresa" },
    {
      quote:
        "Do not go where the path may lead, go instead where there is no path and leave a trail.",
      author: "Ralph Waldo Emerson",
    },
    { quote: "I think, therefore I am.", author: "René Descartes" },
    {
      quote:
        "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
      author: "Ralph Waldo Emerson",
    },
    {
      quote: "Don't cry because it's over, smile because it happened.",
      author: "Dr. Seuss",
    },
    { quote: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
    {
      quote:
        "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
      author: "Ralph Waldo Emerson",
    },
    {
      quote:
        "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
      author: "Will Durant",
    },
    {
      quote:
        "If you want to go fast, go alone. If you want to go far, go together.",
      author: "African Proverb",
    },
    { quote: "Not all those who wander are lost.", author: "J.R.R. Tolkien" },
    {
      quote: "You miss 100% of the shots you don’t take.",
      author: "Wayne Gretzky",
    },
    {
      quote: "Act as if what you do makes a difference. It does.",
      author: "William James",
    },
    { quote: "The best way out is always through.", author: "Robert Frost" },
    {
      quote: "Believe you can and you're halfway there.",
      author: "Theodore Roosevelt",
    },
    {
      quote:
        "The only limit to our realization of tomorrow is our doubts of today.",
      author: "Franklin D. Roosevelt",
    },
    {
      quote:
        "What you get by achieving your goals is not as important as what you become by achieving your goals.",
      author: "Zig Ziglar",
    },
    {
      quote: "I would rather die on my feet than live on my knees.",
      author: "Emiliano Zapata",
    },
    { quote: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
    {
      quote: "Don’t count the days, make the days count.",
      author: "Muhammad Ali",
    },
    {
      quote:
        "When you reach the end of your rope, tie a knot in it and hang on.",
      author: "Franklin D. Roosevelt",
    },
    {
      quote: "Strive not to be a success, but rather to be of value.",
      author: "Albert Einstein",
    },
    {
      quote: "He who opens a school door, closes a prison.",
      author: "Victor Hugo",
    },
    {
      quote: "It always seems impossible until it's done.",
      author: "Nelson Mandela",
    },
    {
      quote:
        "Success usually comes to those who are too busy to be looking for it.",
      author: "Henry David Thoreau",
    },
    {
      quote: "The journey of a thousand miles begins with one step.",
      author: "Lao Tzu",
    },
    {
      quote: "Don’t watch the clock; do what it does. Keep going.",
      author: "Sam Levenson",
    },
  ];

  const RandomColor = () => {
    const newColor1 = [
      Math.floor(Math.random() * 255),
      Math.floor(Math.random() * 255),
      Math.floor(Math.random() * 255),
    ];
    const newColor2 = [
      Math.floor(Math.random() * 255),
      Math.floor(Math.random() * 255),
      Math.floor(Math.random() * 255),
    ];
    setColorOne(newColor1);
    setColorTwo(newColor2);
  };

  const RandomQuote = () => {
    let numero = Math.floor(Math.random() * quotes.length);
    let frase = quotes[numero];
    setFrase(frase);
  };

  useEffect(() => {
    RandomQuote();
    RandomColor();
  }, []);

  return (
      <div className="bg">
        <div
          id="quote-box"
          style={{
            background: `linear-gradient(90deg,rgba(${colorOne}, 1),rgba(${colorTwo}, 1))`,
          }}
        >
          <p id="text">{frase?.quote}</p>
          <h4 id="author">- {frase?.author}</h4>
          <div className="btns-container">
            <a
              id="tweet-quote"
              href={`https://twitter.com/intent/tweet?text="${
                frase?.quote
              }" - ${frase?.author}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Tweet Quote
            </a>

            <button
              id="new-quote"
              onClick={() => {
                RandomColor(), RandomQuote();
              }}
            >
              New Quote
            </button>
          </div>
        </div>
      </div>
  );
}

export default RandomQuotes;
