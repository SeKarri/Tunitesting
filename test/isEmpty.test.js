import { expect } from 'chai';
import isEmpty from '../src/isEmpty.js';

describe('isEmpty', () => {
    // Human made test cases
    it('returns true for empty array', () => {
        expect(isEmpty([])).to.equal(true);
    });

    it('returns false for non-empty array', () => {
        expect(isEmpty([1, 2, 3])).to.equal(false);
    });

    it('returns true for null', () => {
        expect(isEmpty(null)).to.equal(true);
    });

    it('returns true for undefined', () => {
        expect(isEmpty(undefined)).to.equal(true);
    });

    it('returns true for empty string', () => {
        expect(isEmpty('')).to.equal(true);
    });

    it('returns false for non-empty string', () => {
        expect(isEmpty('hello')).to.equal(false);
    });

    it('returns true for empty object', () => {
        expect(isEmpty({})).to.equal(true);
    });

    it('returns false for object with properties', () => {
        expect(isEmpty({ name: 'Karri' })).to.equal(false);
    });

    it('returns true for empty Map', () => {
        expect(isEmpty(new Map())).to.equal(true);
    });

    it('returns false for non-empty Map', () => {
        const map = new Map();
        map.set('key', 'value');
        expect(isEmpty(map)).to.equal(false);
    });

    it('returns true for empty Set', () => {
        expect(isEmpty(new Set())).to.equal(true);
    });

    it('returns false for non-empty Set', () => {
        expect(isEmpty(new Set([1]))).to.equal(false);
    });

    it('returns true for number', () => {
        expect(isEmpty(123)).to.equal(true);
    });

    it('returns true for max number', () => {
        expect(isEmpty(Number.MAX_VALUE)).to.equal(true);
    });

    it('returns true for min number', () => {
        expect(isEmpty(Number.MIN_VALUE)).to.equal(true);
    });

    it('returns true for boolean true', () => {
        expect(isEmpty(true)).to.equal(true);
    });

    it('returns true for boolean false', () => {
        expect(isEmpty(false)).to.equal(true);
    });

    // AI generated test cases
    it('returns false for array containing an empty string', () => {
    expect(isEmpty([''])).to.equal(false);
    });

    it('returns false for object with null property', () => {
        expect(isEmpty({ value: null })).to.equal(false);
    });

    it('returns false for object with undefined property', () => {
        expect(isEmpty({ value: undefined })).to.equal(false);
    });
});