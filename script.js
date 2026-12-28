const display = document.getElementById("content");
const eq = document.getElementById("equal");
const button = document.querySelectorAll("button");

button.forEach((item) => {
  item.addEventListener("click", () => {
    if (item.textContent === "=") {
      display.value = eval(display.value);
    } else if (item.id == "backspace") {
      display.value = display.value.slice(0, -1) || "0";
    } else {
      if (display.value === "0") {
        display.value = item.textContent;
      } else {
        display.value += item.textContent;
      }
      if (item.textContent === "AC" || item.textContent === "CE") {
        display.value = "0";
      }
    }
  });
});

// Note
// jika menggunakan input ganti textContent jadi value
