import { expect } from 'chai';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

// Määritellään polku suhteessa projektin juurihakemistoon (process.cwd())
// Huom: vaihda arvoksi './test/add.js', jos testattava tiedosto sijaitsee test-kansiossa
const src = './src/add.js';
const fullPath = path.join(process.cwd(), src);
const fileExists = fs.existsSync(fullPath);

describe('add() AI-GENERATED TESTS', function () {
  let add;

  before(async function () {
    if (!fileExists) {
      this.skip();
    }

    const module = await import(pathToFileURL(fullPath).href);
    add = module.default;
  });

  describe('Standard numeric addition', function () {
    it('TC1: should add two positive integers', function () {
      expect(add(6, 4)).to.equal(10);
    });

    it('TC2: should add two negative integers', function () {
      expect(add(-6, -4)).to.equal(-10);
    });

    it('TC3: should add a positive and a negative integer', function () {
      expect(add(6, -4)).to.equal(2);
      expect(add(-6, 4)).to.equal(-2);
    });

    it('TC4: should handle zero as either or both arguments', function () {
      expect(add(0, 5)).to.equal(5);
      expect(add(5, 0)).to.equal(5);
      expect(add(0, 0)).to.equal(0);
    });

    it('TC5: should add floating-point numbers accurately', function () {
      expect(add(0.1, 0.2)).to.be.closeTo(0.3, 0.00001);
      expect(add(-1.5, 2.25)).to.equal(0.75);
    });
  });

  describe('Special numeric values (IEEE 754)', function () {
    it('TC6: should return NaN when either or both arguments are NaN', function () {
      expect(add(NaN, 5)).to.be.NaN;
      expect(add(5, NaN)).to.be.NaN;
      expect(add(NaN, NaN)).to.be.NaN;
    });

    it('TC7: should handle Infinity and -Infinity', function () {
      expect(add(Infinity, 1)).to.equal(Infinity);
      expect(add(-Infinity, 1)).to.equal(-Infinity);
      expect(add(Infinity, -Infinity)).to.be.NaN;
    });

    it('TC8: should handle very large safe integers', function () {
      expect(add(Number.MAX_SAFE_INTEGER, 0)).to.equal(Number.MAX_SAFE_INTEGER);
    });
  });

  describe('Smoke tests for missing values', function () {
    it('TC9: should handle undefined arguments according to implementation', function () {
      expect(add(undefined, 5)).to.equal(5);
      expect(add(5, undefined)).to.equal(5);
      expect(add(undefined, undefined)).to.equal(0);
    });

    it('TC10: should handle null arguments as 0', function () {
      expect(add(null, 5)).to.equal(5);
      expect(add(5, null)).to.equal(5);
    });
  });
});