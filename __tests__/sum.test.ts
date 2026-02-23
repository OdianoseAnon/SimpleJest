import { sum } from "../helpers/sum";

describe("the sum function", () => {
    test("two plus two is four", () => {
        expect(sum([2,2])).toBe(4)
    });

    test("negative eight plus four is negative four", () => {
        expect(sum([-8,4])).toBe(-4)
    });
    
    test("two plus two plus negative four is zero", () => {
        expect(sum([2,2,-4])).toBe(0)
    });
});