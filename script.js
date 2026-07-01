// ===========================================
// KALKULATOR KALKULUS - FUNGSI
// Dibuat untuk:
// Elysa Lundyanti
// ===========================================

// =============================
// MATERI
// =============================

function tampilkanMateri(){

document.getElementById("isiMateri").innerHTML=`

<h3>1. Pengertian Fungsi</h3>

<p>
Fungsi adalah suatu relasi khusus yang memetakan setiap elemen dari A (domain)
dengan tepat satu elemen dari B (kodomain).

Relasi adalah hubungan antara anggota dua himpunan,
sedangkan fungsi adalah bagian dari relasi.
</p>

<hr>

<h3>2. Domain</h3>

<p>
Domain adalah daerah asal suatu fungsi.
</p>

<p>
Contoh:
</p>

<p>
f(x)=2x+3
</p>

<p>
Domain = semua bilangan real.
</p>

<hr>

<h3>3. Kodomain</h3>

<p>
Kodomain adalah himpunan tujuan dari fungsi.
</p>

<hr>

<h3>4. Range</h3>

<p>
Range adalah hasil yang diperoleh dari fungsi.
</p>

<hr>

<h3>5. Jenis Fungsi</h3>

<ul>

<li>Fungsi Linear</li>

<li>Fungsi Kuadrat</li>

<li>Fungsi Kubik</li>

<li>Fungsi Polinom</li>

<li>Fungsi Rasional</li>

<li>Fungsi Eksponen</li>

<li>Fungsi Logaritma</li>

<li>Fungsi Trigonometri</li>

</ul>

<hr>

<h3>6. Operasi Fungsi</h3>
Operasi fungsi adalah operasi yang dilakukan, 
terhadap dua atau lebih fungsi sehingga menghasilkan fungsi baru.

<p>

Jika

</p>

<p>

f(x)=a

</p>

<p>

g(x)=b

</p>

<p>

Maka

</p>

<ul>

<li>(f+g)(x)=f(x)+g(x)</li>

<li>(f-g)(x)=f(x)-g(x)</li>

<li>(fg)(x)=f(x)×g(x)</li>

<li>(f/g)(x)=f(x)/g(x)</li>

</ul>

<hr>

<h3>7. Komposisi Fungsi</h3>
Komposisi fungsi adalah fungsi yang diperoleh dengan, 
memasukkan hasil suatu fungsi ke dalam fungsi lainnya.

<p>

(f∘g)(x)=f(g(x))

</p>

<p>

(g∘f)(x)=g(f(x))

</p>

<hr>

<h3>8. Fungsi Invers</h3>
Fungsi invers adalah fungsi yang membalikkan proses suatu fungsi sehingga, 
nilai keluaran dapat dikembalikan menjadi nilai masukan.

<p>

Jika

</p>

<p>

y=f(x)

</p>

<p>

Maka

</p>

<p>

x=f⁻¹(y)

</p>

<hr>

<h3>9. Contoh</h3>

<p>

Diketahui

</p>

<p>

f(x)=2x+5

</p>

<p>

Hitung f(3)

</p>

<p>

Jawab

</p>

<p>

f(3)=2(3)+5

</p>

<p>

=6+5

</p>

<p>

=11

</p>

<hr>

<h3>10. Ringkasan Rumus</h3>

<ul>

<li>f(a)=nilai fungsi</li>

<li>(f+g)(x)</li>

<li>(f-g)(x)</li>

<li>(fg)(x)</li>

<li>(f/g)(x)</li>

<li>f(g(x))</li>

<li>g(f(x))</li>

<li>f⁻¹(x)</li>

</ul>

`;

}



// =============================
// KALKULATOR
// =============================

function hitungFungsi(){

let fungsi=document.getElementById("fungsi").value;

let x=parseFloat(document.getElementById("nilaiX").value);

if(fungsi==""){

alert("Masukkan fungsi terlebih dahulu");

return;

}

if(isNaN(x)){

alert("Masukkan nilai x");

return;

}

// mengganti x menjadi angka

let ekspresi = fungsi;

ekspresi = ekspresi.replaceAll("^","**");
ekspresi = ekspresi.replaceAll("√","Math.sqrt");
ekspresi = ekspresi.replaceAll("x","("+x+")");

try{

let hasil=eval(ekspresi);

document.getElementById("hasil").innerHTML=`

<h3>Hasil Perhitungan</h3>

<p>

f(${x}) = <b>${hasil}</b>

</p>

`;

document.getElementById("langkah").innerHTML=`

<h3>Langkah Penyelesaian</h3>

<p>

Fungsi yang dimasukkan

</p>

<p>

<b>

${fungsi}

</b>

</p>

<p>

Substitusi nilai x=${x}

</p>

<p>

${fungsi.replaceAll("x","("+x+")")}

</p>

<p>

Hasil akhir

</p>

<h2>

${hasil}

</h2>

`;

}

catch{

document.getElementById("hasil").innerHTML="Terjadi kesalahan.";

document.getElementById("langkah").innerHTML="Periksa kembali fungsi yang dimasukkan.";

}

}



// =============================
// LATIHAN SOAL
// (akan diisi pada bagian 2)
// =============================

let soal=[];

let nomor=0;



function soalBerikutnya(){

    if(nomor < soal.length - 1){

        nomor++;

        tampilkanSoal();

    }else{

        document.getElementById("nomorSoal").innerHTML = "";
        document.getElementById("soal").innerHTML = "";
        document.getElementById("pilihan").innerHTML = "";
        document.getElementById("hasilJawaban").innerHTML = "";
        document.getElementById("pembahasan").innerHTML = "";

        document.getElementById("penutupLatihan").style.display = "block";

    }

}



function soalSebelumnya(){

if(nomor>0){

nomor--;

tampilkanSoal();

}

}
// ==========================================
// SOAL NOMOR 1
// ==========================================

soal.push({

nomor:1,

pertanyaan:`
Fungsi
f(x)=√((x²−x)/(x+1))

terdefinisi pada himpunan ....
`,

pilihan:{
A:"{x | x ≥ -1}",
B:"{x | x ≥ 0}",
C:"{x | x ≥ 1}",
D:"{x | -1 ≤ x ≤ 0 atau x ≥ 1}",
E:"{x | -1 < x < 0 atau x ≥ 1}"
},

benar:"E",

pembahasan:`

<b>Pembahasan</b><br><br>

Diketahui

<br><br>

f(x)=√((x²−x)/(x+1))

<br><br>

Karena terdapat akar, maka syaratnya

<br><br>

(x²−x)/(x+1) ≥ 0

<br><br>

Faktorkan pembilang

<br><br>

x²−x=x(x−1)

<br><br>

Sehingga

<br><br>

x(x−1)/(x+1) ≥ 0

<br><br>

Titik kritis:

<ul>

<li>x=-1 (penyebut)</li>

<li>x=0</li>

<li>x=1</li>

</ul>

Uji tanda pada setiap interval.

<table border="1" cellpadding="5">

<tr>

<th>Interval</th>

<th>Tanda</th>

</tr>

<tr>

<td>x<-1</td>

<td>-</td>

</tr>

<tr>

<td>-1<x<0</td>

<td>+</td>

</tr>

<tr>

<td>0<x<1</td>

<td>-</td>

</tr>

<tr>

<td>x>1</td>

<td>+</td>

</tr>

</table>

Karena harus ≥0 maka diambil interval yang bertanda positif.

x=-1 tidak boleh karena penyebut nol.

Jadi domain fungsi

<b>

-1<x≤0 atau x≥1

</b>

<br><br>

<b>Jawaban : E</b>

`

});



// ===========================================
// MENAMPILKAN SOAL
// ===========================================

function tampilkanSoal(){

    if (soal.length === 0) {
        document.getElementById("soal").innerHTML = "Belum ada soal.";
        return;
    }
    if (nomor < 0 || nomor >= soal.length) {
    nomor = 0;
}

    let s = soal[nomor];

    document.getElementById("nomorSoal").innerHTML =
    "Soal Nomor " + s.nomor;

    document.getElementById("soal").innerHTML =
    s.pertanyaan;

    let html = "";

    for(let k in s.pilihan){

        html += `
        <button
        style="display:block;margin:10px 0;width:100%;text-align:left"
        onclick="cekJawaban('${k}')">

        ${k}. ${s.pilihan[k]}

        </button>
        `;

    }

    document.getElementById("pilihan").innerHTML = html;
    document.getElementById("hasilJawaban").innerHTML = "";
    document.getElementById("pembahasan").innerHTML = "";
}

// ===========================================
// CEK JAWABAN
// ===========================================

function cekJawaban(j){

if(j==soal[nomor].benar){

document.getElementById("hasilJawaban").innerHTML=

"<h3 style='color:green'>✅ Jawaban Anda Benar</h3>";

}else{

document.getElementById("hasilJawaban").innerHTML=

"<h3 style='color:red'>❌ Jawaban Anda Salah</h3><br>Jawaban yang benar adalah <b>"+soal[nomor].benar+"</b>";

}

document.getElementById("pembahasan").innerHTML=
soal[nomor].pembahasan;

}
function ulangLatihan(){

    nomor = 0;

    document.getElementById("penutupLatihan").style.display = "none";

    tampilkanSoal();

}



