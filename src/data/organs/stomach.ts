import type { OrganClinicalModule } from '../../types/clinical'
import { stomachCases } from './cases/stomachCases'

const uptodate = (q: string) => `https://www.uptodate.com/contents/search?search=${encodeURIComponent(q)}`
const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`

export const stomach: OrganClinicalModule = {
  id: 'stomach',
  name: 'Upper GI & Pancreas',
  system: 'gi',
  presentation: 'Acute abdomen and hematemesis: peptic ulcer and variceal bleeding, acute pancreatitis, acute mesenteric ischemia and perforated peptic ulcer.',
  bedside: {
    steps: [
      { phase: 'Stabilize', title: 'ABCDE, shock and source control', items: [
        'Airway: ongoing hematemesis with altered mental status, GCS ≤8 or aspiration risk needs intubation before endoscopy.',
        'Circulation: shock index (HR/SBP) >1, SBP <90 mmHg, or lactate >2 mmol/L means resuscitate first. Two large-bore IVs, type and crossmatch, send lactate, coagulation, and troponin/ECG.',
        'Transfusion is restrictive: hemoglobin threshold 7 g/dL (8 g/dL with cardiovascular disease); over-transfusion raises portal pressure and rebleeding in variceal bleeding.',
        'Peritonitis (board-like rigidity, rebound, free air) or pain out of proportion to exam means a surgical abdomen: involve surgery immediately.',
        'Red flags: SBP <90, HR >120, hemoglobin <7, INR >1.5, lactate >4, fever with jaundice, persistent vomiting with abdominal distention, ongoing bleeding after resuscitation.'] },
      { phase: 'History', title: 'Pain pattern, bleeding and risk factors', items: [
        'Epigastric pain relieved or worsened by meals, NSAID or aspirin use, anticoagulants, steroids, H. pylori, alcohol, smoking: peptic ulcer.',
        'Known cirrhosis, alcohol use, prior variceal banding or portal hypertension: variceal bleeding.',
        'Gallstones, heavy alcohol, hypertriglyceridemia, recent ERCP, new drugs (azathioprine, valproate, GLP-1 agonists): pancreatitis. Pain radiates to the back and improves leaning forward.',
        'Atrial fibrillation off anticoagulation, recent MI or heart failure, postprandial pain with weight loss, vasopressors: mesenteric ischemia.',
        'Sudden "knife-like" epigastric pain, prior ulcer, NSAIDs: perforation. Retching then hematemesis: Mallory-Weiss tear; forceful vomiting with chest pain: Boerhaave.'] },
      { phase: 'Examine', title: 'Abdominal and systemic exam', items: [
        'Peritoneal signs: involuntary guarding, rigidity (perforation), rebound. Pain out of proportion to a soft abdomen suggests early mesenteric ischemia.',
        'Cullen and Grey Turner signs (severe pancreatitis with hemorrhage); epigastric tenderness; ileus.',
        'Stigmata of chronic liver disease (spider angiomata, palmar erythema, ascites, splenomegaly, caput medusae, asterixis).',
        'Rectal exam: melena or hematochezia (brisk upper bleed). Orthostasis, pallor, cool extremities.',
        'Irregularly irregular pulse (embolic mesenteric ischemia); vascular bruits; pulsatile mass (AAA).'] },
      { phase: 'Test', title: 'Initial bedside and laboratory tests', items: [
        'CBC (hemoglobin may lag after acute bleeding), BUN:Cr >30 supports upper GI bleeding, INR, platelets, type and crossmatch, liver tests, albumin.',
        'Lipase (>3 x ULN supports pancreatitis), calcium, triglycerides, glucose, creatinine, lactate, venous blood gas, troponin and ECG (inferior MI mimic).',
        'Upright chest radiograph for free air (sensitivity about 70-80%); CT abdomen with IV contrast is the most sensitive test for perforation, pancreatitis complications and mesenteric ischemia (CT angiography).',
        'Risk scores: Glasgow-Blatchford (GBS), AIMS65, Rockall for GI bleeding; BISAP and modified Marshall score for pancreatitis; Boey score for perforation.',
        'Bedside ultrasound for gallstones, CBD diameter, free fluid, aortic aneurysm.'] }
    ],
    nextBestStep: [
      { when: 'Hematemesis in cirrhosis with hypotension', action: 'Suspected variceal bleed: octreotide 50 mcg IV then 50 mcg/h, ceftriaxone 1 g/day, restrictive transfusion (Hb 7-8), airway protection, and endoscopy with band ligation within 12 hours.', urgent: true },
      { when: 'Hematemesis or melena without liver disease and unstable', action: 'Resuscitate, IV pantoprazole 80 mg, erythromycin 250 mg IV 30-120 min before endoscopy, and EGD within 24 hours (after stabilization); Forrest Ia-IIb lesions need endoscopic therapy.', urgent: true },
      { when: 'Pain out of proportion to a soft abdomen with AF, lactate rising or metabolic acidosis', action: 'Acute mesenteric ischemia: unfractionated heparin 80 U/kg bolus, broad-spectrum antibiotics, immediate biphasic CT angiography (do not wait for creatinine), and urgent vascular/IR/surgical revascularization.', urgent: true },
      { when: 'Board-like rigidity, free air on radiograph or CT', action: 'Perforated peptic ulcer: NPO, IV fluids, IV pantoprazole 40 mg, piperacillin-tazobactam 4.5 g, urgent laparoscopic or open omental patch repair.', urgent: true },
      { when: 'Epigastric pain radiating to the back with lipase >3 x ULN', action: 'Acute pancreatitis (Atlanta): goal-directed lactated Ringer, analgesia, early oral feeding, severity assessment for organ failure, ultrasound for gallstones, ERCP only for cholangitis or persistent obstruction.' },
      { when: 'Ileus or distension with mesenteric ischemia mimic and normal lactate', action: 'Obtain CT and surgical review; a normal lactate does not exclude early ischemia (lactate is late).' },
      { when: 'GBS 0-1 and hemodynamically stable', action: 'Low-risk bleeding (ACG): outpatient endoscopy; otherwise admit.' }
    ]
  },
  pathologies: [
    {
      id: 'ulcer-bleed',
      name: 'Upper GI Bleed: Peptic Ulcer',
      definition: 'Bleeding proximal to the ligament of Treitz from a duodenal or gastric ulcer. Presents with hematemesis, melena or hemodynamic instability.',
      etiology: ['H. pylori infection (about 50-60%)', 'NSAIDs and aspirin (about 25%)', 'Stress ulcers (ICU, ventilation, coagulopathy)', 'Zollinger-Ellison syndrome, malignancy, Dieulafoy lesion'],
      riskFactors: ['NSAID, aspirin, anticoagulant or SSRI use', 'H. pylori, age >65, prior ulcer', 'Alcohol, smoking, corticosteroids', 'Critical illness'],
      pathophysiology: [
        { mechanism: 'Ulcer erodes into a submucosal artery', sign: 'Hematemesis, coffee-ground vomitus, melena' },
        { mechanism: 'Blood volume loss with sympathetic activation', sign: 'Tachycardia, hypotension, orthostasis, pallor, syncope' },
        { mechanism: 'Blood protein digested in gut with BUN rise', sign: 'BUN:Cr >30' },
        { mechanism: 'Mucosal injury from acid, H. pylori or reduced prostaglandin protection', sign: 'Epigastric pain, dyspepsia' }
      ],
      diagnostics: {
        criteria: ['Glasgow-Blatchford Score: BUN (mg/dL) 18.2-22.3 = 2, 22.4-27.9 = 3, 28-69.9 = 4, ≥70 = 6; hemoglobin men 12-12.9 = 1, 10-11.9 = 3, <10 = 6 (women 10-11.9 = 1, <10 = 6); SBP 100-109 = 1, 90-99 = 2, <90 = 3; HR ≥100 = 1; melena = 1; syncope = 2; hepatic disease = 2; cardiac failure = 2. GBS 0-1 = low risk for outpatient care.', 'AIMS65: albumin <3.0 g/dL, INR >1.5, altered mental status, SBP ≤90, age ≥65; each = 1 point; mortality rises from <1% to over 20%.', 'Forrest classification at endoscopy: Ia spurting, Ib oozing, IIa visible vessel, IIb adherent clot, IIc flat pigmented spot, III clean base.'],
        cutoffs: ['Hemoglobin transfusion threshold 7 g/dL (8 g/dL if cardiovascular disease)', 'Endoscopy within 24 hours of presentation after resuscitation', 'Rebleeding risk: Forrest Ia/Ib about 55%, IIa about 43%, IIb about 22%, IIc about 10%, III about 5%', 'INR >2.5 warrants reversal; platelets <50,000 consider transfusion'],
        goldStandard: 'Esophagogastroduodenoscopy (diagnostic and therapeutic).'
      },
      management: {
        acute: [
          'Resuscitate: two large-bore IVs, crystalloid, restrictive transfusion (Hb <7 g/dL), correct coagulopathy (PCC and vitamin K for warfarin).',
          'IV pantoprazole 80 mg bolus; after endoscopic therapy high-dose PPI (80 mg bolus then 8 mg/h or 40 mg twice daily) for 72 hours.',
          'Erythromycin 250 mg IV 30-120 minutes before endoscopy improves visualization.',
          'Hold NSAIDs and aspirin for primary prevention; continue aspirin for secondary prevention, resuming within 1-7 days.'
        ],
        definitive: [
          'Endoscopic therapy for Forrest Ia-IIb: epinephrine injection plus mechanical clip or thermal coagulation (dual therapy); hemostatic powder as rescue.',
          'Forrest IIc and III: no endoscopic therapy; early feeding and discharge.',
          'H. pylori testing and eradication; repeat endoscopy to confirm gastric ulcer healing and biopsy to exclude malignancy.',
          'PPI twice daily for 14 days then once daily; PPI co-therapy if NSAID must continue.'
        ],
        interventional: ['Repeat endoscopy for rebleeding (about 10-15%)', 'Transcatheter angiographic embolization if endoscopic therapy fails twice', 'Surgery for refractory hemorrhage (oversewing or gastrectomy)', 'Hemospray or over-the-scope clip for refractory lesions']
      }
    },
    {
      id: 'variceal',
      name: 'Esophageal Variceal Hemorrhage',
      definition: 'Rupture of dilated submucosal esophageal or gastric veins from portal hypertension (hepatic venous pressure gradient ≥10 mmHg for varices, ≥12 mmHg for bleeding). Mortality about 15-20% at 6 weeks.',
      etiology: ['Cirrhosis (alcohol, viral hepatitis, MASLD)', 'Portal or splenic vein thrombosis, Budd-Chiari syndrome', 'Schistosomiasis, non-cirrhotic portal hypertension'],
      riskFactors: ['Large varices (≥5 mm), red wale marks, Child-Pugh C', 'Alcohol use, active infection', 'Coagulopathy, hepatocellular carcinoma', 'Failure of non-selective beta-blocker prophylaxis'],
      pathophysiology: [
        { mechanism: 'Portal pressure rises and collateral veins dilate and thin', sign: 'Large varices; wall tension causes rupture' },
        { mechanism: 'Torrential arterial-pressure-independent bleeding', sign: 'Painless massive hematemesis, hemodynamic collapse' },
        { mechanism: 'Blood load and bacterial translocation', sign: 'Hepatic encephalopathy, infection, AKI' },
        { mechanism: 'Over-transfusion increases portal pressure', sign: 'Rebleeding and worse outcomes' }
      ],
      diagnostics: {
        criteria: ['Hematemesis in known or suspected cirrhosis; confirm at endoscopy: active bleeding from a varix, white nipple sign, or varices with blood and no other source.', 'Child-Pugh C (10-15 points) or B with active bleeding identifies high risk of failure; MELD-Na and CTP guide TIPS.', 'Gastric varices classified by Sarin (GOV1, GOV2, IGV1, IGV2).'],
        cutoffs: ['EGD within 12 hours of presentation', 'Octreotide 50 mcg bolus then 50 mcg/h for 2-5 days (or terlipressin 2 mg every 4 hours then 1 mg every 4 hours)', 'Hemoglobin target 7-8 g/dL', 'Pre-emptive TIPS within 72 hours (ideally 24 h) for Child-Pugh C 10-13, or Child-Pugh B >7 with active bleeding at endoscopy'],
        goldStandard: 'Upper endoscopy; hepatic venous pressure gradient measurement for prognosis.'
      },
      management: {
        acute: [
          'Airway protection; two large-bore IVs; restrictive transfusion (Hb 7-8 g/dL); avoid saline overload.',
          'Vasoactive drug as early as possible (octreotide or terlipressin) and continue for 2-5 days.',
          'Antibiotic prophylaxis: ceftriaxone 1 g/day for up to 7 days (reduces mortality and rebleeding).',
          'Erythromycin 250 mg IV before endoscopy; lactulose to prevent encephalopathy.',
          'Balloon tamponade (Sengstaken-Blakemore) only as a bridge (≤24 hours) for uncontrolled bleeding; self-expanding esophageal stent as alternative.'
        ],
        definitive: [
          'Endoscopic variceal ligation (band ligation) at index endoscopy; cyanoacrylate injection for gastric varices.',
          'Secondary prophylaxis: non-selective beta-blocker (propranolol or carvedilol) plus repeat band ligation every 2-4 weeks until eradication.',
          'Treat the liver disease: alcohol abstinence, antivirals, transplant referral.',
          'Avoid NSAIDs and over-sedation; manage ascites and encephalopathy.'
        ],
        interventional: ['Pre-emptive TIPS within 72 hours for high-risk patients (Child C 10-13 or B with active bleeding)', 'Rescue TIPS for failed endoscopic and medical therapy', 'BRTO for gastric varices with gastro-renal shunt', 'Liver transplantation evaluation']
      }
    },
    {
      id: 'pancreatitis',
      name: 'Acute Pancreatitis (Revised Atlanta)',
      definition: 'Acute inflammation of the pancreas with variable involvement of peripancreatic tissue and remote organs. Diagnosis requires two of three: characteristic pain, lipase or amylase >3 x ULN, characteristic imaging.',
      etiology: ['Gallstones and microlithiasis (about 40%)', 'Alcohol (about 30%)', 'Hypertriglyceridemia (TG >1,000 mg/dL), hypercalcemia', 'Post-ERCP, drugs (azathioprine, valproate, GLP-1 agonists, thiazides), trauma, autoimmune, scorpion sting'],
      riskFactors: ['Gallstones, obesity, female sex (gallstone)', 'Heavy alcohol use, smoking', 'Hypertriglyceridemia, diabetes', 'Prior pancreatitis, genetic variants (PRSS1, SPINK1)'],
      pathophysiology: [
        { mechanism: 'Premature intrapancreatic trypsinogen activation causes autodigestion', sign: 'Severe epigastric pain radiating to the back, relieved leaning forward' },
        { mechanism: 'Release of enzymes into blood', sign: 'Lipase or amylase >3 x ULN' },
        { mechanism: 'Systemic inflammatory response and capillary leak (third spacing)', sign: 'Hypovolemia, tachycardia, ARDS, AKI, hypocalcemia' },
        { mechanism: 'Retroperitoneal hemorrhage and fat saponification', sign: 'Cullen and Grey Turner signs, hypocalcemia' },
        { mechanism: 'Necrosis and infection', sign: 'Fever, leukocytosis, gas in necrosis after week 2' }
      ],
      diagnostics: {
        criteria: ['Revised Atlanta: any two of (1) epigastric pain, (2) lipase or amylase >3 x ULN, (3) imaging evidence.', 'Severity: mild (no organ failure, no local or systemic complications); moderately severe (transient organ failure <48 h and/or local complications); severe (persistent organ failure >48 h).', 'Organ failure by modified Marshall score ≥2: respiratory PaO2/FiO2 ≤300; renal creatinine ≥1.9 mg/dL; cardiovascular SBP <90 mmHg not fluid-responsive.', 'BISAP (1 point each): BUN >25 mg/dL, impaired mental status, SIRS ≥2, age >60, pleural effusion; ≥3 predicts higher mortality.'],
        cutoffs: ['ALT >150 U/L suggests gallstone etiology (positive predictive value about 85%)', 'Triglycerides >1,000 mg/dL cause pancreatitis; calcium >12 mg/dL', 'CECT after 72 hours for necrosis; walled-off necrosis after 4 weeks', 'Hematocrit >44% and BUN rising at 24 hours predict severe disease'],
        goldStandard: 'Clinical diagnosis with lipase; contrast-enhanced CT or MRI for complications (not required at presentation); endoscopic ultrasound or MRCP for etiology.'
      },
      management: {
        acute: [
          'Goal-directed moderate fluid resuscitation with lactated Ringer: 10 mL/kg bolus if hypovolemic then 1.5 mL/kg/h (WATERFALL: aggressive 20 mL/kg then 3 mL/kg/h increases fluid overload without benefit).',
          'Analgesia: opioids are safe (hydromorphone, fentanyl); avoid NSAIDs in AKI.',
          'Early oral feeding within 24 hours as tolerated; enteral (nasogastric or nasojejunal) nutrition if oral intake not feasible; avoid TPN.',
          'No prophylactic antibiotics; give antibiotics only for infected necrosis or cholangitis.',
          'ERCP within 24 hours only for cholangitis; not routine for gallstone pancreatitis without obstruction.'
        ],
        definitive: [
          'Mild gallstone pancreatitis: cholecystectomy during the same admission; severe or with collections: delay until collections resolve (about 6 weeks).',
          'Hypertriglyceridemia (TG >1,000): insulin infusion, plasmapheresis if refractory, fibrate and lipid control.',
          'Alcohol cessation counseling; remove offending drug; manage hypercalcemia.',
          'Pancreatic exocrine insufficiency and diabetes follow-up after severe disease.'
        ],
        interventional: ['Infected necrosis: step-up approach (percutaneous or endoscopic drainage, then minimally invasive necrosectomy), delay at least 4 weeks when possible', 'Endoscopic cystgastrostomy for symptomatic pseudocyst', 'Cholecystectomy; ERCP with sphincterotomy for persistent CBD obstruction', 'Abdominal compartment syndrome: decompressive laparotomy']
      }
    },
    {
      id: 'mesenteric',
      name: 'Acute Mesenteric Ischemia',
      definition: 'Sudden reduction in intestinal perfusion causing ischemia and infarction. Mortality 50-80% when diagnosis is delayed beyond 6-12 hours.',
      etiology: ['Superior mesenteric artery embolus (about 50%; atrial fibrillation, endocarditis, recent MI)', 'SMA thrombosis on atherosclerosis (15-25%)', 'Non-occlusive mesenteric ischemia (about 20%; shock, vasopressors, digoxin, cocaine)', 'Mesenteric venous thrombosis (5-15%; hypercoagulable states, cirrhosis, malignancy)'],
      riskFactors: ['Atrial fibrillation without anticoagulation', 'Atherosclerotic disease, heart failure', 'Low-flow states, vasopressor use', 'Hypercoagulable states, prior abdominal surgery'],
      pathophysiology: [
        { mechanism: 'Arterial occlusion causes mucosal ischemia first (visceral pain via splanchnic afferents)', sign: 'Severe abdominal pain out of proportion to a soft, minimally tender abdomen; gut emptying (vomiting, diarrhea)' },
        { mechanism: 'Transmural necrosis within 6-12 hours', sign: 'Peritonitis, fever, bloody stools, shock' },
        { mechanism: 'Anaerobic metabolism and bacterial translocation', sign: 'Lactic acidosis, leukocytosis, sepsis' },
        { mechanism: 'Embolus lodges distal to the middle colic branch', sign: 'Spares the proximal jejunum and transverse colon' }
      ],
      diagnostics: {
        criteria: ['Suspected clinically: abrupt abdominal pain out of proportion with risk factors; do not wait for lactate elevation (late finding).', 'Biphasic CT angiography (arterial and venous phases): filling defects, bowel wall thickening, pneumatosis, portal venous gas.', 'Lactate and D-dimer are sensitive but not specific; normal lactate does not exclude early ischemia.'],
        cutoffs: ['CTA sensitivity 93-96% and specificity 96-100%', 'Lactate >2 mmol/L (late); metabolic acidosis with pH <7.3 indicates transmural ischemia', 'WBC >15,000 common; creatinine rise', 'Revascularization within 6 hours has the best bowel salvage'],
        goldStandard: 'CT angiography (first-line); conventional angiography is therapeutic and diagnostic.'
      },
      management: {
        acute: [
          'Fluid resuscitation, NPO, nasogastric decompression, broad-spectrum antibiotics (piperacillin-tazobactam or carbapenem).',
          'Unfractionated heparin 80 U/kg bolus then infusion immediately, unless active contraindication, even before imaging when suspicion is high.',
          'Avoid vasopressors that worsen splanchnic vasoconstriction (vasopressin, high-dose norepinephrine) when possible.',
          'Correct acidosis and electrolytes; urgent surgical, vascular and IR consultation.'
        ],
        definitive: [
          'Embolus: open embolectomy (Fogarty catheter) or endovascular aspiration/thrombolysis; thrombosis: stenting or bypass.',
          'Mesenteric venous thrombosis: anticoagulation for at least 3-6 months; laparotomy only for peritonitis.',
          'NOMI: treat underlying cause, intra-arterial papaverine 30-60 mg/h.',
          'Long-term anticoagulation for AF.'
        ],
        interventional: ['Laparotomy with resection of nonviable bowel when peritonitis is present or revascularization fails', 'Second-look laparotomy within 24-48 hours', 'Hybrid revascularization (retrograde stenting with laparotomy)', 'Damage control with temporary abdominal closure']
      }
    },
    {
      id: 'perforation',
      name: 'Perforated Peptic Ulcer',
      definition: 'Full-thickness ulcer perforation causing chemical then bacterial peritonitis. Delay beyond 12 hours markedly raises mortality.',
      etiology: ['NSAID and aspirin use', 'H. pylori', 'Steroids, smoking, ICU stress ulcers', 'Gastric malignancy'],
      riskFactors: ['NSAID use, prior ulcer disease', 'Age >65, comorbidity', 'Smoking and alcohol', 'Cocaine and methamphetamine'],
      pathophysiology: [
        { mechanism: 'Gastric acid and contents spill into the peritoneum', sign: 'Sudden severe epigastric pain, board-like rigidity' },
        { mechanism: 'Gas escapes into the peritoneal cavity', sign: 'Free air under the diaphragm' },
        { mechanism: 'Bacterial peritonitis after 6-12 hours', sign: 'Fever, tachycardia, hypotension, septic shock' },
        { mechanism: 'Fluid sequestration and ileus', sign: 'Distension, tachycardia, oliguria' }
      ],
      diagnostics: {
        criteria: ['Sudden severe epigastric pain with generalized peritonitis; pneumoperitoneum on imaging.', 'Boey score: shock on admission, major comorbidity (ASA III-IV), symptoms >24 hours; 0 factors low mortality, 3 factors very high.'],
        cutoffs: ['Upright chest radiograph free air in about 70-80%; CT sensitivity about 98%', 'Time to surgery <12 hours for best outcome', 'Giant perforation >2 cm: patch repair may fail, consider resection', 'WBC >12 and lactate >2 indicate sepsis'],
        goldStandard: 'CT abdomen and pelvis with oral or IV contrast; laparoscopy.'
      },
      management: {
        acute: [
          'NPO, nasogastric decompression if vomiting, aggressive crystalloid resuscitation, urinary catheter.',
          'IV pantoprazole 40 mg (or 80 mg bolus) and broad-spectrum antibiotics (piperacillin-tazobactam 4.5 g every 6 h, or ceftriaxone plus metronidazole).',
          'Analgesia with opioids; avoid NSAIDs.',
          'Early surgical consultation; correct coagulopathy.'
        ],
        definitive: [
          'Laparoscopic or open omental (Graham) patch repair with peritoneal lavage.',
          'Biopsy gastric ulcers to exclude cancer; H. pylori testing and eradication.',
          'PPI therapy for 8 weeks; stop NSAIDs.',
          'Repeat endoscopy for gastric ulcers at 8-12 weeks.'
        ],
        interventional: ['Non-operative management (Taylor method) in selected stable patients with contained leak: NPO, NG suction, antibiotics, PPI, and water-soluble contrast swallow showing a seal', 'Resection or gastrectomy for giant perforation or malignancy', 'Damage control surgery in septic shock', 'Percutaneous drainage for residual abscess']
      }
    }
  ],
  differentials: {
    title: 'Acute abdomen and hematemesis: upper GI diagnoses and mimics',
    rows: [
      { condition: 'Bleeding peptic ulcer', history: 'Epigastric pain, NSAID or aspirin use, melena or coffee-ground emesis, prior ulcer', exam: 'Epigastric tenderness, pallor, tachycardia, melena on rectal exam', ecgLabs: 'Hb falling, BUN:Cr >30, GBS risk; H. pylori positive', imagingFirstLine: 'No imaging; endoscopy after resuscitation', imagingGoldStandard: 'EGD with Forrest classification', contraindications: 'Transfusing to Hb >10; delaying endoscopy beyond 24 h; stopping aspirin in secondary prevention; NG lavage routinely' },
      { condition: 'Variceal hemorrhage', history: 'Painless massive hematemesis, cirrhosis, alcohol use', exam: 'Ascites, spider angiomata, splenomegaly, encephalopathy, hypotension', ecgLabs: 'Thrombocytopenia, INR up, bilirubin up; Child-Pugh C common', imagingFirstLine: 'Ultrasound of liver and portal vein (after endoscopy)', imagingGoldStandard: 'EGD with banding within 12 h', contraindications: 'Over-transfusion; no antibiotics; beta-blocker during active bleeding; PPI as sole therapy; delaying octreotide' },
      { condition: 'Acute pancreatitis', history: 'Epigastric pain radiating to the back, nausea, gallstones, alcohol, TG, drugs', exam: 'Epigastric tenderness, ileus, Cullen or Grey Turner sign in severe cases', ecgLabs: 'Lipase >3 x ULN; ALT >150 (gallstone); Ca low; TG >1,000', imagingFirstLine: 'Ultrasound for gallstones and CBD', imagingGoldStandard: 'CECT after 72 h or MRI for necrosis; EUS/MRCP for etiology', contraindications: 'Prophylactic antibiotics; aggressive fluids beyond goal-directed; routine ERCP without cholangitis; early necrosectomy before 4 weeks; TPN when enteral feeding is possible' },
      { condition: 'Acute mesenteric ischemia', history: 'Sudden severe periumbilical pain, vomiting, diarrhea; AF, prior MI, vasopressor use', exam: 'Pain out of proportion to a soft abdomen; peritonitis later; bloody stool', ecgLabs: 'Lactate high (late), WBC >15, metabolic acidosis, D-dimer elevated', imagingFirstLine: 'CT abdomen: bowel wall thickening or pneumatosis', imagingGoldStandard: 'Biphasic CT angiography; conventional angiography', contraindications: 'Delaying anticoagulation; vasopressors causing vasoconstriction; waiting for creatinine before CTA; discharge for gastroenteritis' },
      { condition: 'Perforated peptic ulcer', history: 'Sudden knife-like epigastric pain, NSAIDs, prior ulcer', exam: 'Board-like rigidity, rebound, absent bowel sounds, shallow breathing', ecgLabs: 'Leukocytosis, lactate up; amylase may be mildly elevated', imagingFirstLine: 'Upright chest radiograph: free air under diaphragm', imagingGoldStandard: 'CT abdomen with contrast; laparoscopy', contraindications: 'Barium; delay beyond 12 hours; NSAIDs; endoscopy with insufflation; non-operative management in unstable patient' },
      { condition: 'Ruptured AAA / aortic dissection', history: 'Sudden severe abdominal or back pain, hypertension, vasculopath, syncope', exam: 'Pulsatile mass, hypotension, pulse deficit', ecgLabs: 'Hb falling, lactate up; normal lipase', imagingFirstLine: 'Bedside ultrasound (aortic diameter >3 cm)', imagingGoldStandard: 'CT angiography if stable; direct to OR if unstable', contraindications: 'Aggressive fluids (target SBP 70-90 in rupture); anticoagulation; delaying surgery for imaging in shock' },
      { condition: 'Boerhaave / Mallory-Weiss', history: 'Retching or forceful vomiting before hematemesis or chest pain; alcohol binge', exam: 'Subcutaneous emphysema (Boerhaave), fever, tachycardia', ecgLabs: 'Leukocytosis; pleural fluid pH <6 and amylase high', imagingFirstLine: 'Chest radiograph: pneumomediastinum, left effusion', imagingGoldStandard: 'CT chest with oral water-soluble contrast; EGD for Mallory-Weiss', contraindications: 'Barium, NG tube blind placement, oral intake, endoscopic insufflation in Boerhaave' },
      { condition: 'Extra-abdominal mimics: inferior MI, DKA, lower lobe pneumonia', history: 'Epigastric pain with diaphoresis, polyuria and vomiting, cough and fever', exam: 'Kussmaul breathing, crackles, diaphoresis', ecgLabs: 'ST elevation II, III, aVF with troponin; glucose >250, ketones, anion gap; leukocytosis', imagingFirstLine: 'ECG, chest radiograph', imagingGoldStandard: 'Coronary angiography; ABG and ketones; CT chest', contraindications: 'NSAIDs and PPIs without ECG in older diabetics; anticoagulation without excluding bleeding; opioid-only treatment before ECG' }
    ]
  },
  pearls: [
    'Hematemesis in a cirrhotic is a variceal bleed until endoscopy proves otherwise: start octreotide and ceftriaxone before the scope.',
    'Restrictive transfusion (Hb 7 g/dL) improves survival in variceal and non-variceal bleeding; over-transfusion raises portal pressure.',
    'Glasgow-Blatchford 0-1 identifies patients safe for outpatient care.',
    'Pain out of proportion to a soft abdomen is mesenteric ischemia until proven otherwise; lactate is late.',
    'Pancreatitis does not need CT at presentation; CT before 72 hours underestimates necrosis.',
    'Fluid in pancreatitis: moderate goal-directed lactated Ringer; aggressive fluids cause overload without benefit.',
    'ERCP is not indicated for gallstone pancreatitis without cholangitis or persistent obstruction.',
    'Free air is absent in about 20-30% of perforated ulcers on radiograph: use CT.',
    'Prophylactic antibiotics in pancreatitis do not prevent infected necrosis.',
    'Early oral feeding within 24 hours in pancreatitis shortens stay and lowers infection.'
  ],
  pitfalls: [
    { trap: 'Giving PPIs alone to a cirrhotic with hematemesis', why: 'Variceal bleeding needs vasoactive drugs, antibiotics and band ligation; PPI does not stop it', fix: 'Octreotide, ceftriaxone, restrictive transfusion and endoscopy within 12 hours.' },
    { trap: 'Transfusing to a hemoglobin of 10 or more in variceal bleeding', why: 'Raises portal pressure and rebleeding', fix: 'Transfuse at 7 g/dL; target 7-8.' },
    { trap: 'Waiting for the creatinine before CT angiography in suspected mesenteric ischemia', why: 'Delay costs bowel; contrast nephropathy risk is lower than infarction risk', fix: 'Obtain CTA immediately and start heparin.' },
    { trap: 'Attributing abdominal pain with a soft abdomen to gastroenteritis in an AF patient', why: 'Early mesenteric ischemia has minimal exam findings', fix: 'Consider mesenteric ischemia in any older patient with AF and severe pain.' },
    { trap: 'Aggressive fluid boluses and prophylactic antibiotics in mild pancreatitis', why: 'WATERFALL showed more fluid overload and no benefit; antibiotics add resistance', fix: 'Goal-directed moderate fluids and no prophylaxis.' },
    { trap: 'Early necrosectomy or CT-guided drainage of sterile necrosis', why: 'Worse outcomes; infection often resolves with antibiotics and delay', fix: 'Step-up approach after about 4 weeks for infected necrosis.' },
    { trap: 'Normal chest radiograph excludes perforated ulcer', why: 'About 20-30% have no visible free air', fix: 'Obtain CT abdomen with contrast.' },
    { trap: 'Giving barium for suspected perforation', why: 'Barium causes peritonitis', fix: 'Use water-soluble contrast or CT.' }
  ],
  cases: stomachCases,
  references: [
    { title: 'ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding', source: 'ACG', kind: 'Guideline', url: pubmed('ACG Clinical Guideline Upper Gastrointestinal and Ulcer Bleeding') },
    { title: 'International consensus recommendations on the management of patients with nonvariceal upper gastrointestinal bleeding (2019)', source: 'International Consensus Group', kind: 'Guideline', url: pubmed('Management of Nonvariceal Upper Gastrointestinal Bleeding Guideline Recommendations From the International Consensus Group') },
    { title: 'Baveno VII: Renewing consensus in portal hypertension', source: 'Baveno', kind: 'Guideline', url: pubmed('Baveno VII Renewing consensus in portal hypertension') },
    { title: 'Portal hypertensive bleeding in cirrhosis: risk stratification, diagnosis, and management (AASLD 2016 practice guidance)', source: 'AASLD', kind: 'Guideline', url: pubmed('Portal hypertensive bleeding in cirrhosis risk stratification diagnosis and management 2016 practice guidance AASLD') },
    { title: 'ESGE guideline: endoscopic management of non-variceal upper gastrointestinal hemorrhage (2021 update)', source: 'ESGE', kind: 'Guideline', url: pubmed('Endoscopic management of acute non-variceal upper gastrointestinal hemorrhage ESGE Guideline Update 2021') },
    { title: 'Classification of acute pancreatitis 2012: revision of the Atlanta classification', source: 'Gut 2013', kind: 'Guideline', url: pubmed('Classification of acute pancreatitis 2012 revision of the Atlanta classification and definitions by international consensus') },
    { title: 'ACG Guideline: Management of Acute Pancreatitis', source: 'ACG', kind: 'Guideline', url: pubmed('ACG Guideline Management of Acute Pancreatitis') },
    { title: 'AGA Clinical Practice Guidelines on the Management of Acute Pancreatitis', source: 'AGA', kind: 'Guideline', url: pubmed('AGA Institute Clinical Practice Guidelines on Initial Management of Acute Pancreatitis') },
    { title: 'Aggressive or Moderate Fluid Resuscitation in Acute Pancreatitis (WATERFALL)', source: 'PubMed search', kind: 'PubMed', url: pubmed('WATERFALL aggressive or moderate fluid resuscitation acute pancreatitis') },
    { title: 'Management of acute mesenteric ischemia: WSES guidelines 2022', source: 'WSES', kind: 'Guideline', url: pubmed('WSES guidelines acute mesenteric ischemia 2022 update') },
    { title: 'Management of the Diseases of Mesenteric Arteries and Veins: ESVS Clinical Practice Guidelines', source: 'ESVS', kind: 'Guideline', url: pubmed('ESVS Clinical Practice Guidelines on the Management of Diseases of Mesenteric Arteries and Veins') },
    { title: 'Perforated peptic ulcer: 2020 World Society of Emergency Surgery guidelines', source: 'WSES', kind: 'Guideline', url: pubmed('Perforated and bleeding peptic ulcer WSES guidelines 2020') },
    { title: 'Approach to acute upper gastrointestinal bleeding in adults', source: 'UpToDate', kind: 'UpToDate', url: uptodate('approach to acute upper gastrointestinal bleeding in adults') },
    { title: 'Acute variceal hemorrhage: management', source: 'UpToDate', kind: 'UpToDate', url: uptodate('overview of the management of acute variceal hemorrhage') },
    { title: 'Management of acute pancreatitis', source: 'UpToDate', kind: 'UpToDate', url: uptodate('management of acute pancreatitis') },
    { title: 'Acute mesenteric arterial embolus and thrombosis', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute mesenteric arterial occlusion embolism thrombosis') },
    { title: 'Overview of surgical management of perforated peptic ulcer', source: 'UpToDate', kind: 'UpToDate', url: uptodate('surgical management of perforated peptic ulcer') }
  ]
}
