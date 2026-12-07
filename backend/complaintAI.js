
function analyzeComplaint(description) {
    const text = description.toLowerCase();

    let category = "Other";
    let priority = "Medium";
    let department = "Society Management";
    let suggestedAction = "Review the complaint and assign it to the appropriate team.";

    // Plumbing complaints
    if (
        text.includes("water leakage") ||
        text.includes("pipe") ||
        text.includes("plumbing") ||
        text.includes("tap") ||
        text.includes("drainage")
    ) {
        category = "Plumbing";
        department = "Plumbing Team";
        suggestedAction = "Inspect the affected pipeline and repair the leakage.";
    }

    // Electrical complaints
    else if (
        text.includes("electricity") ||
        text.includes("power") ||
        text.includes("light") ||
        text.includes("wiring") ||
        text.includes("short circuit")
    ) {
        category = "Electrical";
        department = "Electrical Team";
        suggestedAction = "Arrange an electrical inspection and resolve the fault safely.";
    }

    // Security complaints
    else if (
        text.includes("security") ||
        text.includes("stranger") ||
        text.includes("theft") ||
        text.includes("suspicious") ||
        text.includes("unauthorized")
    ) {
        category = "Security";
        department = "Security Team";
        priority = "High";
        suggestedAction = "Immediately alert security personnel and investigate the concern.";
    }

    // Cleaning complaints
    else if (
        text.includes("garbage") ||
        text.includes("cleaning") ||
        text.includes("dustbin") ||
        text.includes("dirty") ||
        text.includes("hygiene")
    ) {
        category = "Cleaning";
        department = "Housekeeping Team";
        suggestedAction = "Arrange cleaning and verify the area after completion.";
    }

    // Parking complaints
    else if (
        text.includes("parking") ||
        text.includes("vehicle") ||
        text.includes("car") ||
        text.includes("bike")
    ) {
        category = "Parking";
        department = "Parking Management";
        suggestedAction = "Verify the parking allocation and contact the concerned resident if needed.";
    }

    // Maintenance complaints
    else if (
        text.includes("lift") ||
        text.includes("elevator") ||
        text.includes("wall") ||
        text.includes("repair") ||
        text.includes("broken")
    ) {
        category = "Maintenance";
        department = "Maintenance Team";
        suggestedAction = "Arrange an inspection and schedule the required repair.";
    }

    // Priority detection
    if (
        text.includes("emergency") ||
        text.includes("fire") ||
        text.includes("smoke") ||
        text.includes("shock") ||
        text.includes("trapped") ||
        text.includes("flooding")
    ) {
        priority = "High";
    }

    return {
        category,
        priority,
        department,
        reason: `The complaint was classified based on detected keywords related to ${category.toLowerCase()}.`,
        suggestedAction,
        analysisMode: "Free rule-based demo"
    };
}

module.exports = { analyzeComplaint };
