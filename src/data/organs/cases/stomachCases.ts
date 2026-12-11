import type { SimCase } from '../../../types/clinical'
import { ST, o } from './helpers'

export const stomachCases: SimCase[] = [
{
  id: 'variceal-hematemesis',
  title: 'Massive hematemesis in a man with alcohol-associated cirrhosis',
  targetDifferential: 'Variceal hemorrhage vs. bleeding peptic ulcer vs. Mallory-Weiss tear vs. portal hypertensive gastropathy',
  vignette: 'A 56-year-old man with alcohol-associated cirrhosis and known ascites vomits a large volume of bright red blood at home and arrives pale and sweating. He drinks daily and has not taken his propranolol for two weeks.',
  vitals: [{ label: 'BP', value: '84/50 mmHg' }, { label: 'HR', value: '124/min' }, { label: 'Hb', value: '7.2 g/dL' }, { label: 'INR', value: '1.8' }, { label: 'Platelets', value: '62,000/uL' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He is drowsy but arousable and vomits another 300 mL of blood during assessment. Two peripheral IVs are in place. Blood is crossmatched.', prompt: 'What is the best immediate action?',
      options: [
        o('Transfuse 4 units of packed red cells rapidly to reach a hemoglobin above 10 g/dL', false, 'Over-transfusion raises portal pressure and increases rebleeding and mortality in variceal bleeding. A restrictive threshold (7 g/dL, target 7-8) is superior.'),
        o('Protect the airway (intubate if mental status or ongoing hematemesis threatens it), restrictive transfusion with Hb target 7-8 g/dL, start IV octreotide 50 mcg bolus then 50 mcg/h, ceftriaxone 1 g IV, and arrange endoscopy within 12 hours', true, 'Correct. Vasoactive therapy and antibiotics reduce rebleeding and mortality, and airway protection prevents aspiration before endoscopy. They are started before the scope, not after.'),
        o('Start an IV PPI infusion and plan endoscopy in the morning', false, 'PPI does not control variceal bleeding, and delaying endoscopy beyond 12 hours worsens outcomes.'),
        o('Pass a nasogastric tube for lavage and obtain CT abdomen first', false, 'Routine lavage and imaging delay definitive therapy; CT can follow after stabilization if needed.')
      ], teaching: 'In suspected variceal bleeding: resuscitate cautiously, vasoactive drug, antibiotics, then endoscopy within 12 hours.' },
    { stage: ST.hx, reveal: 'Octreotide and ceftriaxone are running. He is receiving red cells to keep Hb at 7-8 g/dL.', prompt: 'Which assessment most informs risk and the next step?',
      options: [
        o('Ask about his diet and daily caloric intake', false, 'Low yield in an acutely bleeding patient.'),
        o('Look for stigmata of chronic liver disease and ascites, review prior varices and banding, NSAID, aspirin and anticoagulant use, last alcohol, and calculate Glasgow-Blatchford, Child-Pugh and MELD-Na', true, 'Correct. Cirrhosis stigmata and prior varices raise the likelihood of variceal bleeding; Child-Pugh C predicts failure of endoscopic therapy and identifies candidates for pre-emptive TIPS.'),
        o('Auscultate for a bruit over the abdomen', false, 'Not useful for the diagnosis.'),
        o('Assess for peritonitis only and defer all other history', false, 'Peritonitis is not the question; risk stratification and etiology are.')
      ], teaching: 'The Child-Pugh class guides TIPS decisions after endoscopy.' },
    { stage: ST.test, reveal: 'He has ascites, jaundice, and mild asterixis. Bilirubin 4.1 mg/dL, albumin 2.5 g/dL, INR 1.8, mild encephalopathy: Child-Pugh C (11). Erythromycin 250 mg IV is given.', prompt: 'What is the best next test?',
      options: [
        o('CT angiography of the abdomen before endoscopy', false, 'Delays definitive treatment; endoscopy is both diagnostic and therapeutic.'),
        o('Urgent EGD within 12 hours after resuscitation (erythromycin 250 mg IV 30-120 min before), with band ligation of varices', true, 'Correct. EGD at about 12 hours identifies the source and treats it. Erythromycin improves visualization.'),
        o('Colonoscopy to find the bleeding source', false, 'Hematemesis localizes the bleeding proximal to the ligament of Treitz.'),
        o('Wireless capsule endoscopy', false, 'Not appropriate in an acute massive bleed.')
      ], teaching: 'Endoscopy within 12 hours for suspected variceal bleeding, within 24 hours for non-variceal bleeding.' },
    { stage: ST.mgmt, reveal: 'EGD: large esophageal varices with a spurting varix at the gastroesophageal junction; two bands are placed with hemostasis. No ulcer seen. Child-Pugh C 11.', prompt: 'Which plan is correct?',
      options: [
        o('Stop octreotide and antibiotics after banding and start propranolol 80 mg now', false, 'Vasoactive therapy continues 2-5 days, antibiotics up to 7 days; beta-blockers are started after bleeding is controlled and hemodynamics are stable, not at full dose in hypotension.'),
        o('Continue octreotide for 2-5 days and ceftriaxone up to 7 days, lactulose, keep Hb at 7-8 g/dL, evaluate for pre-emptive TIPS within 72 hours (Child-Pugh C 11), then start non-selective beta-blocker plus repeat banding for secondary prophylaxis', true, 'Correct. These measures reduce rebleeding and mortality; pre-emptive TIPS improves survival in Child-Pugh C 10-13.'),
        o('Place a Sengstaken-Blakemore tube as definitive therapy', false, 'Balloon tamponade is a temporary bridge for uncontrolled bleeding (≤24 hours), not definitive therapy.'),
        o('Continue transfusions to Hb 10-12 and give FFP to correct the INR to 1.2', false, 'Both worsen portal pressure and volume load; INR in cirrhosis does not predict bleeding risk.')
      ], teaching: 'Contraindication check: no over-transfusion, no FFP for INR correction, no early beta-blocker in hypotension.' }
  ],
  debrief: {
    diagnosis: 'Esophageal variceal hemorrhage in Child-Pugh C alcohol-associated cirrhosis.',
    pivots: ['Cirrhosis plus massive hematemesis changed the first drug from PPI to octreotide and antibiotics.', 'Restrictive transfusion avoided raising portal pressure.', 'EGD within 12 hours with banding controlled the source.', 'Child-Pugh C identified him for pre-emptive TIPS.'],
    mimicsExcluded: ['Peptic ulcer: none seen on EGD.', 'Mallory-Weiss tear: no retching history and the varix was spurting.', 'Portal hypertensive gastropathy: oozing pattern absent.', 'Boerhaave: no chest pain or subcutaneous emphysema.'],
    takeaways: ['Vasoactive drug plus antibiotics before endoscopy.', 'Hemoglobin threshold 7 g/dL.', 'EGD within 12 hours; band ligation.', 'Pre-emptive TIPS for Child-Pugh C 10-13 within 72 hours.']
  }
},
{
  id: 'gallstone-pancreatitis-severe',
  title: 'Epigastric pain radiating to the back with respiratory decline',
  targetDifferential: 'Acute pancreatitis (gallstone) vs. perforated ulcer vs. mesenteric ischemia vs. inferior MI vs. cholangitis',
  vignette: 'A 48-year-old woman with obesity has had severe epigastric pain radiating to her back for 6 hours after a fatty meal, with repeated vomiting. The pain eases when she leans forward. She drinks little alcohol.',
  vitals: [{ label: 'HR', value: '118/min' }, { label: 'BP', value: '98/60 mmHg' }, { label: 'Temp', value: '37.9 C' }, { label: 'SpO2', value: '95% RA' }, { label: 'Lipase', value: '2,400 U/L (ULN 60)' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'She is in severe pain, tachycardic, and dry. The abdomen is tender in the epigastrium without peritonitis. ECG shows sinus tachycardia only.', prompt: 'What is the best immediate action?',
      options: [
        o('Aggressive IV fluids: 30 mL/kg bolus then 500 mL/h for 24 hours', false, 'WATERFALL showed aggressive fluids increase fluid overload and respiratory complications without benefit.'),
        o('Goal-directed lactated Ringer (10 mL/kg bolus if hypovolemic, then 1.5 mL/kg/h with frequent reassessment), opioid analgesia, oxygen as needed, monitoring for SIRS and organ failure, and early oral feeding as tolerated', true, 'Correct. Moderate goal-directed resuscitation corrects hypovolemia without overload, and early feeding reduces infection and stay.'),
        o('Strict NPO, IV antibiotics and TPN', false, 'Prophylactic antibiotics and TPN are not recommended; enteral feeding is preferred.'),
        o('Urgent ERCP now for gallstone pancreatitis', false, 'ERCP is indicated within 24 hours only for cholangitis or persistent obstruction, not routinely.')
      ], teaching: 'Early moderate fluids, analgesia and feeding; no prophylactic antibiotics.' },
    { stage: ST.hx, reveal: 'After 1 L of lactated Ringer and fentanyl, pain is 5/10 and HR 104.', prompt: 'Which assessment adds most value now?',
      options: [
        o('Ask only about her weight loss over the years', false, 'Low yield.'),
        o('Identify the cause (gallstones, alcohol, hypertriglyceridemia, hypercalcemia, new drugs, prior ERCP), screen for cholangitis (fever, jaundice) and look for Grey Turner or Cullen signs', true, 'Correct. Etiology determines definitive therapy (cholecystectomy, TG lowering, drug removal) and cholangitis requires ERCP.'),
        o('Palpate for hepatomegaly only', false, 'Not discriminating.'),
        o('Wait for CT to determine the cause', false, 'CT is not needed at presentation and is better after 72 hours.')
      ], teaching: 'ALT >150 U/L points to gallstones with high predictive value.' },
    { stage: ST.test, reveal: 'No jaundice or fever beyond 37.9 C. She takes no new medications.', prompt: 'What is the best next investigation set?',
      options: [
        o('Contrast-enhanced CT abdomen immediately to grade necrosis', false, 'CT at presentation does not change management and underestimates necrosis before 72 hours.'),
        o('Confirm Atlanta criteria (pain plus lipase >3 x ULN), and obtain liver tests (ALT), triglycerides, calcium, creatinine, BUN, lactate, ABG, and right upper quadrant ultrasound for gallstones and CBD diameter', true, 'Correct. ALT 310, bilirubin 2.1, calcium 8.4, TG 160, creatinine 1.7; ultrasound shows gallstones and a 5 mm CBD without dilation.'),
        o('MRCP in the emergency department', false, 'Not first-line without suspicion of CBD stone; ultrasound suffices initially.'),
        o('Diagnostic laparoscopy', false, 'Invasive and not indicated.')
      ], teaching: 'Revised Atlanta: any two of pain, lipase >3 x ULN, imaging.' },
    { stage: ST.mgmt, reveal: 'On day 3 she is hypoxemic: SpO2 88% on 6 L, PaO2/FiO2 240, creatinine 2.3 mg/dL for over 48 hours, BISAP 3. CT shows 40% pancreatic necrosis with no gas. She is afebrile.', prompt: 'Which plan is correct?',
      options: [
        o('Start imipenem prophylaxis and arrange early necrosectomy', false, 'Prophylactic antibiotics are not recommended and early necrosectomy (<4 weeks) has worse outcomes.'),
        o('Admit to ICU as severe acute pancreatitis (persistent organ failure >48 h), supportive care, early enteral nutrition (NG or NJ) within 72 hours, no prophylactic antibiotics, conservative management of sterile necrosis with step-up drainage only if infection develops (ideally after 4 weeks), cholecystectomy delayed until collections resolve', true, 'Correct. Persistent organ failure defines severe disease; enteral nutrition maintains gut barrier, and intervention is deferred until infection or compression occurs.'),
        o('Strict NPO with TPN until pain resolves', false, 'TPN is inferior to enteral feeding and increases infectious complications.'),
        o('Continue 500 mL/h of fluids despite hypoxemia to maintain urine output', false, 'Aggressive fluid in a hypoxemic patient causes pulmonary edema and abdominal compartment syndrome.')
      ], teaching: 'Contraindication check: no prophylactic antibiotics, no early necrosectomy, no TPN when enteral is possible.' }
  ],
  debrief: {
    diagnosis: 'Severe acute gallstone pancreatitis (revised Atlanta) with persistent respiratory and renal failure and 40% necrosis.',
    pivots: ['Pain plus lipase >3 x ULN confirmed the diagnosis without CT.', 'Moderate goal-directed fluids avoided overload.', 'ALT >150 and ultrasound identified gallstones.', 'Persistent organ failure beyond 48 hours defined severe disease and guided ICU care and conservative necrosis management.'],
    mimicsExcluded: ['Perforated ulcer: no free air or rigidity.', 'Mesenteric ischemia: no AF and lipase markedly elevated.', 'Inferior MI: ECG normal.', 'Cholangitis: no jaundice or fever.'],
    takeaways: ['Atlanta: two of three criteria.', 'Fluids: goal-directed lactated Ringer.', 'No prophylactic antibiotics; enteral nutrition early.', 'Delay necrosis intervention to at least 4 weeks.']
  }
},
{
  id: 'embolic-mesenteric-ischemia',
  title: 'Severe abdominal pain with a soft abdomen in atrial fibrillation',
  targetDifferential: 'Acute mesenteric ischemia vs. gastroenteritis vs. perforated ulcer vs. pancreatitis vs. bowel obstruction',
  vignette: 'A 74-year-old woman with atrial fibrillation who stopped warfarin 3 months ago develops sudden severe periumbilical pain 6 hours before arrival, with vomiting and loose stools. She is writhing but her abdomen is soft with only mild tenderness.',
  vitals: [{ label: 'HR', value: '116/min irregular' }, { label: 'BP', value: '104/60 mmHg' }, { label: 'Lactate', value: '4.2 mmol/L' }, { label: 'WBC', value: '19,000/uL' }, { label: 'pH', value: '7.28' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'The emergency physician suspects gastroenteritis. Creatinine is 1.6 mg/dL, lipase normal, ECG shows AF at 116.', prompt: 'What is the best immediate action?',
      options: [
        o('Opioid analgesia and observation overnight for presumed gastroenteritis', false, 'Dangerous anchoring. AF with pain out of proportion to a soft abdomen, lactic acidosis and leukocytosis is mesenteric ischemia until proven otherwise.'),
        o('Resuscitate with crystalloid, NPO, broad-spectrum antibiotics, unfractionated heparin 80 U/kg bolus then infusion, and alert surgery, vascular and interventional radiology for emergent CT angiography', true, 'Correct. Heparin limits propagation, antibiotics cover translocation, and early multidisciplinary involvement shortens time to revascularization.'),
        o('Start norepinephrine at high dose to maintain MAP >80 without volume', false, 'Vasoconstrictors reduce splanchnic perfusion and worsen ischemia; volume comes first.'),
        o('Request GI consult for elective colonoscopy', false, 'Not appropriate for suspected acute ischemia and risks perforation.')
      ], teaching: 'Do not wait for peritonitis or lactate; start heparin and imaging on suspicion.' },
    { stage: ST.hx, reveal: 'Heparin and antibiotics are started. She is on oxygen and has an IV.', prompt: 'Which assessment helps most?',
      options: [
        o('Rely on the soft abdomen to exclude a surgical diagnosis', false, 'Early mesenteric ischemia has minimal findings; peritonitis is a late sign.'),
        o('Confirm the pain character and onset, AF without anticoagulation, recent MI, vasopressor or digoxin use, prior postprandial pain with weight loss, and examine for peritonitis and bloody stool', true, 'Correct. Risk factors and the exam-pain discordance raise pretest probability; chronic postprandial pain suggests underlying atherosclerosis.'),
        o('Ask only about alcohol use', false, 'Not discriminating.'),
        o('Obtain a family history of colon cancer', false, 'Not relevant now.')
      ], teaching: 'The classic clue is pain out of proportion to exam in an embolic risk setting.' },
    { stage: ST.test, reveal: 'AF off anticoagulation; no prior abdominal symptoms. Lactate rises to 5.0 mmol/L. Creatinine is 1.6.', prompt: 'What is the best next test?',
      options: [
        o('Plain abdominal radiograph and repeat lactate in 6 hours', false, 'Radiographs are insensitive and waiting costs bowel.'),
        o('Biphasic CT angiography of the abdomen now, without waiting for creatinine', true, 'Correct. CTA has 93-96% sensitivity and defines occlusion and bowel viability. CTA shows an SMA embolus distal to the origin with distal small-bowel wall thickening and no free air.'),
        o('Abdominal ultrasound only', false, 'Poor for mesenteric vessels and bowel viability.'),
        o('Diagnostic laparoscopy before imaging', false, 'Not first-line; imaging localizes the lesion and plans revascularization.')
      ], teaching: 'Contrast risk is acceptable; CTA should not be delayed for renal function.' },
    { stage: ST.mgmt, reveal: 'CTA: embolic occlusion of the SMA beyond the middle colic branch with distal small-bowel hypoperfusion. She now has diffuse guarding and rebound; lactate is 6.1 mmol/L, BP 92/54.', prompt: 'Which plan is correct?',
      options: [
        o('Catheter thrombolysis alone with ICU observation for 24 hours', false, 'Peritonitis means transmural necrosis: laparotomy is required.'),
        o('Continue heparin and antibiotics and go to emergent laparotomy for SMA embolectomy, assessment and resection of nonviable bowel, with second-look laparotomy in 24-48 hours', true, 'Correct. Peritonitis mandates surgical exploration with revascularization first, then resection, and planned reassessment.'),
        o('Anticoagulation alone and repeat CT in 24 hours', false, 'Anticoagulation does not reverse established occlusion and infarction.'),
        o('Primary resection with anastomosis and no revascularization', false, 'Without restoring flow, the remaining bowel remains ischemic and anastomoses fail.')
      ], teaching: 'Contraindication check: do not delay surgery for peritonitis; avoid vasoconstrictors; revascularize before resecting.' }
  ],
  debrief: {
    diagnosis: 'Acute embolic superior mesenteric artery occlusion with bowel infarction in AF off anticoagulation.',
    pivots: ['Pain out of proportion to a soft abdomen with AF raised the diagnosis early.', 'Heparin and antibiotics were started before imaging.', 'CTA without waiting for creatinine identified the embolus.', 'Peritonitis moved management to laparotomy with embolectomy and second look.'],
    mimicsExcluded: ['Gastroenteritis: lactic acidosis, leukocytosis and AF.', 'Perforated ulcer: no free air.', 'Pancreatitis: lipase normal.', 'Obstruction: no dilated loops or transition point.'],
    takeaways: ['Do not wait for lactate or peritonitis.', 'Heparin on suspicion unless contraindicated.', 'CTA within the first hour.', 'Revascularize first, then resect; plan second look.']
  }
}
]
