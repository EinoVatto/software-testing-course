import { expect } from 'chai'
import get from '../src/get.js'

describe('get - property access and nested path tests using library dependencies', () => {
    it('TC1: Should get a nested value using a string path', () => {
        const object = { a: [{ b: { c: 3 } }] }

        const result = get(object, 'a[0].b.c')

        expect(result).to.equal(3)
    })

    it('TC2: Should get a nested value using an array path', () => {
        const object = { a: [{ b: { c: 3 } }] }

        const result = get(object, ['a', '0', 'b', 'c'])

        expect(result).to.equal(3)
    })

    it('TC3: Should return default value for missing path', () => {
        const object = { a: 1 }

        const result = get(object, 'b', 'default')

        expect(result).to.equal('default')
    })

    it('TC4: Should return default value for undefined object', () => {
        const result = get(undefined, 'a', 'default')

        expect(result).to.equal('default')
    })

    it('TC5: Should return default value for null object', () => {
        const result = get(null, 'a', 'default')

        expect(result).to.equal('default')
    })

    it('TC6: Should return undefined if no default value is supplied', () => {
        const object = { a: 1 }

        const result = get(object, 'b')

        expect(result).to.be.undefined
    })

    it('TC7: Should return null when resolved value is null', () => {
        const object = { a: null }

        const result = get(object, 'a', 'default')

        expect(result).to.equal(null)
    })

    it('TC8: Should return false when resolved value is false', () => {
        const object = { a: false }

        const result = get(object, 'a', 'default')

        expect(result).to.equal(false)
    })

    it('TC9: Should return zero when resolved value is zero', () => {
        const object = { a: 0 }

        const result = get(object, 'a', 'default')

        expect(result).to.equal(0)
    })

    it('TC10: Should return empty string when resolved value is empty string', () => {
        const object = { a: '' }

        const result = get(object, 'a', 'default')

        expect(result).to.equal('')
    })
})