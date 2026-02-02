# Interaktivní infografika: BIM, LiDAR a 3D projekty

Tento projekt obsahuje jednoduchou, ale výstižnou webovou aplikaci, která prezentuje výhody propojení technologií BIM (Building Information Modeling), LiDAR a plnohodnotné 3D projekce ve stavebnictví. Stránka vysvětluje náš pracovní postup, vyjmenovává nezbytné dokumenty pro přípravu projektu, ukazuje, v čem jsou konkurenti nepřipraveni, a popisuje očekávané technologické trendy.

## Struktura projektu

```
infographic_site/
├── index.html   – Hlavní stránka infografiky
├── style.css    – Kaskádové styly a animace
├── script.js    – Kód pro dynamické grafy a interakce
└── README.md    – Tento soubor s popisem
```

## Použití

1. **Lokální spuštění** – Pokud chcete aplikaci zobrazit lokálně, otevřete soubor `index.html` ve webovém prohlížeči.
2. **Nasazení na Netlify nebo Vercel** – Projekt je čistě statický, takže k jeho nasazení stačí nahrát obsah adresáře `infographic_site` do repozitáře na GitHubu a propojit jej s Netlify (nebo Vercel). Netlify automaticky detekuje, že se jedná o statickou stránku, a v nastavení projektu není třeba žádné speciální build příkazy.
3. **Úpravy** – Pro změnu textů, barvy nebo animací upravte odpovídající soubory v tomto adresáři. Obsah je oddělený (HTML, CSS, JS) a snadno upravitelný.

## Obsah infografiky

Infografika je rozdělena do několika bloků:

* **Úvod** – Stručně vysvětluje digitální revoluci ve stavebnictví a graficky srovnává naše schopnosti s konkurencí (pomocí interaktivního grafu).
* **Náš postup** – Prezentuje jednotlivé kroky našeho procesu (LiDAR skenování → zpracování dat → tvorba BIM modelu → validace → plnohodnotný 3D projekt → stavba) ve formě časové osy s ikonami.
* **Potřebná dokumentace** – Přehled dokumentů, které klient předává (existující výkresy, geodetické měření, stavební výkaz výměr apod.) a dokumentů, jež připravujeme my (BIM model, výkaz materiálů, 3D vizualizace atd.).
* **Konkurence nepřipravená** – Vypichuje oblasti, ve kterých tradiční firmy zaostávají: absence přesného skenování, reliance na 2D podklady, neschopnost včas chytit kolize, chybějící koordinace mezi profesemi apod.
* **Budoucnost** – Přibližuje očekávané trendy v oblasti LiDARu a BIM (AI pro extrakci prvků, digital twins, rozšířená realita). Tyto informace vycházejí z aktuálních studií a článků.

## externí zdroje a licence

Projekt využívá pouze knihovny dostupné přes veřejné CDN:

- [Chart.js](https://www.chartjs.org/) – zobrazování grafů (nahráno přes CDN). 
- [Font Awesome](https://fontawesome.com/) – ikony pro časovou osu (nahráno přes CDN). 
- Animace a styly jsou vytvořené ručně v CSS.

## Jak přispět

Rádi uvítáme návrhy na vylepšení designu, obsahu nebo interaktivity. Můžete návrhy otevřít formou *pull requestu* nebo *issue*.