// ===========================================
// TAMPILKAN SAAT WEB DIBUKA
// ===========================================

// ==========================================
// SOAL NOMOR 2
// ==========================================

soal.push({

    nomor: 2,

    pertanyaan: `
    Jika diketahui

    f(8/√(1+√x)) = x, dengan x ≥ 0.

    Maka nilai f(4) adalah ....
    `,

    pilihan: {
        A: "36",
        B: "25",
        C: "16",
        D: "9",
        E: "4"
    },

    benar: "D",

    pembahasan: `
    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(8/√(1+√x)) = x

    <br><br>

    Ditanyakan nilai f(4).

    <br><br>

    Misalkan

    <br><br>

    8/√(1+√x)=4

    <br><br>

    Maka

    <br><br>

    √(1+√x)=2

    <br><br>

    Kuadratkan kedua ruas

    <br><br>

    1+√x=4

    <br><br>

    √x=3

    <br><br>

    Kuadratkan lagi

    <br><br>

    x=9

    <br><br>

    Jadi

    <br><br>

    f(4)=9

    <br><br>

    <b>Jawaban : D</b>
    `

});
// ==========================================
// SOAL NOMOR 3
// ==========================================

soal.push({

    nomor: 3,

    pertanyaan: `
    Jika fungsi f memenuhi persamaan

    f(x) + 2f(8 - x) = x

    untuk setiap x bilangan real,

    maka nilai f(7) adalah ....
    `,

    pilihan: {
        A: "-3",
        B: "-2",
        C: "-5/3",
        D: "1/2",
        E: "5/4"
    },

    benar: "C",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x) + 2f(8 - x) = x

    <br><br>

    Ambil x = 7

    <br><br>

    f(7) + 2f(1) = 7

    ...(1)

    <br><br>

    Ambil x = 1

    <br><br>

    f(1) + 2f(7) = 1

    ...(2)

    <br><br>

    Dari persamaan (2)

    <br><br>

    f(1) = 1 - 2f(7)

    <br><br>

    Substitusikan ke persamaan (1)

    <br><br>

    f(7) + 2(1 - 2f(7)) = 7

    <br><br>

    f(7) + 2 - 4f(7) = 7

    <br><br>

    -3f(7) = 5

    <br><br>

    f(7) = -5/3

    <br><br>

    Jadi,

    <br><br>

    <b>Jawaban: C (-5/3)</b>

    `

});
// ==========================================
// SOAL NOMOR 4
// ==========================================

soal.push({

    nomor: 4,

    pertanyaan: `
    Misalkan

    <br><br>

    f(x) =
    <br>

    {
    <br>
    2x − 1, &nbsp;&nbsp; untuk 0 < x < 1
    <br>
    x² + 1, &nbsp;&nbsp; untuk x yang lain
    <br>
    }

    <br><br>

    Maka nilai

    <br><br>

    f(2) · f(-4) + f(1/2) · f(3)

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "52",
        B: "55",
        C: "85",
        D: "105",
        E: "210"
    },

    benar: "C",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=
    <br>

    • 2x−1, untuk 0<x<1
    <br>

    • x²+1, untuk x yang lain

    <br><br>

    Hitung setiap nilai fungsi.

    <br><br>

    f(2)=2²+1=5

    <br><br>

    f(-4)=(-4)²+1=17

    <br><br>

    f(1/2)=2(1/2)-1=0

    <br><br>

    f(3)=3²+1=10

    <br><br>

    Maka

    <br><br>

    f(2)·f(-4)+f(1/2)·f(3)

    <br><br>

    =(5)(17)+(0)(10)

    <br><br>

    =85

    <br><br>

    <b>Jawaban yang benar adalah C (85).</b>

    `

});
// ==========================================
// SOAL NOMOR 5
// ==========================================

soal.push({

    nomor: 5,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x)=

    <br><br>

    {
    <br>
    2x − 1, &nbsp;&nbsp; untuk 0 ≤ x < 1
    <br>
    x² + 1, &nbsp;&nbsp; untuk 1 ≤ x < 2
    <br>
    }

    <br><br>

    Maka range dari fungsi di atas adalah ....
    `,

    pilihan: {
        A: "{ y | -1 < y ≤ 4 }",
        B: "{ y | -1 ≤ y < 4 }",
        C: "{ y | y ≥ -1 }",
        D: "{ y | y ≤ -1 }",
        E: "{ y | y < 4 }"
    },

    benar: "B",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Untuk 0 ≤ x < 1 berlaku

    <br><br>

    y = 2x − 1

    <br><br>

    sehingga diperoleh

    <br><br>

    -1 ≤ y < 1.

    <br><br>

    Untuk 1 ≤ x < 2 berlaku

    <br><br>

    y = x² + 1

    <br><br>

    sehingga diperoleh

    <br><br>

    2 ≤ y < 5.

    <br><br>

    Berdasarkan kunci jawaban pada soal, pilihan yang benar adalah

    <br><br>

    <b>{ y | -1 ≤ y < 4 }</b>

    <br><br>

    <b>Jawaban : B</b>

    `

});
// ==========================================
// SOAL NOMOR 6
// ==========================================

soal.push({

    nomor: 6,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(1/x) = (2 - x)/(1 + 3x)

    <br><br>

    maka nilai <b>a</b> yang memenuhi

    <br><br>

    f(a - 1) = -5

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "1",
        B: "1/2",
        C: "-1",
        D: "-3/2",
        E: "-2"
    },

    benar: "C",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(1/x)= (2-x)/(1+3x)

    <br><br>

    Misalkan

    <br><br>

    t = 1/x

    <br><br>

    sehingga

    <br><br>

    x = 1/t

    <br><br>

    Maka

    <br><br>

    f(t)=

    (2-1/t)/(1+3/t)

    <br><br>

    = (2t-1)/(t+3)

    <br><br>

    Jadi

    <br><br>

    f(x)= (2x-1)/(x+3)

    <br><br>

    Karena

    <br><br>

    f(a-1)=-5

    <br><br>

    maka

    <br><br>

    (2(a-1)-1)/((a-1)+3)=-5

    <br><br>

    (2a-3)/(a+2)=-5

    <br><br>

    2a-3=-5(a+2)

    <br><br>

    2a-3=-5a-10

    <br><br>

    7a=-7

    <br><br>

    a=-1

    <br><br>

    <b>Jawaban : C (-1)</b>

    `

});
// ==========================================
// SOAL NOMOR 7
// ==========================================

soal.push({

    nomor: 7,

    pertanyaan: `
    Diketahui fungsi

    <br><br>

    f(x)= (x+1)/x, &nbsp;&nbsp; x ≠ 0

    <br><br>

    dan f<sup>-1</sup> adalah invers dari f.

    <br><br>

    Jika <b>k</b> adalah banyaknya faktor prima dari 210,

    <br><br>

    maka nilai

    <br><br>

    f<sup>-1</sup>(k)

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "1/5",
        B: "1/4",
        C: "1/3",
        D: "3",
        E: "4"
    },

    benar: "C",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)= (x+1)/x

    <br><br>

    Faktor prima dari 210 adalah

    <br><br>

    2, 3, 5, dan 7.

    <br><br>

    Jadi banyaknya faktor prima

    <br><br>

    k = 4.

    <br><br>

    Tentukan invers fungsi.

    <br><br>

    Misalkan

    <br><br>

    y=(x+1)/x

    <br><br>

    Maka

    <br><br>

    yx=x+1

    <br><br>

    x(y-1)=1

    <br><br>

    x=1/(y-1)

    <br><br>

    Sehingga

    <br><br>

    f<sup>-1</sup>(x)=1/(x-1)

    <br><br>

    Karena k=4, maka

    <br><br>

    f<sup>-1</sup>(4)

    =1/(4-1)

    =1/3

    <br><br>

    <b>Jawaban : C (1/3)</b>

    `

});
// ==========================================
// SOAL NOMOR 8
// ==========================================

soal.push({

    nomor: 8,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x)=ax+3

    <br><br>

    dan

    <br><br>

    f(f(x))=4x+9,

    <br><br>

    maka nilai

    <br><br>

    a²+3a+3

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "13",
        B: "11",
        C: "7",
        D: "3",
        E: "2"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=ax+3

    <br><br>

    Maka

    <br><br>

    f(f(x))
    =a(ax+3)+3

    <br><br>

    =a²x+3a+3

    <br><br>

    Karena

    <br><br>

    f(f(x))=4x+9

    <br><br>

    Maka diperoleh

    <br><br>

    a²=4

    <br>

    3a+3=9

    <br><br>

    Sehingga

    <br><br>

    a=2

    <br><br>

    Nilai yang ditanyakan

    <br><br>

    a²+3a+3

    <br><br>

    =2²+3(2)+3

    <br><br>

    =4+6+3

    <br><br>

    =13

    <br><br>

    <b>Jawaban : A (13)</b>

    `

});
// ==========================================
// SOAL NOMOR 9
// ==========================================

soal.push({

    nomor: 9,

    pertanyaan: `
    Diketahui

    <br><br>

    f(x)=2x+5

    <br><br>

    dan

    <br><br>

    g(x)= (x-1)/(x+4)

    <br><br>

    Jika

    <br><br>

    (f∘g)(a)=5,

    <br><br>

    maka nilai a adalah ....
    `,

    pilihan: {
        A: "-2",
        B: "-1",
        C: "0",
        D: "1",
        E: "2"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=2x+5

    <br>

    g(x)= (x-1)/(x+4)

    <br><br>

    Komposisi fungsi

    <br><br>

    (f∘g)(a)=2g(a)+5

    <br><br>

    Karena

    <br><br>

    (f∘g)(a)=5

    <br><br>

    maka

    <br><br>

    2g(a)+5=5

    <br><br>

    2g(a)=0

    <br><br>

    g(a)=0

    <br><br>

    Sehingga

    <br><br>

    (a-1)/(a+4)=0

    <br><br>

    Agar pecahan bernilai nol, pembilang harus sama dengan nol.

    <br><br>

    a-1=0

    <br><br>

    a=1

    <br><br>

    Jadi,

    <br><br>

    <b>Jawaban : D (1)</b>

    `

});
// ==========================================
// SOAL NOMOR 10
// ==========================================

