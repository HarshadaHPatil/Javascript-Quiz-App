let currentQuestion = 0;

let selectedAnswers = [];

let allQuestions = [];

// let totalQuestions = allQuestions.length;
// let lastQuestion = totalQuestions -1;

//added
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

fetch('./questions.json')
    .then(res => res.json())
    .then(data => {
        // console.log(data);

        allQuestions = data;


         // shuffle questions
        allQuestions = shuffleArray(data);

        // shuffle options + fix correct answer index
        allQuestions = allQuestions.map(q => {
            const correctValue = q.options[q.correctAnswer];
            const shuffledOptions = shuffleArray(q.options);

            return {
                ...q,
                options: shuffledOptions,
                correctAnswer: shuffledOptions.indexOf(correctValue)
            };
        });

        console.log("Shuffled:", allQuestions); 


        showQuestion(allQuestions, 0);
    });

function showQuestion(data, index) {
    const selectedquestion = data[index];

    document.getElementById("question").textContent = selectedquestion.question;

    // console.log(selectedquestion);
    document.getElementById("opt1").textContent = selectedquestion.options[0];
    document.getElementById("opt2").textContent = selectedquestion.options[1];
    document.getElementById("opt3").textContent = selectedquestion.options[2];
    document.getElementById("opt4").textContent = selectedquestion.options[3];
}

document.getElementById("next").onclick = function () {

    let selected = document.querySelector('input[name="answer"]:checked');

    if (!selected) {
        alert("Please select an answer");
        return;
    }

    let answer = (selected.value);

    // console.log(answer); // this will show 0,1,2,3

    selectedAnswers[currentQuestion] = answer;

    if (currentQuestion === allQuestions.length - 1) {

        let score = 0;

        // loop through questions
        for (let i = 0; i < allQuestions.length; i++) {

            // convert user answer to number and compare
            if (parseInt(selectedAnswers[i]) === allQuestions[i].correctAnswer) {
                score++;
            }
        }

        // document.getElementById("result").textContent =
        //     " score " + score + " / " + allQuestions.length;

                document.getElementById("result").innerHTML = `
            <h2>Score: ${score} / ${allQuestions.length}</h2>
        `; // changed

        showResults(); // added
        return; // added

            
    }

    currentQuestion++;

    if (currentQuestion < allQuestions.length) {
        showQuestion(allQuestions, currentQuestion);

        let radios = document.querySelectorAll('input[name="answer"]');
        radios.forEach(function (radio) {
            radio.checked = false;
        });
    }
};


function showResults() {

    let resultHTML = "<hr><h2>Review:</h2>";

    for (let i = 0; i < allQuestions.length; i++) {

        const q = allQuestions[i]; //current question obj

        const userAnswerIndex = Number(selectedAnswers[i]); //user selected opt

        resultHTML += `<div style="margin-bottom:20px;">`;

        // question
        resultHTML += `<h3>${q.question}</h3>`;

        // options
        // console.log('test',q)
        q.options.forEach((opt, index) => {

            let style = `
                padding:4px 8px;
                margin:3px 0;
                border-radius:4px;
            `;

            // selected answer → bold + black
            if (index === userAnswerIndex) {
                style += `
                    font-weight: bold;
                    color: black;
                    background-color: blue;
                `;
            }

            resultHTML += `<p style="${style}">
                ${opt}
            </p>`;
        });

        // correct answer
        resultHTML += `<p style="margin-top:10px;">
            Correct Answer: <b style="color:green">
                ${q.options[q.correctAnswer]}
            </b>
        </p>`;

        resultHTML += `</div><hr>`;
    }

    document.getElementById("result").innerHTML += resultHTML;
}