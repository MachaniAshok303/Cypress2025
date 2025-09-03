const Ajv = require('ajv');
const ajv = new Ajv();

describe('JSON Schema Validation', () => {
  it('should validate product schema', () => {
    cy.request({
      method: 'GET',
      url: 'https://fakestoreapi.com/products'
    }).then((response) => {

      // JSON Schema for a single product
      const productSchema = {
        $schema: "http://json-schema.org/draft-07/schema#",
        title: "Product Schema",
        type: "object",
        properties: {
          id: { type: "number" },
          title: { type: "string" },
          price: { type: "number" },
          description: { type: "string" },
          category: { type: "string" },
          image: { type: "string" }
        },
        required: ["id", "title", "price", "description", "category", "image"]
      };

      // Compile schema
      const validate = ajv.compile(productSchema);

      // Validate each product in the response
      response.body.forEach((product) => {
        const isValid = validate(product);
        expect(isValid, JSON.stringify(validate.errors)).to.be.true;
      });
    });
  });
});
