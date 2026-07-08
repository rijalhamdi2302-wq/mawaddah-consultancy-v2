/* ==========================================================================
   MAWADDAH CONSULTANCY — script.js
   Vanilla JS. No backend, no frameworks, no localStorage restrictions
   (this is a standalone deployed site, not a claude.ai artifact sandbox).
   ========================================================================== */

const WHATSAPP_NUMBER = "601110544175";
let currentLang = "ms";

/* ===================== TRANSLATIONS ===================== */
const translations = {
  ms: {
    'nav.home':'Beranda','nav.faraid':'Faraid','nav.estimator':'Anggaran','nav.services':'Perkhidmatan',
    'nav.lawyer':'Peguam','nav.faq':'Soalan Lazim','nav.contact':'Hubungi Kami','nav.contact_short':'Hubungi',
    'nav.faraid_full':'Tentang Faraid','nav.estimator_full':'Anggaran Faraid','nav.process':'Cara Bermula',
    'nav.testimonials':'Testimoni','nav.language':'Bahasa:',

    'hero.eyebrow':'✦ Perundingan Shariah &amp; Faraid Malaysia',
    'hero.title':'Faraid Yang Telus,<br>Keluarga Yang Harmoni.',
    'hero.sub':'Mawaddah bermaksud kasih sayang &amp; keharmonian. Kami membantu keluarga menguruskan pembahagian harta pusaka mengikut hukum Syarak dengan jelas, sulit dan bertimbang rasa — supaya hak setiap waris terjaga tanpa mencetuskan perselisihan.',
    'hero.cta1':'WhatsApp Kami Sekarang','hero.cta2':'Ketahui Tentang Faraid',
    'hero.trust1':'Sulit &amp; Peribadi','hero.trust2':'Ikhlas &amp; Amanah','hero.trust3':'100% Fokus Syariah','hero.trust4':'Respons Pantas',

    'faraid.eyebrow':'✦ Ilmu Faraid','faraid.title':'Apakah Itu Faraid?',
    'faraid.lead':"Faraid ialah sistem pembahagian harta pusaka orang Islam yang ditetapkan oleh Allah SWT menerusi Al-Quran (terutamanya Surah An-Nisa') dan As-Sunnah. Ia menentukan secara tepat bahagian setiap waris yang layak — bukan mengikut adat, tekaan, atau persetujuan semata-mata.",
    'faraid.card1.title':'Waris Fardu',
    'faraid.card1.desc':'Waris yang menerima bahagian tetap yang telah ditetapkan Al-Quran — seperti 1/2, 1/3, 1/4, 1/6 atau 1/8. Contohnya suami, isteri, ibu, bapa dan anak perempuan.',
    'faraid.card2.title':"Waris 'Asabah",
    'faraid.card2.desc':'Waris yang menerima baki harta selepas bahagian tetap diagihkan — seperti anak lelaki, bapa (dalam keadaan tertentu) dan saudara lelaki.',
    'faraid.stat.label':'Golongan waris berpotensi dalam hukum faraid',
    'faraid.stat.detail':'15 lelaki &amp; 10 perempuan — namun bahagian sebenar bergantung sepenuhnya kepada siapa yang masih hidup semasa kematian berlaku.',
    'faraid.why.title':'Kenapa Faraid Penting?',
    'faraid.why1':'Mengelakkan pertikaian &amp; salah faham di kalangan ahli keluarga selepas kematian.',
    'faraid.why2':'Melaksanakan kewajipan agama — pembahagian faraid adalah wajib, bukan pilihan.',
    'faraid.why3':'Melindungi hak golongan yang mudah terpinggir seperti anak perempuan, ibu &amp; balu.',
    'faraid.why4':'Diperlukan untuk urusan rasmi seperti tuntutan KWSP, ASNB, tanah &amp; akaun bank si mati.',

    'est.eyebrow':'✦ Alat Interaktif','est.title':'Anggaran Ringkas Faraid',
    'est.lead':"Tandakan waris yang masih hidup untuk melihat anggaran mudah. Alat ini hanya membuat pengiraan automatik untuk kes yang melibatkan sekurang-kurangnya seorang anak lelaki (kes yang tiada isu 'Awl/Radd). Kes lain akan disyorkan untuk konsultasi terus.",
    'est.spouseQ':'Adakah pasangan (suami/isteri) si mati masih hidup?','est.yes':'Ya','est.no':'Tidak',
    'est.deceasedIs':'Si mati adalah:','est.male':'Lelaki (isteri hidup)','est.female':'Perempuan (suami hidup)',
    'est.sons':'Bilangan anak lelaki','est.daughters':'Bilangan anak perempuan',
    'est.father':'Bapa si mati masih hidup','est.mother':'Ibu si mati masih hidup',
    'est.calcBtn':'Kira Anggaran','est.placeholder':'Isi maklumat di sebelah &amp; tekan "Kira Anggaran".',
    'est.disclaimer':"Anggaran ini untuk rujukan umum sahaja berdasarkan senario mudah. Setiap kes faraid adalah unik dan boleh melibatkan peraturan tambahan (Awl, Radd, Hijab, harta sepencarian, dll). Sila dapatkan pengesahan rasmi daripada Peguam Fadzli sebelum sebarang tindakan.",

    'svc.eyebrow':'✦ Khidmat Kami','svc.title':'Perkhidmatan Perundingan Syariah',
    'svc.lead':'Daripada pengiraan faraid sehingga pentadbiran pusaka penuh — kami bantu anda memahami dan menyelesaikan setiap langkah.',
    'svc.seeMore':'Lihat Lebih Lanjut',
    'svc.1.title':'Konsultasi &amp; Pengiraan Faraid',
    'svc.1.desc':'Kenal pasti waris yang sah dan dapatkan pengiraan bahagian faraid yang tepat berdasarkan situasi keluarga sebenar.',
    'svc.1.li1':"Kenal pasti waris fardu &amp; 'asabah",'svc.1.li2':'Semakan hijab (sekatan waris)','svc.1.li3':'Pengiraan kes ringkas &amp; kompleks (awl/radd)',
    'svc.2.title':'Permohonan Sijil / Perakuan Faraid',
    'svc.2.desc':'Bantuan menyediakan dokumen dan mewakili permohonan di Mahkamah Syariah bagi mendapatkan Sijil Faraid rasmi.',
    'svc.2.li1':'Penyediaan afidavit &amp; borang permohonan','svc.2.li2':'Perwakilan di Mahkamah Rendah/Tinggi Syariah','svc.2.li3':'Koordinasi dengan Amanah Raya Berhad &amp; KWSP',
    'svc.3.title':'Penyediaan Wasiat',
    'svc.3.desc':'Wasiat yang sah dari segi Syarak, terhad kepada maksimum 1/3 harta bersih, untuk melengkapkan perancangan pusaka anda.',
    'svc.3.li1':'Nasihat had 1/3 harta yang dibenarkan','svc.3.li2':'Pelantikan wasi &amp; saksi','svc.3.li3':'Semakan &amp; kemas kini wasiat sedia ada',
    'svc.4.title':'Penyediaan Hibah',
    'svc.4.desc':'Dokumentasi pemberian harta semasa hayat (hibah) untuk perancangan harta yang lebih fleksibel &amp; segera.',
    'svc.4.li1':'Perjanjian hibah harta alih &amp; tak alih','svc.4.li2':'Hibah takaful &amp; KWSP','svc.4.li3':'Nasihat rukun &amp; syarat hibah sah',
    'svc.5.title':'Pentadbiran Harta Pusaka',
    'svc.5.desc':'Bantuan mendapatkan Surat Kuasa Mentadbir, Geran Probet &amp; tuntutan harta di ARB, JKPTG atau Mahkamah.',
    'svc.5.li1':'Surat Kuasa Mentadbir &amp; Geran Probet','svc.5.li2':'Tuntutan pusaka kecil &amp; pusaka besar','svc.5.li3':'Penyelesaian hutang &amp; harta sepencarian',
    'svc.6.title':'Guaman &amp; Perundingan Syariah',
    'svc.6.desc':'Khidmat runding am berkaitan isu kekeluargaan Islam, harta sepencarian, baitulmal dan wakaf.',
    'svc.6.li1':'Tuntutan harta sepencarian','svc.6.li2':'Isu Baitulmal &amp; Wakaf','svc.6.li3':'Rundingan &amp; mediasi kekeluargaan',

    'svcopt.1':'Konsultasi &amp; Pengiraan Faraid','svcopt.2':'Permohonan Sijil Faraid','svcopt.3':'Penyediaan Wasiat',
    'svcopt.4':'Penyediaan Hibah','svcopt.5':'Pentadbiran Harta Pusaka','svcopt.6':'Lain-lain',

    'proc.eyebrow':'✦ Mudah &amp; Telus','proc.title':'Cara Bermula','proc.lead':'Tiga langkah mudah untuk mendapatkan panduan Faraid yang anda perlukan.',
    'proc.1.title':'Hubungi Kami','proc.1.desc':'WhatsApp kami atau isi borang ringkas dengan butiran situasi pusaka/faraid anda.',
    'proc.2.title':'Konsultasi Awal','proc.2.desc':'Peguam Fadzli akan membincangkan kes anda &amp; menerangkan langkah yang sesuai.',
    'proc.3.title':'Panduan &amp; Bantuan Guaman','proc.3.desc':'Dapatkan sebut harga telus &amp; bantuan penuh sehingga urusan pusaka selesai.',
    'proc.cta':'Mulakan Sekarang',

    'lwyr.eyebrow':'✦ Peguam &amp; Perunding','lwyr.title':'Peguam Syarie &amp; Perunding Faraid',
    'lwyr.bio':"Encik Fadzli Harris membawa hampir 10 tahun pengalaman dalam bidang guaman Syariah. Beliau memegang Ijazah Sarjana Muda Syariah dari Universiti Mu'tah, Jordan, serta Diploma Lepasan Ijazah dalam Pentadbiran Kehakiman Islam dari Universiti Islam Antarabangsa Malaysia (IIUM). Kini, beliau menumpukan perkhidmatan kepada Faraid, Wasiat, Hibah dan pentadbiran pusaka Islam melalui Mawaddah Consultancy.",
    'lwyr.cred1':'Hampir 10 tahun pengalaman sebagai Peguam Syarie',
    'lwyr.cred2':"Ijazah Sarjana Muda Syariah — Universiti Mu'tah, Jordan",
    'lwyr.cred3':'Diploma Lepasan Ijazah, Pentadbiran Kehakiman Islam — IIUM',
    'lwyr.cred4':'Fokus Amalan: Faraid, Wasiat, Hibah &amp; Pentadbiran Pusaka Islam',
    'lwyr.cred5':'Berkhidmat dari Kedah, untuk seluruh Malaysia','lwyr.cta':'Buat Janji Temu',

    'faq.eyebrow':'✦ Soalan Lazim','faq.title':'Soalan Lazim Tentang Faraid',
    'faq.q1':'Apakah itu Faraid?',
    'faq.a1':"Faraid ialah sistem pembahagian harta pusaka orang Islam berdasarkan Al-Quran (terutamanya Surah An-Nisa') dan As-Sunnah. Ia menetapkan secara tepat bahagian setiap waris yang layak, dan pelaksanaannya adalah wajib — bukan pilihan.",
    'faq.q2':'Siapa yang layak menjadi waris?',
    'faq.a2':'Terdapat 25 golongan waris berpotensi dalam ilmu faraid (15 lelaki, 10 perempuan). Namun bahagian sebenar bergantung kepada siapa yang masih hidup semasa kematian — kehadiran seorang waris tertentu boleh menyekat (hijab) waris yang lain daripada menerima bahagian.',
    'faq.q3':'Bolehkah wasiat mengubah pembahagian faraid?',
    'faq.a3':'Wasiat yang sah dilaksanakan dahulu, tetapi terhad kepada maksimum 1/3 daripada harta bersih. Wasiat tidak boleh diberikan kepada waris faraid yang sedia layak, melainkan seluruh waris lain bersetuju selepas kematian berlaku.',
    'faq.q4':'Bagaimana untuk memohon Sijil/Perakuan Faraid?',
    'faq.a4':'Permohonan dibuat di Mahkamah Syariah negeri berkenaan — biasanya Mahkamah Rendah Syariah untuk harta pusaka bernilai RM100,000 ke bawah, dan Mahkamah Tinggi Syariah untuk nilai lebih tinggi atau kes berlapis (munasakhat). Dokumen yang diperlukan termasuk sijil kematian, dokumen pengenalan waris &amp; senarai harta.',
    'faq.q5':'Adakah faraid terpakai untuk KWSP, ASB &amp; takaful?',
    'faq.a5':'Bergantung kepada jenis penamaan. Penama KWSP/takaful lazimnya bertindak sebagai pemegang amanah, dan wang tersebut tetap perlu diagihkan mengikut faraid — melainkan terdapat hibah atau wasiat sah yang berasingan. Setiap kes perlu disemak secara berasingan.',
    'faq.q6':'Berapa lama proses keseluruhan pusaka mengambil masa?',
    'faq.a6':'Ia bergantung kepada nilai &amp; kerumitan harta, bilangan waris, serta kelengkapan dokumen. Kes yang ringkas &amp; lengkap dokumennya boleh selesai dalam beberapa bulan, manakala kes kompleks atau bertikai boleh mengambil masa yang lebih panjang.',
    'faq.q7':'Apa beza Faraid, Wasiat &amp; Hibah?',
    'faq.a7':'<strong>Faraid</strong> — pembahagian wajib selepas kematian mengikut ketetapan syarak. <strong>Wasiat</strong> — arahan pembahagian sebahagian kecil harta (maksimum 1/3) yang berkuat kuasa selepas kematian. <strong>Hibah</strong> — pemberian harta semasa hayat pemberi, berkuat kuasa serta-merta.',

    'test.eyebrow':'✦ Testimoni','test.title':'Kata Pelanggan Kami',
    'test.placeholder':'"[Tulis testimoni sebenar pelanggan anda di sini selepas mendapat kebenaran mereka.]"','test.name':'— Nama Pelanggan',

    'contact.eyebrow':'✦ Hubungi Kami','contact.title':'3 Cara Mudah Untuk Hubungi Kami',
    'contact.lead':'Pilih cara yang paling sesuai untuk anda — semua akan menghubungkan terus ke WhatsApp kami.',
    'contact.tab1':'Isi Borang','contact.tab2':'Chat Terus','contact.tab3':'Tanya Harga',
    'contact.name':'Nama Penuh *','contact.namePh':'Nama anda','contact.phone':'No. Telefon *',
    'contact.service':'Perkhidmatan Diperlukan','contact.msg':'Butiran Ringkas Kes (pilihan)',
    'contact.msgPh':'Contoh: Saya ingin tahu bahagian faraid untuk isteri, 2 anak lelaki dan 1 anak perempuan.',
    'contact.send':'Hantar Melalui WhatsApp',
    'contact.formNote':'Butang ini akan membuka WhatsApp anda dengan mesej yang telah disediakan. Anda perlu menekan "Hantar" secara manual di WhatsApp.',
    'contact.chatTitle':'Borak Terus Dengan Peguam Fadzli','contact.chatDesc':'Ada soalan pantas? Terus berbual dengan kami di WhatsApp — tiada borang diperlukan.',
    'contact.chatBtn':'Mula Chat di WhatsApp',
    'contact.priceTitle':'Tanya Anggaran Harga','contact.priceDesc':'Pilih perkhidmatan yang anda perlukan, dan kami akan sediakan mesej WhatsApp untuk anda.','contact.priceBtn':'Tanya Anggaran Harga',
    'contact.sideWa':'WhatsApp / Telefon','contact.sideArea':'Kawasan Perkhidmatan',
    'contact.sideAreaDesc':'Berkhidmat dari Kedah untuk seluruh Malaysia — temujanji melalui WhatsApp / dalam talian.',
    'contact.sideHours':'Waktu Respons','contact.sideHoursDesc':'Isnin – Sabtu, 9:00 pagi – 6:00 petang',

    'footer.tagline':'Faraid Yang Telus, Keluarga Yang Harmoni.',
    'footer.disclaimer':'Kandungan di laman ini adalah untuk tujuan rujukan dan pendidikan umum sahaja, dan tidak membentuk nasihat guaman rasmi bagi sesuatu kes tertentu. Setiap kes faraid adalah unik. Sila dapatkan konsultasi khusus sebelum membuat sebarang keputusan berkaitan pembahagian harta pusaka.',
    'footer.rights':'Hak cipta terpelihara.',
    'bottombar.call':'Panggil'
  },
  en: {
    'nav.home':'Home','nav.faraid':'Faraid','nav.estimator':'Estimator','nav.services':'Services',
    'nav.lawyer':'Lawyer','nav.faq':'FAQ','nav.contact':'Contact Us','nav.contact_short':'Contact',
    'nav.faraid_full':'About Faraid','nav.estimator_full':'Faraid Estimator','nav.process':'How To Start',
    'nav.testimonials':'Testimonials','nav.language':'Language:',

    'hero.eyebrow':'✦ Shariah &amp; Faraid Consultancy, Malaysia',
    'hero.title':'Transparent Faraid,<br>A Harmonious Family.',
    'hero.sub':"Mawaddah means love and harmony. We help families navigate Islamic inheritance distribution clearly, confidentially and with care — so every heir's rights are protected without family disputes.",
    'hero.cta1':'WhatsApp Us Now','hero.cta2':'Learn About Faraid',
    'hero.trust1':'Confidential &amp; Private','hero.trust2':'Sincere &amp; Trustworthy','hero.trust3':'100% Shariah-Focused','hero.trust4':'Fast Response',

    'faraid.eyebrow':'✦ The Science of Faraid','faraid.title':'What Is Faraid?',
    'faraid.lead':"Faraid is the Islamic system of estate distribution set out by Allah SWT in the Qur'an (particularly Surah An-Nisa') and the Sunnah. It precisely determines each eligible heir's share — not custom, guesswork, or mutual agreement alone.",
    'faraid.card1.title':'Fixed-Share Heirs (Fardu)',
    'faraid.card1.desc':"Heirs who receive a fixed share set by the Qur'an — such as 1/2, 1/3, 1/4, 1/6 or 1/8. Examples include husbands, wives, mothers, fathers and daughters.",
    'faraid.card2.title':"Residuary Heirs ('Asabah)",
    'faraid.card2.desc':'Heirs who receive whatever remains after fixed shares are distributed — such as sons, fathers (in certain conditions), and brothers.',
    'faraid.stat.label':'Potential heir categories under Faraid law',
    'faraid.stat.detail':'15 male &amp; 10 female — but the actual share always depends on exactly who survives at the time of death.',
    'faraid.why.title':'Why Does Faraid Matter?',
    'faraid.why1':'Prevents disputes and misunderstandings among family members after a death.',
    'faraid.why2':'Fulfils a religious obligation — Faraid distribution is mandatory, not optional.',
    'faraid.why3':'Protects the rights of those often overlooked — daughters, mothers &amp; widows.',
    'faraid.why4':'Required for official matters such as EPF, ASNB, land &amp; bank account claims.',

    'est.eyebrow':'✦ Interactive Tool','est.title':'Quick Faraid Estimator',
    'est.lead':"Select which heirs are living to see a quick estimate. This tool only auto-calculates cases with at least one surviving son (where no 'Awl/Radd complications arise). All other cases are referred straight to a consultation.",
    'est.spouseQ':"Is the deceased's spouse still living?",'est.yes':'Yes','est.no':'No',
    'est.deceasedIs':'The deceased is:','est.male':'Male (wife surviving)','est.female':'Female (husband surviving)',
    'est.sons':'Number of sons','est.daughters':'Number of daughters',
    'est.father':"Deceased's father still living",'est.mother':"Deceased's mother still living",
    'est.calcBtn':'Calculate Estimate','est.placeholder':'Fill in the details &amp; press "Calculate Estimate".',
    'est.disclaimer':"This estimate is for general reference only, based on a simplified scenario. Every Faraid case is unique and may involve additional rules (Awl, Radd, Hijab, matrimonial assets, etc). Please obtain formal confirmation from Lawyer Fadzli before taking any action.",

    'svc.eyebrow':'✦ Our Services','svc.title':'Shariah Consultancy Services',
    'svc.lead':'From Faraid calculations to full estate administration — we help you understand and complete every step.',
    'svc.seeMore':'See More',
    'svc.1.title':'Faraid Consultation &amp; Calculation',
    'svc.1.desc':'Identify rightful heirs and get an accurate Faraid share calculation based on your real family situation.',
    'svc.1.li1':"Identifying fardu &amp; 'asabah heirs",'svc.1.li2':'Checking hijab (heir exclusion rules)','svc.1.li3':'Simple &amp; complex case calculations (awl/radd)',
    'svc.2.title':'Faraid Certificate Application',
    'svc.2.desc':'Help preparing documents and representing your application at the Shariah Court to obtain an official Faraid Certificate.',
    'svc.2.li1':'Preparing affidavits &amp; application forms','svc.2.li2':'Representation at the Syariah Subordinate/High Court','svc.2.li3':'Coordination with Amanah Raya Berhad &amp; EPF',
    'svc.3.title':'Will (Wasiat) Preparation',
    'svc.3.desc':'A Shariah-compliant will, limited to a maximum of 1/3 of net estate, to complete your estate planning.',
    'svc.3.li1':'Advice on the permitted 1/3 limit','svc.3.li2':'Appointing an executor &amp; witnesses','svc.3.li3':'Reviewing &amp; updating an existing will',
    'svc.4.title':'Hibah (Gift) Preparation',
    'svc.4.desc':'Documentation for lifetime gifts (hibah), for more flexible and immediate estate planning.',
    'svc.4.li1':'Movable &amp; immovable property hibah agreements','svc.4.li2':'Takaful &amp; EPF hibah','svc.4.li3':'Advice on the pillars &amp; conditions of a valid hibah',
    'svc.5.title':'Estate Administration',
    'svc.5.desc':'Help obtaining Letters of Administration, Grants of Probate &amp; asset claims at ARB, JKPTG or Court.',
    'svc.5.li1':'Letters of Administration &amp; Grant of Probate','svc.5.li2':'Small &amp; large estate claims','svc.5.li3':'Settling debts &amp; matrimonial assets',
    'svc.6.title':'Shariah Legal &amp; Advisory Services',
    'svc.6.desc':'General advisory on Islamic family matters, matrimonial assets, Baitulmal and Waqf.',
    'svc.6.li1':'Matrimonial asset claims','svc.6.li2':'Baitulmal &amp; Waqf matters','svc.6.li3':'Family negotiation &amp; mediation',

    'svcopt.1':'Faraid Consultation &amp; Calculation','svcopt.2':'Faraid Certificate Application','svcopt.3':'Will (Wasiat) Preparation',
    'svcopt.4':'Hibah Preparation','svcopt.5':'Estate Administration','svcopt.6':'Other',

    'proc.eyebrow':'✦ Simple &amp; Transparent','proc.title':'How To Get Started','proc.lead':'Three simple steps to get the Faraid guidance you need.',
    'proc.1.title':'Reach Out','proc.1.desc':'WhatsApp us or fill a short form with your estate/Faraid details.',
    'proc.2.title':'Initial Consultation','proc.2.desc':'Lawyer Fadzli will discuss your case &amp; explain the right next steps.',
    'proc.3.title':'Guidance &amp; Legal Support','proc.3.desc':'Get a transparent quote &amp; full support until your estate matter is resolved.',
    'proc.cta':'Get Started Now',

    'lwyr.eyebrow':'✦ Lawyer &amp; Consultant','lwyr.title':'Peguam Syarie &amp; Faraid Consultant',
    'lwyr.bio':"Mr. Fadzli Harris brings nearly 10 years of experience in Shariah legal practice. He holds a Bachelor's Degree in Shariah from Mu'tah University, Jordan, and a Postgraduate Diploma in the Administration of Islamic Judiciary from the International Islamic University Malaysia (IIUM). He now focuses on Faraid, Wills, Hibah and Islamic estate administration through Mawaddah Consultancy.",
    'lwyr.cred1':'Nearly 10 years of experience as a Peguam Syarie',
    'lwyr.cred2':"Bachelor's Degree in Shariah — Mu'tah University, Jordan",
    'lwyr.cred3':'Postgraduate Diploma, Administration of Islamic Judiciary — IIUM',
    'lwyr.cred4':'Practice Focus: Faraid, Wills, Hibah &amp; Islamic Estate Administration',
    'lwyr.cred5':'Based in Kedah, serving all of Malaysia','lwyr.cta':'Book An Appointment',

    'faq.eyebrow':'✦ Frequently Asked Questions','faq.title':'Frequently Asked Questions About Faraid',
    'faq.q1':'What is Faraid?',
    'faq.a1':"Faraid is the Islamic estate distribution system based on the Qur'an (particularly Surah An-Nisa') and the Sunnah. It precisely sets each eligible heir's share, and carrying it out is mandatory — not optional.",
    'faq.q2':'Who is eligible to be an heir?',
    'faq.a2':'There are 25 potential heir categories in Faraid (15 male, 10 female). But the actual share depends on who survives at the time of death — the presence of a certain heir can block (hijab) others from receiving a share.',
    'faq.q3':'Can a will change the Faraid distribution?',
    'faq.a3':'A valid will is carried out first, but is capped at a maximum of 1/3 of the net estate. A will cannot be given to an heir who already qualifies under Faraid, unless all other heirs agree after death.',
    'faq.q4':'How do I apply for a Faraid Certificate?',
    'faq.a4':"Applications are made at the relevant State Shariah Court — typically the Subordinate Shariah Court for estates valued at RM100,000 and below, and the Shariah High Court for higher values or layered (munasakhat) cases. Required documents include the death certificate, heirs' identification documents &amp; an asset list.",
    'faq.q5':'Does Faraid apply to EPF, ASB &amp; takaful?',
    'faq.a5':'It depends on the type of nomination. An EPF/takaful nominee typically acts as a trustee, and the money still needs to be distributed according to Faraid — unless there is a separate valid hibah or will. Each case needs to be checked individually.',
    'faq.q6':'How long does the overall estate process take?',
    'faq.a6':'It depends on the value &amp; complexity of the estate, the number of heirs, and how complete the documents are. Simple, well-documented cases can be resolved within a few months, while complex or disputed cases can take longer.',
    'faq.q7':'What is the difference between Faraid, Wasiat &amp; Hibah?',
    'faq.a7':"<strong>Faraid</strong> — mandatory distribution after death according to Shariah. <strong>Wasiat (Will)</strong> — instructions for a small portion of the estate (max 1/3) that take effect after death. <strong>Hibah (Gift)</strong> — a transfer of property during the giver's lifetime, effective immediately.",

    'test.eyebrow':'✦ Testimonials','test.title':'What Our Clients Say',
    'test.placeholder':'"[Write a real client testimonial here once you have their permission.]"','test.name':'— Client Name',

    'contact.eyebrow':'✦ Contact Us','contact.title':'3 Easy Ways To Reach Us',
    'contact.lead':'Choose whichever works best for you — every option connects straight to our WhatsApp.',
    'contact.tab1':'Fill A Form','contact.tab2':'Direct Chat','contact.tab3':'Ask For Pricing',
    'contact.name':'Full Name *','contact.namePh':'Your name','contact.phone':'Phone Number *',
    'contact.service':'Service Needed','contact.msg':'Brief Case Details (optional)',
    'contact.msgPh':"Example: I'd like to know the Faraid shares for a wife, 2 sons and 1 daughter.",
    'contact.send':'Send via WhatsApp',
    'contact.formNote':'This button opens your WhatsApp with a pre-written message. You still need to press "Send" yourself in WhatsApp.',
    'contact.chatTitle':'Chat Directly With Lawyer Fadzli','contact.chatDesc':'Got a quick question? Chat with us directly on WhatsApp — no form needed.',
    'contact.chatBtn':'Start Chat on WhatsApp',
    'contact.priceTitle':'Ask For A Price Estimate','contact.priceDesc':"Pick the service you need, and we'll prepare a WhatsApp message for you.",'contact.priceBtn':'Ask For Pricing',
    'contact.sideWa':'WhatsApp / Phone','contact.sideArea':'Service Area',
    'contact.sideAreaDesc':'Based in Kedah, serving all of Malaysia — appointments via WhatsApp / online.',
    'contact.sideHours':'Response Hours','contact.sideHoursDesc':'Mon – Sat, 9:00am – 6:00pm',

    'footer.tagline':'Transparent Faraid, A Harmonious Family.',
    'footer.disclaimer':'The content on this site is for general reference and educational purposes only, and does not constitute formal legal advice for any specific case. Every Faraid case is unique. Please seek a dedicated consultation before making any decision about estate distribution.',
    'footer.rights':'All rights reserved.',
    'bottombar.call':'Call'
  }
};

