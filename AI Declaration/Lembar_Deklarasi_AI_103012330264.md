# Lembar Deklarasi Penggunaan AI

Muhammad Ghozy Abdurrahman · 103012330264 · Anggota 1 (data dan koordinator)

> “Saya, Muhammad Ghozy Abdurrahman / 103012330264, menyatakan bahwa saya menggunakan alat AI generatif dalam pengerjaan tugas ini. Seluruh interpretasi, insight, dan kesimpulan yang disampaikan merupakan hasil pemahaman saya sendiri.”

## Rincian penggunaan AI

| No | Nama Tools AI | Bagian yang Dibantu | Bentuk Bantuan / Tujuan Prompt | Tingkat Ketergantungan |
|---|---|---|---|---|
| 1 | Claude Code | Pemilihan dataset dan pengambilan data (`data.js`) | Mencari pilihan dataset, lalu mengambil data BPS 2015–2026 untuk dataset yang saya pilih | Tinggi |
| 2 | Claude Code | Dashboard awal (`index.html`, `style.css`, `app.js`, `README.md`) | Menulis kode empat grafik, kartu KPI, filter, tabel, dan animasi, lalu mengujinya | Tinggi |
| 3 | Claude Code | Sisa tugas dan repositori GitHub | Memeriksa tugas yang belum selesai dan memberi langkah mengganti nama repositori | Rendah |
| 4 | Claude Code | Pembagian tugas (`JOBDESC.md`) | Membagi proyek untuk 5 orang dan menulis draf pembagian tugas | Tinggi |
| 5 | Claude Code | Pemeriksaan data dan dashboard | Mencocokkan angka 2026 dengan tabel BPS, serta menguji kartu KPI dan tabel data | Tinggi |
| 6 | Claude Code | Dataset (`data.csv`) | Mengubah data dari `data.js` menjadi CSV dan memeriksa kesamaan nilainya | Tinggi |
| 7 | Claude Code | Animasi angka KPI (`hitungNaik` di `app.js`) | Menemukan dan memperbaiki angka negatif yang muncul sesaat di awal animasi | Tinggi |
| 8 | Claude Code | Laporan dan slide | Menyusun draf laporan dan slide untuk semua bagian, menghitung angka, mengambil screenshot, dan menguji situs yang online | Tinggi |
| 9 | Claude Code | Lembar deklarasi AI | Menulis draf dan memperbaiki lembar ini, menyalin riwayat chat, serta mengubah lembar Damar dan Aisya dari `.docx` ke `.md` | Tinggi |

Model yang dipakai adalah Claude Opus 5.6 dan Claude Sonnet 5.6.

## Prompt dan hasil

Prompt ditulis persis seperti yang dikirim. Percakapan lengkapnya ada di bagian Riwayat Chat di bawah.

### 1. Pemilihan dataset dan pengambilan data

- **Prompt:** “do this assignment, give me an option of dataset first” dengan lampiran soal, lalu “2”
- **Hasil:** empat pilihan dataset. Saya memilih nomor 2, kemiskinan menurut provinsi dari BPS, lalu datanya diambil untuk 2015–2026.

### 2. Dashboard awal

- **Prompt:** sama dengan nomor 1
- **Hasil:** dashboard dengan empat grafik, kartu KPI, filter, tabel, dan animasi, yang kemudian dikembangkan bersama anggota lain.

### 3. Sisa tugas dan repositori GitHub

- **Prompt:** “whats to do left? can you look up for the team member name and nim here https://github.com/ZerXXX0/AQX-Sport-Analytics”, “is it possible to change the repo name”, dan “still remains unchanged even though i ran the command, can you check”
- **Hasil:** daftar tugas yang belum selesai dan langkah mengganti nama repositori. NIM anggota tidak ditemukan.

### 4. Pembagian tugas

- **Prompt:** “can you divide the project for 5 person?” dan “generate an md for this specific jobdesc please”
- **Hasil:** pembagian kode, bagian laporan, dan slide untuk tiap anggota, lalu berkas `JOBDESC.md`.

### 5. Pemeriksaan data dan dashboard

- **Prompt:** “im the person 1, can you make sure that i already did the jobdesc?”
- **Hasil:** angka 2026 di `data.js` cocok dengan tabel BPS. Kartu KPI dan tabel data benar, tetapi ditemukan angka negatif di awal animasi KPI.

### 6. Dataset CSV

- **Prompt:** “make the data into csv, so it can be fetch easily”
- **Hasil:** `data.csv` berisi 432 baris, dan semua nilainya sama dengan `data.js`.

### 7. Perbaikan animasi KPI

