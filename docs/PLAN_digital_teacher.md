# डिजिटल शिक्षिका + इंजिन पॅक — पूर्ण आराखडा (Road map)

मालकाने ठरवलेले: 2026-12-02/03. टप्पा 1 = 4थी + 7वी, फेब्रुवारीच्या शिष्यवृत्ती परीक्षांआधी.
डेमो: https://claude.ai/artifact/NiXzTeA3izdNFQRgGQTNry (v6).

---

## 0. ठरलेले नियम (कधीही मोडायचे नाहीत)

0. **8वी NMMS (आणि आज चालू असलेल्या बाकी batches) ला धक्का नाही.** त्या आजच्या रचनेनुसार (Admin ने बनवलेल्या tests, बँक, महा-Test) जशा चालू आहेत तशाच चालू राहतील. Digital Teacher च्या engine tests फक्त ज्या batch चे इंजिन तयार आहे (आज 4थी, 7वी) तिथेच दिसतील; बाकी batches साठी Digital Teacher आजसारखाच (Study Plan) वागेल. प्रत्येक बदलानंतर 8वी NMMS चा विद्यार्थी-प्रवाह तपासायचा. **Live झाल्यानंतरही 8वी मध्ये काहीही बदल नाही** (मालक 2026-12-03): 8वी चा Digital Teacher आजसारखाच Admin च्या data मधून tests देत राहील; इंजिनचा कोड 8वी साठी कधीच चालणार नाही (तपासणी: P8 चाचणी p8-nmms — इंजिन / पॅक / साठा शून्य).
1. **App जसे आहे तसेच राहील.** Home, Tests, Notes, Video, Plan, महा-Test, शिक्षक, पालक — सगळे आजसारखे. बदल फक्त: प्रश्न कुठून येतात.
2. **Digital Teacher tests देईल**; त्या app च्या **आजच्या test स्क्रीनमध्ये** उघडतील (माहितीचे पान + "▶ सुरू करा", 20 प्रश्न = 20 गुण, Submit, निकाल, उकल) आणि **Tests मध्ये धड्याखाली जमा** होतील.
3. **प्रत्येक धड्याच्या Test 1 सोपी, Test 2 मध्यम, Test 3 कठीण, Test 4 मिक्स सगळ्यांसाठी सारख्या** (शिक्षकांना त्यावर video बनवणे सोपे; app मध्ये video चे काम आत्ता नाही). नाव: "‹धडा› टेस्ट 1 सोपी" / English: "‹Lesson› Test 1 Easy". त्यानंतर 🎲 नवी टेस्ट (प्रत्येक वेळी नवे प्रश्न, video नाही).
4. **Lock नाही:** 60% (12/20) आले की शिक्षिका पुढची test सुचवते; विद्यार्थ्याने मागितली तर पुढची test लगेच.
5. **Render server व Cloudinary वर भार नाही.** सगळे प्रश्न विद्यार्थ्याच्या फोनवर / browser मध्ये बनतात; server ला फक्त निकाल (आजसारखेच). आकृत्या SVG — upload नाही.
6. **AI / LLM नाही.** शिक्षिका आपल्या नियमांनी व आपल्या इंजिनवर चालते.
7. **Pen ने सोडवणे — नंतर** (आता नाही).
8. **AAB एकदाच** (loader + Digital Teacher). नंतर इंजिनचे बदल पॅकने, साठा sync ने.
9. **Live फक्त**: नवा AAB Play वर publish झाल्यावर + मालकाचा "ok". तोपर्यंत सगळे local commits.
10. प्रत्येक पायरी: Desktop नमुना → स्वतंत्र तपासणी → संपूर्ण इंजिन ऑडिट → E2E (Admin → server → Student app) → मालकाचा "ok" → मगच पुढे.
11. माध्यम: मराठी (1 2 3), मराठी (१ २ ३), English, सेमी (गणित English + मराठी). मुलांना संदेश माध्यमाच्या भाषेतच.
12. आवाज: मराठीत प्रत्येक अंक/चिन्ह मराठी शब्दांत (36 + 42 → छत्तीस अधिक बेचाळीस).
13. Play rating: यशाच्या क्षणी, बक्षीस नाही, "आवडले का?" आधी विचारणे नाही, test चालू असताना नाही; "नंतर" → 15 दिवस, Play उघडले → 120 दिवस.
14. शिक्षकांसाठी फक्त "सूट" शब्द. Tokens / keys / PIN chat मध्ये नाहीत. Production DB मध्ये test data नाही.

