---
title: "Felkészülés a második ZH-ra"
date: "2026-12-03"
subject: ["kétdimenziós tömb", "struktúra", "struct", "mező", "pontoperátor", "struktúrák tömbje", "beágyazott ciklus", "összegzés", "sorösszeg", "oszlopösszeg", "lineáris keresés", "minimumkiválasztás", "maximumkiválasztás"]
author: Fekete János
---

# 1. Kétdimenziós tömbök
A kétdimenziós tömb azonos típusú adatokat tárol sorokba és oszlopokba rendezve.

```c
int adatok[2][3] =
{
    {4, 7, 5},
    {8, 3, 6}
};
```
A tömbnek:
- 2 sora;
- 3 oszlopa;
- összesen 6 eleme

van.


Az első index a sort, a második az oszlopot jelöli:
```c
printf("%d\n", adatok[0][0]); /* Első sor, első oszlop: 4. */
printf("%d\n", adatok[1][2]); /* Második sor, harmadik oszlop: 6. */

adatok[0][1] = 9;            /* Az első sor második elemének módosítása. */
```
Az érvényes indexek:
```
Sorindexek:    0, 1
Oszlopindexek: 0, 1, 2
```
A felhasználónak megjelenített sorszám és a tömbindex között egy a különbség:
```
sorszám = index + 1
index = sorszám - 1
```

# 2. Bejárás, feltöltés és megjelenítés
A teljes tömb bejárásához két beágyazott ciklust használunk.

```c
Download
int adatok[2][3] = {0};

/* Feltöltés: a külső ciklus a sorokat, a belső az oszlopokat járja be. */
for (int sor = 0; sor < 2; sor++)
{
    for (int oszlop = 0; oszlop < 3; oszlop++)
    {
        printf("%d. sor, %d. oszlop: ", sor + 1, oszlop + 1);
        scanf("%d", &adatok[sor][oszlop]);
    }
}

/* Táblázatos kiírás: egy teljes sor után törünk sort. */
for (int sor = 0; sor < 2; sor++)
{
    for (int oszlop = 0; oszlop < 3; oszlop++)
    {
        printf("%4d", adatok[sor][oszlop]);
    }

    printf("\n");
}
```
## Fontos szabályok:

- A ciklusfeltételben `<` szerepel, nem `<=`.
- A tömbelem alakja mindig `adatok[sor][oszlop]`.
- Beolvasáskor `&` szükséges.
- A táblázatos kiírás sortörése a belső ciklus után következik.

# 3. Teljes összeg, sorösszeg és oszlopösszeg
A műveletek közötti fő különbség az összegváltozó nullázásának helye és a bejárás iránya.

```c
/* Teljes összeg: egyszer nullázunk a ciklusok előtt. */
int teljes_osszeg = 0;

for (int sor = 0; sor < 2; sor++)
{
    for (int oszlop = 0; oszlop < 3; oszlop++)
    {
        teljes_osszeg += adatok[sor][oszlop];
    }
}

/* Sorösszegek: minden sorhoz új összeg tartozik. */
for (int sor = 0; sor < 2; sor++)
{
    int sorosszeg = 0;

    for (int oszlop = 0; oszlop < 3; oszlop++)
    {
        sorosszeg += adatok[sor][oszlop];
    }

    printf("%d. sor összege: %d\n", sor + 1, sorosszeg);
}

/* Oszlopösszegek: minden oszlophoz új összeg tartozik. */
for (int oszlop = 0; oszlop < 3; oszlop++)
{
    int oszloposszeg = 0;

    for (int sor = 0; sor < 2; sor++)
    {
        oszloposszeg += adatok[sor][oszlop];
    }

    printf("%d. oszlop összege: %d\n", oszlop + 1, oszloposszeg);
}
```

| Művelet | Nullázás helye |
|---|---|
| Teljes összeg | Mindkét ciklus előtt |
| Sorösszeg | Minden sor elején |
| Oszlopösszeg | Minden oszlop elején |

