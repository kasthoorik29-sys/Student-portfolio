// Simple interactive message

document.addEventListener("DOMContentLoaded", function() {

  alert("Welcome to Kasthoori's Portfolio!");

});

// Example: Highlight skills on hover

const skills = document.querySelectorAll("#skills li");

skills.forEach(skill => {

  skill.addEventListener("mouseover", () => {

    skill.style.color = "#4CAF50";

    skill.style.fontWeight = "bold";

  });

  skill.addEventListener("mouseout", () => {

    skill.style.color = "#333";

    skill.style.fontWeight = "normal";

  });

});