---

## 1. रचना (Architecture)

```
 Admin (browser)                     Vercel (website, static)            विद्यार्थ्याचा फोन (app) / browser
 ───────────────                     ────────────────────────            ──────────────────────────────────
 इंजिन फाइल्स ──► pack build tool ──► /engine/manifest.json ──(नवी आवृत्ती असेल तरच)──► loader: सही तपास → साठव
 (सही: खाजगी किल्ली फक्त            /engine/pack-<v>.js                                    │
  मालकाच्या संगणकावर)                (≈300 KB gzip)                                         ▼
                                                                                  ENGINE (एकच दरवाजा)
 📚 साठा वाढवा ──► Render: sch-stock (आजसारखे)                                    ├─ Test 1–4 (seed, मूळ साठा)
                   + "साठा version" ──► आजच्या sync-state मध्ये ──► बदलला तरच ─────► ├─ 🎲 नव्या tests (मूळ + नवा साठा)
                     क्रमांक                          काही KB एकदा                   ├─ रोजचा सराव पेपर (seed = तारीख)
                                                                                   └─ महा-Test (seed = महा-Test id)
 Render server: फक्त निकाल (attempts) — आजसारखे                       ◄──────────── निकाल
```

### 1.1 इंजिनचा दरवाजा (`admin-app/engineApi.js`, apiVersion 1)
| फंक्शन | काम |
|---|---|
| `catalog(exam)` | विषय → धडे (मराठी नाव = key, `name_en`) |
| `make({exam, subject, lessons, count, level, lang, seed, base})` | प्रश्न (app च्या test format मध्ये: question, options, answer, explanation, image = SVG data, sol_image, steps, trick, key, lesson) |
| `similar({...})` | "असाच नवा प्रश्न" |
| `testName(lesson, no, level, lang)` | "चलन टेस्ट 1 सोपी" / "Money Test 1 Easy" |
| `paper({exam, pattern, lang, seed})` | **नवे** — परीक्षेच्या पद्धतीचा पूर्ण पेपर (रोजचा सराव / महा-Test) |
| `fixedTest({exam, subject, lesson, no, lang})` | **नवे** — Test 1–4: seed + **फक्त मूळ साठा** + ओळख-खूण तपास |
| `applyStock(items)` | **नवे** — sync ने आलेला साठा लावणे / काढणे |
| `version`, `apiVersion` | आवृत्ती व दरवाजाची आवृत्ती |

### 1.2 इंजिन पॅक (कोड)
- फाइल्स: figureGen, schGen, schLang, sch7, sch7Mr, sch7En, schFig, engineApi (+ साठ्याचे नियम `schStock` मधील "apply" भाग).
- `manifest.json`: version, apiVersion, minApp, file, sha256, size, ECDSA P-256 सही, built-at, Test 1–4 ओळख-खुणा (fingerprints).
- सही: खाजगी किल्ली फक्त मालकाच्या संगणकावर (`~/.nks-engine/`), backup pen-drive वर; सार्वजनिक किल्ली app मध्ये.
- Google Play: WebView मधील JavaScript — "interpreter" सूट; dex/JAR/.so कधीच नाही; पॅक फक्त प्रश्न बनवतो, नवीन फोन-परवानगी नाही.

### 1.3 साठा पॅक (data)
- Admin Save → Render वर साठा (आजसारखे) + `stock_version` +1.
- App चे आजचे sync-state त्यात `stock_version` आणते; बदलला तरच `GET /api/sch-stock/public?exam=&since=` (विद्यार्थी login; फक्त "वापरात" batches; काही KB) → फोनवर साठवणे.
- batch "⏸️ थांबवा" / "🗑️ काढा" → पुढच्या sync मध्ये फोनवरून गायब.
- Test 1–4 मध्ये नवा साठा **वापरला जात नाही** (मूळ साठाच) → video नेहमी जुळतात.

### 1.4 Test 1–4 गोठवणे (server शिवाय)
- Test = seed(`exam|subject|lesson|T#`) + मूळ साठा.
- प्रत्येक Test च्या 20 प्रश्नांची ओळख-खूण manifest मध्ये.
- पॅक build gate: कोणती Test बदलली तर **release थांबतो** व यादी दाखवतो. हेतुपूर्वक बदल असेल तर त्या test चे प्रश्न पॅकमध्ये "गोठवलेले" ठेवायचे किंवा video पुन्हा.
- Video: फक्त link (YouTube unlisted) — Admin मध्ये धडा → Test 1/2/3.

