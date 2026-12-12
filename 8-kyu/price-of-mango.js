// Kata: Price of Mangoes (8 kyu)
// Topic: Math / Fundamentals
// Link: https://www.codewars.com/kata/57a77726bb9944d000000c06

function mango(quantity, price) {
  return price * (quantity - Math.floor(quantity / 3));
}