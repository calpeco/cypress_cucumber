# cypress_cucumber
Cypress Cucumber BDD Example
This project demonstrates automated end-to-end testing using Cypress, Cucumber (BDD), and the Page Object pattern for maintainable and scalable test code.

Table of Contents
Features
Project Structure
Getting Started
Running Tests
Generating Reports
Page Object Pattern
Best Practices
License
Features
End-to-end web application testing
BDD syntax with Gherkin feature files
Page Object pattern for reusable components
Easy integration with CI/CD pipelines
HTML and PDF test reports

Project Structure
my-cypress-project/ │ ├── cypress/ │ ├── e2e/ │ │ ├── features/ # Gherkin feature files (*.feature) │ │ ├── support/ │ │ ├── step_definitions/ # Step definitions (*.js or *.ts) │ │ └── support │ │ ├──pageObjects/ # Page Object classes (*.js or *.ts) │ └── support/ │ └── e2e.js ├── cucumber-report/ # Test reports (generated) ├── cypress.config.js ├── package.json ├── tsconfig.json # (if using TypeScript) └── generate-pdf.js # Script to convert HTML report to PDF
Getting Started
Prerequisites
Node.js 18.20+
npm
Installation
Clone this repository:

bash

git clone https://github.com/calpeco/cypress_cucumber
cd my-cypress-project
Install dependencies:

bash

npm install
Running Tests
Open Cypress Test Runner
bash

npx cypress open
Run Tests in Headless Mode
bash

npx cypress run
Generating Reports
After running your tests, generate the Cucumber HTML report (adjust the command if you use a different reporter):

bash

npx multiple-cucumber-html-reporter --reportPath=cucumber-report --jsonDir=cucumber-report
To convert the HTML report to PDF:

bash

node generate-pdf.js
You can automate this in your package.json scripts section:

json

"scripts": {
  "test": "cypress run",
  "report": "npx multiple-cucumber-html-reporter --reportPath=cucumber-report --jsonDir=cucumber-report",
  "pdf": "node generate-pdf.js",
  "test:all": "npm run test && npm run report && npm run pdf"
}
Page Object Pattern
Page Objects are located in cypress/e2e/pageObjects/.

Each class represents a page or component and encapsulates element selectors and actions.

Example: LoginPage.js

js

class LoginPage {
  visit() {
    cy.visit('/login');
  }
  fillUsername(username) {
    cy.get('#username').type(username);
  }
  fillPassword(password) {
    cy.get('#password').type(password);
  }
  submit() {
    cy.get('button[type=submit]').click();
  }
}
export default LoginPage;
export default LoginPage;
Best Practices
Use the Page Object pattern for all pages/components.
Keep feature files readable and business-oriented.
Organize step definitions by feature.
Use custom commands for repeated actions.
Clean up test data between scenarios if needed.
License
This project is licensed under the MIT License.

Happy Testing!

Let me know if you want to include badges, CI/CD instructions, or more advanced usage!