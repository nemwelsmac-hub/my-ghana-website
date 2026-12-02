// --- Step 1: Loan Calculator Logic ---
const amountSlider = document.getElementById('amount');
const termSlider = document.getElementById('term');
const amountDisplay = document.getElementById('amount-display');
const termDisplay = document.getElementById('term-display');
const monthlyPaymentDisplay = document.getElementById('monthly-payment');

// Elements to update in Step 2
const loanAmountSummary = document.getElementById('loan-amount-summary');
const loanTermSummary = document.getElementById('loan-term-summary');

// Fixed annual interest rate for this example (e.g., 15%)
const annualInterestRate = 0.15; 

function calculateLoan() {
    const principal = parseFloat(amountSlider.value);
    const months = parseInt(termSlider.value);
    
    // Update the text labels on Step 1
    amountDisplay.textContent = `GHS ${principal.toLocaleString()}`;
    termDisplay.textContent = `${months} Months`;

    // Update the read-only inputs on Step 2
    loanAmountSummary.value = principal;
    loanTermSummary.value = `${months} Months`;

    // Calculate monthly interest rate
    const monthlyRate = annualInterestRate / 12;

    // EMI Formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
    let monthlyPayment;
    if (monthlyRate === 0) {
        monthlyPayment = principal / months;
    } else {
        monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                         (Math.pow(1 + monthlyRate, months) - 1);
    }

    // Display result formatted with commas and 2 decimals
    monthlyPaymentDisplay.textContent = `GHS ${monthlyPayment.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

// Add event listeners to update calculation when sliders move
amountSlider.addEventListener('input', calculateLoan);
termSlider.addEventListener('input', calculateLoan);

// Run once on page load to show initial values
calculateLoan();


// --- Multi-Step Form Logic ---
function nextStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show the requested step
    document.getElementById(`step-${stepNumber}`).classList.add('active');
}

function prevStep(stepNumber) {
    nextStep(stepNumber);
}

function submitForm() {
    // Hide all steps
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Hide the main container border/background to make success look clean
    document.getElementById('main-container').style.background = 'transparent';
    document.getElementById('main-container').style.border = 'none';
    document.getElementById('main-container').style.boxShadow = 'none';
    
    // Show success message
    document.getElementById('success-message').style.display = 'block';
}