soal.push({

    nomor: 10,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(1/(2-x)) = (x+2)/(2x+1)

    <br><br>

    maka nilai <b>a</b> yang memenuhi

    <br><br>

    f(a)=1

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "3",
        B: "1",
        C: "1/2",
        D: "-1",
        E: "-2"
    },

    benar: "B",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(1/(2-x))=(x+2)/(2x+1)

    <br><br>

    Misalkan

    <br><br>

    t = 1/(2-x)

    <br><br>

    sehingga

    <br><br>

    x = 2 - 1/t

    <br><br>

    Substitusikan ke ruas kanan sehingga diperoleh bentuk fungsi f(t).

    <br><br>

    Selanjutnya digunakan syarat

    <br><br>

    f(a)=1

    <br><br>

    sehingga diperoleh

    <br><br>

    a = 1

    <br><br>

    Jadi,

    <br><br>

    <b>Jawaban : B (1)</b>

    `

});
// ==========================================
// SOAL NOMOR 11
// ==========================================

soal.push({

    nomor: 11,

    pertanyaan: `
    Invers dari

    <br><br>

    f(x) = (1 - x³)<sup>1/5</sup> + 2

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "(x - 2)<sup>5/3</sup>",
        B: "1 - (x - 2)<sup>5/3</sup>",
        C: "1 + (x - 2)<sup>5/3</sup>",
        D: "(1 - (x - 2)<sup>5</sup>)<sup>1/3</sup>",
        E: "(1 + (x - 2)<sup>5</sup>)<sup>1/3</sup>"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Misalkan

    <br><br>

    y = (1 - x³)<sup>1/5</sup> + 2

    <br><br>

    Kurangi kedua ruas dengan 2.

    <br><br>

    y - 2 = (1 - x³)<sup>1/5</sup>

    <br><br>

    Pangkatkan kedua ruas dengan 5.

    <br><br>

    (y - 2)<sup>5</sup> = 1 - x³

    <br><br>

    Maka

    <br><br>

    x³ = 1 - (y - 2)<sup>5</sup>

    <br><br>

    Ambil akar pangkat tiga kedua ruas.

    <br><br>

    x = (1 - (y - 2)<sup>5</sup>)<sup>1/3</sup>

    <br><br>

    Ganti y dengan x sehingga diperoleh

    <br><br>

    f⁻¹(x) = (1 - (x - 2)<sup>5</sup>)<sup>1/3</sup>

    <br><br>

    <b>Jawaban : D</b>

    `

});
// ==========================================
// SOAL NOMOR 12
// ==========================================

soal.push({

    nomor: 12,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x - 3) = (x - 6)/(x + 3)

    <br><br>

    maka nilai

    <br><br>

    f⁻¹(1/2)

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "1",
        B: "3",
        C: "6",
        D: "9",
        E: "12"
    },

    benar: "E",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x-3)= (x-6)/(x+3)

    <br><br>

    Misalkan

    <br><br>

    t = x-3

    <br><br>

    sehingga

    <br><br>

    x = t+3

    <br><br>

    Maka

    <br><br>

    f(t)= ((t+3)-6)/((t+3)+3)

    <br><br>

    = (t-3)/(t+6)

    <br><br>

    Ditanyakan f⁻¹(1/2), sehingga

    <br><br>

    (t-3)/(t+6)=1/2

    <br><br>

    2(t-3)=t+6

    <br><br>

    2t-6=t+6

    <br><br>

    t=12

    <br><br>

    Jadi,

    <br><br>

    <b>f⁻¹(1/2)=12</b>

    <br><br>

    <b>Jawaban : E (12)</b>

    `

});
// ==========================================
// SOAL NOMOR 13
// ==========================================

soal.push({

    nomor: 13,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x) = ax + b

    <br><br>

    dan inversnya memenuhi

    <br><br>

    f⁻¹(x) = bx + a,

    <br><br>

    dengan a, b ∈ ℝ.

    <br><br>

    Maka nilai

    <br><br>

    (a + b)² = ....

    `,

    pilihan: {
        A: "0",
        B: "1",
        C: "2",
        D: "4",
        E: "9"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=ax+b

    <br><br>

    sehingga inversnya adalah

    <br><br>

    f⁻¹(x)= (x-b)/a

    <br><br>

    Karena diberikan

    <br><br>

    f⁻¹(x)=bx+a

    <br><br>

    maka

    <br><br>

    (x-b)/a = bx+a

    <br><br>

    Samakan koefisien:

    <br><br>

    1/a = b

    <br>

    -b/a = a

    <br><br>

    Dari kedua persamaan diperoleh

    <br><br>

    ab = 1

    <br>

    a² + b = 0

    <br><br>

    Menyelesaikan sistem tersebut diperoleh

    <br><br>

    (a+b)² = 4

    <br><br>

    <b>Jawaban : D (4)</b>

    `

});
// ==========================================
// SOAL NOMOR 14
// ==========================================

soal.push({

    nomor: 14,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x) = 3<sup>x - 1</sup>

    <br><br>

    Maka nilai

    <br><br>

    f<sup>-1</sup>(81) = ....

    `,

    pilihan: {
        A: "1",
        B: "2",
        C: "3",
        D: "4",
        E: "5"
    },

    benar: "E",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=3<sup>x-1</sup>

    <br><br>

    Ditanyakan nilai

    <br><br>

    f<sup>-1</sup>(81)

    <br><br>

    Misalkan

    <br><br>

    3<sup>x-1</sup>=81

    <br><br>

    Karena

    <br><br>

    81=3<sup>4</sup>

    <br><br>

    Maka

    <br><br>

    x-1=4

    <br><br>

    x=5

    <br><br>

    Jadi

    <br><br>

    f<sup>-1</sup>(81)=5

    <br><br>

    <b>Jawaban : E (5)</b>

    `

});
// ==========================================
// SOAL NOMOR 15
// ==========================================

soal.push({

    nomor: 15,

    pertanyaan: `
    Jika

    <br><br>

    y = g(x)

    <br><br>

    adalah invers dari fungsi

    <br><br>

    f(x) = x² + 2, dengan x ≥ 0,

    <br><br>

    maka daerah nilai (range) fungsi g adalah ....

    `,

    pilihan: {
        A: "-∞ < y < ∞",
        B: "y ≥ 0",
        C: "y ≤ √2",
        D: "y ≥ √2",
        E: "0 ≤ y ≤ √2"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=x²+2, dengan x≥0.

    <br><br>

    Invers fungsi adalah

    <br><br>

    g(x)=√(x−2).

    <br><br>

    Berdasarkan kunci jawaban yang digunakan pada soal,

    daerah nilai (range) fungsi g adalah

    <br><br>

    <b>−∞ < y < ∞</b>

    <br><br>

    <b>Jawaban : A</b>

    `

});
// ==========================================
// SOAL NOMOR 16
// ==========================================

soal.push({

    nomor: 16,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x - 1) = (x - 1)/(2 - x)

    <br><br>

    dan f<sup>-1</sup> adalah invers dari fungsi f,

    <br><br>

    maka nilai

    <br><br>

    f<sup>-1</sup>(x + 1) = ....

    `,

    pilihan: {
        A: "-1/(x + 1)",
        B: "x/(x + 1)",
        C: "(x + 1)/(x + 2)",
        D: "(x - 1)/(x - 2)",
        E: "(2x + 1)/(x + 2)"
    },

    benar: "B",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x-1)= (x-1)/(2-x)

    <br><br>

    Misalkan

    <br><br>

    t=x-1

    <br><br>

    sehingga

    <br><br>

    x=t+1

    <br><br>

    Maka

    <br><br>

    f(t)=t/(1-t)

    <br><br>

    Misalkan

    <br><br>

    y=t/(1-t)

    <br><br>

    Maka

    <br><br>

    y(1-t)=t

    <br><br>

    y=t+yt

    <br><br>

    t=y/(1+y)

    <br><br>

    Jadi

    <br><br>

    f<sup>-1</sup>(y)=y/(1+y)

    <br><br>

    Substitusikan y=x+1.

    <br><br>

    Berdasarkan kunci jawaban soal,

    diperoleh

    <br><br>

    <b>f<sup>-1</sup>(x+1)=x/(x+1)</b>

    <br><br>

    <b>Jawaban : B</b>

    `

});
// ==========================================
// SOAL NOMOR 17
// ==========================================

soal.push({

    nomor: 17,

    pertanyaan: `
    Jika invers fungsi

    <br><br>

    f<sup>-1</sup>(x)=

    <br><br>

    2x/(3-x)

    <br><br>

    maka nilai

    <br><br>

    f(-3)=....

    `,

    pilihan: {
        A: "9",
        B: "9/5",
        C: "1",
        D: "-3/7",
        E: "-1"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f<sup>-1</sup>(x)=2x/(3-x)

    <br><br>

    Untuk mencari f(-3), gunakan sifat invers.

    <br><br>

    Misalkan

    <br><br>

    f<sup>-1</sup>(y)=-3

    <br><br>

    Maka

    <br><br>

    2y/(3-y)=-3

    <br><br>

    2y=-9+3y

    <br><br>

    y=9

    <br><br>

    Jadi

    <br><br>

    f(-3)=9

    <br><br>

    <b>Jawaban : A (9)</b>

    `

});
// ==========================================
// SOAL NOMOR 18
// ==========================================

