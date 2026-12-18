
const Listing = require("./listingSchema");

// Test 1: Valid listing
const test1 = new Listing({
    listing_id: "LISTING-0025",
    provider: "Provider A",
    category: "Electronics",
    price: 250,
    status: "open"
});

// Test 2: Missing provider
const test2 = new Listing({
    listing_id: "LISTING-0026",
    category: "Home",
    price: 300,
    status: "open"
});

// Test 3: Invalid category
const test3 = new Listing({
    listing_id: "LISTING-0027",
    provider: "Provider B",
    category: "Furniture",
    price: 150,
    status: "pending"
});

// Test 4: Invalid listing ID format
const test4 = new Listing({
    listing_id: "TEST-0004",
    provider: "Provider A",
    category: "Home",
    price: 200,
    status: "open"
});

// Test 5: Negative price (Synthetic)
const test5 = new Listing({
    listing_id: "LISTING-0028",
    provider: "Provider B",
    category: "Office",
    price: -100,
    status: "pending"
});

// Function to check validation
async function checkTest(name, listing, shouldBeValid) {

    let isValid = true;
    let error = null;

    try {
        await listing.validate();
    } catch (err) {
        isValid = false;
        error = err;
    }

    console.log("\nTest:", name);
    console.log("Expected:", shouldBeValid ? "Valid" : "Invalid");
    console.log("Observed:", isValid ? "Valid" : "Invalid");

    if (isValid === shouldBeValid) {
        console.log("Test Result: PASS");
    } else {
        console.log("Test Result: FAIL");
    }

    if (error) {
        console.log("Reason:", error.message);
    }
}

// Run all tests
async function runTests() {
    await checkTest("Normal Input", test1, true);
    await checkTest("Missing Provider", test2, false);
    await checkTest("Invalid Category", test3, false);
    await checkTest("Invalid Listing ID", test4, false);
    await checkTest("Negative Price", test5, false);
}

runTests();
