
import { expect } from 'chai'
import capitalize from '../src/capitalize.js'

describe('capitalize - first character capitalization tests using library dependencies', () => {
    it('TC1: Should capitalize an uppercase word', () => {
        const result = capitalize('FRED')

        expect(result).to.equal('Fred')
    })

    it('TC2: Should capitalize a lowercase word', () => {
        const result = capitalize('fred')

        expect(result).to.equal('Fred')
    })

    it('TC3: Should normalize mixed-case input', () => {
        const result = capitalize('fReD')

        expect(result).to.equal('Fred')
    })

    it('TC4: Should capitalize a sentence and lowercase the remaining characters', () => {
        const result = capitalize('HELLO WORLD')

        expect(result).to.equal('Hello world')
    })

    it('TC5: Should return an empty string for empty input', () => {
        const result = capitalize('')

        expect(result).to.equal('')
    })

    it('TC6: Should capitalize a single lowercase character', () => {
        const result = capitalize('a')

        expect(result).to.equal('A')
    })

    it('TC7: Should capitalize a single uppercase character', () => {
        const result = capitalize('A')

        expect(result).to.equal('A')
    })
})