### 1.5 App मधील बदल (एकाच AAB मध्ये)
- `student-app/engineLoader.js`: बांधलेली प्रत + पॅक cache (IndexedDB) + सही तपास (WebCrypto ECDSA) + version / minApp / apiVersion तपास + अडचण → बांधलेल्या प्रतीवर परत + **kill switch** (sync मधून "पॅक बंद").
- Test player: `image` / उकलीमध्ये `data:image/svg+xml` स्वीकारणे (आज फक्त https png).
- Tests विभाग: धड्याखाली "Digital Teacher" tests दाखवणे (फोनवर जमा; पुन्हा सोडवा / उत्तरे पहा).
- Digital Teacher chat: आजचे काम, Test 1–4 / 🎲 नवी टेस्ट, निकालानंतरचे बोलणे, प्रगती, rating कार्ड, आवाज (मराठी अंक-शब्द).
- निकाल upload: आजच्या attempts API मध्ये (lesson + test name + Test no + level) → शिक्षक / पालक अहवालात दिसते.

---

## 2. पायऱ्या (क्रमाने) — प्रत्येकीला तपासणी व मालकाचा "ok"

| # | पायरी | काय तयार होईल | तपासणी | अंदाजे दिवस |
|---|---|---|---|---|
| **P0** | इंजिन तयारी | (1) अर्धवट `tools/engine-pack/audit.cjs` दुरुस्त + gate; (2) `htmlToSvg` (आकृत्या SVG, PNG नाही); (3) `engineApi`: `paper`, `fixedTest`, `applyStock`, `base` (मूळ साठा) | पूर्ण ऑडिट PASS; SVG आकृत्या PNG सारख्याच दिसतात (screenshot तुलना) | 1–2 |
| **P1** | इंजिन पॅक | build tool (एक फाइल, sha256, सही, manifest, Test 1–4 ओळख-खुणा), Vercel `/engine/`, **परत घ्या** (manifest जुन्या पॅककडे) | सही बदलली तर app नाकारते; gate चालते; परत घेणे चालते | 2 |
| **P2** | साठा sync | server: `stock_version` + public read route (हलका); app: sync मध्ये क्रमांक, बदलल्यास घेणे | नवी batch → फोनवर पुढच्या sync मध्ये; थांबवली → गायब; Test 1–4 बदलत नाहीत | 1–2 |
| **P3** | App loader | engineLoader, cache, सही, fallback, kill switch, SVG दाखवणे | internet नसताना पहिले उघडणे; नवा पॅक; खराब पॅक; जुना WebView | 2 |
| **P4** | Digital Teacher (मुख्य) | chat flow, Test 1–4 + 🎲, आजच्या test player मध्ये उघडणे, Tests मध्ये धड्याखाली जमा, 60% सल्ला (lock नाही, "पुढची test दे"), निकाल upload, प्रगती, rating, आवाज; free दिवस संपले की pay पान + शिक्षिकेचा संदेश | डेमोसारखे वागणे; निकाल शिक्षक-अहवालात; free / paid नियम | 4–5 |
| **P5** | Admin: Test 1–4 पाहणे | धडा → Test 1–4 preview (शिक्षक / Admin video बनवू शकतात), ओळख-खुणा; **video जोडणे आत्ता नाही** | Admin मधील Test 1 = फोनवरील Test 1 (प्रश्न-न-प्रश्न) | 1 |
| **P6** | सराव पेपर + weekly test | **Admin परवानगी** (चालू / बंद, दिवसाला किती पेपर); पेपर-पद्धती (4थी P1/P2, 7वी P1/P2, सेमी); seed = तारीख + इयत्ता + माध्यम + पेपर क्र.; "सराव पेपर दे"; **5 धडे झाले की weekly test** (आजचा weekly test ढाचा) | त्या दिवशी सगळ्यांना तोच पेपर; weekly test त्याच 5 धड्यांवर | 2–3 |
| **P7** | महा-Test प्रश्न इंजिनमधून | महा-Test बनवताना seed; प्रश्न browser मध्ये बनतात; बाकी flow (link, नावे, निकाल) तसाच | आजचा महा-Test flow न तुटता; server load कमी | 2 |
| **P8** | अहवाल जुळवणी | शिक्षक weekly report, पालक अहवाल, Me analytics मध्ये Digital Teacher tests | अहवालात धडा / Test नाव दिसते | 1 |
| **P9** | पूर्ण तपासणी | संपूर्ण इंजिन ऑडिट + सगळ्या flows चे E2E (local), emulator, खरा कमी किमतीचा Android फोन, offline, पॅक update / rollback, सही-छेडछाड, storage भरलेले, मराठी / English / १२३ / सेमी | सगळे PASS; Play pre-launch report स्वच्छ | 3–4 |
| **P10** | Release | version bumps (sw, package, bat, VERSION), **AAB फक्त मालक सांगेल तेव्हा**, Play internal testing → production → मग website live (push) — मालकाच्या "ok" नंतर | पहिल्या 3 दिवस निरीक्षण: पॅक download, त्रुटी, निकाल | 2–3 |