- **Prompt:** “fix the bug please”
- **Hasil:** progres animasi di `hitungNaik` dibatasi agar tidak kurang dari 0. Setelah itu, angka negatif tidak muncul lagi dalam 6 kali pemuatan halaman.

### 8. Laporan dan slide

- **Prompt:** “buatkan saya laporan dan slide, create a new folder for the deliverables”, kiriman URL dashboard, dan “create the deliverables for all of the member not only me”
- **Hasil:** draf laporan 6 halaman dan 8 slide di folder `deliverables/`, serta pembaruan link demo di `README.md`.

### 9. Lembar deklarasi AI

- **Prompt:** “create my ai declaration on an md then put it inside the folder AI Declaration, also change the docx in there to an md”, “riwayat chat, instead of screenshot please”, “delete riwayat chat, and do this instead check my lembar deklarasi”, dan “fix the mistakes and rename all of them according to the rule, also convert the existing docx also”
- **Hasil:** lembar ini, `Lembar_Deklarasi_AI_103012300090.md`, dan `Lembar_Deklarasi_AI_Aisya_Zahra.md`.


# Riwayat Chat Anggota 1

Percakapan dengan Claude Code selama pengerjaan proyek, disalin apa adanya dari catatan percakapan di komputer. Waktu dalam WIB. Perintah dan berkas yang diproses Claude di antara pesan tidak ditampilkan. Riwayat ini berakhir saat lembar deklarasi pertama kali dibuat; prompt setelahnya dicantumkan di nomor 9.

## Percakapan 1: Pemilihan dataset dan dashboard awal

31 Desember 2026

### Anggota 1 (10.58)

*Lampiran: Final_Project.pdf*

> do this assignment, give me an option of dataset first

### Claude Opus 5.6 (10.59)

I'll check which sources actually work and have usable data before suggesting any.

The main sources respond. I still need to confirm that the BPS page holds real provincial figures, that BMKG works past its redirect, and which topics your earlier assignments already used.

BPS lists all 38 provinces, but I haven't seen actual values in the page yet, so I'll check that before listing it.

I tested the sources suggested in the brief, and these four have real data we can use:

| | Dataset | What I found | Charts it suits | Drawback |
|---|---|---|---|---|
| **1** | **Earthquakes in Indonesia, 2016–2025** (USGS) | 1,656 quakes of M5+ labelled Indonesia, with date, location, depth and magnitude | Line (per year), bar (by magnitude), doughnut (shallow/medium/deep), scatter (depth vs magnitude) | Popular topic, so other groups may choose it too |
| **2** | **Poverty by province, March 2026** (BPS) | 38 provinces, split into urban, rural and total | Bar (ranking), scatter (urban vs rural), doughnut (provinces by poverty level) | The page only loads 2026, so a trend line needs earlier years exported from BPS |
| **3** | **Air quality in 5 cities, 2025** (Open-Meteo) | Hourly PM2.5 for Jakarta, Bandung, Surabaya, Medan and Palembang, with no gaps | Line (monthly), bar (city comparison), doughnut (share of days by air quality level) | Values come from a model, not monitoring stations, and the report must say so |
| **4** | **Southeast Asia development indicators, 2000–2025** (World Bank) | 10 countries: GDP per capita, internet use, life expectancy and CO₂ | Line (trends), bar (ranking), scatter (GDP vs life expectancy) | Overlaps with the life expectancy data in your Assignment 3 folder |

**I recommend option 1.** It suits all four chart types in the brief without forcing any, and it works well with filters for year, magnitude and depth. It also gives you something to explain: the wider region I pulled (2,000 quakes, including neighbouring countries) peaked at 297 in 2019, against 159 in 2024.

Option 2 is the better choice if you'd rather present a social issue. The urban-rural gap is a clear story: in Aceh, poverty is 8.27% in urban areas and 14.66% in rural areas.

**AI rules in the brief:** you must declare AI use and attach screenshots of the prompts and responses, so start with this conversation. You also need to be able to explain the code and insights yourselves. I'll keep the code simple and draft the insights for your group to check and rewrite.

Which dataset do you want: 1, 2, 3 or 4? Once you choose, I'll build the dashboard in Indonesian, unless you'd prefer English.

### Anggota 1 (11.03)

> 2

### Claude Opus 5.6 (11.03)

Poverty by province it is. I'll load the chart design guidance and look for earlier years on BPS, so we can include a trend line.

The page lists earlier years (`listTahun`) but only loads 2026. I'll see how the site's own year selector requests the others, and read the design references at the same time.

BPS has data from 2007 to 2026. The component that loads each year is in a separate script file, so I'll find that next.

