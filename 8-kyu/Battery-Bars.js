/*Your phone shows its battery as a row of 5 bars. Each full bar represents 20% of charge. A bar only lights up when its whole 20% is reached.

Write a function battery_bars(percent) that returns the battery as a string: # for a lit bar, . for an empty one, all wrapped in square brackets.

Examples
battery_bars(100)  # => "[#####]"
battery_bars(70)   # => "[###..]"
battery_bars(20)   # => "[#....]"
battery_bars(19)   # => "[.....]"
battery_bars(0)    # => "[.....]"*/

function batteryBars(percent) {
  if(percent <= 19){
    return "[.....]" 
  }else if(percent >19 && percent <=39){
    return "[#....]"
  }else if(percent >39 && percent <=59){
    return "[##...]"
  }else if(percent >59 && percent <=79){
    return "[###..]"
  }else if(percent >79 && percent <=99){
    return "[####.]"
  }else if(percent ===100)
  {
    return "[#####]"}
}
  console.log(batteryBars(99))

