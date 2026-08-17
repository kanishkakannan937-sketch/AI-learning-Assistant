const topicInput = document.getElementById("topicInput");
const askBtn = document.getElementById("askBtn");
const result = document.getElementById("result");

askBtn.addEventListener("click", async function () {

    const topic = topicInput.value.trim();

    if (topic === "") {
        alert("Please enter a topic");
        return;
    }

    // Show loading message
    result.innerHTML = `
        <div class="card">
            <h2>🤖 AI Learning Assistant</h2>
            <p>⏳ AI is preparing your explanation...</p>
        </div>
    `;

    try {

        const response = await fetch("/api/ask", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                topic: topic
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        // Display AI response
        result.innerHTML = `
            <div class="card">
                <h2>📚 Learning Result</h2>

                <div class="answer">
                    ${data.answer.replace(/\n/g, "<br>")}
                </div>
            </div>
        `;

    } catch (error) {

        console.error(error);

        result.innerHTML = `
            <div class="card">
                <h2>❌ Error</h2>
                <p>${error.message}</p>
            </div>
        `;
    }

});