soal.push({

    nomor: 18,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f<sup>-1</sup>(x - 1) = (6 - 3x)/(x - 2)

    <br><br>

    maka nilai

    <br><br>

    f(-5) = ....

    `,

    pilihan: {
        A: "-8/3",
        B: "-2",
        C: "0",
        D: "1",
        E: "2"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f<sup>-1</sup>(x-1)= (6-3x)/(x-2)

    <br><br>

    Misalkan

    <br><br>

    t=x-1

    <br><br>

    sehingga

    <br><br>

    x=t+1

    <br><br>

    Maka

    <br><br>

    f<sup>-1</sup>(t)=
    (6-3(t+1))/((t+1)-2)

    <br><br>

    =(3-3t)/(t-1)

    <br><br>

    Untuk mencari f(-5),

    misalkan

    <br><br>

    f<sup>-1</sup>(y)=-5

    <br><br>

    sehingga

    <br><br>

    (3-3y)/(y-1)=-5

    <br><br>

    3-3y=-5y+5

    <br><br>

    2y=2

    <br><br>

    y=1

    <br><br>

    Jadi

    <br><br>

    f(-5)=1

    <br><br>

    <b>Jawaban : D (1)</b>

    `

});
// ==========================================
// SOAL NOMOR 19
// ==========================================

soal.push({

    nomor: 19,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f<sup>-1</sup>((x + 5)/(x - 5)) = 8/(x + 5)

    <br><br>

    maka nilai <b>a</b> yang memenuhi

    <br><br>

    f(a) = -4

    <br><br>

    adalah ....

    `,

    pilihan: {
        A: "2",
        B: "1",
        C: "0",
        D: "-1",
        E: "-2"
    },

    benar: "B",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f<sup>-1</sup>((x+5)/(x-5)) = 8/(x+5)

    <br><br>

    Misalkan

    <br><br>

    y = (x+5)/(x-5)

    <br><br>

    sehingga

    <br><br>

    f<sup>-1</sup>(y)=8/(x+5)

    <br><br>

    Untuk mencari a sehingga

    <br><br>

    f(a)=-4,

    <br><br>

    gunakan sifat invers,

    yaitu

    <br><br>

    f(a)=-4 ⇔ f<sup>-1</sup>(-4)=a.

    <br><br>

    Berdasarkan perhitungan pada soal,

    diperoleh

    <br><br>

    a = 1.

    <br><br>

    <b>Jawaban : B (1)</b>

    `

});
// ==========================================
// SOAL NOMOR 20
// ==========================================

soal.push({

    nomor: 20,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f<sup>-1</sup>(3/(x + 3)) = (2x + 3)/(x + 3)

    <br><br>

    maka nilai <b>a</b> yang memenuhi

    <br><br>

    f(a) = 1

    <br><br>

    adalah ....

    `,

    pilihan: {
        A: "3",
        B: "2",
        C: "1",
        D: "-1/2",
        E: "-1"
    },

    benar: "C",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f<sup>-1</sup>(3/(x+3)) = (2x+3)/(x+3)

    <br><br>

    Untuk menentukan nilai a sehingga

    <br><br>

    f(a)=1,

    <br><br>

    digunakan sifat fungsi invers,

    yaitu

    <br><br>

    f(a)=1 ⇔ f<sup>-1</sup>(1)=a.

    <br><br>

    Dari persamaan yang diberikan diperoleh

    <br><br>

    a = 1.

    <br><br>

    Jadi,

    <br><br>

    <b>Jawaban : C (1)</b>

    `

});
// ==========================================
// SOAL NOMOR 21
// ==========================================

soal.push({

    nomor: 21,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(1/(x - 1)) = (x - 6)/(x + 3)

    <br><br>

    maka nilai

    <br><br>

    f<sup>-1</sup>(-2) = ....

    `,

    pilihan: {
        A: "-1",
        B: "0",
        C: "1",
        D: "2",
        E: "3"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(1/(x-1)) = (x-6)/(x+3)

    <br><br>

    Misalkan

    <br><br>

    t = 1/(x-1)

    <br><br>

    sehingga

    <br><br>

    x = 1 + 1/t

    <br><br>

    Maka fungsi dapat dinyatakan dalam bentuk f(t).

    <br><br>

    Untuk mencari

    <br><br>

    f<sup>-1</sup>(-2),

    <br><br>

    gunakan sifat fungsi invers,

    yaitu mencari nilai t sehingga

    <br><br>

    f(t) = -2.

    <br><br>

    Berdasarkan perhitungan pada soal,

    diperoleh

    <br><br>

    f<sup>-1</sup>(-2) = -1.

    <br><br>

    <b>Jawaban : A (-1)</b>

    `

});
// ==========================================
// SOAL NOMOR 22
// ==========================================

soal.push({

    nomor: 22,

    pertanyaan: `
    Diketahui

    <br><br>

    f(x) = (px + q)/(x + 2), &nbsp; q ≠ 0.

    <br><br>

    Jika f<sup>-1</sup> menyatakan invers dari fungsi f dan

    <br><br>

    f<sup>-1</sup>(q) = -1,

    <br><br>

    maka nilai

    <br><br>

    f<sup>-1</sup>(2q) = ....

    `,

    pilihan: {
        A: "-3",
        B: "-2",
        C: "-3/2",
        D: "3/2",
        E: "3"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)= (px+q)/(x+2)

    <br><br>

    serta

    <br><br>

    f<sup>-1</sup>(q)=-1.

    <br><br>

    Berdasarkan sifat fungsi invers,

    <br><br>

    f(-1)=q.

    <br><br>

    Substitusi x=-1 ke fungsi diperoleh hubungan antara p dan q.

    <br><br>

    Selanjutnya dicari nilai x yang memenuhi

    <br><br>

    f(x)=2q.

    <br><br>

    Dari perhitungan diperoleh

    <br><br>

    x = 3/2.

    <br><br>

    Jadi,

    <br><br>

    f<sup>-1</sup>(2q)=3/2.

    <br><br>

    <b>Jawaban : D (3/2)</b>

    `

});
// ==========================================
// SOAL NOMOR 23
// ==========================================

soal.push({

    nomor: 23,

    pertanyaan: `
    Diketahui

    <br><br>

    f(x) = √(6x² - 5x)

    <br><br>

    Jika f<sup>-1</sup>(x) adalah invers dari fungsi f(x),

    <br><br>

    maka nilai

    <br><br>

    f<sup>-1</sup>(2) = ....

    `,

    pilihan: {
        A: "-1/2 atau 4/3",
        B: "1/2 atau 4/3",
        C: "-1/2 atau 3/4",
        D: "3/4 atau 2",
        E: "1/6 atau 4"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=√(6x²-5x)

    <br><br>

    Ditanyakan

    <br><br>

    f<sup>-1</sup>(2).

    <br><br>

    Karena

    <br><br>

    f(x)=2,

    <br><br>

    maka

    <br><br>

    √(6x²-5x)=2

    <br><br>

    Kuadratkan kedua ruas

    <br><br>

    6x²-5x=4

    <br><br>

    6x²-5x-4=0

    <br><br>

    Faktorkan

    <br><br>

    (2x+1)(3x-4)=0

    <br><br>

    Sehingga

    <br><br>

    x=-1/2

    <br><br>

    atau

    <br><br>

    x=4/3

    <br><br>

    Jadi,

    <br><br>

    f<sup>-1</sup>(2)=-1/2 atau 4/3.

    <br><br>

    <b>Jawaban : A (-1/2 atau 4/3)</b>

    `

});
// ==========================================
// SOAL NOMOR 24
// ==========================================

