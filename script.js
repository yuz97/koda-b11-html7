const display = $("#content");
const button = $("button");
let res;

for (let i = 0; i < button.length; i++) {
  const item = button[i];
  $(item).on("click", function () {
    if ($(this).text() === "=") {
      res = eval($(display).val());
      display.val(res);
    } else if ($(this).attr("id") === "backspace") {
      res = $(display).val().slice(0, -1) || "0";
      $(display).val(res);
    } else if ($(display).val() === "0") {
      res = $(this).text();
      $(display).val(res);
    } else {
      res = $(display).val() + $(this).text();
      $(display).val(res);
    }
    if ($(this).text() === "AC" || $(this).text() === "CE") {
      $(display).val("0");
    }
  });
}
