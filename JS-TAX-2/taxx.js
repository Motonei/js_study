<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tax Calculator</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css">

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
</head>

<body>

    <div>
        <nav class="navbar navbar-expand-lg navbar-light bg-warning fixed-top">
            <div class="container">
                <a class="navbar-brand" href="#">Tax Calculator</a>

                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                    aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">

                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">

                        <li class="nav-item">
                            <a class="nav-link active" href="#home">Home</a>
                        </li>

                        <li class="nav-item">
                            <a class="nav-link" href="#tax_form">Calculator</a>
                        </li>

                        <li class="nav-item">
                            <a class="nav-link" href="#about">About</a>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    </div>


    <div class="container mt-5 text-center " id="home">
        <h1 class="display-5">Payroll Tax Calculator</h1>

        <p class="lead">
            Calculate employee payroll deductions quickly and accurately.
        </p>

        <p>
            Enter the employee's basic salary and benefits to automatically
            calculate Gross Salary, NHIF, NHDF, NSSF, Taxable Income, PAYE,
            and Net Salary.
        </p>

        <a href="#tax_form" class="btn btn-warning">
            Start Calculating
        </a>

    </div>

    <div class="container mt-5">
        <h2 class="text-center mb-4">Tax Calculator</h2>

        <form id="tax_form">

            <div class="mb-3">
                <label for="basic" class="form-label">Basic Salary</label>
                <input type="number" class="form-control" id="basic" required>
            </div>

            <div class="mb-3">
                <label for="benefits" class="form-label">Benefits</label>
                <input type="number" class="form-control" id="benefits" required>
            </div>

            <button type="submit" class="btn btn-warning">
                Calculate Tax
            </button>

        </form>
    </div>

    <div class="container mt-5">

        <table class="table table-bordered table-striped">

            <thead class="table-dark">
                <tr>
                    <th>Tax Category</th>
                    <th>Value (KSh)</th>
                </tr>
            </thead>

            <tbody>

                <tr>
                    <td>Gross Salary</td>
                    <td id="gross"></td>
                </tr>

                <tr>
                    <td>NHIF</td>
                    <td id="nhif"></td>
                </tr>

                <tr>
                    <td>NHDF</td>
                    <td id="nhdf"></td>
                </tr>

                <tr>
                    <td>NSSF</td>
                    <td id="nssf"></td>
                </tr>

                <tr>
                    <td>Taxable Income</td>
                    <td id="taxable_income"></td>
                </tr>

                <tr>
                    <td>PAYE</td>
                    <td id="payee"></td>
                </tr>

                <tr>
                    <td><strong>Net Salary</strong></td>
                    <td id="net_salary"></td>
                </tr>

            </tbody>

        </table>

    </div>

    <div class="container mt-5" id="about">

        <h2>About the System</h2>

        <p>
            The Payroll Tax Calculator is a web-based application designed to
            simplify payroll calculations. It enables users to compute employee
            salary deductions and determine the final net salary accurately.
        </p>

        <h4>Features</h4>

        <ul>
            <li>Calculate Gross Salary</li>
            <li>Calculate NHIF deductions</li>
            <li>Calculate NHDF deductions</li>
            <li>Calculate NSSF deductions</li>
            <li>Calculate Taxable Income</li>
            <li>Calculate PAYE</li>
            <li>Calculate Net Salary</li>
        </ul>


    </div>
    <div>
        <div class="card mt-4">
            <div class="card-body">
                <h5 class="card-title">
                
                </h5>
                <p class="card-text">
                    After calculating payroll deductions, employers can use the
                    official KRA iTax portal to fulfill their tax obligations.
                </p>

                <a href="https://itax.kra.go.ke" target="_blank" class="btn btn-warning">
                    Open iTax
                </a>
            </div>
        </div>
    </div>
    <div>
        <footer class="bg-warning text-white text-center py-3">
            <p class="mb-0">
                © 2026 Payroll Tax Calculator | Developed by Motonei Letina
            </p>
        </footer>
    </div>
    <script src="tax.js"></script>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>

</body>

</html>