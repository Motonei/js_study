
document.getElementById("tax_form").addEventListener("submit", function (event) {
    event.preventDefault();

    let basic_salary = Number(document.getElementById("basic").value);
    let benefits = Number(document.getElementById("benefits").value);

    // Gross Salary
    function calculate_gross_salary(basic, benefits) {
        return basic + benefits;
    }

    let gross_salary = calculate_gross_salary(basic_salary, benefits);
    document.getElementById("gross").innerHTML = gross_salary;

    // NHIF
    function calculate_nhif(gross) {
        if (gross <= 5999) return 150;
        else if (gross <= 7999) return 300;
        else if (gross <= 11999) return 400;
        else if (gross <= 14999) return 500;
        else if (gross <= 19999) return 600;
        else if (gross <= 24999) return 750;
        else if (gross <= 29999) return 850;
        else if (gross <= 34999) return 900;
        else if (gross <= 39999) return 950;
        else if (gross <= 44999) return 1000;
        else if (gross <= 49999) return 1100;
        else if (gross <= 59999) return 1200;
        else if (gross <= 69999) return 1300;
        else if (gross <= 79999) return 1400;
        else if (gross <= 89999) return 1500;
        else if (gross <= 99999) return 1600;
        else return 1700;
    }

    let nhif = calculate_nhif(gross_salary);
    document.getElementById("nhif").innerHTML = nhif;

    // NHDF (1.5%)
    function calculate_nhdf(gross) {
        return gross * 0.015;
    }

    let nhdf = calculate_nhdf(gross_salary);
    document.getElementById("nhdf").innerHTML = nhdf;

    // NSSF (Example: 6%)
    function calculate_nssf(gross) {
        return gross * 0.06;
    }

    let nssf = calculate_nssf(gross_salary);
    document.getElementById("nssf").innerHTML = nssf;

    // Taxable Income
    function calculate_taxable_income(gross, nhif, nhdf, nssf) {
        return gross - nhif - nhdf - nssf;
    }

    let taxable_income = calculate_taxable_income(
        gross_salary,
        nhif,
        nhdf,
        nssf
    );
    document.getElementById("taxable_income").innerHTML = taxable_income;

    // PAYE
    function calculate_payee(taxable_income) {
        let payee;
        let relief = 2400;

        if (taxable_income <= 24000) {
            payee = (taxable_income * 0.10) - relief;
        } else if (taxable_income <= 32333) {
            payee = (24000 * 0.10) +
                    ((taxable_income - 24000) * 0.25) -
                    relief;
        } else {
            payee = (24000 * 0.10) +
                    (8333 * 0.25) +
                    ((taxable_income - 32333) * 0.30) -
                    relief;
        }

        if (payee < 0) {
            payee = 0;
        }

        return payee;
    }

    let payee = calculate_payee(taxable_income);
    document.getElementById("payee").innerHTML = payee;

    // Net Salary
    function calculate_net_salary(gross, nhif, nhdf, nssf, payee) {
        return gross - nhif - nhdf - nssf - payee;
    }

    let net_salary = calculate_net_salary(
        gross_salary,
        nhif,
        nhdf,
        nssf,
        payee
    );

    document.getElementById("net_salary").innerHTML = net_salary;
});