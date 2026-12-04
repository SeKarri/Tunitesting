import { expect } from 'chai';
import slice from '../src/slice.js';

describe('slice', () => {
    // Human made test cases
    it('returns selected portion of array', () => {
        expect(slice([1, 2, 3, 4], 1, 3))
            .to.deep.equal([2, 3]);
    });

    it('returns elements from start index to end of array', () => {
        expect(slice([1, 2, 3, 4], 2))
            .to.deep.equal([3, 4]);
    });

    it('returns a copy when no indexes are provided', () => {
        expect(slice([1, 2, 3, 4]))
            .to.deep.equal([1, 2, 3, 4]);
    });

    it('returns empty array for empty input', () => {
        expect(slice([], 0, 2))
            .to.deep.equal([]);
    });

    it('returns empty array for null input', () => {
        expect(slice(null, 0, 2))
            .to.deep.equal([]);
    });

    it('supports negative start index', () => {
        expect(slice([1, 2, 3, 4], -2))
            .to.deep.equal([3, 4]);
    });

    it('supports negative end index', () => {
        expect(slice([1, 2, 3, 4], 0, -1))
            .to.deep.equal([1, 2, 3]);
    });

    it('handles single element array', () => {
        expect(slice([42], 0, 1))
            .to.deep.equal([42]);
    });

    it('slices string arrays', () => {
        expect(slice(['a', 'b', 'c', 'd'], 1, 3))
            .to.deep.equal(['b', 'c']);
    });

    //AI generated test cases
    it('supports negative start and end index', () => {
        expect(slice([1, 2, 3, 4, 5], -4, -1))
            .to.deep.equal([2, 3, 4]);
    });

    it('returns empty array when start is greater than end', () => {
        expect(slice([1, 2, 3, 4], 3, 1))
            .to.deep.equal([]);
    });

    it('returns whole array when end exceeds length', () => {
        expect(slice([1, 2, 3, 4], 1, 100))
            .to.deep.equal([2, 3, 4]);
    });
});