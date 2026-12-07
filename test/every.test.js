import { expect } from 'chai'
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const src = './src/every.js';
const fullPath = path.join(process.cwd(), src);
const file_exists = fs.existsSync(fullPath);

describe('every.js unit tests', function () {

    let every;

    before(async function () {
        // runs once before the first test in this block
        if (!file_exists) {
            this.skip();
        }

        const module = await import(pathToFileURL(fullPath).href);
        every = module.default;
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

    it("TC1 : Array test with non-zero, non-special numbers with 'Boolean' predicate function", function () {
        const args = [[1, 2, 3, -1, 2, -3.14], Boolean];

        const result = every(...args);

        expect(result).to.be.true;
    });

    it("TC2 : zero with 'Boolean' predicate function", function () {
        const args = [[0], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC3 : +zero with 'Boolean' predicate function", function () {
        const args = [[+0], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC4 : -zero with 'Boolean' predicate function", function () {
        const args = [[-0], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC5 : +Infinity/-Infinity with 'Boolean' predicate function", function () {
        const args = [[+Infinity, -Infinity], Boolean];

        const result = every(...args);

        expect(result).to.be.true;
    });

    it("TC6 : NaN with 'Boolean' predicate function", function () {
        const args = [[NaN], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC7 : Null with 'Boolean' predicate function", function () {
        const args = [[null], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC8 : Undefined with 'Boolean' predicate function", function () {
        const args = [[undefined], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC9 : empty string with 'Boolean' predicate function", function () {
        const args = [[""], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC10 : Array test with truthy string values with 'Boolean' predicate function", function () {
        const args = [["abc", "def", "ghi"], Boolean];

        const result = every(...args);

        expect(result).to.be.true;
    });

    it("TC11 : Array test with special 'falsey' values with 'Boolean' predicate function", function () {
        const args = [[NaN, undefined, null], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC12 : Mixed values with 1 falsey value in the end with 'Boolean' predicate function", function () {
        const args = [["String", 1, Infinity, 3.14, { a: 5 }, undefined], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC13 : Mixed values with 1 falsey value in the middle with 'Boolean' predicate function 1", function () {
        const args = [["String", 1, Infinity, null, 3.14, { a: 5 }], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC14 : Mixed values with 1 falsey value in the middle with 'Boolean' predicate function 2", function () {
        const args = [["String", 1, Infinity, 3.14, undefined, { a: 5 }], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC15 : Mixed values with 1 falsey value in the middle with 'Boolean' predicate function 3", function () {
        const args = [["String", 1, "", Infinity, 3.14, { a: 5 }], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC16 : Mixed values with 1 falsey value in the middle with 'Boolean' predicate function 4", function () {
        const args = [["String", 1, NaN, Infinity, 3.14, { a: 5 }], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC17 : false with 'Boolean' predicate function", function () {
        const args = [[false], Boolean];

        const result = every(...args);

        expect(result).to.be.false;
    });

    it("TC18 : true with 'Boolean' predicate function", function () {
        const args = [[true], Boolean];

        const result = every(...args);

        expect(result).to.be.true;
    });
});