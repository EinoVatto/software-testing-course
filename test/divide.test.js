import { expect } from 'chai'
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const src = './src/divide.js';
const fullPath = path.join(process.cwd(), src);
const file_exists = fs.existsSync(fullPath);

describe('Divide.js unit tests', function () {

    let divide;

    before(async function () {
        // runs once before the first test in this block
        if (!file_exists) {
            this.skip();
        }

        const module = await import(pathToFileURL(fullPath).href);
        divide = module.default;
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

    it("TC1 : Divide positive integer values", function () {
        const args = [1, 2];

        const result = divide(...args);

        expect(result).to.equal(0.5);
    });

    it("TC2 : Dividend is negative value", function () {
        const args = [-1, 2];

        const result = divide(...args);

        expect(result).to.equal(-0.5);
    });

    it("TC3 : Divisor is negative value", function () {
        const args = [1, -2];

        const result = divide(...args);

        expect(result).to.equal(-0.5);
    });

    it("TC4 : Dividend and divisor are negative values", function () {
        const args = [-1, -2];

        const result = divide(...args);

        expect(result).to.equal(0.5);
    });

    it("TC5 : Dividend is a float value", function () {
        const args = [0.5, 2];

        const result = divide(...args);

        expect(result).to.equal(0.25);
    });

    it("TC6 : Divisor is a float value", function () {
        const args = [1, 0.5];

        const result = divide(...args);

        expect(result).to.equal(2);
    });

    it("TC7 : Dividend and divisor are float values", function () {
        const args = [1.5, 2.5];

        const result = divide(...args);

        expect(result).to.equal(0.6);
    });

    it("TC8 : Dividend is negative float value", function () {
        const args = [-1,5, 2.5];

        const result = divide(...args);

        expect(result).to.equal(-0.6);
    });

    it("TC9 : Divisor is negative float value", function () {
        const args = [1.5, -2.5];

        const result = divide(...args);

        expect(result).to.equal(-0.6);
    });

    it("TC10 : Dividend and divisor are negative float values", function () {
        const args = [-1.5, -2.5];

        const result = divide(...args);

        expect(result).to.equal(0.6);
    });

    it("TC11 : Divisor is zero (division by zero)", function () {
        const args = [1, 0];

        const result = divide(...args);

        expect(result).to.be.NaN;
    });

    it("TC12 : Dividend is zero", function () {
        const args = [0, 2.4];

        const result = divide(...args);

        expect(result).to.equal(0);
    });

    it("TC13 : Divisor and dividend are null values", function () {
        const args = [null, null];

        const result = divide(...args);

        expect(result).to.be.NaN;
    });
});