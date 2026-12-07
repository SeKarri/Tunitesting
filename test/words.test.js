import { expect } from 'chai';
import words from '../src/words.js';

describe('words', () => {
    // Human made test cases
    it('splits sentence into words', () => {
        expect(words('hello world'))
            .to.deep.equal(['hello', 'world']);
    });

    it('splits sentence with punctuation', () => {
        expect(words('hello, world!'))
            .to.deep.equal(['hello', 'world']);
    });

    it('splits multiple words', () => {
        expect(words('one two three four'))
            .to.deep.equal(['one', 'two', 'three', 'four']);
    });

    it('handles empty string', () => {
        expect(words(''))
            .to.deep.equal([]);
    });

    it('handles string containing only spaces', () => {
        expect(words('     '))
            .to.deep.equal([]);
    });

    it('separates words and numbers', () => {
        expect(words('test123 hello456'))
            .to.deep.equal(['test', '123', 'hello', '456']);
    });

    it('extracts pure numeric values', () => {
        expect(words('123 456 789'))
            .to.deep.equal(['123', '456', '789']);
    });

    it('handles very long text', () => {
        const text = Array(1000).fill('hello').join(' ');
        expect(words(text)).to.have.lengthOf(1000);
    });


    //AI generated test cases
    it('handles Finnish characters', () => {
        expect(words('äiti käy töissä'))
            .to.deep.equal(['äiti', 'käy', 'töissä']);
    });

    it('handles mixed Unicode and ASCII text', () => {
        expect(words('hello ääkköset world'))
            .to.deep.equal(['hello', 'ääkköset', 'world']);
    });

    it('supports custom regular expression', () => {
        expect(
            words(
                'fred, barney, & pebbles',
                /[^, ]+/g
            )
        ).to.deep.equal(['fred', 'barney', '&', 'pebbles']);
    });

    it('returns empty array when regex finds no matches', () => {
        expect(
            words('hello world', /\d+/g)
        ).to.deep.equal([]);
    });

});