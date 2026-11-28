SRC["wi-024"] = {
meta: { docNo:"NUR(THS)-NWI-024", name:"THE USE OF CIDEX-OPA SOLUTION FOR HIGH LEVEL DISINFECTION", version:"00", issued:"31 August 2013", due:"31 August 2016",
  division:"CLINICAL / (OPERATING THEATRE)", people:[["Originator","Beena Abraham, CN3"],["Reviewed by","Andrew Fernandes, SCN3"],["Verified by","Haseena Saib, SHN3"],["Approved by","Shinoona Al-Harthy, ADDoN"]] },
sections: [
 { id:"1", title:"PURPOSE OF DOCUMENT", type:"text", items:["To establish a standardized process for the use of Cidex- OPA solution for high level disinfection of heat sensitive medical devices that cannot be sterilized by any other means."] },
 { id:"2", title:"SCOPE", type:"text", items:["All Staff in Operating Theatre of Sultan Qaboos University Hospital"] },
 { id:"3", title:"DEFINITIONS/ABBREVIATIONS", type:"list", items:[
   {t:"PPE - Personal protective equipment"},
   {t:"3-Ezyme – Enzymatic Detergent Solution"},
   {n:"Spaulding Classification for Medical Devices and Levels of Disinfection", t:""},
   {n:"Critical:", t:"A device that enters normally sterile tissue or the vascular system or through which blood flows should be sterile. Such devices should be sterilized, which is defined as the destruction of all microbial life."},
   {n:"Semi critical:", t:"A device that comes into contact with intact mucous membranes and does not ordinarily penetrate sterile tissue. These devices should receive at least high-level disinfection, which is defined as the destruction of all vegetative microorganisms, mycobacterium, small or nonlipid viruses, medium or lipid viruses, fungal spores, and some bacterial spores."},
   {n:"Noncritical:", t:"Devices that do not ordinarily touch the patient or touch only intact skin. These devices should be cleaned by low-level disinfection."} ],
   tip:"Critical = STERILISE · Semi-critical = at least HLD · Non-critical = low-level disinfection.",
   check:{ q:"A scope touches intact mucous membranes but does not penetrate sterile tissue. What is the minimum level of reprocessing?", o:["Low-level disinfection","High-level disinfection","Sterilisation only","No reprocessing"], a:1, why:"Semi-critical devices should receive at least high-level disinfection." } },
 { id:"4", title:"CRITERIA", type:"list", items:[
   {n:"4.1", t:"The user will be trained in the disinfection of semi-critical medical devices and the handling of CidexOPA solution"},
   {n:"4.2", t:"Instruments Tracking LOG must include the following:", sub:["a) Model number, serial number or color code","b) Patients name and I.D. number.","c) Date and type of procedure involved.","d) The signature of persons responsible for reprocessing"]},
   {n:"4.3", t:"Solutions, equipment and supplies utilized are approved by Hospital & infection Control Committee."} ],
   tip:"The tracking log = WHAT (model/serial/colour) · WHO (patient name + ID) · WHEN/WHY (date + procedure) · SIGN (person reprocessing).",
   check:{ q:"Which of these is NOT required in the instrument tracking log?", o:["Model number, serial number or colour code","Patient name and ID number","Date and type of procedure","The surgeon's phone number"], a:3, why:"The log needs the instrument identifier, patient name and ID, date and procedure, and the signature of the person reprocessing." } },
 { id:"5", title:"THE DOCUMENT - The Use Cidex-OPA Solution for High Level Disinfection", sub:"5.1 USE OF CIDEX-OPA SOLUTION FOR HIGH LEVEL DISINFECTION", type:"procedure", groups:[
   { title:"Before disinfection: PPE, inspection and pre-cleaning", rows:[
     R("1","Wear PPE’s when handling contaminated instruments and equipment. This includes gloves, eye protection and fluid repellent aprons/gown","To protect the staff from health hazards"),
     R("2","Prior to pre-cleaning, perform visual inspection and testing of equipment, such as testing of leaks, examination for cracks, check the integrity for fiber optic bundles.","To identify conditions that may affect the cleaning and disinfecting processes"),
     R("3","Prior to disinfection, blood, body fluids and lubricants must be thoroughly cleaned from the surfaces with enzymatic solution.","Immediate cleaning prevents drying, spreading and multiplication of micro-organism. To prevent blockage of channeled instruments. This is the essential part of the process leading to the final goal of 100% disinfection") ],
     tip:"Cleaning comes FIRST. Disinfectant cannot do its job on dirty surfaces." },
   { title:"3 · MECHANICAL CLEANING IN DETERGENT SOLUTION (WITH-3E-ZYME)", rows:[
     R("3a","Fill manual washer /sink/tub with 3E-zyme detergent solution.","Thorough manual cleaning of the scope is a vital pre-requisite to decontamination in ensuring adequate penetration of disinfectant on the surfaces."),
     R("3b","Immerse the instruments/endoscopes in detergent solution after pre cleaning.","To ensure penetration of the solution to all surfaces"),
     R("3c","Thoroughly rinse and dry prior to the disinfection process.","To prevent dilution of the disinfection solution."),
     R("3d","During the manual cleaning process, care is taken to ensure that the instruments/endoscopes do not hit any hard surface","To prevent any damage to the internal delicate optic fibers.") ],
     tip:"Rinse + DRY before Cidex: any water left on the scope dilutes the solution." },
   { title:"4 · STORAGE OF CIDEX OPA SOLUTION CIDEX-OPA (ORTHOPTHALDEHYDE) CIDEX-OPA", rows:[
     R("4.1","Solution must be stored in its original sealed container at controlled room temperature of 59˚C or 86 ˚F in a well- ventilated area. Air -conditioned rooms should have a minimum of 10 air exchanges per hour.","To prevent exposure/inhalation to chemical agent."),
     R("4.2","Once opened the remaining solution shall be stored in its original container for up to 75 days until used.","It does not exceed the expiration date on the bottle.") ] },
   { title:"5 · USE OF CIDEX-OPA SOLUTION", rows:[
     R("5.1","Cidex-opa solution shall be poured from the bottle and stored in covered soaking containers.","To ensure the solution is not used beyond expiry"),
     R("5.2","Record the date when Cidex poured from the container and expiry date, which should not exceed 14 days","To ensure the solution is not used beyond expiry"),
     R("5.3","Lids should be kept on the soaking containers at all times except when instruments are added to or removed from the containers.","To prevent exposure/inhalation to chemical agent.") ],
     tip:"Three numbers: 75 days (opened bottle) · 14 days (poured solution) · 90 days (test strips)." },
   { title:"6 · HIGH LEVEL DISINFECTION", rows:[
     R("6.1","Completely immerse the device, filling all lumens and eliminating all air pockets in Cidex-Opa solution","The goal is 100% disinfection with absolutely no risk of infection",{noGame:true}),
     R("6.2","Immerse the device for a minimum of 12 minutes at 20°C ( 68°F) or higher to destroy all pathogenic microorganisms.","To confirm the accuracy of cleaning and disinfection.",{noGame:true}),
     R("6.3","Record the soaking time, date, and patient details on the monitoring log book.","To avoid the dilution of the Cidex –OPA",{noGame:true}),
     R("6.4","Before soaking the instrument in the cidex, instruments must dried completely, no water content on the device.","To avoid exposing patients to any residual of cidex remaining on the device. Patients contact with cidex may cause staining, irritation or chemical burns.",{noGame:true}) ],
     tip:"12 minutes · 20 °C (68 °F) · fully immersed · lumens filled · device dry before it goes in." },
   { title:"7 · RINSING PROCEDURE", rows:[
     R("7.1","After removal of the device from the Cidex-Opa solution thoroughly rinse the device completely in sterile water. Keep the device totally immersed for a minimum of one minute duration.","To ensure effective disinfection"),
     R("7.2","Discard the rinsing water.","="),
     R("7.3","Do not reuse the water for rinsing or any other purpose","=") ],
     tip:"Rinse = STERILE water · fully immersed · at least 1 minute · water used ONCE then discarded." },
   { title:"8 · REUSE AND QUALITY MONITORING", rows:[
     R("8.1","Cidex-OPA solution may be reused for a period of up to maximum 14 days.","To determine that the Cidex-OPA solution is above the Minimum Effective Concentration of 0.3%."),
     R("8.2","The concentration of the Cidex-OPA solution during its reuse-life must be verified by the Cidex-OPA test strips.","=") ] },
   { title:"9 · CIDEX-OPA SOLUTION TEST STRIPS", rows:[
     R("9.1","Do not remove the desiccant[silica gel] from the bottle.","The silica gel keeps the container free of moisture Test strips are moisture sensitive and will not perform accurately if stored incorrectly."),
     R("9.2","If the container is left open for more than 30 minutes discard the test strips and use a fresh bottle of new strips.","="),
     R("9.3","Do not use any remaining strips 90 days after opening the bottle","As above") ] },
   { title:"10 · CIDEX-OPA-TEST STRIPS MONITORING", rows:[
     R("10.1","Record the expiration date opening date in the log book."),
     R("10.2","Remove one test strip from bottle, using timer, completely submerge the indicating pad at the end of the test strips in to soaking solution tray containing the solution and hold for one second and remove."),
     R("10.3","Do not leave the test strip in the solution for longer than 1second."),
     R("10.4","Using a timer, read the results of color reaction present on the indicating pad at 90 seconds after the test strips removed from the solution"),
     R("10.5","Refer the color chart on the test strips bottle for interpretation of the test results. Effective concentration of the solution means pad will be completely purple, any shade of purple is acceptable, If any blue appears on the indicating pad apart from the top line, the solution must be discarded."),
     R("10.6","Record in the log book.") ],
     why:"The strips cannot be used past 90days of opening Test strips help to check the potency of the Cidex –Opa solution To achieve accurate results Test failure will occur if the results are read in more or less than 90seconds.",
     tip:"IN for 1 second · READ at 90 seconds · PURPLE = effective · BLUE = discard." },
   { title:"11 · SPILLS AND DISPOSAL", rows:[
     R("","Cidex-Opa solution may be poured down the drain while running copious amounts of water . The bottle should be rinsed and disposed of in the regular trash. Cidex-opa test strips may dispose of in the regular trash.","To further dilute the solution. To avoid exposure of support staff") ] },
   { title:"12 · EXPOSURE TO CIDEX-OPA", rows:[
     R("","If the cidex OPA is splashed in to eyes, rinse eyes thoroughly for 15 minutes. If contacts are worn seek medical advice, and write incident report. If the cidex OPA is spilled on the skin ,the affected skin shall be thoroughly cleaned with soap and water and rinsed for 10miniutes. Remove the contaminated clothing and wash before re-use Seek medical attention if irritation develops.","To avoid complications") ],
     tip:"EYES = 15 minutes (+ incident report) · SKIN = soap and water, rinse 10 minutes." }
 ] },
 { id:"6", title:"RESPONSIBILITY / PROCESS OWNERS", type:"text", items:["Physician, Nurses ,CSSD technicians"] },
 { id:"7", title:"REFERENCE TO OTHER RELATED PROCESSES POLICIES/GUIDELINES", type:"text", items:["Manual Cleaning with Cidex OPA","CIDEX TEST STRIPS MANUAL","Universal Precautions SQUH-NUR (THS)-W1-16"] },
 { id:"8", title:"INDEX OF SUPPORT DOCUMENTATIONS/FORMS", type:"text", items:["MSDS (material safety data sheet).","Cidex log book"] }
]};
