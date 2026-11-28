SRC["wi-023"] = {
meta: { docNo:"WI-23", name:"BLOOD LOSS ESTIMATION", version:"Revision 00 · Issue A", issued:"September 2012", due:"", division:"OPERATING THEATRE", people:[] },
sections: [
 { id:"1", title:"PURPOSE", type:"text", items:["To provide guidelines on estimating blood loss in all surgical procedures"] },
 { id:"2", title:"SCOPE OF APPLICATION", type:"text", items:["Circulating Nurse and Anesthetist"] },
 { id:"3", title:"DEFINITIONS/ABBREVIATIONS", type:"text", items:["Nil"] },
 { id:"4", title:"CRITERIA", type:"list", items:[
   {n:"4.1", t:"Blood loss must be estimated in the surgical management of patients that are:", sub:["Critically ill / elderly","Having complex surgery","Trauma","Organ transplant","Abnormal bleeding/clotting time","Extensive liver/renal disease","Infants"]},
   {n:"4.2", t:"Weight of dry sponges and plastic bag for soiled sponges must be predetermined"},
   {n:"4.3", t:"Weighing scale must measure in Grams (g) and weight is converted to milliliters (ml) on a 1:1 basis"},
   {n:"4.5", t:"Personal Protective Equipment (PPE) must always be worn when handling soiled Sponges"},
   {n:"4.6", t:"Sponges include gauze and laparotomy packs used during surgery and must be weighed separately"},
   {n:"4.7", t:"Weigh wet sponges before they dry out"} ],
   tip:"Estimate for: Critically ill/elderly · Complex surgery · Trauma · Transplant · Abnormal clotting · Liver/renal disease · Infants.",
   check:{ q:"Which patient group requires blood loss estimation?", o:["Infants","A minor dressing change","A routine health check","None of these"], a:0, why:"Infants are on the list in criterion 4.1." } },
 { id:"5", title:"THE DOCUMENT – BLOOD LOSS ESTIMATION", type:"procedure",
   pre:{ title:"5.1 OBJECTIVE", items:["To provide a reliable means of judging the amount of blood lost and gauging the need for replacement of fluids and blood products"] },
   sub:"5.1 PROCEDURE", groups:[
   { title:"5.1 · VISUAL INSPECTION", rows:[ R("","The blood on the drapes and floor is estimated by the anesthetist") ] },
   { title:"5.2 · WEIGHING OF SPONGES", rows:[
     R("1","Adjust scale to zero to ensure correct reading"),
     R("2","Place bag with soiled sponges on the scale"),
     R("3","Subtract the weight of the dry sponges from the weight of the wet sponges, and the reading is the blood loss: 1gram = 1ml"),
     R("4","Record the blood loss on the sponge count board in the space for the appropriate sponge"),
     R("5","Add subsequent weight to the preceding each time sponges are weighed so that the running total blood loss, calculated from sponges , is available.") ],
     tip:"ZERO the scale → weigh → WET minus DRY → 1 g = 1 ml → record → keep a RUNNING TOTAL." },
   { title:"5.3 · MEASURING BLOOD IN SUCTION BOTTLES", rows:[
     R("1","Measure blood in suction bottles at regular intervals, subtracting the amount of irrigating fluid used"),
     R("2","Add the amount of blood loss calculated from suction bottle to the total recorded from the sponges to obtain the accurate blood loss estimates.") ],
     tip:"Suction bottle volume − irrigation fluid = blood. Then ADD the sponge total." },
   { title:"5.4 · DOCUMENTATION", rows:[
     R("1","Report total blood loss estimation from sponges and suction bottle to surgeon and anesthetist"),
     R("2","Record total blood loss estimation at the end of the procedure in the Intra operative nurses record and OT register") ] }
 ] },
 { id:"6", title:"RESPONSIBILITY OF APPLICATION", type:"text", items:["Circulating Nurse and Anesthetist"] },
 { id:"7", title:"REFERENCE TO RELATED POLICIES/GUIDELINES", type:"text", items:["SURGICAL COUNTS SQUH-NUR (THS) WI-06","ALEXANDER’S CARE OF PATIENT IN SURGERY 13TH EDITION - JANE C. ROTHROCK","BERRY & KOHN’S OPERATING ROOM TECHNIQUE 11TH EDITION – NANCYMARIE PHILLIPS"] },
 { id:"8", title:"INDEX OF SUPPORT DOCUMENTATION/FORMS", type:"text", items:["INTRA OPERATIVE NURSING RECORD - STO-HST-1514-0002","EPR - NURSING (OT) INTRA OPERATIVE NURSING RECORD"] }
]};
