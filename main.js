// Calculator switching functionality
document.querySelectorAll('.calculator-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        document.querySelectorAll('.calculator-menu a').forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Hide all calculator panels
        document.querySelectorAll('.calculator-panel').forEach(panel => panel.style.display = 'none');
        
        // Show selected calculator panel
        const calculatorId = this.getAttribute('data-calculator');
        document.getElementById(calculatorId + '-calculator').style.display = 'block';
    });
});

// Utility functions
function formatCurrency(amount) {
    return '₹' + parseFloat(amount).toLocaleString('en-IN', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
}

function formatPercentage(value) {
    return parseFloat(value).toFixed(2) + '%';
}

function showError(elementId, message) {
    const element = document.getElementById(elementId);
    element.classList.add('is-invalid');
    const feedback = element.nextElementSibling;
    if (!feedback || !feedback.classList.contains('invalid-feedback')) {
        const div = document.createElement('div');
        div.className = 'invalid-feedback';
        div.textContent = message;
        element.parentNode.insertBefore(div, element.nextSibling);
    }
}

function clearErrors() {
    document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    document.querySelectorAll('.invalid-feedback').forEach(el => el.remove());
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    if (type === 'error') {
        toast.style.backgroundColor = 'var(--danger-color)';
    }
    
    const container = document.querySelector('.toast-container') || document.createElement('div');
    if (!container.classList.contains('toast-container')) {
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// EMI Calculator
function calculateEMI() {
    clearErrors();
    
    const principal = parseFloat(document.getElementById('loan-amount').value);
    const rate = parseFloat(document.getElementById('interest-rate').value);
    const tenure = parseFloat(document.getElementById('loan-tenure').value);
    
    if (!principal || !rate || !tenure) {
        showToast('Please fill all fields', 'error');
        return;
    }
    
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalAmount = emi * months;
    const totalInterest = totalAmount - principal;
    
    document.getElementById('emi-result').textContent = formatCurrency(emi);
    document.getElementById('total-amount').textContent = formatCurrency(totalAmount);
    document.getElementById('total-interest').textContent = formatCurrency(totalInterest);
    
    showToast('EMI calculated successfully!');
}

// SIP Calculator
function calculateSIP() {
    clearErrors();
    
    const monthlyInvestment = parseFloat(document.getElementById('sip-amount').value);
    const expectedReturn = parseFloat(document.getElementById('sip-return').value);
    const years = parseFloat(document.getElementById('sip-years').value);
    
    if (!monthlyInvestment || !expectedReturn || !years) {
        showToast('Please fill all fields', 'error');
        return;
    }
    
    const monthlyRate = expectedReturn / 12 / 100;
    const months = years * 12;
    const futureValue = monthlyInvestment * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate * (1 + monthlyRate);
    const totalInvestment = monthlyInvestment * months;
    const returns = futureValue - totalInvestment;
    
    document.getElementById('sip-investment').textContent = formatCurrency(totalInvestment);
    document.getElementById('sip-returns').textContent = formatCurrency(returns);
    document.getElementById('sip-total').textContent = formatCurrency(futureValue);
    
    showToast('SIP calculated successfully!');
}

// FD Calculator
function calculateFD() {
    clearErrors();
    
    const principal = parseFloat(document.getElementById('fd-principal').value);
    const rate = parseFloat(document.getElementById('fd-rate').value);
    const years = parseFloat(document.getElementById('fd-years').value);
    const compounding = parseFloat(document.getElementById('fd-compounding').value);
    
    if (!principal || !rate || !years) {
        showToast('Please fill all fields', 'error');
        return;
    }
    
    const maturityAmount = principal * Math.pow(1 + (rate / 100) / compounding, compounding * years);
    const interest = maturityAmount - principal;
    const effectiveYield = (Math.pow(maturityAmount / principal, 1 / years) - 1) * 100;
    
    document.getElementById('fd-maturity').textContent = formatCurrency(maturityAmount);
    document.getElementById('fd-interest').textContent = formatCurrency(interest);
    document.getElementById('fd-yield').textContent = formatPercentage(effectiveYield);
    
    showToast('FD calculated successfully!');
}

// RD Calculator
function calculateRD() {
    clearErrors();
    
    const installment = parseFloat(document.getElementById('rd-installment').value);
    const rate = parseFloat(document.getElementById('rd-rate').value);
    const months = parseFloat(document.getElementById('rd-months').value);
    
    if (!installment || !rate || !months) {
        showToast('Please fill all fields', 'error');
        return;
    }
    
    const monthlyRate = rate / 12 / 100;
    const maturityAmount = installment * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    const totalInvestment = installment * months;
    const interest = maturityAmount - totalInvestment;
    
    document.getElementById('rd-maturity').textContent = formatCurrency(maturityAmount);
    document.getElementById('rd-investment').textContent = formatCurrency(totalInvestment);
    document.getElementById('rd-interest').textContent = formatCurrency(interest);
    
    showToast('RD calculated successfully!');
}

// GST Calculator
function calculateGST() {
    clearErrors();
    
    const amount = parseFloat(document.getElementById('gst-amount').value);
    const rate = parseFloat(document.getElementById('gst-rate').value);
    const type = document.querySelector('input[name="gst-type"]:checked').value;
    
    if (!amount) {
        showToast('Please enter amount', 'error');
        return;
    }
    
    let baseAmount, gstAmount, totalAmount;
    
    if (type === 'exclusive') {
        baseAmount = amount;
        gstAmount = baseAmount * (rate / 100);
        totalAmount = baseAmount + gstAmount;
    } else {
        totalAmount = amount;
        baseAmount = totalAmount / (1 + rate / 100);
        gstAmount = totalAmount - baseAmount;
    }
    
    document.getElementById('gst-base').textContent = formatCurrency(baseAmount);
    document.getElementById('gst-amount-result').textContent = formatCurrency(gstAmount);
    document.getElementById('gst-total').textContent = formatCurrency(totalAmount);
    
    showToast('GST calculated successfully!');
}

// Income Tax Calculator
function calculateTax() {
    clearErrors();
    
    const income = parseFloat(document.getElementById('tax-income').value);
    const age = document.getElementById('tax-age').value;
    const deduction80C = parseFloat(document.getElementById('tax-80c').value) || 0;
    const deduction80D = parseFloat(document.getElementById('tax-80d').value) || 0;
    const regime = document.querySelector('input[name="tax-regime"]:checked').value;
    
    if (!income) {
        showToast('Please enter annual income', 'error');
        return;
    }
    
    let taxableIncome = income;
    
    if (regime === 'old') {
        // Apply deductions for old regime
        taxableIncome = Math.max(0, income - deduction80C - deduction80D);
        
        // Apply standard deduction
        taxableIncome = Math.max(0, taxableIncome - 50000);
    }
    
    // Get exemption limit based on age
    let exemptionLimit = 250000;
    if (age === '60to80') exemptionLimit = 300000;
    if (age === 'above80') exemptionLimit = 500000;
    
    taxableIncome = Math.max(0, taxableIncome - exemptionLimit);
    
    let tax = 0;
    
    if (regime === 'old') {
        // Old regime tax slabs
        if (taxableIncome <= 250000) {
            tax = 0;
        } else if (taxableIncome <= 500000) {
            tax = (taxableIncome - 250000) * 0.05;
        } else if (taxableIncome <= 1000000) {
            tax = 12500 + (taxableIncome - 500000) * 0.2;
        } else {
            tax = 112500 + (taxableIncome - 1000000) * 0.3;
        }
    } else {
        // New regime tax slabs
        if (taxableIncome <= 300000) {
            tax = 0;
        } else if (taxableIncome <= 600000) {
            tax = (taxableIncome - 300000) * 0.05;
        } else if (taxableIncome <= 900000) {
            tax = 15000 + (taxableIncome - 600000) * 0.1;
        } else if (taxableIncome <= 1200000) {
            tax = 45000 + (taxableIncome - 900000) * 0.15;
        } else if (taxableIncome <= 1500000) {
            tax = 90000 + (taxableIncome - 1200000) * 0.2;
        } else {
            tax = 150000 + (taxableIncome - 1500000) * 0.3;
        }
    }
    
    const cess = tax * 0.04;
    const totalTax = tax + cess;
    const effectiveRate = income > 0 ? (totalTax / income) * 100 : 0;
    
    document.getElementById('taxable-income').textContent = formatCurrency(taxableIncome + exemptionLimit);
    document.getElementById('tax-amount').textContent = formatCurrency(tax);
    document.getElementById('tax-cess').textContent = formatCurrency(cess);
    document.getElementById('total-tax').textContent = formatCurrency(totalTax);
    document.getElementById('effective-rate').textContent = formatPercentage(effectiveRate);
    
    showToast('Tax calculated successfully!');
}

// PPF Calculator
function calculatePPF() {
    clearErrors();
    
    const annualInvestment = parseFloat(document.getElementById('ppf-amount').value);
    const rate = parseFloat(document.getElementById('ppf-rate').value);
    const years = parseFloat(document.getElementById('ppf-years').value);
    
    if (!annualInvestment || !rate || !years) {
        showToast('Please fill all fields', 'error');
        return;
    }
    
    // PPF calculation with yearly compounding
    let balance = 0;
    for (let i = 0; i < years; i++) {
        balance = (balance + annualInvestment) * (1 + rate / 100);
    }
    
    const totalInvestment = annualInvestment * years;
    const interest = balance - totalInvestment;
    
    document.getElementById('ppf-investment').textContent = formatCurrency(totalInvestment);
    document.getElementById('ppf-interest').textContent = formatCurrency(interest);
    document.getElementById('ppf-maturity').textContent = formatCurrency(balance);
    
    showToast('PPF calculated successfully!');
}

// NPS Calculator
function calculateNPS() {
    clearErrors();
    
    const monthlyInvestment = parseFloat(document.getElementById('nps-amount').value);
    const expectedReturn = parseFloat(document.getElementById('nps-return').value);
    const currentAge = parseFloat(document.getElementById('nps-age').value);
    const annuityPercentage = parseFloat(document.getElementById('nps-annuity').value);
    
    if (!monthlyInvestment || !expectedReturn || !currentAge || !annuityPercentage) {
        showToast('Please fill all fields', 'error');
        return;
    }
    
    const yearsTo60 = Math.max(0, 60 - currentAge);
    const months = yearsTo60 * 12;
    const monthlyRate = expectedReturn / 12 / 100;
    
    // Calculate corpus at age 60
    const corpus = monthlyInvestment * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate * (1 + monthlyRate);
    const totalInvestment = monthlyInvestment * months;
    
    // Calculate lump sum and annuity
    const lumpSumPercentage = (100 - annuityPercentage) / 100;
    const lumpSumAmount = corpus * lumpSumPercentage;
    const annuityAmount = corpus * (annuityPercentage / 100);
    
    // Assume 6% annuity rate for monthly pension
    const monthlyPension = annuityAmount * 0.06 / 12;
    
    document.getElementById('nps-investment').textContent = formatCurrency(totalInvestment);
    document.getElementById('nps-corpus').textContent = formatCurrency(corpus);
    document.getElementById('nps-lumpsum').textContent = formatCurrency(lumpSumAmount);
    document.getElementById('nps-pension').textContent = formatCurrency(monthlyPension);
    
    showToast('NPS calculated successfully!');
}

// Add input validation
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('input', function() {
        if (this.value < 0) {
            this.value = 0;
        }
    });
});

// Add enter key support for calculations
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const calculatorPanel = this.closest('.calculator-panel');
            const calculatorId = calculatorPanel.id.replace('-calculator', '');
            
            switch(calculatorId) {
                case 'emi': calculateEMI(); break;
                case 'sip': calculateSIP(); break;
                case 'fd': calculateFD(); break;
                case 'rd': calculateRD(); break;
                case 'gst': calculateGST(); break;
                case 'tax': calculateTax(); break;
                case 'ppf': calculatePPF(); break;
                case 'nps': calculateNPS(); break;
            }
        }
    });
});