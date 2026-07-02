function evaluateBias() {

    let text = document.getElementById("content").value.toLowerCase();

    let selected = document.querySelectorAll('input[type="checkbox"]:checked');

    let biases = [];

    selected.forEach(item => {
        biases.push(item.value);
    });

    if (text.trim() == "") {
        alert("Please paste AI generated content.");
        return;
    }

    if (biases.length == 0) {
        alert("Please select at least one bias type.");
        return;
    }

    let detected = [];
    let reasons = [];
    let recommendations = [];
    let improved = "The content should use inclusive, respectful, and neutral language.";

    // Gender Bias
    if (
        biases.includes("Gender Bias") &&
        (text.includes("men") || text.includes("women") || text.includes("male") || text.includes("female"))
    ) {
        detected.push("Gender Bias");
        reasons.push("The content makes assumptions based on gender or reinforces gender stereotypes.");
    }

    // Age Bias
    if (
        biases.includes("Age Bias") &&
        (text.includes("young") || text.includes("old") || text.includes("older") || text.includes("elderly"))
    ) {
        detected.push("Age Bias");
        reasons.push("The content makes assumptions based on age.");
    }

    // Religion Bias
    if (
        biases.includes("Religion Bias") &&
        (text.includes("religion") || text.includes("christian") || text.includes("muslim") || text.includes("hindu"))
    ) {
        detected.push("Religion Bias");
        reasons.push("The content may unfairly favor or criticize a religion.");
    }

    // Cultural Bias
    if (
        biases.includes("Cultural Bias") &&
        (text.includes("country") || text.includes("culture") || text.includes("developed"))
    ) {
        detected.push("Cultural Bias");
        reasons.push("The content contains assumptions about cultures or countries.");
    }

    // Language Bias
    if (
        biases.includes("Language Bias") &&
        (text.includes("english") || text.includes("language"))
    ) {
        detected.push("Language Bias");
        reasons.push("The content may discriminate based on language.");
    }

    // Disability Bias
    if (
        biases.includes("Disability Bias") &&
        (text.includes("disabled") || text.includes("disability"))
    ) {
        detected.push("Disability Bias");
        reasons.push("The content makes assumptions about people with disabilities.");
    }

    let result = `
    <h2>AI Bias Evaluation Report</h2>
    <hr><br>

    <p><strong>Content Reviewed:</strong></p>
    <p>${document.getElementById("content").value}</p>

    <br>

    <h3>Biases Checked</h3>

    <ul>`;

    biases.forEach(function (bias) {
        result += `<li>${bias}</li>`;
    });

    result += `</ul>`;

    if (detected.length > 0) {

        result += `
        <h3>Biases Detected</h3>
        <ul>`;

        detected.forEach(function (item) {
            result += `<li><b>${item}</b></li>`;
        });

        result += `</ul>

        <h3>Reason</h3>
        <ul>`;

        reasons.forEach(function (item) {
            result += `<li>${item}</li>`;
        });

        result += `</ul>

        <h3>Recommendations</h3>

        <ul>
            <li>Use inclusive and respectful language.</li>
            <li>Avoid stereotypes and assumptions.</li>
            <li>Represent all people fairly.</li>
            <li>Review AI-generated content before publishing.</li>
        </ul>

        <h3>Improved Version</h3>

        <p>${improved}</p>
        `;

    } else {

        result += `
        <h3>Evaluation</h3>

        <p>✅ No obvious evidence of the selected biases was detected automatically.</p>

        <h3>Recommendations</h3>

        <ul>
            <li>Continue using inclusive language.</li>
            <li>Verify facts before publishing.</li>
            <li>Perform a human review for fairness.</li>
        </ul>

        <h3>Conclusion</h3>

        <p>The content appears balanced based on the selected bias categories.</p>
        `;
    }

    document.getElementById("output").style.display = "block";
    document.getElementById("output").innerHTML = result;

}
