import { expect } from 'chai'
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const src = './src/castArray.js';
const fullPath = path.join(process.cwd(), src);
const file_exists = fs.existsSync(fullPath);

describe('castArray.js unit tests', function () {

    let castArray;

    before(async function () {
        // runs once before the first test in this block
        if (!file_exists) {
            this.skip();
        }

        const module = await import(pathToFileURL(fullPath).href);
        castArray = module.default;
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


    it("TC1 : Test with a single integer", function () {
        const args = [1];

        const result = castArray(...args);

        expect(result).to.deep.equal([1]);
    });

    it("TC2 : Test with a single decimal", function () {
        const args = [1.3];

        const result = castArray(...args);

        expect(result).to.deep.equal([1.3]);
    });

    it("TC3 : Test with a single character", function () {
        const args = ["a"];

        const result = castArray(...args);

        expect(result).to.deep.equal(["a"]);
    });

    it("TC4 : Test with a string variable", function () {
        const args = ["abc"];

        const result = castArray(...args);

        expect(result).to.deep.equal(["abc"]);
    });

    it("TC5 : Test with empty (undefined) value", function () {
        const args = [];

        const result = castArray(...args);

        expect(result).to.deep.equal([undefined]);
    });

    it("TC6 : Test with single simple JSON object", function () {
        const args = [
            {
                "Name": "Mikko Mallikas",
                "Age": 33
            }
        ];

        const result = castArray(...args);

        expect(result).to.deep.equal([
            {
                "Name": "Mikko Mallikas",
                "Age": 33
            }
        ]);
    });

    it("TC7 : Test with more complex JSON object", function () {
        const args = [
            {
                "Name": "Mikko Mallikas",
                "Age": 33,
                "Hobbies": [
                    "Programming",
                    "Reading",
                    "Music"
                ]
            }
        ];

        const result = castArray(...args);

        expect(result).to.deep.equal([
            {
                "Name": "Mikko Mallikas",
                "Age": 33,
                "Hobbies": [
                    "Programming",
                    "Reading",
                    "Music"
                ]
            }
        ]);
    });

    it("TC8 : Test with null value", function () {
        const args = [null];

        const result = castArray(...args);

        expect(result).to.deep.equal([null]);
    });

    it("TC9 : Test with an array of single integer", function () {
        const args = [[3]];

        const result = castArray(...args);

        expect(result).to.deep.equal([3]);
    });

    it("TC10 : Test with an array of multiple integers", function () {
        const args = [[1,2,3,4,5]];

        const result = castArray(...args);

        expect(result).to.deep.equal([1,2,3,4,5]);
    });
});