Átlagszámításkor az összeadott elemek számával osztunk:
```c
double atlag = teljes_osszeg / 6.0;
```
# 4. Keresés és szélsőértékek
Egy kétdimenziós tömbelem helyét két indexszel tároljuk.

Az első találat keresése
```c
int keresett = 7;
int talalat_sor = -1;
int talalat_oszlop = -1;

for (int sor = 0; sor < 2; sor++)
{
    for (int oszlop = 0; oszlop < 3; oszlop++)
    {
        if (adatok[sor][oszlop] == keresett &&
            talalat_sor == -1)
        {
            talalat_sor = sor;
            talalat_oszlop = oszlop;
        }
    }
}

if (talalat_sor != -1)
{
    printf("Találat: [%d][%d]\n", talalat_sor, talalat_oszlop);
}
else
{
    printf("Nincs találat.\n");
}
```
> A -1 azt jelzi, hogy még nincs találat. A koordinátákat csak sikeres keresés után használjuk.

### Minimum és maximum
```c
int minimum = adatok[0][0];
int maximum = adatok[0][0];

int minimum_sor = 0;
int minimum_oszlop = 0;
int maximum_sor = 0;
int maximum_oszlop = 0;

for (int sor = 0; sor < 2; sor++)
{
    for (int oszlop = 0; oszlop < 3; oszlop++)
    {
        if (adatok[sor][oszlop] < minimum)
        {
            minimum = adatok[sor][oszlop];
            minimum_sor = sor;
            minimum_oszlop = oszlop;
        }

        if (adatok[sor][oszlop] > maximum)
        {
            maximum = adatok[sor][oszlop];
            maximum_sor = sor;
            maximum_oszlop = oszlop;
        }
    }
}
```
>A minimumot és maximumot valódi tömbelemből indítjuk. Szigorú `<` és `>` összehasonlítással az első előfordulás helyét tartjuk meg.

# 5. Struktúrák és struktúrák tömbje
A struktúra különböző típusú, összetartozó adatokat fog össze.

```c
#include <stdio.h>

/* A struktúratípus leírása. */
struct Foglalkozas
{
    int azonosito;
    char terem;
};

int main(void)
{
    /* Egyetlen struktúraváltozó. */
    struct Foglalkozas elso = {101, 'A'};

    /* Mezők elérése és módosítása pontoperátorral. */
    printf("Azonosító: %d\n", elso.azonosito);
    elso.terem = 'B';

    /* Két foglalkozás adatai egy struktúratömbben. */
    struct Foglalkozas foglalkozasok[2] =
    {
        {101, 'A'},
        {205, 'B'}
    };

    for (int i = 0; i < 2; i++)
    {
        printf("Foglalkozás: %d, terem: %c\n",
               foglalkozasok[i].azonosito,
               foglalkozasok[i].terem);
    }

    return 0;
}
```
Fontos alakok:
```c
struct Foglalkozas              /* A típus. */
elso.azonosito                  /* Egy változó mezője. */
foglalkozasok[i].azonosito      /* Egy tömbelem mezője. */
```

Beolvasáskor:
```c
scanf("%d", &foglalkozasok[i].azonosito);
scanf(" %c", &foglalkozasok[i].terem);
```

Szöveges mezőt karaktertömbbel adhatunk meg:
```c
struct Dokumentum
{
    char cim[50];
    int oldalszam;
};

struct Dokumentum dokumentum = {"Egri csillagok", 560};

printf("%s\n", dokumentum.cim);
```
A karaktertömbbe később nem írhatunk új szöveget egyszerű `=` értékadással.

# II. Közös programozási feladat

### Foglalkozások részvételi adatainak kezelése
A feladat célja Egy közösségi ház két foglalkozást szervez. Mindkét foglalkozást három alkalommal tartják meg.

A program:

- struktúrákban tárolja a foglalkozások azonosítóját és termét;
- kétdimenziós tömbben tárolja az alkalmak résztvevőszámait;
- összesíti és megvizsgálja az adatokat.

Ez a feladat megmutatja, hogy a struktúrák és a kétdimenziós tömbök hogyan egészíthetik ki egymást.