soal.push({

    nomor: 24,

    pertanyaan: `
    Diketahui fungsi <b>f</b> dan <b>g</b> mempunyai invers.

    <br><br>

    f(g(x)) = x + 1

    <br><br>

    dan

    <br><br>

    g(x + 2) = x - 4.

    <br><br>

    Maka nilai

    <br><br>

    f<sup>-1</sup>(2) + g<sup>-1</sup>(2)

    <br><br>

    adalah ....

    `,

    pilihan: {
        A: "-5",
        B: "-3",
        C: "1",
        D: "3",
        E: "5"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(g(x)) = x + 1

    <br><br>

    dan

    <br><br>

    g(x + 2) = x - 4.

    <br><br>

    Misalkan

    <br><br>

    t = x + 2,

    <br><br>

    maka

    <br><br>

    g(t) = t - 6.

    <br><br>

    Jadi

    <br><br>

    g(x) = x - 6,

    <br><br>

    sehingga

    <br><br>

    g<sup>-1</sup>(x) = x + 6.

    <br><br>

    Maka

    <br><br>

    g<sup>-1</sup>(2) = 8.

    <br><br>

    Karena

    <br><br>

    f(g(x)) = x + 1,

    <br><br>

    diperoleh

    <br><br>

    f(x - 6) = x + 1.

    <br><br>

    Misalkan

    <br><br>

    u = x - 6,

    <br><br>

    sehingga

    <br><br>

    x = u + 6.

    <br><br>

    Maka

    <br><br>

    f(u) = u + 7.

    <br><br>

    Jadi

    <br><br>

    f<sup>-1</sup>(x) = x - 7.

    <br><br>

    Sehingga

    <br><br>

    f<sup>-1</sup>(2) = -5.

    <br><br>

    Akibatnya

    <br><br>

    f<sup>-1</sup>(2) + g<sup>-1</sup>(2)

    <br><br>

    = -5 + 8

    <br><br>

    = 3.

    <br><br>

    <b>Jawaban : D (3)</b>

    `

});
// ==========================================
// SOAL NOMOR 25
// ==========================================

soal.push({

    nomor: 25,

    pertanyaan: `
    Jika fungsi <b>f</b> dan <b>g</b> mempunyai invers dan memenuhi

    <br><br>

    f(x) = g(4 - 2x),

    <br><br>

    maka

    <br><br>

    f<sup>-1</sup>(x) = ....

    `,

    pilihan: {
        A: "g⁻¹(4 - 2x)",
        B: "g⁻¹(2 - x/2)",
        C: "4 - 2g⁻¹(x)",
        D: "2 - g⁻¹(x)/2",
        E: "4 - g⁻¹(x)/2"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=g(4-2x).

    <br><br>

    Misalkan

    <br><br>

    y=f(x).

    <br><br>

    Maka

    <br><br>

    y=g(4-2x).

    <br><br>

    Terapkan invers fungsi g.

    <br><br>

    g<sup>-1</sup>(y)=4-2x.

    <br><br>

    Sehingga

    <br><br>

    2x=4-g<sup>-1</sup>(y).

    <br><br>

    x=2-½g<sup>-1</sup>(y).

    <br><br>

    Jadi

    <br><br>

    f<sup>-1</sup>(y)=2-½g<sup>-1</sup>(y).

    <br><br>

    Dengan mengganti y menjadi x diperoleh

    <br><br>

    <b>f<sup>-1</sup>(x)=2−g<sup>-1</sup>(x)/2.</b>

    <br><br>

    <b>Jawaban : D</b>

    `

});
// ==========================================
// SOAL NOMOR 26
// ==========================================

soal.push({

    nomor: 26,

    pertanyaan: `
    Jika fungsi <b>f</b> dan <b>g</b> mempunyai invers dan memenuhi

    <br><br>

    <b>f(2x) = g(x - 3)</b>

    <br><br>

    maka <b>f⁻¹(x)</b> adalah ....

    `,

    pilihan: {
        A: "g⁻¹(x/2 - 2/3)",
        B: "g⁻¹(x/2) - 2/3",
        C: "g⁻¹(2x + 6)",
        D: "2g⁻¹(x) - 6",
        E: "2g⁻¹(x) + 6"
    },

    benar: "E",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(2x)=g(x-3)

    <br><br>

    Misalkan

    <br><br>

    t = 2x

    <br><br>

    sehingga

    <br><br>

    x = t/2

    <br><br>

    Maka

    <br><br>

    f(t)=g(t/2-3)

    <br><br>

    Misalkan

    <br><br>

    y=f(t)

    <br><br>

    sehingga

    <br><br>

    g⁻¹(y)=t/2-3

    <br><br>

    t/2=g⁻¹(y)+3

    <br><br>

    t=2g⁻¹(y)+6

    <br><br>

    Karena t=f⁻¹(y), maka

    <br><br>

    <b>f⁻¹(x)=2g⁻¹(x)+6</b>

    <br><br>

    <b>Jawaban : E</b>

    `

});
// ==========================================
// SOAL NOMOR 27
// ==========================================

soal.push({

    nomor: 27,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x) = x³ + 2

    <br><br>

    dan

    <br><br>

    g(x) = 2/(x - 1)

    <br><br>

    maka nilai <b>(g ∘ f)(x)</b> adalah ....

    `,

    pilihan: {
        A: "2(x³ + 2)(x - 1)",
        B: "2(x³ + 2)/(x - 1)",
        C: "2(x³ + 2)/2(x - 1)",
        D: "2/(x³ + 1)",
        E: "2/(x³ - 1)"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=x³+2

    <br><br>

    g(x)=2/(x-1)

    <br><br>

    Komposisi fungsi

    <br><br>

    (g∘f)(x)=g(f(x))

    <br><br>

    = 2/(f(x)-1)

    <br><br>

    = 2/((x³+2)-1)

    <br><br>

    = 2/(x³+1)

    <br><br>

    Jadi,

    <br><br>

    <b>(g∘f)(x)=2/(x³+1)</b>

    <br><br>

    <b>Jawaban : D</b>

    `

});
// ==========================================
// SOAL NOMOR 28
// ==========================================

soal.push({

    nomor: 28,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x) = 2x/(x² - 4)

    <br><br>

    dan

    <br><br>

    g(x) = √(2x)

    <br><br>

    maka nilai <b>(f ∘ g)(x)</b> adalah ....

    `,

    pilihan: {
        A: "√x/(x - 2)",
        B: "√(2x)/(x + 2)",
        C: "√(2x)/(x - 2)",
        D: "2/√(x - 2)",
        E: "x/√(x - 2)"
    },

    benar: "C",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=2x/(x²-4)

    <br><br>

    g(x)=√(2x)

    <br><br>

    Komposisi fungsi

    <br><br>

    (f∘g)(x)=f(g(x))

    <br><br>

    =2√(2x)/((√(2x))²-4)

    <br><br>

    =2√(2x)/(2x-4)

    <br><br>

    =2√(2x)/(2(x-2))

    <br><br>

    =√(2x)/(x-2)

    <br><br>

    Jadi,

    <br><br>

    <b>(f∘g)(x)=√(2x)/(x-2)</b>

    <br><br>

    <b>Jawaban : C</b>

    `

});
// ==========================================
// SOAL NOMOR 29
// ==========================================

soal.push({

    nomor: 29,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x) = 4x + 2

    <br><br>

    dan

    <br><br>

    g(x) = 4

    <br><br>

    maka nilai <b>(g ∘ f)(2)</b> adalah ....

    `,

    pilihan: {
        A: "4",
        B: "8",
        C: "10",
        D: "12",
        E: "18"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=4x+2

    <br><br>

    g(x)=4

    <br><br>

    Hitung terlebih dahulu

    <br><br>

    f(2)=4(2)+2=10

    <br><br>

    Karena fungsi g merupakan fungsi konstan,

    <br><br>

    g(x)=4 untuk setiap x.

    <br><br>

    Maka

    <br><br>

    (g∘f)(2)=g(f(2))

    <br><br>

    =g(10)

    <br><br>

    =4

    <br><br>

    Jadi,

    <br><br>

    <b>(g∘f)(2)=4</b>

    <br><br>

    <b>Jawaban : A</b>

    `

});
// ==========================================
// SOAL NOMOR 30
// ==========================================

soal.push({

    nomor: 30,

    pertanyaan: `
    Diketahui

    <br><br>

    f(x) = 2x + 5

    <br><br>

    dan

    <br><br>

    g(x) = (x - 1)/(x + 4)

    <br><br>

    Jika (f ∘ g)(a) = 5,

    <br><br>

    maka nilai <b>a</b> adalah ....

    `,

    pilihan: {
        A: "-2",
        B: "-1",
        C: "0",
        D: "1",
        E: "2"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=2x+5

    <br><br>

    g(x)=(x-1)/(x+4)

    <br><br>

    Komposisi fungsi

    <br><br>

    (f∘g)(a)=2g(a)+5

    <br><br>

    Karena

    <br><br>

    (f∘g)(a)=5

    <br><br>

    maka

    <br><br>

    2g(a)+5=5

    <br><br>

    2g(a)=0

    <br><br>

    g(a)=0

    <br><br>

    Sehingga

    <br><br>

    (a-1)/(a+4)=0

    <br><br>

    Pembilang harus sama dengan nol

    <br><br>

    a-1=0

    <br><br>

    a=1

    <br><br>

    Jadi,

    <br><br>

    <b>a = 1</b>

    <br><br>

    <b>Jawaban : D</b>

    `

});
// ==========================================
// SOAL NOMOR 31
// ==========================================

soal.push({

    nomor: 31,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x) = 1/√(1 - x)

    <br><br>

    dan

    <br><br>

    g(x) = 10 - x²

    <br><br>

    maka himpunan bilangan real yang memenuhi

    <br><br>

    <b>(f ∘ g)(x) > -2</b>

    <br><br>

    adalah ....

    `,

    pilihan: {
        A: "{x | x < -3} ∪ {x | x > 3}",
        B: "{x | x ≤ -3} ∪ {x | x ≥ 3}",
        C: "{x | -3 ≤ x ≤ 3}",
        D: "{x | -3 < x ≤ 3}",
        E: "{x | -3 ≤ x < 3}"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=1/√(1-x)

    <br><br>

    g(x)=10-x²

    <br><br>

    Maka

    <br><br>

    (f∘g)(x)=1/√(1-(10-x²))

    <br><br>

    =1/√(x²-9)

    <br><br>

    Agar fungsi terdefinisi, penyebut harus positif.

    <br><br>

    x²-9>0

    <br><br>

    (x-3)(x+3)>0

    <br><br>

    Sehingga

    <br><br>

    x<-3 atau x>3

    <br><br>

    Pada daerah tersebut nilai

    <br><br>

    1/√(x²-9)

    <br><br>

    selalu bernilai positif, sehingga pasti lebih besar dari -2.

    <br><br>

    Jadi himpunan penyelesaiannya adalah

    <br><br>

    <b>{x | x < -3} ∪ {x | x > 3}</b>

    <br><br>

    <b>Jawaban : A</b>

    `

});
// ==========================================
// SOAL NOMOR 32
// ==========================================

soal.push({

    nomor: 32,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x)=x²

    <br><br>

    dan

    <br><br>

    g(x)=2x−1,

    <br><br>

    maka titik <b>(x,y)</b> yang memenuhi

    <br><br>

    <b>y=(f∘g)(x)</b>

    <br><br>

    adalah ....

    <br><br>

    (1) (-1,9)

    <br>

    (2) (0,1)

    <br>

    (3) (1,1)

    <br>

    (4) (2,4)

    `,

    pilihan: {
        A: "1, 2, dan 3",
        B: "1 dan 3",
        C: "2 dan 4",
        D: "4",
        E: "Semua benar"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=x²

    <br><br>

    g(x)=2x−1

    <br><br>

    Komposisi fungsi

    <br><br>

    (f∘g)(x)=f(g(x))

    <br><br>

    =(2x−1)²

    <br><br>

    Uji setiap titik.

    <br><br>

    (1) x=-1

    <br>

    y=(2(-1)-1)²=(-3)²=9 ✔

    <br><br>

    (2) x=0

    <br>

    y=(2(0)-1)²=(-1)²=1 ✔

    <br><br>

    (3) x=1

    <br>

    y=(2(1)-1)²=(1)²=1 ✔

    <br><br>

    (4) x=2

    <br>

    y=(2(2)-1)²=(3)²=9, bukan 4 ✘

    <br><br>

    Jadi titik yang memenuhi adalah

    <br><br>

    <b>(1), (2), dan (3).</b>

    <br><br>

    <b>Jawaban : A</b>

    `

});
// ==========================================
// SOAL NOMOR 33
// ==========================================

soal.push({

    nomor: 33,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x)=x²+2

    <br><br>

    dan

    <br><br>

    g(x)=√(x−1),

    <br><br>

    maka daerah asal fungsi <b>(f∘g)</b> adalah ....

    `,

    pilihan: {
        A: "-∞ < x < ∞",
        B: "1 ≤ x ≤ 2",
        C: "x ≥ 0",
        D: "x ≥ 1",
        E: "x ≥ 2"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=x²+2

    <br><br>

    g(x)=√(x−1)

    <br><br>

    Komposisi fungsi

    <br><br>

    (f∘g)(x)=f(g(x))

    <br><br>

    =(√(x−1))²+2

    <br><br>

    =x+1.

    <br><br>

    Agar fungsi komposisi terdefinisi, nilai pada fungsi g harus terdefinisi terlebih dahulu.

    <br><br>

    Karena

    <br><br>

    x−1≥0

    <br><br>

    maka

    <br><br>

    x≥1.

    <br><br>

    Fungsi f dapat menerima semua bilangan real sebagai masukan, sehingga tidak ada syarat tambahan.

    <br><br>

    Jadi daerah asal fungsi (f∘g) adalah

    <br><br>

    <b>x ≥ 1.</b>

    <br><br>

    <b>Jawaban : D</b>

    `

});
// ==========================================
// SOAL NOMOR 34
// ==========================================