The page renders fine in headless Chrome. I'll check the screenshot to see how the years are switched.

The year selector is a normal dropdown. I'll step through 2015–2026 for poverty rate and number of poor people in two parallel tabs, and save the raw tables for checking.

All 12 years for the number of poor people are saved. The two poverty-rate tabs failed to load while competing with it, so I'll rerun that table in a single tab.

The number-of-poor data parses cleanly. Before retrying the poverty-rate page, I need to know if BPS is just slow or is limiting my requests. If it's limiting them, I should back off.

The dashboard files are written. The poverty rate for 2015–2025 is still pending, but 2026 is complete, so I can already test the layout on desktop and phone.

No errors and no sideways overflow at either size, and the headline numbers match BPS. Next I'll look at the screenshots.

My scraper saved those three tables after the header changed but before the rows had loaded. I'll refetch just those years and only save once the Indonesia row has a value.

The dashboard is built and working on your computer, but it isn't online yet because deploying needs your group's GitHub and Vercel accounts. Open [index.html](index.html) in a browser to try it.

**What's in it**
- **Charts:** a line chart of the trend, a bar ranking of provinces, a doughnut by island group, and an urban vs rural scatter plot.
- **Interaction:** tooltips, year and region filters, clicking a bar or dot to select a province, and clicking the legend to hide data.
- **Animation:** headline numbers count up, and the charts and cards animate in.
- **Data:** BPS figures for March 2015–2026, 420 province-year rows, with both sources linked on the page.

I tested it in Chrome at laptop and phone sizes, and everything above works. The provincial counts of poor people add up to BPS's national total every year.

**Patterns to discuss in your report**
- Papua Tengah has the highest poverty rate (30.41%), but 52.4% of Indonesia's poor people live in Java.
- From 2019 to 2021, urban poverty rose from 6.69% to 7.89%, while rural poverty only went from 12.85% to 13.10%.
- Rural poverty is higher than urban in 32 of 37 provinces. Jakarta is left out because it has no rural figure.

**Be ready to explain:** Papua and Papua Barat can't be compared directly before and after 2024, because new provinces were split from them. The page says this too.

**To put it online**
1. Fill in your names and NIMs in [README.md](README.md).
2. Create a public GitHub repository and upload `index.html`, `style.css`, `app.js`, `data.js` and `README.md`. Leave out the assignment PDF.
3. In Vercel, choose **Add New → Project**, import the repository and click **Deploy**.
4. Put the live URL in the README, then open it on a phone.

`data.js` isn't in the brief's folder structure; I kept the data separate so `app.js` is easier to read and explain. Remember to screenshot this chat for the AI declaration.

The report and slides are still to do. Look over the dashboard first, because any change means new screenshots. Then send me the live URL and your group's names and NIMs, and I'll draft both.

## Percakapan 2: Sisa tugas dan nama repositori

31 Desember 2026

### Anggota 1 (19.57)

> whats to do left? can you look up for the team member name and nim here https://github.com/ZerXXX0/AQX-Sport-Analytics

### Claude Sonnet 5.6 (19.57)

The README and team plan there only list "Person 1" to "Person 5". I'll search the rest of that repo, and read the project brief to work out what's left.

