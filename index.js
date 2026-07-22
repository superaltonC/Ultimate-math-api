const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mat Estrategias Math API is running!");
});


app.get("/question", (req, res) => {

  const type = req.query.type || "addition";

  let question;
  let correctAnswer;


  // ADDITION
  if (type === "addition") {

    const a = randomNumber(1, 100);
    const b = randomNumber(1, 100);

    question = `${a} + ${b} = ?`;
    correctAnswer = a + b;

  }


  // SUBTRACTION
  else if (type === "subtraction") {

    let a = randomNumber(1, 100);
    let b = randomNumber(1, 100);

    if (b > a) {
      [a, b] = [b, a];
    }

    question = `${a} - ${b} = ?`;
    correctAnswer = a - b;

  }


  // MULTIPLICATION
  else if (type === "multiplication") {

    const a = randomNumber(2, 20);
    const b = randomNumber(2, 20);

    question = `${a} × ${b} = ?`;
    correctAnswer = a * b;

  }


  // DIVISION
  else if (type === "division") {

    const b = randomNumber(2, 15);
    const answer = randomNumber(2, 20);

    const a = b * answer;

    question = `${a} ÷ ${b} = ?`;
    correctAnswer = answer;

  }


  // ALGEBRA
  else if (type === "algebra") {

    const x = randomNumber(1, 20);
    const a = randomNumber(2, 10);

    const answer = x;

    question = `Solve: ${a}x = ${a * x}`;
    correctAnswer = answer;

  }


  // EXPONENTIATION
  else if (type === "exponentiation") {

    const base = randomNumber(2, 8);
    const power = randomNumber(2, 4);

    question = `${base}^${power} = ?`;
    correctAnswer = Math.pow(base, power);

  }


  else {

    question = "Invalid type";
    correctAnswer = 0;

  }



  // Create answers
  let options = [
    correctAnswer,
    correctAnswer + randomNumber(1, 10),
    correctAnswer - randomNumber(1, 10),
    correctAnswer + randomNumber(10, 20)
  ];


  // Remove negative numbers
  options = options.map(number => {
    return number < 0 ? Math.abs(number) : number;
  });


  // Remove duplicates
  options = [...new Set(options)];


  while(options.length < 4){
    let extra = correctAnswer + randomNumber(1,20);

    if(!options.includes(extra)){
      options.push(extra);
    }
  }


  // Shuffle answers
  options.sort(() => Math.random() - 0.5);


  res.json({
    question,
    correctAnswer,
    options
  });

});



function randomNumber(min, max){
  return Math.floor(Math.random() * (max - min + 1)) + min;
}



app.listen(PORT, () => {
  console.log(`Math API running on port ${PORT}`);
});