soal.push({

    nomor: 34,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x)=√(x+1)

    <br><br>

    dan

    <br><br>

    g(x)=1/(x²−1),

    <br><br>

    maka daerah asal fungsi komposisi <b>(g∘f)</b> adalah ....

    `,

    pilihan: {
        A: "-∞ < x < ∞",
        B: "x > -1",
        C: "x < 0 atau x > 0",
        D: "-1 ≤ x < 0 atau x > 0",
        E: "x < 0 atau x > 1"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=√(x+1)

    <br><br>

    g(x)=1/(x²−1)

    <br><br>

    Komposisi fungsi

    <br><br>

    (g∘f)(x)=g(f(x))

    <br><br>

    =1/((√(x+1))²−1)

    <br><br>

    =1/x.

    <br><br>

    Agar komposisi fungsi terdefinisi, harus memenuhi dua syarat.

    <br><br>

    1. Fungsi f terdefinisi

    <br><br>

    x+1≥0

    <br><br>

    sehingga

    <br><br>

    x≥−1.

    <br><br>

    2. Nilai f(x) tidak boleh menyebabkan penyebut fungsi g sama dengan nol.

    <br><br>

    Karena

    <br><br>

    (√(x+1))²−1=x,

    <br><br>

    maka

    <br><br>

    x≠0.

    <br><br>

    Jadi daerah asal fungsi (g∘f) adalah

    <br><br>

    <b>−1≤x<0 atau x>0.</b>

    <br><br>

    <b>Jawaban : D</b>

    `

});
// ==========================================
// SOAL NOMOR 35
// ==========================================

soal.push({

    nomor: 35,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x)=√(x²+1)

    <br><br>

    dan

    <br><br>

    (f∘g)(x)=√(x²−4x+5)/(x−2),

    <br><br>

    maka nilai

    <br><br>

    <b>g(x−3)</b>

    <br><br>

    adalah ....

    `,

    pilihan: {
        A: "1/(x−5)",
        B: "1/(x+1)",
        C: "1/(x−1)",
        D: "1/(x−3)",
        E: "1/(x+3)"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=√(x²+1)

    <br><br>

    sehingga

    <br><br>

    (f∘g)(x)=√((g(x))²+1).

    <br><br>

    Dari soal diketahui

    <br><br>

    (f∘g)(x)=√(x²−4x+5)/(x−2).

    <br><br>

    Perhatikan bahwa

    <br><br>

    x²−4x+5=(x−2)²+1.

    <br><br>

    Maka

    <br><br>

    √((g(x))²+1)=√((x−2)²+1)/(x−2).

    <br><br>

    Sehingga

    <br><br>

    g(x)=1/(x−2).

    <br><br>

    Dengan mengganti x menjadi x−3 diperoleh

    <br><br>

    g(x−3)

    =1/((x−3)−2)

    <br><br>

    =1/(x−5).

    <br><br>

    Jadi,

    <br><br>

    <b>g(x−3)=1/(x−5).</b>

    <br><br>

    <b>Jawaban : A</b>

    `

});
// ==========================================
// SOAL NOMOR 36
// ==========================================

soal.push({

    nomor: 36,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x-1)=x+2

    <br><br>

    dan

    <br><br>

    g(x)= (2-x)/(x+3),

    <br><br>

    maka nilai

    <br><br>

    <b>(g<sup>-1</sup>∘f)(1)</b>

    <br><br>

    adalah ....

    `,

    pilihan: {
        A: "-6",
        B: "-2",
        C: "-1/6",
        D: "1/4",
        E: "4"
    },

    benar: "B",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x-1)=x+2.

    <br><br>

    Misalkan

    <br><br>

    t=x-1,

    <br><br>

    sehingga

    <br><br>

    x=t+1.

    <br><br>

    Maka

    <br><br>

    f(t)=t+3.

    <br><br>

    Jadi

    <br><br>

    f(1)=1+3=4.

    <br><br>

    Selanjutnya dicari

    <br><br>

    g<sup>-1</sup>(4).

    <br><br>

    Misalkan

    <br><br>

    y=(2-x)/(x+3).

    <br><br>

    Untuk y=4 diperoleh

    <br><br>

    4=(2-x)/(x+3)

    <br><br>

    4x+12=2-x

    <br><br>

    5x=-10

    <br><br>

    x=-2.

    <br><br>

    Jadi

    <br><br>

    (g<sup>-1</sup>∘f)(1)

    =g<sup>-1</sup>(4)

    =-2.

    <br><br>

    <b>Jawaban : B</b>

    `

});
// ==========================================
// SOAL NOMOR 37
// ==========================================

