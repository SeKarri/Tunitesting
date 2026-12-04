import { expect } from 'chai';
import upperFirst from '../src/upperFirst.js';

describe('upperFirst', () => {
    // Human made test cases
    it('capitalizes first letter', () => {
        expect(upperFirst('hello')).to.equal('Hello');
    });

    it('leaves already capitalized word unchanged', () => {
        expect(upperFirst('Hello')).to.equal('Hello');
    });

    it('leaves all-uppercase word unchanged', () => {
        expect(upperFirst('HELLO')).to.equal('HELLO');
    });

    it('capitalizes a single character', () => {
        expect(upperFirst('a')).to.equal('A');
    });

    it('returns empty string unchanged', () => {
        expect(upperFirst('')).to.equal('');
    });

    it('does not modify following characters', () => {
        expect(upperFirst('hELLO')).to.equal('HELLO');
    });

    it('handles numeric strings', () => {
        expect(upperFirst('123abc')).to.equal('123abc');
    });

    it('handles strings starting with special characters', () => {
        expect(upperFirst('!hello')).to.equal('!hello');
    });

    it('capitalizes first character of sentence', () => {
        expect(upperFirst('hello world')).to.equal('Hello world');
    });

    // AI generated test cases
    it('handles whitespace at beginning of string', () => {
        expect(upperFirst(' hello')).to.equal(' hello');
    });

    it('handles unicode characters', () => {
        expect(upperFirst('äiti')).to.equal('Äiti');
    });

});