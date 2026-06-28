import React, { useState, useEffect } from "react";
import diceIcon from "../assets/images/icon-dice.svg";
import desktopDivider from "../assets/images/pattern-divider-desktop.svg";
import mobileDivider from "../assets/images/pattern-divider-mobile.svg";

const Card = () => {
  const [advice, setAdvice] = useState("");
  const [adviceId, setAdviceId] = useState("");
  const [loading, setLoading] = useState(false);

  async function getAdvice() {
    try {
      setLoading(true);

      const response = await fetch(
        `https://api.adviceslip.com/advice?timestamp=${Date.now()}`,
      );

      const data = await response.json();
      setAdvice(data.slip.advice);
      setAdviceId(data.slip.id);
    } catch (err) {
      console.error(err);
      setAdvice("Failed to load advice.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAdvice();
  }, []);

  return (
    <div className="bg-white dark:bg-slate-800 w-80 md:w-120 p-4 md:p-8 rounded-2xl text-center transition">
      <p className="text-md tracking-widest md:text-lg dark:text-green-400 text-green-600 mb-4 transition">
        Advice{" "}
        {loading ? "loading" : <span className="font-bold">#{adviceId}</span>}
      </p>
      <h1 className="text-xl md:text-3xl text-black dark:text-white font-display font-bold transition">
        {loading ? "loading..." : <span>"{advice}"</span>}
      </h1>
      <div className="flex justify-center p-4">
        <picture>
          <source media="(min-width: 768px)" srcSet={mobileDivider} />
          <img src={desktopDivider} alt="" />
        </picture>
      </div>
      <div className="flex justify-center pt-4">
        <button
          onClick={getAdvice}
          className="text-md md:text-lg bg-green-500 text-slate-800 p-3 flex items-center justify-between rounded-xl gap-3 transition font-bold cursor-pointer hover:bg-slate-300 active:scale-95 active:bg-green-600 active:text-slate-900 outline-offset-2 focus:outline-dashed"
        >
          Generate
          <img
            className={`${loading ? "rotate-180" : ""} transition duration-500`}
            src={diceIcon}
            alt=""
          />
        </button>
      </div>
    </div>
  );
};

export default Card;
