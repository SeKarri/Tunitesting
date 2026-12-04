import { expect } from 'chai';
import toNumber from '../src/toNumber.js';

describe('toNumber', () => {
    // Human made test cases
    it('converts string to number', () => {
        expect(toNumber('42')).to.equal(42);
    });

    it('returns number unchanged', () => {
        expect(toNumber(42)).to.equal(42);
    });

    it('converts decimal string', () => {
        expect(toNumber('3.14')).to.equal(3.14);
    });

    it('trims whitespace before conversion', () => {
        expect(toNumber('   42   ')).to.equal(42);
    });

    it('converts boolean true', () => {
        expect(toNumber(true)).to.equal(1);
    });

    it('converts boolean false', () => {
        expect(toNumber(false)).to.equal(0);
    });

    it('converts null to zero', () => {
        expect(toNumber(null)).to.equal(0);
    });

    it('returns Infinity unchanged', () => {
        expect(toNumber(Infinity)).to.equal(Infinity);
    });

    // AI generated test cases
    it('converts object using valueOf', () => {
        const obj = {
            valueOf() {
                return 123;
            }
        };
        expect(toNumber(obj)).to.equal(123);
    });

    it('converts numeric array', () => {
        expect(toNumber([123])).to.equal(123);
    });

    it('returns NaN for non-numeric string', () => {
        expect(Number.isNaN(toNumber('hello'))).to.equal(true);
    });

    it('converts binary string', () => {
        expect(toNumber('0b1010')).to.equal(10);
    });

    it('converts octal string', () => {
        expect(toNumber('0o12')).to.equal(10);
    });

    it('returns NaN for invalid hexadecimal string', () => {
        expect(Number.isNaN(toNumber('-0x1f'))).to.equal(true);
    });

    it('returns NaN for symbol', () => {
        expect(Number.isNaN(toNumber(Symbol('x')))).to.equal(true);
    });
});