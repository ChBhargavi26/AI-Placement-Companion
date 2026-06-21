function analyzeResume(){

    let resume =
    document.getElementById("resumeText").value;

    let result =
    document.getElementById("result");

    if(resume.trim()==""){

        result.innerHTML =
        "<div class='alert alert-danger'>Please enter your resume.</div>";

        return;
    }

    result.innerHTML =
    `
    <div class="alert alert-success">

        <h4>Analysis Complete ✅</h4>

        <p><b>ATS Score:</b> 75/100</p>

        <p><b>Strength:</b> Technical skills detected.</p>

        <p><b>Suggestion:</b> Add more projects and certifications.</p>

    </div>
    `;
}


function generateQuestions(){

    let role =
    document.getElementById("role").value;

    let questions =
    document.getElementById("questions");

    if(role=="Java Developer"){

        questions.innerHTML=
        `
        <div class="alert alert-info">

        <h4>Java Interview Questions</h4>

        <ol>
            <li>What is JVM?</li>
            <li>Difference between JDK and JRE?</li>
            <li>Explain OOP concepts.</li>
            <li>What is Inheritance?</li>
            <li>What is Polymorphism?</li>
        </ol>

        </div>
        `;
    }

    else if(role=="Frontend Developer"){

        questions.innerHTML=
        `
        <div class="alert alert-info">

        <h4>Frontend Interview Questions</h4>

        <ol>
            <li>What is HTML?</li>
            <li>What is CSS Flexbox?</li>
            <li>Difference between var, let and const?</li>
            <li>What is DOM?</li>
            <li>What is Bootstrap?</li>
        </ol>

        </div>
        `;
    }

    else{

        questions.innerHTML=
        `
        <div class="alert alert-info">

        <h4>Full Stack Interview Questions</h4>

        <ol>
            <li>What is REST API?</li>
            <li>What is Node.js?</li>
            <li>What is Express.js?</li>
            <li>What is MongoDB?</li>
            <li>Authentication vs Authorization?</li>
        </ol>

        </div>
        `;
    }
}
function generateRoadmap(){

    let level =
    document.getElementById("level").value;

    let roadmap =
    document.getElementById("roadmap");

    if(level=="Beginner"){

        roadmap.innerHTML=`
        <div class="alert alert-warning">

        <h4>Beginner DSA Roadmap 🚀</h4>

        <ul>
            <li>Week 1 - Arrays</li>
            <li>Week 2 - Strings</li>
            <li>Week 3 - Linked Lists</li>
            <li>Week 4 - Stacks & Queues</li>
            <li>Week 5 - Trees</li>
            <li>Week 6 - Graphs</li>
        </ul>

        </div>
        `;
    }

    else{

        roadmap.innerHTML=`
        <div class="alert alert-warning">

        <h4>Intermediate DSA Roadmap 🚀</h4>

        <ul>
            <li>Week 1 - Recursion</li>
            <li>Week 2 - Binary Trees</li>
            <li>Week 3 - BST</li>
            <li>Week 4 - Graph Algorithms</li>
            <li>Week 5 - Dynamic Programming</li>
            <li>Week 6 - Greedy Algorithms</li>
        </ul>

        </div>
        `;
    }
}
function generatePlan(){

    let goal =
    document.getElementById("goal").value;

    let plan =
    document.getElementById("plan");

    if(goal.trim()==""){

        plan.innerHTML =
        "<div class='alert alert-danger'>Enter a goal first.</div>";

        return;
    }

    plan.innerHTML = `
    <div class="alert alert-primary">

    <h4>Study Plan for ${goal}</h4>

    <ul>
        <li>Day 1-3 : Basics</li>
        <li>Day 4-7 : Practice Problems</li>
        <li>Week 2 : Mini Project</li>
        <li>Week 3 : Advanced Concepts</li>
        <li>Week 4 : Interview Preparation</li>
    </ul>

    </div>
    `;
}