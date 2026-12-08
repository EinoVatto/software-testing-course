import { expect } from 'chai'
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const src = './src/add.js';
const fullPath = path.join(process.cwd(), src);
const file_exists = fs.existsSync(fullPath);

describe('add.js unit tests', function() {

    let add;

    before(async function () {
        // runs once before the first test in this block
        if (!file_exists) {
            this.skip();
        }

        const module = await import(pathToFileURL(fullPath).href);
        add = module.default;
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

    it('TC1: Normal ++ add', function() {
        const args = [1, 2];

        const result = add(...args);

        expect(result).to.equal(3);
    });

    it('TC2: Normal -- add', function() {
        const args = [-3, -4];

        const result = add(...args);

        expect(result).to.equal(-7);
    });

    it('TC3: Normal +- add', function() {
        const args = [5, -6];

        const result = add(...args);

        expect(result).to.equal(-1);
    });

    it('TC4: Normal -+ add', function() {
        const args = [-7, 8];

        const result = add(...args);

        expect(result).to.equal(1);
    });

    it('TC5: Test lower boundary', function() {
        const args = [Number.MIN_SAFE_INTEGER, -1];

        const result = add(...args);

        expect(result).to.equal(Number.MIN_SAFE_INTEGER - 1);
    });

    it('TC6: Test upper boundary', function() {
        const args = [Number.MAX_SAFE_INTEGER, 1];

        const result = add(...args);

        expect(result).to.equal(Number.MAX_SAFE_INTEGER + 1);
    });

    it('TC7: Test decimal', function() {
        const args = [9, 10.2];

        const result = add(...args);

        expect(result).to.equal(19.2);
    });

    it('TC8: Test non-numerical input', function() {
        const args = ["randomstring", 11];

        const result = add(...args);

        expect(result).to.equal("randomstring11");
    });

    it('TC9: Test single input', function() {
        const args = [12];

        const result = add(...args);

        expect(result).to.equal(12);
    });

    it('TC10: Test NaN input', function() {
        const args = [NaN, 13];

        const result = add(...args);

        expect(result).to.be.NaN;
    });
});