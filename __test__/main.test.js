const {sumArray, countWords, findMax, isDivisible} = require('../js/functions');

describe ('test for homework', () => {

    it ('should sum the array', () => {
        expect(sumArray([0, 1, 2, 3])).toBe(6)
    });

    it('should return the number of words in the string', () => {
        expect(countWords('hola     como estas ')).toEqual(3)
    });

    it('should return the largest number in the array', () => {
        expect(findMax([10, 10, 10, 10])).toEqual(10)
    });

    it('should check if a number is divisible by another', () => {
        expect(isDivisible(10, 2)).toBe(true)
    })

})