Az adatok kapcsolata
A foglalkozások alapadatai:
```c
struct Foglalkozas
{
    int azonosito;
    char terem;
};

struct Foglalkozas foglalkozasok[2] =
{
    {101, 'A'},
    {205, 'B'}
};
```

A részvételi adatok:
```
int resztvevok[2][3] = {0};
```
- A sorok a foglalkozásokat jelölik.
- Az oszlopok az alkalmakat jelölik.
- Egy érték az adott foglalkozás adott alkalmának résztvevőszáma.

| Sorindex | Foglalkozás | Terem | 1. alkalom | 2. alkalom | 3. alkalom |
|---:|---:|:---:|---:|---:|---:|
| `0` | 101 | A | 8 | 12 | 10 |
| `1` | 205 | B | 15 | 9 | 12 |

Az azonos sorindex kapcsolja össze az alapadatokat és a részvételi adatokat:
```c
foglalkozasok[0].azonosito   /* Az első foglalkozás azonosítója. */
foglalkozasok[0].terem      /* Az első foglalkozás terme. */
resztvevok[0][1]            /* Az első foglalkozás második alkalma. */
```

### Követelmények
A program:
- hozza létre a struktúratípust és az előre megadott foglalkozásokat;
- kérje be a hat résztvevőszámot beágyazott for ciklusokkal;
- negatív résztvevőszám esetén while ciklussal kérje újra az értéket;
- jelenítse meg a táblázatot a foglalkozások azonosítójával és termével;
- számítsa ki a részvételek teljes számát;
- számítsa ki a foglalkozásonkénti összegeket;
- számítsa ki az alkalmankénti összegeket;
- határozza meg a legkisebb és legnagyobb résztvevőszámot és azok helyét;
- kérjen be egy keresett résztvevőszámot;
- találat esetén írja ki az első találathoz tartozó foglalkozásazonosítót és alkalomsorszámot;
- találat hiányában írjon ki megfelelő üzenetet.

> A teljes összeg részvételeket jelent, nem különböző személyek számát. Ugyanaz az ember több alkalmon is részt vehet.

### Példa futás
```
Foglalkozások részvételi adatai
===============================

101. foglalkozás, 1. alkalom résztvevőszáma: 8
101. foglalkozás, 2. alkalom résztvevőszáma: 12
101. foglalkozás, 3. alkalom résztvevőszáma: 10

205. foglalkozás, 1. alkalom résztvevőszáma: 15
205. foglalkozás, 2. alkalom résztvevőszáma: 9
205. foglalkozás, 3. alkalom résztvevőszáma: 12

Az adatok:
Foglalkozás  Terem  1.  2.  3.
101          A      8  12  10
205          B     15   9  12

Részvételek teljes száma: 66

Foglalkozásonként:
101: 30 részvétel
205: 36 részvétel

Alkalmanként:
1. alkalom: 23 részvétel
2. alkalom: 21 részvétel
3. alkalom: 22 részvétel

Legkisebb résztvevőszám: 8
Foglalkozás: 101, alkalom: 1

Legnagyobb résztvevőszám: 15
Foglalkozás: 205, alkalom: 1

Keresett résztvevőszám: 12
Első találat: 101. foglalkozás, 2. alkalom
```

Fordítás:
```
gcc -std=c17 -Wall -Wextra -pedantic foglalkozasok.c -o foglalkozasok
```

