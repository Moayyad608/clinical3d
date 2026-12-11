import type { SimCase } from '../../../types/clinical'
import { ST, o } from './helpers'

export const kidneyCases: SimCase[] = [
{
  id: 'prerenal-vs-atn',
  title: 'Oliguria after three days of diarrhea',
  targetDifferential: 'Pre-renal AKI vs. ATN vs. post-renal obstruction vs. interstitial nephritis',
  vignette: 'A 68-year-old man with hypertension and osteoarthritis has had 3 days of watery diarrhea and poor intake. He takes lisinopril, furosemide and ibuprofen. He has passed little urine for two days.',
  vitals: [{ label: 'BP', value: '88/52 mmHg (supine)' }, { label: 'HR', value: '110/min' }, { label: 'Creatinine', value: '3.1 mg/dL (baseline 1.1)' }, { label: 'K+', value: '5.2 mmol/L' }, { label: 'Urine output', value: '150 mL/12 h' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'Mucous membranes are dry and the JVP is flat. Bladder scan shows 80 mL residual. ECG shows no hyperkalemic changes.', prompt: 'What is the best immediate action?',
      options: [
        o('Give furosemide 80 mg IV to restart urine output', false, 'Harmful. Loop diuretics deplete an already empty intravascular volume and delay correction of the cause.'),
        o('Hold lisinopril, furosemide and ibuprofen, start balanced crystalloid 500 mL boluses with reassessment after each, strict intake/output, and MAP target ≥65 mmHg', true, 'Correct. This is a hypovolemic state with ACEi, NSAID and diuretic removing renal autoregulation (the triple whammy); volume and stopping the drugs address the mechanism.'),
        o('Order a contrast CT abdomen to find the cause', false, 'Contrast adds nephrotoxic risk without changing management in an obviously volume-depleted patient.'),
        o('Arrange urgent dialysis', false, 'No AEIOU indication is present: K+ is 5.2, no acidosis or overload.')
      ], teaching: 'Treat the physiology first: perfusion pressure and removal of nephrotoxins.' },
    { stage: ST.hx, reveal: 'After the first 500 mL bolus, BP is 96/58 and he is still tachycardic.', prompt: 'Which assessment is most useful next?',
      options: [
        o('Ask only about joint pain', false, 'Does not help distinguish AKI causes.'),
        o('Check orthostatics, JVP, mucosa and weight trend; review all drugs (ACEi, NSAIDs, diuretics), prostatic symptoms and fever or rash', true, 'Correct. Volume status and drug review establish pre-renal physiology, while prostatic symptoms and rash screen for obstruction and interstitial nephritis.'),
        o('Perform a skin biopsy', false, 'Not indicated.'),
        o('Palpate the thyroid', false, 'Not relevant.')
      ], teaching: 'The AKI history is a medication reconciliation plus a volume assessment.' },
    { stage: ST.test, reveal: 'Labs: BUN 108, creatinine 3.1, plasma Na 138. Urine: Na 28 mmol/L, creatinine 26 mg/dL, urea nitrogen 253 mg/dL, osmolality 520; sediment shows hyaline casts. Renal ultrasound has no hydronephrosis. He received furosemide this morning.', prompt: 'How should the urine indices be interpreted?',
      options: [
        o('FENa is 2.4%, so this is ATN and fluids should stop', false, 'FENa is falsely elevated by the recent loop diuretic. Stopping fluids in hypovolemia is harmful.'),
        o('FENa is unreliable after furosemide; FEUrea is about 28% (<35%) with BUN:Cr 35, urine osm 520, and hyaline casts, so this is pre-renal', true, 'Correct. FEUrea = (253 x 3.1)/(108 x 26) x 100 = 28%. FEUrea is valid on diuretics and the clinical picture is pre-renal.'),
        o('Perform a kidney biopsy to exclude interstitial nephritis', false, 'No pyuria, rash, drug exposure pattern or indication; biopsy is unnecessary.'),
        o('Start prednisone for presumed interstitial nephritis', false, 'Steroids are not indicated without evidence of AIN.')
      ], teaching: 'FENa = (UNa x PCr)/(PNa x UCr) x 100; FEUrea replaces it on diuretics.' },
    { stage: ST.mgmt, reveal: 'After 2 L of balanced crystalloid over 6 hours, BP is 118/70, urine output is 60 mL/h, and creatinine is 2.2 mg/dL.', prompt: 'Which plan is correct?',
      options: [
        o('Resume lisinopril and ibuprofen now since urine output has recovered', false, 'Re-exposure risks recurrent AKI before recovery is complete.'),
        o('Continue guided fluids to euvolemia, hold ACEi, NSAIDs and diuretics until creatinine returns to baseline, check BMP daily, renally dose drugs, and counsel on sick-day rules and NSAID avoidance', true, 'Correct. Gradual restoration of perfusion with removal of nephrotoxins allows recovery; sick-day rules prevent recurrence.'),
        o('Start renal-dose dopamine', false, 'Dopamine does not improve renal outcomes and can cause arrhythmias.'),
        o('Switch to hydroxyethyl starch to expand volume quickly', false, 'Starch increases AKI and need for RRT; use balanced crystalloid.')
      ], teaching: 'Avoid starch and dopamine; restart RAAS blockers only after recovery and in stable volume status.' }
  ],
  debrief: {
    diagnosis: 'Pre-renal AKI (KDIGO stage 3 by creatinine) from volume depletion with ACE inhibitor, NSAID and diuretic exposure.',
    pivots: ['Hypotension with flat JVP and recent diuretic/NSAID/ACEi use pointed to pre-renal physiology.', 'FEUrea 28% overrode the misleading FENa after furosemide.', 'Hyaline casts and no hydronephrosis excluded ATN and obstruction.', 'Response to fluids confirmed the diagnosis.'],
    mimicsExcluded: ['ATN: bland sediment, high urine osmolality, rapid fluid response.', 'Post-renal: residual 80 mL and no hydronephrosis.', 'AIN: no rash, pyuria or new drug.', 'GN: no hematuria or proteinuria.'],
    takeaways: ['Use FEUrea when diuretics have been given.', 'Stop ACEi, NSAIDs and diuretics in volume depletion.', 'Balanced crystalloid in boluses with reassessment.', 'Avoid starch and dopamine.']
  }
},
{
  id: 'hyperkalemia-ecg',
  title: 'Weakness and bradycardia on trimethoprim-sulfamethoxazole',
  targetDifferential: 'Hyperkalemia from AKI and drugs vs. pseudohyperkalemia vs. primary bradyarrhythmia vs. adrenal insufficiency',
  vignette: 'A 66-year-old woman with type 2 diabetes and CKD stage 3 (baseline creatinine 1.5 mg/dL) takes lisinopril and spironolactone. She started trimethoprim-sulfamethoxazole 4 days ago for a UTI and has been vomiting. She arrives with profound weakness and palpitations.',
  vitals: [{ label: 'HR', value: '48/min' }, { label: 'BP', value: '102/60 mmHg' }, { label: 'K+', value: '7.4 mmol/L (non-hemolyzed)' }, { label: 'Creatinine', value: '3.9 mg/dL' }, { label: 'HCO3', value: '14 mmol/L' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'The ECG shows peaked T waves, a prolonged PR interval, and a QRS of 140 ms with absent P waves. Glucose is 168 mg/dL.', prompt: 'What is the best immediate action?',
      options: [
        o('Wait for a repeat potassium to rule out hemolysis before treating', false, 'Unsafe. With ECG changes and bradycardia, the arrhythmia risk is immediate; a repeat sample can be drawn while treating.'),
        o('Cardiac monitor with pacing pads, IV access, and calcium gluconate 10% 30 mL IV over 5-10 minutes now; repeat if ECG is unchanged at 5 minutes', true, 'Correct. Calcium stabilizes the myocardial membrane within minutes and does not depend on the potassium level.'),
        o('Oral sodium polystyrene 30 g and recheck in 6 hours', false, 'Binders act too slowly for an unstable ECG and are not first-line for emergencies.'),
        o('Sodium bicarbonate alone as the sole initial therapy', false, 'Bicarbonate has a modest effect and is only adjunctive, particularly when pH is low.')
      ], teaching: 'ECG changes = give calcium first, shift second, remove third.' },
    { stage: ST.hx, reveal: 'After calcium, the QRS narrows to 100 ms and HR rises to 70.', prompt: 'Which assessment best identifies the cause?',
      options: [
        o('Ask about her diet over the last year', false, 'Low yield compared with drug exposures.'),
        o('Identify potassium-raising drugs (ACEi, spironolactone, TMP-SMX, NSAIDs, potassium supplements and salt substitutes), volume status, urine output and bladder, and muscle pain or dark urine', true, 'Correct. Trimethoprim blocks ENaC, adding to ACEi and MRA effects in a patient with reduced GFR; volume depletion and obstruction are other contributors.'),
        o('Ask about recent air travel', false, 'Not relevant.'),
        o('Palpate for thyroid enlargement', false, 'Not relevant.')
      ], teaching: 'Acute hyperkalemia usually reflects reduced excretion plus a drug or shift added to it.' },
    { stage: ST.test, reveal: 'She is hypovolemic by exam. Bladder scan shows 40 mL.', prompt: 'What is the best next step?',
      options: [
        o('Renal biopsy to determine the cause', false, 'Not indicated in the acute setting.'),
        o('Repeat ECG after calcium, whole-blood gas K+, BMP with HCO3, venous pH, CK, glucose, plus renal ultrasound', true, 'Correct. These guide ongoing therapy (pH for bicarbonate, CK for rhabdomyolysis, ultrasound for obstruction) and confirm response.'),
        o('Wait 6 hours and repeat the BMP', false, 'Unsafe delay; calcium lasts 30-60 minutes.'),
        o('Cardiac MRI', false, 'Not relevant to acute management.')
      ], teaching: 'Monitor the response: repeat ECG and potassium within the hour.' },
    { stage: ST.mgmt, reveal: 'Repeat K+ is 7.0 mmol/L; venous pH 7.18, HCO3 14, glucose 168, CK 180. Renal ultrasound shows no hydronephrosis.', prompt: 'Which plan is correct?',
      options: [
        o('Regular insulin 10 units IV alone because the glucose is 168', false, 'Dangerous. Renal failure prolongs insulin action; insulin without dextrose causes severe hypoglycemia.'),
        o('Regular insulin 5 units IV with 25 g dextrose, albuterol 10-20 mg nebulized, bicarbonate for pH 7.18, sodium zirconium cyclosilicate 10 g, stop lisinopril, spironolactone and TMP-SMX, glucose hourly for 4-6 hours, and nephrology for dialysis if potassium remains refractory', true, 'Correct. Shift, buffer and remove while correcting the cause; insulin effect wears off, so removal is required.'),
        o('Furosemide alone and observation', false, 'Insufficient in oliguric AKI and a hypovolemic patient.'),
        o('Sodium polystyrene as sole therapy', false, 'Too slow and carries bowel necrosis risk.')
      ], teaching: 'Contraindication check: insulin needs dextrose and frequent glucose; avoid NSAIDs, ACEi and MRA until recovery.' }
  ],
  debrief: {
    diagnosis: 'Severe hyperkalemia with ECG changes from AKI on CKD with ACE inhibitor, spironolactone and trimethoprim-sulfamethoxazole, and metabolic acidosis.',
    pivots: ['QRS widening and bradycardia required calcium before any lab confirmation.', 'Drug review identified three potassium-raising agents.', 'A repeat ECG after calcium confirmed membrane stabilization.', 'Insulin with dextrose, bicarbonate, albuterol and binders addressed shift and removal.'],
    mimicsExcluded: ['Pseudohyperkalemia: non-hemolyzed sample and ECG changes.', 'Primary bradyarrhythmia: reversed with calcium.', 'Adrenal insufficiency: possible contributor but treatment is the same acutely.', 'Rhabdomyolysis: CK 180 U/L.'],
    takeaways: ['Calcium first, then insulin and dextrose.', 'Use 5 units insulin in renal failure and check glucose hourly for 4-6 hours.', 'Do not rely on sodium polystyrene in an emergency.', 'Stop RAAS blockers, MRAs and TMP until recovery.']
  }
},
{
  id: 'obstructive-pyelonephritis',
  title: 'Fever, flank pain and hypotension with a ureteral stone',
  targetDifferential: 'Obstructive pyelonephritis vs. uncomplicated pyelonephritis vs. renal colic vs. appendicitis/ovarian pathology',
  vignette: 'A 34-year-old woman with a history of kidney stones has had 2 days of right flank pain radiating to the groin, vomiting, and fever with rigors. She was told to drink water and take ibuprofen yesterday.',
  vitals: [{ label: 'Temp', value: '39.3 C' }, { label: 'HR', value: '118/min' }, { label: 'BP', value: '92/58 mmHg' }, { label: 'WBC', value: '21,000/uL' }, { label: 'Creatinine', value: '1.9 mg/dL (baseline 0.8)' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'She has right CVA tenderness. Lactate is 3.4 mmol/L, urine shows pyuria and nitrite positive, and urine pregnancy test is negative.', prompt: 'What is the best immediate action?',
      options: [
        o('Oral ciprofloxacin, tamsulosin and discharge with return precautions', false, 'Unsafe. She has sepsis from a likely obstructed system; oral therapy and discharge risk septic shock.'),
        o('Sepsis bundle: blood and urine cultures, 30 mL/kg crystalloid for hypotension, broad IV antibiotics within the hour (ceftriaxone 2 g or piperacillin-tazobactam; carbapenem if ESBL risk), acetaminophen/opioid analgesia, and urgent imaging for obstruction', true, 'Correct. Septic urinary source needs rapid resuscitation and antibiotics; imaging identifies the obstruction requiring decompression. NSAIDs are avoided in AKI.'),
        o('Ketorolac 30 mg IV and discharge for renal colic', false, 'NSAIDs worsen AKI and discharge ignores sepsis.'),
        o('Take to the operating room for immediate ureteroscopy and lithotripsy', false, 'Instrumenting infected obstructed urine without decompression can cause septic shock.')
      ], teaching: 'Obstruction plus infection plus sepsis is decompression first, stone treatment later.' },
    { stage: ST.hx, reveal: 'After 1 L of crystalloid, BP is 100/62 and antibiotics are given.', prompt: 'Which assessment adds the most value now?',
      options: [
        o('Ask about family history of diabetes only', false, 'Not discriminating.'),
        o('Characterize pain (colicky flank to groin), prior stones or instrumentation, hematuria, urinary symptoms, fever pattern; examine CVA tenderness and abdomen; confirm pregnancy status and review contrast or NSAID exposure', true, 'Correct. This supports obstruction and infection and checks for alternative diagnoses (appendicitis, ovarian torsion, pregnancy).'),
        o('Examine only the back for rash', false, 'Too narrow.'),
        o('Wait for urine culture before further assessment', false, 'Culture takes 24-48 hours; decisions cannot wait.')
      ], teaching: 'Establish the diagnosis and exclude mimics while resuscitating.' },
    { stage: ST.test, reveal: 'Fever persists at 39 C. Creatinine is 1.9 mg/dL with K+ 4.8.', prompt: 'What is the best next test?',
      options: [
        o('Plain KUB radiograph alone', false, 'Misses radiolucent stones and does not show hydronephrosis or infection complications.'),
        o('Noncontrast CT of the abdomen/pelvis (or bedside ultrasound if CT delayed) to identify the stone, hydronephrosis, perinephric stranding or abscess; cultures already sent', true, 'Correct. CT shows an 8 mm proximal right ureteral stone with moderate hydronephrosis and perinephric stranding; ultrasound confirms hydronephrosis quickly.'),
        o('CT urography with IV contrast', false, 'Unnecessary contrast in AKI; noncontrast CT is sufficient.'),
        o('Wait for the urine culture result before imaging', false, 'Delays recognition of obstruction.')
      ], teaching: 'Noncontrast CT detects stones with about 95% sensitivity; ultrasound is the alternative in pregnancy.' },
    { stage: ST.mgmt, reveal: 'CT: 8 mm stone at the right ureteropelvic junction with hydronephrosis and stranding. Urologist is available. Lactate is 3.0 mmol/L; platelets 140,000.', prompt: 'Which plan is correct?',
      options: [
        o('IV antibiotics alone with tamsulosin for medical expulsive therapy', false, 'Antibiotics cannot sterilize an obstructed infected system; decompression is required.'),
        o('Urgent decompression (retrograde ureteral stent or percutaneous nephrostomy) within hours with continued IV antibiotics adjusted to cultures, avoid NSAIDs, delay definitive stone treatment until infection resolves (about 1-2 weeks)', true, 'Correct. Source control relieves pressure and stops bacteremia; stent and nephrostomy are equally effective; definitive lithotripsy follows after treatment.'),
        o('Extracorporeal shock wave lithotripsy tonight', false, 'Fragmenting stones in infected obstructed urine can precipitate septic shock.'),
        o('Ureteroscopy with laser fragmentation tonight', false, 'Contraindicated until the infection is controlled and the system decompressed.')
      ], teaching: 'Contraindication check: no ESWL, ureteroscopy or PCNL in infected obstructed urine; avoid NSAIDs in AKI.' }
  ],
  debrief: {
    diagnosis: 'Obstructive pyelonephritis with urosepsis and AKI due to an 8 mm right ureteral stone.',
    pivots: ['Fever with rigors, flank pain and hypotension defined sepsis from a urinary source.', 'Noncontrast CT found the stone and hydronephrosis.', 'Decompression was recognized as source control rather than antibiotics alone.', 'Definitive stone therapy was deliberately deferred.'],
    mimicsExcluded: ['Uncomplicated pyelonephritis: obstruction and shock present.', 'Simple renal colic: fever and leukocytosis present.', 'Appendicitis/ovarian torsion: CT excluded.', 'Pregnancy: negative test.'],
    takeaways: ['Infected hydronephrosis needs decompression within hours.', 'Do not manipulate infected obstructed systems for stone clearance.', 'Avoid NSAIDs and aminoglycosides in AKI.', 'Noncontrast CT is the diagnostic test of choice.']
  }
}
]
