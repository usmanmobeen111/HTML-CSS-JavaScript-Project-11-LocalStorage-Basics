const nameInput = document.getElementById("nameInput");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const savedName = document.getElementById("savedName");

// Load saved name on page load
document.addEventListener("DOMContentLoaded", () => {
  const storedName = localStorage.getItem("username");
  if (storedName) {
    savedName.textContent = storedName;
  }
});

// Save name to localStorage
saveBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name) {
    localStorage.setItem("username", name);
    savedName.textContent = name;
    nameInput.value = "";
  } else {
    alert("Please enter a name before saving!");
  }
});

// Clear name from localStorage
clearBtn.addEventListener("click", () => {
  localStorage.removeItem("username");
  savedName.textContent = "Nothing saved yet!";
});
