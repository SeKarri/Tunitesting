import { expect } from 'chai';
import filter from '../src/filter.js';

describe('filter', () => {
    // Human made test cases
    it('returns only active users', () => {
        const users = [
            { user: 'barney', active: true },
            { user: 'fred', active: false }
        ];

        const result = filter(users, ({ active }) => active);

        expect(result).to.deep.equal([
            { user: 'barney', active: true }
        ]);
    });

    it('returns all matching numbers', () => {
        expect(
            filter([1, 2, 3, 4, 5], n => n > 2)
        ).to.deep.equal([3, 4, 5]);
    });

    it('returns even numbers', () => {
        expect(
            filter([1, 2, 3, 4, 5, 6], n => n % 2 === 0)
        ).to.deep.equal([2, 4, 6]);
    });

    it('returns all elements when predicate is always true', () => {
        expect(
            filter([1, 2, 3], () => true)
        ).to.deep.equal([1, 2, 3]);
    });

    it('returns empty array when predicate is always false', () => {
        expect(
            filter([1, 2, 3], () => false)
        ).to.deep.equal([]);
    });

    it('returns empty array for empty input array', () => {
        expect(
            filter([], x => x)
        ).to.deep.equal([]);
    });

    it('returns empty array when input is null', () => {
        expect(
            filter(null, () => true)
        ).to.deep.equal([]);
    });

    it('uses index parameter in predicate', () => {
        expect(
            filter(['a', 'b', 'c'], (value, index) => index > 0)
        ).to.deep.equal(['b', 'c']);
    });

    it('uses array parameter in predicate', () => {
        expect(
            filter([1, 2, 3], (value, index, array) => value === array[2])
        ).to.deep.equal([3]);
    });

    it('filters strings by length', () => {
        expect(
            filter(['cat', 'elephant', 'dog'], word => word.length > 3)
        ).to.deep.equal(['elephant']);
    });

    it('returns all strings when predicate is always true', () => {
    expect(
        filter(['a', 'b', 'c'],
            () => true)
    ).to.deep.equal(['a', 'b', 'c']);
    });

    it('returns no strings when predicate is always false', () => {
    expect(
        filter(['a', 'b', 'c'],
            () => false)
    ).to.deep.equal([]);
    });

    it('filters strings by exact match', () => {
    expect(
        filter(['hello', 'world', 'what', 'okay'],
            word => word === 'hello')
    ).to.deep.equal(['hello']);
    });

    //AI generated test cases
    it('filters empty strings', () => {
    expect(
        filter(['', 'hello', '', 'world'],
            word => word === '')
    ).to.deep.equal(['', '']);
    });

    it('filters uppercase words', () => {
    expect(
        filter(['HELLO', 'world', 'TEST', 'code'],
            word => word === word.toUpperCase())
    ).to.deep.equal(['HELLO', 'TEST']);
    });

    it('filters words containing a specific character', () => {
    expect(
        filter(['cat', 'dog', 'bird', 'cow'],
            word => word.includes('o'))
    ).to.deep.equal(['dog', 'cow']);
    });

    it('filters words longer than 3 characters', () => {
    expect(
        filter(['cat', 'elephant', 'dog', 'mouse'],
            word => word.length > 3)
    ).to.deep.equal(['elephant', 'mouse']);
    });

    it('filters even numbers from a large array', () => {
    const numbers = Array.from({ length: 1000 }, (_, i) => i + 1);

    const result = filter(numbers, n => n % 2 === 0);

    expect(result).to.have.lengthOf(500);
    expect(result[0]).to.equal(2);
    expect(result[result.length - 1]).to.equal(1000);
    });

});