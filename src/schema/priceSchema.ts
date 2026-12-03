import { Schema, SchemaGetter } from 'effect'

const priceSchema = Schema.Union([
    Schema.Finite,
    Schema.Trim.check(Schema.isPattern(/^(?:0|[1-9][0-9]*)(?:\.[0-9]+)?$/))
]).pipe(
    Schema.decodeTo(Schema.Finite.check(Schema.isGreaterThan(0)), {
        decode: SchemaGetter.transform((input) => Number(input)),
        encode: SchemaGetter.forbidden(() => 'Encoding is forbidden')
    })
)

export { priceSchema }
