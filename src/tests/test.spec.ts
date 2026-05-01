import {describe, expect, it} from "vitest";

describe('TestDescribe', () => {
    it('TestIt', () => {
        const variableToDebug = 'Hello World !';

        console.log(`Content of variable to debug : '${variableToDebug}'`);

        expect(true).toBe(true);
    });
});
