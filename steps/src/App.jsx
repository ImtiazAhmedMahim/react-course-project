import React, { Children, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
export default function App() {
  return (
    <div>
      <Steps />
    </div>
  );
}
function Steps() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  function handlePrevious() {
    if (step > 1) setStep((s) => s - 1);
  }
  function handleNext() {
    if (step < 3) setStep((s) => s + 1);
  }
  return (
    <>
      <button className="close" onClick={() => setIsOpen((isOpen) => !isOpen)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={step >= 1 ? "active" : ""}>1</div>
            <div className={step >= 2 ? "active" : ""}>2</div>
            <div className={step >= 3 ? "active" : ""}>3</div>
          </div>
          <p className="message">
            STEP {step}: {messages[step - 1]}
          </p>
          <div className="buttons">
            {/* <button
              style={{ backgroundColor: "#7950f2" }}
              onClick={handlePrevious}
            >
              Previous
            </button> */}
            {/* <button style={{ backgroundColor: "#7950f2" }} onClick={handleNext}>
              Next
            </button> */}
            <Buttons
              textColor="#ffff"
              onClick={handlePrevious}
              bgColor="#7950f2"
            >
              <span>👈</span>Previous
            </Buttons>
            <Buttons textColor="#ffff" onClick={handleNext} bgColor="red">
              Next<span>👉</span>
            </Buttons>
          </div>
        </div>
      )}
    </>
  );
}
function Buttons({ textColor, bgColor, onClick, children }) {
  return (
    <button
      style={{ backgroundColor: bgColor, color: textColor }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
function Counter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);
  const date = new Date();
  date.setDate(date.getDate() + count);

  return (
    <>
      <div className="step">
        <button
          onClick={() => {
            setStep((s) => s - 1);
          }}
        >
          -
        </button>
        <span>Step:{step}</span>
        <button
          onClick={() => {
            setStep((s) => s + 1);
          }}
        >
          +
        </button>
      </div>
      <div>
        <button
          onClick={() => {
            setCount((s) => s - step);
          }}
        >
          -
        </button>
        <span>Count:{count}</span>
        <button
          onClick={() => {
            setCount((s) => s + step);
          }}
        >
          +
        </button>
        <p>
          {count} Days from today is {date.toDateString()}
        </p>
      </div>
    </>
  );
}
// function Counter() {
//   const [step, setStep] = useState(1);
//   const [count, setCount] = useState(0);
//   const date = new Date();
//   date.setDate(date.getDate() + count);

//   return (
//     <>
//       <div className="step">
//         <button
//           onClick={() => {
//             setStep((s) => s - 1);
//           }}
//         >
//           -
//         </button>
//         <span>Step:{step}</span>
//         <button
//           onClick={() => {
//             setStep((s) => s + 1);
//           }}
//         >
//           +
//         </button>
//       </div>
//       <div>
//         <button
//           onClick={() => {
//             setCount((s) => s - step);
//           }}
//         >
//           -
//         </button>
//         <span>Count:{count}</span>
//         <button
//           onClick={() => {
//             setCount((s) => s + step);
//           }}
//         >
//           +
//         </button>
//         <p>
//           {count} Days from today is {date.toDateString()}
//         </p>
//       </div>
//     </>
//   );
// }
