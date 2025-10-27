 function press(value) {
      document.getElementById('result').value += value;
    }

    function calculate() {
      let display = document.getElementById('result');
      display.value = eval(display.value);
    }

    function clearDisplay() {
      document.getElementById('result').value = '';
    }