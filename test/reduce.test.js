import { expect } from 'chai';
import reduce from '../src/reduce.js';

describe('reduce', () => {
    //Human made test cases
    it('sums values in array', () => {
        expect(
            reduce([1, 2, 3], (sum, n) => sum + n, 0)
        ).to.equal(6);
    });

    it('uses first element as accumulator when omitted', () => {
        expect(
            reduce([1, 2, 3], (sum, n) => sum + n)
        ).to.equal(6);
    });

    it('returns accumulator for empty object', () => {
    expect(
        reduce({}, (sum, n) => sum + n, 100)
    ).to.equal(100);
    });

    it('multiplies values in array', () => {
        expect(
            reduce([2, 3, 4], (result, n) => result * n, 1)
        ).to.equal(24);
    });

    it('returns accumulator for empty array', () => {
        expect(
            reduce([], (sum, n) => sum + n, 100)
        ).to.equal(100);
    });

    it('concatenates strings', () => {
        expect(
            reduce(['a', 'b', 'c'], (result, char) => result + char, '')
        ).to.equal('abc');
    });

    it('reduces object values to a sum', () => {
        const object = {
            a: 1,
            b: 2,
            c: 3
        };

        expect(
            reduce(object, (sum, value) => sum + value, 0)
        ).to.equal(6);
    });

    it('groups object keys by value', () => {
        const object = {
            a: 1,
            b: 2,
            c: 1
        };

        const result = reduce(
            object,
            (acc, value, key) => {
                (acc[value] || (acc[value] = [])).push(key);
                return acc;
            },
            {}
        );

        expect(result).to.deep.equal({
            1: ['a', 'c'],
            2: ['b']
        });
    });

    //AI generated test cases
    it('reduces large array correctly', () => {
        const numbers = Array.from({ length: 1000 }, (_, i) => i + 1);

        expect(
            reduce(numbers, (sum, n) => sum + n, 0)
        ).to.equal(500500);
    });

    it('finds maximum value in array', () => {
        expect(
            reduce([4, 10, 7, 2], (max, n) => Math.max(max, n))
        ).to.equal(10);
    });

    it('counts total characters in string array', () => {
        expect(
            reduce(
                ['hello', 'world', 'test'],
                (count, str) => count + str.length,
                0
            )
        ).to.equal(14);
    });

    it('returns the only element in a single-item array', () => {
    expect(
        reduce([42], (sum, n) => sum + n)
    ).to.equal(42);
    });

});