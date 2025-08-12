const Error = document.getElementById("error-message");
Error.hidden = true;
function error() {
  const input = document.getElementsByClassName("error-btn");
  const Error = document.getElementById("error-message");
  let val = input[0].value.trim();
  if (val === ""){
    Error.hidden = false
  }else {
    Error.hidden = true
  }
}

