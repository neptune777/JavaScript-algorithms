import { expect, test } from 'vitest'
import { dfForest } from './dfmetsa'


test('dfForest returns expected adjacency function', () => {
    const A = (u) => {
        const neighbors = {
            a: ['f'],
            b: ['c'],
            c: ['b'],
            d: ['e', 'a'],
            e: ['d'],
            f: ['d', 'e', 'c', 'b']
        };
        return neighbors[u] ?? [];
    };
    const V = ['a', 'b', 'c', 'd', 'e', 'f']
    const { jnum } = dfForest(V, A, 'f')
    expect({ ...jnum }).toEqual({ f: 1, b: 6, c: 5, d: 2, e: 3, a: 4 })
})