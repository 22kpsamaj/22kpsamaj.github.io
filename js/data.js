/* =========================================================
   શ્રી બાવીસ ગામ કડવા પાટીદાર સમાજ — વેબસાઈટ ડેટા
   ---------------------------------------------------------
   વેબસાઈટમાં ફેરફાર કરવા માટે મોટાભાગે ફક્ત આ ફાઈલ બદલવાની છે.
   (નામ, ફોટો, ગામ, ગેલેરી, સમાચાર, સોશિયલ લિંક્સ)
   ========================================================= */

window.SAMAJ = {
  /* ---------- સંપર્ક અને સોશિયલ મીડિયા ---------- */
  contact: {
    name: "શ્રી બાવીસ ગામ કડવા પાટીદાર સમાજ",
    sankul: "શ્રી બાવીસ ગામ કડવા પાટીદાર સમાજ સંકુલ",
    address: "શ્રી બાવીસ ગામ કડવા પાટીદાર સમાજ સંકુલ, લાંઘણજ, તા. જિ. મહેસાણા, ગુજરાત",
    phone: "81608 31200",
    phoneIntl: "918160831200",
    email: "22kadavapatidarsamaj@gmail.com",
    mapQuery: "23.447024,72.4908115", // સમાજ સંકુલનું ચોક્કસ લોકેશન (નકશામાં pin)
    mapLink: "https://maps.app.goo.gl/dTqffNy4HLPqwu6e7",
  },

  social: {
    youtube: "https://youtube.com/@22kpsamaj",
    facebook: "https://www.facebook.com/bavisgamkadvapatidarsamaj",
    instagram: "https://www.instagram.com/22_kp_samaj",
    whatsapp: "https://wa.me/918160831200",
  },

  app: {
    name: "22 KP Samaj",
    playStore: "https://play.google.com/store/apps/details?id=com.musterdekho.samaj22kp",
    appStore: "https://apps.apple.com/in/app/22-kp-samaj/id6746847682",
  },

  sankulVideo: "https://youtu.be/JX5e1DEMGo8?si=d8JQY6BaO_H8Peza", // સંકુલનો 3D વિડિયો
  villagesVideo: "https://youtu.be/-KJ-gs2ENyI?si=FxiPftr-mpYTeUWx", // ૨૨ ગામોનો વિડિયો

  /* ---------- ૨૨ ગામ ----------
     km = સમાજ સંકુલ (લાંઘણજ) થી અંતર
     x, y = નકશા પર સ્થાન (લાંઘણજ = 0,0) — આશરે, ફક્ત દેખાવ માટે
     label = નામ ક્યાં દેખાય: t ઉપર, b નીચે, l ડાબે, r જમણે        */
  villages: [
    { gu: "લાંઘણજ", en: "Langhnaj", km: 0, x: 0, y: 0, label: "b", center: true },
    { gu: "આખજ", en: "Akhaj", km: 5.5, x: -49, y: -45, label: "t" },
    { gu: "જોરણંગ", en: "Jorang", km: 5.5, x: -76, y: -12, label: "l" },
    { gu: "ગોઝારીયા", en: "Gozariya", km: 9.7, x: 115, y: -44, label: "r" },
    { gu: "વડું", en: "Vadu", km: 11, x: -84, y: 111, label: "l" },
    { gu: "પલિયડ", en: "Paliyad", km: 11, x: 102, y: 147, label: "r" },
    { gu: "નારદીપુર", en: "Nardipur", km: 16.2, x: 112, y: 230, label: "r" },
    { gu: "લક્ષ્મીપુરા બંગલો", en: "Laxmipura (Banglo)", km: 17, x: -214, y: -2, label: "b" },
    { gu: "અંબાસણ", en: "Ambasan", km: 17.2, x: -238, y: -35, label: "r" },
    { gu: "લીંચ", en: "Linch", km: 17.6, x: -185, y: -75, label: "t" },
    { gu: "નવાપુરા નંદાસણ", en: "Navapura (Nandasan)", km: 20.6, x: -130, y: 142, label: "l" },
    { gu: "લક્ષ્મીપુરા નંદાસણ", en: "Laxmipura (Nandasan)", km: 20.6, x: -163, y: 168, label: "l" },
    { gu: "રૂપાલ", en: "Rupal", km: 22.3, x: 173, y: 277, label: "r" },
    { gu: "ભાવનગરપુરા", en: "Bhavangarpura", km: 25.3, x: -52, y: 399, label: "l" },
    { gu: "કલોલ", en: "Kalol", km: 25.7, x: 6, y: 393, label: "b" },
    { gu: "કસલપુરા", en: "Kasalpura", km: 25.9, x: -304, y: -15, label: "t" },
    { gu: "લીંબોદરા", en: "Limbodra", km: 26.6, x: 315, y: 247, label: "t" },
    { gu: "રાંધેજા", en: "Randheja", km: 27.8, x: 237, y: 323, label: "r" },
    { gu: "કોલવડા", en: "Kolavada", km: 28.2, x: 196, y: 358, label: "b" },
    { gu: "ટીંટોડા", en: "Tintoda", km: 30.5, x: 120, y: 365, label: "t" },
    { gu: "પેથાપુર", en: "Pethapur", km: 31.5, x: 298, y: 362, label: "b" },
    { gu: "ઉવારસદ", en: "Uvarsad", km: 32.4, x: 156, y: 463, label: "r" },
  ],

  /* ---------- કમિટી ----------
     ફોટો ઉમેરવા: ફોટો assets/committee/ ફોલ્ડરમાં મૂકો અને
     photo: "assets/committee/01.jpg" જેવો path લખો.
     ફોટો ચોરસ (ઉદા. 600×600) હોય તો સૌથી સારો દેખાશે.
     મોબાઈલ નંબર: phone: "98250 12345" — ખાલી રાખો તો કાર્ડમાં નંબર દેખાશે નહીં. */
  committee: {
    // ક્રમ: હોદ્દેદારશ્રીઓની યાદી પ્રમાણે, ડાબેથી જમણે — દરેક લાઈનમાં ૩
    office: [
      { role: "અધ્યક્ષશ્રી", name: "રાજેન્દ્રકુમાર અંબાલાલ પટેલ", village: "ગોઝારીયા", phone: "99203 97827", photo: "assets/committee/member-16.webp" },
      { role: "પ્રમુખશ્રી", name: "ભરતભાઈ લક્ષ્મણદાસ પટેલ", village: "ઉવારસદ", phone: "97370 41763", photo: "assets/committee/member-13.webp" },
      { role: "મહામંત્રીશ્રી", name: "કનુભાઈ સાંકળચંદ પટેલ", village: "અંબાસણ", phone: "94275 45365", photo: "assets/committee/member-03.webp" },
      { role: "ઉપપ્રમુખશ્રી", name: "મનીષભાઈ હરગોવિંદદાસ પટેલ", village: "ગોઝારીયા", phone: "90162 09561", photo: "assets/committee/member-15.webp" },
      { role: "ઉપપ્રમુખશ્રી", name: "વિક્રમભાઈ નરોત્તમદાસ પટેલ", village: "લીંચ", phone: "99981 07882", photo: "assets/committee/member-18.webp" },
      { role: "કન્વીનરશ્રી, સમૂહ લગ્ન સમિતિ", name: "દીપકકુમાર નટવરભાઈ પટેલ", village: "લક્ષ્મીપુરા નંદાસણ", phone: "97269 55333", photo: "assets/committee/member-10.webp" },
      { role: "ખજાનચીશ્રી", name: "કિરીટભાઈ શંકરદાસ પટેલ", village: "લાંઘણજ", phone: "99254 41246", photo: "assets/committee/member-04.webp" },
      { role: "મંત્રીશ્રી", name: "કૃણાલકુમાર રામાભાઈ પટેલ", village: "પેથાપુર", phone: "99245 23723", photo: "assets/committee/member-06.webp" },
      { role: "મંત્રીશ્રી", name: "સંજયકુમાર ઘનશ્યામભાઈ પટેલ", village: "કોલવડા", phone: "99094 53933", photo: "assets/committee/member-23.webp" },
      { role: "સહખજાનચીશ્રી", name: "અશ્વિનભાઈ કાંતિલાલ પટેલ", village: "લક્ષ્મીપુરા નંદાસણ", phone: "99251 66201", photo: "assets/committee/member-25.webp" },
      { role: "સહમંત્રીશ્રી", name: "ભરતભાઈ વિઠ્ઠલદાસ પટેલ", village: "રૂપાલ", phone: "99047 96453", photo: "assets/committee/member-14.webp" },
      { role: "ઓડિટરશ્રી", name: "શંકરભાઈ વિરચંદભાઈ પટેલ", village: "ગોઝારીયા", phone: "99096 27633", photo: "assets/committee/member-21.webp" },
      { role: "કન્વીનરશ્રી, યુવા સમિતિ", name: "વિપુલકુમાર રમેશભાઈ પટેલ", village: "લીંચ", phone: "87349 09466", photo: "assets/committee/member-19.webp" },
      { role: "કન્વીનર શ્રીમતી, મહિલા સમિતિ", name: "અંજુબેન વિક્રમભાઈ પટેલ", village: "લીંચ", phone: "99742 30861", photo: "assets/committee/member-01.webp" },
      { role: "મીડિયા કન્વીનરશ્રી", name: "કિશનકુમાર કિરીટભાઈ પટેલ", village: "પેથાપુર", phone: "77779 48775", photo: "assets/committee/member-05.webp" },
      { role: "સહ કન્વીનરશ્રી, સમૂહ લગ્ન સમિતિ", name: "લાલાભાઈ અમરતભાઈ પટેલ", village: "પેથાપુર", phone: "99243 88189", photo: "assets/committee/member-17.webp" },
      { role: "સહ કન્વીનરશ્રી, યુવા સમિતિ", name: "ચિંતનકુમાર અશોકભાઈ પટેલ", village: "લાંઘણજ", phone: "97244 74873", photo: "assets/committee/member-08.webp" },
      { role: "કારોબારી સદસ્યશ્રી", name: "પ્રકાશકુમાર બળદેવભાઈ પટેલ", village: "ગોઝારીયા", phone: "98798 22344", photo: "assets/committee/member-12.webp" },
    ],
    education: [
      { role: "ચેરમેનશ્રી, શિક્ષણ સમિતિ", name: "દીપકકુમાર બળદેવભાઈ પટેલ", village: "રૂપાલ", phone: "98242 94065", photo: "assets/committee/member-11.webp" },
      { role: "વાઈસ ચેરમેનશ્રી, શિક્ષણ સમિતિ", name: "જયંતિભાઈ અંબાલાલ પટેલ", village: "અંબાસણ", phone: "94267 06311", photo: "assets/committee/member-09.webp" },
    ],
    // સલાહકાર સભ્યો — "શિક્ષણ સમિતિ" tab માં ચેરમેન / વાઈસ ચેરમેન નીચે દેખાય છે
    advisors: [
      { role: "સલાહકાર સભ્ય", name: "સંજયકુમાર ઘનશ્યામભાઈ પટેલ", village: "કોલવડા", phone: "99094 53933", photo: "assets/committee/member-23.webp" },
      { role: "સલાહકાર સભ્ય", name: "કૃણાલકુમાર રામાભાઈ પટેલ", village: "પેથાપુર", phone: "99245 23723", photo: "assets/committee/member-06.webp" },
      { role: "સલાહકાર સભ્ય", name: "વિષ્ણુભાઈ સેંધાભાઈ પટેલ", village: "ગોઝારીયા", phone: "98795 00418", photo: "assets/committee/member-20.webp" },
      { role: "સલાહકાર સભ્ય", name: "સુરેશભાઈ પ્રહલાદભાઈ પટેલ", village: "પેથાપુર", phone: "99794 31305", photo: "assets/committee/member-24.webp" },
      { role: "સલાહકાર સભ્ય", name: "રાજેન્દ્રકુમાર પ્રહલાદભાઈ પટેલ", village: "નવાપુરા નંદાસણ", phone: "94270 61176", photo: "assets/committee/member-26.webp" },
      { role: "સલાહકાર સભ્ય", name: "વિજયભાઈ ગોકળદાસ પટેલ", village: "લક્ષ્મીપુરા નંદાસણ", phone: "98793 73058", photo: "assets/committee/member-27.webp" },
      { role: "સલાહકાર સભ્ય", name: "કેયૂરભાઈ કનુભાઈ પટેલ", village: "પેથાપુર", phone: "97146 13330", photo: "assets/committee/member-07.webp" },
      { role: "સલાહકાર સભ્ય", name: "ભાવેશકુમાર પશાભાઈ પટેલ", village: "ગોઝારીયા", phone: "98989 35268", photo: "assets/committee/member-28.webp" },
      { role: "સલાહકાર સભ્ય", name: "શૈલેષભાઈ સોમાભાઈ પટેલ", village: "ગોઝારીયા", phone: "90999 22324", photo: "assets/committee/member-22.webp" },
    ],
  },

  /* ---------- સમાજ સંકુલ નિર્માણના મુખ્ય દાતાશ્રીઓ ----------
     main = સૌથી ઉપર મોટું કાર્ડ, top = પછીની લાઈનમાં ૩ કાર્ડ, list = બાકીના, extra = નીચે પટ્ટી */
  donors: {
    main: { for: "સમાજ સંકુલના દાતા", names: ["સ્વ. મગનભાઈ જોઈતારામ પટેલ પરિવાર (ગોઝારિયા) તથા", "સ્વ. ડૉ. ગિરીશભાઈ કેશવલાલ પટેલ પરિવાર (લાંઘણજ)"], hasta: "હસ્તે : ડૉ. જીતુભાઈ (કેનેડા), ચેતનભાઈ, ચિંતનભાઈ (કેનેડા), દિનેશભાઈ", amount: "૧,૨૧,૧૧,૧૧૧" },
    top: [
      { for: "ઉમિયા માતાજી મંદિરના દાતા", names: ["પટેલ ભરતકુમાર ડાહ્યાભાઈ (કાઠિયા)"], hasta: "હસ્તે : પરેશકુમાર ભરતભાઈ (કેનેડા) અંબાસણ", amount: "૪૧,૧૧,૧૧૧" },
      { for: "મુખ્ય હોલના દાતા", names: ["સ્વ. કપિલાબેન અમૃતભાઈ પટેલ"], hasta: "હસ્તે. પ્રમોદભાઈ તથા જિગ્નેશભાઈ (ખોડલ ડેરી) ગોઝારિયા", amount: "૩૩,૩૩,૩૩૩" },
      { for: "મેઈન ગેટના દાતા", groups: [
        { name: "શ્રી સિદ્ધિવિનાયક ગ્રુપ સ્વ. કપિલાબેન કિર્તનભાઈ (લીંચ)", hasta: "હસ્તે. શર્મિષ્ઠાબેન રાજેન્દ્રકુમાર પટેલ તથા જીલ" },
        { name: "સ્વ. કૈલાસબેન અંબાલાલ (લીંચ)", hasta: "હસ્તે. મિનાક્ષીબેન વિષ્ણુભાઈ, જીજ્ઞાસાબેન નરેશભાઈ તથા રીધમ, કેના, દ્રવ્યા, આર્મી" }
      ], amount: "૨૫,૫૫,૫૫૫" },
    ],
    list: [
      { for: "ઉમિયા ચોકના દાતા", names: ["ગં.સ્વ. મણીબેન દેવચંદદાસ સોમદાસ પટેલ (લીંચ)"], hasta: "હસ્તે. સ્વ. પટેલ બાબુભાઈ દેવચંદદાસ, પટેલ રમેશભાઈ દેવચંદદાસ", amount: "૧૮,૮૮,૮૮૮" },
      { for: "વારીગૃહના દાતા", names: ["સ્વ. પટેલ બળદેવભાઈ અંબાલાલ (રૂપાલ)"], hasta: "હસ્તે. દિપકભાઈ તથા વિપુલભાઈ", amount: "૧૭,૭૭,૭૭૭" },
      { for: "કમ્પાઉન્ડ વોલના દાતા", names: ["પટેલ મધુબેન રાજેન્દ્રભાઈ અંબાલાલ (ગોઝારિયા)"], hasta: "(ધરમરાજા પરિવાર) હાલ : મુંબઈ", amount: "૧૫,૫૫,૫૫૫" },
      { for: "રસોઈ ઘરના દાતા", names: ["પટેલ કાન્તાબેન રમણલાલ ત્રિકમદાસ (લક્ષ્મીપુરા-નંદાસણ)"], hasta: "હસ્તે : નરેશભાઈ તથા પ્રમોદભાઈ", amount: "૧૫,૧૧,૧૧૧" },
      { for: "રૂક્ષ્મણિ પક્ષ રૂમના દાતા", names: ["સ્વ. મુકેશભાઈ ડાહ્યાભાઈ પટેલ (લક્ષ્મીપુરા-નંદાસણ)", "ગં.સ્વ. મીનાબેન મુકેશભાઈ પટેલ"], hasta: "હસ્તે. ભૌમિકભાઈ અને હનીભાઈ", amount: "૯,૯૯,૯૯૯" },
      { for: "કોન્ફરન્સ રૂમના દાતા", names: ["ગં.સ્વ. અમથીબેન અમરતભાઈ પટેલ (પેથાપુર)"], hasta: "હસ્તે. પ્રેમિલાબેન લાલભાઈ અમરતભાઈ", amount: "૭,૭૭,૭૭૭" },
      { for: "કૃષ્ણપક્ષ રૂમના દાતા", names: ["સ્વ. ચંપાબેન વિઠ્ઠલભાઈ માધવદાસ પટેલ (લીંચ)"], hasta: "હસ્તે. પ્રકાશભાઈ વિઠ્ઠલભાઈ પટેલ તથા કૌશિકભાઈ વિઠ્ઠલભાઈ પટેલ (હાલ : અમદાવાદ)", amount: "૬,૬૬,૬૬૬" },
      { for: "રસોડાના દાતા", names: ["વિપુલકુમાર રમેશભાઈ પટેલ (લીંચ)"], hasta: "", amount: "૬,૬૬,૬૬૬" },
      { for: "સત્કાર રૂમના દાતા", names: ["સ્વ. ચંપાબેન વિઠ્ઠલભાઈ માધવદાસ પટેલ (લીંચ)"], hasta: "હસ્તે. પ્રકાશભાઈ વિઠ્ઠલભાઈ પટેલ તથા કૌશિકભાઈ વિઠ્ઠલભાઈ પટેલ (હાલ : અમદાવાદ)", amount: "૬,૧૧,૧૧૧" },
      { for: "કાર્યાલયના દાતા", names: ["પટેલ કેતનકુમાર અમૃતભાઈ વિઠ્ઠલદાસ (પલિયડ)"], hasta: "", amount: "૫,૫૫,૫૫૫" },
    ],
    extra: { for: "સોનાનું છત્તર", text: "પટેલ કાન્તાબેન રમણલાલ ત્રિકમદાસ (હસ્તે. નરેશભાઈ તથા પ્રમોદભાઈ) — લક્ષ્મીપુરા નંદાસણ" },
  },

  /* ---------- ફોટો ગેલેરી (આલ્બમ) ----------
     દરેક કાર્યક્રમ = એક આલ્બમ. કાર્ડ પર ક્લિક કરવાથી બધા ફોટા slideshow માં ખુલે છે.
     નવો આલ્બમ ઉમેરવા:
       1. assets/gallery/<નામ>/ માં ફોટા 01.webp, 02.webp ... નામે મૂકો
          અને નાના ફોટા assets/gallery/<નામ>/thumbs/ માં એ જ નામે મૂકો.
       2. નીચે એક લાઈન ઉમેરો: album = ફોલ્ડર, count = ફોટાની સંખ્યા,
          cover = કવર ફોટાનો નંબર, size: "wide" (મોટું કાર્ડ) / "wide-row" (પહોળું) / "full" (આખી લાઈન) / ખાલી.
     src = એક જ ફોટો. src અને album બંને ખાલી હોય તો "ફોટો ટૂંક સમયમાં" ટાઈલ દેખાશે.  */
  galleryCats: ["બધા", "કાર્યક્રમો", "સંકુલ", "રમતગમત", "સમૂહ લગ્ન"],
  gallery: [
    { title: "જનરલ મીટિંગ", cat: "કાર્યક્રમો", album: "assets/gallery/general-meeting", count: 33, cover: 7, size: "wide" },
    { title: "મહિલા સમિતિ કાર્યક્રમ", cat: "કાર્યક્રમો", album: "assets/gallery/mahila-samiti", count: 37, cover: 6, size: "wide" },
    { title: "સંકુલ નિર્માણ કાર્ય", cat: "સંકુલ", album: "assets/gallery/sankul-nirman", count: 16, cover: 5, size: "wide-row" },
    { title: "ક્રિકેટનું આયોજન", cat: "રમતગમત", album: "assets/gallery/cricket", count: 5, cover: 2, size: "wide-row" },
    { title: "સમૂહ લગ્નોત્સવ", cat: "સમૂહ લગ્ન", album: "assets/gallery/samuh-lagna", count: 20, cover: 14, size: "full" },
  ],
};
