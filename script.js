const passages = [

{
category:"Technology",
text:"Artificial intelligence is transforming many industries by enabling machines to perform tasks that previously required human intelligence. Modern AI systems can analyze large amounts of data and identify useful patterns. Businesses use AI to improve customer service and automate repetitive work. As technology continues to evolve, organizations are investing heavily in AI research to remain competitive in the future."
},

{
category:"Space",
text:"The exploration of space has led to remarkable discoveries about the universe and our place within it. Scientists use powerful telescopes and satellites to observe distant galaxies and planets. Research missions provide valuable information about the origins of celestial bodies. Continued investment in space technology supports scientific advancement and encourages international cooperation."
},

{
category:"Finance",
text:"Digital payment systems have changed the way people conduct financial transactions. Mobile banking applications allow users to transfer money and pay bills conveniently. Secure payment technologies have increased trust among consumers and businesses. Financial institutions continue to develop innovative solutions that improve accessibility and reduce dependence on physical cash in many regions."
},

{
category:"Education",
text:"Online education has expanded learning opportunities for students across the world. Digital platforms allow learners to access courses from leading institutions regardless of location. Interactive tools and virtual classrooms improve engagement during lessons. Educational technology continues to evolve and helps people develop valuable skills for academic and professional success."
},

{
category:"Environment",
text:"Climate change is one of the most significant challenges facing the world today. Rising temperatures and changing weather patterns affect ecosystems and human communities. Governments and organizations are investing in renewable energy sources such as solar and wind power. Public awareness and sustainable practices play an important role in protecting the environment for future generations."
}

];

let currentPassage = "";
let timer;

let unusedPassages =
JSON.parse(localStorage.getItem("unusedPassages"));

if(!unusedPassages || unusedPassages.length === 0){
    unusedPassages = [...passages];
}

function getPassage(){

    if(unusedPassages.length === 0){

        unusedPassages = [...passages];

    }

    let randomIndex =
    Math.floor(Math.random() * unusedPassages.length);

    let selected =
    unusedPassages[randomIndex];

    unusedPassages.splice(randomIndex,1);

    localStorage.setItem(
        "unusedPassages",
        JSON.stringify(unusedPassages)
    );

    return selected;
}

function startTest(){

    clearInterval(timer);

    document.getElementById("result").style.display =
    "none";

    document.getElementById("stats").style.display =
    "none";

    document.getElementById("answerBox").style.display =
    "none";

    document.getElementById("submitBtn").style.display =
    "none";

    document.getElementById("answerBox").value = "";

    let p = getPassage();

    currentPassage = p.text;

    document.getElementById("category").innerHTML =
    "Category: " + p.category;

    document.getElementById("passageBox").innerText =
    currentPassage;

    startReadingTimer();
}

function startReadingTimer(){

    let sec = 30;

    timer = setInterval(()=>{

        document.getElementById("timer").innerHTML =
        "Reading Time: " + sec + " sec";

        sec--;

        if(sec < 0){

            clearInterval(timer);

            document.getElementById("passageBox").innerHTML =
            "<h2>Passage Hidden</h2>";

            document.getElementById("answerBox").style.display =
            "block";

            document.getElementById("submitBtn").style.display =
            "inline-block";

            startWritingTimer();
        }

    },1000);
}

function startWritingTimer(){

    let sec = 90;

    timer = setInterval(()=>{

        document.getElementById("timer").innerHTML =
        "Writing Time: " + sec + " sec";

        sec--;

        if(sec < 0){

            clearInterval(timer);

            evaluate();
        }

    },1000);
}

function evaluate(){

    clearInterval(timer);

    let userText =
    document.getElementById("answerBox")
    .value
    .toLowerCase();

    let original =
    currentPassage.toLowerCase();

    let originalWords =
    original.split(/\s+/);

    let userWords =
    userText.split(/\s+/);

    let match = 0;

    originalWords.forEach(word => {

        if(userWords.includes(word)){
            match++;
        }

    });

    let score =
    Math.round(
        (match/originalWords.length) * 100
    );

    const resultBox =
    document.getElementById("result");

    resultBox.style.display = "block";

    resultBox.innerHTML =
    `<h2>Accuracy : ${score}%</h2>`;

    updateStats(score);
}

function updateStats(score){

    let attempts =
    Number(localStorage.getItem("attempts")) || 0;

    let total =
    Number(localStorage.getItem("total")) || 0;

    let best =
    Number(localStorage.getItem("best")) || 0;

    attempts++;
    total += score;

    if(score > best){
        best = score;
    }

    localStorage.setItem("attempts", attempts);
    localStorage.setItem("total", total);
    localStorage.setItem("best", best);

    const statsBox =
    document.getElementById("stats");

    statsBox.style.display = "block";

    statsBox.innerHTML =
    `
    <h3>Your Statistics</h3>
    <p>Attempts: ${attempts}</p>
    <p>Average Score: ${(total/attempts).toFixed(2)}%</p>
    <p>Best Score: ${best}%</p>
    `;
}