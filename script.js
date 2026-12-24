const list = document.getElementById("list");

for (let i = 1; i <= 10; i++) {
  const link = document.createElement("a");
  link.href = `day${i}/index.html`;
  link.textContent = `Day ${i}`;
  list.appendChild(link);
}