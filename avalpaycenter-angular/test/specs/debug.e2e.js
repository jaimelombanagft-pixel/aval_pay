const { browser } = require('@wdio/globals');

describe('Debug Test', () => {
    it('should pass immediately', async () => {
        console.log('DEBUG TEST RUNNING');
        await browser.pause(1000);
        console.log('DEBUG TEST FINISHED');
    });
});
