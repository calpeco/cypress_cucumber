
class LoginPage {
  searchBox = '#searchbox';
  fillInput = '#APjFqb';
  homeHeaderTxt='#header-section > div.hui-container.header-grid';
  
  accessPage() {
    cy.visit('https://www.globo.com');
  }

  verifyTextHome(textValue){     
    cy.get(this.homeHeaderTxt)
      .should('contain.text', textValue);
  }
}

export default new LoginPage(); // Exporta uma instância da classe