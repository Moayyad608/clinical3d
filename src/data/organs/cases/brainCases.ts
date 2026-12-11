import type { SimCase } from '../../../types/clinical'
import { ST, o } from './helpers'

export const brainCases: SimCase[] = [
{
  id: 'lvo-stroke',
  title: 'Sudden left-sided weakness and gaze deviation',
  targetDifferential: 'Ischemic stroke with large vessel occlusion vs. intracerebral hemorrhage vs. hypoglycemia vs. seizure with Todd paresis',
  vignette: 'A 71-year-old man with hypertension and atrial fibrillation diagnosed two months ago (no anticoagulant was ever started) suddenly cannot move his left arm and leg while eating breakfast. His wife saw him normal 1 hour 50 minutes ago.',
  vitals: [{ label: 'BP', value: '196/108 mmHg' }, { label: 'HR', value: '92/min irregular' }, { label: 'Glucose', value: '98 mg/dL' }, { label: 'SpO2', value: '97% RA' }, { label: 'NIHSS', value: '18' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He is awake with slurred speech, right gaze deviation, left facial droop, left plegia and left neglect. Paramedics pre-notified the hospital.', prompt: 'What is the best immediate action?',
      options: [
        o('Give aspirin 325 mg orally and observe on the ward', false, 'Unsafe. Antithrombotics are given only after hemorrhage is excluded, and a candidate for thrombolysis and thrombectomy needs emergency imaging.'),
        o('Activate the stroke code: confirm glucose, two IV lines, ECG and BP monitoring, NPO, and take him directly to noncontrast CT head (goal door-to-CT ≤25 minutes)', true, 'Correct. Time is brain: about 1.9 million neurons are lost per minute in large vessel occlusion. Glucose excludes the commonest mimic and CT excludes hemorrhage.'),
        o('Lower BP to normal with IV nitroprusside before any imaging', false, 'Aggressive BP lowering reduces collateral perfusion to the penumbra. BP is lowered only to <185/110 if lysis is planned.'),
        o('Obtain MRI brain first because it is more sensitive', false, 'MRI is more sensitive but slower; CT is adequate for treatment decisions and is faster.')
      ], teaching: 'The first questions are glucose and hemorrhage, not diagnosis refinement.' },
    { stage: ST.hx, reveal: 'Glucose is 98 mg/dL. He is being wheeled to the CT scanner.', prompt: 'Which information must be confirmed quickly before treatment?',
      options: [
        o('Family history of stroke', false, 'Does not change acute decisions.'),
        o('Exact last known well time with a witness, anticoagulant and antiplatelet use (last dose), recent surgery, GI/GU bleeding, prior hemorrhage, head trauma, and a structured NIHSS', true, 'Correct. These items define eligibility for thrombolysis and thrombectomy. Here LKW is 1 h 50 min, no anticoagulant, no bleeding history, and NIHSS 18 suggests LVO.'),
        o('Ask whether he would like to call his daughter first', false, 'Surrogates can be contacted in parallel but must not delay treatment.'),
        o('Delay the neurological exam until the CT result is read', false, 'The NIHSS is quick and guides decisions; it should not be delayed.')
      ], teaching: 'NIHSS ≥6 with cortical signs strongly predicts large vessel occlusion.' },
    { stage: ST.test, reveal: 'LKW is 1 h 50 min, no anticoagulant or antiplatelet use, NIHSS 18 (gaze deviation, plegia, neglect). BP 196/108.', prompt: 'What is the best imaging strategy?',
      options: [
        o('MRI with DWI before any treatment decision', false, 'Delays reperfusion without changing management when CT excludes hemorrhage.'),
        o('Noncontrast CT head now and CTA head and neck in the same trip; do not wait for INR or platelets because he is not on anticoagulants', true, 'Correct. CT excludes hemorrhage and assesses ASPECTS; CTA identifies large vessel occlusion for thrombectomy. Labs are drawn but not awaited.'),
        o('Lumbar puncture to exclude subarachnoid hemorrhage', false, 'Not indicated; onset is focal and gradual, not thunderclap.'),
        o('Wait for INR and platelet results before ordering imaging', false, 'Coagulation results are needed before lysis only when an anticoagulant or coagulopathy is suspected.')
      ], teaching: 'Door-to-CT ≤25 min and door-to-needle ≤60 min are the performance targets.' },
    { stage: ST.mgmt, reveal: 'CT shows no hemorrhage, ASPECTS 9. CTA: right M1 occlusion. Labs: INR 1.1, platelets 210,000, glucose 98. BP remains 196/108. No contraindications on screening.', prompt: 'Which plan is correct?',
      options: [
        o('Mechanical thrombectomy only; withhold lysis because the BP is high', false, 'High BP is treatable; withholding eligible lysis loses benefit. Thrombectomy and lysis are complementary.'),
        o('Lower BP to <185/110 with labetalol 10-20 mg IV or nicardipine, give IV tenecteplase 0.25 mg/kg (or alteplase 0.9 mg/kg) now, and go directly to thrombectomy without waiting to see the lytic effect; no antithrombotics for 24 hours', true, 'Correct. He meets criteria (within 4.5 h, no hemorrhage, no exclusion) and has an M1 LVO with ASPECTS ≥6 and NIHSS ≥6. Post-lysis BP <180/105 for 24 h.'),
        o('Permissive hypertension, aspirin 325 mg, and no reperfusion therapy', false, 'Permissive hypertension applies only when reperfusion is not given; he is eligible for both treatments.'),
        o('Heparin infusion and aspirin to prevent embolic recurrence', false, 'Early anticoagulation after a large infarct increases hemorrhagic transformation; it is not a substitute for reperfusion.')
      ], teaching: 'Contraindication check: BP, glucose >50, platelets >100,000, INR <1.7, no recent surgery, bleeding or DOAC within 48 h.' }
  ],
  debrief: {
    diagnosis: 'Acute ischemic stroke from right M1 occlusion (cardioembolic, untreated atrial fibrillation), NIHSS 18.',
    pivots: ['LKW within 4.5 h and no hemorrhage on CT made him eligible for lysis.', 'NIHSS 18 with cortical signs triggered CTA, which found the M1 occlusion.', 'Labs were not allowed to delay CT or lysis.', 'Both thrombolysis and thrombectomy were given with BP managed below 185/110.'],
    mimicsExcluded: ['Hypoglycemia: glucose 98.', 'ICH: no hyperdensity on CT.', 'Seizure with Todd paresis: no witnessed seizure.', 'SAH: no thunderclap headache.'],
    takeaways: ['Check glucose, then CT; labs do not delay lysis without anticoagulant history.', 'Thrombectomy and lysis are complementary.', 'BP <185/110 before and <180/105 after lysis.', 'Withhold antithrombotics for 24 hours after lysis.']
  }
},
{
  id: 'thunderclap-sah',
  title: 'Worst headache of her life during a workout',
  targetDifferential: 'Aneurysmal subarachnoid hemorrhage vs. migraine vs. cervical artery dissection vs. RCVS vs. meningitis',
  vignette: 'A 44-year-old woman collapsed briefly while lifting weights 3 hours ago, then woke with an instantly maximal headache, neck pain and vomiting. She has no migraine history. She smokes and takes ibuprofen for back pain.',
  vitals: [{ label: 'BP', value: '178/98 mmHg' }, { label: 'HR', value: '88/min' }, { label: 'Temp', value: '37.4 C' }, { label: 'GCS', value: '14' }, { label: 'Na', value: '134 mmol/L' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'She is photophobic and drowsy but protecting her airway. The left eyelid droops.', prompt: 'What is the best immediate action?',
      options: [
        o('Lumbar puncture first because CT is often normal', false, 'CT is more than 95-99% sensitive within 6 hours; LP before imaging risks herniation if mass effect is present.'),
        o('Resuscitation bay with airway and neuro monitoring, IV access, analgesia and antiemetic, BP control, no antithrombotics or NSAIDs, and an immediate noncontrast CT head', true, 'Correct. This presentation is SAH until proven otherwise. CT within 6 hours of onset is nearly 100% sensitive and antithrombotics could precipitate rebleeding.'),
        o('Sumatriptan 6 mg subcutaneously for presumed migraine', false, 'Triptans are vasoconstrictors, are not indicated for thunderclap headache, and delay diagnosis.'),
        o('Discharge with NSAIDs and a headache diary after a normal neuro exam', false, 'Dangerous. Sentinel leaks and missed SAH carry high mortality.')
      ], teaching: 'Thunderclap headache is an emergency until SAH, dissection and RCVS are excluded.' },
    { stage: ST.hx, reveal: 'Pain control is started and CT is being arranged.', prompt: 'Which assessment best supports the diagnosis and severity?',
      options: [
        o('Ask about migraine history only', false, 'Absence of migraine history does not discriminate and misses red flags.'),
        o('Apply the Ottawa SAH features (age ≥40, neck pain, witnessed LOC, exertional onset, instantly peaking), look for CN III palsy, subhyaloid hemorrhage and neck flexion limits, and grade by Hunt-Hess', true, 'Correct. She meets four Ottawa criteria, has a CN III palsy suggesting a posterior communicating aneurysm, and Hunt-Hess grade II-III.'),
        o('Rely on Kernig sign to exclude meningeal irritation', false, 'Kernig and Brudzinski signs have poor sensitivity and should not exclude SAH.'),
        o('Send urine toxicology only', false, 'Not useful for the immediate diagnosis.')
      ], teaching: 'The Ottawa SAH rule is highly sensitive in alert patients with new severe headache; any positive criterion requires investigation.' },
    { stage: ST.test, reveal: 'CT 3 hours after onset: diffuse subarachnoid blood in the basal cisterns and left Sylvian fissure, mild ventricular enlargement. Left ptosis with a dilated pupil.', prompt: 'What is the best next test?',
      options: [
        o('Lumbar puncture to confirm xanthochromia', false, 'Unnecessary after a positive CT, and LP can precipitate rebleeding or herniation.'),
        o('CT angiography of the head to locate the aneurysm, with neurosurgery and neurointerventional teams alerted', true, 'Correct. CTA is the first-line study to find the aneurysm and plan securing within 24 hours; DSA follows if CTA is inconclusive.'),
        o('MRI brain with gadolinium', false, 'Slower and less informative than CTA for the culprit lesion.'),
        o('Repeat CT in 24 hours to check for rebleeding', false, 'Rebleeding peaks in the first 24 hours; waiting is dangerous.')
      ], teaching: 'After confirming SAH, identify and secure the aneurysm; do not repeat tests that add no information.' },
    { stage: ST.mgmt, reveal: 'CTA shows a 7 mm left posterior communicating artery aneurysm. BP 178/98, Na 134 mmol/L, GCS 14.', prompt: 'Which plan is correct?',
      options: [
        o('Heparin infusion to prevent vasospasm-related thrombosis', false, 'Anticoagulation increases rebleeding risk before the aneurysm is secured.'),
        o('Neuro ICU admission, nimodipine 60 mg orally every 4 hours, keep SBP <160 mmHg without hypotension, hold antithrombotics, EVD if hydrocephalus worsens, and secure the aneurysm within 24 hours (coiling or clipping); monitor sodium and vasospasm days 4-14', true, 'Correct. Early repair prevents rebleeding, and nimodipine reduces delayed ischemic deficits. Sodium needs monitoring for cerebral salt wasting.'),
        o('Lower BP to 110/60 to eliminate rebleeding risk', false, 'Excessive lowering reduces cerebral perfusion and worsens ischemia; target SBP <160.'),
        o('Postpone repair for 10 days until the vasospasm period passes', false, 'Rebleeding risk is greatest in the first 24 hours; delayed repair is associated with higher mortality.')
      ], teaching: 'Contraindication check: no heparin or antiplatelets before securing; avoid hypotension and hypovolemia.' }
  ],
  debrief: {
    diagnosis: 'Aneurysmal subarachnoid hemorrhage from a left posterior communicating artery aneurysm (Hunt-Hess III).',
    pivots: ['Thunderclap onset during exertion with neck pain and syncope met multiple Ottawa criteria.', 'CT within 6 hours confirmed SAH without needing LP.', 'CN III palsy localized the posterior communicating aneurysm.', 'Nimodipine, BP control and repair within 24 hours addressed rebleeding and delayed ischemia.'],
    mimicsExcluded: ['Migraine: no history and thunderclap onset.', 'Meningitis: afebrile and CT shows blood.', 'Cervical artery dissection: no neck trauma and CT/CTA findings.', 'RCVS: CTA identifies an aneurysm.'],
    takeaways: ['CT within 6 hours is nearly 100% sensitive; use LP or CTA if CT is negative later.', 'Nimodipine 60 mg every 4 hours for 21 days.', 'SBP <160 before securing, avoid hypotension.', 'Secure the aneurysm within 24 hours.']
  }
},
{
  id: 'meningococcal-meningitis',
  title: 'Fever, stiff neck and a rash in a college student',
  targetDifferential: 'Bacterial (meningococcal) meningitis vs. viral meningitis vs. HSV encephalitis vs. subarachnoid hemorrhage',
  vignette: 'A 23-year-old college student living in a dormitory has had 12 hours of fever, severe headache, vomiting and confusion. His roommate noticed a new rash on his legs.',
  vitals: [{ label: 'Temp', value: '39.6 C' }, { label: 'HR', value: '124/min' }, { label: 'BP', value: '98/58 mmHg' }, { label: 'GCS', value: '14' }, { label: 'Lactate', value: '3.8 mmol/L' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He is photophobic with neck stiffness. Petechiae and a few purpuric lesions are present on the legs and trunk. There is no focal deficit.', prompt: 'What is the best immediate action?',
      options: [
        o('Send for CT head and lumbar puncture first; give antibiotics after CSF results', false, 'Dangerous delay. Mortality rises with each hour without antibiotics; treatment must not wait for imaging or LP.'),
        o('Droplet isolation, blood cultures, then immediate dexamethasone 0.15 mg/kg, ceftriaxone 2 g IV and vancomycin, with 30 mL/kg crystalloid for sepsis', true, 'Correct. Petechial rash with fever suggests meningococcemia. Antibiotics within 1 hour, dexamethasone before or with the first dose, and sepsis resuscitation are priorities.'),
        o('Oral amoxicillin and observation at home', false, 'Inadequate and unsafe for suspected invasive CNS infection.'),
        o('Acyclovir alone for presumed encephalitis', false, 'The rash and meningism point to bacterial meningitis; acyclovir is added, not substituted.')
      ], teaching: 'In suspected bacterial meningitis, antibiotics come first, then decide on imaging and LP.' },
    { stage: ST.hx, reveal: 'Antibiotics and dexamethasone have been started. He is hypotensive but responding to fluids.', prompt: 'Which assessment determines whether CT is needed before lumbar puncture?',
      options: [
        o('Rely on Kernig and Brudzinski signs to decide', false, 'These signs have poor sensitivity and do not determine LP safety.'),
        o('Screen for immunocompromise, prior CNS disease, new seizure within 1 week, papilledema, GCS <10-11 or focal neurological deficit; if none are present, proceed to LP without CT', true, 'Correct. These features predict mass lesion or raised ICP risk. He has none, so LP can be done after stabilization.'),
        o('Ask about travel only', false, 'Not relevant to LP safety.'),
        o('Skip the neurological exam because he is confused', false, 'The exam is essential to guide LP safety.')
      ], teaching: 'Do not order CT reflexively; use the clinical criteria.' },
    { stage: ST.test, reveal: 'GCS 14, no papilledema or focal deficit; BP is 112/68 after fluids and platelets 140,000.', prompt: 'What is the best next test?',
      options: [
        o('CT head in all patients before any further evaluation', false, 'Not needed when criteria are absent and delays diagnostic confirmation.'),
        o('Lumbar puncture now: opening pressure, cell count, glucose with paired serum glucose, protein, Gram stain, culture and PCR (meningococcus and HSV)', true, 'Correct. CSF: opening pressure 34 cmH2O, WBC 3,800 (92% neutrophils), protein 320 mg/dL, glucose 18 mg/dL (serum 110), Gram-negative diplococci.'),
        o('MRI brain with contrast', false, 'Not needed for diagnosis and is slower than LP.'),
        o('EEG', false, 'Not indicated without seizures.')
      ], teaching: 'CSF glucose ratio <0.4, protein >200 mg/dL and WBC >1,000 with neutrophils characterize bacterial meningitis.' },
    { stage: ST.mgmt, reveal: 'CSF Gram stain shows Gram-negative diplococci; blood cultures later grow Neisseria meningitidis. Hemodynamics are stable after fluids.', prompt: 'Which plan is correct?',
      options: [
        o('Ceftriaxone alone, no isolation and no contact prophylaxis', false, 'Meningococcus is transmitted by respiratory droplets; isolation and prophylaxis for close contacts are essential.'),
        o('Continue ceftriaxone 2 g IV every 12 hours for 5-7 days, stop vancomycin once the organism is identified, droplet isolation for 24 hours, notify public health, and give ciprofloxacin 500 mg single dose to close contacts; dexamethasone started with first dose (stop if not pneumococcal per local practice)', true, 'Correct. This covers definitive antibiotics, de-escalation, infection control and prophylaxis.'),
        o('Acyclovir monotherapy for presumed HSV encephalitis', false, 'The CSF profile and Gram stain indicate bacterial disease; acyclovir adds no benefit alone.'),
        o('Switch to oral amoxicillin after 48 hours', false, 'IV therapy is continued for the full 5-7 days in meningococcal disease.')
      ], teaching: 'Contraindication check: do not delay antibiotics; isolate and give prophylaxis to close contacts.' }
  ],
  debrief: {
    diagnosis: 'Meningococcal meningitis with meningococcemia (purpuric rash) in a college student.',
    pivots: ['Fever, rash and meningism triggered empiric antibiotics before imaging.', 'Dexamethasone was given before or with the first antibiotic dose.', 'Clinical criteria showed no need for CT before LP.', 'Isolation and contact prophylaxis were part of definitive care.'],
    mimicsExcluded: ['Viral meningitis: CSF WBC and glucose profile are bacterial.', 'HSV encephalitis: no temporal signs and CSF neutrophilic.', 'SAH: no thunderclap and CSF without blood.', 'Septic shock without CNS involvement: CSF is infected.'],
    takeaways: ['Antibiotics within 1 hour; do not delay for CT or LP.', 'Dexamethasone 0.15 mg/kg every 6 hours before or with the first antibiotic.', 'Add ampicillin for age >50 or immunosuppression; acyclovir if encephalitis is possible.', 'Droplet isolation and prophylaxis for close contacts.']
  }
}
]