Megoldás:
```c
#include <stdio.h>

struct Foglalkozas
{
    int azonosito;
    char terem;
};

int main(void)
{
    struct Foglalkozas foglalkozasok[2] =
    {
        {101, 'A'},
        {205, 'B'}
    };

    int resztvevok[2][3] = {0};
    int teljes_osszeg = 0;

    printf("Foglalkozások részvételi adatai\n");
    printf("===============================\n\n");

    /* A részvételi adatok beolvasása. */
    for (int sor = 0; sor < 2; sor++)
    {
        for (int oszlop = 0; oszlop < 3; oszlop++)
        {
            printf("%d. foglalkozás, %d. alkalom résztvevőszáma: ",
                   foglalkozasok[sor].azonosito,
                   oszlop + 1);

            scanf("%d", &resztvevok[sor][oszlop]);

            while (resztvevok[sor][oszlop] < 0)
            {
                printf("Nem negatív értéket adjon meg: ");
                scanf("%d", &resztvevok[sor][oszlop]);
            }
        }

        printf("\n");
    }

    /* A struktúrák alapadatai és a táblázat együtt jelennek meg. */
    printf("Az adatok:\n");
    printf("Foglalkozás  Terem  1.  2.  3.\n");

    for (int sor = 0; sor < 2; sor++)
    {
        printf("%d          %c   ",
               foglalkozasok[sor].azonosito,
               foglalkozasok[sor].terem);

        for (int oszlop = 0; oszlop < 3; oszlop++)
        {
            printf("%4d", resztvevok[sor][oszlop]);
        }

        printf("\n");
    }

    /* Sorösszegek és teljes összeg. */
    printf("\nFoglalkozásonként:\n");

    for (int sor = 0; sor < 2; sor++)
    {
        int sorosszeg = 0;

        for (int oszlop = 0; oszlop < 3; oszlop++)
        {
            sorosszeg += resztvevok[sor][oszlop];
        }

        teljes_osszeg += sorosszeg;

        printf("%d: %d részvétel\n",
               foglalkozasok[sor].azonosito,
               sorosszeg);
    }

    printf("\nRészvételek teljes száma: %d\n", teljes_osszeg);

    /* Oszlopösszegek. */
    printf("\nAlkalmanként:\n");

    for (int oszlop = 0; oszlop < 3; oszlop++)
    {
        int oszloposszeg = 0;

        for (int sor = 0; sor < 2; sor++)
        {
            oszloposszeg += resztvevok[sor][oszlop];
        }

        printf("%d. alkalom: %d részvétel\n",
               oszlop + 1, oszloposszeg);
    }

    /* A szélsőértékeket a már feltöltött tömbből inicializáljuk. */
    int minimum = resztvevok[0][0];
    int maximum = resztvevok[0][0];

    int minimum_sor = 0;
    int minimum_oszlop = 0;
    int maximum_sor = 0;
    int maximum_oszlop = 0;

    for (int sor = 0; sor < 2; sor++)
    {
        for (int oszlop = 0; oszlop < 3; oszlop++)
        {
            if (resztvevok[sor][oszlop] < minimum)
            {
                minimum = resztvevok[sor][oszlop];
                minimum_sor = sor;
                minimum_oszlop = oszlop;
            }

            if (resztvevok[sor][oszlop] > maximum)
            {
                maximum = resztvevok[sor][oszlop];
                maximum_sor = sor;
                maximum_oszlop = oszlop;
            }
        }
    }

    printf("\nLegkisebb résztvevőszám: %d\n", minimum);
    printf("Foglalkozás: %d, alkalom: %d\n",
           foglalkozasok[minimum_sor].azonosito,
           minimum_oszlop + 1);

    printf("\nLegnagyobb résztvevőszám: %d\n", maximum);
    printf("Foglalkozás: %d, alkalom: %d\n",
           foglalkozasok[maximum_sor].azonosito,
           maximum_oszlop + 1);

    /* A keresett érték első előfordulása. */
    int keresett = 0;
    int talalat_sor = -1;
    int talalat_oszlop = -1;

    printf("\nKeresett résztvevőszám: ");
    scanf("%d", &keresett);

    for (int sor = 0; sor < 2; sor++)
    {
        for (int oszlop = 0; oszlop < 3; oszlop++)
        {
            if (resztvevok[sor][oszlop] == keresett &&
                talalat_sor == -1)
            {
                talalat_sor = sor;
                talalat_oszlop = oszlop;
            }
        }
    }

    if (talalat_sor != -1)
    {
        printf("Első találat: %d. foglalkozás, %d. alkalom\n",
               foglalkozasok[talalat_sor].azonosito,
               talalat_oszlop + 1);
    }
    else
    {
        printf("Nincs ilyen résztvevőszám az adatok között.\n");
    }

    return 0;
}
```












