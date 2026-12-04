function createTable() {
  const rnInput = prompt("Input number of rows");
  const cnInput = prompt("Input number of columns");

  if (rnInput === null || cnInput === null) return;

  const rn = Number(rnInput.trim());
  const cn = Number(cnInput.trim());

  if (rnInput.trim() === "" || cnInput.trim() === "" || isNaN(rn) || isNaN(cn)) {
    return;
  }

  if (rn <= 0 || cn <= 0) {
    alert("Number of rows and columns must be greater than 0");
    return;
  }

  const table = document.getElementById("myTable");
  table.innerHTML = "";

  for (let i = 0; i < rn; i++) {
    const row = table.insertRow(i);
    for (let j = 0; j < cn; j++) {
      const cell = row.insertCell(j);
      cell.textContent = `Row-${i} Column-${j}`;
    }
  }
}