const startButton = document.getElementById('start-btn')
const nextButton = document.getElementById('next-btn')
const questionContainerElement = document.getElementById('question-container')
const questionElement = document.getElementById('question')
const answerButtonsElement = document.getElementById('answer-buttons')
const heading = document.querySelector('.navbar');
const tagline = document.querySelector('.tagline');

let shuffledQuestions, currentQuestionIndex

startButton.addEventListener('click', startGame)

nextButton.addEventListener('click', () => {
  currentQuestionIndex++
  setNextQuestion()
})


function startGame() {
  tagline.classList.add('hide');
  heading.style.visibility = 'hidden';
  startButton.classList.add('hide')
  shuffledQuestions = questions.sort(() => Math.random() - .5)
  currentQuestionIndex = 0
  questionContainerElement.classList.remove('hide')
  setNextQuestion()
}

function setNextQuestion() {
  resetState()
  showQuestion(shuffledQuestions[currentQuestionIndex])
}

answerButtonsElement.addEventListener('click', (e) => {
  
  if (!e.target.matches('button')) return;

  const clickedButton = e.target;
  const correct = clickedButton.dataset.correct === "true";

 
  if (correct) clickedButton.classList.add('correct');
  else clickedButton.classList.add('wrong');

  
  Array.from(answerButtonsElement.children).forEach(button => {
    button.disabled = true;
    
    if (button.dataset.correct === "true") button.classList.add('correct');
  });

  
  if (shuffledQuestions.length > currentQuestionIndex + 1) {
    nextButton.classList.remove('hide');
  } else {
    startButton.innerText = 'Restart';
    startButton.classList.remove('hide');
  }
});


function showQuestion(question) {
  questionElement.innerText = question.question
  question.answers.forEach(answer => {
    const button = document.createElement('button')
    button.innerText = answer.text
    button.classList.add('btn')
    if (answer.correct) {
      button.dataset.correct = answer.correct
    }
    button.addEventListener('click', selectAnswer)
    answerButtonsElement.appendChild(button)
  })
}

function resetState() {
  clearStatusClass(document.body)
  nextButton.classList.add('hide')
  while (answerButtonsElement.firstChild) {
    answerButtonsElement.removeChild(answerButtonsElement.firstChild)
  }
}

function selectAnswer(e) {
  const selectedButton = e.target
  const correct = selectedButton.dataset.correct
  setStatusClass(document.body, correct)
  Array.from(answerButtonsElement.children).forEach(button => {
    setStatusClass(button, button.dataset.correct)
  })
  if (shuffledQuestions.length > currentQuestionIndex + 1) {
    nextButton.classList.remove('hide')
  } else {
    startButton.innerText = 'Restart'
    startButton.classList.remove('hide')
  }
}

function setStatusClass(element, correct) {
  clearStatusClass(element)
  if (correct) {
    element.classList.add('correct')
  } else {
    element.classList.add('wrong')
  }
}

function clearStatusClass(element) {
  element.classList.remove('correct')
  element.classList.remove('wrong')
}

const questions = [
  {
    question: 'Which of these is a correct variable name in c?',
    answers: [
      { text: '1value', correct: false },
      { text: '_value', correct: true },
      { text: 'value$', correct: false},
      { text: 'value-name', correct: false }
    ]
  },
  {
    question: 'Which of the following is prime number?',
    answers: [
      { text: '21', correct: false },
      { text: '25', correct: false },
      { text: '29', correct: true },
      { text: '27', correct: false }
    ]
  },
  {
    question: 'Which is the smallest country in the world?',
    answers: [
      { text: 'monaco', correct: false },
      { text: 'vatican city', correct: true },
      { text: 'san marino', correct: false },
      { text: 'liechtenstein', correct: false }
    ]
  },
  {
     question: 'Predict the output. #include <stdio.h> int main(){ int a =5,b=2; printf ("%d",a/b); return 0; }?',
    answers: [
      { text: '2.5', correct: false },
      { text: '2', correct: true },
      { text: '3', correct: false },
      { text: '2.0', correct: false }
    ]
  },
  {
      question: 'Predict the output. #include <stdio.h> int main() { int x = 10; printf("%d", x == 10); return 0; }?',
    answers: [
      { text: '1', correct: true },
      { text: '0', correct: false },
      { text: 'false', correct: false },
      { text: 'true', correct: false }
    ]
  },
]