**No NIMs turned up in the AQX repo.** The README and [team plan](https://github.com/ZerXXX0/AQX-Sport-Analytics/blob/master/docs/team-plan.md) only say "Person 1" to "Person 5", and my text search of the rest (skipping CSVs and compressed data) found none.

The commit history does show these author names:

| Commit author | Commits |
|---|---|
| ZerXXX0 (the account that owns both repos, so presumably you) | 6 |
| Ghozy Abdurrahman | 5 |
| Dhamzyy335 | 3 |
| M Dani Riadi | 3 |
| Aisya Zahra | 2 |
| Ilham-Bashthotan | 2 |

These are Git display names, so they may not be full legal names. That's also six authors, and the brief allows 4–5 people per group. Please tell me who is in this group, with full names and NIMs.

**What's left** (from [Final_Project.pdf](Final_Project.pdf)):

1. **Deploy** to Vercel or similar, then test the URL on a phone and another laptop. The [README.md](README.md) demo link is still the `GANTI-DENGAN-URL-KELOMPOK` placeholder.
2. **Fill in team members** in the README, which currently has four blank slots.
3. **Write the report** (PDF, 4–6 pages): introduction, dataset, charts with screenshots and insights, interactivity and animation, deployment with a screenshot of the live URL, and conclusion.
4. **Make the slides** (at most 8, PDF or PPTX) and rehearse the 10-minute presentation.
5. **Prepare the AI declaration.** The brief requires a table of AI tools used, plus screenshots of the prompts and responses. If I or another AI helped with this project, include it. The wording mentions a "notebook", which looks like it came from another course template, so ask your lecturer where to put it.

**Already in place:** four charts (3 required), filters and tooltips, animation, source links on the page, and a public GitHub repo. Both JavaScript files pass a syntax check, but I haven't opened the dashboard in a browser.

I can draft the report and slides next; the deployment screenshot will have to wait until the site is live.

### Anggota 1 (20.08)

> is it possible to change the repo name

### Claude Sonnet 5.6 (20.08)

Yes. On GitHub, open [the repo's settings](https://github.com/ZerXXX0/Tubes/settings), change **Repository name** under General, and click **Rename**.

Then point your local copy at the new address:

```bash
git remote set-url origin https://github.com/ZerXXX0/NEW-NAME.git
```

- **Old links:** GitHub redirects the old URL, unless you later create another repo called `Tubes` under your account.
- **Local folder:** it can stay named `Tubes`.
- **Vercel:** it's easiest to rename before deploying, so the project picks up the new name. The site's URL is set in Vercel and can differ from the repo name.

A descriptive name such as `dashboard-kemiskinan-indonesia` would suit this project. If you rename it on GitHub and tell me the new name, I can update the remote for you.

### Anggota 1 (20.09)

> still remains unchanged even though i ran the command, can you check

### Claude Sonnet 5.6 (20.09)

Your command worked: the local remote now points to `dashboard-kemiskinan-indonesia`. The repo on GitHub hasn't been renamed, though. `ZerXXX0/Tubes` still loads normally, and the new name returns "not found". `git remote set-url` only changes the address saved on your computer.

To finish, open [the repo's settings](https://github.com/ZerXXX0/Tubes/settings), set **Repository name** to `dashboard-kemiskinan-indonesia`, and click **Rename**. Then check it with:

```bash
git ls-remote origin
```

If it lists a commit instead of an error, it's connected.

## Percakapan 3: Pembagian tugas, data, laporan, slide, dan deklarasi

1 Januari 2027

### Anggota 1 (19.02)

> can you divide the project for 5 person?

### Claude Sonnet 5.6 (19.02)

Here's a split where each person owns one part of the dashboard, one part of the report and about 2 minutes of the 10-minute presentation. The dashboard already looks built, so "owning" code means understanding it, testing it, improving it and explaining it.

| Person | Code to own | Report section (4–6 pages total) | Slides (8 max) | Other task |
|---|---|---|---|---|
| **1. Data and lead** | [data.js](data.js), KPI cards and count-up, data table | 1. Introduction, 2. Dataset | 1–2: title, topic and data | Check the numbers against BPS |
| **2. Trend chart** | Line chart (`grafikTren`, `perbaruiTren`) | 3. Visualisation: line chart | 3: trend insight | Compile the report into one PDF |
| **3. Ranking chart and filters** | Bar chart (`grafikPeringkat`), year and region filters, reset | 3. Visualisation: bar chart, 4. Interaction and animation | 4: province ranking | Lead the live demo |
| **4. Island and urban/rural charts** | Doughnut (`grafikPulau`) and scatter (`grafikKotaDesa`) | 3. Visualisation: both charts | 5–6: distribution, urban vs rural | Assemble the slides |
| **5. Design and deployment** | [index.html](index.html), [style.css](style.css), mobile layout, Vercel | 5. Deployment, 6. Conclusion | 7–8: deployment, conclusion | Finish [README.md](README.md), keep the repo public, test on a phone |

The chart logic for persons 2–4 is all in [app.js](app.js). To avoid merge conflicts, have each person work on their own branch and merge one at a time.

Things to sort out with the team:

- **Member list:** [README.md](README.md) has only 4 name slots, so add a fifth. The brief allows groups of 4–5.
- **Being able to explain the code:** the brief treats not being able to explain your own code as an academic integrity violation, so each person should walk through their part before presentation day.
- **AI declaration:** if anyone used AI, including this chat, the brief requires declaring it with screenshots of the prompts and responses. That section mentions a "notebook", which doesn't fit a web project, so ask your lecturer where to put it.

If you send me the five names and NIMs, I can add them to the README.

### Anggota 1 (19.06)

> generate an md for this specific jobdesc please

### Claude Opus 5.6 (19.07)

Written for: your four teammates, in Indonesian to match the README.

I created [JOBDESC.md](JOBDESC.md). For each of the 5 members it lists the code they own, a task checklist, their report section and slides, and what they should be able to explain to the lecturer. It also covers tasks for everyone, Git rules to avoid conflicts in `app.js`, and who is responsible for each deadline.

Before you share it:

- **Names:** replace `Nama 1 (NIM)` to `Nama 5 (NIM)` in the summary table.
- **Internal deadline:** I set day 12 for sending report sections and slides to the people compiling them. That date is mine, not from the brief, so change it if it doesn't suit you.
- **Visibility:** if you push it, the file will be in your public repo and your lecturer can see it. I haven't committed it.

### Anggota 1 (19.24)

> im the person 1, can you make sure that i already did the jobdesc?

### Claude Opus 5.6 (19.24)

I'll check each of your tasks against what's actually in the project, starting with the current jobdesc and the data.

The data is internally consistent, but the demo URL returned a 404. Next I'll test the KPIs and table in a real browser, recheck the URL, and compare figures with BPS, all in parallel.

Not yet. Your data and code tasks are nearly done, but I can't find your report sections or slides, and the live site is down.

| Your task | Status | What I found |
|---|---|---|
| Match `data.js` with BPS | 🟡 Mostly done | All 234 figures for 2026 match the BPS tables ([percentage](https://www.bps.go.id/id/statistics-table/2/MTkyIzI=/persentase-penduduk-miskin--p0--menurut-provinsi-dan-daerah.html), [number](https://www.bps.go.id/id/statistics-table/2/MTg1IzI=/jumlah-penduduk-miskin--ribu-jiwa--menurut-provinsi-dan-daerah.html)). I didn't compare 2015–2025 with those tables, but each year's provinces add up to the national total within rounding. |
| Test KPIs, count-up and table | 🟡 One bug | The table is right for all 12 years, and the final KPI values were right in all 18 cases I tried. |
| Write Introduction and Dataset | ❌ Not found | There's no report file in the project. |
| Make slides 1–2 | ❌ Not found | There are no slides in the project. |
| Monitor the team | 🟡 Needs action | See below. |

If the report and slides are in Google Docs or Canva, those two may already be done.

**The bug:** the poverty rate can flash a negative number when the page opens, such as -9,46%. It happened in 2 of 3 recorded page loads. The cause is in your function, `hitungNaik` ([app.js:239](app.js#L239)), where the animation progress can start below 0. It's a one-line fix.

**To chase as coordinator:**
- **Urgent, Person 5:** https://visdat-tugas-besar.vercel.app returns 404 `DEPLOYMENT_NOT_FOUND`. The brief counts a dashboard without a working public URL as unfinished.
- **Names:** [README.md](README.md) and [JOBDESC.md](JOBDESC.md) still have placeholder names and NIMs, and the README has only 4 slots.
- **Lecturer:** I can't tell whether you've done the day 7 checkpoint or asked where the AI declaration goes.

**Your next steps:** spot-check a few 2015–2025 figures on BPS, write your two report sections, and make your two slides. Also be ready to explain P0, how `data.js` is structured, and why 34 provinces became 38. I haven't changed any project files or ticked any boxes.

Want me to fix the negative number bug in `app.js`?

### Anggota 1 (19.28)

> make the data into csv, so it can be fetch easily

### Claude Opus 5.6 (19.29)

I created [data.csv](data.csv) from [data.js](data.js), and every value matches. It has 432 rows, one per region per year for 2015–2026:

`tahun, wilayah, pulau, persen_kota, persen_desa, persen_total, jumlah_kota, jumlah_desa, jumlah_total`

`persen_*` columns are percentages and `jumlah_*` columns are in thousands of people.

Fetch it with:

```js
const teks = await (await fetch('data.csv')).text();
const [kolom, ...baris] = teks.trim().split('\n').map((b) => b.split(','));
const data = baris.map((b) => Object.fromEntries(kolom.map((k, i) => [k, b[i]])));
```

- **Types:** every value arrives as text, so convert numbers with `Number()`. Check for empty cells first, because `Number('')` gives 0.
- **National rows:** the `Indonesia` rows have an empty `pulau`. Leave them out when summing provinces, or you'll count everyone twice.
- **Missing data:** empty cells mean BPS has no figure, such as rural Jakarta. The new Papua provinces have no rows before 2024.
- **One oddity:** rural Jakarta's `jumlah_desa` is 0 in 2016 but empty in every other year. I kept it as it is in `data.js`. The dashboard doesn't display that value.

The dashboard still reads `data.js`, so for now any data change has to be made in both files. I haven't committed the CSV.

I can switch the dashboard to fetch the CSV, which leaves one data file. The catch is that opening `index.html` by double-clicking would stop working. You'd need Live Server or the deployed site, and the README instructions would need updating.

Want me to switch the dashboard to load `data.csv` instead of `data.js`?

### Anggota 1 (19.30)

> fix the bug please

### Claude Opus 5.6 (19.30)

I fixed the bug: the KPI numbers no longer flash a negative value when the page opens. The change is in `hitungNaik` ([app.js:239-240](app.js#L239-L240)), where the animation progress now can't go below 0.

**Cause (useful if your lecturer asks):** the browser's timestamp for the first frame can be slightly earlier than the start time the code recorded. That made the progress negative, so the number started below 0.

**Checks after the fix:**
- I recorded 6 page loads frame by frame. None showed a negative number, and all ended at 8,07%. In 4 of them, the first frame was exactly 0,00%, where the fix had stopped it going negative.
- The table is still right for all 12 years, and so are the final KPI values in all 18 cases.
- My separate count-up check reported a failure, as it did in the same real-time test before the fix. It samples too late to catch the animation, and the recordings show the number counting up normally.

The fix added one line, so the `app.js` line numbers in [JOBDESC.md](JOBDESC.md) are now off by one for everything after line 239.

I haven't committed the fix or `data.csv`. The fix also won't be visible online until Person 5 gets the Vercel site working again, as it was returning a 404 when I last checked.

### Anggota 1 (21.15)

> buatkan saya laporan dan slide, create a new folder for the deliverables

### Claude Opus 5.6 (21.15)

Saya cek dulu kondisi proyek terbaru dan panduan format berkasnya. Sebagai Anggota 1, bagianmu adalah laporan bagian 1–2 dan slide 1–2, jadi itu yang saya buat.

Proyeknya sudah banyak berubah karena anggota lain sudah merge: ada peta, data korelasi, dan dataset baru. Saya baca versi terbarunya dulu supaya isi laporan cocok dengan dashboard yang sekarang.

Dataset kedua juga cocok: semua 429 sel tahun 2026 sama dengan tabel BPS. Sekarang saya buat dokumennya.

Versi pendek URL BPS menghasilkan 404, jadi di laporan saya tampilkan URL lengkapnya. Foto juga saya potong ulang supaya kredit tidak menutupi gambar. Setelah itu saya buat dan render keduanya.

Tema belum terpasang karena modulnya tidak ditemukan. Saya perbaiki jalurnya, render ulang slide, lalu periksa hasilnya.

Hasilnya sudah rapi. Ada dua perbaikan kecil: judul kolom "Jumlah (ribu jiwa)" terpotong canggung di slide 2, dan tanda bintang di catatan Tabel 3 kurang terbaca.

Ditulis untuk: dosen penguji dan kelas, lewat laporan dan slide gabungan kelompok.

Laporan dan slide bagianmu (Anggota 1) sudah ada di folder baru [deliverables/](deliverables/):

- **[Laporan, 2 halaman (Word)](deliverables/Laporan_Anggota1_Pendahuluan_dan_Dataset.docx):** bagian 1 Pendahuluan dan bagian 2 Dataset, sesuai struktur di soal.
- **[Slide 1–2 (PowerPoint)](deliverables/Slide_Anggota1_Judul_dan_Data.pptx):** slide judul dan slide data, dengan catatan pembicara sekitar 1 menit per slide. Warnanya mengikuti dashboard, jadi Anggota 4 bisa memakainya sebagai dasar slide 3–8.

Isinya mengikuti dashboard terbaru setelah teman-temanmu merge, termasuk peta dan data garis kemiskinan, P1, P2, dan Gini. Semua angka 2026 di kedua dataset cocok dengan enam tabel BPS. Angka 2015–2025 belum saya cocokkan satu per satu, dan laporan hanya menyebut pencocokan untuk 2026.

**Yang perlu kamu lakukan:**
1. **Isi nama dan NIM** kelima anggota di slide 1. Sekarang masih "Nama 1 (NIM)" dan seterusnya.
2. **Baca dan sesuaikan dengan kata-katamu sendiri**, terutama bagian 1.2 (alasan memilih topik). Menurut soal, insight harus hasil pemahamanmu sendiri.
3. **Cantumkan bantuan AI ini di deklarasi**, dengan screenshot percakapannya.
4. **Kirim** laporan ke Anggota 2 dan slide ke Anggota 4 untuk digabung.

**Untuk kelompok:**
- **URL demo di README masih 404** saat saya cek tadi, jadi tidak saya cantumkan di slide. Ini perlu segera dibereskan Anggota 5.
- **README belum menyebut** peta dan grafik konteks yang baru.

Folder `deliverables/` belum saya commit. Karena repo-nya publik, isi folder ini akan terlihat semua orang setelah di-push.

Saya hanya membuat bagianmu karena bagian lain dipegang anggota lain di [JOBDESC.md](JOBDESC.md). Kalau maksudmu laporan dan slide lengkap satu kelompok, beri tahu saya dan saya lanjutkan dari berkas ini.

### Anggota 1 (21.25)

> https://dashboard-kemiskinan-indonesia.vercel.app/

### Claude Opus 5.6 (21.25)

URL ini menjawab masalah 404 tadi. Saya cek dulu apakah situsnya aktif, memuat versi terbaru, dan semua grafiknya jalan.

URL barunya aktif, jadi masalah 404 selesai. URL itu sudah saya pasang di tiga tempat:

- **[README.md](README.md):** link demo yang lama (404) sudah diganti.
- **[Slide 1](deliverables/Slide_Anggota1_Judul_dan_Data.pptx):** URL ditulis di bawah judul.
- **[Laporan](deliverables/Laporan_Anggota1_Pendahuluan_dan_Dataset.docx), bagian 1.1:** URL bisa diklik, dan laporannya tetap 2 halaman.

**Hasil pengecekan situs:**
- **Versi:** semua berkas halaman, kode, dan data yang saya bandingkan sama persis dengan `master` terbaru. Perbaikan angka KPI negatif juga sudah ikut online.
- **Tampilan laptop:** KPI, peta, dan semua grafik muncul.
- **Tampilan HP:** di lebar 360, 390, dan 412 piksel, semua grafik pas di dalam kartunya. Ini simulasi di browser, jadi Anggota 5 tetap perlu mencobanya di HP sungguhan.

**Yang masih perlu dikerjakan:**
1. Isi nama dan NIM kelima anggota di slide 1 dan README.
2. Kabari Anggota 5 soal URL ini untuk bagian Deployment, termasuk screenshot URL aktif di browser.
3. Commit dan push README, karena di GitHub link-nya masih yang lama.

Vercel ikut menayangkan berkas lain di repo. `JOBDESC.md` dan PDF soal, misalnya, sudah bisa dibuka lewat URL itu. Kalau `deliverables/` ikut di-push, laporan dan slide kemungkinan besar juga bisa diunduh siapa saja. Kalau tidak mau begitu, kirim saja kedua berkas langsung ke Anggota 2 dan 4.

Mau saya commit dan push perubahan README saja, tanpa folder `deliverables/`?

### Anggota 1 (21.30)

> create the deliverables for all of the member not only me

### Claude Opus 5.6 (21.31)

Siap, saya lanjutkan menjadi laporan dan slide lengkap satu kelompok. Pertama saya ambil versi terbaru, hitung angka untuk semua grafik, dan cek bukti deployment supaya laporannya tidak menebak-nebak.

Screenshot browser asli berhasil. Skrip lain tersendat karena beberapa tab berbagi satu browser dan halaman memakai scroll halus. Saya pisahkan per browser dan ulangi.

Ada dua hal yang perlu diulang. Tes batang gagal karena batangnya berada di luar layar saat diklik, jadi itu salah tesnya. Popup Google Translate juga menutupi sebagian screenshot browser.

Semua 13 tes interaksi lulus. Screenshot peta dan dashboard diambil sebelum datanya selesai dimuat, jadi saya ambil ulang setelah peta benar-benar tampil.

Screenshot lain sudah bagus, tapi petanya kosong di lebar 900 piksel, padahal datanya sudah dimuat. Ini bisa jadi bug sungguhan di situs, jadi saya periksa di beberapa ukuran layar.

Petanya ternyata tampil normal di semua ukuran. Yang kosong hanya hasil alat screenshot saya, jadi situsnya tidak bermasalah. Semua bahan sudah lengkap, sekarang saya tulis laporan lengkapnya.

Laporan sekarang pas 6 halaman. Saya ambil ulang gambar tren, lalu membuat slide 3–8 dan lembar deklarasi AI yang diwajibkan soal.

Ditulis untuk: dosen penguji dan kelas (laporan dan slide), serta kelima anggota (lembar deklarasi AI).

Laporan dan slide lengkap untuk semua anggota sudah ada di [deliverables/](deliverables/):

- **[Laporan_Ruang_Setara.docx](deliverables/Laporan_Ruang_Setara.docx):** 6 halaman, keenam bagian sesuai soal, dengan screenshot dari situs live.
- **[Slide_Ruang_Setara.pptx](deliverables/Slide_Ruang_Setara.pptx):** 8 slide dengan catatan pembicara dan urutan demo.
- **[Deklarasi_AI_Kelompok.docx](deliverables/Deklarasi_AI_Kelompok.docx):** formulir per anggota sesuai format soal. Bantuan saya sudah dicatat di situ.

| Anggota | Laporan | Slide |
|---|---|---|
| 1 | 1–2 | 1–2 |
| 2 | 3.1 tren, 3.6 konteks | 3 |
| 3 | 3.4 peringkat, 4 interaktif | 4, memimpin demo di slide 7 |
| 4 | 3.2 peta, 3.3 pulau, 3.5 kota-desa | 5–6 |
| 5 | 5 deployment, 6 kesimpulan | 7–8 |

Peta dan grafik konteks belum ada di JOBDESC. Saya membaginya berdasarkan siapa yang membuatnya di Git, jadi ubah kalau keliru.

Fitur interaktif yang saya uji di situs live berfungsi semua: filter, tooltip, klik, legenda, dan pemutar peta.

**Sebelum dikumpulkan:**
1. **Isi nama dan NIM** di ketiga berkas, lalu simpan laporan sebagai PDF.
2. **Setiap anggota membaca dan menyesuaikan bagiannya sendiri.** Menurut soal, anggota yang tidak bisa menjelaskan bagiannya bisa dianggap melanggar integritas akademik.
3. **Cek bagian 5 dan 6.** Langkah deployment saya susun dari riwayat GitHub. Kendala dan rencana pengembangan adalah draf saya, jadi sesuaikan dengan pengalaman kalian.
4. **Lengkapi deklarasi AI.** M. Dani Riadi sudah punya lembar sendiri di folder `AI Declaration/`, jadi bantuan untuk laporan dan slide tinggal ditambahkan di sana.

**Catatan:**
- Grafik batang di laporan saya pendekkan supaya muat di halaman. Datanya tetap sama.
- `Slide_Anggota1_Judul_dan_Data.pptx` masih saya simpan karena sedang terbuka di LibreOffice. Isinya sudah masuk ke slide lengkap, jadi bisa dihapus setelah ditutup. Laporan versi lama sudah saya hapus.
- Belum ada yang saya commit, termasuk perubahan link di README.

### Anggota 1 (21.46)

> create my ai declaration on an md then put it inside the folder AI Declaration, also change the docx in there to an md

### Claude Opus 5.6 (21.46)

Saya baca dulu isi folder itu, supaya format deklarasimu sama dan tidak ada isi yang hilang saat docx diubah.

Kedua berkas sudah ada di folder `AI Declaration/`:

- **[Deklarasimu](AI%20Declaration/Lembar_Deklarasi_AI_Anggota1.md):** pernyataan dari soal, tabel enam bantuan AI, serta prompt asli dan hasilnya dari percakapan ini.
- **[Deklarasi Damar](AI%20Declaration/Lembar_Deklarasi_AI_103012300090.md):** tabelnya lengkap, dan keempat screenshot disimpan di [gambar/](AI%20Declaration/gambar/). Docx aslinya ada di Trash kalau masih diperlukan.

**Lengkapi deklarasimu:**
1. **Isi nama dan NIM.** Ganti juga `Anggota1` di nama berkas dengan NIM-mu, supaya sama dengan punya Damar.
2. **Tambahkan pemakaian AI di luar percakapan ini.** Saya hanya tahu yang terjadi di sini. Kalau versi awal dashboard atau datanya juga dibuat dengan AI, itu harus dicantumkan. Deklarasi yang tidak sesuai bisa diproses sebagai pelanggaran integritas akademik.
3. **Sisipkan screenshot.** Soal mewajibkan screenshot untuk setiap baris, yang menunjukkan nama platform, prompt, dan jawabannya. Saya tidak bisa mengambilnya dari layarmu.
4. **Cek tingkat ketergantungan.** Semuanya saya isi "Tinggi" karena drafnya memang saya yang buat.
5. **Pahami dan sesuaikan isi laporan sebelum menyerahkan lembar ini.** Kalimat pernyataannya menyebut semua insight adalah hasil pemahamanmu sendiri.

**Sampaikan ke Damar:** lembarnya belum memuat kalimat pernyataan “Saya, [Nama] / [NIM], menyatakan…” yang diwajibkan soal. Bantuan AI untuk laporan bagian 3.2, 3.3, dan 3.5 serta slide 5–6 juga belum tercatat. Keduanya tidak saya tambahkan karena itu pernyataan pribadi Damar.

Saya belum commit apa pun. Kalau folder ini di-push, nama, NIM, dan riwayat chat anggota akan terlihat publik di GitHub, dan kemungkinan juga di situs Vercel.
