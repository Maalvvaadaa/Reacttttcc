function Results({ questionBank, userAnswers }) {

console.log("questionBank", questionBank);

  
  
    return (
      <div>
        <h2>Quiz Completed</h2>
        <p>Your Score: 2/3</p>
        <button className="restart-button">Restart Quiz</button>
      </div>
    );
  }
  
  export default Results

  // function Results({ questionBank, userAnswers }) {
  // function getScore () {
  //   let finalScore = 0;
   
  //      userAnswers.forEach ((answer, index) => {
  //        if (answer === questionBank[index].answer) {
  //          finalScore++;
  //        }
  //      })
  //      return finalScore;
   
  //    }
   
  //    const score = getScore()
   
  //      return (
  //        <div>
  //          <h2>Quiz Completed</h2>
  //          <p>Your Score: {score}/{questionBank.length} </p>
  //          <button className="restart-button">Restart Quiz</button>
  //        </div>
  //      );
  //    }
     
  //    export default Results
   


  