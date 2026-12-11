import type { SimCase } from '../../../types/clinical'
import { ST, o } from './helpers'

export const liverCases: SimCase[] = [
{
  id: 'septic-cholangitis',
  title: 'Fever, jaundice and confusion in an older woman',
  targetDifferential: 'Acute cholangitis vs. acute cholecystitis vs. gallstone pancreatitis vs. hepatitis vs. pneumonia',
  vignette: 'A 72-year-old woman with known gallstones is brought in with 2 days of RUQ pain, rigors and yellow eyes. Her family says she became confused this morning.',
  vitals: [{ label: 'BP', value: '84/48 mmHg' }, { label: 'HR', value: '122/min' }, { label: 'Temp', value: '39.4 C' }, { label: 'RR', value: '26/min' }, { label: 'SpO2', value: '94% RA' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'She is jaundiced and drowsy but protecting her airway. Capillary refill is 4 seconds. Peripheral IV access is available.', prompt: 'What is the best immediate action?',
      options: [
        o('Admit to a general ward, give analgesia, and arrange MRCP tomorrow morning', false, 'Unsafe. Hypotension and confusion with jaundice and fever is a Reynolds pentad. Delayed resuscitation and drainage raise mortality sharply.'),
        o('Sepsis resuscitation: blood cultures, lactate, 30 mL/kg crystalloid, norepinephrine if MAP stays below 65, and piperacillin-tazobactam 4.5 g IV within the hour; call GI and surgery for drainage', true, 'Correct. Septic cholangitis is treated as septic shock with a biliary source: antibiotics within an hour, perfusion support, and early drainage planning.'),
        o('Send directly to the operating room for emergency cholecystectomy', false, 'Operating on an unresuscitated septic patient with an obstructed duct is harmful; drainage of the bile duct is the source control.'),
        o('Withhold antibiotics until bile cultures are obtained at ERCP', false, 'Delaying antibiotics in septic shock increases mortality; blood cultures are obtained first and are enough.')
      ], teaching: 'Time to antibiotics and time to biliary drainage determine survival in severe cholangitis.' },
    { stage: ST.hx, reveal: 'After the first liter, MAP is 58 and she needs norepinephrine.', prompt: 'Which assessment is most useful to define diagnosis and severity?',
      options: [
        o('Ask about family history of liver disease', false, 'Low yield in acute presentation.'),
        o('Confirm Charcot triad (fever, jaundice, RUQ pain), look for organ dysfunction (hypotension, mental status, urine output), and apply TG18 criteria with the Grade III organ-dysfunction list', true, 'Correct. Fever (A), jaundice (B) and imaging (C) make a definite diagnosis; vasopressor need and altered consciousness make it Grade III, which mandates urgent drainage after support.'),
        o('Palpate for Murphy sign and discharge if it is negative', false, 'Cholangitis can occur without a Murphy sign; this would miss the diagnosis.'),
        o('Ask only about alcohol consumption', false, 'Alcohol history matters for hepatitis, but it will not explain fever, jaundice and shock together.')
      ], teaching: 'Severity grading changes timing: Grade III needs drainage as soon as organ support is in place.' },
    { stage: ST.test, reveal: 'She is jaundiced with RUQ tenderness. Bedside ultrasound is available; norepinephrine is running at 0.1 mcg/kg/min.', prompt: 'What is the best next test?',
      options: [
        o('HIDA scan', false, 'It evaluates the gallbladder, not the CBD, and takes hours.'),
        o('RUQ ultrasound for biliary dilatation and stones, with labs: bilirubin, ALP, WBC, platelets, creatinine, INR, lactate', true, 'Correct. Ultrasound shows a dilated CBD or stone at the bedside and the labs complete TG18 criteria and severity: bilirubin 6.8, ALP 420, WBC 19, platelets 88, creatinine 2.3, INR 1.6, CBD 11 mm with a distal stone.'),
        o('MRCP in 24 hours', false, 'Excellent for stones in stable patients but too slow and requires transport in shock.'),
        o('Percutaneous liver biopsy', false, 'Not indicated and dangerous with coagulopathy and thrombocytopenia.')
      ], teaching: 'Use bedside tools first; confirm with ERCP, which also treats.' },
    { stage: ST.mgmt, reveal: 'Ultrasound: CBD 11 mm with a distal stone. Labs: bilirubin 6.8 mg/dL, ALP 420, WBC 19,000, platelets 88,000, creatinine 2.3, INR 1.6. Blood cultures are drawn. She is on norepinephrine.', prompt: 'Which plan is correct?',
      options: [
        o('Laparoscopic cholecystectomy tonight with intraoperative cholangiogram', false, 'Not source control for an impacted CBD stone in a septic patient; mortality is high.'),
        o('Complete 7 days of antibiotics and perform ERCP only if she fails to improve', false, 'Grade III cholangitis requires urgent drainage; waiting increases mortality.'),
        o('Continue piperacillin-tazobactam, ICU admission, vitamin K for INR, and urgent ERCP with biliary stent or sphincterotomy and stone extraction (stent if INR >1.5 or platelets <50,000), with PTBD if ERCP fails; cholecystectomy after recovery', true, 'Correct. Urgent drainage is the key therapy. Coagulopathy check: INR 1.6 is corrected with vitamin K and a stent is a safe alternative to sphincterotomy.'),
        o('Percutaneous transhepatic drainage first in all patients', false, 'PTBD is a rescue when ERCP fails; ERCP is first line and has fewer complications.')
      ], teaching: 'Always check coagulation and platelets before sphincterotomy; a stent drains the duct safely when the bleeding risk is high.' }
  ],
  debrief: {
    diagnosis: 'Severe (Tokyo Grade III) acute cholangitis due to choledocholithiasis with septic shock.',
    pivots: ['Fever, jaundice, RUQ pain, hypotension and confusion defined Reynolds pentad.', 'TG18 organ dysfunction made it Grade III and mandated urgent drainage.', 'Bedside ultrasound showed an 11 mm CBD with a stone without delaying treatment.', 'Stent rather than sphincterotomy accounted for coagulopathy and low platelets.'],
    mimicsExcluded: ['Cholecystitis: no isolated gallbladder inflammation and the CBD was obstructed.', 'Gallstone pancreatitis: lipase normal.', 'Acute hepatitis: ALP-predominant rise with dilated duct.', 'Pneumonia: clear chest and RUQ findings.'],
    takeaways: ['Drainage is source control; antibiotics alone fail.', 'Antibiotics within 1 hour, ERCP within 12-24 hours in Grade III.', 'Use a stent when INR >1.5 or platelets <50,000.', 'Do cholecystectomy later, not during septic shock.']
  }
},
{
  id: 'sbp-hrs',
  title: 'Cirrhotic man with fever, confusion and rising creatinine',
  targetDifferential: 'Spontaneous bacterial peritonitis vs. hepatic encephalopathy vs. variceal bleed vs. hepatorenal syndrome vs. prerenal AKI',
  vignette: 'A 58-year-old man with alcohol-associated cirrhosis and ascites is brought in with 2 days of mild abdominal discomfort, fever and new confusion. He takes spironolactone, furosemide and ibuprofen for back pain.',
  vitals: [{ label: 'BP', value: '92/54 mmHg' }, { label: 'HR', value: '108/min' }, { label: 'Temp', value: '38.4 C' }, { label: 'SpO2', value: '95% RA' }, { label: 'Creatinine', value: '2.4 mg/dL (baseline 1.0)' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He is disoriented with asterixis, a distended abdomen, and an INR of 1.9. Glucose is 112 mg/dL. No hematemesis or melena.', prompt: 'What is the best immediate action?',
      options: [
        o('Give furosemide 80 mg IV for tense ascites and AKI', false, 'Harmful. Diuretics lower effective circulating volume in AKI and can precipitate hepatorenal syndrome.'),
        o('Resuscitate, hold diuretics and NSAIDs, send blood cultures, and perform an immediate diagnostic paracentesis; check for GI bleeding', true, 'Correct. Fever, confusion, and AKI in decompensated cirrhosis require paracentesis before antibiotics; SBP needs rapid recognition.'),
        o('Give IV lorazepam for agitation', false, 'Benzodiazepines precipitate or worsen encephalopathy.'),
        o('Transfuse FFP to correct the INR before any procedure', false, 'INR in cirrhosis does not predict bleeding with paracentesis and FFP adds volume and portal pressure.')
      ], teaching: 'Every cirrhotic admitted with ascites gets a diagnostic paracentesis; the INR is not a contraindication.' },
    { stage: ST.hx, reveal: 'He is hemodynamically supported with a small bolus of albumin. The abdomen is distended and mildly tender.', prompt: 'Which assessment adds the most value?',
      options: [
        o('Ask only about his diet over the past year', false, 'Low yield now.'),
        o('Grade the encephalopathy, look for precipitants (infection, bleeding, constipation, diuretics, NSAIDs, sedatives), perform a rectal exam, and reconcile medications', true, 'Correct. The NSAID plus diuretic use is a clear AKI precipitant, and infection is the leading trigger of decompensation.'),
        o('Auscultate for wheeze', false, 'Not relevant to the presentation.'),
        o('Order a head CT for confusion before any other step', false, 'Confusion is explained by metabolic and infectious causes; CT is reserved for focal deficits or trauma.')
      ], teaching: 'Search for the triggers: infection, bleeding, medications, and electrolyte shifts.' },
    { stage: ST.test, reveal: 'Paracentesis: ascitic PMN 920/mm³, SAAG 1.8, protein 0.9 g/dL. Urine sodium <10 mmol/L, no proteinuria, bland sediment, normal renal ultrasound.', prompt: 'What is the best next step in the work-up?',
      options: [
        o('Renal biopsy', false, 'Not indicated with bland sediment and no proteinuria; coagulopathy makes it dangerous.'),
        o('Interpret PMN ≥250 as SBP, ensure fluid is cultured in blood culture bottles, and apply ICA criteria: stop diuretics and give albumin 1 g/kg/day for 2 days, confirming absence of shock, nephrotoxins and structural kidney disease', true, 'Correct. This is SBP with AKI. Failure to respond to 2 days of albumin and diuretic withdrawal defines HRS-AKI.'),
        o('CT abdomen with IV contrast to find a source', false, 'Contrast is nephrotoxic and the source is established.'),
        o('Urine culture alone', false, 'Does not address SBP or AKI.')
      ], teaching: 'HRS-AKI is a diagnosis of exclusion that requires the albumin challenge and absence of nephrotoxins.' },
    { stage: ST.mgmt, reveal: 'Ascitic culture grows E. coli. After 2 days of albumin and diuretic withdrawal, creatinine remains 2.6 mg/dL, MAP 66, SpO2 96%, no overload.', prompt: 'Which plan is correct?',
      options: [
        o('Oral ciprofloxacin prophylaxis only', false, 'That is secondary prophylaxis, not treatment of active SBP.'),
        o('Ceftriaxone 2 g IV daily for 5-7 days plus albumin 1.5 g/kg on day 1 and 1 g/kg on day 3; lactulose; ICU referral; for HRS-AKI add terlipressin plus albumin (checking SpO2 and volume status) and refer for liver transplantation', true, 'Correct. Albumin with antibiotics reduces HRS-AKI and mortality; terlipressin is first-line vasoconstrictor, contraindicated with hypoxemia or volume overload.'),
        o('Large-volume paracentesis (8 L) without albumin and restart spironolactone', false, 'Causes post-paracentesis circulatory dysfunction and worsens HRS; diuretics are held.'),
        o('Dopamine at renal dose plus furosemide', false, 'Renal-dose dopamine does not improve outcome and diuretics are harmful in HRS.')
      ], teaching: 'Contraindication check for terlipressin: SpO2 <90%, volume overload, ACLF grade 3; always monitor respiratory status.' }
  ],
  debrief: {
    diagnosis: 'Spontaneous bacterial peritonitis complicated by hepatorenal syndrome-AKI in decompensated alcohol-associated cirrhosis.',
    pivots: ['Fever, confusion and AKI in a cirrhotic mandated immediate paracentesis.', 'FFP and diuretics were avoided, protecting against volume overload and HRS.', 'PMN 920/mm³ confirmed SBP; albumin challenge and ICA criteria defined HRS-AKI.', 'Terlipressin with albumin and transplant referral were definitive therapies.'],
    mimicsExcluded: ['Variceal bleeding: no hematemesis or melena.', 'Pure hepatic encephalopathy: fever and neutrocytic ascites.', 'Prerenal AKI: no response to albumin.', 'ATN: bland sediment and low urine sodium.'],
    takeaways: ['Paracentesis for every admitted cirrhotic with ascites.', 'Ceftriaxone plus albumin for SBP; stop diuretics and NSAIDs.', 'HRS-AKI requires 48 h of albumin and diuretic withdrawal first.', 'Check SpO2 before terlipressin.']
  }
},
{
  id: 'acetaminophen-alf',
  title: 'Drowsy young woman with jaundice and coagulopathy',
  targetDifferential: 'Acute liver failure (acetaminophen) vs. viral hepatitis vs. autoimmune hepatitis vs. Wilson disease vs. Budd-Chiari syndrome',
  vignette: 'A 29-year-old woman is found drowsy at home after 3 days of nausea and malaise. She had been taking acetaminophen for a toothache but cannot say how much. She has no known liver disease. Her roommate reports she drank wine most nights.',
  vitals: [{ label: 'BP', value: '98/52 mmHg' }, { label: 'HR', value: '112/min' }, { label: 'Glucose', value: '52 mg/dL' }, { label: 'INR', value: '3.8' }, { label: 'pH / lactate', value: '7.31 / 6.0 mmol/L' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'She is jaundiced, responds to voice, has asterixis, and is protecting her airway (West Haven grade II). AST 6,200 U/L, ALT 5,400 U/L, creatinine 2.0 mg/dL.', prompt: 'What is the best immediate action?',
      options: [
        o('Admit to the ward and repeat labs in 12 hours', false, 'Unsafe. INR ≥1.5 with encephalopathy defines acute liver failure, which requires ICU care and early transplant referral.'),
        o('Treat hypoglycemia with dextrose, start IV N-acetylcysteine now, transfer to an ICU at a liver transplant center, and secure the airway if encephalopathy progresses', true, 'Correct. NAC is safe and beneficial even when timing is unknown or the level is low, and hypoglycemia is immediately life-threatening.'),
        o('Give FFP to normalize the INR', false, 'INR is a key prognostic marker; FFP masks it and adds volume. Use only for bleeding or invasive procedures.'),
        o('Give lorazepam for agitation', false, 'Sedation without airway control obscures neurological assessment and worsens encephalopathy.')
      ], teaching: 'In ALF, glucose, NAC and early transfer are first actions; INR is left uncorrected.' },
    { stage: ST.hx, reveal: 'Dextrose is infusing and NAC has started. Glucose is now 110 mg/dL.', prompt: 'Which assessment is most important now?',
      options: [
        o('Ask about travel only', false, 'Too narrow; viral causes are part of a broader work-up.'),
        o('Obtain collateral history on acetaminophen quantity and timing (including combination products), alcohol, supplements and mushrooms, pregnancy status, viral or autoimmune risk, and examine for Kayser-Fleischer rings, hemolysis and stigmata of chronic disease', true, 'Correct. Etiology determines specific therapy (NAC, acyclovir, delivery) and transplant candidacy.'),
        o('Ask only about her diet', false, 'Rarely helpful.'),
        o('Wait until she is awake to take a history', false, 'Collateral history is available now and etiology guides therapy.')
      ], teaching: 'A staggered ingestion with alcohol use and fasting fits acetaminophen toxicity even with a modest level.' },
    { stage: ST.test, reveal: 'Acetaminophen level is 18 mcg/mL. Roommate reports she took 1 g every 4 hours for 3 days. Pregnancy test is negative.', prompt: 'What is the best next test strategy?',
      options: [
        o('Plot the level on the Rumack-Matthew nomogram to decide whether to continue NAC', false, 'The nomogram is valid only for a single acute ingestion at a known time between 4 and 24 hours.'),
        o('Send viral serologies (HAV IgM, HBsAg, HBc IgM, HEV), HSV PCR, autoimmune and Wilson tests, arterial ammonia, lactate, blood type and cross, and hepatic Doppler ultrasound', true, 'Correct. These identify alternative or coexisting etiologies and Budd-Chiari while the working diagnosis is treated.'),
        o('Percutaneous liver biopsy', false, 'Contraindicated with INR 3.8 and rarely changes management.'),
        o('MRCP to evaluate the ducts', false, 'Findings point to hepatocellular injury, not obstruction.')
      ], teaching: 'The nomogram does not apply to staggered ingestions; treat with NAC if AST/ALT are elevated.' },
    { stage: ST.mgmt, reveal: 'Serologies are pending. She becomes more drowsy (grade III). Creatinine 2.6, lactate 5.2, pH 7.31, INR 3.8, Na 137.', prompt: 'Which plan is correct?',
      options: [
        o('Stop NAC because the acetaminophen level is below the treatment line', false, 'Late and staggered presentations have low levels despite severe injury; NAC continues until INR <2 and encephalopathy resolves.'),
        o('Continue NAC, intubate for grade III encephalopathy, head of bed 30 degrees, hypertonic saline to sodium 145-155 mmol/L, glucose infusion, continuous renal replacement for AKI if needed, avoid prophylactic FFP, and list for emergency transplant evaluation using Kings College criteria with the transplant team', true, 'Correct. This addresses cerebral edema, metabolic support and transplant timing; pH 7.31 and INR 3.8 do not yet meet Kings criteria, so serial reassessment is required.'),
        o('Prophylactic FFP to bring the INR below 1.5', false, 'No benefit and removes the prognostic marker.'),
        o('Sedate with propofol and continue on the ward', false, 'Grade III encephalopathy needs ICU monitoring and a secured airway.')
      ], teaching: 'Kings College (acetaminophen): pH <7.30 after resuscitation, or INR >6.5 with creatinine >3.4 and grade III-IV encephalopathy.' }
  ],
  debrief: {
    diagnosis: 'Acute liver failure from repeated supratherapeutic acetaminophen ingestion (staggered overdose) with hypoglycemia, AKI and grade II-III encephalopathy.',
    pivots: ['INR ≥1.5 plus encephalopathy without cirrhosis redefined the problem as ALF.', 'Hypoglycemia and NAC were treated before the work-up.', 'The nomogram was inappropriate for a staggered ingestion.', 'Early transplant center involvement, not FFP correction, was the right strategy.'],
    mimicsExcluded: ['Viral hepatitis: pending but acetaminophen history and AST/ALT >5,000 fit toxicity.', 'Autoimmune hepatitis: no features, will be tested.', 'Wilson disease: no hemolysis or Kayser-Fleischer rings on exam.', 'Budd-Chiari: no ascites or hepatomegaly; Doppler ordered.'],
    takeaways: ['NAC for all acetaminophen-related ALF, even with a low level.', 'Do not correct INR with FFP unless bleeding or procedure.', 'Check glucose and intubate for grade III-IV encephalopathy.', 'Call the transplant center early; listing criteria are reassessed serially.']
  }
}
]
