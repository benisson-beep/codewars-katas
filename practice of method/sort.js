function removeSmallest(numbers) {
  let newNum = numbers.sort((a,b)=>b-a)
      newNum.pop();    
  
  return newNum;
}
console.log(removeSmallest([1, 2, 3, 4, 5]))