**एकूण ≈ 3–4 आठवडे** → जानेवारीच्या मध्यापर्यंत, परीक्षांच्या आधी.

---

## 3. धोके व उपाय

| धोका | उपाय |
|---|---|
| खराब पॅक सगळ्यांना जातो | ऑडिट gate; Test 1–4 gate; Vercel वर आधी "staging" manifest; एका क्लिकने परत; app ला kill switch |
| खाजगी किल्ली हरवली / फुटली | backup; app मध्ये 2 सार्वजनिक किल्ल्या (मुख्य + राखीव) — किल्ली बदलता येते |
| जुना WebView (ECDSA नाही) | असे फोन फक्त बांधलेली प्रत वापरतात (सुरक्षित), पॅक नाही |
| कमी किमतीचे फोन — प्रश्न बनायला वेळ | 20 प्रश्न मोजून पाहणे (लक्ष्य < 1.5 से.); आकृत्या SVG (हलके); गरज पडल्यास "बनवत आहे…" |
| पहिल्यांदा internet नाही | बांधलेली प्रत पूर्ण चालते |
| Test 1–4 बदलणे (video) | मूळ साठा + ओळख-खूण gate |
| चुकीचा साठा | आजची "तपासा" + Save नंतर आपोआप नमुना-प्रश्न तपासणी + "थांबवा" |
| Server load वाढणे | प्रश्न फोनवर; साठा version बदलल्यासच; पॅक Vercel वरून; मोजमाप: release नंतर Render requests |
| Cloudinary | काहीच upload नाही |
| Play धोरण | फक्त WebView JS; native नाही; rating नियम पाळणे |
| उत्तर चुकीचे / दोन बरोबर पर्याय | ऑडिट: सारख्या किमतीचे पर्याय, label बाहेर, एक युक्ती, mr/en उत्तर-अक्षर |
| भाषा गोंधळ | English माध्यमात मराठी अक्षर नाही (ऑडिट); १२३ मध्ये 0-9 नाही |

---

## 4. मालकाचे निर्णय (2026-12-03)

