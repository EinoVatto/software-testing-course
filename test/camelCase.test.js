
import { expect } from 'chai'
import camelCase from '../src/camelCase.js'

describe('camelCase - string conversion tests using library dependencies', () => {
    it('TC1: Should convert space-separated words to camel case', () => {
        const result = camelCase('Foo Bar')

        expect(result).to.equal('fooBar')
    })

    it('TC2: Should convert kebab-case to camel case', () => {
        const result = camelCase('--foo-bar--')

        expect(result).to.equal('fooBar')
    })

    it('TC3: Should convert snake_case to camel case', () => {
        const result = camelCase('__FOO_BAR__')

        expect(result).to.equal('fooBar')
    })

    it('TC4: Should convert uppercase words to camel case', () => {
        const result = camelCase('HELLO WORLD')

        expect(result).to.equal('helloWorld')
    })

    it('TC5: Should remove straight apostrophes', () => {
        const result = camelCase("don't stop")

        expect(result).to.equal('dontStop')
    })

    it('TC6: Should remove curly apostrophes', () => {
        const result = camelCase('don’t stop')

        expect(result).to.equal('dontStop')
    })

    it('TC7: Should return an empty string for empty input', () => {
        const result = camelCase('')

        expect(result).to.equal('')
    })
})
