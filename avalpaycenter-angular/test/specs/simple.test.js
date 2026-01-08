const { expect } = require('chai');

describe('Simple JS Test', () => {
    it('should pass', async () => {
        console.log('JS Test Running');
        expect(true).to.be.true;
    });
});
