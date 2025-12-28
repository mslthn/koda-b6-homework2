# Flowchart Menghitung Luas dan Keliling Lingkaran

```mermaid
flowchart TD
    start@{shape: circ}
    init@{shape: rect, label: "hitungLuas = phi * r * r
    hitungKeliling = 2 * phi * r"}
    init2@{shape: lean-r, label: "input: 
    menu = ' '
    r = 0
    phi = 3.14
    result = 0
    inputKe = 1"}
    menu1@{shape: diamond, label: "menu == 1"}
    menu2@{shape: diamond, label: "menu == 2"}
    hitungLuas@{shape: rect, label: "hitungLuas"}
    hitungKel@{shape: rect, label: "hitungKeliling"}
    jariLuas@{shape: lean-r, label: "input: r"}
    jariKel@{shape: lean-r, label: "input: r"}
    selesai@{shape: dbl-circ}

start-->init-->init2-->menu1
menu1-->|true| jariLuas-->hitungLuas-->selesai
menu1-->|false| menu2

menu2-->jariKel-->hitungKel-->selesai
```