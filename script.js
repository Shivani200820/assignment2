console.log("Student Result Generation Started...");

// Step 1: Checking Student Record
function checkStudentRecord() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Checking Student Record...");
            resolve();
        }, 2000);
    });
}

// Step 2: Calculating Marks
function calculateMarks() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Calculating Marks...");
            resolve();
        }, 2000);
    });
}

// Step 3: Generating Result
function generateResult() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Generating Result...");
            resolve();
        }, 2000);
    });
}

// Main Function using Async/Await
async function studentResultPortal() {
    try {
        await checkStudentRecord();
        await calculateMarks();
        await generateResult();

        setTimeout(() => {
            console.log("Result Generated Successfully!");

            console.log("\n----- Student Result -----");
            console.log("Student Name: Rahul");
            console.log("Total Marks: 450");
            console.log("Percentage: 90%");
            console.log("Grade: A");
        }, 2000);

    } catch (error) {
        console.log("Error:", error);
    }
}

// Function Call
studentResultPortal();