1. **Free विद्यार्थी:** पहिले दिवस **सगळे वापरता येईल** (सवय लागावी), त्यानंतर **subscription / pay पान** उघडेल व खरेदीसाठी शिक्षिका सांगेल. **निश्चित (2026-12-03): सगळ्या app साठी 3 दिवस सगळे उघडे, चौथ्या दिवसापासून pay पान** (आजची 5 दिवसांची window → 3; बदल नवीन AAB सोबत live).
1a. **Chat जतन नाही.** Tests आधीच धड्यानुसार जतन होतात, तेच "कुठे थांबलो" सांगतात. दुसऱ्या दिवशी शिक्षिका Tests वरून पुढचे काम सुचवते (उदा. "काल चलन टेस्ट 2 मध्यम 14/20 — आज टेस्ट 3 कठीण?"). फक्त एक छोटी नोंद phone वर: अर्धवट सोडलेली test (प्रश्न + दिलेली उत्तरे) → "अपूर्ण test पुढे सुरू करा"; submit झाली की ती नोंद पुसली जाते.
2. **Lock नाही — फक्त सल्ला:** 60% आले की शिक्षिका पुढची test सुचवते; पण विद्यार्थ्याने "पुढची test दे" म्हटले तर **पुढची test (Test 2, 3, 4 किंवा 🎲) लगेच द्यायची**. 🎲 नवी टेस्ट Test 1 नंतर कधीही.
3. **रोजचा सराव पेपर — Admin ठरवेल:** Admin एकदा परवानगी (चालू) दिली की सुरू; दिवसाला कितीही पेपर (Admin ठरवेल); बंद करता येईल.
4. **Weekly test:** विद्यार्थ्याने **5 धडे** केले की त्या 5 धड्यांवर एक weekly test (शिक्षिका आपोआप देईल / मागितल्यावर). आजचा weekly test चा ढाचा वापरायचा.
5. **Video वर आत्ता काम नाही — focus = test series.** Video शिक्षक आधीच जोडतात (teacher videos). नंतर: Admin मध्ये परवानगी → Admin चे video शिक्षकांना दिसतील; कोणत्या मुलांना कोणता video ते **शिक्षक ठरवतील**. Test 1–4 सगळ्यांसाठी सारख्याच राहतील (शिक्षकांना त्यावर video बनवणे सोपे), पण app मध्ये video बटण आत्ता नाही.
6. धड्यांची नावे: आजची इंजिनची नावे (मराठी + English) — मालकाने वेगळे सांगेपर्यंत.

## 5. नंतरची कामे (टप्पा 1 नंतर, पॅकने — AAB नको)
- 8वी, सैनिकी शाळा व इतर वर्गांची इंजिने.
- चुकीच्या पर्यायाचे नेमके कारण ("तू हातचा विसरलास") — प्रकाराप्रकाराने.
- खऱ्या शिक्षिकेच्या आवाजातील recordings.
- Video: Admin परवानगी → Admin चे video शिक्षकांना; शिक्षक आपल्या मुलांना कोणते video ते ठरवतील.
- Pen ने सोडवणे (native ML Kit — त्या वेळी AAB).
- 7वीचे उरलेले 7 "≈" प्रश्नरूपे; साठा वाढवणे.

## 6. आजची स्थिती (2026-12-03)
- **P0 पूर्ण (local commit, push नाही):**
  - `audit.cjs` gate दुरुस्त → **GATE: PASS**; `sameval.cjs` → PASS.
  - `FIGGEN.htmlToSvg` (आकृती → SVG, canvas नाही); `htmlToPng` त्याच्यावरच (Admin जसे होते तसे — 13/13 PNG ठीक). SVG व PNG screenshot मध्ये सारख्या.
  - `engineApi`: `fixedTest` (Test 1–4, seed, मूळ साठा), `paper` (अनेक विषय/धडे, weekly test), `applyStock`, `fingerprint`; लहान धड्यात 20 नसतील तर इतर पातळ्यांतून भरून 20 (पुनरावृत्ती नाही).
  - `SCHSTOCK.useStock / withBase` — साठा app sync मधून; Test 1–4 वर साठ्याचा परिणाम नाही.
  - 4थी वर्तनविषयक: 16 → 24 प्रश्न (20 च्या test साठी).
  - तपासणी: 4थी + 7वीचा प्रत्येक धडा × Test 1–4 × मराठी/English (12,080 प्रश्न): सगळ्या 20/20, दोनदा बनवल्या तरी तंतोतंत सारख्या, 1416 आकृती-प्रश्न SVG, 895 चित्रे खरी उघडली; साठा टाकल्यावरही Test 1–4 बदलल्या नाहीत, साठा 🎲 tests मध्ये येतो; सगळ्या tests ≈ 5 सेकंदात (एक test ≈ 10 ms). Admin → server → Student E2E 13/13.
