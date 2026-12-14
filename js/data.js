/*
  CIMBL website content.
  Edit the lists below to update the site; index.html and site.js do not need to change.

  people:   current members. photo is optional (img/people/...); without one, initials are shown.
            focus is kept for reference but not shown on the site.
  alumni:   past trainees, newest first.
  pubs:     k = 'j' journal article, 'r' under review, 'c' conference abstract, 'p' patent.
            Put * after a trainee's name (e.g. "S. Fahmy*") to underline it as a CIMBL trainee.
  news:     newest first.
  gallery:  lab photos (img/gallery/...), newest first.
*/
window.CIMBL = {
  people: [
    // Hidden for now; delete the // marks on the next two lines to show her again.
    // { name: "Anahita Seresti", role: "Postdoctoral fellow", photo: "img/people/anahita-seresti.jpg",
    //   focus: "Coronary and myocardial blood flow from CT angiography, dynamic CT perfusion imaging and CFD. PhD, TMU (2025)." },
    { name: "Sarama Shehmir", role: "PhD student", focus: "Joined CIMBL in 2026." },
    { name: "Ali Nazir", role: "MASc student", focus: "A modular in vitro heart valve testing platform." },
    { name: "Sarah Buchwitz", role: "MASc student", photo: "img/people/sarah-buchwitz.jpg",
      focus: "Overcoming spectral bias in physics-informed neural networks for turbulent-like flows." },
    { name: "Ravneet Gill", role: "MEng student", focus: "Joined CIMBL in 2026." },
    { name: "Seraphim Fahmy", role: "BASc student, accelerated master's", photo: "img/people/seraphim-fahmy.jpg",
      focus: "Deep-learning segmentation and robust meshing of coronary arteries from CT angiography. Two-time NSERC USRA recipient." }
  ],

  alumni: [
    { name: "Arman Aghaee", deg: "PhD", yrs: "2022–26", now: "AI Engineer, American Express", photo: "img/people/arman-aghaee.jpg" },
    { name: "Sanjit Pakalapati", deg: "MEng", yrs: "2025–26", now: "GenAI Developer, Tata Consultancy Services" },
    { name: "Anahita Seresti", deg: "PhD", yrs: "2021–25", now: "Postdoctoral Fellow, CIMBL", photo: "img/people/anahita-seresti.jpg" },
    { name: "Aayush Chakravartti", deg: "MASc", yrs: "2023–24", now: "Product Specialist, Verve Medical Products", photo: "img/people/aayush-chakravartti.jpg" },
    { name: "Vivian Tan", deg: "MASc; BASc (URO Award)", yrs: "2021–24", now: "Clinical Trials Manager, Thermo Fisher Scientific", photo: "img/people/vivian-tan.jpg" },
    { name: "Shawn Truong", deg: "BASc (NSERC USRA)", yrs: "2024", now: "Undergraduate student, TMU" },
    { name: "Kayla Javadifar", deg: "BASc (NSERC USRA)", yrs: "2022", now: "Compliance Specialist, AstraZeneca", photo: "img/people/kayla-javadifar.jpg" },
    { name: "Marium Farooqi", deg: "BASc", yrs: "2021", now: "Project Coordinator, Teledyne MEMS" },
    { name: "Zahra Saeed", deg: "BASc", yrs: "2021", now: "Operations Analyst, Toronto Hydro" }
  ],

  pubs: [
    // ---- under review ----
    { k: "r", y: 2026, a: "A. Aghaee*, CK. Macgowan, MO. Khan", t: "Physics-informed neural network-based reconstruction of near-wall hemodynamics from centerline velocity in aortic 4D flow MRI", v: "Computers in Biology and Medicine", d: "Submitted" },
    { k: "r", y: 2026, a: "A. Chakravartti*, S. Fahmy*, M. Mossa-Basha, B. Tian, L. Eisenmenger, C. Hess, D. Saloner, C. Zhu, MO. Khan", t: "The effect of flow suppression techniques and image resolution on the quantitative measurement of wall enhancement in unruptured intracranial aneurysms", v: "American Journal of Neuroradiology", d: "Submitted" },
    { k: "r", y: 2026, a: "F. Rastegar Jooybari, D. Singh Goolaub, MO. Khan, CK. Macgowan", t: "flowXCAT: a newborn and adult digital 4D flow phantom with respiratory motion", v: "Journal of Cardiovascular Magnetic Resonance Imaging", d: "Revision requested" },

    // ---- journal articles ----
    { k: "j", y: 2026, a: "S. Fahmy*, MO. Khan", t: "Meshing around: evaluating the robustness of tetrahedral meshing algorithms for deep-learning segmented coronary arteries", v: "Journal of Biomechanics", d: "113623" },
    { k: "j", y: 2026, a: "A. Seresti*, E. Castillo, S. Fahmy*, K. Menon, AH. Ahmed, PP. Aung, SB. Malik, PK. Nguyen, J. Boyd, AL. Marsden, MO. Khan, K. Nieman", t: "Per-vessel myocardial blood flow improvement after coronary artery bypass graft surgery quantified by CT myocardial perfusion imaging", v: "Journal of Cardiovascular Computed Tomography", d: "" },
    { k: "j", y: 2026, a: "A. Seresti*, E. Castillo, K. Menon, AL. Marsden, PK. Nguyen, SB. Malik, J. Boyd, K. Nieman, MO. Khan", t: "Vessel dependent myocardium at risk on coronary CT angiography validated against dynamic CT myocardial perfusion imaging", v: "Journal of Cardiovascular Translational Research", d: "" },
    { k: "j", y: 2026, a: "C. Shen, M. Zhang, H. Keramati, S. Zhang, R. Gharleghi, JJ. Wentzel, MO. Khan, U. Morbiducci, A. Qayyum, SA. Niederer, S. Samant, YS. Chatzizisis, D. Almeida, T-Y. Tsai, P. Serruys, S. Beier", t: "The anatomy of coronary risk: how arterial geometry shapes coronary artery disease through blood flow haemodynamics – latest methods, insights and clinical implications", v: "Archives of Computational Methods in Engineering", d: "1–35" },
    { k: "j", y: 2026, a: "V. Tan*, D. Eliathamby, C. Simmons, J. Chung, MO. Khan", t: "Biomechanical and functional response of 3D printed materials and silicone elastomers compared to human aortic tissue", v: "Journal of Biomedical Materials Research Part A", d: "114(1): e70022" },
    { k: "j", y: 2025, a: "A. Seresti*, AL. Marsden, AM. Kahn, RR. Reeves, E. Mahmud, B. Al-Khiami, L. Ang, MO. Khan", t: "Validation of CTA-based closed-loop coronary artery flow simulations against intravascular Doppler velocity and pressure measurements", v: "Computer Methods and Programs in Biomedicine", d: "268: 108868" },
    { k: "j", y: 2025, a: "K. Menon, A. Zanoni, MO. Khan, G. Geraci, K. Nieman, DE. Schiavazzi, AL. Marsden", t: "Personalized and uncertainty-aware coronary hemodynamics simulations: from Bayesian estimation to improved multi-fidelity uncertainty quantification", v: "Computer Methods and Programs in Biomedicine", d: "271: 108951" },
    { k: "j", y: 2025, a: "V. Tan*, A. Saprungruang, B. Peel, CK. Macgowan, C. Haller, DJ. Barron, I. Valverde, S-J. Yoo, MO. Khan", t: "Turbulent-like blood flow in neo-aorta in post-Norwood patients", v: "Computers in Biology and Medicine", d: "191: 110083" },
    { k: "j", y: 2025, a: "A. Aghaee*, MO. Khan", t: "Pinning down the accuracy of physics-informed neural networks under laminar and turbulent-like aortic blood flow conditions", v: "Computers in Biology and Medicine", d: "185: 109528" },
    { k: "j", y: 2024, a: "MO. Khan, A. Seresti*, K. Menon, AL. Marsden, K. Nieman", t: "Quantification and visualization of CT myocardial perfusion imaging to detect ischemia-causing coronary arteries", v: "IEEE Transactions on Medical Imaging", d: "43(11): 3690–3697" },
    { k: "j", y: 2024, a: "K. Menon, MO. Khan, ZA. Sexton, J. Richter, PK. Nguyen, SB. Malik, J. Boyd, K. Nieman, AL. Marsden", t: "Personalized coronary and myocardial blood flow models incorporating CT perfusion imaging and synthetic vascular trees", v: "npj Imaging", d: "2(1): 9" },
    { k: "j", y: 2024, a: "A. Aghaee*, MO. Khan", t: "Performance of Fourier-based activation function in physics-informed neural networks for patient-specific cardiovascular flows", v: "Computer Methods and Programs in Biomedicine", d: "247: 108081" },
    { k: "j", y: 2022, a: "AB. Ramachandra, H. Wang, A. Wnorowski, EL. Schwarz, J. Pickering, JC. Heiler, HJ. Lucian, CE. Hironaka, NA. Tran, Y. Liu, MO. Khan, O. Obafemi, Y. Tada, AM. Kahn, N. Sayed, JC. Wu, JD. Humphrey, JH. Boyd, AL. Marsden", t: "Biodegradable external wrapping promotes favorable adaptation in an ovine vein graft model", v: "Acta Biomaterialia", d: "151: 414–425" },
    { k: "j", y: 2022, a: "MX. Jiang, MO. Khan, J. Ghobrial, IS. Rogers, GB. Pettersson, EH. Blackstone, AL. Marsden", t: "Patient-specific fluid–structure simulations of anomalous aortic origin of right coronary arteries", v: "JTCVS Techniques", d: "13: 144–162" },
    { k: "j", y: 2022, a: "MO. Khan, T. Nishi, S. Imura, J. Seo, H. Wang, Y. Honda, K. Nieman, IS. Rogers, JA. Tremmel, J. Boyd, I. Schnittger, AL. Marsden", t: "Colocalization of coronary plaque with wall shear stress in myocardial bridge patients", v: "Cardiovascular Engineering and Technology", d: "13: 797–807" },
    { k: "j", y: 2021, a: "MO. Khan, V. Toro Arana, M. Najafi, DE. MacDonald, T. Natarajan, K. Valen-Sendstad, DA. Steinman", t: "On the prevalence of flow instabilities from high-fidelity computational fluid dynamics of intracranial bifurcation aneurysms", v: "Journal of Biomechanics", d: "127: 110683" },
    { k: "j", y: 2021, a: "MO. Khan, JS. Tran, H. Zhu, J. Boyd, RRS. Packard, RP. Karlsberg, AM. Kahn, AL. Marsden", t: "Low wall shear stress is associated with saphenous vein graft stenosis in patients with coronary artery bypass grafting", v: "Journal of Cardiovascular Translational Research", d: "14: 770–781" },
    { k: "j", y: 2020, a: "T. Natarajan, DE. MacDonald, M. Najafi, MO. Khan, DA. Steinman", t: "On the spectrographic representation of cardiovascular flow instabilities", v: "Journal of Biomechanics", d: "110: 109977" },
    { k: "j", y: 2020, a: "V. Mazzi, D. Gallo, K. Calò, M. Najafi, MO. Khan, G. De Nisco, DA. Steinman, U. Morbiducci", t: "A Eulerian method to analyze wall shear stress fixed points and manifolds in cardiovascular flows", v: "Biomechanics and Modeling in Mechanobiology", d: "19(5): 1403–1423" },
    { k: "j", y: 2020, a: "MO. Khan, V. Toro Arana, C. Rubbert, JF. Cornelius, I. Fischer, R. Bostelmann, H-J. Mijderwijk, B. Turowski, H-J. Steiger, R. May, AK. Petridis", t: "Association between aneurysm hemodynamics and wall enhancement on 3D vessel wall MRI", v: "Journal of Neurosurgery", d: "134(2): 565–575" },
    { k: "j", y: 2019, a: "MO. Khan, K. Valen-Sendstad, DA. Steinman", t: "Direct numerical simulation of laminar–turbulent transition in non-axisymmetric stenosis models for Newtonian vs. shear-thinning non-Newtonian rheologies", v: "Flow, Turbulence and Combustion", d: "102: 43–72" },
    { k: "j", y: 2019, a: "C. Fung, E. Mavrakis, A. Filis, I. Fischer, M. Suresh, A. Tortora, JF. Cornelius, RB. Bostelmann, J. Gralla, J. Beck, A. Raabe, MO. Khan, HJ. Steiger, AK. Petridis", t: "Anatomical evaluation of intracranial aneurysm rupture risk in patients with multiple aneurysms", v: "Neurosurgical Review", d: "42: 539–547" },
    { k: "j", y: 2018, a: "P. Berg, S. Voß, S. Saalfeld, G. Janiga, A. Bergersen, K. Valen-Sendstad, J. Bruening, L. Goubergrits, A. Spuler, NM. Cancelliere, DA. Steinman, VM. Pereira, TL. Chiu, ACO. Tsang, BJ. Chung, JR. Cebral, S. Cito, J. Pallarès, G. Copelli, B. Csippa, G. Paál, S. Fujimura, H. Takao, S. Hodis, G. Hille, C. Karmonik, S. Elias, K. Kellermann, MO. Khan, AL. Marsden, HG. Morales, S. Piskin, EA. Finol, M. Pravdivtseva, H. Rajabzadeh-Oghaz, N. Paliwal, H. Meng, S. Seshadhri, M. Shojima, S-I. Sugiyama, K. Niizuma, S. Sindeev, S. Frolov, T. Wagner, A. Brawanski, Q. Yi, Y-A. Wu, KD. Carlson, DD. Daescu, O. Beuing", t: "Multiple aneurysms anatomy challenge 2018 (MATCH) – phase I: segmentation", v: "Cardiovascular Engineering and Technology", d: "9(4): 565–581" },
    { k: "j", y: 2018, a: "K. Valen-Sendstad, A. Bergersen, Y. Shimogonya, L. Goubergrits, J. Bruening, J. Pallares, A. Vernet, S. Piskin, K. Pekkan, A. Geers, I. Larrabide, S. Rapaka, V. Mihalef, W. Fu, A. Qiao, K. Jain, S. Roller, K-A. Mardal, R. Kamakoti, T. Spirka, N. Ashton, A. Revell, N. Aristokleous, J. Houston, F. Ishida, M. Tsuji, PG. Menon, L. Browne, S. Broderick, M. Shojima, S. Koizumi, M. Barbour, A. Aliseda, H. Morales, T. Lefevre, S. Hodis, Y. Al-Smadi, J. Tran, A. Marsden, S. Vaippummadhom, A. Srinivasan, AG. Brown, K. Debus, K. Niizuma, S. Rashad, MO. Khan, AR. Updegrove, SC. Shadden, BMW. Cornelissen, BLM. Majoie, P. Berg, S. Glaber, K. Kono, DA. Steinman", t: "Real-world variability in the prediction of intracranial aneurysm wall shear stress: the 2015 International Aneurysm CFD Challenge", v: "Cardiovascular Engineering and Technology", d: "9(4): 544–565" },
    { k: "j", y: 2017, a: "MO. Khan, K. Valen-Sendstad, DA. Steinman", t: "Cerebral aneurysm blood flow simulations: there are solver settings and then there are solver settings", v: "Journal of Biomechanics", d: "61: 280" },
    { k: "j", y: 2017, a: "MO. Khan, C. Chnafa, D. Gallo, F. Molinari, U. Morbiducci, DA. Steinman, K. Valen-Sendstad", t: "On the quantification and visualization of transient periodic instabilities in pulsatile flows", v: "Journal of Biomechanics", d: "52: 179–192" },
    { k: "j", y: 2017, a: "MO. Khan, DA. Steinman, K. Valen-Sendstad", t: "Non-Newtonian vs. numerical rheology: practical impact of shear-thinning on the prediction of stable and unstable flows in intracranial aneurysms", v: "International Journal for Numerical Methods in Biomedical Engineering", d: "33(7): e2836" },
    { k: "j", y: 2015, a: "MO. Khan, K. Valen-Sendstad, DA. Steinman", t: "Narrowing the expertise gap for predicting intracranial aneurysm hemodynamics: impact of solver numerics versus mesh and time-step resolution", v: "American Journal of Neuroradiology", d: "36(7): 1310–1316" },
    { k: "j", y: 2015, a: "P. Berg, C. Roloff, O. Beuing, S. Voss, S. Sugiyama, N. Aristokleous, A. Anayiotos, N. Ashton, A. Revell, N. Bressloff, A. Brown, B. Chung, J. Cebral, G. Copelli, W. Fu, A. Qiao, A. Geers, S. Hodis, D. Dragomir-Daescu, E. Nordahl, Y. Bora Suzen, MO. Khan, K. Valen-Sendstad, K. Kono, P. Menon, P. Albal, O. Mierka, R. Münster, H. Morales, O. Bonnefous, J. Osman, L. Goubergrits, J. Pallares, S. Cito, A. Passalacqua, S. Piskin, K. Pekkan, S. Ramalho, N. Marques, S. Sanchi, K. Schumacher, J. Sturgeon, H. Švihlová, J. Hron, G. Usera, M. Mendina, J. Xiang, H. Meng, D. Steinman, G. Janiga", t: "The Computational Fluid Dynamics Rupture Challenge 2013 – phase II: variability of hemodynamic simulations in two intracranial aneurysms", v: "Journal of Biomechanical Engineering", d: "137: 121008" },

    // ---- conference abstracts ----
    { k: "c", y: 2027, a: "A. Nazir*, MO. Khan", t: "Development and preliminary assessment of a modular in vitro heart valve testing platform", v: "Heart Valve Society Annual Meeting, Amsterdam, Netherlands", d: "Submitted" },
    { k: "c", y: 2026, a: "S. Buchwitz*, MO. Khan", t: "Tackling spectral bias in physics-informed neural networks for turbulent-like cardiovascular flows", v: "APS Division of Fluid Dynamics, Orlando, USA", d: "" },
    { k: "c", y: 2026, a: "S. Fahmy*, A. Seresti*, MO. Khan", t: "Evaluation of automated nnU-Net convolutional neural network segmentation of coronary arteries and ascending aorta from coronary CT angiography", v: "World Congress of Biomechanics, Vancouver, Canada", d: "" },
    { k: "c", y: 2026, a: "MO. Khan", t: "CardioPINNs: an inverse physics-informed neural network platform for cardiovascular blood flow simulations", v: "17th World Congress on Computational Mechanics, Munich, Germany", d: "" },
    { k: "c", y: 2025, a: "A. Aghaee*, CK. Macgowan, MO. Khan", t: "Validating PINNs using high-resolution in vitro 4D flow MRI in aortic phantoms using measurements away from the wall", v: "APS Division of Fluid Dynamics, Houston, USA", d: "" },
    { k: "c", y: 2025, a: "A. Chakravartti*, C. Zhu, MO. Khan", t: "Differences in aneurysm wall enhancement on vessel-wall MRI using standard and advanced flow suppression modules", v: "Interdisciplinary Cerebrovascular Symposium, Buffalo, USA", d: "" },
    { k: "c", y: 2025, a: "A. Seresti*, K. Kitagawa, MO. Khan", t: "Vessel-specific coronary blood flow using CT myocardial perfusion imaging: correlation with invasive FFR", v: "Society of Cardiovascular Computed Tomography, Montreal, Canada", d: "" },
    { k: "c", y: 2024, a: "V. Tan*, D. Eliathamby, C. Simmons, J. Chung, MO. Khan", t: "Evaluating the biomechanical response of 3D printed synthetic tissue-mimicking materials for cardiovascular applications", v: "Summer Biomechanics, Bioengineering and Biotransport Conference, Lake Geneva, USA", d: "" },
    { k: "c", y: 2024, a: "A. Aghaee*, MO. Khan", t: "Accuracy of physics-informed neural networks under laminar and turbulent-like aortic flow conditions", v: "Summer Biomechanics, Bioengineering and Biotransport Conference, Lake Geneva, USA", d: "" },
    { k: "c", y: 2024, a: "A. Aghaee*, MO. Khan", t: "Evaluation of physics-informed neural networks performance for aortic blood flow simulation under different severity of stenosis", v: "World Congress on Computational Mechanics, Vancouver, Canada", d: "" },
    { k: "c", y: 2024, a: "A. Seresti*, MO. Khan", t: "Computational approach to non-invasively assess velocity in arteries from CT perfusion imaging", v: "World Congress on Computational Mechanics, Vancouver, Canada", d: "" },
    { k: "c", y: 2023, a: "A. Aghaee*, MO. Khan", t: "Physics-informed neural networks with Fourier-based activation function to model complex cardiovascular flows", v: "Summer Biomechanics, Bioengineering and Biotransport Conference, Vail, USA", d: "" },

    // ---- patents ----
    { k: "p", y: 2020, a: "MO. Khan, AM. Kahn, AL. Marsden", t: "Hemodynamic and morphological predictors of vascular graft failure", v: "United States Patent", d: "US 10,709,400" }
  ],

  news: [
    { d: "2026", t: "Prof. Owais Khan is promoted to Associate Professor with tenure." },
    { d: "2026", t: "Welcome to Sarama Shehmir (PhD), Ali Nazir (MASc), Sarah Buchwitz (MASc) and Ravneet Gill (MEng). Anahita Seresti stays on as a postdoctoral fellow." },
    { d: "Jun 2026", t: "Arman Aghaee completes his PhD on physics-informed neural networks for cardiovascular flows, then joins American Express as an AI Engineer." },
    { d: "2026", t: "Seraphim Fahmy's paper on meshing deep-learning-segmented coronary arteries is published in the Journal of Biomechanics." },
    { d: "2026", t: "New Mitacs Accelerate partnership with Exact Imaging." },
    { d: "2026", t: "CIMBL presents at the World Congress of Biomechanics (Vancouver), the World Congress on Computational Mechanics (Munich) and APS DFD (Orlando)." },
    { d: "2025", t: "Anahita Seresti completes her PhD on CT-based quantification of coronary and myocardial blood flow." },
    { d: "2025", t: "New Mitacs partnerships with Multiverse Computing and Klick." },
    { d: "2024", t: "CIMBL receives a Canada Foundation for Innovation John R. Evans Leaders Fund award." },
    { d: "Sep–Nov 2024", t: "Vivian Tan and Aayush Chakravartti defend their MASc theses." },
    { d: "Jun 2023", t: "Vivian Tan presents at SB3C as a finalist in the Bachelor's student paper competition." },
    { d: "2022", t: "CIHR Project Grant awarded, with Prof. Khan as co-PI." },
    { d: "2021", t: "CIMBL opens at Toronto Metropolitan University with an NSERC Discovery Grant and a Banting Discovery Award." }
  ],

  gallery: [
    { src: "img/gallery/2026-09-farewell.jpg", cap: "Farewell for Murad, September 2026" },
    { src: "img/gallery/2026-06-arman-phd.jpg", cap: "Celebrating Arman's PhD, June 2026" },
    { src: "img/gallery/2026-06-arman-phd-lunch.jpg", cap: "Arman's PhD lunch, June 2026" },
    { src: "img/gallery/2025-07-ics-buffalo.jpg", cap: "Interdisciplinary Cerebrovascular Symposium, Buffalo, 2025" },
    { src: "img/gallery/2025-07-ics-buffalo-2.jpg", cap: "With colleagues at ICS 2025, Buffalo" },
    { src: "img/gallery/2024-11-aayush-masc.jpg", p: true, cap: "Aayush's MASc defence party, November 2024" },
    { src: "img/gallery/2024-09-vivian-masc.jpg", cap: "Vivian's MASc defence party, September 2024" },
    { src: "img/gallery/2024-07-wccm.jpg", cap: "World Congress on Computational Mechanics, Vancouver, July 2024" },
    { src: "img/gallery/2024-07-wccm-anahita.jpg", cap: "Anahita presenting CT perfusion work at WCCM 2024" },
    { src: "img/gallery/2024-07-wccm-arman.jpg", cap: "Arman presenting physics-informed neural networks at WCCM 2024" },
    { src: "img/gallery/2024-06-sb3c.jpg", cap: "SB3C, Lake Geneva, June 2024" },
    { src: "img/gallery/2024-06-sb3c-poster.jpg", p: true, cap: "Vivian with her SB3C 2024 poster" },
    { src: "img/gallery/2024-ibest.jpg", p: true, cap: "iBEST symposium, 2024" },
    { src: "img/gallery/2024-ibest-award.jpg", cap: "Vivian and Prof. Khan at the iBEST symposium, 2024" },
    { src: "img/gallery/2023-06-sb3c.jpg", cap: "Vivian, a finalist in the SB3C 2023 Bachelor's paper competition" },
    { src: "img/gallery/2023-06-sb3c-group.jpg", cap: "At SB3C 2023" },
    { src: "img/gallery/2023-06-zhu-visit.jpg", cap: "Dr. Chengcheng Zhu (University of Washington) visiting CIMBL, June 2023" },
    { src: "img/gallery/2022-09-uro.jpg", p: true, cap: "Vivian presenting at the TMU Undergraduate Research Opportunities showcase, 2022" },
    { src: "img/gallery/2022-08-toronto-island.jpg", cap: "Lab picnic on Toronto Island, August 2022" },
    { src: "img/gallery/2022-08-toronto-skyline.jpg", cap: "Toronto from the island, lab picnic 2022" }
  ]
};
