describe('DemoQA API Test', () => {
  it('validates book store API', () => {
    cy.request('https://demoqa.com/BookStore/v1/Books').then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.books.length).to.be.greaterThan(0);
      res.body.books.forEach(book => {
        expect(book).to.have.property('isbn');
        expect(book).to.have.property('title');
      });
    });
  });
});