- डेमो: scratchpad `dtdemo/` (artifact वर publish).
- **P1 पूर्ण (local commit, push नाही):** `tools/engine-pack/`
  - `keys.cjs` (एकदाच): खाजगी किल्ली `~/.nks-engine/engine-signing-key.pem` (git मध्ये नाही; pen-drive backup), सार्वजनिक `public-key.json` (app मध्ये जाईल).
  - `build.cjs [--minApp=9.2.0] [--accept=…]`: audit + sameval gate → एक फाइल `engine/packs/engine-<YYYY.MM.DD-n>.js` (≈1.6 MB, gzip ≈460 KB) → ती फाइल एकटी browser मध्ये चालवून 4 माध्यमे × सगळे धडे × Test 1–4 (1276 tests) → released पॅकशी ओळख-खुणा तुलना; बदल असेल तर build थांबतो व यादी दाखवतो.
  - `release.cjs <v> | rollback | kill | unkill | status`: `engine/manifest.json` (seq, version, apiVersion, minApp, file, sha256, size, killed) सही करतो; rollback मध्ये परत घेतलेला पॅक पुन्हा कधीच निवडला जात नाही.
  - `vercel.json`: manifest no-cache, packs immutable, CORS (app च्या origin साठी).
  - तपासणी: दोन वेगळ्या build मध्ये Test 1–4 तंतोतंत सारख्या; एका प्रश्नाचा मजकूर बदलला → build थांबला (त्या धड्याच्या 16 tests दाखवल्या); release → rollback → परत; browser (WebCrypto, app सारखे): खरा पॅक चालतो; पॅकचा 1 byte बदलला / शेवटी code जोडला / manifest मधील file, sha256, killed बदलले / दुसरी किल्ली → सगळे नाकारले.
  - `engine/` फोल्डर आत्ता नाही (चाचणीचे काढले); खरा पहिला पॅक P10 मध्ये build + release + push.
- **P2 पूर्ण (local commits, push नाही; backend + app):** sync-state मध्ये `sch_stock` (प्रत्येक इयत्तेची साठा-आवृत्ती, फक्त वापरातील batches; Admin बदलताच लगेच नवी); `GET /api/sch-stock/public?exam=` (विद्यार्थी / guest login); app: `core/engineStock.js` — आवृत्ती बदलली तरच download, phone वर साठवण, इंजिनला देणे. E2E 9/9 (जोडले → phone + इंजिन; तीच आवृत्ती → download नाही; थांबवले → गायब; login नसेल → 401). Render वर backend push P10 मध्ये, app सोबत.
- **P3 पूर्ण (local commit):** `student-app/engineLoader.js` + app ची प्रत `student-app/engine/` (`build.cjs --bundle`); नवा पॅक पुढच्या सुरुवातीपासून; परत घ्या / बंद करा पाळले; बदललेला पॅक नाकारला; Digital Teacher न वापरणाऱ्याला (8वी NMMS) download नाही; manifest 6 तासांत एकदा; SW /engine/ ला हात लावत नाही; उकलीत SVG चित्र. E2E 19/19. टीप: पॅकसाठी minApp 9.2.0 → आजच्या 8.8.2 web/app ला पॅक मिळणार नाही (app ची प्रतच) — नवा AAB 9.2.0.
- **P4 पूर्ण (local commits; app + backend):** `student-app/dtEngine.js` (फक्त 4थी / 7वी शिष्यवृत्ती batch; बाकी सगळ्या batch मध्ये Digital Teacher आजसारखाच) — विषय → धडा → Test 1–4 / 🎲; test phone वर class चा quiz (chapter = धडा) → app चा test player, "▶ सुरू करा" पान; lock नाही; अर्धवट test पुढे; पुढची पायरी जतन tests वरून (chat जतन नाही); ⭐ Play rating card; आवाज; मोफत दिवस संपले → course पान; निकाल `POST /api/attempts/engine`. चाचणीत सापडलेली चूक: test चे पान खालच्या bar खाली लपत होते → दुरुस्त. E2E 20/20 + 9/9 + 8वी 11/11.
- बाकी (नंतरच्या पायऱ्यांत): शिक्षक / पालक अहवालात Digital Teacher tests वेगळे दाखवणे (P8); FREE_DAYS=3 (Render env) live वेळी — 8वी च्या free विद्यार्थ्यांवरही लागू होईल, मालकाला विचारायचे.
- **मालकाचे निर्णय (2026-12-03, P4 नंतर):**
  1. Free (सुधारित, 2026-12-03): **ज्या batch चे इंजिन तयार (आज 4थी, 7वी) तिथे 3 दिवस सगळे उघडे, मग सगळे बंद**; **8वी व बाकी batches आजसारखेच (5 दिवस)** — पुढे प्रत्येक batch चे इंजिन तयार होईल तसे त्या batch ला 3 दिवस. (server: free दिवस batch नुसार; P10 सोबत live.)
  2. Test 1–4 पाहणे: **शिक्षकांच्या भागात** (ते आपल्या मुलांसाठी video जोडतात — आजसारखेच) + **Admin मध्ये चालू / बंद बटणासह**. Admin आत्ता काही करणार नाही; नंतर हवे तर Admin सगळ्यांसाठी video देईल.
  3. अहवाल वेगळा नाही: **एकच अहवाल, जुनी test-आधारित पद्धत** (engine चे निकाल आधीच त्याच attempts मध्ये जातात). जुनी P8 रद्द.
  4. **लक्ष इंजिन आणि त्याचे प्रश्न बनवणे यावर.**
