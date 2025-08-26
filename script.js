const PASSWORD = "KELOMPOK1KEREN";

function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const error = document.getElementById("loginError");
  if (input === PASSWORD) {
    document.getElementById("login").style.display = "none";
    document.getElementById("kasirPanel").style.display = "block";
  } else {
    error.textContent = "Password salah!";
  }
}

let totalKeseluruhan = 0;

function tambahTransaksi() {
  const produk = document.getElementById("produkSelect").value;
  const jumlah = parseInt(document.getElementById("jumlahInput").value);
  let harga = 0;

  if (produk === "Corndog Kecil") harga = 4000;
  else if (produk === "Corndog Besar") harga = 7000;
  else if (produk === "Toxic Red") harga = 4000;

  const total = harga * jumlah;
  totalKeseluruhan += total;

  const tbody = document.querySelector("#tabelPenjualan tbody");
  const row = document.createElement("tr");
  row.innerHTML = `<td>${produk}</td><td>${jumlah}</td><td>Rp${total}</td>`;
  tbody.appendChild(row);

  document.getElementById("totalKeseluruhan").textContent =
    `Total Keseluruhan: Rp${totalKeseluruhan}`;
}
