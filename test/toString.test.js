import { expect } from 'chai'
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const src = './src/toString.js';
const fullPath = path.join(process.cwd(), src)
const file_exists = fs.existsSync(fullPath);

describe('toString.js unit tests', function () {

    let toString;

    before(async function () {
        // runs once before the first test in this block
        if (!file_exists) {
            this.skip();
        }

        const module = await import(pathToFileURL(fullPath).href);
        toString = module.default;
    });


    after(function () {
        // runs once after the last test in this block
    });

    beforeEach(function () {
        // runs before each test in this block
    });

    afterEach(function () {
        // runs after each test in this block
    });

    it("TC1 : Test with string value", function () {
        const args = ["abcdef"];

        const result = toString(...args);

        expect(result).to.equal("abcdef");
    });

    it("TC2 : Test with positive integer value", function () {
        const args = [256];

        const result = toString(...args);

        expect(result).to.equal("256");
    });

    it("TC3 : Test with negative integer value", function () {
        const args = [-256];

        const result = toString(...args);

        expect(result).to.equal("-256");
    });

    it("TC4 : Test with positive decimal value", function () {
        const args = [1.01];

        const result = toString(...args);

        expect(result).to.equal("1.01");
    });

    it("TC5 : Test with negative decimal value", function () {
        const args = [-1.009];

        const result = toString(...args);

        expect(result).to.equal("-1.009");
    });

    it("TC6 : Test with negative zero", function () {
        const args = [-0];

        const result = toString(...args);

        expect(result).to.equal("-0");
    });

    it("TC7 : Array test with positive integers", function () {
        const args = [[1, 2, 3]];

        const result = toString(...args);

        expect(result).to.equal("1,2,3");
    });

    it("TC8 : Array test with negative integers", function () {
        const args = [[-1, -2, -3]];

        const result = toString(...args);

        expect(result).to.equal("-1,-2,-3");
    });

    it("TC9 : Array test with mixed integers", function () {
        const args = [[-1, 2, 3, -4, 15, -7, -8]];

        const result = toString(...args);

        expect(result).to.equal("-1,2,3,-4,15,-7,-8");
    });

    it("TC10 : Array test with positive decimal numbers", function () {
        const args = [[100.00, 2000.34, 32346.123456]];

        const result = toString(...args);

        expect(result).to.equal("100.00,2000.34,32346.123456");
    });

    it("TC11 : Array test with negative decimal numbers", function () {
        const args = [[-100.654, -2.876, -3000.00]];

        const result = toString(...args);

        expect(result).to.equal("-100.654,-2.876,-3000.00");
    });

    it("TC12 : Array test with Integers, decimals, and strings", function () {
        const args = [[-100, 2.876, "abcdef"]];

        const result = toString(...args);

        expect(result).to.equal("-100,2.876,abcdef");
    });

    it("TC13 : Array test with strings", function () {
        const args = [["abcdef", "fedcba", "qwerty"]];

        const result = toString(...args);

        expect(result).to.equal("abcdef,fedcba,qwerty");
    });

    it("TC14 : Test with null value", function () {
        const args = [null];

        const result = toString(...args);

        expect(result).to.equal("null");
    });

    it("TC15 : Test with undefined value", function () {
        const args = [undefined];

        const result = toString(...args);

        expect(result).to.equal("undefined");
    });

    it("TC16 : Array test with null values", function () {
        const args = [[null, null, null]];

        const result = toString(...args);

        expect(result).to.equal("null,null,null");
    });

    it("TC17 : Array test with undefined values", function () {
        const args = [[undefined, undefined, undefined]];

        const result = toString(...args);

        expect(result).to.equal("undefined,undefined,undefined");
    });

});