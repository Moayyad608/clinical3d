import type { OrganClinicalModule } from '../../types/clinical'
import { liverCases } from './cases/liverCases'

const uptodate = (q: string) => `https://www.uptodate.com/contents/search?search=${encodeURIComponent(q)}`
const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`

export const liver: OrganClinicalModule = {
  id: 'liver',
  name: 'Liver & Biliary Tract',
  system: 'gi',
  presentation: 'Acute jaundice and right upper quadrant pain: cholangitis, cholecystitis, decompensated cirrhosis (SBP, hepatorenal syndrome) and acute liver failure.',
  bedside: {
    steps: [
      { phase: 'Stabilize', title: 'ABCDE, sepsis and encephalopathy screen', items: [
        'Airway: grade the encephalopathy (West Haven). Grade III-IV (stupor/coma) or inability to protect the airway needs early intubation.',
        'Circulation: hypotension with fever and jaundice = septic cholangitis until proven otherwise (Reynolds pentad: fever, jaundice, RUQ pain, hypotension, confusion). Draw blood cultures, lactate, then start antibiotics within 1 hour.',
        'Point-of-care glucose: hypoglycemia (<60 mg/dL) in acute liver failure is an emergency.',
        'Check for active bleeding (hematemesis, melena): variceal bleeding in cirrhosis needs octreotide, ceftriaxone and urgent endoscopy.',
        'Red flags: INR ≥1.5 with any confusion, creatinine rise ≥0.3 mg/dL in cirrhosis, fever with ascites, bilirubin >5 mg/dL with fever, platelets <100,000, pH <7.30.'] },
      { phase: 'History', title: 'Pattern of pain, jaundice and exposures', items: [
        'Pain: colicky epigastric/RUQ pain under 6 hours with no fever (biliary colic) vs. continuous pain over 6 hours with fever (cholecystitis); radiation to right scapula; relation to fatty meals.',
        'Obstruction: dark urine, pale stools, pruritus, prior gallstones, ERCP, cholecystectomy, biliary stent, PSC or IBD.',
        'Hepatocellular injury: acetaminophen (dose, timing, repeated supratherapeutic use, combination products), alcohol, herbal and supplement use, mushrooms, new medications (amoxicillin-clavulanate, isoniazid, anti-seizure drugs), viral exposure, travel, pregnancy.',
        'Cirrhosis: known liver disease, ascites, prior variceal bleed, diuretic changes, NSAID use, constipation, infection, nonadherence to lactulose.',
        'Painless jaundice with weight loss and palpable non-tender gallbladder (Courvoisier sign) suggests pancreatic head or biliary malignancy.'] },
      { phase: 'Examine', title: 'Focused hepatobiliary exam', items: [
        'Murphy sign (inspiratory arrest on RUQ palpation) supports cholecystitis; Charcot triad (fever, jaundice, RUQ pain) supports cholangitis.',
        'Stigmata of chronic liver disease: spider angiomata, palmar erythema, caput medusae, splenomegaly, gynecomastia, ascites, asterixis.',
        'Abdominal tenderness with ascites and fever: SBP can present with minimal pain; diffuse peritonism suggests perforation.',
        'Mental status: orientation, asterixis, fetor hepaticus. Rectal exam for melena.',
        'Right-sided pleural signs and ECG exclude pneumonia and inferior MI as mimics.'] },
      { phase: 'Test', title: 'Initial bedside and laboratory tests', items: [
        'RUQ ultrasound first-line: stones, gallbladder wall thickening >4 mm, pericholecystic fluid, sonographic Murphy sign, CBD >6 mm (more with prior cholecystectomy), ascites.',
        'Fractionated bilirubin, ALP, GGT, AST/ALT, INR, albumin, CBC with platelets, creatinine, sodium, lipase, lactate, glucose, blood cultures.',
        'R factor = (ALT/ULN) / (ALP/ULN): ≥5 hepatocellular, ≤2 cholestatic, 2-5 mixed.',
        'Acetaminophen level and urine pregnancy test in any acute hepatitis; type and screen.',
        'Diagnostic paracentesis in every patient with ascites admitted to hospital: cell count with differential, albumin, total protein, culture inoculated into blood culture bottles at the bedside.'] }
    ],
    nextBestStep: [
      { when: 'Fever, jaundice, RUQ pain with hypotension or confusion (Reynolds pentad)', action: 'Septic cholangitis: sepsis resuscitation, piperacillin-tazobactam 4.5 g IV every 6 h, and urgent biliary drainage (ERCP) as soon as the patient is supported. Do not delay for MRCP or cholecystectomy.', urgent: true },
      { when: 'Ascites, fever, abdominal pain, confusion or creatinine rise', action: 'Diagnostic paracentesis immediately. PMN ≥250/mm³ = SBP: ceftriaxone 2 g IV daily plus albumin 1.5 g/kg day 1 and 1 g/kg day 3. Do not give FFP before paracentesis.', urgent: true },
      { when: 'INR ≥1.5 with encephalopathy and no prior cirrhosis', action: 'Acute liver failure: ICU, check acetaminophen level, start IV N-acetylcysteine immediately, treat hypoglycemia, call the transplant center early.', urgent: true },
      { when: 'Creatinine rise ≥0.3 mg/dL in cirrhosis with ascites', action: 'Stop diuretics and nephrotoxins, give albumin 1 g/kg (max 100 g) for 2 days, search for infection and bleeding, then assess for hepatorenal syndrome (terlipressin plus albumin).' },
      { when: 'Continuous RUQ pain over 6 hours, fever, Murphy sign, stones on ultrasound', action: 'Acute cholecystitis: IV fluids, analgesia, antibiotics, and early laparoscopic cholecystectomy (ideally within 72 h, up to 7 days) for Tokyo grade I-II.' },
      { when: 'Colicky pain under 6 hours, afebrile, normal WBC, stones on ultrasound', action: 'Biliary colic: NSAID analgesia, discharge with elective cholecystectomy referral and return precautions.' },
      { when: 'Jaundice with dilated CBD or CBD stone and bilirubin >4 mg/dL', action: 'High-risk choledocholithiasis (ASGE): proceed directly to ERCP; intermediate risk goes to EUS or MRCP first.' }
    ]
  },
  pathologies: [
    {
      id: 'cholangitis',
      name: 'Acute Cholangitis (Tokyo Guidelines 2018)',
      definition: 'Bacterial infection of an obstructed biliary tree with ascending infection, most often from choledocholithiasis. Biliary obstruction plus raised intraductal pressure drives bacteria and endotoxin into the bloodstream.',
      etiology: ['Choledocholithiasis (most common)', 'Benign biliary strictures, stent or ERCP-related obstruction', 'Malignant obstruction (pancreatic head, cholangiocarcinoma)', 'Primary sclerosing cholangitis, parasitic infection (Ascaris, Clonorchis)'],
      riskFactors: ['Gallstones with prior biliary colic', 'Age >70', 'Prior ERCP or indwelling biliary stent', 'Biliary-enteric anastomosis or chronic cholestatic disease'],
      pathophysiology: [
        { mechanism: 'Obstruction raises intraductal pressure, forcing bacteria into hepatic sinusoids (cholangiovenous reflux)', sign: 'Fever with rigors, bacteremia, shock' },
        { mechanism: 'Conjugated bilirubin regurgitates into the blood', sign: 'Jaundice, dark urine, pale stools, pruritus' },
        { mechanism: 'Biliary distension stimulates visceral afferents', sign: 'RUQ or epigastric pain with Charcot triad' },
        { mechanism: 'Endotoxemia and vasodilation', sign: 'Hypotension, confusion, AKI, thrombocytopenia (Reynolds pentad)' }
      ],
      diagnostics: {
        criteria: [
          'TG18 diagnosis: A systemic inflammation (A-1 fever >38 C and/or chills; A-2 WBC <4,000 or >10,000/uL, CRP ≥1 mg/dL); B cholestasis (B-1 jaundice, total bilirubin ≥2 mg/dL; B-2 abnormal ALP, GGT, AST or ALT >1.5 x ULN); C imaging (C-1 biliary dilatation; C-2 evidence of etiology on imaging: stricture, stone, stent).',
          'Suspected: one A item plus one B or C item. Definite: one A, one B and one C item.',
          'Severity Grade III (severe): dysfunction of any organ: hypotension needing dopamine ≥5 mcg/kg/min or any norepinephrine; altered consciousness; PaO2/FiO2 <300; oliguria or creatinine >2.0 mg/dL; INR >1.5; platelets <100,000/uL.',
          'Grade II (moderate): any two of: WBC >12,000 or <4,000; temperature ≥39 C; age ≥75; total bilirubin ≥5 mg/dL; hypoalbuminemia. Grade I (mild): neither.'
        ],
        cutoffs: ['Bilirubin ≥2 mg/dL defines jaundice in TG18', 'CBD >6 mm on ultrasound (up to 10 mm after cholecystectomy) suggests obstruction', 'Procalcitonin and lactate help gauge sepsis severity', 'Blood cultures positive in about 50% (E. coli, Klebsiella, Enterococcus)'],
        goldStandard: 'ERCP is both diagnostic and therapeutic. MRCP and EUS identify stones with high sensitivity when the patient is stable.'
      },
      management: {
        acute: [
          'Sepsis bundle: blood cultures, lactate, IV crystalloid 30 mL/kg for hypotension, norepinephrine for MAP <65 mmHg.',
          'Empiric antibiotics within 1 hour: piperacillin-tazobactam 4.5 g IV every 6 h, or ceftriaxone 2 g daily plus metronidazole 500 mg every 8 h; carbapenem for severe disease, ESBL risk or prior resistant organisms.',
          'Add vancomycin or an enterococcal agent for healthcare-associated or postoperative cholangitis.',
          'Analgesia, NPO, correct coagulopathy only if drainage requires it (vitamin K; platelets above 50,000 for sphincterotomy).'
        ],
        definitive: [
          'Duration of antibiotics: 4-7 days after source control; 2 weeks or longer for Gram-positive bacteremia (Enterococcus, Streptococcus).',
          'Grade I: antibiotics, drain if no response within 24 h. Grade II: early biliary drainage. Grade III: urgent drainage once organ support is in place.',
          'Definitive stone clearance by ERCP with sphincterotomy, then cholecystectomy during the same admission if gallstones remain.'
        ],
        interventional: [
          'ERCP with sphincterotomy and stone extraction or plastic/metal stent placement (preferred drainage).',
          'Percutaneous transhepatic biliary drainage when ERCP fails or is anatomically impossible (Roux-en-Y).',
          'Endoscopic ultrasound-guided biliary drainage as rescue.',
          'Avoid sphincterotomy if INR >1.5 or platelets <50,000: place a stent instead.'
        ]
      }
    },
    {
      id: 'cirrhosis',
      name: 'Decompensated Cirrhosis: SBP and Hepatorenal Syndrome',
      definition: 'Cirrhosis with ascites, variceal hemorrhage, or encephalopathy. SBP is ascitic fluid infection without a surgical source; hepatorenal syndrome-AKI (HRS-AKI) is functional renal failure from splanchnic vasodilation in cirrhosis.',
      etiology: ['Alcohol-associated liver disease, MASLD, chronic hepatitis B and C, autoimmune and cholestatic liver disease', 'SBP: translocation of enteric bacteria (E. coli, Klebsiella, Streptococcus)', 'HRS-AKI triggers: SBP, GI bleeding, large-volume paracentesis without albumin, diuretics, NSAIDs'],
      riskFactors: ['Ascitic protein <1.5 g/dL', 'Prior SBP', 'Variceal bleeding', 'Child-Pugh C, bilirubin >3 mg/dL, creatinine ≥1.2 mg/dL, sodium ≤130 mmol/L', 'Proton pump inhibitor use'],
      pathophysiology: [
        { mechanism: 'Portal hypertension with low albumin leads to splanchnic transudation', sign: 'Ascites with SAAG ≥1.1 g/dL' },
        { mechanism: 'Gut bacterial translocation into ascitic fluid with poor opsonic activity', sign: 'Fever, abdominal pain, ileus, or merely confusion or AKI' },
        { mechanism: 'Splanchnic arterial vasodilation lowers effective circulating volume; RAAS and sympathetic activation constrict renal arteries', sign: 'Oliguria, sodium retention (urine Na <10 mmol/L), rising creatinine (HRS-AKI)' },
        { mechanism: 'Failure to clear ammonia and inflammatory mediators', sign: 'Asterixis, confusion, hepatic encephalopathy' }
      ],
      diagnostics: {
        criteria: [
          'SBP: ascitic fluid polymorphonuclear count ≥250/mm³ regardless of culture. Culture-negative neutrocytic ascites has PMN ≥250 with negative culture; bacterascites has PMN <250 with positive culture.',
          'Paracentesis for every cirrhotic admitted with ascites, before antibiotics; inoculate blood culture bottles at the bedside.',
          'HRS-AKI (ICA 2019): cirrhosis with ascites; AKI by ICA-AKI criteria (rise of creatinine ≥0.3 mg/dL within 48 h or ≥50% from baseline within 7 days); no response after 2 days of diuretic withdrawal and albumin 1 g/kg/day (max 100 g/day); no shock; no nephrotoxic drugs; no structural kidney disease (proteinuria >500 mg/day, microhematuria >50 RBC/hpf, abnormal renal ultrasound).'
        ],
        cutoffs: ['SAAG ≥1.1 g/dL = portal hypertension; total protein <2.5 g/dL = high SBP risk', 'Child-Pugh: A 5-6, B 7-9, C 10-15. Points: bilirubin (<2, 2-3, >3 mg/dL = 1, 2, 3), albumin (>3.5, 2.8-3.5, <2.8 g/dL), INR (<1.7, 1.7-2.3, >2.3), ascites, encephalopathy', 'MELD-Na ≥15: refer for transplant evaluation', 'Urine sodium <10 mmol/L supports HRS; FeNa <1%'],
        goldStandard: 'Ascitic fluid cell count for SBP; HRS-AKI is a diagnosis of exclusion using ICA criteria. Liver biopsy or transient elastography stages fibrosis outside the acute setting.'
      },
      management: {
        acute: [
          'SBP: ceftriaxone 2 g IV daily (or cefotaxime 2 g every 8 h) for 5-7 days; broaden to carbapenem for nosocomial SBP or poor response at 48 h (repeat paracentesis: PMN should fall >25%).',
          'Albumin 1.5 g/kg on day 1 and 1 g/kg on day 3 with SBP; reduces HRS-AKI and mortality.',
          'Stop diuretics, nonselective beta-blockers if SBP <90 mmHg or AKI, NSAIDs, ACE inhibitors, ARBs, and contrast.',
          'Hepatic encephalopathy: find and treat the precipitant; lactulose 20-30 g (30 mL) every 1-2 h until bowel movement, then titrate to 2-3 soft stools/day; add rifaximin 550 mg twice daily for recurrence.',
          'Variceal bleeding: octreotide 50 mcg bolus then 50 mcg/h, ceftriaxone 1 g/day, restrictive transfusion (hemoglobin 7-8 g/dL), EGD within 12 h.'
        ],
        definitive: [
          'HRS-AKI: terlipressin (0.85 mg IV every 6 h, may increase to 1.7 mg) plus albumin 20-40 g/day; alternative norepinephrine 0.5-3 mg/h in the ICU, or midodrine plus octreotide plus albumin (less effective).',
          'Terlipressin precautions: SpO2 <90%, volume overload or ACLF grade 3; creatinine >5 mg/dL has poor response; watch for respiratory failure.',
          'Secondary SBP prophylaxis: norfloxacin 400 mg daily or ciprofloxacin 500 mg daily or TMP-SMX.',
          'Ascites: sodium restriction 2 g/day, spironolactone 100 mg plus furosemide 40 mg (ratio 100:40); large-volume paracentesis (>5 L) with albumin 6-8 g per liter removed.'
        ],
        interventional: [
          'Liver transplantation for MELD-Na ≥15 with decompensation, HRS-AKI, refractory ascites or recurrent HE; simultaneous liver-kidney if prolonged dialysis.',
          'TIPS for refractory ascites or recurrent variceal bleeding; pre-emptive TIPS within 72 h for Child C 10-13 or Child B with active bleeding.',
          'Avoid TIPS with bilirubin >5 mg/dL, severe hepatic encephalopathy or heart failure.',
          'Renal replacement therapy as a bridge to transplant only.'
        ]
      }
    },
    {
      id: 'alf',
      name: 'Acute Liver Failure',
      definition: 'INR ≥1.5 plus any degree of hepatic encephalopathy in a patient without pre-existing cirrhosis and illness duration under 26 weeks. Hyperacute <7 days, acute 7-28 days, subacute >28 days.',
      etiology: ['Acetaminophen (leading cause in US and UK)', 'Idiosyncratic drug-induced liver injury (isoniazid, amoxicillin-clavulanate, anti-epileptics)', 'Viral hepatitis A, B, E (pregnancy) and HSV', 'Autoimmune hepatitis, Wilson disease, Budd-Chiari syndrome, ischemic hepatitis', 'Amanita mushrooms, acute fatty liver and HELLP in pregnancy'],
      riskFactors: ['Unintentional repeated supratherapeutic acetaminophen (staggered overdose) with alcohol or fasting', 'Intentional overdose', 'Pregnancy (hepatitis E, AFLP)', 'Immunosuppression (HSV, HBV reactivation)'],
      pathophysiology: [
        { mechanism: 'NAPQI accumulates after glutathione depletion and causes centrilobular necrosis', sign: 'AST/ALT >3,000 U/L with early rapid rise' },
        { mechanism: 'Loss of synthetic function (factors II, V, VII, X)', sign: 'INR ≥1.5 with coagulopathy but usually low thrombotic risk' },
        { mechanism: 'Impaired gluconeogenesis and glycogen depletion', sign: 'Hypoglycemia' },
        { mechanism: 'Ammonia-driven astrocyte swelling and loss of cerebral autoregulation', sign: 'Encephalopathy, cerebral edema, intracranial hypertension (grade III-IV)' },
        { mechanism: 'Systemic inflammation and vasodilation', sign: 'Hypotension, AKI, lactic acidosis, infection' }
      ],
      diagnostics: {
        criteria: ['INR ≥1.5 plus any encephalopathy without cirrhosis and under 26 weeks of illness.', 'Acetaminophen: toxic ingestion >150 mg/kg (or 7.5-10 g in adults); Rumack-Matthew nomogram applies only to a single acute ingestion at a known time between 4 and 24 h (treatment line 150 mcg/mL at 4 h).', 'Kings College Hospital criteria (acetaminophen): arterial pH <7.30 after resuscitation, or all of INR >6.5, creatinine >3.4 mg/dL and grade III-IV encephalopathy.', 'Kings College (non-acetaminophen): INR >6.5, or any 3 of 5: age <10 or >40, indeterminate or drug etiology, jaundice-to-encephalopathy interval >7 days, INR >3.5, bilirubin >17.5 mg/dL.'],
        cutoffs: ['Hypoglycemia <60 mg/dL; arterial lactate >3.5 mmol/L after resuscitation predicts poor outcome', 'Ammonia >150-200 mcmol/L (arterial) increases herniation risk', 'AST/ALT >3,500 with low bilirubin typical in acetaminophen toxicity', 'Wilson disease: ALP/bilirubin ratio <4, AST/ALT >2.2, Coombs-negative hemolysis'],
        goldStandard: 'Clinical diagnosis with INR and encephalopathy; transjugular liver biopsy is rarely needed. Etiologic work-up includes viral serologies, HSV PCR, autoimmune markers, ceruloplasmin and hepatic Doppler ultrasound.'
      },
      management: {
        acute: [
          'ICU care and early call to a transplant center; do not wait for criteria to be met.',
          'IV N-acetylcysteine 150 mg/kg over 60 min, then 50 mg/kg over 4 h, then 100 mg/kg over 16 h; continue until INR <2 and encephalopathy resolves; start in any ALF of unknown etiology with grade I-II encephalopathy.',
          'Glucose infusion to keep >100 mg/dL; correct hypoglycemia immediately.',
          'Activated charcoal 1 g/kg if presentation within 1-2 h of a large ingestion.',
          'Do not correct INR with FFP unless bleeding or invasive procedure; INR is the prognostic marker.'
        ],
        definitive: [
          'Cerebral edema: head of bed 30 degrees, avoid hypotonic fluids, hypertonic saline (target sodium 145-155 mmol/L), mannitol 0.25-0.5 g/kg for an ICP surge, ICP monitoring in selected grade III-IV patients.',
          'Intubate for grade III-IV encephalopathy; avoid sedation otherwise.',
          'Treat infection aggressively; renal replacement therapy (continuous) for AKI.',
          'Acyclovir for suspected HSV; delivery for AFLP or HELLP; plasma exchange in selected patients.'
        ],
        interventional: ['Emergency liver transplantation (status 1A) for patients meeting Kings College criteria or deteriorating despite support', 'Contraindications: uncontrolled sepsis, severe cerebral herniation, irreversible extrahepatic organ failure', 'Plasma exchange high-volume as a bridge in selected cases', 'ICP monitoring in coagulopathy requires cautious factor replacement']
      }
    },
    {
      id: 'gallbladder',
      name: 'Acute Cholecystitis vs. Biliary Colic',
      definition: 'Biliary colic is transient cystic duct obstruction by a stone without inflammation. Acute cholecystitis is gallbladder inflammation, usually from persistent cystic duct obstruction (calculous in over 90%).',
      etiology: ['Gallstones (cholesterol or pigment)', 'Acalculous cholecystitis in critical illness, burns, TPN, sepsis', 'Complications: gangrenous or emphysematous (diabetics), perforation, Mirizzi syndrome, gallstone ileus'],
      riskFactors: ['Female sex, fertility, age >40, obesity (the four Fs)', 'Rapid weight loss, pregnancy, hemolytic disease', 'Diabetes (higher complication rate)', 'Prolonged fasting or total parenteral nutrition'],
      pathophysiology: [
        { mechanism: 'Stone intermittently obstructs the cystic duct and the gallbladder contracts against it', sign: 'Biliary colic: steady 30 minute to 5 hour postprandial pain' },
        { mechanism: 'Persistent obstruction with chemical irritation and bacterial overgrowth', sign: 'Fever, leukocytosis, Murphy sign' },
        { mechanism: 'Wall edema, ischemia and necrosis', sign: 'Wall thickening >4 mm, pericholecystic fluid, gangrene, perforation' },
        { mechanism: 'Obstruction of the common hepatic duct by an impacted cystic duct stone (Mirizzi)', sign: 'Jaundice with cholecystitis' }
      ],
      diagnostics: {
        criteria: ['TG18: A local signs (Murphy sign, RUQ mass/pain/tenderness); B systemic signs (fever, elevated WBC, elevated CRP); C imaging findings. Suspected: one A plus one B. Definite: one A, one B and C.', 'Grade III: organ dysfunction (same list as cholangitis). Grade II: WBC >18,000, palpable tender RUQ mass, duration >72 h, or marked local inflammation (gangrenous, emphysematous, abscess, biliary peritonitis). Grade I: none.', 'Biliary colic: pain under 6 hours, afebrile, normal WBC and LFTs, stones on ultrasound.'],
        cutoffs: ['Ultrasound: wall >4 mm, pericholecystic fluid, sonographic Murphy sign; sensitivity about 81%', 'HIDA scan: nonvisualization of the gallbladder at 4 h (or after morphine) has sensitivity about 95%', 'Total bilirubin >4 mg/dL with CBD stones: high risk of choledocholithiasis (ASGE)', 'Lipase >3 x ULN: gallstone pancreatitis'],
        goldStandard: 'RUQ ultrasound is first-line; HIDA scan is the confirmatory functional test for equivocal ultrasound; pathology confirms diagnosis.'
      },
      management: {
        acute: [
          'IV fluids, antiemetics, analgesia (ketorolac or opioid), NPO.',
          'Antibiotics for cholecystitis: ceftriaxone 2 g daily plus metronidazole 500 mg every 8 h, or piperacillin-tazobactam for grade II-III; stop after cholecystectomy in grade I-II unless complications.',
          'Biliary colic: NSAIDs (diclofenac or ketorolac) and outpatient follow-up.',
          'Check for complications: gangrene, perforation, emphysema; diabetic patients deteriorate faster.'
        ],
        definitive: [
          'Grade I-II: early laparoscopic cholecystectomy, ideally within 72 h and up to 7 days of symptom onset.',
          'Colic: elective laparoscopic cholecystectomy to prevent recurrence (up to 50% recur within 2 years).',
          'Choledocholithiasis: ERCP before or at cholecystectomy depending on ASGE risk category.',
          'Asymptomatic gallstones: observation; prophylactic cholecystectomy only for porcelain gallbladder, polyps >1 cm, or large stones in selected patients.'
        ],
        interventional: ['Grade III or high surgical risk: percutaneous cholecystostomy tube then delayed cholecystectomy', 'Conversion to open or subtotal cholecystectomy when the critical view of safety cannot be achieved', 'Urgent surgery for gangrene, perforation or emphysematous cholecystitis', 'Postpone surgery in cirrhosis Child C or unfit patients: drainage']
      }
    }
  ],
  differentials: {
    title: 'Jaundice and right upper quadrant pain: hepatobiliary diagnoses and mimics',
    rows: [
      { condition: 'Acute cholangitis', history: 'Fever with rigors, jaundice, RUQ pain; prior stones, ERCP, stent', exam: 'Charcot triad; Reynolds pentad adds hypotension and confusion', ecgLabs: 'Bilirubin ≥2, ALP and GGT >1.5 x ULN, WBC high or low, platelets falling, positive blood cultures', imagingFirstLine: 'RUQ ultrasound: dilated CBD >6 mm, stones', imagingGoldStandard: 'ERCP (diagnostic and therapeutic); MRCP/EUS if stable', contraindications: 'Delaying drainage for imaging; sphincterotomy with INR >1.5 or platelets <50,000; surgery as first step in septic patient' },
      { condition: 'Acute cholecystitis', history: 'Constant RUQ pain over 6 hours after fatty meal, fever, nausea', exam: 'Murphy sign, RUQ guarding, palpable mass if >72 h', ecgLabs: 'WBC 12-15, CRP up; mild ALT/ALP rise; bilirubin usually <3', imagingFirstLine: 'US: stones, wall >4 mm, pericholecystic fluid, sonographic Murphy', imagingGoldStandard: 'HIDA scan (nonvisualization of gallbladder)', contraindications: 'Delayed cholecystectomy beyond 7 days when fit; early surgery in unstable septic patient (drain instead); morphine before HIDA interpretation if not accounting for false positives' },
      { condition: 'Biliary colic / choledocholithiasis', history: 'Postprandial epigastric or RUQ pain lasting 30 min to 5 h, resolves; jaundice if CBD stone', exam: 'Afebrile, mild tenderness, no peritonism', ecgLabs: 'Normal WBC; if CBD stone: bilirubin >4 mg/dL, ALP and ALT up', imagingFirstLine: 'US (CBD >6 mm), liver tests', imagingGoldStandard: 'MRCP or EUS; ERCP when high risk (ASGE: CBD stone seen, cholangitis, or bilirubin >4 with dilated CBD)', contraindications: 'ERCP for low-risk patients (pancreatitis risk 3-5%); NSAIDs in renal failure or cirrhosis' },
      { condition: 'Gallstone pancreatitis', history: 'Epigastric pain radiating to the back, vomiting; gallstones', exam: 'Epigastric tenderness, ileus, Cullen/Grey Turner late', ecgLabs: 'Lipase or amylase >3 x ULN; ALT >150 U/L suggests gallstone etiology; bilirubin up', imagingFirstLine: 'Ultrasound for stones and CBD', imagingGoldStandard: 'Contrast CT after 72 h for necrosis; EUS or MRCP for CBD stones', contraindications: 'Routine prophylactic antibiotics; aggressive fluids beyond moderate rates; urgent ERCP without cholangitis' },
      { condition: 'Spontaneous bacterial peritonitis (decompensated cirrhosis)', history: 'Cirrhosis with ascites, fever, confusion, abdominal pain, AKI, often minimal symptoms', exam: 'Ascites, abdominal tenderness, asterixis, stigmata of chronic liver disease', ecgLabs: 'Ascitic PMN ≥250/mm³; SAAG ≥1.1; protein often <1.5; creatinine up, Na low', imagingFirstLine: 'Ultrasound for ascites and portal vein thrombosis', imagingGoldStandard: 'Diagnostic paracentesis with fluid cell count and culture', contraindications: 'FFP before paracentesis; large-volume paracentesis without albumin; NSAIDs, ACEi/ARB; diuretics in AKI' },
      { condition: 'Acute liver failure (acetaminophen)', history: 'Nausea, malaise, ingestion (single or staggered), then confusion; alcohol or fasting', exam: 'Jaundice, asterixis, hypoglycemia, grade I-IV encephalopathy', ecgLabs: 'AST/ALT >3,000, INR ≥1.5, lactate up, pH <7.30 poor prognosis, creatinine up', imagingFirstLine: 'Hepatic Doppler ultrasound (exclude Budd-Chiari)', imagingGoldStandard: 'Clinical diagnosis; nomogram if single acute ingestion at known time', contraindications: 'FFP to correct INR (masks prognosis); sedatives without intubation; stopping NAC because acetaminophen level is low in delayed or staggered presentations' },
      { condition: 'Alcohol-associated hepatitis', history: 'Recent heavy alcohol use, jaundice, tender hepatomegaly, fever', exam: 'Jaundice, tender liver, ascites, malnutrition', ecgLabs: 'AST:ALT >2 with AST <300; bilirubin >3; INR up; Maddrey DF >32 or MELD >20', imagingFirstLine: 'Ultrasound to exclude obstruction', imagingGoldStandard: 'Clinical diagnosis; biopsy if uncertain', contraindications: 'Prednisolone 40 mg for 28 days with active infection, GI bleeding, AKI (creatinine >2); stop at day 7 if Lille >0.45' },
      { condition: 'Extra-organ mimics: inferior MI, right lower lobe pneumonia, Fitz-Hugh-Curtis', history: 'Dyspnea or exertional pain; cough and fever; pelvic infection in young women', exam: 'Pleural rub, crackles, cervical motion tenderness; diaphoresis', ecgLabs: 'ST elevation in II, III, aVF with troponin rise; leukocytosis; normal LFTs', imagingFirstLine: 'ECG and chest radiograph', imagingGoldStandard: 'Coronary angiography; CT chest; laparoscopy or NAAT for Chlamydia/Gonorrhea', contraindications: 'Missing MI because pain is RUQ; NSAIDs and antibiotics without ECG in an older diabetic with epigastric pain' }
    ]
  },
  pearls: [
    'In any cirrhotic with ascites admitted to hospital, perform a diagnostic paracentesis within 12 hours; SBP can present as confusion or AKI with no pain.',
    'SBP needs albumin 1.5 g/kg on day 1 and 1 g/kg on day 3 together with ceftriaxone; albumin lowers HRS-AKI and mortality.',
    'INR in acute liver failure is a prognostic marker; correct it only for bleeding or procedures.',
    'N-acetylcysteine helps in non-acetaminophen ALF as well, particularly in early encephalopathy.',
    'Charcot triad is present in only about 50-70% of cholangitis; elderly patients may present with confusion or hypotension alone.',
    'Biliary colic that lasts more than 6 hours with fever is cholecystitis until proven otherwise.',
    'A normal ultrasound does not exclude cholangitis: the CBD can be nondilated early; a CBD >6 mm (up to 10 mm after cholecystectomy) is the cutoff.',
    'Painless jaundice with a palpable non-tender gallbladder is a malignancy until proven otherwise (Courvoisier sign).',
    'AST:ALT >2 with AST <300 U/L favors alcohol; AST/ALT in the thousands points to acetaminophen, ischemia or viral causes.',
    'Hepatorenal syndrome is a diagnosis of exclusion: give 2 days of albumin and stop diuretics before labeling HRS.'
  ],
  pitfalls: [
    { trap: 'Calling cholangitis "just cholecystitis" and planning cholecystectomy', why: 'Obstructed infected bile needs drainage; operating in a septic patient raises mortality', fix: 'Apply TG18 criteria; give antibiotics and arrange ERCP drainage, then cholecystectomy later.' },
    { trap: 'Giving FFP to cirrhotic patients before paracentesis or central lines', why: 'INR does not predict bleeding in cirrhosis, FFP adds volume and portal pressure', fix: 'Paracentesis is safe regardless of INR and platelets in most patients.' },
    { trap: 'Missing SBP because the abdomen is soft and the patient is afebrile', why: 'Up to one-third have no abdominal pain; confusion and AKI may be the only signs', fix: 'Paracentesis for any decompensation, and count PMN before antibiotics.' },
    { trap: 'Restarting diuretics or giving IV furosemide in AKI with ascites', why: 'Diuretics worsen intravascular depletion and precipitate HRS-AKI', fix: 'Withdraw diuretics, give albumin, and look for infection or bleeding.' },
    { trap: 'Using the Rumack-Matthew nomogram in a staggered or unknown-time overdose', why: 'The nomogram is valid only for a single acute ingestion at a known time between 4 and 24 h', fix: 'Treat with NAC if the level is detectable or AST/ALT are elevated.' },
    { trap: 'Stopping NAC because the acetaminophen level is low', why: 'Late presenters have undetectable levels despite massive injury', fix: 'Continue NAC until INR <2 and encephalopathy clears.' },
    { trap: 'Reading a normal-sized CBD on ultrasound as excluding stones', why: 'Ultrasound sensitivity for CBD stones is poor (about 50%); gas or obesity obscures the view', fix: 'Use MRCP or EUS for intermediate risk; go directly to ERCP for high-risk ASGE features.' },
    { trap: 'Attributing a RUQ pain and jaundice in an older diabetic to gallstones before ECG', why: 'Inferior MI can mimic upper abdominal pain', fix: 'Obtain an ECG and troponin in all older patients with epigastric or RUQ pain.' }
  ],
  cases: liverCases,
  references: [
    { title: 'Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis', source: 'J Hepatobiliary Pancreat Sci', kind: 'Guideline', url: pubmed('Tokyo Guidelines 2018 diagnostic criteria and severity grading of acute cholangitis') },
    { title: 'Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis', source: 'J Hepatobiliary Pancreat Sci', kind: 'Guideline', url: pubmed('Tokyo Guidelines 2018 diagnostic criteria and severity grading of acute cholecystitis') },
    { title: 'Tokyo Guidelines 2018: antimicrobial therapy for acute cholangitis and cholecystitis', source: 'J Hepatobiliary Pancreat Sci', kind: 'Guideline', url: pubmed('Tokyo Guidelines 2018 antimicrobial therapy for acute cholangitis and cholecystitis') },
    { title: 'ASGE guideline on the role of endoscopy in the evaluation and management of choledocholithiasis (2019)', source: 'ASGE', kind: 'Guideline', url: pubmed('ASGE guideline on the role of endoscopy in the evaluation and management of choledocholithiasis') },
    { title: 'Diagnosis, Evaluation, and Management of Ascites, Spontaneous Bacterial Peritonitis and Hepatorenal Syndrome: 2021 Practice Guidance', source: 'AASLD', kind: 'Guideline', url: pubmed('Diagnosis Evaluation and Management of Ascites Spontaneous Bacterial Peritonitis and Hepatorenal Syndrome 2021 Practice Guidance AASLD') },
    { title: 'EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis', source: 'EASL', kind: 'Guideline', url: pubmed('EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis') },
    { title: 'ACG Clinical Guideline: Acute Liver Failure', source: 'ACG', kind: 'Guideline', url: pubmed('ACG Clinical Guideline Acute Liver Failure') },
    { title: 'Hepatic encephalopathy in chronic liver disease: 2014 practice guideline by AASLD and EASL', source: 'AASLD/EASL', kind: 'Guideline', url: pubmed('Hepatic encephalopathy in chronic liver disease 2014 practice guideline AASLD EASL') },
    { title: 'ACG Clinical Guideline: Alcohol-Associated Liver Disease', source: 'ACG', kind: 'Guideline', url: pubmed('ACG Clinical Guideline Alcohol-Associated Liver Disease') },
    { title: 'Acute cholangitis: clinical manifestations, diagnosis, and treatment', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute cholangitis diagnosis treatment') },
    { title: 'Spontaneous bacterial peritonitis in adults: treatment and prophylaxis', source: 'UpToDate', kind: 'UpToDate', url: uptodate('spontaneous bacterial peritonitis treatment prophylaxis') },
    { title: 'Hepatorenal syndrome: diagnosis and treatment', source: 'UpToDate', kind: 'UpToDate', url: uptodate('hepatorenal syndrome treatment terlipressin') },
    { title: 'Acute liver failure in adults: management and prognosis', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute liver failure management N-acetylcysteine') },
    { title: 'Acute cholecystitis: diagnosis and management', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute calculous cholecystitis diagnosis treatment') }
  ]
}