/* ===================== APPLY LANGUAGE ===================== */
function applyLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang === 'en' ? 'en' : 'ms';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(translations[lang] && translations[lang][key] !== undefined){
      el.innerHTML = translations[lang][key];
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18n-placeholder');
    if(translations[lang] && translations[lang][key] !== undefined){
      el.setAttribute('placeholder', translations[lang][key]);
    }
  });
  document.querySelectorAll('.lang-toggle').forEach(t=>{
    t.setAttribute('data-active', lang);
    t.querySelectorAll('.lang-opt').forEach(o=>{
      o.classList.toggle('active', o.getAttribute('data-lang') === lang);
    });
  });
  try{ localStorage.setItem('mawaddah_lang', lang); }catch(e){}
}

function setupLangToggle(btn){
  if(!btn) return;
  btn.addEventListener('click', ()=>{
    applyLanguage(currentLang === 'ms' ? 'en' : 'ms');
  });
}

/* ===================== ESTIMATOR LABELS ===================== */
const heirLabels = {
  ms:{
    wife:'Isteri', husband:'Suami', father:'Bapa', mother:'Ibu',
    son:'Anak Lelaki', sons:n=>`Setiap Anak Lelaki (${n} orang)`,
    daughter:'Anak Perempuan', daughters:n=>`Setiap Anak Perempuan (${n} orang)`,
    defer:"Tiada anak lelaki dikesan. Pembahagian dalam kes ini melibatkan peraturan tambahan seperti 'Awl atau Radd yang lebih kompleks. Sila hubungi Peguam Fadzli untuk pengiraan yang tepat.",
    deferBtn:'Hubungi Kami di WhatsApp'
  },
  en:{
    wife:'Wife', husband:'Husband', father:'Father', mother:'Mother',
    son:'Son', sons:n=>`Each Son (${n})`,
    daughter:'Daughter', daughters:n=>`Each Daughter (${n})`,
    defer:"No son detected. Distribution in this case involves more complex rules such as 'Awl or Radd. Please contact Lawyer Fadzli for an accurate calculation.",
    deferBtn:'Contact Us on WhatsApp'
  }
};

