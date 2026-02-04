import { Given,When,Then} from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from '../pages/loginPage';
Given("that access globo", () => {
  LoginPage.accessPage()
});
Then("verify text area on home {string}", function (textValue) {
  LoginPage.verifyTextHome(textValue)  
});