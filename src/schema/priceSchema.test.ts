import { Schema } from 'effect'
import { SchemaError } from 'effect/Schema'

import { priceSchema } from './priceSchema'

const decode = Schema.decodeUnknownSync(priceSchema)
const encode = Schema.encodeUnknownSync(priceSchema)

describe('priceSchema', () => {
    describe('Decoding', () => {
        it.each([
            [1, 1],
            [0.1, 0.1],
            ['1', 1],
            ['0.1', 0.1],
            ['12.91999999999199999999999', 12.91999999999199999999999],
            ['  7.25  ', 7.25]
        ])('Parses %j to %j', (input, expected) => {
            expect(decode(input)).toBe(expected)
        })

        it.each(['-1', -1, '-0.1', -0.1])(
            'Rejects negative value %j',
            (input) => {
                expect(() => decode(input)).toThrow(SchemaError)
            }
        )

        it.each(['1e2'])('Rejects scientic notation %j', (input) => {
            expect(() => decode(input)).toThrow(SchemaError)
        })

        it.each(['0x10', '0b11'])(
            'Rejects non-base-10 numeric string %j',
            (input) => expect(() => decode(input)).toThrow(SchemaError)
        )

        it.each(['1,000'])('Rejects comma-separated number %j', (input) => {
            expect(() => decode(input)).toThrow(SchemaError)
        })

        it.each([' ', '', 'abc'])('Rejects non-numeric string %j', (input) => {
            expect(() => decode(input)).toThrow(SchemaError)
        })

        it.each(['NaN', NaN, 'Infinity', Infinity, '-Infinity', -Infinity])(
            'Rejects special numeric constant %j',
            (input) => {
                expect(() => decode(input)).toThrow(SchemaError)
            }
        )

        it.each([
            '1.',
            '.1',

            '01',
            '01.1',

            '1abc',
            '1.1abc',
            '1.abc',
            '.1abc',
            '1.2.3'
        ])('Rejects malformed input %j', (input) => {
            expect(() => decode(input)).toThrow(SchemaError)
        })

        it('Rejects null', () =>
            expect(() => decode(null)).toThrow(SchemaError))

        it('Rejects undefined', () =>
            expect(() => decode(undefined)).toThrow(SchemaError))
    })

    describe('Encoding', () => {
        it('Forbidden', () => {
            expect(() => encode(1.1)).toThrow(SchemaError)
        })
    })
})