/* ===================== INIT ===================== */
document.addEventListener('DOMContentLoaded', ()=>{

  document.getElementById('year').textContent = new Date().getFullYear();

  let savedLang = 'ms';
  try{ savedLang = localStorage.getItem('mawaddah_lang') || 'ms'; }catch(e){}
  applyLanguage(savedLang);
  setupLangToggle(document.getElementById('langToggle'));
  setupLangToggle(document.getElementById('langToggleMobile'));

  /* Scroll: progress bar, navbar, back-to-top */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  let ticking = false;
  function onScroll(){
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = (docHeight>0 ? (scrollTop/docHeight)*100 : 0) + '%';
    navbar.classList.toggle('scrolled', scrollTop > 60);
    backToTop.classList.toggle('visible', scrollTop > 500);
    ticking = false;
  }
  window.addEventListener('scroll', ()=>{
    if(!ticking){ requestAnimationFrame(onScroll); ticking = true; }
  });
  onScroll();
  backToTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

  /* Hamburger / mobile menu */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', ()=>{
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });
  document.querySelectorAll('#mobileMenu a').forEach(a=>{
    a.addEventListener('click', ()=>{
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  /* Scroll reveal + stat counter */
  function animateCount(el){
    const target = parseInt(el.dataset.count, 10);
    let current = 0;
    const step = Math.max(1, Math.round(target/40));
    const timer = setInterval(()=>{
      current += step;
      if(current >= target){ current = target; clearInterval(timer); }
      el.textContent = current;
    }, 30);
  }
  const revealObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        const counter = entry.target.querySelector('[data-count]');
        if(counter && !counter.dataset.done){
          counter.dataset.done = '1';
          animateCount(counter);
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold:0.15});
  document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(item=>{
    item.querySelector('.faq-question').addEventListener('click', ()=>{
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i=>i.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });

  /* Service card "see more" */
  document.querySelectorAll('.see-more-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.getElementById(btn.dataset.target).classList.toggle('open');
      btn.classList.toggle('open');
    });
  });

  /* Contact tabs */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabIndicator = document.getElementById('tabIndicator');
  tabBtns.forEach((btn,i)=>{
    btn.addEventListener('click', ()=>{
      tabBtns.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
      document.getElementById('panel-'+btn.dataset.tab).classList.add('active');
      tabIndicator.style.transform = `translateX(${i*100}%)`;
    });
  });

  /* Estimator: show/hide spouse type */
  document.querySelectorAll('input[name="hasSpouse"]').forEach(radio=>{
    radio.addEventListener('change', ()=>{
      document.getElementById('spouseTypeGroup').style.display =
        document.getElementById('spouseYes').checked ? 'block' : 'none';
    });
  });

  /* Estimator: calculate (safe scope — requires at least 1 son) */
  document.getElementById('calculateFaraidBtn').addEventListener('click', ()=>{
    const hasSpouse = document.getElementById('spouseYes').checked;
    const spouseType = document.querySelector('input[name="spouseType"]:checked')?.value;
    const sons = parseInt(document.getElementById('numSons').value, 10) || 0;
    const daughters = parseInt(document.getElementById('numDaughters').value, 10) || 0;
    const fatherAlive = document.getElementById('fatherAlive').checked;
    const motherAlive = document.getElementById('motherAlive').checked;
    const resultDiv = document.getElementById('faraidResult');
    const L = heirLabels[currentLang] || heirLabels.ms;

    if(sons < 1){
      resultDiv.innerHTML =
        `<div class="estimator-defer">
           <p><i class="fa-solid fa-circle-info"></i> ${L.defer}</p>
           <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener" class="btn btn-gold btn-small">
             <i class="fa-brands fa-whatsapp"></i> ${L.deferBtn}
           </a>
         </div>`;
      return;
    }

    let shares = [];
    let fixedTotal = 0;
    if(hasSpouse && spouseType){
      const frac = spouseType === 'wife' ? 1/8 : 1/4;
      shares.push({label: spouseType==='wife' ? L.wife : L.husband, value: frac});
      fixedTotal += frac;
    }
    if(fatherAlive){ shares.push({label:L.father, value:1/6}); fixedTotal += 1/6; }
    if(motherAlive){ shares.push({label:L.mother, value:1/6}); fixedTotal += 1/6; }

    const remainder = 1 - fixedTotal;
    const totalUnits = sons*2 + daughters*1;
    const sonShare = remainder * 2 / totalUnits;
    const daughterShare = daughters > 0 ? remainder * 1 / totalUnits : 0;

    shares.push({label: sons===1 ? L.son : L.sons(sons), value: sonShare});
    if(daughters > 0) shares.push({label: daughters===1 ? L.daughter : L.daughters(daughters), value: daughterShare});

    let html = '';
    shares.forEach(s=>{
      const pct = (s.value*100).toFixed(1);
      html += `<div class="result-bar-row">
        <div class="result-bar-label"><span>${s.label}</span><strong>${pct}%</strong></div>
        <div class="result-bar-track"><div class="result-bar-fill" data-width="${pct}"></div></div>
      </div>`;
    });
    resultDiv.innerHTML = html;
    requestAnimationFrame(()=>{
      resultDiv.querySelectorAll('.result-bar-fill').forEach(el=>{
        el.style.width = el.dataset.width + '%';
      });
    });
  });

  /* Contact form -> WhatsApp */
  document.getElementById('contactForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const phone = document.getElementById('cPhone').value.trim();
    const service = document.getElementById('cService').value;
    const msg = document.getElementById('cMessage').value.trim();
    const greeting = currentLang==='en' ? 'Assalamualaikum, my name is' : 'Assalamualaikum, nama saya';
    const phoneLabel = currentLang==='en' ? 'Phone' : 'No. telefon';
    const serviceLabel = currentLang==='en' ? 'Service needed' : 'Perkhidmatan diperlukan';
    const detailsLabel = currentLang==='en' ? 'Details' : 'Butiran';
    let text = `${greeting} ${name}. ${phoneLabel}: ${phone}. ${serviceLabel}: ${service}.`;
    if(msg) text += ` ${detailsLabel}: ${msg}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  });

  /* Direct chat -> WhatsApp */
  document.getElementById('directChatBtn').addEventListener('click', (e)=>{
    e.preventDefault();
    const text = currentLang==='en'
      ? "Assalamualaikum Mr. Fadzli, I'd like to chat about Faraid/Wasiat/Hibah services."
      : 'Assalamualaikum Encik Fadzli, saya ingin berbual tentang perkhidmatan Faraid/Wasiat/Hibah.';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  });

  /* Ask price -> WhatsApp */
  document.getElementById('priceBtn').addEventListener('click', ()=>{
    const service = document.getElementById('priceService').value;
    const text = currentLang==='en'
      ? `Assalamualaikum, I would like to ask about the price estimate for: ${service}. Could you share an estimate?`
      : `Assalamualaikum, saya ingin bertanya anggaran kos untuk perkhidmatan: ${service}. Bolehkah dikongsikan anggaran harga?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  });

});
