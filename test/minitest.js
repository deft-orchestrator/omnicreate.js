// A minimal testing library to run in the browser.
// "Minitest" - because it's not a real testing framework!

const testQueue = [];
let results = [];

/**
 * Defines a test case.
 * @param {string} name - The name of the test.
 * @param {function} fn - The function that runs the test logic.
 */
export function it(name, fn) {
    testQueue.push({ name, fn });
}

/**
 * Creates an assertion.
 * @param {*} actual - The actual value.
 * @returns {object} An object with assertion methods.
 */
export function expect(actual) {
    return {
        toBe(expected) {
            if (actual !== expected) {
                throw new Error(`Expected ${actual} to be ${expected}`);
            }
        },
        toBeCloseTo(expected, precision = 2) {
            const pass = Math.abs(expected - actual) < (Math.pow(10, -precision) / 2);
            if (!pass) {
                throw new Error(`Expected ${actual} to be close to ${expected}`);
            }
        },
        // Add other matchers here if needed
    };
}

/**
 * Runs all the queued tests and renders the results to the DOM.
 */
export function runTests() {
    results = [];
    const totalTests = testQueue.length;
    let passedTests = 0;

    testQueue.forEach(test => {
        try {
            test.fn();
            results.push({ name: test.name, passed: true });
            passedTests++;
        } catch (error) {
            results.push({ name: test.name, passed: false, error: error.message });
        }
    });

    renderResults(totalTests, passedTests);
}

function renderResults(total, passed) {
    const resultsContainer = document.createElement('div');
    resultsContainer.id = 'minitest-results';

    let summaryHtml = `<h2>Test Results</h2><p>${passed} / ${total} passed</p>`;
    let listHtml = '<ul>';

    results.forEach(result => {
        if (result.passed) {
            listHtml += `<li style="color: green;">✅ PASS: ${result.name}</li>`;
        } else {
            listHtml += `<li style="color: red;">❌ FAIL: ${result.name}<br><pre>${result.error}</pre></li>`;
        }
    });

    listHtml += '</ul>';
    resultsContainer.innerHTML = summaryHtml + listHtml;
    document.body.appendChild(resultsContainer);
}
