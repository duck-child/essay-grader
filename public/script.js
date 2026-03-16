document.getElementById("submitBtn").addEventListener("click", async () => {
    const name = document.getElementById("nameInput").value;
    const essay = document.getElementById("essayInput").value;

    const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, essay })
    });

    const data = await response.json();

    document.getElementById("result").innerHTML = `
        <h2>${name}'s grade: ${data.grade}%</h2>
        <ul>
            ${data.reasons.map(r => {
                const red = r.replace(/(-\d+%)/g, '<span class="deduction">$1</span>');
                return `<li>${red}</li>`;
            }).join("")}
        </ul>
    `;
});