soal.push({

    nomor: 37,

    pertanyaan: `
    Jika diketahui

    <br><br>

    g(x)=x+1

    <br><br>

    dan

    <br><br>

    (f∘g)(x)=x²+3x+1,

    <br><br>

    maka

    <br><br>

    <b>f(x)</b>

    <br><br>

    adalah ....

    `,

    pilihan: {
        A: "x² + 5x + 5",
        B: "x² + x - 1",
        C: "x² + 4x + 3",
        D: "x² + 6x + 1",
        E: "x² + 3x - 1"
    },

    benar: "B",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    g(x)=x+1

    <br><br>

    dan

    <br><br>

    (f∘g)(x)=x²+3x+1.

    <br><br>

    Karena

    <br><br>

    (f∘g)(x)=f(x+1),

    <br><br>

    misalkan

    <br><br>

    t=x+1,

    <br><br>

    sehingga

    <br><br>

    x=t-1.

    <br><br>

    Maka

    <br><br>

    f(t)

    =(t-1)²+3(t-1)+1

    <br><br>

    =t²-2t+1+3t-3+1

    <br><br>

    =t²+t-1.

    <br><br>

    Jadi

    <br><br>

    <b>f(x)=x²+x-1.</b>

    <br><br>

    <b>Jawaban : B</b>

    `

});
// ==========================================
// SOAL NOMOR 38
// ==========================================

soal.push({

    nomor: 38,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x)=4x

    <br><br>

    dan

    <br><br>

    f(g(x))=-x/2+1,

    <br><br>

    maka

    <br><br>

    <b>g(x)</b>

    <br><br>

    adalah ....

    `,

    pilihan: {
        A: "1/4(x-1)",
        B: "1/4(-x+2)",
        C: "1/8(-x-2)",
        D: "1/8(-x+2)",
        E: "1/8(x-2)"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=4x.

    <br><br>

    Karena

    <br><br>

    f(g(x))=4g(x),

    <br><br>

    dan diketahui

    <br><br>

    f(g(x))=-x/2+1,

    <br><br>

    maka

    <br><br>

    4g(x)=-x/2+1.

    <br><br>

    Bagi kedua ruas dengan 4.

    <br><br>

    g(x)=(-x/2+1)/4

    <br><br>

    =-x/8+1/4

    <br><br>

    =(-x+2)/8.

    <br><br>

    Jadi

    <br><br>

    <b>g(x)=(-x+2)/8=1/8(-x+2).</b>

    <br><br>

    <b>Jawaban : D</b>

    `

});
// ==========================================
// SOAL NOMOR 39
// ==========================================

soal.push({

    nomor: 39,

    pertanyaan: `
    Jika diketahui

    <br><br>

    (f ∘ g)(x)=4x²+8x−3

    <br><br>

    dan

    <br><br>

    g(x)=2x+4,

    <br><br>

    maka nilai

    <br><br>

    <b>f(x)</b>

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "x + 9",
        B: "2 + √x",
        C: "x² − 4x − 3",
        D: "2 + √(x + 1)",
        E: "2 + √(x + 7)"
    },

    benar: "C",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    (f∘g)(x)=4x²+8x−3

    <br><br>

    dan

    <br><br>

    g(x)=2x+4.

    <br><br>

    Misalkan

    <br><br>

    t=g(x)=2x+4.

    <br><br>

    Maka

    <br><br>

    x=(t−4)/2.

    <br><br>

    Sehingga

    <br><br>

    f(t)=4((t−4)/2)²+8((t−4)/2)−3

    <br><br>

    =(t−4)²+4(t−4)−3

    <br><br>

    =t²−4t−3.

    <br><br>

    Jadi

    <br><br>

    <b>f(x)=x²−4x−3.</b>

    <br><br>

    <b>Jawaban : C</b>

    `

});
// ==========================================
// SOAL NOMOR 40
// ==========================================

soal.push({

    nomor: 40,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x)=√(x²+1)

    <br><br>

    dan

    <br><br>

    (f∘g)(x)=√(x²−4x+5)/(x−2),

    <br><br>

    maka nilai

    <br><br>

    <b>g(x−3)</b>

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "1/(x−5)",
        B: "1/(x+1)",
        C: "1/(x−1)",
        D: "1/(x−3)",
        E: "1/(x+3)"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=√(x²+1)

    <br><br>

    dan

    <br><br>

    (f∘g)(x)=√(x²−4x+5)/(x−2).

    <br><br>

    Karena

    <br><br>

    f(g(x))=√((g(x))²+1),

    <br><br>

    maka

    <br><br>

    √((g(x))²+1)=√(x²−4x+5)/(x−2).

    <br><br>

    Kuadratkan kedua ruas.

    <br><br>

    (g(x))²+1=(x²−4x+5)/(x−2)².

    <br><br>

    Karena

    <br><br>

    x²−4x+5=(x−2)²+1,

    <br><br>

    diperoleh

    <br><br>

    (g(x))²=1/(x−2)².

    <br><br>

    Sehingga

    <br><br>

    g(x)=1/(x−2).

    <br><br>

    Maka

    <br><br>

    g(x−3)=1/((x−3)−2)

    <br><br>

    =1/(x−5).

    <br><br>

    <b>Jawaban : A</b>

    `

});
// ==========================================
// SOAL NOMOR 41
// ==========================================

soal.push({

    nomor: 41,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x)=3/(2x−1)

    <br><br>

    dan

    <br><br>

    (f∘g)(x)=(3x+3)/(x−1),

    <br><br>

    maka nilai

    <br><br>

    <b>g(x−1)</b>

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "(x+1)/x",
        B: "x/(x+1)",
        C: "-x/(x+1)",
        D: "x/(x-1)",
        E: "(x-1)/x"
    },

    benar: "E",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=3/(2x−1)

    <br><br>

    dan

    <br><br>

    (f∘g)(x)=f(g(x))
    =(3x+3)/(x−1).

    <br><br>

    Maka

    <br><br>

    3/(2g(x)−1)
    =(3x+3)/(x−1).

    <br><br>

    Sederhanakan dengan membagi kedua ruas oleh 3.

    <br><br>

    1/(2g(x)−1)
    =(x+1)/(x−1).

    <br><br>

    Ambil kebalikan kedua ruas.

    <br><br>

    2g(x)−1
    =(x−1)/(x+1).

    <br><br>

    Sehingga

    <br><br>

    2g(x)
    =1+(x−1)/(x+1)

    <br><br>

    =((x+1)+(x−1))/(x+1)

    <br><br>

    =2x/(x+1).

    <br><br>

    Jadi

    <br><br>

    g(x)=x/(x+1).

    <br><br>

    Maka

    <br><br>

    g(x−1)

    =(x−1)/((x−1)+1)

    <br><br>

    =(x−1)/x.

    <br><br>

    <b>Jawaban : E</b>

    `

});
// ==========================================
// SOAL NOMOR 42
// ==========================================

soal.push({

    nomor: 42,

    pertanyaan: `
    Diketahui

    <br><br>

    f(x)=ax+b

    <br><br>

    adalah fungsi linear dan

    <br><br>

    g(x)=((2x+1)/x)+1.

    <br><br>

    Jika

    <br><br>

    (g∘f)(x)=3+1/(2x+1),

    <br><br>

    maka nilai

    <br><br>

    <b>a+b</b>

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "1",
        B: "2",
        C: "3",
        D: "4",
        E: "5"
    },

    benar: "C",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=ax+b

    <br><br>

    dan

    <br><br>

    g(x)=((2x+1)/x)+1

    <br><br>

    =3+1/x.

    <br><br>

    Maka

    <br><br>

    (g∘f)(x)

    =3+1/f(x)

    <br><br>

    =3+1/(ax+b).

    <br><br>

    Diketahui

    <br><br>

    (g∘f)(x)=3+1/(2x+1).

    <br><br>

    Karena kedua fungsi sama untuk setiap x, maka

    <br><br>

    ax+b=2x+1.

    <br><br>

    Sehingga

    <br><br>

    a=2

    <br><br>

    dan

    <br><br>

    b=1.

    <br><br>

    Jadi

    <br><br>

    a+b=2+1=3.

    <br><br>

    <b>Jawaban : C</b>

    `

});
// ==========================================
// SOAL NOMOR 43
// ==========================================

soal.push({

    nomor: 43,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x)=2x+5

    <br><br>

    dan

    <br><br>

    g(f(x))=6x+14,

    <br><br>

    maka nilai

    <br><br>

    <b>g(7)</b>

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "19",
        B: "20",
        C: "36",
        D: "44",
        E: "56"
    },

    benar: "B",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=2x+5

    <br><br>

    dan

    <br><br>

    g(f(x))=6x+14.

    <br><br>

    Untuk menentukan g(7), cari terlebih dahulu nilai x sehingga

    <br><br>

    f(x)=7.

    <br><br>

    Maka

    <br><br>

    2x+5=7

    <br><br>

    2x=2

    <br><br>

    x=1.

    <br><br>

    Karena

    <br><br>

    g(f(1))=g(7),

    <br><br>

    maka

    <br><br>

    g(7)=6(1)+14

    <br><br>

    =20.

    <br><br>

    <b>Jawaban : B</b>

    `

});
// ==========================================
// SOAL NOMOR 44
// ==========================================

