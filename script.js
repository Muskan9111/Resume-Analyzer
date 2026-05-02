function analyzeResume() {

    let resume = document.getElementById("resumeText").value.toLowerCase();
    let job = document.getElementById("jobDesc").value.toLowerCase();

    const skills = ["java", "python", "sql", "excel", "html", "css", "javascript", "react"];

    let found = [];
    let missing = [];

    skills.forEach(skill => {
        if (resume.includes(skill)) {
            found.push(skill);
        }
        if (job.includes(skill) && !resume.includes(skill)) {
            missing.push(skill);
        }
    });

    let matchScore = (found.length / skills.length) * 100;

    let suggestions = "";
    if (missing.length > 0) {
        suggestions = "You should learn: " + missing.join(", ");
    } else {
        suggestions = "Great! Your resume matches well.";
    }

    document.getElementById("result").innerHTML = `
        <div class="card"><b>✅ Skills Found:</b> ${found.join(", ") || "None"}</div>
        <div class="card"><b>❌ Missing Skills:</b> ${missing.join(", ") || "None"}</div>

        <div class="card">
            <b>📊 Match Score:</b> ${matchScore.toFixed(2)}%
            <div class="progress">
                <div class="progress-bar" style="width:${matchScore}%"></div>
            </div>
        </div>

        <div class="card"><b>💡 Suggestions:</b> ${suggestions}</div>
    `;
}