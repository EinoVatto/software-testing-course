
import { expect } from 'chai'
import eq from '../src/eq.js'

describe('eq - isolated equality comparison unit tests', () => {
    it('TC1: Should return true for identical strings', () => {
        const result = eq('a', 'a')

        expect(result).to.equal(true)
    })

    it('TC2: Should return false for different strings', () => {
        const result = eq('a', 'b')

        expect(result).to.equal(false)
    })

    it('TC3: Should return true for identical numbers', () => {
        const result = eq(5, 5)

        expect(result).to.equal(true)
    })

    it('TC4: Should return false for different numbers', () => {
        const result = eq(5, 4)

        expect(result).to.equal(false)
    })

    it('TC5: Should return false for values of different types', () => {
        const result = eq('5', 5)

        expect(result).to.equal(false)
    })

    it('TC6: Should return true when comparing NaN with NaN', () => {
        const result = eq(NaN, NaN)

        expect(result).to.equal(true)
    })

    it('TC7: Should return true when comparing positive and negative zero', () => {
        const result = eq(+0, -0)

        expect(result).to.equal(true)
    })

    it('TC8: Should return true for the same object reference', () => {
        const object = { a: 1 }

        const result = eq(object, object)

        expect(result).to.equal(true)
    })

    it('TC9: Should return false for different objects with identical properties', () => {
        const object = { a: 1 }
        const other = { a: 1 }

        const result = eq(object, other)

        expect(result).to.equal(false)
    })
})
