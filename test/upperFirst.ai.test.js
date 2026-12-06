
import { expect } from 'chai'
import upperFirst from '../src/upperFirst.js'

describe('upperFirst - first character capitalization tests using library dependencies. These are AI assisted test cases', () => {
    it('TC1: Should convert the first lowercase character to uppercase', () => {
        const result = upperFirst('fred')

        expect(result).to.equal('Fred')
    })

    it('TC2: Should preserve an already uppercase first character', () => {
        const result = upperFirst('FRED')

        expect(result).to.equal('FRED')
    })

    it('TC3: Should convert the first character of a mixed-case string', () => {
        const result = upperFirst('fReD')

        expect(result).to.equal('FReD')
    })

    it('TC4: Should return an empty string for empty input', () => {
        const result = upperFirst('')

        expect(result).to.equal('')
    })

    it('TC5: Should capitalize a single lowercase character', () => {
        const result = upperFirst('a')

        expect(result).to.equal('A')
    })

    it('TC6: Should preserve the case of the remaining characters', () => {
        const result = upperFirst('hello WORLD')

        expect(result).to.equal('Hello WORLD')
    })
})
