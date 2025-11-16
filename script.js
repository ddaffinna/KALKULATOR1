// Menambahkan angka atau operator ke display
function insert(value) {
    document.getElementById("display").value += value;
}

// Menghapus isi display
function clearDisplay() {
    document.getElementById("display").value = "";
}

// Menghapus 1 karakter terakhir
function deleteLast() {
    let current = document.getElementById("display").value;
    document.getElementById("display").value = current.slice(0, -1);
}

// Fungsi tombol ilmiah
function scientific(type) {
    let display = document.getElementById("display");

    switch(type) {
        case "sin":
            display.value += "sin(";
            break;
        case "cos":
            display.value += "cos(";
            break;
        case "tan":
            display.value += "tan(";
            break;
        case "log":
            display.value += "log(";
            break;
        case "ln":
            display.value += "ln(";
            break;
        case "sqrt":
            display.value += "v(";
            break;
        case "square":
            display.value += "^2";
            break;
        case "cube":
            display.value += "^3";
            break;
    }
}

// Menghitung hasil
function calculate() {
    let expression = document.getElementById("display").value;

    try {
        // Ganti simbol matematika ke JS
        expression = expression.replace(/p/g, "Math.PI");
        expression = expression.replace(/e/g, "Math.E");

        // Akar
        expression = expression.replace(/v\(([^)]+)\)/g, "Math.sqrt($1)");

        // Pangkat: a^b ? Math.pow(a,b)
        expression = expression.replace(/(\d+|\))\^(\d+|\()/g, "Math.pow($1,$2)");

        // Log dan ln
        expression = expression.replace(/log\(([^)]+)\)/g, "Math.log10($1)");
        expression = expression.replace(/ln\(([^)]+)\)/g, "Math.log($1)");

        // Trigonometri (dalam derajat)
        expression = expression.replace(/sin\(([^)]+)\)/g, "Math.sin($1 * Math.PI / 180)");
        expression = expression.replace(/cos\(([^)]+)\)/g, "Math.cos($1 * Math.PI / 180)");
        expression = expression.replace(/tan\(([^)]+)\)/g, "Math.tan($1 * Math.PI / 180)");

        // Persen
        expression = expression.replace(/%/g, "/100");

        let result = eval(expression);

        document.getElementById("display").value = result;
    } catch (error) {
        document.getElementById("display").value = "Error";
    }
}

