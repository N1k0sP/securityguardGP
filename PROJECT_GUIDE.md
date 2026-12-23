# Οδηγός έργου securityguardGP

Ιστότοπος παρουσίασης ιδιωτικών υπηρεσιών ασφαλείας στην ελληνική αγορά, για εφάπαξ παράδοση στον πελάτη. Το αποθετήριο είναι το [N1k0sP/securityguardGP](https://github.com/N1k0sP/securityguardGP). Ξεκίνησε από το `1ee32f8` στον κλάδο `main`.

## Γρήγορη εκκίνηση

1. Ανοίξτε το `index.html` σε σύγχρονο πρόγραμμα περιήγησης με ενεργή JavaScript. Δεν απαιτούνται εγκατάσταση, build, λογαριασμός ή διακομιστής εφαρμογών.
2. Για αλλαγές περιεχομένου ανοίξτε μόνο το `config.js` ως UTF-8. Κρατήστε ένα αντίγραφο πριν από κάθε αλλαγή.
3. Αποθηκεύστε και ανανεώστε τη σελίδα με Ctrl+F5. Αν δεν εμφανίζεται το περιεχόμενο, ελέγξτε πρώτα τα εισαγωγικά και τα κόμματα και μετά την κονσόλα του προγράμματος περιήγησης.

## Χάρτης αρχείων

```text
securityguardGP/
├── PROJECT_GUIDE.md     Οδηγός συντήρησης και ιστορικό
├── README.md            Σημείο εισόδου για το GitHub
├── config.js            Όλο το επεξεργάσιμο περιεχόμενο
├── index.html           Σημασιολογική δομή και φόρμα
├── style.css            Θέμα, διατάξεις και κινήσεις
├── app.js               Απόδοση περιεχομένου και αλληλεπιδράσεις
└── assets/
    ├── images/          Σήμα SVG και τοπικές φωτογραφίες WebP
    └── fonts/           Inter και άδεια χρήσης
```

## Αλλαγή στοιχείων και κειμένων

1. Στο `company` του `config.js` ορίστε επωνυμία, δύο γραμμές λογοτύπου, έτος και διαδρομή σήματος. Για δικό σας σήμα αντιγράψτε το αρχείο στο `assets/images/` και αλλάξτε το `logo`. Για ενιαίο λογότυπο με γράμματα αφήστε τις δύο γραμμές κενές.
2. Ενημερώστε σταθερό και κινητό με κωδικό χώρας, email, διεύθυνση και ωράριο. Ελέγξτε το αποτέλεσμα σε μπάρα, προσφορά, νομικά κείμενα και υποσέλιδο. Το `social` δέχεται πλήρη URL προφίλ με HTTPS. Για απουσία λογαριασμού βάλτε κενή συμβολοσειρά.
3. Στο `hero` αλλάξτε το κεντρικό μήνυμα, τη φωτογραφία και τα τρία σημεία εμπιστοσύνης. Διατηρήστε σύντομους τίτλους και ελέγξτε την περικοπή της εικόνας σε κινητό.
4. Στο `services` αντιγράψτε ή αφαιρέστε ένα ολόκληρο αντικείμενο μαζί με τα άγκιστρα. Κάθε `id` πρέπει να είναι μοναδικό, με λατινικά πεζά και παύλες. Το ίδιο σύνολο τροφοδοτεί τις κάρτες και τη λίστα της προσφοράς. Η σειρά στον πίνακα είναι η σειρά εμφάνισης.
5. Αλλάξτε αντίστοιχα τα `benefits`, `values` και `faq`. Για μια νέα ερώτηση αντιγράψτε ένα ζεύγος ερώτησης και απάντησης. Τα κείμενα είναι απλό κείμενο χωρίς HTML.
6. Ελέγξτε τα `quote`, `footer` και `legal`. Οι λέξεις σε διπλά άγκιστρα όπως `{{name}}` συμπληρώνονται από το `company`. Μην προσθέτετε κωδικούς, ιδιωτικά κλειδιά ή προσωπικά στοιχεία επισκεπτών. Κάθε δημοσιευμένο αρχείο είναι δημόσιο.

## Αλλαγή εμφάνισης

1. Στην αρχή του `style.css`, στο `:root`, αλλάξτε τα `--navy`, `--accent` και `--font`. Οι αποχρώσεις των κουμπιών προκύπτουν από το βασικό χρώμα. Το στατικό SVG έχει δικά του χρώματα.
2. Ρυθμίστε το πλάτος της στήλης με `--container`, τα πλαϊνά περιθώρια με `--gutter` και τις κατακόρυφες αποστάσεις με `--section-space`. Για νέα γραμματοσειρά προσθέστε τοπικά αρχεία με ελληνικούς χαρακτήρες, ενημερώστε το `@font-face` και διατηρήστε την άδεια.
3. Επαληθεύστε την αντίθεση στα κουμπιά, την αναδίπλωση του μενού, τις ευδιάκριτες ενδείξεις εστίασης με Tab και την εμφάνιση σε μικρή οθόνη.

## Όρια και δημοσίευση

Η έκδοση χρησιμοποιεί HTML5, CSS και απλή JavaScript με σχετικές διαδρομές. Δεν υπάρχει βάση δεδομένων, backend, σύνδεση χρήστη, παρακολούθηση επισκεπτών ή εξάρτηση από CDN. Η φόρμα προετοιμάζει τοπικά ένα μήνυμα. Η αποστολή ολοκληρώνεται από τον ίδιο τον επισκέπτη στο πρόγραμμα email. Σε συσκευές χωρίς συσχετισμένη εφαρμογή υπάρχει δυνατότητα αντιγραφής. Δεν προκύπτει απόδειξη αποστολής ή παραλαβής.

Ανεβάστε σε στατική φιλοξενία με HTTPS τα `index.html`, `config.js`, `style.css`, `app.js` και ολόκληρο το `assets/`, διατηρώντας τη δομή και τα πεζά ονόματα. Κρατήστε το `.git` εκτός του δημόσιου φακέλου. Αποφύγετε μακροχρόνια αποθήκευση του `config.js` στην προσωρινή μνήμη του διακομιστή.

## Κατάσταση παράδοσης

Υλοποιήθηκαν η οθόνη φόρτωσης, η μπάρα επικοινωνίας, το σταθερό μενού με ένδειξη ενότητας και το αναδιπλούμενο μενού κινητού. Η αρχική ενότητα περιέχει τις δύο ενέργειες και τα τρία σημεία εμπιστοσύνης. Ακολουθούν οι πέντε υπηρεσίες με προεπιλογή στη φόρμα, τα πλεονεκτήματα, οι κάρτες οράματος και αποστολής, οι αναδιπλούμενες ερωτήσεις, η προσφορά, η επικοινωνία και τα δύο νομικά παράθυρα.

Η προσφορά ελέγχει τα υποχρεωτικά πεδία και εμφανίζει προσχέδιο. Το `mailto:` εξαρτάται από τη συσκευή, την εφαρμογή email και το υποστηριζόμενο μήκος συνδέσμου. Για μεγάλα κείμενα ελέγξτε το περιεχόμενο πριν την αποστολή ή χρησιμοποιήστε την αντιγραφή. Αν το πρόγραμμα περιήγησης αποκλείει την αυτόματη αντιγραφή, το κείμενο επιλέγεται για χειροκίνητη αντιγραφή. Ο κώδικας της σελίδας δεν αποθηκεύει την υποβολή. Τα σχόλια της `setupQuote()` στο `app.js` περιγράφουν την προαιρετική ενσωμάτωση Formspree ή EmailJS.

### Πριν από την εμπορική χρήση

- [ ] Επιβεβαιώστε την επωνυμία και τα δικαιώματα χρήσης του σήματος. Το όνομα AXION Security, τα τηλέφωνα, η διεύθυνση και το email είναι ενδεικτικά. Το `info@axion.example` δεν λαμβάνει αλληλογραφία. Συνδέστε τα τρία εταιρικά προφίλ ή κρύψτε όσα δεν υπάρχουν.
- [ ] Ζητήστε από την εταιρεία έγκριση για τις υπηρεσίες, το ωράριο, τους όρους επέμβασης, τις χρεώσεις και την πραγματική γεωγραφική κάλυψη στην Ελλάδα. Εξειδικεύστε αντίστοιχα τις δύο τελευταίες απαντήσεις στο `faq`.
- [ ] Ελέγξτε με τον αρμόδιο νομικό σύμβουλο τα υποδείγματα όρων και απορρήτου. Επιβεβαιώστε ιδίως τα πλήρη στοιχεία του υπευθύνου επεξεργασίας, τον DPO εφόσον υπάρχει, τους παρόχους, τις νομικές βάσεις, τους χρόνους τήρησης και τυχόν διαβιβάσεις εκτός ΕΟΧ. Επανεξετάστε το κείμενο αν προστεθούν αναλυτικά εργαλεία, cookies ή εξωτερική φόρμα. Χρήσιμες αναφορές είναι τα άρθρα 5, 6, 12, 13 και 15–22 του [ΓΚΠΔ](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/) και η [ενημέρωση της ελληνικής Αρχής](https://www.dpa.gr/el/polites/gkpd/dikaiwmaenimerwsis).
- [ ] Σε τελικό HTTPS hosting ελέγξτε την παραλαβή πραγματικού δοκιμαστικού email στο σωστό γραμματοκιβώτιο και τις συνδέσεις τηλεφώνου από συσκευή του πελάτη. Η δοκιμή της παρούσας έκδοσης σταμάτησε πριν την αποστολή.

### Έλεγχοι που έγιναν

Στον Chrome ελέγχθηκαν 28 πλάτη από 320 έως 1920 px, η συμπεριφορά με μεγαλύτερα γράμματα, η μειωμένη κίνηση, η απόδοση χωρίς εξωτερικούς πόρους και οι σύνδεσμοι ενοτήτων. Σε πλάτη 320, 390, 768 και 1440 px δοκιμάστηκαν το μενού, οι πέντε επιλογές υπηρεσίας, το άνοιγμα και κλείσιμο των FAQ, τα μηνύματα σφάλματος, τα ελληνικά στο προσχέδιο, η αντιγραφή με προσομοίωση του προχείρου και τα νομικά παράθυρα με επιστροφή εστίασης. Το axe-core δεν ανέφερε παραβάσεις στο αρχικό περιεχόμενο και στο ανοιχτό προσχέδιο στα 390 και 1440 px. Οι αυτοματοποιημένες δοκιμές δεν ισοδυναμούν με πιστοποίηση προσβασιμότητας ή δοκιμή σε κάθε φυσική συσκευή.

### Οπτικό υλικό

Το `assets/images/shield.svg` είναι το προτεινόμενο σήμα. Αν το αλλάξετε, ελέγξτε και την απόδοσή του σε λευκό στο υποσέλιδο. Το `assets/fonts/` περιέχει τρία τοπικά υποσύνολα [Inter](https://github.com/rsms/inter) από το πακέτο `@fontsource-variable/inter` 5.2.5 μαζί με την [άδεια SIL OFL](assets/fonts/OFL.txt).

Οι εικόνες έγιναν με το ενσωματωμένο εργαλείο ImageGen και απεικονίζουν ενδεικτικές σκηνές. Δεν τεκμηριώνουν προσωπικό ή εγκαταστάσεις του πελάτη. Το `assets/images/hero.webp` έχει και έκδοση `hero-small.webp`. Τα υπόλοιπα αρχεία είναι τα `guard.webp`, `camera.webp`, `alarm.webp`, `patrol.webp`, `event.webp` και `center.webp`, με τη σειρά των πλαισίων από αριστερά προς τα δεξιά.

<details>
<summary>Ακριβείς οδηγίες δημιουργίας εικόνων για μελλοντική ανανέωση</summary>

**Κεντρική φωτογραφία**

Ultra-wide cinematic editorial photograph, 2.45:1 landscape, shot for a premium private security company homepage in Greece. One real-looking fit Mediterranean man age 36 with short neat dark hair faded at the sides, short dark stubble, in a fitted dark navy short sleeve collared uniform shirt. Seen close from BEHIND in three quarter back view, with a little of his right profile visible as he looks attentively toward the RIGHT edge across the business district. Small clear coiled acoustic earpiece catching rim light behind the ear, realistic shoulder radio clipped to one epaulette. A single very legible marking exactly "SECURITY" in straight light silvery white block uppercase letters embroidered across his upper BACK, natural in the fabric. No other words or logos. Bare head. The officer is dominant, centered at 73% across the image, visible from the top of his head down to mid torso, entire head just inside frame with 9% breathing room above his hair, SECURITY lettering about 60% down the image. Keep the entire left half clear of people and objects, as smooth deep navy shadows of a modern glass facade out of focus with subtle reflections and faint architectural lines. On the right behind him, an upscale modern Mediterranean business park, lit office windows, blue glass buildings, soft out-of-focus warm amber street and car light bokeh, and a strip of luminous dusky blue sky. Blue hour just after sunset, luminous interesting sky on the RIGHT. Precise cinematic cool navy and steel-blue grading, some warm light grazing right cheek and ear, crisp texture of work shirt and hair, natural high-contrast luxury commercial photography, candid, 50mm lens shallow depth of field, fine detail. A single continuous photograph, nothing else. No graphic overlays, no posters, no typography other than SECURITY on the back of the shirt. No cap, weapons, armor or hat.

**Φύλλο έξι φωτογραφιών**

A square photographic contact sheet of SIX separate cinematic editorial photographs. EXACT mathematical grid of TWO equal columns by THREE equal rows, each tile a 3:2 landscape photograph edge to edge, no borders, no gutters, no separators, no margins, no text overlay. Every image has the same width and height. This is a single coordinated photo shoot for a Greek private security firm; crisp photoreal editorial photography, balanced navy and steel blues, clean whites and warm neutral highlights, natural environments, premium commercial quality, photographic detail. Center important objects in each separate frame, never share subjects between cells.
Top left: candid medium side view of a Greek navy-uniformed man with short brown hair and stubble keeping watch at a polished modern glass office entrance during the day, a radio on his shoulder, seen in profile.
Top right: close-up of a single modern white bullet CCTV surveillance camera with a dark lens mounted on the exterior facade of a building with soft blue reflections of the sky on glass, in daylight.
Middle left: close-up of the hand of a person pressing a key on a sleek modern white physical home security alarm keypad with illuminated keys and small dark screen on a cream wall, elegant softly blurred residential interior behind.
Middle right: three-quarter front view, a dark midnight-blue modern compact SUV private security patrol vehicle with a discrete narrow red side stripe, headlights on, driving along a contemporary downtown Athens street at blue hour, in motion. No sirens or emergency lights.
Bottom left: professional male event protection agent wearing a tailored dark suit with an earpiece standing beside a blurred crowd arriving at an upscale evening event, warm lighting, looking to the side, in profile.
Bottom right: candid portrait of a professional Mediterranean woman with dark hair in ponytail, wearing navy collared shirt and headset monitoring CCTV screens in a sophisticated security control room. She is in the center of the image in side profile, monitors at a distance behind.
No readable words, no logos or watermarks, no graphic design. SIX equal images in 2 columns and 3 rows.

</details>

## Ιστορικό αλλαγών

Πριν από κάθε commit ή push ενημερώστε σε αυτό το αρχείο την κατάσταση και προσθέστε εγγραφή με ημερομηνία, αντικείμενο αλλαγής, δοκιμές και εκκρεμότητες. Μετά από αλλαγή του σχήματος των ρυθμίσεων ενημερώστε και τις οδηγίες.

- 2026-12-23 · Έκδοση 1.0. Πρώτη υλοποίηση στατικής ελληνικής σελίδας, επεξεργάσιμου περιεχομένου και φόρμας προσφοράς. Έλεγχοι Chrome και axe-core, βελτιώσεις αντίθεσης και προσαρμογής σε tablet και κινητά. Εκκρεμούν η εξατομίκευση, η έγκριση του πελάτη και ο έλεγχος στο τελικό περιβάλλον.
