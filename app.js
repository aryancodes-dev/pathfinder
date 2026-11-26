
"use strict";
/* ================= CATEGORIES ================= */
var CATS=[
 {id:"education",name:"Education & Scholarships",desc:"Scholarships, fee help, student documents, education loans",icon:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>'},
 {id:"finance",name:"Financial Assistance",desc:"Government money help, pensions, welfare payments",icon:'<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>'},
 {id:"documents",name:"Documents & Certificates",desc:"Aadhaar, PAN, voter ID, birth, caste, income, domicile certificates",icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/>'},
 {id:"family",name:"Family & Welfare",desc:"Ration card, women & family schemes, food assistance",icon:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'},
 {id:"jobs",name:"Jobs & Business",desc:"Government jobs, business registration, MSME, loans",icon:'<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'},
 {id:"health",name:"Health & Benefits",desc:"Ayushman card, health schemes, medical assistance",icon:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h6.27"/>'},
 {id:"housing",name:"Housing & Property",desc:"Housing schemes, property documents, municipal services",icon:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'},
 {id:"legal",name:"Legal & Complaints",desc:"Complaints, fraud reports, appeals, grievances, RTI",icon:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>'},
 {id:"agriculture",name:"Agriculture",desc:"Farmer benefits, PM-KISAN, subsidies, crop insurance",icon:'<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>'},
 {id:"business",name:"Business & Finance",desc:"Udyam/MSME, GST, business loans, subsidies",icon:'<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4"/>'},
 {id:"travel",name:"Travel & Identity",desc:"Passport, driving licence, identity documents",icon:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>'},
 {id:"local",name:"Local Services",desc:"Electricity, water, municipal & district services",icon:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>'},
 {id:"other",name:"Other",desc:"Anything else — describe it and Pathfinder will guide you",icon:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>'}
];
function catName(id){for(var i=0;i<CATS.length;i++)if(CATS[i].id===id)return CATS[i].name;return "Other";}
var STATES=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"];
var VERIFIED_DATE="25 Nov 2026";
var RULES_NOTE="Rules, fees and dates change. Confirm every detail on the official site before you submit — this roadmap is a guide, not a substitute for the official portal.";
/* Step builder: t title, w what, y why, wh where, d docs, tap button, e enter, n next, wr wrong */
function S(t,w,y,wh,d,tap,e,n,wr){return{t:t,w:w,y:y,wh:wh,d:d,tap:tap,e:e,n:n,wr:wr};}
/* Doc builder: n name, k kind req/opt/alt, sub note, help key, fmt format note */
function D(n,k,sub,help,fmt){return{n:n,k:k,sub:sub||"",help:help||"",fmt:fmt||""};}

/* ================= PROCEDURE DATABASE (data-driven) =================
   verified:true entries carry a real official link + last-verified date.
   Nothing here invents fees or deadlines: fee/deadline text says where the
   official figure is shown when it is not fixed. */
var PROCEDURES=[
{id:"scholarship",cat:"education",title:"Apply for a Scholarship",titleHi:"छात्रवृत्ति के लिए आवेदन करें",dept:"Ministry of Education / State Education Depts",
 portal:"National Scholarship Portal (NSP)",officialUrl:"https://scholarships.gov.in",officialLabel:"scholarships.gov.in",helpline:"0120-6619540",verified:true,updated:"2026-11-25",
 fee:"No application fee is charged by the NSP portal itself.",deadline:null,deadlineNote:"Each scheme has its own last date, shown on scholarships.gov.in — check there; dates change every cycle.",
 keywords:["scholarship","scholorship","scolarship","nsp","chhatravritti","छात्रवृत्ति","student money","fees help","study money","ছাত্রবৃত্তি","বৃত্তি","student financial assistance","college fees help","education money"],
 docs:[D("Aadhaar card","req","","aadhaar"),D("Bank passbook — account in your own name, Aadhaar-seeded for DBT","req","","bank"),D("Income certificate","req","","income"),D("Last marksheet","req","","marksheet"),D("Bonafide certificate from your institute","req","","bonafide"),D("Current-year fee receipt","req","","feereceipt"),D("Caste certificate (if your scheme needs it)","opt","","caste"),D("Domicile certificate (if your scheme needs it)","opt","","domicile")],
 steps:[
  S("Complete One Time Registration (OTR)","Create your one-time registration on the scholarship portal using Aadhaar and face authentication.","The portal identifies you with this 14-digit OTR number every year, so you register only once.","National Scholarship Portal","Aadhaar card + mobile number linked to Aadhaar","Tap “New Registration / OTR” on the home page","Your Aadhaar number and details exactly as printed on Aadhaar","You get a 14-digit OTR number — note it down safely, then log in.","Using a mobile number not linked to Aadhaar — OTP and face authentication will fail."),
  S("Log in and choose your scheme","Log in with your OTR and read the scheme list; pick the scheme whose eligibility matches your course, category, income and state.","Applying to a scheme you are not eligible for wastes the whole cycle — it is rejected at verification.","NSP — scheme list","Your 14-digit OTR number","Tap “Login” then open the schemes list","Your OTR number and password","The application form for your chosen scheme opens.","Choosing by amount instead of eligibility — match course, category and income limit first."),
  S("Fill the application form","Fill personal, academic and bank details slowly, exactly as printed on your documents.","Even one different letter in your name or date of birth between documents is a top rejection reason.","NSP — application form","Marksheet, Aadhaar, bank passbook open in front of you","Tap “Fresh Application” / your scheme's Apply button","Name and date of birth letter-for-letter as on Aadhaar and marksheet","You move to document upload.","Shortening your name or guessing a field — check the scheme guidelines instead."),
  S("Add your Aadhaar-seeded bank account","Enter the account number and IFSC of your own Aadhaar-seeded bank account.","Scholarship money is paid by DBT (Direct Benefit Transfer) into this account only.","NSP — bank details section","Bank passbook","Enter details in the Bank Details section","Account number + IFSC of the seeded account","Upload documents and submit.","Giving a parent's account or one not seeded with Aadhaar — payment fails even after approval."),
  S("Upload documents and submit","Upload clear scans of each document where asked, preview them, and submit before your scheme's last date on the portal.","Unreadable uploads are rejected, and the portal is slow on the last day.","NSP — upload & final submit","Income certificate, marksheet, bonafide, fee receipt, caste/domicile if needed","Tap “Final Submit” after previewing every file","Nothing new — just verify each upload is readable","Save the application ID; your institute verifies next.","Blurry or cut-off uploads, and waiting until the last day."),
  S("Track status and finish verification","Check status regularly; your institute and district verify, and defects must be fixed quickly.","Ignoring a defect message until the window closes loses the scholarship.","NSP — Track Application Status","Application ID + OTR login","Open “Track Application Status”","Your application ID","Payment comes by DBT after approval — done when status shows payment processed.","Not re-submitting after a defect is raised.")
 ]},
{id:"student-finance",cat:"finance",title:"Student Financial Assistance (fees help)",titleHi:"छात्र आर्थिक सहायता",dept:"Ministry of Education / State Govts / Banks",
 portal:"National Scholarship Portal + Vidya Lakshmi (education loans)",officialUrl:"https://scholarships.gov.in",officialLabel:"scholarships.gov.in",helpline:"NSP: 0120-6619540 · Vidya Lakshmi: see vidyalakshmi.co.in",verified:true,updated:"2026-11-25",
 fee:"No fee on NSP. Education-loan terms are set by the bank and shown before you accept.",deadline:null,deadlineNote:"Scholarship dates are on scholarships.gov.in. There is no single deadline for education loans.",
 keywords:["student financial assistance","financial help for studies","paisa chahiye padhai","college fees ke liye paisa","fees ke liye paisa","student ke liye paisa","মুঝে পৈসা","ছাত্রের জন্য টাকা","আর্থিক সাহায্য","fees too high","cannot pay fees","education loan","vidya lakshmi","money for college","sarkar se paisa student"],
 docs:[D("Aadhaar card","req","","aadhaar"),D("Income certificate","req","","income"),D("Last marksheet","req","","marksheet"),D("Bonafide certificate","req","","bonafide"),D("Fee structure / fee receipt from institute","req","","feereceipt"),D("Bank passbook (own, Aadhaar-seeded)","req","","bank"),D("Caste certificate (if applicable)","opt","","caste")],
 steps:[
  S("Understand your two main routes","Route 1: a scholarship (free money you do not repay) via NSP or your state portal. Route 2: an education loan via Vidya Lakshmi, repaid after studies.","Most students should try scholarships first — loans create repayment duty.","NSP / Vidya Lakshmi portals","Nothing yet","Read both portals' home pages","—","Pick the route that fits and continue with its steps.","Taking a loan before checking free scholarships you qualify for."),
  S("Check scholarship eligibility","On NSP, read scheme guidelines: course, category, family income limit, state.","Eligibility decides everything; the wrong scheme is rejected.","scholarships.gov.in — scheme list","Income certificate + marksheet","Open a scheme and tap “Guidelines”","Compare your income and course with the printed limits","Apply for the matching scheme (see the Scholarship roadmap for full detail).","Assuming you qualify because a friend got it — rules differ per scheme."),
  S("Apply on NSP","Complete OTR, fill the form, add your seeded bank account, upload documents, submit before the scheme's last date.","This is the actual application — everything else is preparation.","National Scholarship Portal","All documents in the checklist","Tap “Final Submit”","Details exactly as on documents","Track status; institute verifies.","Missing the last date shown on the portal for your scheme."),
  S("If you need a loan instead: apply on Vidya Lakshmi","Create an account on vidyalakshmi.co.in, fill the Common Education Loan Application Form, and apply to banks from there.","One form reaches multiple banks; banks respond with offers and terms.","Vidya Lakshmi portal (vidyalakshmi.co.in)","Admission proof, fee structure, income proof, co-applicant (parent) details","Tap “Register” then fill the CELAF form","Course, institute, loan amount and co-applicant details","Compare bank offers and accept only terms you understand.","Signing a loan without reading interest and repayment-start terms.")
 ]},
{id:"domicile",cat:"documents",title:"Get a Domicile / Residence Certificate",titleHi:"निवास / अधिवास प्रमाण पत्र",dept:"State Revenue / e-District",
 portal:"Your state e-District portal or NIC ServicePlus — there is NO single national portal",officialUrl:"https://serviceonline.gov.in",officialLabel:"serviceonline.gov.in (ServicePlus)",helpline:"Use the helpline shown on your state portal",verified:true,updated:"2026-11-25",
 fee:"Fee varies by state — your state portal shows the exact amount before payment. Pay only on the official portal.",deadline:null,deadlineNote:"No national deadline — an on-demand state service. Processing time varies by state and district.",
 keywords:["domicile","domisile","residence certificate","resident certificate","niwas","mool niwas","निवास","अधिवास","স্থায়ী বাসিন্দা","বাসস্থান সার্টিফিকেট","sthayi niwas praman patra"],
 statePortals:[{state:"Bihar",label:"Bihar RTPS",url:"https://serviceonline.bihar.gov.in"},{state:"Maharashtra",label:"Maharashtra Aaple Sarkar",url:"https://aaplesarkar.mahaonline.gov.in"},{state:"Uttar Pradesh",label:"UP e-District",url:"https://edistrict.up.gov.in"},{state:"West Bengal",label:"WB e-District",url:"https://edistrict.wb.gov.in"}],
 docs:[D("Aadhaar card","req","As identity proof","aadhaar"),D("Address proof — ration card / utility bill / rent agreement","req","","addressproof"),D("Birth certificate","opt","","birth"),D("Passport-size photo","req","","photo","Recent colour photo, plain light background"),D("Self-declaration in the portal's format","req","Signed statement that details are true","selfdecl")],
 steps:[
  S("Open your state's portal","Domicile is issued by your state, not the central government. Bihar: RTPS. Maharashtra: Aaple Sarkar. UP: e-District. Others: start from ServicePlus and pick your state.","There is no single national domicile website — applying on the wrong state's portal wastes time.","NIC ServicePlus / your state e-District portal","Knowing your state of permanent residence","Choose your state, then search services","—","Register and start the application.","Paying an unofficial look-alike website."),
  S("Register and start the application","Create your login, then search “Domicile Certificate” or “Residence Certificate” and open the form.","You need the same login later to track and download.","Your state portal","Mobile number + email","Tap “Register”, then the service name","Your basic details for the login","Fill the form.","Losing the login details."),
  S("Fill the form and self-declaration","Fill name, address and years of residence exactly as on your proofs, and complete the self-declaration in the portal's format.","Address mismatch with the uploaded proof is the common rejection reason.","State portal — application form","Aadhaar + address proof","Fill each field, then the declaration","Details exactly as printed on proofs","Upload documents.","Address on the form not matching the address proof."),
  S("Upload documents","Upload clear scans in the size/format the portal asks; preview each file.","Unreadable files are returned for correction.","State portal — upload","All checklist documents","Tap Upload next to each document","—","Pay the state fee (if any) and submit.","Uploading proof in someone else's name without the supporting document the portal lists."),
  S("Submit and save the acknowledgement number","Submit, pay any fee shown on the portal, and save the acknowledgement / reference number.","Without this number, tracking is very difficult.","State portal — after submission","—","Tap “Submit”","—","Track status until issued.","Closing the page without saving the reference number."),
  S("Track and download the certificate","Track with your reference number; once approved, download the digitally signed PDF.","The digitally signed PDF from the portal is the legally valid copy.","State portal — track / download","Reference number + login","Open “Track Application”","Your reference number","Done — use the certificate wherever domicile proof is asked.","Downloading from any site other than your state portal.")
 ]},
{id:"aadhaar",cat:"documents",title:"Correct Your Name on Aadhaar",titleHi:"आधार में नाम सुधारें",dept:"UIDAI",
 portal:"myAadhaar portal (UIDAI)",officialUrl:"https://myaadhaar.uidai.gov.in",officialLabel:"myaadhaar.uidai.gov.in",helpline:"1947 (UIDAI toll-free)",verified:true,updated:"2026-11-25",
 fee:"The portal shows the current update fee before payment — pay only inside the official portal.",deadline:null,deadlineNote:"No deadline — an on-demand UIDAI service.",
 keywords:["aadhaar","aadhar","adhar","adhaar","uidai","name correction aadhaar","correct name aadhaar","aadhaar correction","नाम सुधार","आधार सुधार","আধার সংশোধন","আধারে নাম"],
 extraNote:"Mobile number cannot be changed online. To change the mobile number linked to Aadhaar, visit an Aadhaar Seva Kendra in person.",
 docs:[D("Proof of Identity with the correct name — Passport / PAN / Voter ID / Driving licence","req","","poi"),D("Marriage certificate or Gazette notification (only for a legal name change)","alt","","gazette")],
 steps:[
  S("Get your proof document ready","Pick one Proof of Identity that already shows your correct name — the Aadhaar name will be made exactly the same as this proof.","UIDAI copies the proof; it does not invent spellings.","Your own documents","The proof document itself","Check the spelling on the proof first","—","Log in to myAadhaar.","Expecting a spelling that is not printed on the proof."),
  S("Log in to myAadhaar","Log in with your Aadhaar number and the OTP sent to your Aadhaar-registered mobile.","Online update only works with the registered mobile.","myAadhaar portal","Registered mobile for OTP","Tap “Login”","Aadhaar number + OTP","Open Update Aadhaar Online.","Trying with an unregistered mobile — visit an Aadhaar Seva Kendra to update mobile first."),
  S("Choose Name in Update Aadhaar Online","Select the Name field and type the new name exactly as printed on your proof — same spelling, same order.","One different letter can get the update rejected.","myAadhaar — Update Aadhaar Online","Proof document beside you","Select “Name”","The name letter-for-letter as on the proof","Upload the proof.","Shortening the name or changing first/last order."),
  S("Upload the proof (max 2 MB, JPG/PDF)","Upload the full document — all corners visible, text readable, under 2 MB.","Blurry or cropped uploads are the most common rejection reason.","myAadhaar — upload","Clear scan/photo of proof","Tap Upload","—","Pay the fee shown and submit.","Over-2 MB or blurry uploads."),
  S("Pay and save your URN","Pay the update fee shown on the portal and save the URN (Update Request Number).","The URN is your only tracking reference.","myAadhaar — after submission","Payment method","Complete payment and submit","—","Track with the URN.","Closing the page before noting the URN."),
  S("Track and download the updated Aadhaar","Track status with your URN; when completed, download the updated e-Aadhaar.","The old copy is outdated once the update completes.","myAadhaar — Check Update Status","Your URN","Open “Check Update Status”","Your URN","Done — Aadhaar now shows the corrected name.","Continuing to use the old Aadhaar copy.")
 ]},
{id:"pan",cat:"documents",title:"Apply for a PAN Card",titleHi:"पैन कार्ड के लिए आवेदन करें",dept:"Income Tax Department",
 portal:"Protean (formerly NSDL) for a physical card — or free instant e-PAN on the Income Tax portal",officialUrl:"https://www.incometax.gov.in",officialLabel:"incometax.gov.in (instant e-PAN)",helpline:"Income Tax helpdesk: 1800-103-0025",verified:true,updated:"2026-11-25",
 fee:"Instant e-PAN on incometax.gov.in is free. A physical PAN via Protean (onlineservices.nsdl.com) carries a fee shown on its site before payment.",deadline:null,deadlineNote:"No deadline — an on-demand service.",
 keywords:["pan card","pan","permanent account number","epan","e-pan","nsdl","protean","पैन कार्ड","প্যান কার্ড","new pan apply"],
 docs:[D("Identity proof — Aadhaar / Voter ID / Passport / Driving licence","req","","poi"),D("Address proof — Aadhaar / Voter ID / utility bill / bank statement","req","","addressproof"),D("Date-of-birth proof — birth certificate / 10th marksheet / Passport","req","","dobproof")],
 steps:[
  S("Choose your route","Free instant e-PAN on incometax.gov.in (Aadhaar OTP) if you only need the number quickly; physical card via Protean if you want the printed card.","Both routes give the same PAN number; instant e-PAN is free and valid everywhere.","Income Tax portal or Protean","Aadhaar + registered mobile (for e-PAN)","Open “Instant e-PAN” on incometax.gov.in, or Protean's New PAN","—","Fill the application.","Paying an agent for an “instant PAN” that is free officially."),
  S("Fill Form 49A (physical route)","On Protean choose New PAN — Form 49A (Indian citizens) and fill name/DOB exactly as on proofs.","The card prints your name exactly as written here.","Protean — onlineservices.nsdl.com","Your proofs","Select Form 49A","Name + DOB exactly as on proofs","Submit proofs.","Name/DOB different from proofs — application is held for clarification."),
  S("Submit proofs / complete e-KYC","Use Aadhaar e-KYC, or upload scans, as the portal instructs for your chosen option; pay the fee shown if on Protean.","e-KYC is fastest — no paper documents needed.","Protean / Income Tax portal","ID, address and DOB proofs","Follow the on-screen option you selected","—","Save the acknowledgement number.","Uploading proofs whose name/DOB do not match the form."),
  S("Save the 15-digit acknowledgement number","Screenshot and keep the acknowledgement number until the PAN is delivered.","Tracking and reprint are difficult without it.","Protean acknowledgement screen","—","Note the number shown","—","Track status.","Losing the acknowledgement number."),
  S("Track status and download e-PAN","Track on the same portal you applied on; download the e-PAN PDF when ready.","The e-PAN PDF is official and accepted everywhere.","Protean Track PAN Status / Income Tax portal","Acknowledgement number or Aadhaar","Open “Track PAN Status”","Your acknowledgement number","Done — quote your PAN wherever required.","Downloading e-PAN from unofficial paid sites.")
 ]},
{id:"voter",cat:"documents",title:"Register to Vote / Get a Voter ID",titleHi:"मतदाता सूची में नाम जुड़वाएं",dept:"Election Commission of India",
 portal:"ECI Voters' Service Portal",officialUrl:"https://voters.eci.gov.in",officialLabel:"voters.eci.gov.in",helpline:"1950 (Voter helpline)",verified:true,updated:"2026-11-25",
 fee:"Free — Form 6 and Form 8 on the ECI portal carry no fee.",deadline:null,deadlineNote:"You can apply any time, but your name must be on the electoral roll before an election's qualifying dates — check voters.eci.gov.in for the current revision schedule.",
 keywords:["vote","voter","voting","epic","election card","voter id","voter registration","मतदाता","वोटर","ভোটার","ভোটার কার্ড","new voter"],
 docs:[D("Age proof — birth certificate / 10th marksheet / Passport / Aadhaar","req","","ageproof"),D("Address proof — Aadhaar / utility bill / rent agreement / bank passbook","req","","addressproof"),D("Passport-size photo","opt","","photo","As the form specifies")],
 steps:[
  S("Pick the right form","Form 6 = new enrolment. Form 8 = correction, replacement EPIC or shifting. Open the one that matches your case.","Form 6 for a correction creates a duplicate entry problem.","ECI Voters' Service Portal","Knowing whether you have any voter record","Open Form 6 or Form 8","—","Fill the form.","Filling Form 6 when you only need a correction."),
  S("Fill the form","Create a portal account if asked and fill name, DOB and your full current address.","Your constituency is decided by the address you give.","ECI portal — online forms","Your details","Fill each section","Address where you actually live now","Upload proofs.","Using an old address where you no longer live."),
  S("Upload age and address proof","Upload clear scans in the format/size the form asks and preview them.","Age proof must clearly show your date of birth.","ECI portal — upload","One age proof + one address proof","Tap Upload for each","—","Submit and save the reference ID.","Age proof without a readable date of birth."),
  S("Submit and save the reference ID","Submit and note the reference ID. A Booth Level Officer (BLO) may verify at your address.","BLO verification is a normal step — keep originals ready.","ECI portal — after submission","Original proofs for BLO visit","Tap Submit","—","Track status.","Missing the BLO visit and ignoring notices."),
  S("Track status and download e-EPIC","Track until approved, then download your e-EPIC (digital voter ID) from the same portal.","Submission is not enrolment — confirm the approved status.","ECI portal — track & e-EPIC","Reference ID + login","Open “Track Application Status”","Your reference ID","Done — your name is on the electoral roll.","Assuming it is complete just because the form was submitted.")
 ]},
{id:"passport",cat:"travel",title:"Apply for an Indian Passport",titleHi:"भारतीय पासपोर्ट के लिए आवेदन करें",dept:"Ministry of External Affairs",
 portal:"Passport Seva",officialUrl:"https://www.passportindia.gov.in",officialLabel:"passportindia.gov.in",helpline:"1800-258-1800 (Passport Seva toll-free)",verified:true,updated:"2026-11-25",
 fee:"Fee depends on booklet type and validity — use the Fee Calculator on passportindia.gov.in. Pay only on the official portal.",deadline:null,deadlineNote:"No deadline — passports are issued on application. Appointments are booked as slots open on the portal.",
 keywords:["passport","pasport","passpor","पासपोर्ट","পাসপোর্ট","travel document india","passport apply"],
 docs:[D("Proof of present address — as the portal's Document Advisor lists for your case","req","","addressproof"),D("Proof of date of birth — as the Document Advisor lists","req","","dobproof"),D("Aadhaar card","req","","aadhaar"),D("Previous passport (re-issue only)","alt","","oldpassport")],
 steps:[
  S("Register on Passport Seva","Register as a new user, activate from the email link, and log in.","Agent look-alike sites charge for what is free here.","passportindia.gov.in","Email + mobile","Tap “New User Registration”","Your email and basic details","Fill the application form.","Applying through an agent website that looks official."),
  S("Fill the application form","Choose Fresh or Re-issue, fill every section, and follow the portal's Document Advisor list for your case — not agent advice.","Address mismatches delay police verification.","Passport Seva — Apply for Fresh/Re-issue","Documents beside you","Fill each section carefully","Details exactly as on documents, present + permanent address","Pay the fee and book an appointment.","Spellings/addresses that do not match proofs."),
  S("Pay the fee and book your PSK appointment","Pay online on the portal and book a Passport Seva Kendra slot; save the receipt with your ARN.","ARN is your tracking reference.","Passport Seva — Pay & Schedule Appointment","Online payment","Use the Fee Calculator, pay, then book","—","Visit the PSK with originals.","Paying anything outside the official portal."),
  S("Visit the PSK with originals","Reach at your slot with originals + self-attested copies and the appointment receipt. Photo and biometrics are taken there.","Processing stops at the first counter without originals.","Your booked PSK","Originals + copies + receipt","Complete the counters as directed","—","Police verification (where applicable).","Carrying only photocopies."),
  S("Complete police verification","Verification is initiated after the PSK visit for most applications; be reachable at the addresses you declared.","It checks that you live at the declared addresses.","Local police of present/permanent address","Documents ready","Respond when police visit/call","—","Track status.","Giving an address where nobody can verify you."),
  S("Track status and receive the passport","Track with your ARN/file number; the passport is dispatched by speed post to your present address.","Check all details the moment it arrives.","Passport Seva — Track Application Status","ARN","Open “Track Application Status”","Your ARN","Done — report any wrong detail via the portal's grievance option.","Missing delivery when nobody is home to receive it.")
 ]}
];

PROCEDURES.push(
{id:"birth-cert",cat:"documents",title:"Get a Birth Certificate",titleHi:"जन्म प्रमाण पत्र",dept:"Registrar of Births & Deaths / Local Body",
 portal:"Civil Registration System (CRS) / your municipal or panchayat office",officialUrl:"https://crsorgi.gov.in",officialLabel:"crsorgi.gov.in",helpline:"Use the contact on crsorgi.gov.in or your local body office",verified:true,updated:"2026-11-25",
 fee:"Fee (if any) is set by your state/local body and shown at application — late registration may carry a fee set by the state.",deadline:null,deadlineNote:"No national deadline. Births should be registered within 21 days; late registration follows your state's rules — the local registrar explains them.",
 keywords:["birth certificate","janam praman","janm praman patra","জন্ম সার্টিফিকেট","জন্ম নিবন্ধন","birth registration","new baby certificate"],
 docs:[D("Hospital birth record / discharge summary (if available)","opt","","birth"),D("Parent's Aadhaar / ID proof","req","","poi"),D("Address proof","opt","","addressproof")],
 steps:[
  S("Find where the birth was registered","Birth certificates are issued by the local body of the place of birth — municipal corporation/municipality or gram panchayat — or via the CRS portal where your state offers it online.","Applying in the wrong district cannot work; registration lives where the birth happened.","crsorgi.gov.in / local registrar office","Place and date of birth","Check the CRS portal for your state's online service","—","Apply for the certificate copy or registration.","Assuming any district office can issue it."),
  S("Apply for a copy (birth already registered)","On the CRS portal or at the registrar office, apply for a birth certificate copy with the child's name, date of birth and parents' names.","This is the fast route when registration already exists.","CRS portal / registrar office","Parent ID proof","Fill the certificate application","Child's name, DOB, parents' names exactly as registered","Pay any fee shown and collect/download.","Name spelling different from the registration record."),
  S("If the birth was never registered","Ask the same registrar office for late registration and follow its stated process and document list — it varies by state and by how late it is.","Late registration is a defined legal process; only the registrar can state its exact steps for your case.","Registrar office of place of birth","Whatever records exist (hospital papers, school records)","Ask for “late registration of birth”","—","Complete the process the office specifies.","Paying an agent who promises instant backdated registration."),
  S("Verify and keep the certificate","Check every spelling and date on the issued certificate; keep the digital copy in DigiLocker if available.","Errors here flow into Aadhaar, school and passport records later.","Issued certificate","—","Read it fully before leaving / downloading","—","Done — use it wherever birth proof is asked.","Not checking spellings at issue time.")
 ]},
{id:"caste-cert",cat:"documents",title:"Get a Caste Certificate",titleHi:"जाति प्रमाण पत्र",dept:"State Revenue / e-District",
 portal:"Your state e-District portal (ServicePlus) — West Bengal: castcertificatewb.gov.in",officialUrl:"https://serviceonline.gov.in",officialLabel:"serviceonline.gov.in (ServicePlus)",helpline:"Use the helpline on your state portal",verified:true,updated:"2026-11-25",
 fee:"Fee varies by state — shown on your state portal before payment.",deadline:null,deadlineNote:"No national deadline — an on-demand state service.",
 keywords:["caste certificate","jati praman","sc certificate","st certificate","obc certificate","जाति प्रमाण","জাতি সার্টিফিকেট","caste cert apply"],
 statePortals:[{state:"West Bengal",label:"WB Caste Certificate portal",url:"https://castcertificatewb.gov.in"},{state:"Bihar",label:"Bihar RTPS",url:"https://serviceonline.bihar.gov.in"},{state:"Uttar Pradesh",label:"UP e-District",url:"https://edistrict.up.gov.in"}],
 docs:[D("Aadhaar card","req","","aadhaar"),D("Parent's caste certificate or school records (as your state lists)","opt","","caste"),D("Address proof","req","","addressproof"),D("Passport-size photo","req","","photo"),D("Self-declaration in the portal's format","req","","selfdecl")],
 steps:[
  S("Open your state's service","Caste certificates are state-issued. West Bengal has a dedicated portal (castcertificatewb.gov.in); other states use their e-District/RTPS portal via ServicePlus.","Category rules and documents are state-specific.","State portal / ServicePlus","Your state","Pick your state and search “Caste Certificate”","—","Register and start.","Using another state's portal or rules."),
  S("Read your state's document list first","Open the service page and note exactly which supporting documents your state accepts (often a parent's certificate or school records).","Guessing the documents causes return/rejection.","State portal — service page","—","Read the document list fully","—","Prepare documents, then fill the form.","Applying first and arranging documents later."),
  S("Fill the form and upload","Fill details exactly as on your proofs, upload clear scans, and complete the self-declaration if your state asks for one.","Mismatch with supporting records is the common hold-up.","State portal — form","All checklist documents","Fill, upload, preview","Details exactly as on records","Submit and save the acknowledgement number.","Name spelling different from the parent's certificate / school record."),
  S("Track and download","Track with the acknowledgement number and download the digitally signed certificate when issued.","The portal PDF is the valid copy.","State portal — track/download","Acknowledgement number","Open “Track Application”","Your acknowledgement number","Done.","Downloading from unofficial sites.")
 ]},
{id:"income-cert",cat:"documents",title:"Get an Income Certificate",titleHi:"आय प्रमाण पत्र",dept:"State Revenue / Tehsil",
 portal:"Your state e-District / RTPS portal (ServicePlus)",officialUrl:"https://serviceonline.gov.in",officialLabel:"serviceonline.gov.in (ServicePlus)",helpline:"Use the helpline on your state portal",verified:true,updated:"2026-11-25",
 fee:"Fee varies by state — shown on your state portal before payment.",deadline:null,deadlineNote:"No national deadline. Note: many income certificates are valid for a limited period (often the financial year) — your state portal states validity.",
 keywords:["income certificate","aay praman","aay praman patra","আয় সার্টিফিকেট","income cert","family income proof","ews certificate income"],
 statePortals:[{state:"Bihar",label:"Bihar RTPS",url:"https://serviceonline.bihar.gov.in"},{state:"Uttar Pradesh",label:"UP e-District",url:"https://edistrict.up.gov.in"},{state:"West Bengal",label:"WB e-District",url:"https://edistrict.wb.gov.in"}],
 docs:[D("Aadhaar card","req","","aadhaar"),D("Address proof","req","","addressproof"),D("Income proof or self-declaration of family income (as your state lists)","req","","selfdecl"),D("Passport-size photo","opt","","photo")],
 steps:[
  S("Open the Income Certificate service on your state portal","Income certificates come from your state/tehsil authority — there is no central portal. Start from ServicePlus or your state e-District/RTPS portal.","Scholarships and EWS benefits ask for this state-issued certificate.","State portal / ServicePlus","Your state","Search “Income Certificate”","—","Register and fill.","Searching for a national income certificate website — none exists."),
  S("Fill family income details carefully","Enter the total family income exactly as your income proof / declaration supports.","An amount that does not match your proof or later verification causes rejection of the benefit you use it for.","State portal — form","Income proof / salary or self-declaration","Fill each field","Family income figures that match your proof","Upload documents.","Writing a lower income than your documents show — that is misdeclaration."),
  S("Upload and submit","Upload Aadhaar, address proof and income proof/declaration; submit and save the acknowledgement number.","Tracking needs this number.","State portal — upload","Checklist documents","Upload, preview, submit","—","Track status.","Blurry uploads."),
  S("Download the certificate","Download the digitally signed certificate when issued and check the income figure and validity period printed on it.","Benefits are rejected if the certificate has expired.","State portal — download","Acknowledgement number","Open track/download","Your acknowledgement number","Done — use it for scholarships/EWS within its validity.","Using an expired certificate for a new application.")
 ]},
{id:"ration-card",cat:"family",title:"Get / Update a Ration Card",titleHi:"राशन कार्ड बनवाएं",dept:"State Food & Civil Supplies Dept",
 portal:"Your state Food / PDS portal (NFSA links every state)",officialUrl:"https://nfsa.gov.in",officialLabel:"nfsa.gov.in (state portal links)",helpline:"Use your state food department helpline — listed via nfsa.gov.in",verified:true,updated:"2026-11-25",
 fee:"Fee (if any) is set by your state and shown on its portal/office.",deadline:null,deadlineNote:"No national deadline — an ongoing state service.",
 keywords:["ration card","rashan card","ration","রেশন কার্ড","রেশন","pds","food card","new ration card","ration card name add"],
 docs:[D("Aadhaar of family members to be included","req","","aadhaar"),D("Address proof","req","","addressproof"),D("Income certificate (for priority/AAY categories, as your state lists)","opt","","income"),D("Passport-size photo of head of family","opt","","photo")],
 steps:[
  S("Open your state's food/PDS portal","Ration cards are state-issued. nfsa.gov.in (National Food Security Act portal) links to every state's ration card portal — pick yours.","There is no single national ration card application site.","nfsa.gov.in → your state portal","Your state","Follow your state's link","—","Choose new card / add member / correction as needed.","Applying on a look-alike private site."),
  S("Choose the correct service","New card, adding a family member, removing a name, or correcting details are different services — pick the exact one.","The wrong service delays everything.","State PDS portal","Knowing what change you need","Open the matching service","—","Fill the form.","Filing a new-card application when you only need a name added."),
  S("Fill and upload","Enter family details exactly as on Aadhaar for each member, and upload the documents your state lists.","Aadhaar mismatch is the common verification failure.","State PDS portal — form","Aadhaar of members + address proof","Fill, upload, preview","Member details exactly as on Aadhaar","Submit and save the acknowledgement/reference.","Spelling of a member's name different from their Aadhaar."),
  S("Track and collect / download","Track on the state portal; collect the card or download the e-ration card as your state provides.","The e-ration card from the state portal is valid at fair price shops.","State PDS portal","Reference number","Open track/download","Your reference number","Done — check all member names on the card.","Not verifying member names when the card arrives.")
 ]},
{id:"lakshmir-bhandar",cat:"family",title:"Apply for Lakshmir Bhandar (West Bengal)",titleHi:"লক্ষ্মীর ভাণ্ডার",dept:"Govt of West Bengal — Women & Child Development and Social Welfare",
 portal:"Lakshmir Bhandar — Govt of West Bengal (via socialsecurity.wb.gov.in / Duare Sarkar camps)",officialUrl:"https://socialsecurity.wb.gov.in",officialLabel:"socialsecurity.wb.gov.in",helpline:"Use the contact shown on socialsecurity.wb.gov.in",verified:true,updated:"2026-11-25",state:"West Bengal",
 fee:"No application fee. Anyone demanding money to “get it approved” is not official.",deadline:null,deadlineNote:"Applications are typically taken at Duare Sarkar camps and notified windows — check socialsecurity.wb.gov.in / your local camp schedule for current dates. Do not rely on dates from social media.",
 keywords:["lakshmir bhandar","laxmir bhandar","lokkhir bhandar","লক্ষ্মীর ভাণ্ডার","লক্ষ্মীর ভান্ডার","wb women scheme money","bangla women assistance"],
 docs:[D("Swasthya Sathi card","req","",""),D("Aadhaar card","req","","aadhaar"),D("Bank account in the applicant's own name (passbook first page)","req","","bank"),D("SC/ST certificate (if applicable)","opt","","caste"),D("Passport-size photo","opt","","photo")],
 steps:[
  S("Confirm you are applying for the West Bengal scheme","Lakshmir Bhandar is a West Bengal government scheme for women residents of West Bengal, applied mainly through Duare Sarkar camps and the official WB system.","It is state-specific — other states have different women-assistance schemes.","socialsecurity.wb.gov.in","—","Read the scheme page on the official portal","—","Find the current application route.","Confusing it with similarly named schemes of other states."),
  S("Check the current application window","Check socialsecurity.wb.gov.in and your local Duare Sarkar camp schedule for when applications are being taken.","Windows open in notified rounds; unofficial dates mislead.","Official portal / local camp notice","—","Note the camp date and place","—","Prepare documents.","Going by a forwarded WhatsApp date without checking the official source."),
  S("Prepare documents","Keep ready: Swasthya Sathi card, Aadhaar, your own bank passbook, caste certificate if applicable, and a photo.","The bank account must be in the woman's own name — payment goes there.","Your documents","Checklist documents","—","—","Fill the application form.","Giving someone else's bank account."),
  S("Apply at the camp / official route","Fill the Lakshmir Bhandar form at the Duare Sarkar camp or the official route currently notified, and submit with document copies.","Camp officials give an acknowledgement — that is your proof of applying.","Duare Sarkar camp / notified office","Form + document copies","Submit and collect the acknowledgement","—","Keep the acknowledgement safe.","Submitting through a paid middleman — the process is free."),
  S("Track and verify payment","Follow up through the official portal/local office with your acknowledgement; payments are credited to the linked bank account when approved.","If payment does not start, the acknowledgement is what officials will ask for.","Official portal / local office","Acknowledgement","Enquire with your acknowledgement details","—","Done when payments begin crediting to your account.","Sharing bank OTP/details with anyone claiming to “release” the payment.")
 ]},
{id:"annapurna-bhandar",cat:"family",title:"Annapurna Bhandar — what it is & how to use it",titleHi:"अन्नपूर्णा भंडार",dept:"Rajasthan Food & Civil Supplies (scheme origin)",
 portal:"Rajasthan Food & Civil Supplies Department",officialUrl:"https://food.raj.nic.in",officialLabel:"food.raj.nic.in",helpline:"Use the contact on food.raj.nic.in",verified:true,updated:"2026-11-25",state:"Rajasthan",
 fee:"No application fee for consumers — Annapurna Bhandar outlets are fair-price retail outlets, not an application-based benefit.",deadline:null,deadlineNote:"No application deadline — this is a retail outlet model, not a beneficiary application scheme.",
 keywords:["annapurna bhandar","anapurna bhandar","annapurna bhandar yojana","অন্নপূর্ণা ভাণ্ডার","ration shop rajasthan scheme"],
 docs:[],
 steps:[
  S("Understand what Annapurna Bhandar actually is","Annapurna Bhandar is Rajasthan's fair-price outlet model run through ration (PDS) shops, selling quality daily-use and food items at controlled prices. It is not a cash-benefit scheme you apply for.","Many people search for it expecting a money scheme like Lakshmir Bhandar — the two are completely different.","food.raj.nic.in","—","Read the department's information","—","Use an outlet near you.","Paying anyone who promises to “enrol” you for money benefits under this name."),
  S("Find an outlet","Outlets operate through selected fair price shops in Rajasthan. Ask your local ration dealer or check the food department site for outlet information.","Only outlets attached to the PDS network are part of it.","Your local fair price shop / food.raj.nic.in","Your ration card (for PDS items)","Visit the shop and ask for Annapurna Bhandar products","—","Buy at the printed controlled prices.","Assuming every general store is an Annapurna Bhandar outlet."),
  S("If you are outside Rajasthan","Other states run their own food/welfare schemes (for example West Bengal's Lakshmir Bhandar is a women's cash assistance, and ration/PDS works through your state food portal). Tell Pathfinder your state and goal to get the right scheme.","Scheme names sound similar across states but benefits and rules differ completely.","Pathfinder search / nfsa.gov.in","Your state","Search Pathfinder with your state + need","—","Follow the correct state scheme roadmap.","Applying for a Rajasthan outlet scheme from another state.")
 ]},
{id:"driving-licence",cat:"travel",title:"Apply for a Driving Licence",titleHi:"ड्राइविंग लाइसेंस बनवाएं",dept:"Ministry of Road Transport — Parivahan / State RTO",
 portal:"Sarathi Parivahan",officialUrl:"https://sarathi.parivahan.gov.in",officialLabel:"sarathi.parivahan.gov.in",helpline:"Use the Parivahan help/contact on sarathi.parivahan.gov.in",verified:true,updated:"2026-11-25",
 fee:"Fees are set by the Motor Vehicles rules and your state — the portal shows the exact fee for Learner's Licence / Driving Licence before payment.",deadline:null,deadlineNote:"A Learner's Licence is valid for a limited period (shown on the licence/portal) and the Driving Licence test must be taken within the window the portal states — check your LL for its dates.",
 keywords:["driving licence","driving license","licence","license","dl apply","learner licence","गाड़ी लाइसेंस","ড্রাইভিং লাইসেন্স","parivahan","sarathi"],
 docs:[D("Age proof — birth certificate / 10th marksheet / Passport / Aadhaar","req","","ageproof"),D("Address proof","req","","addressproof"),D("Passport-size photo + signature (as portal specifies)","req","","photo","Upload in the portal's stated size/format"),D("Medical certificate (Form 1A) where the portal asks — e.g. transport category / age cases","opt","","")],
 steps:[
  S("Apply for the Learner's Licence (LL) first","On Sarathi Parivahan choose your state, then Apply for Learner Licence. Fill the form, upload documents, book the LL test slot and pay the fee shown.","You cannot take the driving test without first holding an LL for the required period.","sarathi.parivahan.gov.in","Age + address proof, photo","Select state → “Apply for Learner Licence”","Details exactly as on proofs","Take the online/slot LL test.","Choosing the wrong vehicle class (gear / without gear / transport)."),
  S("Pass the LL test","Appear for the learner test (traffic signs/rules) as scheduled — online or at RTO as your state provides.","The LL is issued only after passing.","As your state directs on the portal","Your application number","Take the test on your slot","—","LL is issued — note its validity dates.","Missing the test slot without rescheduling on the portal."),
  S("Practise and wait the required period","Practise driving during the LL validity; the portal/RTO states when you become eligible to apply for the Driving Licence test.","Applying before eligibility is rejected by the system.","—","LL","—","—","Apply for the Driving Licence.","Driving alone on an LL where the rules require an accompanying licence holder / L-board — follow the rules printed for LL holders."),
  S("Apply for the Driving Licence and book the driving test","On Sarathi, apply for Driving Licence, book the test slot at your RTO, and pay the fee shown.","The test slot and RTO are fixed by your booking.","sarathi.parivahan.gov.in","LL + documents","“Apply for Driving Licence” → book slot","—","Visit the RTO for the driving test with the vehicle of your class.","Going to a different RTO than booked."),
  S("Pass the test and receive the licence","After passing, the DL is printed and dispatched to your address; track status on Sarathi.","Check name/DOB/vehicle class the moment it arrives.","Sarathi — DL status","Application number","Track with your application number","—","Done.","Not reporting a printing error promptly via the RTO/portal.")
 ]},
{id:"msme",cat:"business",title:"Register a Business — Udyam (MSME) Registration",titleHi:"उद्यम / MSME पंजीकरण",dept:"Ministry of Micro, Small & Medium Enterprises",
 portal:"Udyam Registration portal",officialUrl:"https://udyamregistration.gov.in",officialLabel:"udyamregistration.gov.in",helpline:"Use the contact/help on udyamregistration.gov.in",verified:true,updated:"2026-11-25",
 fee:"Udyam Registration is free on the official portal. Sites charging a fee for it are not the government portal.",deadline:null,deadlineNote:"No deadline — register any time. Registration is needed before applying for most MSME benefits/loans.",
 keywords:["msme","udyam","udyog aadhaar","business registration","register my business","small business register","ব্যবসা নিবন্ধন","व्यापार पंजीकरण","company registration small","shop registration"],
 docs:[D("Aadhaar of the proprietor / authorised person","req","","aadhaar"),D("PAN of the business/proprietor (as the portal asks)","req","","pan"),D("Bank account details of the business","req","","bank"),D("Business address proof","opt","","addressproof")],
 steps:[
  S("Open the official Udyam portal — it is free","Go to udyamregistration.gov.in and choose “For New Entrepreneurs who are not Registered yet as MSME”.","Paid look-alike sites charge for a free government registration.","udyamregistration.gov.in","Aadhaar of proprietor/authorised person","Tap the new-entrepreneur option","—","Validate Aadhaar with OTP.","Paying a private site that copies the design."),
  S("Validate Aadhaar and PAN","Enter the Aadhaar number and validate with OTP; the portal then validates PAN as prompted.","The registration is Aadhaar/PAN-based — details must match.","Udyam portal","Aadhaar + PAN","Tap “Validate & Generate OTP”","Aadhaar number, then OTP, then PAN details","Fill business details.","Using someone else's Aadhaar — the registration binds to that person."),
  S("Fill business details","Enter business name, type of organisation, address, bank details, NIC activity code and investment/employment figures honestly.","Benefits and loan eligibility read these fields later.","Udyam portal — form","Bank details, activity details","Fill each section","Business details as they actually are","Submit and get your Udyam Registration Number.","Inflating investment/turnover figures — they are PAN/GST-linked and verifiable."),
  S("Download the Udyam certificate","Submit and download the certificate with your Udyam Registration Number (URN).","The URN is your MSME identity for schemes and loans.","Udyam portal","—","Download/print the certificate","—","Done — use the URN for MSME schemes and loan applications.","Losing the URN — note it with your business records.")
 ]},
{id:"loan",cat:"business",title:"Apply for a Government-Supported Loan (Mudra / PMEGP)",titleHi:"सरकारी ऋण योजना",dept:"MUDRA / KVIC — via banks",
 portal:"PM MUDRA Yojana (via banks) · PMEGP via KVIC online",officialUrl:"https://www.mudra.org.in",officialLabel:"mudra.org.in",helpline:"Use the contact on mudra.org.in; PMEGP: kviconline.gov.in",verified:true,updated:"2026-11-25",
 fee:"No application fee is charged by mudra.org.in or the PMEGP portal. Loan interest and terms are set by the lending bank and must be shown to you before sanction — read them.",deadline:null,deadlineNote:"Mudra loans are ongoing via banks. PMEGP application windows/project rules are on the KVIC portal — check kviconline.gov.in for current status.",
 keywords:["loan","business loan","mudra loan","pmegp","government loan","sarkari loan","ঋণ","লোন","karj","udhar paisa business","loan chahiye"],
 docs:[D("Aadhaar + PAN","req","","poi"),D("Udyam Registration (for business loans, if you have it)","opt","",""),D("Bank statements (period the bank asks)","req","","bank"),D("Business plan / project report (PMEGP requires one)","req","",""),D("Address + business address proof","req","","addressproof")],
 steps:[
  S("Choose the right loan route","Mudra: bank loans for small businesses under PM MUDRA Yojana (categories on mudra.org.in). PMEGP: subsidy-linked loan for new ventures via KVIC's online portal. A plain bank loan is the third route.","The subsidy and eligibility rules differ completely between routes.","mudra.org.in / kviconline.gov.in","Knowing your business and amount needed","Read both official pages","—","Prepare documents and a simple business plan.","Applying randomly to whichever agent calls first."),
  S("Prepare a simple business plan","Write what the business is, what the money buys, expected monthly income and how you will repay. PMEGP requires a project report in its format.","Banks sanction plans they can understand and verify.","Your own document","Business figures","—","Honest, specific numbers","Apply.","Copy-pasting an inflated project report — banks verify."),
  S("Apply — PMEGP online, or Mudra at a bank","PMEGP: fill the online application on the KVIC portal and submit to the implementing agency it routes to. Mudra: approach your bank with documents and ask specifically for a MUDRA loan.","Naming the scheme at the bank matters — it routes your file correctly.","kviconline.gov.in / your bank branch","All checklist documents","PMEGP: “Online Application”. Mudra: bank loan desk","Details exactly as on documents","Bank/agency processes, may visit your business place.","Paying a middleman a “processing fee” — official routes do not charge one."),
  S("Read sanction terms before accepting","When sanctioned, read interest rate, tenure, EMI and subsidy conditions (PMEGP subsidy has lock-in/conditions) before signing.","A loan is a legal repayment duty; subsidy conditions bind you too.","Bank sanction letter","—","Read every term","—","Sign only if you accept the terms.","Signing without reading the EMI and default terms."),
  S("Track and keep records","Keep the sanction letter, disbursement proof and repayment schedule; track PMEGP status on the KVIC portal.","Records protect you in any later dispute.","KVIC portal / bank","Application ID","Track with your application ID","—","Done — repay on schedule to protect your credit record.","Missing EMIs early — it damages future loan eligibility.")
 ]},
{id:"electricity-complaint",cat:"local",title:"Complain About an Electricity Problem",titleHi:"बिजली की शिकायत करें",dept:"Your State DISCOM (electricity distribution company)",
 portal:"Your DISCOM's portal/app + national power helpline 1912",officialUrl:"https://powermin.gov.in",officialLabel:"powermin.gov.in (Ministry of Power)",helpline:"1912 (power complaint helpline, most states)",verified:true,updated:"2026-11-25",
 fee:"Registering a supply complaint is free. Never pay anyone to “restore” supply outside the DISCOM.",deadline:null,deadlineNote:"No deadline. For a live wire / safety emergency, call 1912 and your local DISCOM immediately — do not wait for an online complaint.",
 keywords:["electricity complaint","bijli complaint","power cut complaint","bijli nahi aa rahi","বিদ্যুৎ অভিযোগ","কারেন্ট নেই","light bill problem","meter problem","discom complaint"],
 docs:[D("Consumer number / CA number from your electricity bill","req","",""),D("Latest electricity bill (photo/copy)","opt","","")],
 steps:[
  S("Note your consumer number","Find the consumer/CA number printed on your electricity bill — every complaint route asks for it.","It identifies your exact connection.","Your electricity bill","The bill","—","—","Register the complaint.","Trying to complain with only your name/address — it slows everything."),
  S("Register the complaint on 1912 or your DISCOM portal/app","Call 1912 (works in most states) or open your state's DISCOM website/app and register a supply/billing/meter complaint as applicable.","An officially registered complaint gets a docket number and a timeline.","1912 / DISCOM portal","Consumer number","Choose the complaint category that matches","Consumer number + problem description","Save the docket/complaint number.","Only informing the local lineman informally — no record exists if it is not fixed."),
  S("Track with the docket number","Track status on the DISCOM portal or by calling back with the docket number.","Escalation needs the original docket number.","DISCOM portal / 1912","Docket number","Open complaint tracking","Your docket number","Escalate if not resolved in the stated time.","Losing the docket number."),
  S("Escalate if unresolved","If the DISCOM does not resolve it in its stated timeline, escalate via the DISCOM's grievance level shown on its site, then the State Electricity Regulatory Commission's consumer forum / the National Consumer Helpline (1915).","There is a defined ladder above the local office.","DISCOM grievance page / consumerhelpline.gov.in","Docket number + details","File the escalation with the docket reference","—","Done when supply/billing is corrected and the complaint closes.","Starting again from zero instead of escalating with the docket.")
 ]},
{id:"fraud-report",cat:"legal",title:"Report Online Fraud / Cyber Crime",titleHi:"ऑनलाइन धोखाधड़ी की रिपोर्ट करें",dept:"Indian Cyber Crime Coordination Centre (I4C), MHA",
 portal:"National Cyber Crime Reporting Portal",officialUrl:"https://cybercrime.gov.in",officialLabel:"cybercrime.gov.in",helpline:"1930 (cyber fraud helpline — call immediately)",verified:true,updated:"2026-11-25",
 fee:"Reporting is free. Nobody official will ask you to pay or transfer money to “recover” your money.",deadline:null,deadlineNote:"No formal deadline — but for money fraud, minutes matter. Call 1930 immediately; the chance of freezing the money drops with time.",
 keywords:["fraud report","online fraud","cyber crime","scam report","thagi","dhokha","cheated online","money stolen online","প্রতারণা","ঠকিয়েছে","upi fraud","fake call money"],
 docs:[D("Transaction details — UPI/bank reference, amount, date/time","req","",""),D("Screenshots of chats/calls/numbers involved","opt","",""),D("Your bank statement showing the transaction","opt","","bank")],
 steps:[
  S("Call 1930 immediately (money fraud)","If money was taken, call the cyber helpline 1930 right away and report the transaction — speed decides whether the amount can be frozen in the chain.","This is the single most time-critical step; do it before anything else.","Phone — 1930","Transaction reference, amount, time","Call and report","Details of the transaction","Also file the full complaint on cybercrime.gov.in.","Spending hours collecting documents before calling."),
  S("File the complaint on cybercrime.gov.in","Register on the National Cyber Crime Reporting Portal and file under the correct category (financial fraud / other cyber crime) with full details.","This creates the official complaint your bank and police act on.","cybercrime.gov.in","Transaction details + screenshots","Tap “File a Complaint”","What happened, in order, with amounts and numbers","Save the acknowledgement number.","Vague descriptions — include exact numbers, IDs and times."),
  S("Inform your bank in writing","Give your bank a written intimation (branch or official channel) with the complaint acknowledgement and transaction details.","The bank's fraud process runs parallel to the police complaint.","Your bank branch / official app channel","Acknowledgement + statement","Submit the intimation","—","Follow up with both references.","Only telling the bank verbally with no written record."),
  S("Track and follow up","Track the complaint on cybercrime.gov.in with your acknowledgement number and respond to police/bank queries.","Cases stall when the complainant goes silent.","cybercrime.gov.in — track","Acknowledgement number","Open complaint tracking","Your acknowledgement number","Done when the case is disposed / money recovered per due process.","Believing anyone who calls later promising recovery for a fee — that is a second fraud.")
 ]},
{id:"govt-job",cat:"jobs",title:"Apply for a Government Job",titleHi:"सरकारी नौकरी के लिए आवेदन करें",dept:"SSC / UPSC / State PSCs / recruiting bodies",
 portal:"SSC (ssc.gov.in) · UPSC (upsc.gov.in) · your State PSC — always the recruiting body's own portal",officialUrl:"https://ssc.gov.in",officialLabel:"ssc.gov.in",helpline:"Use the recruiting body's helpline on its official site",verified:true,updated:"2026-11-25",
 fee:"Application fees are set in each official notification and paid only on the recruiting body's portal — the notification states the amount and who is exempt.",deadline:{note:"Every exam has its own last date printed in its official notification — that notification is the only source. Never trust dates from coaching/social posts."},
 keywords:["government job","sarkari naukri","govt job apply","ssc apply","upsc apply","সরকারি চাকরি","চাকরির আবেদন","sarkari job form","railway job","bank job apply"],
 docs:[D("Aadhaar card","req","","aadhaar"),D("Educational certificates/marksheets as the notification lists","req","","marksheet"),D("Caste certificate (if claiming reservation)","opt","","caste"),D("Photo + signature in the notification's exact specification","req","","photo","Size/format exactly as the notification states"),D("Domicile certificate (for state jobs where asked)","opt","","domicile")],
 steps:[
  S("Find the official notification","Identify the recruiting body (SSC, UPSC, State PSC, Railways, bank) and read its official notification PDF on its own portal.","Eligibility, dates, fees and syllabus exist only in this document.","Recruiting body's official portal","—","Open the notification for the post","—","Check you are eligible before paying anything.","Applying from a coaching site summary without reading the notification."),
  S("Check eligibility line by line","Match age, education, category and domicile conditions exactly as printed.","Ineligible applications are rejected even after the exam in some cases.","Official notification","Your certificates","—","Compare each condition with your documents","Register on the portal.","Assuming eligibility from a previous year's notification."),
  S("Register (OTR) and fill the form","Complete the portal's one-time registration if it has one (SSC has OTR on ssc.gov.in), then fill the application before the last date in the notification.","Most rejections are form errors, not merit.","Recruiting portal","All checklist documents + photo/signature to spec","Register, then “Apply” for the post","Details exactly as on certificates","Pay the fee stated in the notification (if applicable).","Photo/signature not matching the stated size/format."),
  S("Submit, save the registration number, and track","Submit, save the registration/application number and printout, and watch the portal for admit card and notices.","All later stages key off this number.","Recruiting portal","Registration number","Check the portal's notices section","—","Prepare as per the official syllabus in the notification.","Believing “result/selection” calls or messages asking for money — recruiters never do that.")
 ]},
{id:"lost-document",cat:"documents",title:"Recover a Lost Document",titleHi:"खोया दस्तावेज़ वापस पाएं",dept:"Issuing authority of the document + DigiLocker",
 portal:"DigiLocker (for digital copies) + the issuing authority of your document",officialUrl:"https://www.digilocker.gov.in",officialLabel:"digilocker.gov.in",helpline:"Use the issuing authority's helpline (document-specific)",verified:true,updated:"2026-11-25",
 fee:"DigiLocker is free. Duplicate/re-issue fees are set by the issuing authority and shown on its portal.",deadline:null,deadlineNote:"No general deadline — but report a lost passport/PAN-type document promptly as the issuing authority directs.",
 keywords:["lost document","lost certificate","document lost","kho gaya certificate","হারিয়ে গেছে","হারানো সার্টিফিকেট","duplicate certificate","lost aadhaar copy","lost marksheet"],
 docs:[D("Any copy/photo of the lost document (if you have one)","opt","",""),D("Aadhaar card","req","","aadhaar"),D("FIR / police complaint copy (where the authority asks — e.g. passport)","opt","","")],
 steps:[
  S("First check DigiLocker","Log in to DigiLocker and fetch the document from its issuer — Aadhaar, marksheets of many boards, driving licence, PAN and more are available as legally valid digital copies.","For many purposes the DigiLocker copy solves the problem immediately, free.","digilocker.gov.in","Aadhaar-linked mobile for login","Search the issuer and “fetch” the document","—","If available, you are done for most uses.","Paying an agent for a “duplicate” before checking DigiLocker."),
  S("Identify the issuing authority","Every document is re-issued only by whoever issued it: board/university for marksheets, UIDAI for Aadhaar, RTO for licence, Passport Seva for passport.","Nobody else can issue a valid duplicate.","Issuing authority's official portal","Knowing the document and issuer","Open the authority's duplicate/re-issue service","—","Follow that authority's process (Pathfinder has roadmaps for Aadhaar, PAN, licence, passport).","Applying on a generic “duplicate certificate” private website."),
  S("File a police report where required","For documents like a passport, the authority asks for a police report/FIR copy of the loss — file it at your local police station or your state's online FIR portal where available.","It protects you if the lost document is misused.","Local police / state police portal","Details of the document and loss","File and keep the copy","—","Apply for re-issue with the report copy.","Skipping this where the authority mandates it — the re-issue will be held."),
  S("Apply for duplicate/re-issue and track","Apply on the issuing authority's portal, pay the fee it shows, and track with the reference it gives.","Keep the reference until the new document arrives.","Issuing authority portal","Reference from application","Track status","Your reference number","Done — store the new document in DigiLocker too.","Not updating records that pointed to the old document number where required.")
 ]},
{id:"status-check",cat:"other",title:"Check the Status of Any Application",titleHi:"आवेदन की स्थिति जांचें",dept:"The department you applied to",
 portal:"The same official portal you applied on + CPGRAMS for grievances",officialUrl:"https://www.india.gov.in",officialLabel:"india.gov.in (National Portal)",helpline:"Department helplines are printed on each official portal",verified:true,updated:"2026-11-25",
 fee:"Status checking is free on every official portal.",deadline:null,deadlineNote:"No deadline. If a status is stuck far beyond the time the portal/department states, use the grievance route in the last step.",
 keywords:["application status","check status","status check","mera application kya hua","আবেদনের অবস্থা","track application","application pending"],
 docs:[D("Acknowledgement / reference / application number from when you applied","req","","")],
 steps:[
  S("Find your reference number","Status tracking everywhere needs the acknowledgement/application/reference number given when you submitted. Find it in your SMS, email, printout or portal account.","Without it, most portals cannot locate your application.","Your records","The reference number","—","—","Open the same portal you applied on.","Trying to track with only your name on portals that require the number."),
  S("Use the portal's Track Status option","On the same official portal, open “Track Application Status” (the name varies) and enter the reference number exactly.","Third-party “status” sites cannot see government systems — only the official portal can.","The official portal you applied on","Reference number","Tap “Track Application Status”","Your reference number, exactly as issued","Read the current stage and any remark/defect.","Entering the number with spaces/typos and concluding the application is lost."),
  S("Act on remarks immediately","If the status shows a defect/remark/query, fix exactly that point and re-submit within the window shown.","Most rejections happen because a remark was ignored until the window closed.","Same portal","The document/detail named in the remark","Open the application and correct it","—","Track again after re-submitting.","Fixing something else instead of the exact remark."),
  S("If stuck too long: file a grievance on CPGRAMS","If the status does not move well beyond the department's stated time, lodge a grievance on CPGRAMS (pgportal.gov.in) naming the department, with your reference number.","CPGRAMS routes the complaint to the department's grievance officer with a registration number.","pgportal.gov.in","Reference number + dates","Tap “Lodge Grievance”","Department, reference number, and a short factual description","Track the grievance with its registration number.","Filing without the reference number — the department cannot trace it.")
 ]},
{id:"appeal",cat:"legal",title:"Appeal After a Rejection",titleHi:"अस्वीकृति के बाद अपील करें",dept:"The deciding department + CPGRAMS",
 portal:"The department's appeal route (in your rejection order) + CPGRAMS grievance",officialUrl:"https://pgportal.gov.in",officialLabel:"pgportal.gov.in (CPGRAMS)",helpline:"Department contact is printed on your rejection order",verified:true,updated:"2026-11-25",
 fee:"Grievance on CPGRAMS is free. A formal appeal fee, if any, is stated in your rejection order / the scheme rules — pay only as they direct.",deadline:{note:"Appeal windows are stated in your rejection order or scheme rules — that document is the only source for your last date. Act immediately on receiving a rejection."},
 keywords:["appeal","rejected application","rejection","application rejected","mera form reject ho gaya","আবেদন বাতিল","আপিল","grievance","complaint against rejection"],
 docs:[D("Rejection order / status screenshot showing the reason","req","",""),D("Copy of your original application + acknowledgement","req","",""),D("Documents that answer the rejection reason","req","","")],
 steps:[
  S("Read the exact rejection reason","Open the status/rejection order and note the precise reason and any appeal window it states.","Appeals succeed by answering the stated reason — nothing else.","Portal status / rejection order","—","Read the remark fully","—","Collect documents that answer that reason.","Appealing emotionally without addressing the stated reason."),
  S("Fix the defect if it is fixable","Many “rejections” are defects: a document, spelling or eligibility proof. If the portal allows correction/re-submission, do that first — it is faster than appeal.","Correction windows are short; check yours today.","Same official portal","Correct documents","Open the application and correct/re-submit","—","Track the new status.","Waiting for the appeal route while a simple correction window closes."),
  S("Write a short factual appeal","Use Pathfinder's draft builder on this roadmap: state your application number, the rejection reason, the fact/document that answers it, and the relief you request (reconsideration). Keep it to facts.","Officers act on clear, document-backed appeals.","Draft builder below / department's appeal address","Application number + supporting documents","—","Facts in order, no abuse, no extra claims","Submit through the channel your rejection order names.","Adding claims you cannot document."),
  S("Also lodge a CPGRAMS grievance if the department does not respond","On pgportal.gov.in, lodge a grievance against the department with your application and appeal details.","It creates a tracked, officer-assigned record.","pgportal.gov.in","Application + appeal references","Tap “Lodge Grievance”","Department, references, dates, short description","Track with the grievance registration number.","Filing CPGRAMS instead of the department appeal — do the department appeal first; CPGRAMS is the escalation.")
 ]},
{id:"ayushman",cat:"health",title:"Get an Ayushman Card (PM-JAY)",titleHi:"आयुष्मान कार्ड बनवाएं",dept:"National Health Authority",
 portal:"PM-JAY Beneficiary portal",officialUrl:"https://beneficiary.nha.gov.in",officialLabel:"beneficiary.nha.gov.in",helpline:"14555 (PM-JAY toll-free)",verified:true,updated:"2026-11-25",
 fee:"The Ayushman card is free. Anyone charging to “make” it is not official.",deadline:null,deadlineNote:"No deadline — an ongoing scheme. Eligibility is list-based (SECC/expanded state lists) — the portal checks your family.",
 keywords:["ayushman","pmjay","pm-jay","ayushman card","health card","free treatment card","আয়ুষ্মান কার্ড","swasthya card government"],
 docs:[D("Aadhaar of family members","req","","aadhaar"),D("Ration card (used for family eligibility in most states)","opt","",""),D("Mobile number linked to Aadhaar (for e-KYC OTP)","req","","")],
 steps:[
  S("Check family eligibility on the beneficiary portal","Open beneficiary.nha.gov.in, choose Beneficiary login, and search your family with your mobile/Aadhaar as the portal directs.","Eligibility is list-based — the portal's answer is final, not an agent's promise.","beneficiary.nha.gov.in","Mobile linked to Aadhaar","Tap “Beneficiary” login and search","Your mobile / Aadhaar details as asked","If eligible, do e-KYC for each member.","Believing a paid agent who guarantees eligibility."),
  S("Complete e-KYC for each member","Do Aadhaar e-KYC for every family member to be added, as the portal guides.","Each member gets their own card after e-KYC.","Beneficiary portal","Each member's Aadhaar + OTP","Complete e-KYC per member","Aadhaar details + OTP","Approve and download cards.","Skipping members — each person needs their own e-KYC."),
  S("Get the card approved and download it","Submit for approval as the portal directs (some cases are approved instantly, some by the district), then download/print each Ayushman card.","The card is used at empanelled hospitals for cashless treatment under the scheme.","Beneficiary portal","—","Download the card PDF","—","Done — keep cards with your health documents.","Paying a shop extra beyond a normal printing charge for the free card."),
  S("Using it for treatment","At an empanelled hospital, present the Ayushman card at the Ayushman helpdesk before admission and confirm the package is covered.","Coverage is for listed hospitalisation packages — the hospital desk confirms yours.","Empanelled hospital helpdesk","Ayushman card + Aadhaar","Ask the Ayushman Mitra desk first","—","Cashless treatment per scheme rules if approved.","Getting admitted privately first and expecting reimbursement later — PM-JAY is primarily cashless at the desk.")
 ]},
{id:"pmay",cat:"housing",title:"Apply for PM Awas Yojana (Housing)",titleHi:"प्रधानमंत्री आवास योजना",dept:"Ministry of Housing & Urban Affairs / Rural Development",
 portal:"PMAY-Urban (pmay-urban.gov.in) · PMAY-Gramin (pmayg.nic.in)",officialUrl:"https://pmayg.nic.in",officialLabel:"pmayg.nic.in (Gramin) · pmay-urban.gov.in (Urban)",helpline:"Use the contact on the PMAY portal for your area type",verified:true,updated:"2026-11-25",
 fee:"No application fee on the official portals/CSC route beyond any notified CSC charge — anyone demanding a large “approval fee” is not official.",deadline:{note:"PMAY applications and surveys run in notified phases — your Gram Panchayat / Urban Local Body and the official portal are the only sources for whether applications are open in your area right now."},
 keywords:["awas yojana","pmay","housing scheme","ghar chahiye","house help government","আবাস যোজনা","বাড়ির জন্য সাহায্য","pm awas","pradhan mantri awas"],
 docs:[D("Aadhaar of family members","req","","aadhaar"),D("Bank account (own/joint as portal asks)","req","","bank"),D("Income certificate / self-declaration as asked","opt","","income"),D("Land/house documents (as the component you apply under asks)","opt","","")],
 steps:[
  S("Identify Urban or Gramin","Cities/towns: PMAY-Urban. Villages: PMAY-Gramin, which works from Gram Panchayat lists/surveys. Open the matching portal.","The two have different lists, processes and offices.","pmay-urban.gov.in / pmayg.nic.in","Whether your area is urban or rural","Open the matching portal","—","Check eligibility/your name in the list.","Applying on the urban portal for a village house."),
  S("Check eligibility / the Gramin list","Gramin: check the permanent waitlist/beneficiary list on pmayg.nic.in or at your Gram Panchayat. Urban: read the eligibility for the component (e.g. EWS) on pmay-urban.gov.in.","Gramin selection is list/survey-based — there is no open self-application like a form scheme in most phases.","PMAY portal / Gram Panchayat","Aadhaar","Search the beneficiary list","Your details as asked","If listed/notified, complete the process the portal/panchayat directs.","Paying anyone who promises to “add your name” to the list."),
  S("Apply (Urban) or complete verification (Gramin)","Urban: apply via the portal/CSC as the site directs when applications are open. Gramin: complete document verification with the Panchayat/block when your name comes up.","Follow only the current phase instructions from the portal/local body.","Portal / Panchayat / block office","Checklist documents","As directed for your phase","Details exactly as on documents","Track status on the portal.","Following last year's phase instructions from a video."),
  S("Track status and instalments","Track beneficiary status on the portal; instalments (Gramin) are paid to the linked bank/post-office account in stages tied to construction progress.","Each stage may need photo verification of construction.","PMAY portal","Registration/beneficiary ID","Open beneficiary status","Your ID","Done as stages complete and the house is finished.","Diverting instalment money from construction — stages are verified.")
 ]},
{id:"pmkisan",cat:"agriculture",title:"PM-KISAN — Register / Check Status",titleHi:"पीएम किसान सम्मान निधि",dept:"Ministry of Agriculture & Farmers Welfare",
 portal:"PM-KISAN portal",officialUrl:"https://pmkisan.gov.in",officialLabel:"pmkisan.gov.in",helpline:"155261 / 011-24300606 (PM-KISAN)",verified:true,updated:"2026-11-25",
 fee:"Registration and e-KYC are free on the portal/CSC route — anyone charging a “release fee” for an instalment is a fraud.",deadline:null,deadlineNote:"No application deadline — but e-KYC is mandatory for instalments; the portal announces each instalment's requirements.",
 keywords:["pm kisan","pmkisan","kisan samman","farmer money","kisan yojana","কৃষক","পিএম কিসান","kisan installment status","farmer scheme"],
 docs:[D("Aadhaar card","req","","aadhaar"),D("Land records (khata/khatauni as your state calls them)","req","",""),D("Bank account (Aadhaar-seeded for DBT)","req","","bank")],
 steps:[
  S("Register as a new farmer (if not registered)","On pmkisan.gov.in choose “New Farmer Registration”, fill details with Aadhaar, land and bank information, and submit — approval goes through your state.","Registration is verified by the state against land records before instalments start.","pmkisan.gov.in","Aadhaar, land records, bank details","Tap “New Farmer Registration”","Details exactly as on land records","Save the registration ID and track approval.","Land details that do not match state records — the top hold-up."),
  S("Complete e-KYC — it is mandatory","Do e-KYC on the portal (OTP/biometric at CSC) — instalments stop without it.","The portal shows your e-KYC status on the beneficiary status page.","pmkisan.gov.in — e-KYC","Aadhaar + linked mobile","Tap “e-KYC”","Aadhaar number + OTP","Check beneficiary status.","Ignoring e-KYC notices until instalments stop."),
  S("Check beneficiary status and instalment","Use “Know Your Status / Beneficiary Status” with your registration number or Aadhaar-linked details to see instalments and any hold reason.","The status page names the exact hold reason (e-KYC, land seeding, bank).","pmkisan.gov.in","Registration number","Open “Beneficiary Status”","Your registration number","Fix the named hold reason.","Believing callers who offer to “release” a held instalment for money."),
  S("Fix land seeding / bank issues at the source","Land seeding issues go to your tehsil/state agriculture office with land records; bank issues to your bank for Aadhaar seeding.","Each hold has a specific owner — the status page tells you which.","Tehsil / bank","Land records / passbook","—","—","Re-check status after correction.","Repeatedly re-registering instead of fixing the named hold.")
 ]}
);

/* ================= DOC HELP ================= */
var DOC_HELP={
 aadhaar:{type:"proc",proc:"aadhaar",text:"Aadhaar issues are handled on the official myAadhaar portal. If your Aadhaar details are wrong, follow the Aadhaar correction roadmap. If you have never had Aadhaar, enrol free at an Aadhaar Seva Kendra with proof of identity and address."},
 domicile:{type:"proc",proc:"domicile",text:"A domicile certificate has its own verified roadmap in Pathfinder. Follow it first, then return here."},
 pan:{type:"proc",proc:"pan",text:"A PAN card has its own verified roadmap — including the free instant e-PAN route. Follow it first, then return here."},
 caste:{type:"proc",proc:"caste-cert",text:"A caste certificate has its own verified roadmap in Pathfinder (state portal based). Follow it first, then return here."},
 income:{type:"proc",proc:"income-cert",text:"An income certificate has its own verified roadmap in Pathfinder (state e-District/RTPS based). Follow it first, then return here."},
 birth:{type:"proc",proc:"birth-cert",text:"A birth certificate has its own verified roadmap in Pathfinder (CRS / local registrar). Follow it first, then return here."},
 bank:{type:"text",title:"How to get an Aadhaar-seeded bank account",text:"Visit your bank branch with Aadhaar and passbook and ask for “Aadhaar seeding for DBT / NPCI mapper” on your account. It is free and usually done the same day. If you have no account, open one at any bank with Aadhaar and PAN, and ask for seeding at opening."},
 addressproof:{type:"text",title:"If you have no address proof",text:"Use any one document showing your name and current address: ration card, electricity/water/gas bill, rent agreement, or bank passbook with address. If bills are in a family member's or landlord's name, portals commonly accept that document with a self-declaration or relation proof — check the exact list on the official portal page for your service before applying."},
 photo:{type:"text",title:"About the photo / signature",text:"Use a recent colour passport-size photo, plain light background, face clearly visible, no cap or dark glasses. Where a portal specifies size/format (KB, JPG, dimensions), follow that exactly — photo studios and free phone editors can resize. Signature: sign in dark ink on plain white paper and scan/photo it flat if an upload is asked."},
 selfdecl:{type:"text",title:"What is a self-declaration?",text:"A short signed statement by you that the details you gave are true. Most portals provide the exact format inside the application — copy it, fill it, sign it, and upload a clear scan. Never pay anyone to “make” one, and never declare figures you cannot support."},
 poi:{type:"text",title:"If you have no Proof of Identity",text:"You need one government ID with correct details: Aadhaar, PAN, voter ID, passport or driving licence. If one has wrong details, correct that document first on its official portal (Pathfinder has roadmaps for Aadhaar and PAN), then use it as proof."},
 gazette:{type:"text",title:"For a legal name change",text:"A legal name change (not a spelling fix) is proved by a marriage certificate or a Gazette notification. The Gazette process runs through your state/central Gazette publication office — start from the official e-Gazette portal of your state or the Department of Publication and follow only its stated process."},
 marksheet:{type:"text",title:"If you lost your marksheet",text:"Ask your school/board or university for a duplicate marksheet — boards issue duplicates on application with a small fee stated by the board. Also check DigiLocker first: many boards' marksheets are available there free as valid digital copies."},
 bonafide:{type:"text",title:"How to get a Bonafide Certificate",text:"Your own school/college/institute issues it — it confirms you study there. Apply at the institute office/student section with your ID card; many issue it the same day or within a few days."},
 feereceipt:{type:"text",title:"About the fee receipt / structure",text:"The fee receipt is proof of the current academic year's fees at your institute. Lost it? The institute accounts office can issue a duplicate or a fee-structure certificate — carry your student ID."},
 dobproof:{type:"text",title:"If you have no date-of-birth proof",text:"Accepted DOB proofs usually include birth certificate, 10th marksheet, passport or PAN. If you have none, first get a birth certificate (Pathfinder has a roadmap) or a duplicate 10th marksheet from your board."},
 ageproof:{type:"text",title:"If you have no age proof",text:"Age proof must show your date of birth: birth certificate, 10th marksheet, passport or Aadhaar. Start with a birth certificate or duplicate marksheet if you have none."},
 oldpassport:{type:"text",title:"If you lost your previous passport",text:"For re-issue after loss, the portal's Document Advisor lists the extra documents (including a police report copy). Follow that list on passportindia.gov.in exactly and mention the loss in the form."}
};
/* ================= I18N (EN/HI/BN/Hinglish live; more languages: search-ready) ================= */
var I18N={
 en:{eyebrow:"Your personal guide to getting things done",heroTitle:"What do you want to do today?",heroSub:"Describe anything — a scheme, a certificate, a problem, in your own words and your own language. Pathfinder finds the right solution and builds your step-by-step roadmap.",goalLabel:"Describe anything",findBtn:"Find my solution →",dontKnow:"I don't know what I need",quickStart:"Quick start — just shortcuts, never limits",exploreCats:"Explore categories",continueTitle:"Continue where you left off"},
 hi:{eyebrow:"काम पूरे करने का आपका निजी गाइड",heroTitle:"आज आप क्या करना चाहते हैं?",heroSub:"कुछ भी लिखें — कोई योजना, प्रमाण पत्र या समस्या, अपने शब्दों और अपनी भाषा में। Pathfinder सही समाधान ढूंढकर आपका कदम-दर-कदम रोडमैप बनाएगा।",goalLabel:"कुछ भी लिखें",findBtn:"मेरा समाधान खोजें →",dontKnow:"मुझे नहीं पता मुझे क्या चाहिए",quickStart:"क्विक स्टार्ट — सिर्फ शॉर्टकट, सीमा नहीं",exploreCats:"श्रेणियाँ देखें",continueTitle:"जहाँ छोड़ा था, वहाँ से जारी रखें"},
 bn:{eyebrow:"আপনার কাজ সম্পন্ন করার ব্যক্তিগত গাইড",heroTitle:"আজ আপনি কী করতে চান?",heroSub:"যেকোনো কিছু লিখুন — কোনো প্রকল্প, সার্টিফিকেট বা সমস্যা, নিজের ভাষায়। Pathfinder সঠিক সমাধান খুঁজে আপনার ধাপে ধাপে রোডম্যাপ তৈরি করবে।",goalLabel:"যেকোনো কিছু লিখুন",findBtn:"আমার সমাধান খুঁজুন →",dontKnow:"আমি জানি না আমার কী দরকার",quickStart:"কুইক স্টার্ট — শুধু শর্টকাট, সীমা নয়",exploreCats:"বিভাগগুলি দেখুন",continueTitle:"যেখানে ছেড়েছিলেন সেখান থেকে শুরু করুন"},
 hinglish:{eyebrow:"Aapka personal guide — kaam pura karne ke liye",heroTitle:"Aaj aap kya karna chahte ho?",heroSub:"Kuch bhi likho — koi scheme, certificate ya problem, apne words aur apni language me. Pathfinder sahi solution dhundhkar aapka step-by-step roadmap banayega.",goalLabel:"Kuch bhi describe karo",findBtn:"Mera solution find karo →",dontKnow:"Mujhe nahi pata mujhe kya chahiye",quickStart:"Quick start — sirf shortcuts, limits nahi",exploreCats:"Categories explore karo",continueTitle:"Jahan chhoda tha, wahan se continue karo"}
};
/* ================= INTENT ENGINE =================
   Rule-based + keyword/synonym matching in English, Hindi (Devanagari +
   roman), Bengali and Hinglish, with typo tolerance (edit distance on
   tokens) and problem-phrase understanding. Works fully with no API key. */
var CONCEPTS=[
 {words:["paisa","paise","money","rupay","rupees","taka","টাকা","पैसा","पैसे","धन"],boost:["finance","student-finance"]},
 {words:["student","chhatra","छात्र","ছাত্র","padhai","study","studies","college","school","fees","fee","শিক্ষা","পড়াশোনা"],boost:["scholarship","student-finance"]},
 {words:["lost","kho","khoya","harano","হারিয়ে","হারানো","खो","खोया"],boost:["lost-document"]},
 {words:["correct","correction","sudhar","sংশোধন","সংশোধন","सुधार","change","wrong","galat","vul","ভুল"],boost:[]},
 {words:["reject","rejected","bati","বাতিল","अस्वीकृत","cancel"],boost:["appeal"]},
 {words:["fraud","scam","thagi","dhokha","প্রতারণা","ঠক","धोखा","cheated","stolen"],boost:["fraud-report"]},
 {words:["status","sthiti","অবস্থা","स्थिति","track","pending"],boost:["status-check"]},
 {words:["house","ghar","বাড়ি","घर","housing","flat"],boost:["pmay"]},
 {words:["farmer","kisan","কৃষক","किसान","kheti","crop","farming"],boost:["pmkisan"]},
 {words:["business","vyapaar","ব্যবসা","व्यापार","shop","dukan","startup","company"],boost:["msme","loan"]},
 {words:["job","naukri","চাকরি","नौकरी","work","rozgar"],boost:["govt-job"]},
 {words:["health","treatment","ilaj","চিকিৎসা","इलाज","hospital","medical"],boost:["ayushman"]},
 {words:["bijli","electricity","বিদ্যুৎ","बिजली","power","current"],boost:["electricity-complaint"]},
 {words:["women","mahila","মহিলা","महिला","woman","ladies"],boost:["lakshmir-bhandar"]},
 {words:["food","ration","রেশন","राशन","khana","rice"],boost:["ration-card","annapurna-bhandar"]}
];
function norm(s){return " "+String(s||"").toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu," ").replace(/\s+/g," ")+" ";}
function editDist(a,b){if(Math.abs(a.length-b.length)>2)return 99;var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++){d[i]=[i];}for(j=0;j<=n;j++){d[0][j]=j;}for(i=1;i<=m;i++){for(j=1;j<=n;j++){var c=a.charAt(i-1)===b.charAt(j-1)?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);}}return d[m][n];}
/* ================= AUTO SPELLING / WRONG-WORD DETECTION =================
   Detects a mistyped or wrong word as the user types (or on submit),
   corrects it against the real procedure / scheme / Hinglish vocabulary,
   shows exactly what was changed, and searches with the corrected words.
   Hindi/Bengali script is never "corrected" — only Latin-letter words. */
var SPELL_FIXES={scholorship:"scholarship",scolarship:"scholarship",scholaship:"scholarship",scholarhips:"scholarship",aadhar:"aadhaar",adhar:"aadhaar",addhar:"aadhaar",adhaar:"aadhaar",uidia:"uidai",pasport:"passport",passpor:"passport",passprot:"passport",domisile:"domicile",domicil:"domicile",domecile:"domicile",lisence:"licence",licnese:"licence",certifcate:"certificate",certificte:"certificate",certficate:"certificate",cerificate:"certificate",goverment:"government",govenment:"government",govtment:"government",ragistration:"registration",registation:"registration",regestration:"registration",bhander:"bhandar",bhandaar:"bhandar",laksmi:"lakshmi",lokshmi:"lakshmi",anapurna:"annapurna",annpurna:"annapurna",rashan:"ration",rashon:"ration",voetr:"voter",votercard:"voter",pencard:"pan",pancard:"pan card",birthcertificate:"certificate",incom:"income",incomecertificate:"income",jaati:"jati",bijili:"bijli",bijilee:"bijli",naukari:"naukri",nokri:"naukri",paisaa:"paisa",paissa:"paisa",rupya:"rupees",mony:"money",monney:"money",helth:"health",treatement:"treatment",treatmant:"treatment",hospitaal:"hospital",buisness:"business",bussiness:"business",bisness:"business",lon:"loan",laon:"loan",farmar:"farmer",kissan:"kisan",kisaan:"kisan",ghaar:"ghar",hous:"house",housng:"housing",complane:"complaint",complent:"complaint",froud:"fraud",frud:"fraud",cheatting:"cheating",rejcted:"rejected",rejeted:"rejected",applicaton:"application",appliction:"application",aplly:"apply",appling:"applying",staus:"status",stauts:"status",pendding:"pending",documnt:"document",documnet:"document",lostt:"lost",corretion:"correction",corect:"correct",correctionn:"correction",sellling:"spelling",seling:"spelling",speling:"spelling",writting:"writing",typng:"typing"};
var VOCAB=null,VOCAB_SET=null;
function buildVocab(){
 if(VOCAB)return;
 var set={},arr=[];
 function add(w){w=String(w||"").toLowerCase().replace(/^[^a-z]+|[^a-z-]+$/g,"");if(/^[a-z][a-z-]{3,}$/.test(w)&&!set[w]){set[w]=1;arr.push(w);}}
 function addText(t){String(t||"").toLowerCase().split(/[^a-z-]+/).forEach(add);}
 PROCEDURES.forEach(function(p){addText(p.title);addText(p.portal);addText(p.dept);(p.keywords||[]).forEach(addText);});
 CONCEPTS.forEach(function(c){(c.words||[]).forEach(addText);});
 CATS.forEach(function(c){addText(c.name);addText(c.desc);});
 STATES.forEach(addText);
 addText("what want need needed help please with from this that have been were will would should could about there their them then than when where which while give gives word words wrong spelling typed type typing search find show tell make made get got getting apply applying applied application form online offline portal official state district student students college school fees money financial assistance scheme schemes yojana government sarkari sarkar document documents certificate card cards name date birth lost correction correct change new register registration licence license passport scholarship domicile income caste ration voter driving business loan complaint fraud report status check appeal rejected house housing farmer health treatment hospital electricity power water job work pension women woman family food mujhe chahiye liye mera meri mere hai hain nahi karna kaise kahan kab paisa paise padhai naukri madad sahayata ke ka ki se mein mera naam gaya gayi khoya dikkat pareshani samasya bharat india indian");
 VOCAB=arr;VOCAB_SET=set;
}
function correctToken(tok){
 if(!tok)return null;
 if(SPELL_FIXES[tok])return SPELL_FIXES[tok];
 if(tok==="cast")return tok;
 if(tok.length<4)return null;
 buildVocab();
 if(VOCAB_SET[tok])return tok;
 if(tok.length>4&&tok.charAt(tok.length-1)==="s"&&(VOCAB_SET[tok.slice(0,-1)]||VOCAB_SET[tok.slice(0,-2)]))return tok;
 var maxD=tok.length>=7?2:1,best=null,bestD=99;
 for(var i=0;i<VOCAB.length;i++){
  var v=VOCAB[i];
  if(v.charAt(0)!==tok.charAt(0))continue;
  if(Math.abs(v.length-tok.length)>maxD)continue;
  var d=editDist(tok,v);
  if(d<bestD){bestD=d;best=v;if(d===1)break;}
 }
 return (best&&bestD<=maxD)?best:null;
}
function analyseQuery(text){
 var changes=[];
 var src=String(text||"");
 /* context-gated: "cast certificate" means caste certificate, but the
    correctly spelled word "cast" on its own is never rewritten */
 if(/\bcast\s+certif/i.test(src)){src=src.replace(/\bcast(\s+certif)/gi,"caste$1");changes.push({from:"cast",to:"caste"});}
 var corrected=src.replace(/[A-Za-z][A-Za-z'-]*/g,function(w){
  var lw=w.toLowerCase(),c=correctToken(lw);
  if(c&&c!==lw){changes.push({from:lw,to:c});return c;}
  return w;
 });
 return {corrected:corrected,changes:changes};
}
function correctQueryText(text){return analyseQuery(text).corrected;}
var lastSpellNote="",spellDismissedFor="";
function spellNoteText(a){return a.changes.length?("Auto-detected spelling: "+a.changes.map(function(c){return "“"+c.from+"” → “"+c.to+"”";}).join(", ")+"."): "";}
function showSpellBox(a,raw){
 var box=$("spellBox");if(!box)return;
 box.innerHTML="<b>Spelling auto-detected.</b> "+esc(spellNoteText(a))+"<br>Corrected search: <b>“"+esc(a.corrected)+"”</b> — this is used automatically when you tap Find my solution."
  +'<span class="row"><button type="button" class="btn btn-small" id="spellApply">Use corrected words</button><button type="button" class="btn btn-ghost btn-small" id="spellKeep">Keep my words</button></span>';
 box.classList.add("show");
 $("spellApply").addEventListener("click",function(){$("goalInput").value=a.corrected;spellDismissedFor="";box.classList.remove("show");$("goalInput").focus();});
 $("spellKeep").addEventListener("click",function(){spellDismissedFor=raw;box.classList.remove("show");$("goalInput").focus();});
}
function hideSpellBox(){var box=$("spellBox");if(box)box.classList.remove("show");}
function scoreProcedures(text){
 var t=norm(correctQueryText(text)),tokens=t.trim().split(/\s+/).filter(function(x){return x.length>=3;});
 var scores={};
 PROCEDURES.forEach(function(p){
  var s=0;
  p.keywords.forEach(function(k){var kk=k.toLowerCase();if(t.indexOf(" "+kk+" ")>=0||t.indexOf(kk)>=0&&kk.length>=5)s+=(kk.length>=7?3:2);});
  /* typo tolerance: always on — a near-miss word still scores, so a wrong
     spelling or slightly wrong word finds the right procedure */
  p.keywords.forEach(function(k){k.toLowerCase().split(/\s+/).forEach(function(kw){if(kw.length>=5){tokens.forEach(function(tok){var maxD=tok.length>=7||kw.length>=7?2:1;if(editDist(tok,kw)<=maxD)s+=1;});}});});
  if(p.title&&t.indexOf(p.title.toLowerCase())>=0)s+=4;
  scores[p.id]=s;
 });
 CONCEPTS.forEach(function(c){
  var hit=false;c.words.forEach(function(w){if(t.indexOf(w.toLowerCase())>=0)hit=true;});
  if(hit)c.boost.forEach(function(id){scores[id]=(scores[id]||0)+2;});
 });
 /* problem phrases */
 if(/fees? (too high|cannot|can't|afford)|pay fees|fees ke liye|fees chahiye/.test(t)){scores["student-finance"]+=4;scores["scholarship"]+=3;}
 if(/don'?t know|nahi pata|জানি না|नहीं पता|samajh nahi/.test(t)){scores["student-finance"]+=0;}
 var out=PROCEDURES.map(function(p){return{p:p,score:scores[p.id]||0};}).filter(function(x){return x.score>0;}).sort(function(a,b){return b.score-a.score;});
 return out;
}
function matchGoal(text){var r=scoreProcedures(text);return r.length?r[0]:null;}
/* ================= STATE / STORAGE ================= */
var LS_KEY="pathfinder_saved_v2",LS_PREFS="pathfinder_prefs_v2",LS_RECENT="pathfinder_recent_v2";
function loadJSON(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v;}catch(e){return d;}}
var saved=loadJSON(LS_KEY,[]);if(!Array.isArray(saved))saved=[];
var prefs=loadJSON(LS_PREFS,{lang:"en",state:"",style:"simple",sbUrl:"",sbKey:"",aiProvider:"",aiKey:""});
if(prefs.notifInApp===undefined)prefs.notifInApp=true;
if(prefs.notifBrowser===undefined)prefs.notifBrowser=false;
if(prefs.notifDeadlines===undefined)prefs.notifDeadlines=true;
if(prefs.notifReminders===undefined)prefs.notifReminders=true;
var recent=loadJSON(LS_RECENT,[]);if(!Array.isArray(recent))recent=[];
function persist(){try{localStorage.setItem(LS_KEY,JSON.stringify(saved));}catch(e){}scheduleSbSync();}
function persistPrefs(){try{localStorage.setItem(LS_PREFS,JSON.stringify(prefs));}catch(e){}}
function persistRecent(){try{localStorage.setItem(LS_RECENT,JSON.stringify(recent));}catch(e){}}
function uid(){return "rm"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,9);}
(function(){var seen={},ch=false;for(var i=0;i<saved.length;i++){var e=saved[i];if(!e)continue;if(!e.id||seen[e.id]){e.id=uid();ch=true;}seen[e.id]=1;if(!Array.isArray(e.doneSteps)){e.doneSteps=[];ch=true;}if(!e.docStatus||typeof e.docStatus!=="object"){e.docStatus={};ch=true;}if(typeof e.notes!=="string"){e.notes="";ch=true;}if(!Array.isArray(e.activity)){e.activity=[];ch=true;}}if(ch)persist();})();
function procById(id){for(var i=0;i<PROCEDURES.length;i++)if(PROCEDURES[i].id===id)return PROCEDURES[i];return null;}
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
var CHECK='<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
var toastTimer=null;
function toast(msg){var t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show");},2600);}
function logActivity(entry,text){entry.activity.unshift({t:Date.now(),text:text});entry.activity=entry.activity.slice(0,12);entry.updated=Date.now();}
function showView(name){
 document.body.setAttribute("data-view",name);
 var views=["home","myplans","explore","saved","settings","clarify","roadmap","processing","results","dontknow"];
 for(var i=0;i<views.length;i++){var el=$("view-"+views[i]);if(el)el.classList.toggle("active",views[i]===name);}
 var navMap={home:"home",myplans:"myplans",explore:"explore",saved:"saved",settings:"settings",clarify:"home",roadmap:"myplans",processing:"home",results:"home",dontknow:"home"};
 var nav=navMap[name]||"home";
 var items=document.querySelectorAll("[data-nav]");
 for(var j=0;j<items.length;j++)items[j].classList.toggle("active",items[j].getAttribute("data-nav")===nav);
 var b=$("successBanner");if(b&&name!=="roadmap")b.classList.remove("show");
 window.scrollTo({top:0,behavior:document.body.classList.contains("lowdata")?"auto":"smooth"});
 renderPanel();
}
function fmtDate(iso){if(!iso)return"";var d=new Date(iso+"T00:00:00");if(isNaN(d.getTime()))return iso;return d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});}
function daysLeft(iso){if(!iso)return null;var now=new Date();now.setHours(0,0,0,0);var d=new Date(iso+"T00:00:00");if(isNaN(d.getTime()))return null;return Math.round((d-now)/86400000);}

/* ================= PROGRESS ================= */
function genericSteps(){return [
 S("Find the official department and portal","Search the National Portal india.gov.in for the department that handles your need, and open only its official site (real government sites end in .gov.in or .nic.in).","Pathfinder has not verified this exact procedure yet — the official site is the only safe source for its rules.","india.gov.in","Knowing what you need, in simple words","Search india.gov.in and follow the department link","—","Note the official portal name and its service page.","Trusting a blog, agent site or a look-alike portal from a forwarded link."),
 S("Read the official service page fully","On the official page, read eligibility, the document list, fee and the application steps exactly as printed there.","Every figure you will rely on must come from this page — not from memory or social media.","The official portal","—","Find the exact service name","—","Prepare exactly the documents listed.","Applying from an old screenshot/video of the process."),
 S("Prepare the listed documents","Collect the documents the official page lists; use Pathfinder's document guides for common ones (Aadhaar, income, caste, domicile).","Missing documents are the most common reason applications stall.","Issuing offices / your records","The official list","—","—","Apply online or at the office/CSC as the page directs.","Substituting documents the page does not list."),
 S("Apply and save the acknowledgement","Submit through the official route only and save the acknowledgement/reference number.","It is your only tracking and grievance reference.","Official portal / office / CSC","Prepared documents","Submit as the page directs","Details exactly as on your documents","Track status on the same portal.","Closing without saving the reference number."),
 S("Track, and escalate via CPGRAMS if stuck","Track on the same portal. If it stays stuck beyond the department's stated time, lodge a grievance on pgportal.gov.in with your reference number.","CPGRAMS creates a tracked record with the department's grievance officer.","Same portal / pgportal.gov.in","Reference number","Track, then “Lodge Grievance” if needed","Department + reference + short facts","Done when the service is delivered.")
];}
function procOf(entry){if(entry.procId)return procById(entry.procId);return null;}
function stepsOf(entry){var p=procOf(entry);return p?p.steps:genericSteps();}
function docsOf(entry){var p=procOf(entry);return p?p.docs:[];}
function progressOf(entry){var p=procOf(entry);var total=stepsOf(entry).length+(p?p.docs.length:0),done=0;entry.doneSteps.forEach(function(v){if(v)done++;});if(p){p.docs.forEach(function(d,i){var st=entry.docStatus[i];if(st==="have"||st==="uploaded"||st==="na")done++;});}return total?Math.round(done/total*100):0;}
function currentStepIdx(entry){var st=stepsOf(entry);for(var i=0;i<st.length;i++)if(!entry.doneSteps[i])return i;return st.length;}
/* ================= HOME RENDER ================= */
var QUICK=["scholarship","domicile","aadhaar","pan","voter","passport","annapurna-bhandar","lakshmir-bhandar"];
var QUICK_LABELS={scholarship:"Apply for a scholarship",domicile:"Domicile certificate",aadhaar:"Correct name on Aadhaar",pan:"Apply for a PAN card",voter:"Register to vote",passport:"Apply for a passport","annapurna-bhandar":"Annapurna Bhandar","lakshmir-bhandar":"Lakshmir Bhandar"};
function renderHome(){
 $("quickChips").innerHTML=QUICK.map(function(id){return '<button type="button" class="chip" data-quick="'+id+'">'+esc(QUICK_LABELS[id])+'</button>';}).join("")
  +'<button type="button" class="chip" data-quick="__other">Something else…</button>';
 var q=$("quickChips").querySelectorAll("button");
 for(var i=0;i<q.length;i++)q[i].addEventListener("click",function(){var id=this.getAttribute("data-quick");if(id==="__other"){$("goalInput").focus();return;}startClarify(procById(id),"");});
 $("homeCats").innerHTML=CATS.map(function(c){return '<button type="button" class="catcard" data-cat="'+c.id+'"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+c.icon+'</svg><b>'+esc(c.name)+'</b><span>'+esc(c.desc)+'</span></button>';}).join("");
 var cc=$("homeCats").querySelectorAll("button");
 for(var j=0;j<cc.length;j++)cc[j].addEventListener("click",function(){openExplore(this.getAttribute("data-cat"));});
 renderRecentSearches();renderSavedLists();
}
function renderRecentSearches(){
 var w=$("recentSearchWrap");
 if(!recent.length){w.innerHTML="";return;}
 w.innerHTML='<p class="eyebrow" style="margin-bottom:6px">Recent searches</p><div class="chips" style="margin-top:0">'+recent.slice(0,5).map(function(r){return '<button type="button" class="chip" data-recent="'+esc(r)+'">'+esc(r)+'</button>';}).join("")+'</div>';
 var b=w.querySelectorAll("button");
 for(var i=0;i<b.length;i++)b[i].addEventListener("click",function(){$("goalInput").value=this.getAttribute("data-recent");submitGoal();});
}
function savedItemHtml(e){
 var p=procOf(e);var title=p?p.title:(e.customTitle||"My roadmap");
 var meta=[e.state,e.district,e.status].filter(Boolean).join(" · ");
 var badge=p?'<span class="pill">'+progressOf(e)+'% done</span>':'<span class="pill pill-amber">Not yet verified</span>';
 return '<button type="button" class="saved-item" data-open="'+e.id+'"><span class="grow"><span class="t">'+esc(title)+'</span><br><span class="s">'+esc(meta||"Roadmap")+' · Updated '+new Date(e.updated||e.created||Date.now()).toLocaleDateString("en-IN",{day:"numeric",month:"short"})+'</span></span>'+badge+'</button>';
}
function wireOpen(container){
 var btns=container.querySelectorAll("button[data-open]");
 for(var i=0;i<btns.length;i++)btns[i].addEventListener("click",function(){var id=this.getAttribute("data-open");for(var j=0;j<saved.length;j++)if(saved[j].id===id){openRoadmap(saved[j]);return;}});
}
function renderSavedLists(){
 var sorted=saved.slice().sort(function(a,b){return (b.updated||0)-(a.updated||0);});
 var html=sorted.map(savedItemHtml).join("");
 $("savedList").innerHTML=html;$("savedEmpty").style.display=saved.length?"none":"block";
 $("savedListSaved").innerHTML=html;$("savedEmptySaved").style.display=saved.length?"none":"block";
 $("recentList").innerHTML=sorted.slice(0,3).map(savedItemHtml).join("");
 $("recentEmpty").style.display=saved.length?"none":"block";
 wireOpen($("savedList"));wireOpen($("savedListSaved"));wireOpen($("recentList"));
 renderPanel();
}
/* ================= RIGHT PANEL ================= */
function renderPanel(){
 var dlEl=$("rpDeadline"),taskEl=$("rpDaily"),actEl=$("rpActivity");if(!dlEl)return;
 var withDl=saved.filter(function(e){return e.deadline;}).sort(function(a,b){return a.deadline<b.deadline?-1:1;});
 var reminders=saved.filter(function(e){return e.reminder;}).sort(function(a,b){return a.reminder<b.reminder?-1:1;});
 if(withDl.length){var e0=withDl[0],p0=procOf(e0),dl=daysLeft(e0.deadline);
  dlEl.innerHTML='<div class="deadline-big'+(dl!==null&&dl<=7?" deadline-amber":"")+'">'+esc(fmtDate(e0.deadline))+'</div><p class="note" style="margin:4px 0 0">'+esc(p0?p0.title:(e0.customTitle||"Roadmap"))+(dl!==null?' · '+(dl>0?dl+" days left":dl===0?"Today":"Past your date"):"")+'<br>Source: '+(e0.deadlineSource?esc(e0.deadlineSource):"date you set")+'</p>';
 }else if(reminders.length){var r0=reminders[0],pr=procOf(r0);
  dlEl.innerHTML='<div class="deadline-big">'+esc(fmtDate(r0.reminder))+'</div><p class="note" style="margin:4px 0 0">Your reminder · '+esc(pr?pr.title:(r0.customTitle||"Roadmap"))+'</p>';
 }else{dlEl.innerHTML='<p class="note" style="margin:0">No verified deadline yet. Pathfinder only shows deadlines from official notifications or reminders you set yourself — it never invents one.</p>';}
 var active=saved.filter(function(e){return progressOf(e)<100;}).sort(function(a,b){return (b.updated||0)-(a.updated||0);})[0];
 if(active){var st=stepsOf(active),idx=currentStepIdx(active),pp=procOf(active);
  taskEl.innerHTML='<p style="margin:0 0 4px"><b>'+esc(pp?pp.title:(active.customTitle||"Roadmap"))+'</b></p>'+(idx<st.length?'<p class="note" style="margin:0">Next: Step '+(idx+1)+' — '+esc(st[idx].t)+'</p><div class="progress-wrap progress-thin"><div class="progress-bar" style="width:'+progressOf(active)+'%"></div></div><p class="note" style="margin:0">'+progressOf(active)+'% complete</p>':'<p class="note" style="margin:0">All steps done.</p>');
 }else{taskEl.innerHTML='<p class="note" style="margin:0">Start a roadmap and your next step will appear here.</p>';}
 var acts=[];saved.forEach(function(e){(e.activity||[]).forEach(function(a){acts.push({t:a.t,text:a.text,title:procOf(e)?procOf(e).title:(e.customTitle||"Roadmap")});});});
 acts.sort(function(a,b){return b.t-a.t;});
 actEl.innerHTML=acts.length?acts.slice(0,4).map(function(a){return '<div class="activity-item"><span style="flex:1">'+esc(a.text)+'<br><span class="small">'+esc(a.title)+' · '+new Date(a.t).toLocaleDateString("en-IN",{day:"numeric",month:"short"})+'</span></span></div>';}).join(""):'<p class="note" style="margin:0">Your roadmap activity will appear here.</p>';
 updateNotifBadge();checkDeviceNotifications();
}
/* ================= SEARCH FLOW ================= */
var pendingQuery="",pendingProc=null,pendingCustom=null,clarifyAnswers={},clarifyStep=0;
function pushRecent(q){if(!q)return;recent=[q].concat(recent.filter(function(r){return r.toLowerCase()!==q.toLowerCase();})).slice(0,8);persistRecent();renderRecentSearches();}
function processingThen(fn){
 showView("processing");
 var msgs=["Understanding what you need…","Matching verified procedures…","Building your personalised roadmap…"],mi=0;
 $("procBar").style.width="20%";
 var iv=setInterval(function(){mi++;if(mi<msgs.length){$("procStatus").textContent=msgs[mi];$("procBar").style.width=(20+mi*30)+"%";}},450);
 setTimeout(function(){clearInterval(iv);fn();},document.body.classList.contains("lowdata")?60:1000);
}
function submitGoal(){
 var raw=$("goalInput").value.trim();
 var err=$("goalError");
 if(!raw){err.textContent="Please describe what you want to do — anything, in your own words.";err.classList.add("show");return;}
 err.classList.remove("show");
 var q=raw;
 if(raw!==spellDismissedFor){
  var a=analyseQuery(raw);
  if(a.changes.length){q=a.corrected;$("goalInput").value=q;showSpellBox(a,raw);}
  lastSpellNote=spellNoteText(a);
 }else{lastSpellNote="";}
 pushRecent(q);
 processingThen(function(){showResults(q,false);});
}
function showResults(q,isProblem){
 var ranked=scoreProcedures(q);
 pendingQuery=q;
 $("resultsTitle").textContent=isProblem?"Possible solutions for your problem":"Possible solutions";
 if(!ranked.length){
  $("resultsSub").textContent=(lastSpellNote?lastSpellNote+" ":"")+"No verified procedure matched “"+q+"”. Pathfinder will not guess — check the spelling of any scheme name, or build an honest general roadmap that shows you how to find and verify the official route.";
  $("resultsList").innerHTML='<div class="result-card"><b>Build a general roadmap (not yet verified)</b><p class="note">A step-by-step guide to finding the official department, verifying the real procedure on india.gov.in, preparing documents and applying safely — clearly labelled unverified, with no invented links, fees or deadlines.</p><button type="button" class="btn" id="mkGeneric">Build this roadmap →</button></div>';
  $("mkGeneric").addEventListener("click",function(){startClarify(null,q);});
  showView("results");return;
 }
 var top=ranked.slice(0,3);
 var max=top[0].score;
 $("resultsSub").textContent=(lastSpellNote?lastSpellNote+" ":"")+"Matched by understanding your words — pick the one that fits. Differences are shown so you can choose correctly.";
 $("resultsList").innerHTML=top.map(function(r,i){
  var p=r.p;var pct=Math.max(35,Math.round(r.score/Math.max(max,1)*100));
  return '<div class="result-card"><b style="font-size:1.05rem">'+esc(p.title)+'</b> <span class="verified">'+CHECK+' Verified · '+esc(p.officialLabel)+'</span>'
   +'<div class="matchbar"><i style="width:'+pct+'%"></i></div>'
   +'<p class="note" style="margin:4px 0">'+esc(p.portal)+' · '+esc(catName(p.cat))+(p.state?' · '+esc(p.state)+' only':'')+'</p>'
   +'<p class="note" style="margin:4px 0">'+esc(p.fee)+'</p>'
   +'<button type="button" class="btn '+(i===0?"":"btn-ghost")+' btn-small" data-pick="'+p.id+'">'+(i===0?"Start this roadmap →":"Choose this instead")+'</button></div>';
 }).join("")+'<div class="result-card"><b>None of these?</b><p class="note">Build a general roadmap (not yet verified) that guides you to the official route safely.</p><button type="button" class="btn btn-ghost btn-small" id="mkGeneric2">Build general roadmap</button></div>';
 var picks=$("resultsList").querySelectorAll("button[data-pick]");
 for(var i=0;i<picks.length;i++)picks[i].addEventListener("click",function(){startClarify(procById(this.getAttribute("data-pick")),q);});
 var g2=$("mkGeneric2");if(g2)g2.addEventListener("click",function(){startClarify(null,q);});
 showView("results");
}
/* ================= CLARIFY WIZARD (one question at a time, all skippable) ================= */
function clarifyQuestions(proc){
 var qs=[{key:"state",label:"Which state do you live in?",hi:"आप किस राज्य में रहते हैं? · আপনি কোন রাজ্যে থাকেন?",type:"state"}];
 if(proc&&(proc.cat==="documents"||proc.id==="scholarship"))qs.push({key:"district",label:"Your district (only if you know it — helps find the right office/portal)",type:"text",placeholder:"e.g. Kolkata"});
 qs.push({key:"status",label:"Are you a student?",type:"choice",options:["Student","Working","Other / Not applicable"]});
 if(proc&&(proc.cat==="finance"||proc.cat==="education"))qs.push({key:"income",label:"Your family income range (only used to point you to the right schemes)",type:"choice",options:["Up to ₹1.5 lakh / year","₹1.5–3.5 lakh / year","₹3.5–6 lakh / year","Above ₹6 lakh / year","Prefer not to say"]});
 qs.push({key:"applied",label:"Have you already applied for this?",type:"choice",options:["Not yet","Yes — waiting for result","Yes — it was rejected"]});
 return qs;
}
function startClarify(proc,query){
 pendingProc=proc;pendingCustom=proc?null:{title:query?("Roadmap: "+query):"My roadmap",query:query||""};
 clarifyAnswers={};clarifyStep=0;
 $("clarifyTitle").textContent=proc?proc.title:pendingCustom.title;
 $("clarifySub").textContent=proc?(proc.portal+" · "+proc.officialLabel):"General guide — not yet verified against an official source.";
 $("clarifyBadgeTxt").textContent=proc?"Matched to a verified procedure":"Not yet verified — honest general guide";
 $("clarifyError").classList.remove("show");
 showView("clarify");renderClarifyStep();
}
function renderClarifyStep(){
 var qs=clarifyQuestions(pendingProc);
 var body=$("clarifyBody");
 if(clarifyStep>=qs.length){finishClarify(qs);return;}
 var q=qs[clarifyStep];
 $("clarifyProgress").textContent="Question "+(clarifyStep+1)+" of "+qs.length+" — only what is needed. You can skip anything. Pathfinder never asks for Aadhaar numbers, bank details, OTPs or passwords.";
 var inner='<div class="field"><label for="cq">'+esc(q.label)+(q.hi?' <span class="hi">'+esc(q.hi)+'</span>':"")+'</label>';
 if(q.type==="state"){inner+='<select id="cq"><option value="">Select your state</option>'+STATES.map(function(s){return '<option value="'+esc(s)+'"'+(prefs.state===s?" selected":"")+'>'+esc(s)+'</option>';}).join("")+'</select>';}
 else if(q.type==="text"){inner+='<input type="text" id="cq" placeholder="'+esc(q.placeholder||"")+'" autocomplete="off" />';}
 else{inner+='<div class="seg" id="cqSeg">'+q.options.map(function(o){return '<button type="button" class="chip" data-opt="'+esc(o)+'">'+esc(o)+'</button>';}).join("")+'</div>';}
 inner+='</div><div class="actions-row"><button type="button" class="btn" id="cqNext">Next →</button><button type="button" class="btn btn-ghost" id="cqSkip">Skip</button></div>';
 body.innerHTML=inner;
 var chosen="";
 if(q.type==="choice"){var seg=body.querySelectorAll("button[data-opt]");for(var i=0;i<seg.length;i++)seg[i].addEventListener("click",function(){for(var j=0;j<seg.length;j++)seg[j].classList.remove("on");this.classList.add("on");chosen=this.getAttribute("data-opt");});}
 $("cqSkip").addEventListener("click",function(){clarifyAnswers[q.key]="";clarifyStep++;renderClarifyStep();});
 $("cqNext").addEventListener("click",function(){
  var v=q.type==="choice"?chosen:($("cq")?$("cq").value.trim():"");
  clarifyAnswers[q.key]=v;clarifyStep++;renderClarifyStep();
 });
}
function finishClarify(qs){
 var entry;
 if(pendingProc){
  entry={id:uid(),procId:pendingProc.id,customTitle:"",query:pendingQuery,state:clarifyAnswers.state||"",district:clarifyAnswers.district||"",status:clarifyAnswers.status||"",income:clarifyAnswers.income||"",applied:clarifyAnswers.applied||"",deadline:"",deadlineSource:"",reminder:"",doneSteps:[],docStatus:{},notes:"",created:Date.now(),updated:Date.now(),activity:[]};
  if(pendingProc.deadline&&pendingProc.id==="govt-job")entry.deadlineSource="Official notification of the exam (see roadmap)";
 }else{
  entry={id:uid(),procId:"",customTitle:pendingCustom.title,query:pendingCustom.query,state:clarifyAnswers.state||"",district:clarifyAnswers.district||"",status:clarifyAnswers.status||"",income:clarifyAnswers.income||"",applied:clarifyAnswers.applied||"",deadline:"",deadlineSource:"",reminder:"",doneSteps:[],docStatus:{},notes:"",created:Date.now(),updated:Date.now(),activity:[]};
 }
 logActivity(entry,"Roadmap created");
 saved.unshift(entry);persist();
 processingThen(function(){openRoadmap(entry);$("successBanner").classList.add("show");});
}
/* ================= EXPLORE ================= */
var exploreCat="";
function fillStateSelects(){
 var opts='<option value="">Select your state</option>'+STATES.map(function(s){return '<option value="'+esc(s)+'">'+esc(s)+'</option>';}).join("");
 $("setState").innerHTML=opts;
 $("exploreState").innerHTML='<option value="">All India / any state</option>'+STATES.map(function(s){return '<option value="'+esc(s)+'">'+esc(s)+'</option>';}).join("");
}
function procCardHtml(p){
 return '<div class="result-card"><b>'+esc(p.title)+'</b> <span class="verified">'+CHECK+' Verified · Last verified '+esc(p.updated||VERIFIED_DATE)+'</span><p class="note" style="margin:4px 0">'+esc(p.portal)+' · '+esc(catName(p.cat))+' · '+esc(p.dept)+'</p><p class="note" style="margin:4px 0">'+esc(p.fee)+'</p><div class="actions-row"><button type="button" class="btn btn-small" data-start="'+p.id+'">Start roadmap →</button><a class="btn btn-ghost btn-small" href="'+esc(p.officialUrl)+'" target="_blank" rel="noopener">Official site ↗</a></div></div>';
}
function wireStart(container){var b=container.querySelectorAll("button[data-start]");for(var i=0;i<b.length;i++)b[i].addEventListener("click",function(){startClarify(procById(this.getAttribute("data-start")),"");});}
function renderExplore(){
 $("exploreCats").innerHTML='<button type="button" class="chip'+(exploreCat===""?" on":"")+'" data-ec="">All</button>'+CATS.map(function(c){return '<button type="button" class="chip'+(exploreCat===c.id?" on":"")+'" data-ec="'+c.id+'">'+esc(c.name)+'</button>';}).join("");
 var chips=$("exploreCats").querySelectorAll("button");
 for(var i=0;i<chips.length;i++)chips[i].addEventListener("click",function(){exploreCat=this.getAttribute("data-ec");renderExplore();});
 var q=correctQueryText(($("exploreSearch").value||"").toLowerCase()),st=$("exploreState").value;
 var qtoks=q.split(/\s+/).filter(function(x){return x.length>=3;});
 var list=PROCEDURES.filter(function(p){
  if(exploreCat&&p.cat!==exploreCat)return false;
  if(st&&p.state&&p.state!==st)return false;
  if(q){var hay=(p.title+" "+p.portal+" "+p.dept+" "+p.keywords.join(" ")).toLowerCase();if(hay.indexOf(q)<0&&!qtoks.some(function(tk){return hay.indexOf(tk)>=0;}))return false;}
  return true;
 });
 $("explorePopular").innerHTML=PROCEDURES.slice(0,4).map(procCardHtml).join("");wireStart($("explorePopular"));
 $("exploreListTitle").textContent=exploreCat?catName(exploreCat):"All procedures";
 $("exploreList").innerHTML=list.length?list.map(procCardHtml).join(""):'<div class="empty"><p style="margin:0"><b>No verified procedure matches.</b><br>Try different words — or describe it on the Dashboard and Pathfinder will build an honest general roadmap.</p></div>';
 wireStart($("exploreList"));
}
function openExplore(cat){exploreCat=cat||"";showView("explore");renderExplore();}

/* ================= ROADMAP ================= */
var current=null;
function statePortalFor(entry){var p=procOf(entry);if(!p||!p.statePortals||!entry.state)return null;for(var i=0;i<p.statePortals.length;i++)if(p.statePortals[i].state===entry.state)return p.statePortals[i];return null;}
function personalNote(entry){
 var p=procOf(entry),notes=[];
 var sp=statePortalFor(entry);
 if(sp)notes.push("For "+esc(entry.state)+", your portal is <b>"+esc(sp.label)+"</b> — <a href=\""+esc(sp.url)+"\" target=\"_blank\" rel=\"noopener\">"+esc(sp.url.replace("https://",""))+" ↗</a>");
 if(p&&p.id==="scholarship"&&entry.status==="Working")notes.push("Most NSP schemes are for students in regular courses — read your scheme's eligibility very carefully.");
 if(p&&p.id==="scholarship"&&entry.status==="Student")notes.push("As a student, keep your bonafide certificate and current fee receipt ready — this roadmap needs both.");
 if(p&&p.state&&entry.state!==p.state)notes.push("Note: "+esc(p.title)+" is specific to "+esc(p.state)+". Your state ("+esc(entry.state)+") may run a similar scheme under a different name — check your state portal, or search Pathfinder with your state + need.");
 if(p&&p.id==="domicile"&&entry.state&&!sp)notes.push("For "+esc(entry.state)+", start from ServicePlus (serviceonline.gov.in) or your state e-District portal and choose the domicile service.");
 if(entry.applied==="Yes — it was rejected")notes.push("You said a previous application was rejected. See the <b>Something went wrong</b> section below — choose “Application rejected” for your exact next steps.");
 if(entry.income)notes.push("Income range you shared: "+esc(entry.income)+" — use it only to match scheme eligibility; Pathfinder never stores it anywhere but this device.");
 return notes.length?'<div class="warnbox" style="margin-bottom:14px"><b>For you:</b><br>'+notes.join("<br>")+'</div>':"";
}
function openRoadmap(entry){current=entry;renderRoadmap();showView("roadmap");}
function docKindLabel(k){return k==="req"?"Required":k==="opt"?"Optional":"Alternative";}
function renderRoadmap(){
 var entry=current;if(!entry)return;
 var p=procOf(entry),steps=stepsOf(entry),docs=docsOf(entry);
 var openStuck={};var old=document.querySelectorAll("#roadmapContent .stuckbox.show");for(var ob=0;ob<old.length;ob++)openStuck[old[ob].id]=1;
 var pct=progressOf(entry),curIdx=currentStepIdx(entry);
 var docsCollected=0;docs.forEach(function(d,i){var st=entry.docStatus[i];if(st==="have"||st==="uploaded")docsCollected++;});
 var dlHtml="";
 if(entry.deadline){var dl=daysLeft(entry.deadline);var dlTxt=dl===null?"":(dl>0?dl+" day"+(dl===1?"":"s")+" left":dl===0?"Today is your deadline day":Math.abs(dl)+" day"+(Math.abs(dl)===1?"":"s")+" past your date");dlHtml='<p class="kv"><span class="lbl">Your deadline:</span> '+esc(fmtDate(entry.deadline))+(dlTxt?' — <b>'+esc(dlTxt)+'</b>':"")+'<br><span class="small">Source: '+esc(entry.deadlineSource||"date you set")+'</span></p>';}
 var docsHtml=docs.length?docs.map(function(d,i){
   var st=entry.docStatus[i]||"";
   return '<div class="docrow"><div class="dinfo"><b>'+esc(d.n)+'</b><span class="dtag'+(d.k==="req"?" req":"")+'">'+docKindLabel(d.k)+'</span>'+(d.sub?'<small>'+esc(d.sub)+'</small>':"")+(d.fmt?'<small>Format: '+esc(d.fmt)+'</small>':"")+'<br><button type="button" class="linkbtn" data-nodoc="'+esc(d.help||"")+'" data-docname="'+esc(d.n)+'">I don\u2019t have this</button></div>'
   +'<select data-docstatus="'+i+'" aria-label="Status of '+esc(d.n)+'"><option value=""'+(st===""?" selected":"")+'>Not marked</option><option value="have"'+(st==="have"?" selected":"")+'>Available</option><option value="need"'+(st==="need"?" selected":"")+'>Need to obtain</option><option value="uploaded"'+(st==="uploaded"?" selected":"")+'>Uploaded</option><option value="na"'+(st==="na"?" selected":"")+'>Not applicable</option></select></div>';
 }).join(""):'<p class="note">No fixed document list — the official page for your exact case lists what is needed. See Step 2 of this roadmap.</p>';
 var stepsHtml=steps.map(function(s,i){
   var done=entry.doneSteps[i],isCur=i===curIdx;
   var url=p?p.officialUrl:"https://www.india.gov.in";
   if(i===0){var sp=statePortalFor(entry);if(sp)url=sp.url;}
   return '<div class="step'+(done?" done":"")+(isCur?" current":"")+'"><div class="stepnum">'+(done?CHECK:(i+1))+'</div><div class="stepbody">'
   +'<h3>'+esc(s.t)+(isCur?' <span class="pill">You are here</span>':"")+'</h3>'
   +'<p class="kv"><span class="lbl">What:</span> '+esc(s.w)+'</p>'
   +'<p class="kv"><span class="lbl">Why:</span> '+esc(s.y)+'</p>'
   +'<p class="kv"><span class="lbl">Where:</span> '+esc(s.wh)+' — <a class="extlink" href="'+esc(url)+'" target="_blank" rel="noopener">Open official site ↗</a></p>'
   +(s.d?'<p class="kv"><span class="lbl">Documents for this step:</span> '+esc(s.d)+'</p>':"")
   +(s.tap?'<p class="kv"><span class="lbl">Button to tap:</span> '+esc(s.tap)+'</p>':"")
   +(s.e&&s.e!=="—"?'<p class="kv"><span class="lbl">What to enter:</span> '+esc(s.e)+'</p>':"")
   +'<p class="kv"><span class="lbl">What happens next:</span> '+esc(s.n)+'</p>'
   +'<div class="mistake"><b>If it goes wrong:</b> '+esc(s.wr)+'</div>'
   +'<div class="step-actions"><button type="button" class="btn '+(done?"btn-ghost":"")+' btn-small" data-done="'+i+'">'+(done?"Done — tap to reopen":"Mark step complete")+'</button></div>'
   +'</div></div>';
 }).join("");
 var routesHtml=p?'<div class="route-grid">'
  +'<div class="route-card"><b>Online (official portal)</b>Who: anyone with a phone/internet and the documents.<br>Needs: '+esc(p.officialLabel)+' account + documents.<br>Pros: fastest, trackable, no travel.<br>Cons: needs internet and digital copies.</div>'
  +'<div class="route-card"><b>Offline (office)</b>Who: anyone who prefers in-person help.<br>Needs: originals + photocopies.<br>Pros: staff can check documents on the spot.<br>Cons: travel, queues, office hours.</div>'
  +'<div class="route-card"><b>CSC / service centre</b>Who: anyone without internet or a printer/scanner.<br>Needs: your documents; CSCs may charge a small service fee — ask first and take a receipt.<br>Pros: assisted form filling.<br>Cons: still verify everything is submitted on the official portal and keep the acknowledgement yourself.</div>'
  +'</div>':'<div class="route-grid"><div class="route-card"><b>Online</b>Via the official portal you find in Step 1.</div><div class="route-card"><b>Offline</b>At the department office named on the official site.</div><div class="route-card"><b>CSC</b>Assisted application — keep the acknowledgement yourself.</div></div>';
 var head=p
  ?'<span class="verified">'+CHECK+' Verified procedure · Last verified: '+esc(p.updated||VERIFIED_DATE)+'</span><h1 style="margin-top:12px">'+esc(p.title)+'<span class="hi">'+esc(p.titleHi||"")+'</span></h1>'
   +'<p class="kv"><span class="lbl">Official portal:</span> '+esc(p.portal)+' — <a class="extlink" href="'+esc(p.officialUrl)+'" target="_blank" rel="noopener">'+esc(p.officialLabel)+' ↗</a></p>'
   +'<p class="kv"><span class="lbl">Department:</span> '+esc(p.dept)+' · <span class="lbl">Category:</span> '+esc(catName(p.cat))+'</p>'
   +'<p class="kv"><span class="lbl">Fee:</span> '+esc(p.fee)+'</p>'
   +(p.deadline?'<p class="kv"><span class="lbl">Deadline:</span> '+esc(p.deadline.note)+'</p>':'<p class="kv"><span class="lbl">Deadline:</span> '+esc(p.deadlineNote||"No fixed deadline.")+'</p>')
   +'<p class="kv"><span class="lbl">Helpline:</span> '+esc(p.helpline)+'</p>'
  :'<span class="pill pill-amber">Not yet verified — check the official site</span><h1 style="margin-top:12px">'+esc(entry.customTitle)+'</h1>'
   +'<div class="unverified"><b>Honest note:</b> Pathfinder has not verified this exact procedure against an official source yet, so this is a general guide — no invented links, fees, deadlines or addresses. Verify everything on the official portal, starting from <a href="https://www.india.gov.in" target="_blank" rel="noopener">india.gov.in ↗</a>.</div>';
 $("roadmapContent").innerHTML=
  '<div class="card">'+head
  +(entry.state||entry.status||entry.district?'<p class="kv"><span class="lbl">Your details:</span> '+esc([entry.state,entry.district,entry.status].filter(Boolean).join(" · "))+'</p>':"")
  +dlHtml
  +'<h3 style="margin-top:14px">Your progress</h3>'
  +'<div class="progress-wrap"><div class="progress-bar" style="width:'+pct+'%"></div></div>'
  +'<p class="note" style="margin:0">'+pct+'% complete · Steps: '+entry.doneSteps.filter(Boolean).length+' of '+steps.length+' done · Current step: '+(curIdx<steps.length?("Step "+(curIdx+1)+" — "+esc(steps[curIdx].t)):"All steps done")+' · Documents collected: '+docsCollected+' of '+docs.length+' · Next action: '+(curIdx<steps.length?esc(steps[curIdx].t):"Review and finish")+'</p>'
  +'<div class="field" style="margin-top:12px"><label for="rmReminder">Remind me on (your own reminder — Pathfinder never invents deadlines)</label><input type="date" id="rmReminder" value="'+esc(entry.reminder||"")+'"></div>'
  +'<div class="field"><label for="rmDeadline">My deadline (only if an official notification gives one)</label><input type="date" id="rmDeadline" value="'+esc(entry.deadline||"")+'"><p class="note" style="margin:6px 0 0">Source to note: use the official notification / portal for this procedure.</p></div>'
  +'</div>'
  +personalNote(entry)
  +'<div class="warnbox" style="margin-bottom:16px"><b>Before you submit:</b> '+esc(RULES_NOTE)+'</div>'
  +(p&&p.extraNote?'<div class="warnbox" style="margin-bottom:16px"><b>Important:</b> '+esc(p.extraNote)+'</div>':"")
  +'<div class="card"><h2>Document checklist · दस्तावेज़ सूची</h2><p class="note" style="margin-top:0">Set each document\u2019s status. Tick self-attested copies where the portal asks, carry originals for office visits, and keep formats as stated. Missing one? Tap \u201CI don\u2019t have this\u201D.</p>'+docsHtml+'</div>'
  +'<div class="card"><h2>Your steps · आपके कदम</h2>'+stepsHtml+'</div>'
  +'<div class="card"><h2>Alternative routes</h2>'+routesHtml+'</div>'
  +'<div class="card"><h2>Something went wrong?</h2><p class="note" style="margin-top:0">Pick your problem — the fix is written for <b>'+esc(p?p.title:entry.customTitle)+'</b>, not a generic answer.</p><div class="seg" id="troubleSeg">'
  +["Website not opening","OTP not received","Application rejected","Document missing","Payment failed","Server error","Pending for a long time","Upload failed","Office not found"].map(function(x){return '<button type="button" class="chip" data-trouble="'+esc(x)+'">'+esc(x)+'</button>';}).join("")
  +'</div><div class="stuckbox" id="troubleBox"></div></div>'
  +'<div class="card"><h2>Ask about this roadmap</h2><p class="note" style="margin-top:0">The assistant knows your current procedure and progress. Try: “What does this step mean?”, “What if I don\u2019t have this document?”, “My application was rejected”, “Explain simpler”, “Translate”.</p><div class="chatlog" id="chatLog"><div class="msg bot">Namaste! Ask me anything about <b>'+esc(p?p.title:entry.customTitle)+'</b>. You are at Step '+(curIdx<steps.length?(curIdx+1):steps.length)+' of '+steps.length+' ('+pct+'% complete).</div></div><form id="chatForm" style="margin-top:10px"><div class="goalrow"><input type="text" id="chatInput" placeholder="Ask about this roadmap…" autocomplete="off" /><button class="btn" type="submit">Ask</button></div></form></div>'
  +'<div class="card"><h2>Application assistance — drafts</h2><p class="note" style="margin-top:0">Prepare a draft here, edit it, copy or download it. Pathfinder never submits anything for you — you submit it yourself on the official route.</p><div class="field"><label for="draftType">Draft type</label><select id="draftType"><option value="complaint">Complaint letter</option><option value="appeal">Appeal after rejection</option><option value="application">Application / request letter</option><option value="email">Email to the department</option><option value="affidavit">Self-declaration / affidavit draft</option></select></div><div class="field"><label for="draftName">Your name</label><input type="text" id="draftName" placeholder="Your full name" autocomplete="off" /></div><div class="field"><label for="draftRef">Application / reference number (if any)</label><input type="text" id="draftRef" placeholder="e.g. acknowledgement number" autocomplete="off" /></div><div class="field"><label for="draftBody">Your draft (editable)</label><textarea id="draftBody" rows="9"></textarea></div><div class="actions-row"><button type="button" class="btn btn-ghost" id="draftGen">Generate draft</button><button type="button" class="btn btn-ghost" id="draftCopy">Copy draft</button><button type="button" class="btn btn-ghost" id="draftDl">Download .txt</button></div><p class="note">Form fields explained: most forms ask for name exactly as on Aadhaar, date of birth as on your DOB proof, your current address as on address proof, and the acknowledgement number from your submission — copy each from the document itself, never from memory.</p></div>'
  +'<div class="card"><h2>My notes &amp; saved links</h2><div class="field"><label for="rmNotes">Personal notes (autosaved on this device)</label><textarea id="rmNotes" rows="4" placeholder="e.g. Submitted on 12 Dec, acknowledgement no. … / office visit on Friday">'+esc(entry.notes||"")+'</textarea></div><div class="field"><label for="rmLink">Save a useful link</label><div class="goalrow"><input type="text" id="rmLink" placeholder="https://…" /><button type="button" class="btn btn-ghost" id="rmLinkAdd">Add link</button></div></div><div id="rmLinks">'+(entry.links||[]).map(function(l,i){return '<p class="kv"><a href="'+esc(l)+'" target="_blank" rel="noopener">'+esc(l)+' ↗</a> <button type="button" class="linkbtn" data-dellink="'+i+'">Remove</button></p>';}).join("")+'</div></div>'
  +'<div class="card"><h2>Finish</h2><div class="actions-row"><button type="button" class="btn" id="copyBtn">Copy roadmap as text</button><button type="button" class="btn btn-ghost" id="printBtn">Export / Save as PDF</button><button type="button" class="btn btn-danger-ghost" id="deleteBtn">Delete this roadmap</button></div></div>';
 wireRoadmap(entry,p,steps);
 $("printSheet").innerHTML=buildPrintHtml(entry);
}
function wireRoadmap(entry,p,steps){
 $("rmReminder").addEventListener("change",function(){entry.reminder=this.value||"";logActivity(entry,this.value?"Reminder set for "+fmtDate(this.value):"Reminder cleared");persist();renderSavedLists();toast(this.value?"Reminder set: "+fmtDate(this.value):"Reminder cleared");});
 $("rmDeadline").addEventListener("change",function(){entry.deadline=this.value||"";entry.deadlineSource=this.value?"Date you set — verify against the official notification":"";logActivity(entry,this.value?"Deadline set: "+fmtDate(this.value):"Deadline cleared");persist();renderRoadmap();renderSavedLists();});
 var ds=$("roadmapContent").querySelectorAll("select[data-docstatus]");
 for(var i=0;i<ds.length;i++)ds[i].addEventListener("change",function(){var di=this.getAttribute("data-docstatus");entry.docStatus[di]=this.value;logActivity(entry,"Document status updated");persist();renderRoadmap();renderSavedLists();});
 var nd=$("roadmapContent").querySelectorAll("button[data-nodoc]");
 for(var j=0;j<nd.length;j++)nd[j].addEventListener("click",function(){openDocHelp(this.getAttribute("data-nodoc"),this.getAttribute("data-docname"));});
 var dn=$("roadmapContent").querySelectorAll("button[data-done]");
 for(var m=0;m<dn.length;m++)dn[m].addEventListener("click",function(){var idx=Number(this.getAttribute("data-done"));entry.doneSteps[idx]=!entry.doneSteps[idx];logActivity(entry,(entry.doneSteps[idx]?"Completed step ":"Reopened step ")+(idx+1));persist();renderRoadmap();renderSavedLists();var db=$("roadmapContent").querySelector('button[data-done="'+idx+'"]');if(db)db.focus({preventScroll:true});});
 var tb=$("roadmapContent").querySelectorAll("button[data-trouble]");
 for(var t=0;t<tb.length;t++)tb[t].addEventListener("click",function(){showTrouble(entry,p,this.getAttribute("data-trouble"));});
 $("chatForm").addEventListener("submit",function(ev){ev.preventDefault();askAssistant(entry,p);});
 $("draftGen").addEventListener("click",function(){genDraft(entry,p);});
 $("draftCopy").addEventListener("click",function(){copyText($("draftBody").value,"Draft copied");});
 $("draftDl").addEventListener("click",function(){downloadText("pathfinder-draft.txt",$("draftBody").value);});
 $("rmNotes").addEventListener("input",function(){entry.notes=this.value;entry.updated=Date.now();persist();});
 $("rmLinkAdd").addEventListener("click",function(){var v=$("rmLink").value.trim();if(!v)return;if(v.indexOf("http")!==0){toast("Paste a full link starting with https://");return;}entry.links=entry.links||[];entry.links.push(v);logActivity(entry,"Saved a link");persist();renderRoadmap();});
 var dl2=$("roadmapContent").querySelectorAll("button[data-dellink]");
 for(var z=0;z<dl2.length;z++)dl2[z].addEventListener("click",function(){entry.links.splice(Number(this.getAttribute("data-dellink")),1);persist();renderRoadmap();});
 $("copyBtn").addEventListener("click",function(){copyText(roadmapText(entry),"Roadmap copied as text");});
 $("printBtn").addEventListener("click",function(){$("exportText").textContent=roadmapText(entry);$("exportModal").classList.add("show");});
 $("deleteBtn").addEventListener("click",function(){saved=saved.filter(function(e){return e.id!==entry.id;});persist();current=null;$("printSheet").innerHTML="";$("roadmapContent").innerHTML="";renderSavedLists();showView("home");toast("Roadmap deleted");});
 genDraft(entry,p);
}
/* ================= TROUBLESHOOTING ================= */
function showTrouble(entry,p,issue){
 var portal=p?p.officialLabel:"the official portal",help=p?p.helpline:"the department helpline on the official site",title=p?p.title:entry.customTitle;
 var map={
 "Website not opening":"1) Check the address is exactly "+portal+" — look-alike sites fail or steal data. 2) Try again after some time; government portals slow down near last dates. 3) Try a different browser or mobile data instead of Wi-Fi. 4) If it stays down, use the offline/CSC route in Alternative routes above — your application does not have to wait for the website.",
 "OTP not received":"1) Confirm the mobile number is the one linked to the document (for Aadhaar-based OTP, the Aadhaar-registered mobile — it cannot be changed online). 2) Wait 2–3 minutes and use Resend once; repeated requests can lock it briefly. 3) Check network/signal and that DND is not blocking the sender. 4) Still nothing? For "+title+", contact: "+help+".",
 "Application rejected":"1) Open the status on "+portal+" and read the exact rejection reason — write it down. 2) Most reasons are fixable defects (document, spelling, eligibility proof): if a correction window is open, fix exactly that point and re-submit today. 3) If not, use the Appeal draft in Application assistance below and follow the Appeal roadmap steps. 4) Keep your acknowledgement number in every communication.",
 "Document missing":"1) Open the Document checklist above and tap “I don\u2019t have this” next to the missing document — it shows how to get it or its accepted alternative. 2) Check DigiLocker (digilocker.gov.in) — many certificates are available there free as valid digital copies. 3) Do not submit without a required document; the application will be returned.",
 "Payment failed":"1) Do NOT pay again immediately — first check on "+portal+" whether the payment status updated (it often settles within hours) and check your bank for a debit. 2) If money was debited but status shows unpaid, save the bank reference and raise it through the portal's payment/grievance option or "+help+". 3) Never pay through a link sent by message/call — pay only inside "+portal+".",
 "Server error":"1) Note the exact error and time, and screenshot it. 2) Retry after 15–30 minutes; avoid the last-date rush hours. 3) Clear the browser cache or try another browser/device. 4) If it persists for a day, report it via "+help+" with your screenshot, and use the CSC/offline route meanwhile.",
 "Pending for a long time":"1) Track the status on "+portal+" — note the current stage and the time the department itself states for it. 2) If it is well beyond that time, visit/call the office with your acknowledgement number. 3) Still stuck? Lodge a grievance on CPGRAMS (pgportal.gov.in) naming the department and your reference number — Pathfinder's Status Check roadmap walks you through it.",
 "Upload failed":"1) Check the file format and size the portal demands (commonly JPG/PDF within a stated KB/MB limit) — resize or re-scan accordingly. 2) Scan in daylight, all four corners visible, text readable when zoomed. 3) Rename the file with simple letters/numbers (no spaces or special characters). 4) Retry on a stable connection; large files fail on weak data.",
 "Office not found":"1) The correct office is the one named on "+portal+" or your official acknowledgement — not the nearest government building. 2) For district services, it is usually your district/tehsil/block office for your area of residence. 3) Confirm via "+help+" before travelling, and carry originals + the acknowledgement."
 };
 var box=$("troubleBox");box.innerHTML="<b>"+esc(issue)+" — for "+esc(title)+":</b><br>"+esc(map[issue]||"");box.classList.add("show");
 logActivity(entry,"Troubleshooting: "+issue);persist();
}
/* ================= ASSISTANT (contextual, rule-based; optional live AI) ================= */
function assistantAnswer(entry,p,qRaw){
 var q=" "+qRaw.toLowerCase()+" ",steps=stepsOf(entry),idx=currentStepIdx(entry),title=p?p.title:entry.customTitle;
 var docNames=docsOf(entry).map(function(d){return d.n;}).join(", ");
 if(/reject|bati|বাতিল|अस्वीकृत/.test(q))return "For a rejection in "+title+": first read the exact reason on the official status page. If a correction window is open, fix exactly that point and re-submit. Otherwise use the Appeal draft below and the 'Application rejected' option in Something went wrong. Keep your acknowledgement number in every message.";
 if(/don'?t have|nahi hai|missing|no document|নেই|नहीं है/.test(q))return "Your checklist for "+title+" is: "+(docNames||"as listed on the official page")+". Tap “I don\u2019t have this” next to any document in the checklist — it explains how to get it, its duplicate, or an accepted alternative. Also check DigiLocker first; many documents are there free.";
 if(/simpler|simple|easy|সহজ|सरल|samjhao/.test(q))return "In very simple words: "+(idx<steps.length?("Your next step is: "+steps[idx].t+". "+steps[idx].w):"You have finished all the steps. Check your status on the official portal and keep your acknowledgement safe.");
 if(/translate|hindi|bengali|বাংলা|हिंदी|অনুবাদ/.test(q))return "You can switch the app language in Settings (top-right profile button): English, हिन्दी, বাংলা and Hinglish are available for the main screens. Your roadmap's official terms stay in English because the official portal uses them — but ask me “simpler” any time and I will explain in plain words.";
 if(/otp/.test(q))return "OTP problems: the OTP goes only to the mobile linked to that document (for Aadhaar, the registered mobile — it cannot be changed online; visit an Aadhaar Seva Kendra). Wait 2–3 minutes, resend once, and check signal. See 'OTP not received' in Something went wrong for the full fix.";
 if(/pay|payment|fee|fees|पैसा|টাকা/.test(q))return p?("Fees for "+title+": "+p.fee+" Pay only inside "+p.officialLabel+" — never via a link someone sends you."):"Pathfinder has not verified a fee for this — the official page you find in Step 1 states it. Pay only inside the official portal.";
 if(/online|offline|बिना|without going|ghar baithe/.test(q))return "See Alternative routes on this roadmap: online via the official portal, offline at the office, or assisted at a CSC. Each route lists who it suits, what it needs, and its pros and cons.";
 if(/status|pending|track|কতদিন|कब/.test(q))return "Track on the same official portal with your acknowledgement/reference number. If it stays stuck beyond the department's stated time, escalate via CPGRAMS (pgportal.gov.in) — the 'Pending for a long time' fix above has the steps.";
 if(/step mean|matlab|মানে|meaning|explain.*step|this step/.test(q)||true)return (idx<steps.length?("Step "+(idx+1)+" — "+steps[idx].t+": "+steps[idx].w+" Why it matters: "+steps[idx].y+" What happens next: "+steps[idx].n):"All steps are complete. Your remaining task is to track the status on the official portal and keep your acknowledgement/reference number safe.");
}
function askAssistant(entry,p){
 var inp=$("chatInput"),q=inp.value.trim();if(!q)return;inp.value="";
 var log=$("chatLog");
 log.innerHTML+='<div class="msg user">'+esc(q)+'</div>';
 var ans=assistantAnswer(entry,p,q);
 if(prefs.aiProvider&&prefs.aiKey){
  log.innerHTML+='<div class="msg bot" id="aiPending">Live AI ('+esc(prefs.aiProvider)+') is thinking…</div>';
  liveAiAsk(prefs,("User is following this roadmap: "+(p?p.title:entry.customTitle)+". Progress: "+progressOf(entry)+"%. Question: "+q+" Answer briefly and simply, using only the roadmap context; if unsure, say to check the official portal."),function(text){
   var el=$("aiPending");if(el)el.innerHTML=esc(text||ans);
  },function(){var el=$("aiPending");if(el)el.innerHTML=esc(ans)+'<br><span class="small">(Live AI did not respond — built-in answer shown.)</span>';});
 }else{
  log.innerHTML+='<div class="msg bot">'+esc(ans)+'</div>';
 }
 log.scrollTop=log.scrollHeight;
}
function liveAiAsk(pf,prompt,onOk,onErr){
 try{
  if(pf.aiProvider==="groq"){
   fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+pf.aiKey},body:JSON.stringify({model:"llama-3.3-70b-versatile",messages:[{role:"user",content:prompt}],max_tokens:300})})
   .then(function(r){return r.json();}).then(function(j){var t=j&&j.choices&&j.choices[0]&&j.choices[0].message?j.choices[0].message.content:"";if(t)onOk(t);else onErr();}).catch(function(){onErr();});
  }else if(pf.aiProvider==="gemini"){
   fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":pf.aiKey},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})})
   .then(function(r){return r.json();}).then(function(j){var t=j&&j.candidates&&j.candidates[0]&&j.candidates[0].content?j.candidates[0].content.parts.map(function(x){return x.text||"";}).join(""):"";if(t)onOk(t);else onErr();}).catch(function(){onErr();});
  }else onErr();
 }catch(e){onErr();}
}
/* ================= DRAFTS ================= */
function genDraft(entry,p){
 var type=$("draftType").value,name=$("draftName").value.trim()||"[Your full name]",ref=$("draftRef").value.trim()||"[Application / acknowledgement number]",title=p?p.title:entry.customTitle,dept=p?p.dept:"[Department name]",today=new Date().toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"});
 var body="";
 if(type==="complaint")body="To,\nThe Officer-in-Charge,\n"+dept+"\n\nSubject: Complaint regarding "+title+"\n\nRespected Sir/Madam,\n\nI, "+name+", wish to bring the following matter to your notice regarding "+title+". My application/reference number is "+ref+".\n\n[Describe the problem in 3–4 lines: what happened, on which date, and what you have already tried.]\n\nI request you to kindly look into the matter and resolve it at the earliest. I have attached copies of the relevant documents for your reference.\n\nThank you.\n\nYours faithfully,\n"+name+"\n[Mobile number]\nDate: "+today;
 else if(type==="appeal")body="To,\nThe Appellate / Reviewing Authority,\n"+dept+"\n\nSubject: Appeal for reconsideration — "+title+"\n\nRespected Sir/Madam,\n\nI, "+name+", had applied for "+title+". My application/reference number is "+ref+". My application was rejected for the following reason: [copy the exact rejection reason].\n\nI respectfully submit that the reason is answered as follows: [state the fact and the document attached that proves it — e.g. corrected document, valid certificate]. A copy of the supporting document is attached.\n\nI request you to kindly reconsider my application.\n\nYours faithfully,\n"+name+"\n[Mobile number]\nDate: "+today;
 else if(type==="email")body="Subject: Request regarding "+title+" — Ref: "+ref+"\n\nDear Sir/Madam,\n\nI am "+name+". This is regarding "+title+" (reference: "+ref+").\n\n[Write your request in 2–3 clear lines.]\n\nKindly guide me on the next step. Thank you for your time.\n\nRegards,\n"+name+"\n[Mobile number]";
 else if(type==="affidavit")body="SELF-DECLARATION\n\nI, "+name+", do hereby solemnly declare that:\n\n1. The information given by me in connection with "+title+" (Ref: "+ref+") is true to the best of my knowledge and belief.\n2. [Add the specific fact you are declaring — e.g. family income, residence, or that a document was lost.]\n3. If any information is found incorrect, I understand my application may be rejected.\n\nPlace: [Place]\nDate: "+today+"\n\nSignature: "+name+"\n\nNote: Some offices require declarations on stamp paper / notarised affidavits — ask the office which form it accepts before printing.";
 else body="To,\nThe Concerned Officer,\n"+dept+"\n\nSubject: Request for "+title+"\n\nRespected Sir/Madam,\n\nI, "+name+", request your kind assistance regarding "+title+". My reference number (if any) is "+ref+".\n\n[State your request in 2–3 lines.]\n\nI shall be grateful for your guidance on the procedure and documents required.\n\nYours faithfully,\n"+name+"\n[Mobile number]\nDate: "+today;
 $("draftBody").value=body;
}
/* ================= COPY / PRINT ================= */
function copyText(text,msg){
 function done(){toast(msg||"Copied");}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallbackCopy(text);done();});}
 else{fallbackCopy(text);done();}
}
function fallbackCopy(text){var ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}document.body.removeChild(ta);}
function downloadText(filename,text){var blob=new Blob([text],{type:"text/plain"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},400);}
function roadmapText(entry){
 var p=procOf(entry),steps=stepsOf(entry),docs=docsOf(entry),lines=[];
 lines.push("PATHFINDER ROADMAP — "+(p?p.title:entry.customTitle));
 if(p){lines.push("Official portal: "+p.portal+" ("+p.officialUrl+")");lines.push("Verified · Last verified: "+(p.updated||VERIFIED_DATE)+" · Fee: "+p.fee);if(p.helpline)lines.push("Helpline: "+p.helpline);}
 else lines.push("NOT YET VERIFIED — general guide. Verify on the official portal via india.gov.in.");
 lines.push("Progress: "+progressOf(entry)+"%");
 if(docs.length){lines.push("");lines.push("DOCUMENT CHECKLIST");docs.forEach(function(d,i){var st=entry.docStatus[i]||"not marked";lines.push("- ["+st+"] "+d.n+(d.sub?" — "+d.sub:"")+" ("+docKindLabel(d.k)+")");});}
 lines.push("");lines.push("STEPS");
 steps.forEach(function(s,i){lines.push("");lines.push((entry.doneSteps[i]?"[DONE] ":"")+"Step "+(i+1)+": "+s.t);lines.push("What: "+s.w);lines.push("Why: "+s.y);lines.push("Where: "+s.wh);if(s.d)lines.push("Documents: "+s.d);if(s.tap)lines.push("Button to tap: "+s.tap);if(s.e&&s.e!=="—")lines.push("What to enter: "+s.e);lines.push("Next: "+s.n);lines.push("If it goes wrong: "+s.wr);});
 if(entry.notes){lines.push("");lines.push("MY NOTES");lines.push(entry.notes);}
 lines.push("");lines.push(RULES_NOTE);
 return lines.join("\n");
}
function buildPrintHtml(entry){
 var p=procOf(entry),steps=stepsOf(entry);
 var h="<h1>"+esc(p?p.title:entry.customTitle)+"</h1><p>"+(p?("Official portal: "+esc(p.portal)+" · Last verified: "+esc(p.updated||VERIFIED_DATE)):"Not yet verified — verify on the official portal.")+"</p><h2>Steps</h2><ol>";
 steps.forEach(function(s){h+="<li><b>"+esc(s.t)+"</b><br>"+esc(s.w)+"<br><i>Where: "+esc(s.wh)+"</i></li>";});
 return h+"</ol><p>"+esc(RULES_NOTE)+"</p>";
}
/* ================= DOC MODAL ================= */
function openDocHelp(key,docName){
 var help=DOC_HELP[key],card=$("docModalCard");
 if(!help){card.innerHTML='<h2>'+esc(docName)+'</h2><p>Check the document list on the official portal for your service — it names exactly which documents are accepted. If you have none of them, visit the issuing office (school, bank, municipal office or tehsil, as applicable) with your Aadhaar and ask for the document or its duplicate. Also check DigiLocker (digilocker.gov.in) — many documents are available there free.</p><button type="button" class="btn btn-block" data-close-doc>Close</button>';}
 else if(help.type==="proc"){var p=procById(help.proc);card.innerHTML='<h2>You need: '+esc(docName)+'</h2><p>'+esc(help.text)+'</p><p><b>Roadmap:</b> '+esc(p.title)+' — official site <a href="'+esc(p.officialUrl)+'" target="_blank" rel="noopener">'+esc(p.officialLabel)+' ↗</a></p><div class="actions-row"><button type="button" class="btn" data-open-proc="'+p.id+'">Open that roadmap →</button><button type="button" class="btn btn-ghost" data-close-doc>Stay here</button></div>';}
 else{card.innerHTML='<h2>'+esc(help.title)+'</h2><p>'+esc(help.text)+'</p><button type="button" class="btn btn-block" data-close-doc>Got it</button>';}
 $("docModal").classList.add("show");
 var cb=card.querySelectorAll("[data-close-doc]");for(var i=0;i<cb.length;i++)cb[i].addEventListener("click",function(){$("docModal").classList.remove("show");});
 var op=card.querySelector("[data-open-proc]");if(op)op.addEventListener("click",function(){$("docModal").classList.remove("show");startClarify(procById(this.getAttribute("data-open-proc")),"");});
}
/* ================= VOICE ================= */
var recognition=null;
function startVoice(inputEl,noteEl,btn){
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){if(noteEl)noteEl.textContent="Voice input is not supported in this browser — please type instead.";return;}
 if(recognition){try{recognition.stop();}catch(e){}recognition=null;btn.classList.remove("listening");return;}
 recognition=new SR();
 var langMap={hi:"hi-IN",bn:"bn-IN",en:"en-IN",hinglish:"hi-IN"};
 recognition.lang=langMap[prefs.lang]||"en-IN";recognition.interimResults=false;
 btn.classList.add("listening");if(noteEl)noteEl.textContent="Listening… speak now. Your words will appear in the box — you can edit them before searching.";
 recognition.onresult=function(ev){var txt="";for(var i=0;i<ev.results.length;i++)txt+=ev.results[i][0].transcript;inputEl.value=txt;if(noteEl)noteEl.textContent="Got it — check the text, edit if needed, then tap Find my solution.";};
 recognition.onend=function(){btn.classList.remove("listening");recognition=null;};
 recognition.onerror=function(){btn.classList.remove("listening");recognition=null;if(noteEl)noteEl.textContent="Voice did not work — please type your goal instead.";};
 try{recognition.start();}catch(e){btn.classList.remove("listening");recognition=null;}
}
/* ================= AUTOCOMPLETE ================= */
function suggestionsFor(q){
 if(!q||q.length<2)return [];
 var ql=correctQueryText(q).toLowerCase(),out=[];
 PROCEDURES.forEach(function(p){if(p.title.toLowerCase().indexOf(ql)>=0||p.keywords.some(function(k){return k.toLowerCase().indexOf(ql)>=0;}))out.push(p.title);});
 recent.forEach(function(r){if(r.toLowerCase().indexOf(ql)>=0&&out.indexOf(r)<0)out.push(r);});
 if(!out.length&&ql.length>=4){PROCEDURES.forEach(function(p){var toks=p.title.toLowerCase().split(/\s+/);for(var i=0;i<toks.length;i++){if(toks[i].length>=4&&editDist(ql,toks[i])<=(toks[i].length>=7?2:1)){out.push(p.title);break;}}});}
 return out.slice(0,6);
}
function wireAutocomplete(inputEl,boxEl,onPick){
 inputEl.addEventListener("input",function(){
  var s=suggestionsFor(inputEl.value.trim());
  if(!s.length){boxEl.classList.remove("show");boxEl.innerHTML="";return;}
  boxEl.innerHTML=s.map(function(x){return '<button type="button" role="option">'+esc(x)+'</button>';}).join("");
  boxEl.classList.add("show");
  var bs=boxEl.querySelectorAll("button");
  for(var i=0;i<bs.length;i++)bs[i].addEventListener("click",function(){inputEl.value=this.textContent;boxEl.classList.remove("show");if(onPick)onPick();});
 });
 inputEl.addEventListener("blur",function(){setTimeout(function(){boxEl.classList.remove("show");},180);});
}
/* ================= I18N APPLY ================= */
function applyLang(){
 var d=I18N[prefs.lang]||I18N.en;
 var els=document.querySelectorAll("[data-i18n]");
 for(var i=0;i<els.length;i++){var k=els[i].getAttribute("data-i18n");if(d[k])els[i].textContent=d[k];}
 var mode=prefs.aiProvider?("Live AI mode: "+prefs.aiProvider+" (your own key) — built-in understanding as backup."):("Built-in understanding is active — no key needed.");
 $("modeNote").textContent=mode;
 $("sideAiMode").innerHTML="<b>AI mode:</b> "+esc(prefs.aiProvider?("Live AI ("+prefs.aiProvider+", your key) + built-in backup."):"Built-in understanding (works fully, no key needed).");
 $("aiModeText").textContent=prefs.aiProvider?("Live AI is ON via your own "+prefs.aiProvider+" key. Built-in understanding still runs first for matching; live AI helps in the roadmap assistant."):"Built-in understanding is active. It works fully with no key. Optionally, paste your own Groq or Gemini key below to enable live AI understanding — the key stays on this device and is never sent anywhere except that provider.";
}
/* ================= SUPABASE SQL ================= */
var SB_SQL="-- Pathfinder tables (run in Supabase SQL Editor)\ncreate table if not exists public.users (id uuid primary key, email text, created_at timestamptz default now());\ncreate table if not exists public.procedures (id text primary key, title text, category text, portal text, official_url text, verified boolean default false, last_verified date, data jsonb);\ncreate table if not exists public.schemes (id text primary key, procedure_id text references public.procedures(id), name text, state text, data jsonb);\ncreate table if not exists public.sources (id bigint generated always as identity primary key, procedure_id text, source_name text, source_url text, verified_on date);\ncreate table if not exists public.roadmaps (id text primary key, user_id uuid, procedure_id text, custom_title text, state text, district text, status text, deadline date, reminder date, notes text, created_at timestamptz default now(), updated_at timestamptz default now());\ncreate table if not exists public.steps (id bigint generated always as identity primary key, roadmap_id text references public.roadmaps(id) on delete cascade, step_index int, title text, done boolean default false);\ncreate table if not exists public.documents (id bigint generated always as identity primary key, roadmap_id text references public.roadmaps(id) on delete cascade, name text, status text);\ncreate table if not exists public.progress (roadmap_id text primary key references public.roadmaps(id) on delete cascade, percent int default 0, updated_at timestamptz default now());\ncreate table if not exists public.notes (id bigint generated always as identity primary key, roadmap_id text references public.roadmaps(id) on delete cascade, body text, created_at timestamptz default now());\ncreate table if not exists public.preferences (user_id uuid primary key, language text, state text, style text);\n-- REQUIRED: give the API (your Publishable key) access to these tables.\n-- Without these grants, Supabase answers HTTP 404 for the tables even though they exist.\ngrant usage on schema public to anon, authenticated;\ngrant select, insert, update, delete on public.users, public.procedures, public.schemes, public.sources, public.roadmaps, public.steps, public.documents, public.progress, public.notes, public.preferences to anon, authenticated;\ngrant usage, select on all sequences in schema public to anon, authenticated;\nalter default privileges in schema public grant select, insert, update, delete on tables to anon, authenticated;\n-- Refresh the API schema cache so the new tables are visible right away:\nnotify pgrst, 'reload schema';\n-- Enable Row Level Security on user tables and add owner policies after you enable Auth:\n-- alter table public.roadmaps enable row level security; (repeat for steps, documents, progress, notes, preferences)\n-- create policy \"own rows\" on public.roadmaps for all using (auth.uid() = user_id) with check (auth.uid() = user_id);";
SB_SQL+="\n-- User accounts: one profiles row per REAL signed-in user (the app creates it on sign-in; no fake users).\ncreate table if not exists public.profiles (id uuid primary key, email text, name text, created_at timestamptz default now(), last_active timestamptz default now());\nalter table public.profiles add column if not exists email text;\nalter table public.profiles add column if not exists name text;\nalter table public.profiles add column if not exists last_active timestamptz default now();\ngrant select, insert, update, delete on public.profiles to anon, authenticated;\nalter table public.profiles enable row level security;\ndrop policy if exists \"own profile\" on public.profiles;\ncreate policy \"own profile\" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);";
/* ================= SUPABASE BACKEND SYNC =================
   No URL or key is built into the app. When the user pastes their own
   Supabase Project URL + Publishable key in Settings, roadmaps sync for
   real: local changes are upserted to the `roadmaps` table (REST), and
   rows stored there are pulled back and merged on open. Every failure is
   reported honestly in the UI; local data is never lost on a sync error. */
var sbState={status:"local",last:0};
var sbTimer=null;
function sbConfigured(){return !!(prefs.sbUrl&&prefs.sbKey);}
function sbBase(){return String(prefs.sbUrl||"").replace(/\/+$/,"");}
function sbHeaders(prefer){var h={"apikey":prefs.sbKey,"Authorization":"Bearer "+prefs.sbKey,"Content-Type":"application/json"};if(prefer)h["Prefer"]=prefer;return h;}
function backendStatusText(){
 if(!sbConfigured())return "Backend not connected — roadmaps are saved on this device only. Connect your free Supabase project to sync across devices.";
 if(sbState.status==="synced")return "Backend connected ✓ Synced with your Supabase project"+(sbState.last?(" · last sync "+new Date(sbState.last).toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit"})):"")+". New roadmaps now save to the backend automatically."+(sbUser?(" Signed in as "+(sbUser.email||"")+" — roadmaps save under your account (user id) and follow you across devices."):" You are not signed in — open Settings → Account to sign in so your roadmaps are saved under your user id.");
 if(sbState.status==="tables")return "Backend URL and key are saved and Supabase answered — but its API cannot see the Pathfinder tables (HTTP 404). In Settings → Backend, follow the 4 setup steps: copy the SQL shown there, run the WHOLE of it in the SAME Supabase project as your URL (SQL Editor → Run, confirm “Success. No rows returned”), then tap “Save, connect & sync” again — the check retries by itself for about 20 seconds.";
 if(sbState.status==="error")return "Backend is saved, but the last sync could not complete — check your internet, or the URL / Publishable key in Settings. Your data is safe on this device and will sync on the next change.";
 return "Backend details saved on this device — tap “Save, connect & sync” in Settings to start syncing.";
}
function updateBackendUI(){
 var t=backendStatusText();
 var hint=$("sbRefHint");if(hint){var m=String(prefs.sbUrl||"").match(/https:\/\/([^.]+)\.supabase\.co/);hint.textContent=m?(" — your URL belongs to project ref “"+m[1]+"”, so open the project with that ref in its own URL/name"):"";}
 var el=$("backendHomeStatus");if(el)el.textContent=t;
 var sb=$("sideBackend");if(sb)sb.innerHTML="<b>Backend:</b> "+esc(t);
 var btn=$("backendHomeBtn");if(btn)btn.textContent=sbConfigured()?"Backend settings":"Connect backend";
}
function scheduleSbSync(){if(!sbConfigured())return;clearTimeout(sbTimer);sbTimer=setTimeout(sbSyncAll,1500);}
function entryToRow(e){var row={id:e.id,procedure_id:e.procId||null,custom_title:e.customTitle||null,state:e.state||null,district:e.district||null,status:e.status||null,deadline:e.deadline||null,reminder:e.reminder||null,notes:e.notes||"",updated_at:new Date(e.updated||Date.now()).toISOString()};if(sbUser)row.user_id=sbUser.id;return row;}
function sbSyncAll(){
 if(!sbConfigured())return;
 if(!saved.length){sbState.status="synced";sbState.last=Date.now();updateBackendUI();return;}
 fetch(sbBase()+"/rest/v1/roadmaps",{method:"POST",headers:sbHeaders("resolution=merge-duplicates"),body:JSON.stringify(saved.map(entryToRow))})
 .then(function(r){if(r.ok){sbState.status="synced";sbState.last=Date.now();}else if(r.status===404||r.status===400){sbState.status="tables";}else{sbState.status="error";}updateBackendUI();})
 .catch(function(){sbState.status="error";updateBackendUI();});
}
function sbPullAndMerge(done){
 if(!sbConfigured()){if(done)done();return;}
 var pullUrl=sbBase()+"/rest/v1/roadmaps?select=*&order=updated_at.desc&limit=100"+(sbUser?("&or=(user_id.eq."+sbUser.id+",user_id.is.null)"):"");
 fetch(pullUrl,{headers:sbHeaders()})
 .then(function(r){if(!r.ok){if(r.status===404||r.status===400)sbState.status="tables";updateBackendUI();return null;}return r.json();})
 .then(function(rows){
  if(Array.isArray(rows)){
   var changed=false;
   rows.forEach(function(row){
    if(!row||!row.id)return;
    for(var i=0;i<saved.length;i++)if(saved[i].id===row.id)return;
    saved.push({id:row.id,procId:row.procedure_id||"",customTitle:row.custom_title||"",query:"",state:row.state||"",district:row.district||"",status:row.status||"",income:"",applied:"",deadline:row.deadline||"",deadlineSource:"",reminder:row.reminder||"",doneSteps:[],docStatus:{},notes:row.notes||"",links:[],created:Date.now(),updated:row.updated_at?Date.parse(row.updated_at):Date.now(),activity:[{t:Date.now(),text:"Synced from backend"}]});
    changed=true;
   });
   if(changed){try{localStorage.setItem(LS_KEY,JSON.stringify(saved));}catch(e){}renderSavedLists();}
  }
  if(done)done();
 })
 .catch(function(){if(done)done();});
}
/* ================= NOTIFICATIONS =================
   All notifications are generated on this device from the user's own
   saved roadmaps — deadlines they set, reminders they set, and roadmaps
   they completed. There is no server and no push service: device
   (browser) notifications show only after the user grants permission in
   Settings, while Pathfinder is open or installed. Nothing is invented. */
var LS_NOTIF_READ="pathfinder_notif_read_v1",LS_NOTIF_SENT="pathfinder_notif_sent_v1";
var notifRead=loadJSON(LS_NOTIF_READ,[]);if(!Array.isArray(notifRead))notifRead=[];
var notifSent=loadJSON(LS_NOTIF_SENT,{});if(!notifSent||typeof notifSent!=="object"||Array.isArray(notifSent))notifSent={};
var swReg=null;
function persistNotif(){try{localStorage.setItem(LS_NOTIF_READ,JSON.stringify(notifRead.slice(-120)));}catch(e){}try{localStorage.setItem(LS_NOTIF_SENT,JSON.stringify(notifSent));}catch(e){}}
function notifTitleOf(e){var p=procOf(e);return p?p.title:(e.customTitle||"Roadmap");}
function buildNotifications(){
 var out=[];
 saved.forEach(function(e){
  var title=notifTitleOf(e);
  if(prefs.notifDeadlines!==false&&e.deadline){
   var d=daysLeft(e.deadline);
   if(d!==null&&d<=7){
    if(d<0)out.push({id:"dl-"+e.id+"-"+e.deadline+"-over",entryId:e.id,kind:"overdue",w:0,date:e.deadline,title:"Deadline passed — "+title,body:Math.abs(d)+(Math.abs(d)===1?" day":" days")+" past "+fmtDate(e.deadline)+", the deadline date on this roadmap. Open it to act, update or clear the date."});
    else if(d===0)out.push({id:"dl-"+e.id+"-"+e.deadline+"-today",entryId:e.id,kind:"today",w:1,date:e.deadline,title:"Deadline today — "+title,body:"Today, "+fmtDate(e.deadline)+", is the deadline date on this roadmap. Source: "+(e.deadlineSource||"date you set")+"."});
    else out.push({id:"dl-"+e.id+"-"+e.deadline+"-soon",entryId:e.id,kind:"soon",w:3,date:e.deadline,title:"Deadline in "+d+(d===1?" day":" days")+" — "+title,body:fmtDate(e.deadline)+" · Source: "+(e.deadlineSource||"date you set")+". Open the roadmap to finish the remaining steps."});
   }
  }
  if(prefs.notifReminders!==false&&e.reminder){
   var r=daysLeft(e.reminder);
   if(r!==null&&r<=1){
    if(r<0)out.push({id:"rm-"+e.id+"-"+e.reminder+"-missed",entryId:e.id,kind:"missed",w:1,date:e.reminder,title:"Reminder passed — "+title,body:"Your reminder was set for "+fmtDate(e.reminder)+". Open the roadmap to continue or set a new reminder."});
    else if(r===0)out.push({id:"rm-"+e.id+"-"+e.reminder+"-today",entryId:e.id,kind:"today",w:1,date:e.reminder,title:"Reminder today — "+title,body:"You asked to be reminded about this roadmap today, "+fmtDate(e.reminder)+"."});
    else out.push({id:"rm-"+e.id+"-"+e.reminder+"-tmrw",entryId:e.id,kind:"soon",w:3,date:e.reminder,title:"Reminder tomorrow — "+title,body:"Your reminder for this roadmap is tomorrow, "+fmtDate(e.reminder)+"."});
   }
  }
  if(progressOf(e)>=100)out.push({id:"done-"+e.id,entryId:e.id,kind:"done",w:4,date:"",title:"Roadmap complete — "+title,body:"You finished every step and document on this roadmap. Keep your acknowledgement / reference number safe."});
 });
 out.sort(function(a,b){if(a.w!==b.w)return a.w-b.w;if(a.date!==b.date)return a.date<b.date?-1:1;return 0;});
 return out;
}
function unreadNotifications(){return buildNotifications().filter(function(n){return notifRead.indexOf(n.id)<0;});}
function updateNotifBadge(){
 var b=$("notifBadge");if(!b)return;
 if(prefs.notifInApp===false){b.hidden=true;return;}
 var un=unreadNotifications();
 b.hidden=!un.length;
 b.textContent=un.length>9?"9+":String(un.length);
 b.classList.toggle("urgent",un.some(function(n){return n.kind==="overdue"||n.kind==="today"||n.kind==="missed";}));
}
function notifKindLabel(n){return n.kind==="overdue"?"Overdue":n.kind==="today"?"Today":n.kind==="missed"?"Reminder passed":n.kind==="done"?"Completed":"Coming up";}
function renderNotifList(){
 var list=$("updatesList");if(!list)return;
 var all=buildNotifications(),html="";
 if(prefs.notifInApp===false){html='<p class="note">In-app notifications are off. Turn them on in Settings → Notifications.</p>';}
 else if(!all.length){html='<p class="note">No notifications right now. Pathfinder creates them only from your own roadmaps — a deadline within 7 days, a reminder that is due, or a roadmap you complete. Nothing is invented.</p>';}
 else{html=all.map(function(n){var un=notifRead.indexOf(n.id)<0;return '<button type="button" class="notif-item'+(un?" unread":"")+'" data-notif-open="'+esc(n.entryId)+'" data-notif-id="'+esc(n.id)+'"><span class="notif-main"><b>'+esc(n.title)+'</b><br><span class="small">'+esc(n.body)+'</span></span><span class="notif-tag'+(n.kind==="overdue"||n.kind==="today"||n.kind==="missed"?" hot":"")+'">'+esc(notifKindLabel(n))+'</span></button>';}).join("");}
 var items=[];
 saved.forEach(function(e){var t=notifTitleOf(e);if(e.deadline)items.push({d:e.deadline,label:t+" — deadline ("+(e.deadlineSource||"date you set")+")"});if(e.reminder)items.push({d:e.reminder,label:t+" — your reminder"});});
 items.sort(function(a,b){return a.d<b.d?-1:1;});
 html+='<div class="divider"></div><h3>All your deadlines &amp; reminders</h3>'+(items.length?items.map(function(x){return '<div class="activity-item"><span style="flex:1"><b>'+esc(fmtDate(x.d))+'</b><br>'+esc(x.label)+'</span></div>';}).join(""):'<p class="note">No deadlines or reminders set yet. Open any roadmap to set one — Pathfinder never invents a date.</p>');
 list.innerHTML=html;
 var bs=list.querySelectorAll("button[data-notif-open]");
 for(var i=0;i<bs.length;i++)bs[i].addEventListener("click",function(){
  var nid=this.getAttribute("data-notif-id");if(notifRead.indexOf(nid)<0){notifRead.push(nid);persistNotif();}
  var eid=this.getAttribute("data-notif-open");$("updatesModal").classList.remove("show");updateNotifBadge();
  for(var j=0;j<saved.length;j++)if(saved[j].id===eid){openRoadmap(saved[j]);return;}
 });
 updateNotifBadge();
}
function markAllNotifRead(){buildNotifications().forEach(function(n){if(notifRead.indexOf(n.id)<0)notifRead.push(n.id);});persistNotif();renderNotifList();}
function deviceNotifSupported(){return "Notification" in window;}
function fireDeviceNotification(title,body,tag){
 try{
  var opts={body:body,tag:tag||"pathfinder",icon:"icon.webp"};
  if(swReg&&swReg.showNotification){swReg.showNotification(title,opts);return true;}
  if(deviceNotifSupported()&&Notification.permission==="granted"){new Notification(title,opts);return true;}
 }catch(e){}
 return false;
}
function checkDeviceNotifications(){
 if(prefs.notifBrowser!==true||prefs.notifInApp===false)return;
 if(!deviceNotifSupported()||Notification.permission!=="granted")return;
 var todayStr=new Date().toDateString();
 var due=buildNotifications().filter(function(n){return (n.kind==="overdue"||n.kind==="today"||n.kind==="missed")&&notifSent[n.id]!==todayStr;});
 if(!due.length)return;
 var ok=false;
 if(due.length===1){ok=fireDeviceNotification("Pathfinder · "+due[0].title,due[0].body,due[0].id);}
 else{ok=fireDeviceNotification("Pathfinder · "+due.length+" updates need attention",due.slice(0,3).map(function(n){return n.title;}).join(" · "),"pathfinder-batch-"+todayStr);}
 if(ok){due.forEach(function(n){notifSent[n.id]=todayStr;});persistNotif();}
}
function tryRegisterSw(){if("serviceWorker" in navigator){try{navigator.serviceWorker.register("sw.js").then(function(r){swReg=r;}).catch(function(){});}catch(e){}}}
function setNotifToggle(btn,label,on){if(!btn)return;btn.textContent=label+": "+(on?"On":"Off");btn.setAttribute("aria-pressed",on?"true":"false");}
function renderNotifSettings(){
 var st=$("notifPermText");if(!st)return;
 var perm=!deviceNotifSupported()?"unsupported":Notification.permission;
 var permTxt=perm==="granted"?"Allowed by this browser":perm==="denied"?"Blocked by this browser — allow Pathfinder in your browser's site settings to use them":perm==="default"?"Not allowed yet — tap Enable below":"Not supported in this browser — in-app notifications (the bell) still work";
 st.innerHTML="Device notifications: <b>"+esc(permTxt)+"</b>"+(prefs.notifBrowser&&perm==="granted"?" · Pathfinder device notifications are ON.":" · Pathfinder device notifications are OFF.");
 var en=$("notifEnableBtn");if(en){en.disabled=!deviceNotifSupported()||(prefs.notifBrowser&&perm==="granted");en.textContent=(prefs.notifBrowser&&perm==="granted")?"Device notifications on":"Enable device notifications";}
 setNotifToggle($("notifInAppBtn"),"In-app notifications (bell)",prefs.notifInApp!==false);
 setNotifToggle($("notifDeadlineBtn"),"Deadline alerts (7 days before, on the day, overdue)",prefs.notifDeadlines!==false);
 setNotifToggle($("notifReminderBtn"),"Reminder alerts (day before, on the day, passed)",prefs.notifReminders!==false);
}
/* ================= ACCOUNTS (Supabase Auth + profiles) =================
   Real login only, same pattern as StudySOS: the official supabase-js
   client is loaded from CDN and used against the owner's own project
   (the URL + Publishable key saved in Settings → Backend). Sign-up,
   sign-in, email OTP (signInWithOtp + verifyOtp), Google OAuth and
   password reset are all real Supabase Auth calls — nothing is faked,
   and the whole card stays off until a backend is connected.
   On every sign-in the app upserts the user's row in `profiles`
   (id, email, name, joined created_at, last_active) and roadmaps sync
   with user_id = that id, so the same account sees them on any device. */
var sbClient=null,sbUser=null,sbProfile=null,sbLibLoading=null;
function loadSbLib(){
 if(window.supabase)return Promise.resolve(window.supabase);
 if(sbLibLoading)return sbLibLoading;
 sbLibLoading=new Promise(function(resolve,reject){
  var s=document.createElement("script");
  s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
  s.onload=function(){resolve(window.supabase);};
  s.onerror=function(){reject(new Error("sb-lib"));};
  document.head.appendChild(s);
 });
 return sbLibLoading;
}
function fmtDateTime(iso){if(!iso)return"";var d=new Date(iso);if(isNaN(d.getTime()))return"";return d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});}
function authStatus(msg){var el=$("authStatus");if(el)el.textContent=msg||"";}
function sbAuthInit(){
 if(!sbConfigured()){renderAuthUI();return;}
 loadSbLib().then(function(lib){
  try{sbClient=lib.createClient(sbBase(),prefs.sbKey);}catch(e){renderAuthUI();return;}
  sbClient.auth.getSession().then(function(r){
   var sess=r&&r.data?r.data.session:null;
   sbUser=sess?sess.user:null;
   if(sbUser)onSignedIn();
   renderAuthUI();updateBackendUI();
  });
  sbClient.auth.onAuthStateChange(function(ev,session){
   sbUser=session?session.user:null;
   if(sbUser)onSignedIn();else sbProfile=null;
   renderAuthUI();updateBackendUI();
  });
 }).catch(function(){authStatus("Could not load the sign-in library (internet needed once). Local mode continues.");renderAuthUI();});
}
function onSignedIn(){upsertProfile();sbPullAndMerge(function(){renderSavedLists();sbSyncAll();});}
function upsertProfile(){
 if(!sbClient||!sbUser)return;
 var md=sbUser.user_metadata||{};
 var metaName=md.full_name||md.name||"";
 sbClient.from("profiles").select("id,email,name,created_at,last_active").eq("id",sbUser.id).maybeSingle().then(function(r){
  var existing=r&&r.data?r.data:null;
  var row={id:sbUser.id,email:sbUser.email||"",last_active:new Date().toISOString()};
  if(existing&&existing.name)row.name=existing.name;else if(metaName)row.name=metaName;
  sbProfile={id:sbUser.id,email:row.email,name:row.name||"",created_at:existing?existing.created_at:(sbUser.created_at||""),last_active:row.last_active};
  sbClient.from("profiles").upsert(row).then(function(r2){
   if(r2&&r2.error)authStatus("Signed in, but your profile row could not be saved ("+r2.error.message+"). If this is new, run the updated setup SQL in Backend once — it creates the profiles table.");
   renderAuthUI();
  });
 });
}
function renderAuthUI(){
 var need=$("authNeedBackend"),out=$("authSignedOut"),inn=$("authSignedIn");
 if(!need||!out||!inn)return;
 var configured=sbConfigured();
 need.style.display=configured?"none":"block";
 out.style.display=(configured&&!sbUser)?"block":"none";
 inn.style.display=(configured&&sbUser)?"block":"none";
 var av=$("profileBtn");
 if(sbUser){
  var nm=(sbProfile&&sbProfile.name)||(sbUser.user_metadata&&(sbUser.user_metadata.full_name||sbUser.user_metadata.name))||sbUser.email||"";
  $("authWho").textContent="Signed in as "+(nm||sbUser.email);
  var joined=fmtDateTime((sbProfile&&sbProfile.created_at)||sbUser.created_at);
  var active=fmtDateTime((sbProfile&&sbProfile.last_active)||"")||"today";
  $("authMeta").textContent=(sbUser.email||"")+(joined?(" · Joined "+joined):"")+(" · Last active "+active)+" · Your roadmaps are saved under your account.";
  var pn=$("profileName");if(pn&&document.activeElement!==pn)pn.value=(sbProfile&&sbProfile.name)||"";
  if(av)av.textContent=(nm||"U").trim().charAt(0).toUpperCase()||"U";
 }else{
  if(av)av.textContent="A";
  if(!configured)authStatus("");
 }
}
/* ================= INIT / WIRING ================= */
function setTheme(t){document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("pathfinder_theme",t);}catch(e){}$("themeLabel").textContent=t==="dark"?"Light":"Dark";$("profileThemeBtn").textContent=t==="dark"?"Switch to light mode":"Switch to dark mode";}
function initTheme(){var t="";try{t=localStorage.getItem("pathfinder_theme")||"";}catch(e){}if(t)setTheme(t);else{var dark=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;setTheme(dark?"dark":"light");}}
document.addEventListener("DOMContentLoaded",function(){
 initTheme();fillStateSelects();
 $("setLang").value=prefs.lang;$("setState").value=prefs.state||"";$("setStyle").value=prefs.style||"simple";
 $("sbUrl").value=prefs.sbUrl||"";$("sbKey").value=prefs.sbKey||"";$("aiProvider").value=prefs.aiProvider||"";$("aiKey").value=prefs.aiKey||"";
 $("sbSqlView").textContent=SB_SQL;
 sbAuthInit();
 applyLang();renderHome();renderExplore();updateBackendUI();
 renderNotifSettings();updateNotifBadge();if(prefs.notifBrowser)tryRegisterSw();
 setInterval(function(){updateNotifBadge();checkDeviceNotifications();},60000);
 document.addEventListener("visibilitychange",function(){if(!document.hidden){updateNotifBadge();checkDeviceNotifications();}});
 setTimeout(function(){checkDeviceNotifications();var un=unreadNotifications().filter(function(n){return n.kind==="overdue"||n.kind==="today"||n.kind==="missed";});if(un.length&&prefs.notifInApp!==false)toast("You have "+un.length+" notification"+(un.length===1?"":"s")+" that need attention — tap the bell at the top to view");},1500);
 if(sbConfigured()){sbPullAndMerge(function(){sbSyncAll();});}
 /* nav */
 var navBtns=document.querySelectorAll("[data-nav]");
 for(var i=0;i<navBtns.length;i++)navBtns[i].addEventListener("click",function(){var n=this.getAttribute("data-nav");if(n==="explore"){openExplore("");}else showView(n);});
 $("brandHome").addEventListener("click",function(){showView("home");});
 $("fabNew").addEventListener("click",function(){showView("home");$("goalInput").focus();});
 /* goal */
 $("goalForm").addEventListener("submit",function(ev){ev.preventDefault();submitGoal();});
 $("goalInput").addEventListener("input",function(){
  var v=this.value.trim();
  if(v.length<4||v===spellDismissedFor){hideSpellBox();return;}
  var a=analyseQuery(v);
  if(a.changes.length)showSpellBox(a,v);else hideSpellBox();
 });
 wireAutocomplete($("goalInput"),$("goalAuto"),null);
 wireAutocomplete($("topSearch"),$("topAuto"),function(){var v=$("topSearch").value.trim();if(v){$("goalInput").value=v;showView("home");submitGoal();}});
 $("topSearch").addEventListener("keydown",function(ev){if(ev.key==="Enter"){ev.preventDefault();var v=this.value.trim();if(v){$("goalInput").value=v;showView("home");submitGoal();}}});
 $("micBtn").addEventListener("click",function(){startVoice($("goalInput"),$("voiceNote"),this);});
 $("dontKnowBtn").addEventListener("click",function(){showView("dontknow");});
 $("dkBack").addEventListener("click",function(){showView("home");});
 $("dkForm").addEventListener("submit",function(ev){ev.preventDefault();var q=$("dkInput").value.trim();var e=$("dkError");if(!q){e.textContent="Describe your problem in a few words first.";e.classList.add("show");return;}e.classList.remove("show");var a=analyseQuery(q);if(a.changes.length){q=a.corrected;$("dkInput").value=q;}lastSpellNote=spellNoteText(a);pushRecent(q);processingThen(function(){showResults(q,true);});});
 $("dkMicBtn").addEventListener("click",function(){startVoice($("dkInput"),null,this);});
 var dkc=document.querySelectorAll("button[data-dk]");for(var d=0;d<dkc.length;d++)dkc[d].addEventListener("click",function(){$("dkInput").value=this.getAttribute("data-dk");$("dkForm").dispatchEvent(new Event("submit"));});
 $("resultsBack").addEventListener("click",function(){showView("home");});
 $("clarifyBack").addEventListener("click",function(){showView("home");});
 $("roadmapBack").addEventListener("click",function(){showView("myplans");});
 $("exploreSearch").addEventListener("input",renderExplore);
 $("exploreState").addEventListener("change",renderExplore);
 /* top actions */
 $("themeBtn").addEventListener("click",function(){setTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");});
 $("profileThemeBtn").addEventListener("click",function(){setTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");});
 var ld=false;try{ld=localStorage.getItem("pathfinder_lowdata")==="1";}catch(e){}
 function applyLow(){document.body.classList.toggle("lowdata",ld);$("lowDataBtn").textContent="Low-data: "+(ld?"On":"Off");$("lowDataBtn").setAttribute("aria-pressed",ld?"true":"false");}
 applyLow();
 $("lowDataBtn").addEventListener("click",function(){ld=!ld;try{localStorage.setItem("pathfinder_lowdata",ld?"1":"0");}catch(e){}applyLow();toast("Low-data mode "+(ld?"on — animations off, lighter page":"off"));});
 function openModal(id){$(id).classList.add("show");}
 function closeModal(id){$(id).classList.remove("show");}
 $("helpBtn").addEventListener("click",function(){openModal("helpModal");});
 $("helpInlineBtn").addEventListener("click",function(){openModal("helpModal");});
 $("helpClose").addEventListener("click",function(){closeModal("helpModal");});
 $("profileBtn").addEventListener("click",function(){showView("settings");setTimeout(function(){var c=$("settingsAccount");if(c)c.scrollIntoView({behavior:document.body.classList.contains("lowdata")?"auto":"smooth",block:"start"});},80);});
 $("backendHomeBtn").addEventListener("click",function(){showView("settings");setTimeout(function(){var c=$("settingsBackend");if(c)c.scrollIntoView({behavior:document.body.classList.contains("lowdata")?"auto":"smooth",block:"start"});},80);});
 $("settingsBack").addEventListener("click",function(){showView("home");});
 $("updatesBtn").addEventListener("click",function(){renderNotifList();openModal("updatesModal");});
 $("updatesClose").addEventListener("click",function(){closeModal("updatesModal");});
 $("notifMarkAllBtn").addEventListener("click",function(){markAllNotifRead();toast("All notifications marked as read");});
 $("notifSettingsBtn").addEventListener("click",function(){closeModal("updatesModal");showView("settings");setTimeout(function(){var c=$("settingsNotifications");if(c)c.scrollIntoView({behavior:document.body.classList.contains("lowdata")?"auto":"smooth",block:"start"});},80);});
 /* notification settings */
 $("notifEnableBtn").addEventListener("click",function(){
  if(!deviceNotifSupported()){toast("This browser does not support device notifications — the bell still works");renderNotifSettings();return;}
  tryRegisterSw();
  var done=false;
  function finish(p){
   if(done)return;done=true;
   prefs.notifBrowser=(p==="granted");persistPrefs();renderNotifSettings();
   if(p==="granted"){toast("Device notifications on — due deadlines and reminders will alert you here");checkDeviceNotifications();}
   else toast("Permission not given — in-app notifications (the bell) still work");
  }
  try{
   var rp=Notification.requestPermission(function(p){finish(p);});
   if(rp&&typeof rp.then==="function")rp.then(function(p){finish(p);}).catch(function(){toast("Permission could not be asked here — the bell still works");});
  }catch(e){toast("Permission could not be asked here — the bell still works");}
 });
 $("notifTestBtn").addEventListener("click",function(){
  if(!deviceNotifSupported()){toast("Not supported in this browser — tap the bell to see in-app notifications");return;}
  if(Notification.permission!=="granted"){toast("First tap “Enable device notifications” above");return;}
  prefs.notifBrowser=true;persistPrefs();renderNotifSettings();tryRegisterSw();
  if(fireDeviceNotification("Pathfinder · Test notification","Device notifications are working. Due deadlines and reminders will appear like this.","pathfinder-test"))toast("Test notification sent");
  else toast("Could not show a notification in this browser — the bell still works");
 });
 function wireNotifToggle(id,key){var b=$(id);if(!b)return;b.addEventListener("click",function(){prefs[key]=!(prefs[key]!==false);persistPrefs();renderNotifSettings();updateNotifBadge();toast("Notification setting saved");});}
 wireNotifToggle("notifInAppBtn","notifInApp");
 wireNotifToggle("notifDeadlineBtn","notifDeadlines");
 wireNotifToggle("notifReminderBtn","notifReminders");
 /* account / auth */
 function authGuard(){
  if(!sbConfigured()){authStatus("Connect your Supabase backend first (Backend card below) — login is off until then.");toast("Connect the backend first — see Settings → Backend");return false;}
  if(!sbClient){authStatus("Sign-in is still loading — wait a second and try again.");return false;}
  return true;
 }
 function authCreds(){return {name:$("authName").value.trim(),email:$("authEmail").value.trim(),pw:$("authPass").value};}
 function validEmail(e){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);}
 $("authSignInBtn").addEventListener("click",function(){
  if(!authGuard())return;var c=authCreds();
  if(!validEmail(c.email)||!c.pw){authStatus("Enter your email and password first.");return;}
  authStatus("Signing in…");
  sbClient.auth.signInWithPassword({email:c.email,password:c.pw}).then(function(r){
   if(r.error)authStatus("Sign-in failed: "+r.error.message);
   else{sbUser=r.data.user;onSignedIn();renderAuthUI();updateBackendUI();authStatus("");toast("Signed in ✓ Your profile and roadmaps are connected to your account.");}
  });
 });
 $("authSignUpBtn").addEventListener("click",function(){
  if(!authGuard())return;var c=authCreds();
  if(!validEmail(c.email)||!c.pw){authStatus("Enter your email and a password to sign up.");return;}
  if(c.pw.length<6){authStatus("Password must be at least 6 characters (Supabase rule).");return;}
  authStatus("Creating your account…");
  sbClient.auth.signUp({email:c.email,password:c.pw,options:{data:{full_name:c.name}}}).then(function(r){
   if(r.error)authStatus("Sign-up failed: "+r.error.message);
   else if(r.data&&r.data.session){sbUser=r.data.user;onSignedIn();renderAuthUI();updateBackendUI();authStatus("");toast("Account created and signed in ✓");}
   else authStatus("Account created — check your real inbox and confirm your email, then tap Sign in. (If confirmation is off in your Supabase settings, just sign in.)");
  });
 });
 $("authOtpSendBtn").addEventListener("click",function(){
  if(!authGuard())return;var c=authCreds();
  if(!validEmail(c.email)){authStatus("Enter your email above first — the OTP goes to that real inbox.");return;}
  authStatus("Sending OTP to "+c.email+"…");
  sbClient.auth.signInWithOtp({email:c.email}).then(function(r){
   if(r.error)authStatus("OTP failed: "+r.error.message);
   else authStatus("OTP sent ✓ Open your real email, type the code in the OTP box above, then tap Verify OTP. (The email may also contain a sign-in link — either works.)");
  });
 });
 $("authOtpVerifyBtn").addEventListener("click",function(){
  if(!authGuard())return;var c=authCreds();var token=$("authOtp").value.trim();
  if(!validEmail(c.email)||!token){authStatus("Enter your email above and the OTP code from your email.");return;}
  authStatus("Verifying OTP…");
  sbClient.auth.verifyOtp({email:c.email,token:token,type:"email"}).then(function(r){
   if(r.error)authStatus("OTP verification failed: "+r.error.message);
   else{sbUser=r.data.user;onSignedIn();renderAuthUI();updateBackendUI();authStatus("");toast("Signed in with OTP ✓");}
  });
 });
 $("authGoogleBtn").addEventListener("click",function(){
  if(!authGuard())return;
  authStatus("Opening Google sign-in…");
  sbClient.auth.signInWithOAuth({provider:"google"}).then(function(r){
   if(r.error)authStatus("Google sign-in failed: "+r.error.message+" — the Google provider must be enabled once in Supabase → Authentication → Providers.");
  });
 });
 $("authResetBtn").addEventListener("click",function(){
  if(!authGuard())return;var c=authCreds();
  if(!validEmail(c.email)){authStatus("Enter your email above first — the reset link goes to that inbox.");return;}
  sbClient.auth.resetPasswordForEmail(c.email).then(function(r){
   if(r.error)authStatus("Reset failed: "+r.error.message);
   else authStatus("Password-reset email sent ✓ Open it to set a new password, then sign in.");
  });
 });
 $("saveProfileNameBtn").addEventListener("click",function(){
  if(!sbClient||!sbUser){toast("Sign in first");return;}
  var nm=$("profileName").value.trim();
  sbClient.from("profiles").upsert({id:sbUser.id,email:sbUser.email||"",name:nm,last_active:new Date().toISOString()}).then(function(r){
   if(r.error){authStatus("Could not save your name: "+r.error.message);return;}
   if(!sbProfile)sbProfile={id:sbUser.id,email:sbUser.email||"",created_at:sbUser.created_at||""};
   sbProfile.name=nm;renderAuthUI();toast("Name saved to your profile ✓");
  });
 });
 $("authSyncBtn").addEventListener("click",function(){
  if(!sbUser){toast("Sign in first");return;}
  upsertProfile();
  sbPullAndMerge(function(){renderSavedLists();sbSyncAll();toast("Syncing your roadmaps under your account…");});
 });
 $("authSignOutBtn").addEventListener("click",function(){
  if(!sbClient)return;
  sbClient.auth.signOut().then(function(){sbUser=null;sbProfile=null;renderAuthUI();updateBackendUI();toast("Signed out. This device keeps its local copy — sign in anywhere to see your account's roadmaps.");});
 });
 $("exportCloseBtn").addEventListener("click",function(){closeModal("exportModal");});
 $("exportCopyBtn").addEventListener("click",function(){copyText($("exportText").textContent,"Roadmap text copied");});
 var modals=document.querySelectorAll(".modal");
 for(var mi=0;mi<modals.length;mi++)modals[mi].addEventListener("click",function(ev){if(ev.target===this)this.classList.remove("show");});
 document.addEventListener("keydown",function(ev){
  if(ev.key==="Escape"){var ms=document.querySelectorAll(".modal.show");for(var k=0;k<ms.length;k++)ms[k].classList.remove("show");}
  var tag=(ev.target&&ev.target.tagName)||"";
  if(ev.key==="/"&&tag!=="INPUT"&&tag!=="TEXTAREA"&&tag!=="SELECT"){ev.preventDefault();$("topSearch").focus();}
 });
 /* settings */
 $("savePrefsBtn").addEventListener("click",function(){prefs.lang=$("setLang").value;prefs.state=$("setState").value;prefs.style=$("setStyle").value;persistPrefs();applyLang();toast("Preferences saved on this device");});
 $("saveAiBtn").addEventListener("click",function(){prefs.aiProvider=$("aiProvider").value;prefs.aiKey=$("aiKey").value.trim();persistPrefs();applyLang();toast(prefs.aiProvider?"Live AI mode saved ("+prefs.aiProvider+")":"Built-in mode saved");});
 $("clearAiBtn").addEventListener("click",function(){prefs.aiProvider="";prefs.aiKey="";$("aiProvider").value="";$("aiKey").value="";persistPrefs();applyLang();toast("AI key removed from this device");});
 $("saveSbBtn").addEventListener("click",function(){
  prefs.sbUrl=$("sbUrl").value.trim();prefs.sbKey=$("sbKey").value.trim();persistPrefs();updateBackendUI();
  var res=$("sbTestResult");
  if(!prefs.sbUrl||!prefs.sbKey){res.textContent="Paste both the Project URL and the Publishable key first.";return;}
  if(prefs.sbUrl.indexOf("https://")!==0||prefs.sbUrl.indexOf(".supabase.co")<0){res.textContent="That Project URL does not look like a Supabase URL (it should end with .supabase.co).";return;}
  if(prefs.sbKey.indexOf("sb_publishable_")!==0&&prefs.sbKey.indexOf("eyJ")!==0){res.textContent="That key does not look right — copy the Publishable key (starts sb_publishable_…) from Supabase → your project home / Settings → API. Do NOT use the secret / service_role key.";return;}
  var ref=(prefs.sbUrl.match(/https:\/\/([^.]+)\.supabase\.co/)||[])[1]||"";
  var PF_TABLES=["users","procedures","schemes","sources","roadmaps","steps","documents","progress","notes","preferences"];
  function checkRoadmaps(){return fetch(sbBase()+"/rest/v1/roadmaps?select=id&limit=1",{headers:sbHeaders()});}
  function diagnose404(){
   /* Ask Supabase's own API index which tables it can actually see, so the
      message names the real state instead of guessing. */
   return fetch(sbBase()+"/rest/v1/",{headers:{"apikey":prefs.sbKey}})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(spec){
     var visible=null;
     if(spec&&spec.definitions){visible=PF_TABLES.filter(function(t){return Object.prototype.hasOwnProperty.call(spec.definitions,t);});}
     return visible;
    })
    .catch(function(){return null;});
  }
  function fail404(){
   sbState.status="tables";
   diagnose404().then(function(visible){
    if(visible&&visible.indexOf("roadmaps")>=0){
     res.textContent="Good news hidden inside the 404: this project's API index already lists the roadmaps table, so your SQL did run — the API cache is still refreshing. Wait one minute, then tap “Save, connect & sync” once more.";
    }else if(visible&&visible.length>0){
     res.textContent="Checked directly with Supabase: this project's API can see these Pathfinder tables — "+visible.join(", ")+" — but NOT roadmaps. That means the SQL run stopped partway in project “"+(ref||"your project")+"”. Fix: copy the SQL from this page once more, paste the WHOLE of it in that project's SQL Editor → Run, and confirm it ends with “Success. No rows returned.” Then tap “Save, connect & sync” again. The SQL is safe to re-run.";
    }else if(visible){
     res.textContent="Checked directly with Supabase: the API of project “"+(ref||"your project")+"” can see NONE of the 10 Pathfinder tables. That means the setup SQL has not successfully run in THIS project yet — it was run in a different project, or the Run showed an error, or an old copy of the SQL (without the access grants) was pasted. Fix: follow the 4 steps below on this page — copy the SQL again from here, open the Supabase project whose ref is “"+(ref||"in your URL")+"”, SQL Editor → New query → paste → Run, confirm “Success. No rows returned.”, then tap “Save, connect & sync” again.";
    }else{
     res.textContent="Supabase answered 404 and its API cannot see the roadmaps table in project “"+(ref||"your project")+"”. Follow the 4 steps below: copy the SQL from this page, run the WHOLE of it in the SAME project as your URL (SQL Editor → Run, confirm “Success. No rows returned.”), then tap “Save, connect & sync” again.";
    }
    updateBackendUI();
   });
  }
  var attempt=0;
  function tryConnect(){
   attempt++;
   checkRoadmaps().then(function(r2){
    if(r2.ok){
     sbState.status="synced";
     res.textContent="Connected ✓ Your Supabase backend is live and the roadmaps table is ready. Syncing your roadmaps now — new roadmaps will save to the backend automatically from here on.";
     sbPullAndMerge(function(){sbSyncAll();});
     updateBackendUI();
     return;
    }
    if(r2.status===401||r2.status===403){
     sbState.status="error";
     res.textContent="Supabase rejected that key (HTTP "+r2.status+"). Re-copy the Publishable key from Supabase → project “"+(ref||"your project")+"” → Settings → API keys — it starts sb_publishable_… Do NOT use the secret / service_role key.";
     updateBackendUI();
     return;
    }
    if(r2.status===404){
     if(attempt<4){
      res.textContent="Supabase answered 404 — after the SQL runs, its API can take a few seconds to see the new tables. Checking again ("+(attempt+1)+" of 4)…";
      setTimeout(tryConnect,5000);
     }else{
      res.textContent="Still 404 after 4 checks — asking Supabase which tables its API can actually see…";
      fail404();
     }
     return;
    }
    r2.text().then(function(body){
     sbState.status="error";
     res.textContent="Supabase answered HTTP "+r2.status+(body?(": "+String(body).slice(0,160)):"")+". Your URL and key are saved on this device — check them and tap “Save, connect & sync” to try again.";
     updateBackendUI();
    });
   }).catch(function(){
    if(attempt<2){res.textContent="Could not reach Supabase — trying once more…";setTimeout(tryConnect,3000);return;}
    sbState.status="error";updateBackendUI();res.textContent="Could not reach that URL — check the Project URL and your internet, then try again. Your details are saved on this device; nothing else was changed.";
   });
  }
  res.textContent="Connecting to Supabase…";
  tryConnect();
 });
 $("copySqlBtn").addEventListener("click",function(){copyText(SB_SQL,"Supabase setup SQL copied — paste it in Supabase → SQL Editor → Run");});
 $("selectSqlBtn").addEventListener("click",function(){var pre=$("sbSqlView");var range=document.createRange();range.selectNodeContents(pre);var sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);toast("All SQL selected — copy it (long-press → Copy), then paste in Supabase → SQL Editor → Run");});
 $("clearDataBtn").addEventListener("click",function(){saved=[];recent=[];persist();persistRecent();current=null;$("roadmapContent").innerHTML="";renderHome();showView("home");toast("All saved roadmaps and searches deleted from this device");});
 showView("home");
});
