import { expect } from 'chai';
import toInteger from '../src/toInteger.js';

describe('toInteger', () => {
    // Human generated test cases
    it('converts decimal to integer', () => {
        expect(toInteger(3.9)).to.equal(3);
    });

    it('converts negative decimal to integer', () => {
        expect(toInteger(-3.9)).to.equal(-3);
    });

    it('returns integer', () => {
        expect(toInteger(42)).to.equal(42);
    });

    it('returns zero', () => {
        expect(toInteger(0)).to.equal(0);
    });

    it('converts very small decimal to zero', () => {
        expect(toInteger(0.000000001)).to.equal(0);
    });

    it('converts decimal close to integer to integer', () => {
        expect(toInteger(3.9999999999999999999999999)).to.equal(3);
    });

    it('converts Number.MIN_VALUE to zero', () => {
        expect(toInteger(Number.MIN_VALUE)).to.equal(0);
    });

    //AI generated test cases
    it('converts decimal string to integer', () => {
        expect(toInteger('3.9')).to.equal(3);
    });

    it('converts integer string to integer', () => {
        expect(toInteger('42')).to.equal(42);
    });

    it('returns zero for null', () => {
        expect(toInteger(null)).to.equal(0);
    });

    it('returns zero for false', () => {
        expect(toInteger(false)).to.equal(0);
    });

    it('converts Infinity to finite integer', () => {
        expect(Number.isFinite(toInteger(Infinity))).to.equal(true);
    });

    it('converts negative Infinity to finite integer', () => {
        expect(Number.isFinite(toInteger(-Infinity))).to.equal(true);
    });

});