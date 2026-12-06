import { expect } from 'chai'
import upperFirst from '../src/upperFirst.js'

describe('upperFirst - Phase 1 planned test cases', () => {
    it('TC1: Should convert the first lowercase character to uppercase', () => {
        const result = upperFirst('test')

        expect(result).to.equal('Test')
    })

    it('TC2: Should preserve an uppercase string', () => {
        const result = upperFirst('TEST')

        expect(result).to.equal('TEST')
    })

    it('TC3: Should convert the first lowercase character in a mixed-case string', () => {
        const result = upperFirst('tEST')

        expect(result).to.equal('TEST')
    })

    it('TC4: Should preserve the first uppercase character in a mixed-case string', () => {
        const result = upperFirst('Test')

        expect(result).to.equal('Test')
    })

    it('TC5: Should handle NaN input as planned', () => {
        const result = upperFirst(NaN)

        expect(result).to.equal('')
    })

    it('TC6: Should handle an empty string', () => {
        const result = upperFirst('')

        expect(result).to.equal('')
    })

    it('TC7: Should throw a TypeError for numerical input', () => {
        expect(() => upperFirst(8)).to.throw(TypeError)
    })
})
