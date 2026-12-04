import { expect } from 'chai';
import add from '../src/add.js';

describe('add', () => {
    // Human made test cases
    it('should add two positive numbers', () => {
        expect(add(6, 4)).to.equal(10);
    });

    it('should add two negative numbers', () => {
        expect(add(-6, -4)).to.equal(-10);
    });

    it('should add positive and negative numbers', () => {
        expect(add(6, -4)).to.equal(2);
    });

    it('should add zero and a positive number', () => {
    expect(add(0, 5)).to.equal(5);
    });

    it('should add zero and a negative number', () => {
        expect(add(0, -5)).to.equal(-5);
    });

    it('should add two zeros', () => {
        expect(add(0, 0)).to.equal(0);
    });

    it('should add decimal numbers', () => {
        expect(add(1.5, 2.5)).to.equal(4);
    });

    it('should add a positive and negative decimal', () => {
        expect(add(2.75, -1.25)).to.equal(1.5);
    });

    it('should add very large numbers', () => {
        expect(add(1000000000, 2000000000)).to.equal(3000000000);
    });

    it('should add very small decimal numbers', () => {
        expect(add(0.0001, 0.0002)).to.equal(0.0003);
    });

    it('should add a large positive and large negative number', () => {
        expect(add(1000000, -1000000)).to.equal(0);
    });

    //AI generated test cases
    it('should return the other value when adding zero', () => {
    expect(add(123456, 0)).to.equal(123456);
    });

    it('should handle negative zero', () => {
        expect(add(-0, 5)).to.equal(5);
    });

    it('should add maximum safe integers', () => {
        expect(add(Number.MAX_SAFE_INTEGER, 0))
            .to.equal(Number.MAX_SAFE_INTEGER);
    });

    it('should handle Infinity', () => {
    expect(add(Infinity, 1)).to.equal(Infinity);
    });

    it('should handle negative Infinity', () => {
        expect(add(-Infinity, 1)).to.equal(-Infinity);
    });

    it('should return NaN when adding Infinity and -Infinity', () => {
        expect(Number.isNaN(add(Infinity, -Infinity))).to.equal(true);
    });

    it('should return NaN when first argument is NaN', () => {
    expect(Number.isNaN(add(NaN, 5))).to.equal(true);
    });

    it('should return NaN when second argument is NaN', () => {
        expect(Number.isNaN(add(5, NaN))).to.equal(true);
    });
    
    it('should add numeric strings', () => {
        expect(add('6', '4')).to.equal(10);
    });

    it('should add a number and numeric string', () => {
        expect(add(6, '4')).to.equal(10);
    });
});

