/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH FOR ALL GITHUB POSTERS (32 ENGLISH & MARATHI CARDS)
 * ============================================================================
 * How to update on GitHub:
 * 1. Click the pencil icon (Edit this file) on GitHub.com.
 * 2. Update any names, dates, times, venues, phone numbers, or events below.
 * 3. Commit changes -> GitHub Actions automatically regenerates every JPG!
 * ============================================================================
 */
(function (global) {
  const SHARED = {
    phone1: "+91 94047 83853",
    phone2: "+91 96657 56603",
    en: {
      groomFullName: "GAURAV",
      brideFullName: "DNYANESHWARI",
      groomParents: "Mrs. Suvarna & Mr. Kailas Shahaji Jagtap",
      brideParents: "Mrs. Sangita & Mr. Tukaram Bhanudas Dhaktode",
      venueName: "Shree Lawns",
      venueAddress: "Amarapur, Shevgaon, Maharashtra 414505",
      contact1Name: "Mr. Kailas Jagtap",
      contact1FullName: "Mr. Kailas Shahaji Jagtap",
      contact2Name: "Mr. Sanket Jagtap",
    },
    mr: {
      groomName: "गौरव",
      brideName: "ज्ञानेश्वरी",
      groomParents: "सौ. सुवर्णा व श्री. कैलास शहाजी जगताप",
      brideParents: "सौ. संगीता व श्री. तुकाराम भानुदास धकटोडे",
      venueName: "श्री लॉन्स",
      venueAddress: "अमरापुर, ता. शेवगाव, जि. अहिल्यानगर ४१४५०५",
      contact1Name: "श्री. कैलास जगताप",
      contact1FullName: "श्री. कैलास शहाजी जगताप",
      contact2Name: "श्री. संकेत जगताप",
    },
  };

  global.POSTER_DATA = {
    // Gallery hub page (index.html) metadata
    hub: {
      dateBanner: "GAURAV & DNYANESHWARI · 20–21 FEBRUARY 2027",
      title: "WhatsApp Single-Page Invitations",
      subtitle:
        "16 distinct royal themes (each in English & Marathi) — edit poster-data.js on GitHub and GitHub Actions automatically rebuilds all downloadable JPGs.",
    },

    // English Grid Posters (Original + Themes 1–6 + Themes 8–11)
    en: {
      shloka: "॥ श्री गणेशाय नमः ॥",
      titleEyebrow: "THE",
      titleScript: "Wedding",
      titleSub: "CELEBRATIONS",
      groomName: SHARED.en.groomFullName,
      groomParents: `Son of ${SHARED.en.groomParents}`,
      coupleJoiner: "and",
      brideName: SHARED.en.brideFullName,
      brideParents: `Daughter of ${SHARED.en.brideParents}`,
      itineraryHeading: "ITINERARY",
      events: [
        // Example if you ever want to add Mehndi back:
        // { date: "FRI, 19 FEB 2027", title: "Mehndi", time: "04:00 P.M. ONWARDS", venue: "Swarnangan - Niwas", address: "Adinath vasahat, Rahuri-Factory, Tal- Rahuri, Dist- Ahilyanagar, 413706", highlight: false },
        {
          date: "SAT, 20 FEB 2027",
          title: "Engagement",
          time: "04:00 P.M. ONWARDS",
          venue: SHARED.en.venueName,
          address: SHARED.en.venueAddress,
          highlight: false,
        },
        {
          date: "SAT, 20 FEB 2027",
          title: "Haldi",
          time: "04:00 P.M. ONWARDS",
          venue: SHARED.en.venueName,
          address: SHARED.en.venueAddress,
          highlight: false,
        },
        {
          date: "SUN, 21 FEB 2027",
          title: "Wedding",
          time: "01:30 P.M. ONWARDS",
          venue: SHARED.en.venueName,
          address: SHARED.en.venueAddress,
          highlight: true,
        },
      ],
      blessing: "Your gracious presence & blessings are our greatest joy",
      contactsHeading: "GROOM'S FAMILY",
      contacts: [
        { name: SHARED.en.contact1Name, phone: SHARED.phone1 },
        { name: SHARED.en.contact2Name, phone: SHARED.phone2 },
      ],
      hashtag: "#GauravWedsDnyaneshwari",
    },

    // Marathi Grid Posters (Original + Themes 1–6 + Themes 8–11)
    mr: {
      shloka: "॥ श्री गणेशाय नमः ॥",
      titleEyebrow: "सस्नेह निमंत्रण",
      titleScript: "शुभविवाह",
      titleSub: "मंगल सोहळा",
      groomName: `चि. ${SHARED.mr.groomName}`,
      groomParents: `${SHARED.mr.groomParents} यांचे चिरंजीव`,
      coupleJoiner: "व",
      brideName: `चि. सौ. का. ${SHARED.mr.brideName}`,
      brideParents: `${SHARED.mr.brideParents} यांची सुकन्या`,
      itineraryHeading: "कार्यक्रम पत्रिका",
      events: [
        {
          date: "शनिवार, २० फेब्रु. २०२७",
          title: "साखरपुडा",
          time: "सायं. ४:०० वाजल्यापासून",
          venue: SHARED.mr.venueName,
          address: SHARED.mr.venueAddress,
          highlight: false,
        },
        {
          date: "शनिवार, २० फेब्रु. २०२७",
          title: "हळद",
          time: "सायं. ४:०० वाजल्यापासून",
          venue: SHARED.mr.venueName,
          address: SHARED.mr.venueAddress,
          highlight: false,
        },
        {
          date: "रविवार, २१ फेब्रु. २०२७",
          title: "शुभविवाह",
          time: "दु. १:३० वाजल्यापासून",
          venue: SHARED.mr.venueName,
          address: SHARED.mr.venueAddress,
          highlight: true,
        },
      ],
      blessing: "आपली स्नेहपूर्ण उपस्थिती व शुभाशीर्वाद हाच आमचा खरा आनंद आहे",
      contactsHeading: "वर पक्ष संपर्क",
      contacts: [
        { name: SHARED.mr.contact1Name, phone: SHARED.phone1 },
        { name: SHARED.mr.contact2Name, phone: SHARED.phone2 },
      ],
      hashtag: "#गौरवज्ञानेश्वरीविवाह",
    },

    // Traditional Lagnapatrika Posters (Theme 7 + Themes 12–15)
    patrika: {
      en: {
        bannerLines: ["CORDIAL", "INVITE"],
        shloka: "॥ SHREE GANESHAY NAMAH ॥",
        invocationLines: [
          "With the divine blessings of Lord Hari & our",
          "Kuladevta",
        ],
        groomPrefix: "Chi.",
        groomName: SHARED.en.groomFullName,
        groomParentsLine: `(Son of ${SHARED.en.groomParents})`,
        conjunction: "and",
        bridePrefix: "Chi. Sau. Ka.",
        brideName: SHARED.en.brideFullName,
        brideParentsLine: `(Daughter of ${SHARED.en.brideParents})`,
        weddingHeading: "॥ Auspicious Wedding ॥",
        muhuratLines: [
          "Magh Krishna Pratipada, Shaka 1948",
          "Sunday, 21st Feb 2027 at 01:30 P.M.",
          "We joyfully invite you with family & friends to grace",
          "this occasion and bless the couple.",
        ],
        hostsHeading: "✽ With Warm Regards ✽",
        contacts: [
          { name: SHARED.en.contact1FullName, phone: SHARED.phone1 },
          { name: SHARED.en.contact2Name, phone: SHARED.phone2 },
        ],
        familyHighlight: "THE ENTIRE JAGTAP FAMILY",
        preWeddingHeading: "✽ Engagement & Haldi ✽",
        preWeddingLines: [
          "Saturday, 20th Feb 2027 · 04:00 P.M.",
          "(At the Venue)",
        ],
        venueLabel: "✽ VENUE ✽",
        venueName: "SHREE LAWNS",
        venueAddressLines: ["Amarapur, Shevgaon,", "Ahilyanagar 414505"],
      },
      mr: {
        bannerLines: ["सस्नेह", "निमंत्रण"],
        shloka: "॥ श्री गणेशाय नमः ॥",
        invocationLines: ["स.न.वि.वि. आमचे येथे श्रीहरी व कुलदेवतेच्या कृपेने"],
        groomPrefix: "चि.",
        groomName: SHARED.mr.groomName,
        groomParentsLine: `(${SHARED.mr.groomParents} यांचे चिरंजीव)`,
        conjunction: "आणि",
        bridePrefix: "चि. सौ. का.",
        brideName: SHARED.mr.brideName,
        brideParentsLine: `(${SHARED.mr.brideParents} यांची सुकन्या)`,
        weddingHeading: "॥ यांचा शुभविवाह ॥",
        muhuratBoldLines: [
          "मिती माघ वद्य १, शके १९४८ · रविवार दि. २१/०२/२०२७",
          "रोजी दुपारी १.३० वा.",
        ],
        muhuratTailAfterLine2: " या शुभमुहूर्तावर योजिले आहे.",
        muhuratBodyLines: [
          "या मंगलसमयी सहकुटुंब सहपरिवार व मित्र मंडळीसह",
          "उपस्थित राहून वधू-वरास शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",
        ],
        hostsHeading: "✽ आपले नम्र ✽",
        contacts: [
          { name: SHARED.mr.contact1FullName, phone: SHARED.phone1 },
          { name: SHARED.mr.contact2Name, phone: SHARED.phone2 },
        ],
        familyHighlight: "समस्त जगताप परिवार",
        preWeddingHeading: "✽ साखरपुडा व हळदी समारंभ ✽",
        preWeddingLines: [
          "शनिवार दि. २०/०२/२०२७ रोजी सायं. ४.०० वा.",
          "(विवाहस्थळी)",
        ],
        venueLabel: "✽ विवाहस्थळ ✽",
        venueName: SHARED.mr.venueName,
        venueAddressLines: ["अमरापुर, ता. शेवगाव,", "जि. अहिल्यानगर ४१४५०५"],
      },
    },
  };
})(window);
