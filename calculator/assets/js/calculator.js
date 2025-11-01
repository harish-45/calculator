let input = document.querySelector("input");
let buttons = document.querySelectorAll("button");
let equalBtn = document.querySelector(".equalbtn")
buttons = Array.from(buttons);
let str = "";

// callbackfunction for calculation of percentage
let fun = () => {
   let i = 0;
      while (i < str.length) {
        if (str[i] == "%") {
          a = str.split("%");
          str = `${a[0]}/100*${a[1]}`;
          break;
        }
        i++;
      }
}

// add event listener for each ele of buttons array
buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    btnTyp = e.target.innerText;
    if (btnTyp == "=") {
      // event listener for equal button in special condition
      // fun() a callbackfunction as a event handler
      equalBtn.addEventListener('click', fun());
      
      str = eval(str);
    } else if (btnTyp == "AC") {
      str = "";
    } else if (btnTyp == "Del") {
      str = str.slice(0, -1);
    } else {
      str += btnTyp;
    }

    input.value = str;
  });
});
