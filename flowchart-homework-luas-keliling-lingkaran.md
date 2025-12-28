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
    ifIn1@{shape: diamond, label: "inputKe === 1"}
    ifIn2@{shape: diamond, label: "inputKe === 2"}
    ifIn3@{shape: diamond, label: "inputKe === 3"}
    inputMenu@{shape: lean-r, label: "input: menu"}
    menu1@{shape: diamond, label: "menu == 1"}
    menu2@{shape: diamond, label: "menu == 2"}
    hitungLuas@{shape: rect, label: "hitungLuas"}
    hitungKel@{shape: rect, label: "hitungKeliling"}
    
    inputr@{shape: lean-r, label: "input: r"}
    selesai@{shape: dbl-circ}
    inKe2@{label: "inputKe = 2"}
    inKe3@{label: "inputKe = 3"}

    outputLuas@{shape: lean-r, label: "output:
    #quot;Luas Lingkaran: #quot;+ hitungLuas"}
    outputKel@{shape: lean-r, label: "output:
    #quot;Luas Lingkaran: #quot;+ hitungKeliling"}

start-->init2-->ifIn1-->inputMenu-->inKe2-->ifIn2-->inputr
inputr-->inKe3-->ifIn3-->init-->menu1
menu1-->|true| hitungLuas-->outputLuas-->selesai
menu1-->|false| menu2
menu2-->|true| hitungKel-->outputKel-->selesai
```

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
    inputMenu@{shape: lean-r, label: "input: menu"}
    menu1@{shape: diamond, label: "menu == 1"}
    menu2@{shape: diamond, label: "menu == 2"}
    hitungLuas@{shape: rect, label: "hitungLuas"}
    hitungKel@{shape: rect, label: "hitungKeliling"}
    
    jariLuas@{shape: lean-r, label: "input: r"}
    jariKel@{shape: lean-r, label: "input: r"}
    selesai@{shape: dbl-circ}

start-->init-->init2-->inputMenu-->menu1
menu1-->|true| jariLuas-->hitungLuas-->selesai
menu1-->|false| menu2

menu2-->jariKel-->hitungKel-->selesai
```