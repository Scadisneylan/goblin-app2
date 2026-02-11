document.addEventListener("DOMContentLoaded", function () {
    const submitBtn = document.getElementById("submit");
  
    submitBtn.addEventListener("click", function () {
      const goblin = document.getElementById("goblin").value;
      const impact = document.getElementById("impact").value;
      const feelings = document.getElementById("feelings").value;
  
      const entry = {
        goblin,
        impact: parseInt(impact),
        feelings: parseInt(feelings),
        timestamp: new Date().toISOString()
      };
        
      let log = JSON.parse(localStorage.getItem("goblinLog")) || [];
      log.push(entry);
      localStorage.setItem("goblinLog", JSON.stringify(log));
  
      document.getElementById("confirm").textContent = "Goblin logged! 👾";
    });
  });