- **P5 पूर्ण (local commits):** `core/engineTestView.js` — शिक्षक (Teacher Dashboard › 📝 Test 1–4) आणि Admin (शिष्यवृत्ती प्रश्न › 📝 Test 1–4, शिक्षकांना दाखवा चालू / बंद → `/api/engine-config`). E2E 10/10, 8वी 11/11.
- **P6 पूर्ण (local commits):** Admin › 📝 Test 1–4 मध्ये प्रत्येक इयत्तेसाठी 📄 रोजचा सराव पेपर चालू / बंद + दिवसाला किती; पेपर 1 = पहिली भाषा 25 + गणित 50, पेपर 2 = English 25 + बुद्धिमत्ता 50 (English माध्यम: बुद्धिमत्ता 50); त्या दिवशी सगळ्यांना तोच पेपर; 5 धडे → साप्ताहिक test (25). E2E 11/11, 8वी 11/11.
- **P7 पूर्ण (local commits):** Admin › 📝 Test 1–4 › 🏆 महा-Test साठी इंजिन प्रश्न (class, विषय जुळवणी, किती) → प्रश्न Admin browser मध्ये बनतात (चित्रे एकदाच upload) → `EngineQuestion` (बँकेत नाही); महा-Test schedule मध्ये "प्रश्न कुठून: 🤖 इंजिन". बाकी महा-Test आजसारखीच. E2E 9/9, 8वी 11/11.
- **मालक (2026-12-03, P7 दरम्यान):** महा-Test चे इंजिन प्रश्न इंजिन स्वतः खऱ्या पेपरच्या पद्धतीने (पूर्ण पेपर, आठवड्याला एक) बनवते → केले. प्रश्न साठा / बँकेत नाहीत. **📂 माझ्या Tests**: धड्यांच्या tests, रोजचे पेपर, साप्ताहिक test, महा-Test — प्रत्येकाची वेगळी जागा, सोडवलेले तिथे जमा, कधीही पुन्हा सोडवा → केले (DT chat + Course screen card; 8वी ला काही नाही). E2E 11/11 + 10/10.
- **P8 (चालू):** सगळ्या Test 1–4 ची स्वयं-तपासणी (1276 tests, 25,520 प्रश्न): 0 चुका; एका प्रकाराचे 40% पेक्षा जास्त नाहीत (आधी 31 tests मध्ये 13–16/20 एकाच प्रकाराचे). स्वतंत्र उत्तर-तपासणी b4/b74/b75/r2: 0 चुका. Desktop › "Test1-4 तपासणी" मध्ये 8 फाइल्स (मराठी माध्यम) — **मालकाचा ok मग गोठवणे.**
- **धडे व प्रकार (मालक 2026-12-03):** 9+ प्रकारांचे 8 धडे दोन भागांत (84 → 92 धडे); मुख्य धड्याच्या Test 1–4 मध्ये प्रत्येक प्रकार किमान 2 वेळा; 🎯 प्रकारानुसार सराव (एकाच प्रकाराचे 10 नवे प्रश्न); "प्रकार x/y सरावले"; test नंतर कच्चा प्रकार सुचवणे. Desktop "Test1-4 तपासणी" नव्या धड्यांनुसार पुन्हा बनवले.
- **सुधारित पुढचा क्रम:** P5 Test 1–4 पाहणे (शिक्षक + Admin चालू/बंद) → P6 सराव पेपर + weekly test (इंजिनमधून) → P7 महा-Test प्रश्न इंजिनमधून → **P8 नवी: Test 1–4 गोठवण्याआधी प्रत्येक धड्याची प्रश्न-तपासणी** (4थी + 7वी × माध्यमे, Desktop नमुने + स्वतंत्र उत्तर-तपासणी, कमकुवत धडे सुधारणे; मालकाचा ok मग गोठवणे) → P9 पूर्ण तपासणी → P10 release.
