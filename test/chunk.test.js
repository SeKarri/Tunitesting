import { expect } from 'chai';
import chunk from '../src/chunk.js';

describe('chunk', () => {
    // Human made test cases
    it('splits array into chunks of size 2', () => {
        expect(chunk(['a', 'b', 'c', 'd'], 2))
            .to.deep.equal([['a', 'b'], ['c', 'd']]);
    });

    it('splits array into chunks of size 3', () => {
        expect(chunk(['a', 'b', 'c', 'd'], 3))
            .to.deep.equal([['a', 'b', 'c'], ['d']]);
    });

    it('returns whole array when chunk size exceeds array length', () => {
        expect(chunk(['a', 'b', 'c'], 10))
            .to.deep.equal([['a', 'b', 'c']]);
    });

    it('returns individual elements when chunk size is 1', () => {
        expect(chunk(['a', 'b', 'c'], 1))
            .to.deep.equal([['a'], ['b'], ['c']]);
    });

    it('returns empty array for empty input array', () => {
        expect(chunk([], 2))
            .to.deep.equal([]);
    });

    it('returns empty array when input is null', () => {
        expect(chunk(null, 2))
            .to.deep.equal([]);
    });

    it('returns empty array when size is 0', () => {
        expect(chunk(['a', 'b', 'c'], 0))
            .to.deep.equal([]);
    });


    // AI generated test cases
    it('converts decimal size to integer', () => {
        expect(chunk(['a', 'b', 'c', 'd'], 2.9))
            .to.deep.equal([['a', 'b'], ['c', 'd']]);
    });

    it('handles numeric string size', () => {
        expect(chunk(['a', 'b', 'c', 'd'], '2'))
            .to.deep.equal([['a', 'b'], ['c', 'd']]);
    });

    it('handles array with numbers', () => {
        expect(chunk([1, 2, 3, 4, 5], 2))
            .to.deep.equal([[1, 2], [3, 4], [5]]);
    });

    it('handles single-element array', () => {
        expect(chunk(['a'], 2))
            .to.deep.equal([['a']]);
    });

    it('returns empty array when size is negative', () => {
        expect(chunk(['a', 'b', 'c'], -2))
            .to.deep.equal([]);
    });

});