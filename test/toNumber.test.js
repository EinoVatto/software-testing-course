import { expect } from 'chai'
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const src = './src/toNumber.js';
const fullPath = path.join(process.cwd(), src);
const file_exists = fs.existsSync(fullPath);

describe('toNumber.js unit tests', function () {

    let toNumber;

    before(async function () {
        // runs once before the first test in this block
        if (!file_exists) {
            this.skip();
        }

        const module = await import(pathToFileURL(fullPath).href);
        toNumber = module.default;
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

    it("TC1 : Positive integer value", function () {
        const args = [15];

        const result = toNumber(...args);

        expect(result).to.equal(15);
    });

    it("TC2 : Positive decimal value", function () {
        const args = [15.15];

        const result = toNumber(...args);

        expect(result).to.equal(15.15);
    });

    it("TC3 : Negative integer value", function () {
        const args = [-15];

        const result = toNumber(...args);

        expect(result).to.equal(-15);
    });

    it("TC4 : Negative decimal value", function () {
        const args = [-15.15];

        const result = toNumber(...args);

        expect(result).to.equal(-15.15);
    });

    it("TC5 : Valid string positive integer value", function () {
        const args = ["2000"];

        const result = toNumber(...args);

        expect(result).to.equal(2000);
    });

    it("TC6 : Valid string negative integer value ", function () {
        const args = ["-2000"];

        const result = toNumber(...args);

        expect(result).to.equal(-2000);
    });

    it("TC7 : Valid string positive decimal value ", function () {
        const args = ["2000.56"];

        const result = toNumber(...args);

        expect(result).to.equal(2000.56);
    });

    it("TC8 : Valid string negative decimal value ", function () {
        const args = ["-2000.56"];

        const result = toNumber(...args);

        expect(result).to.equal(-2000.56);
    });

    it("TC9 : NaN value ", function () {
        const args = [NaN];

        const result = toNumber(...args);

        expect(result).to.be.NaN;
    });

    it("TC10 : Null value", function () {
        const args = [null];

        const result = toNumber(...args);

        expect(result).to.be.NaN;
    });

    it("TC11 : Undefined value", function () {
        const args = [undefined];

        const result = toNumber(...args);

        expect(result).to.be.NaN;
    });

    it("TC12 : +Infinity value ", function () {
        const args = [Infinity];

        const result = toNumber(...args);

        expect(result).to.equal(Infinity);
    });

    it("TC13 : -Infinity value ", function () {
        const args = [-Infinity];

        const result = toNumber(...args);

        expect(result).to.equal(-Infinity);
    });

    it("TC14 : MAX limit value ", function () {
        const args = [Number.MAX_VALUE];

        const result = toNumber(...args);

        expect(result).to.equal(Number.MAX_VALUE);
    });

    it("TC15 : MIN limit value", function () {
        const args = [Number.MIN_VALUE];

        const result = toNumber(...args);

        expect(result).to.equal(Number.MIN_VALUE);
    });

    it("TC16 : String integer value with trailing and leading whitespaces", function () {
        const args = ["  123  "];

        const result = toNumber(...args);

        expect(result).to.equal(123);
    });

    it("TC17 : Object with integer value (should be NaN)", function () {
        const args = [{ a: 14 }];

        const result = toNumber(...args);

        expect(result).to.be.NaN;
    });

    it("TC18 : Array with single numerical value", function () {
        const args = [[123.123]];

        const result = toNumber(...args);

        expect(result).to.equal(123.123);
    });

    it("TC20 : Non-valid string value", function () {
        const args = ["abc"];

        const result = toNumber(...args);

        expect(result).to.be.NaN;
    });
});