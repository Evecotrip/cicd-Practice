import { Calculator } from '../calculator.js';
describe('Calculator', () => {
  const calc = new Calculator();

  test('should add two numbers correctly', () => {
    expect(calc.add(2, 3)).toBe(5);
  });

  test('should subtract two numbers correctly', () => {
    expect(calc.subtract(5, 2)).toBe(3);
  });
  
  test('should multiply two numbers correctly', () => {
    expect(calc.multiply(3, 4)).toBe(12);
  });

  test('should divide two numbers correctly', () => {
    expect(calc.divide(10, 2)).toBe(5);
  });

  test('should throw error when dividing by zero', () => {
    expect(() => calc.divide(5, 0)).toThrow('Cannot divide by zero');
  });
});