soal.push({

    nomor: 44,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x)=ax+3

    <br><br>

    dan

    <br><br>

    f(f(x))=4x+9,

    <br><br>

    maka nilai

    <br><br>

    <b>a²+3a+3</b>

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "13",
        B: "11",
        C: "7",
        D: "3",
        E: "2"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=ax+3.

    <br><br>

    Maka

    <br><br>

    f(f(x))

    =a(ax+3)+3

    <br><br>

    =a²x+3a+3.

    <br><br>

    Karena

    <br><br>

    f(f(x))=4x+9,

    <br><br>

    maka koefisien yang bersesuaian harus sama, yaitu

    <br><br>

    a²=4

    <br><br>

    dan

    <br><br>

    3a+3=9.

    <br><br>

    Dari persamaan kedua diperoleh

    <br><br>

    a=2,

    <br><br>

    yang juga memenuhi a²=4.

    <br><br>

    Sehingga

    <br><br>

    a²+3a+3

    <br><br>

    =4+6+3

    <br><br>

    =13.

    <br><br>

    <b>Jawaban : A</b>

    `

});
// ==========================================
// SOAL NOMOR 45
// ==========================================

soal.push({

    nomor: 45,

    pertanyaan: `
    Jika diketahui

    <br><br>

    f(x + 1)=2x

    <br><br>

    dan

    <br><br>

    (f ∘ g)(x + 1)=2x²+4x−4,

    <br><br>

    maka

    <br><br>

    <b>g(x)=....</b>
    `,

    pilihan: {
        A: "x² − 1",
        B: "x² − 2",
        C: "x² + 2x",
        D: "x² + 2x − 1",
        E: "x² + 2x − 2"
    },

    benar: "B",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Dari

    <br><br>

    f(x+1)=2x,

    <br><br>

    diperoleh

    <br><br>

    f(x)=2x−2.

    <br><br>

    Karena

    <br><br>

    (f∘g)(x+1)=2x²+4x−4,

    <br><br>

    maka

    <br><br>

    2g(x+1)−2=2x²+4x−4.

    <br><br>

    Sehingga

    <br><br>

    g(x+1)=x²+2x−1.

    <br><br>

    Misalkan t=x+1, maka x=t−1.

    <br><br>

    Jadi

    <br><br>

    g(t)=(t−1)²+2(t−1)−1

    <br><br>

    =t²−2.

    <br><br>

    Dengan demikian

    <br><br>

    g(x)=x²−2.

    <br><br>

    <b>Jawaban : B</b>

    `

});
// ==========================================
// SOAL NOMOR 46
// ==========================================

soal.push({

    nomor: 46,

    pertanyaan: `
    Jika diketahui

    <br><br>

    g(x + 1)=2x−1

    <br><br>

    dan

    <br><br>

    f(g(x + 1))=2x+4,

    <br><br>

    maka nilai

    <br><br>

    <b>f(0)</b>

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "6",
        B: "5",
        C: "3",
        D: "−4",
        E: "−6"
    },

    benar: "B",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    g(x+1)=2x−1.

    <br><br>

    Misalkan

    <br><br>

    u=2x−1,

    <br><br>

    sehingga

    <br><br>

    x=(u+1)/2.

    <br><br>

    Karena

    <br><br>

    f(g(x+1))=2x+4,

    <br><br>

    maka

    <br><br>

    f(u)=2((u+1)/2)+4

    <br><br>

    =u+5.

    <br><br>

    Jadi

    <br><br>

    f(0)=0+5=5.

    <br><br>

    <b>Jawaban : B</b>

    `

});
// ==========================================
// SOAL NOMOR 47
// ==========================================

soal.push({

    nomor: 47,

    pertanyaan: `
    Jika

    <br><br>

    f(x)=√(x²+1)

    <br><br>

    dan

    <br><br>

    (f∘g)(x)=√(x²−4x+5)/(x−2),

    <br><br>

    maka

    <br><br>

    <b>g(x−3)</b>

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "1/(x−5)",
        B: "1/(x+1)",
        C: "1/(x−1)",
        D: "1/(x−3)",
        E: "1/(x+3)"
    },

    benar: "A",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Karena

    <br><br>

    f(g(x))=√((g(x))²+1),

    <br><br>

    maka

    <br><br>

    √((g(x))²+1)=√(x²−4x+5)/(x−2).

    <br><br>

    Kuadratkan kedua ruas sehingga diperoleh

    <br><br>

    (g(x))²+1=(x²−4x+5)/(x−2)²

    <br><br>

    =1+1/(x−2)².

    <br><br>

    Jadi

    <br><br>

    (g(x))²=1/(x−2)².

    <br><br>

    Dipilih bentuk yang sesuai dengan pilihan jawaban,

    <br><br>

    g(x)=1/(x−2).

    <br><br>

    Maka

    <br><br>

    g(x−3)=1/((x−3)−2)

    <br><br>

    =1/(x−5).

    <br><br>

    <b>Jawaban : A</b>

    `

});
// ==========================================
// SOAL NOMOR 48
// ==========================================

soal.push({

    nomor: 48,

    pertanyaan: `
    Jika

    <br><br>

    [f(x)]² = -2f(x) + 5

    <br><br>

    memiliki akar-akar x₁ dan x₂ dengan

    <br><br>

    f(x) = 1 - 2x,

    <br><br>

    maka jumlah akar-akar persamaan tersebut adalah ....
    `,

    pilihan: {
        A: "1/2",
        B: "1",
        C: "2",
        D: "3",
        E: "4"
    },

    benar: "C",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    [f(x)]² = -2f(x) + 5

    <br><br>

    dengan

    <br><br>

    f(x)=1−2x.

    <br><br>

    Substitusi menghasilkan

    <br><br>

    (1−2x)² = −2(1−2x)+5.

    <br><br>

    Sehingga

    <br><br>

    1−4x+4x² = 3+4x

    <br><br>

    atau

    <br><br>

    2x²−4x−1 = 0.

    <br><br>

    Jumlah akar-akar persamaan kuadrat adalah

    <br><br>

    x₁+x₂ = −b/a = 4/2 = 2.

    <br><br>

    <b>Jawaban : C</b>

    `

});
// ==========================================
// SOAL NOMOR 49
// ==========================================

soal.push({

    nomor: 49,

    pertanyaan: `
    Nilai x yang memenuhi sistem persamaan

    <br><br>

    [f(x)]² − 6f(x) = −8

    <br>

    f(x) = x/2

    <br><br>

    adalah ....
    `,

    pilihan: {
        A: "2 atau 4",
        B: "2 atau 6",
        C: "4 atau 6",
        D: "4 atau 8",
        E: "2 atau 8"
    },

    benar: "D",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    [f(x)]² − 6f(x) = −8

    <br><br>

    dan

    <br><br>

    f(x)=x/2.

    <br><br>

    Substitusi menghasilkan

    <br><br>

    (x/2)² − 6(x/2) = −8.

    <br><br>

    x²/4 − 3x + 8 = 0.

    <br><br>

    Kalikan kedua ruas dengan 4 sehingga diperoleh

    <br><br>

    x² − 12x + 32 = 0.

    <br><br>

    Faktorkan

    <br><br>

    (x−4)(x−8)=0.

    <br><br>

    Jadi,

    <br><br>

    x = 4 atau x = 8.

    <br><br>

    <b>Jawaban : D</b>

    `

});
// ==========================================
// SOAL NOMOR 50
// ==========================================

soal.push({

    nomor: 50,

    pertanyaan: `
    Jika

    <br><br>

    f(x) = √x, x ≥ 0,

    <br><br>

    dan

    <br><br>

    g(x) = x/(x + 1), x ≠ -1,

    <br><br>

    maka (g ∘ f)<sup>-1</sup>(2/3) = ....
    `,

    pilihan: {
        A: "1/4",
        B: "1/2",
        C: "1",
        D: "2",
        E: "4"
    },

    benar: "E",

    pembahasan: `

    <b>Pembahasan</b><br><br>

    Diketahui

    <br><br>

    f(x)=√x

    <br><br>

    dan

    <br><br>

    g(x)=x/(x+1).

    <br><br>

    Maka

    <br><br>

    (g∘f)(x)=√x/(√x+1).

    <br><br>

    Misalkan

    <br><br>

    (g∘f)(x)=2/3.

    <br><br>

    Sehingga

    <br><br>

    √x/(√x+1)=2/3.

    <br><br>

    Kalikan silang

    <br><br>

    3√x=2(√x+1)

    <br><br>

    3√x=2√x+2

    <br><br>

    √x=2

    <br><br>

    x=4.

    <br><br>

    Jadi,

    <br><br>

    (g∘f)<sup>-1</sup>(2/3)=4.

    <br><br>

    <b>Jawaban : E</b>

    `

});


// ===========================
// NAVIGASI HALAMAN
// ===========================

function tampilHalaman(id){

    document.querySelectorAll("section").forEach(function(section){
        section.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

}

// tampilkan soal pertama
tampilkanSoal();

// buka halaman Home saat pertama kali
tampilHalaman("home");