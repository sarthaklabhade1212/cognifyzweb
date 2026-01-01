// Greeting
const hour = new Date().getHours();
if (hour < 12) alert("🌅 Good Morning!");
else if (hour < 18) alert("☀️ Good Afternoon!");
else alert("🌙 Good Evening!");

// Theme toggle
let dark = true;
function changeTheme() {
  document.body.style.background =
    dark ? "linear-gradient(135deg,#ffecd2,#fcb69f)"
         : "linear-gradient(135deg,#141e30,#243b55)";
  dark = !dark;
}

// Calculator
function add() {
  const a = Number(num1.value);
  const b = Number(num2.value);
  result.innerText = "Result: " + (a + b);
}
