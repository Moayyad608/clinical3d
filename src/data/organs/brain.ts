import type { OrganClinicalModule } from '../../types/clinical'
import { brainCases } from './cases/brainCases'

const uptodate = (q: string) => `https://www.uptodate.com/contents/search?search=${encodeURIComponent(q)}`
const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`

export const brain: OrganClinicalModule = {
  id: 'brain',
  name: 'Brain & CNS',
  system: 'neuro',
  presentation: 'Acute focal neurological deficit and thunderclap headache: ischemic stroke, intracerebral hemorrhage, subarachnoid hemorrhage, meningitis/encephalitis and status epilepticus.',
  bedside: {
    steps: [
      { phase: 'Stabilize', title: 'ABCDE, glucose and the clock', items: [
        'Airway: GCS ≤8, vomiting with decreased consciousness, or inability to protect the airway needs intubation. Avoid hypoxia (target SpO2 ≥94%).',
        'Check a fingerstick glucose in every acute neurological presentation: hypoglycemia (<60 mg/dL) mimics stroke and seizure; treat if <60 (D50 25 g).',
        'Establish last known well (LKW), not time of discovery. Wake-up strokes count from the time the patient was last seen normal.',
        'Activate the stroke code for any focal deficit within 24 hours: IV access, ECG, BP, NIHSS, and noncontrast CT head within 20-25 minutes of arrival.',
        'Red flags: thunderclap onset, GCS drop ≥2, fever with neck stiffness or petechiae, seizure ≥5 minutes, BP >220/120, anticoagulant use, pupillary asymmetry, bradycardia with hypertension (Cushing response).'] },
      { phase: 'History', title: 'Onset pattern and discriminating questions', items: [
        'Abrupt maximal onset in under 1 minute: SAH (thunderclap). Stepwise or sudden focal loss: stroke. Progressive over hours with headache and vomiting: ICH.',
        'Stroke risk: atrial fibrillation, hypertension, diabetes, recent neck trauma or manipulation (dissection), cocaine, anticoagulant or antiplatelet use, recent surgery or GI bleed.',
        'Fever, headache, neck stiffness, rash, photophobia, recent otitis or sinusitis, immunosuppression, travel, animal exposure: CNS infection.',
        'Behavior change, seizure, or confusion with fever and temporal symptoms (olfactory hallucinations): HSV encephalitis.',
        'Known epilepsy, missed antiseizure medication, alcohol withdrawal, head injury, or tumor: seizure triggers. Pregnancy or postpartum: eclampsia, cerebral venous thrombosis.'] },
      { phase: 'Examine', title: 'Focused neurological exam', items: [
        'BE-FAST: Balance, Eyes, Face droop, Arm drift, Speech, Time. NIHSS (0-42): ≥6 suggests large vessel occlusion; >16 predicts poor outcome.',
        'Cortical signs localize: aphasia (left MCA), neglect (right MCA), gaze deviation toward the lesion, hemianopia; brainstem signs (diplopia, crossed deficits, dysarthria) suggest posterior circulation.',
        'Meningism (neck stiffness, Kernig and Brudzinski signs) has low sensitivity (about 30%) for bacterial meningitis; absence does not exclude. Petechial rash suggests meningococcus.',
        'Fundoscopy: papilledema (raised ICP), subhyaloid hemorrhage (SAH), Cranial nerve III palsy with dilated pupil (posterior communicating aneurysm).',
        'Cardiac and vascular: irregularly irregular pulse, carotid bruit, BP in both arms (dissection).'] },
      { phase: 'Test', title: 'Initial bedside and imaging tests', items: [
        'Noncontrast CT head first-line: excludes hemorrhage in minutes; may be normal in early ischemia (hypodensity, loss of gray-white differentiation, hyperdense MCA). ASPECTS score 10 = normal.',
        'CT angiography head and neck at the same sitting for suspected large vessel occlusion; do not wait for creatinine in suspected stroke.',
        'MRI with DWI is the most sensitive test for ischemia, especially posterior circulation.',
        'Labs: glucose, CBC with platelets, INR/aPTT (before lysis only if anticoagulant use or coagulopathy suspected), BMP/sodium, troponin, toxicology; blood cultures if infection suspected.',
        'Lumbar puncture: record opening pressure; CSF cell count, glucose, protein, Gram stain, culture, HSV PCR; xanthochromia for suspected SAH when CT is negative.'] }
    ],
    nextBestStep: [
      { when: 'Focal deficit within 4.5 h of LKW, CT without hemorrhage, BP <185/110, no exclusion', action: 'IV thrombolysis now (alteplase 0.9 mg/kg max 90 mg, or tenecteplase 0.25 mg/kg max 25 mg) and CTA; large vessel occlusion with ASPECTS ≥6 goes to thrombectomy without waiting for lysis effect.', urgent: true },
      { when: 'CT shows intracerebral hemorrhage', action: 'Lower SBP to 130-150 mmHg, reverse anticoagulation (PCC and vitamin K for warfarin; idarucizumab for dabigatran; andexanet or PCC for Xa inhibitors), neurosurgical evaluation for cerebellar hemorrhage >3 cm, hydrocephalus or deterioration.', urgent: true },
      { when: 'Thunderclap headache and CT within 6 h shows blood', action: 'Aneurysmal SAH: CTA head, nimodipine 60 mg every 4 h, SBP <160 until secured, neurosurgery/neurointerventional repair within 24 hours.', urgent: true },
      { when: 'Fever, headache, neck stiffness or altered mental status', action: 'Bacterial meningitis until proven otherwise: blood cultures, then dexamethasone 0.15 mg/kg plus ceftriaxone 2 g and vancomycin within 1 hour; CT before LP only if indicated; add ampicillin if age >50 or immunosuppressed; acyclovir if encephalitis possible.', urgent: true },
      { when: 'Seizure lasting ≥5 minutes or repeated without recovery', action: 'Status epilepticus: IM midazolam 10 mg or IV lorazepam 0.1 mg/kg (max 4 mg, repeat once); at 20 minutes give levetiracetam 60 mg/kg (max 4,500 mg), fosphenytoin or valproate; check glucose and sodium.', urgent: true },
      { when: 'Thunderclap headache with negative CT over 6 hours after onset', action: 'Lumbar puncture for xanthochromia (spectrophotometry ≥12 h from onset) or CTA to exclude aneurysm; consider RCVS, dissection, CVT, pituitary apoplexy.' },
      { when: 'Glucose <60 mg/dL, hyponatremia, drug effect or Todd paresis', action: 'Treat the metabolic or postictal mimic; if the deficit persists beyond expected, treat as stroke.' }
    ]
  },
  pathologies: [
    {
      id: 'ischemic-stroke',
      name: 'Acute Ischemic Stroke',
      definition: 'Focal neurological deficit from arterial occlusion causing cerebral infarction. Large vessel occlusion (LVO) involves the ICA, M1 or proximal M2 MCA, basilar or A1/A2/P1 segments.',
      etiology: ['Cardioembolic: atrial fibrillation, left ventricular thrombus, endocarditis, patent foramen ovale', 'Large artery atherosclerosis and carotid stenosis', 'Small vessel (lacunar) disease', 'Arterial dissection, vasculitis, hypercoagulable states, sickle cell disease'],
      riskFactors: ['Hypertension, diabetes, hyperlipidemia, smoking', 'Atrial fibrillation (CHA2DS2-VASc)', 'Prior stroke or TIA', 'Age, cocaine and amphetamine use, pregnancy and oral contraceptives'],
      pathophysiology: [
        { mechanism: 'Arterial occlusion produces a core of irreversible infarction surrounded by a salvageable ischemic penumbra', sign: 'Sudden focal deficit; time is brain (about 1.9 million neurons lost per minute in LVO)' },
        { mechanism: 'Middle cerebral artery territory ischemia', sign: 'Contralateral face and arm weakness, aphasia (dominant), neglect (non-dominant), gaze deviation to the lesion' },
        { mechanism: 'Posterior circulation ischemia', sign: 'Vertigo, diplopia, dysarthria, crossed signs, ataxia, drowsiness (basilar occlusion)' },
        { mechanism: 'Cytotoxic edema peaks at days 2-5', sign: 'Malignant MCA infarction with herniation, decline in consciousness' },
        { mechanism: 'Reperfusion injury', sign: 'Hemorrhagic transformation, angioedema (ACE inhibitor users)' }
      ],
      diagnostics: {
        criteria: [
          'Sudden focal deficit with imaging excluding hemorrhage; confirm with DWI MRI (sensitive within minutes) or CT hypodensity.',
          'NIHSS 0-42: 1-4 minor, 5-15 moderate, 16-20 moderate to severe, 21-42 severe.',
          'IV thrombolysis: LKW within 4.5 h, deficit disabling, CT without hemorrhage; may extend to 9 h or wake-up strokes with DWI-FLAIR or perfusion mismatch.',
          'Exclusions: BP >185/110 refractory, glucose <50 mg/dL, platelets <100,000, INR >1.7, aPTT elevated with heparin, DOAC within 48 h (unless normal labs), prior ICH, ischemic stroke or severe head trauma within 3 months, intracranial neoplasm or AVM, GI/GU bleed within 21 days, major surgery within 14 days, aortic dissection, infective endocarditis.'
        ],
        cutoffs: ['Alteplase 0.9 mg/kg (max 90 mg): 10% bolus over 1 minute, remaining 90% over 60 minutes. Tenecteplase 0.25 mg/kg (max 25 mg) single bolus is an accepted alternative', 'Door-to-CT ≤25 min, door-to-needle ≤60 min (goal ≤45), door-to-groin ≤90 min', 'Thrombectomy: LVO, NIHSS ≥6, ASPECTS ≥6, mRS 0-1, within 6 h; 6-24 h with DAWN/DEFUSE-3 mismatch; large core (ASPECTS 3-5) reasonable', 'BP <185/110 before lysis, <180/105 for 24 h after; permissive up to 220/120 if no reperfusion therapy'],
        goldStandard: 'MRI with DWI for infarct; CTA or MRA for vessel occlusion; catheter angiography confirms and treats LVO.'
      },
      management: {
        acute: [
          'Stroke code: glucose, noncontrast CT, ± CTA/CTP; do not delay lysis for CTA or lab results unless anticoagulant use or coagulopathy is suspected.',
          'IV alteplase or tenecteplase within 4.5 hours of LKW if no contraindication; angioedema, symptomatic ICH (about 6%) are known risks.',
          'Lower BP to <185/110 with labetalol 10-20 mg IV or nicardipine 5 mg/h before lysis; do not treat BP <220/120 without reperfusion.',
          'Maintain euglycemia (140-180 mg/dL), normothermia, head of bed flat unless raised ICP or aspiration risk, NPO until swallow screen.'
        ],
        definitive: [
          'Antiplatelet therapy: aspirin 160-325 mg within 24-48 h (delay 24 h after thrombolysis); dual antiplatelet (aspirin plus clopidogrel) for 21 days for minor stroke (NIHSS ≤3) or high-risk TIA (ABCD2 ≥4).',
          'High-intensity statin (atorvastatin 80 mg), BP target <130/80 after the acute phase, diabetes control.',
          'Atrial fibrillation: anticoagulation (DOAC), starting within 48 h for minor and 6-14 days for larger infarcts per infarct size.',
          'Carotid endarterectomy within 2 weeks for symptomatic stenosis 70-99% (50-69% in selected patients).'
        ],
        interventional: [
          'Mechanical thrombectomy for LVO per criteria above, without waiting for thrombolytic effect.',
          'Decompressive hemicraniectomy for malignant MCA infarction in patients ≤60 years within 48 hours (also considered in older patients).',
          'Symptomatic ICH after lysis: stop infusion, cryoprecipitate 10 units, tranexamic acid 1,000 mg, neurosurgical consultation.',
          'Angioedema after lysis: methylprednisolone, diphenhydramine, famotidine, icatibant if refractory; airway control.'
        ]
      }
    },
    {
      id: 'ich',
      name: 'Intracerebral Hemorrhage',
      definition: 'Spontaneous bleeding into the brain parenchyma, often with hematoma expansion in the first 3-6 hours and intraventricular extension.',
      etiology: ['Hypertensive vasculopathy (deep: basal ganglia, thalamus, pons, cerebellum)', 'Cerebral amyloid angiopathy (lobar, older patients)', 'Anticoagulant or antithrombotic therapy', 'Vascular malformations, tumor, venous thrombosis, cocaine and amphetamines'],
      riskFactors: ['Chronic hypertension', 'Anticoagulant therapy (warfarin, DOAC)', 'Age >65, alcohol, smoking', 'Prior ICH, coagulopathy, thrombocytopenia'],
      pathophysiology: [
        { mechanism: 'Rupture of lipohyalinotic small penetrating arteries', sign: 'Sudden deficit evolving over minutes to hours with headache and vomiting' },
        { mechanism: 'Hematoma expansion and mass effect', sign: 'Declining consciousness, rising ICP, Cushing triad (hypertension, bradycardia, irregular respiration)' },
        { mechanism: 'Intraventricular extension and obstructive hydrocephalus', sign: 'Drowsiness, vomiting, upgaze palsy (Parinaud)' },
        { mechanism: 'Perihematomal edema peaking at 3-5 days', sign: 'Delayed deterioration' }
      ],
      diagnostics: {
        criteria: ['Noncontrast CT: hyperdense parenchymal hematoma; CTA spot sign predicts expansion.', 'ICH score (0-6): GCS 3-4 (2 points), 5-12 (1); volume ≥30 mL (1); intraventricular blood (1); infratentorial origin (1); age ≥80 (1).', 'Reversal indications: any anticoagulant use with hemorrhage.'],
        cutoffs: ['Hematoma volume (ABC/2): ≥30 mL poor prognosis', 'SBP target 130-150 mmHg (avoid <130 and rapid drops over 70 mmHg)', 'Cerebellar hematoma >3 cm, hydrocephalus or brainstem compression: surgical indication', 'INR ≥1.3 on warfarin requires reversal; platelets <100,000 consider transfusion'],
        goldStandard: 'Noncontrast CT head (immediate); CTA and MRI for underlying vascular lesion.'
      },
      management: {
        acute: [
          'Intubate for GCS ≤8; head of bed 30 degrees; avoid hypotonic fluids.',
          'BP: if SBP 150-220 lower to 140 within 1 hour with nicardipine or labetalol; target 130-150, avoiding SBP <130.',
          'Warfarin: 4-factor PCC (dose per INR) plus vitamin K 10 mg IV. Dabigatran: idarucizumab 5 g IV. Factor Xa inhibitors: andexanet alfa or 4F-PCC 50 U/kg. Heparin: protamine 1 mg per 100 units given in prior 2-3 hours (max 50 mg).',
          'Do not transfuse platelets for antiplatelet-related ICH unless surgery planned.',
          'ICP: hypertonic saline 3% or mannitol 0.5-1 g/kg for herniation signs; target CPP 60-70.'
        ],
        definitive: [
          'ICU or stroke unit care, seizure treatment only for clinical or electrographic seizures (no prophylaxis).',
          'Treat the cause: BP control long term <130/80, review antithrombotics, evaluate for vascular malformations.',
          'Pharmacologic VTE prophylaxis 24-48 h after stable hematoma; intermittent pneumatic compression from day 1.',
          'Resume anticoagulation timing individualized (about 4-8 weeks in selected cases).'
        ],
        interventional: ['EVD for obstructive hydrocephalus or intraventricular hemorrhage', 'Surgical evacuation for cerebellar hemorrhage >3 cm with deterioration or brainstem compression', 'Minimally invasive surgery for supratentorial hematoma 20-50 mL in selected patients', 'Decompressive craniectomy for refractory ICP']
      }
    },
    {
      id: 'sah',
      name: 'Aneurysmal Subarachnoid Hemorrhage',
      definition: 'Blood in the subarachnoid space, 85% from ruptured saccular aneurysm. Thunderclap headache reaches maximum intensity in under 1 minute.',
      etiology: ['Saccular aneurysm (anterior communicating, posterior communicating, MCA bifurcation)', 'Perimesencephalic hemorrhage (benign)', 'AVM, arterial dissection, cocaine, sickle cell, mycotic aneurysm', 'Trauma (most common SAH overall)'],
      riskFactors: ['Hypertension, smoking, heavy alcohol use', 'Family history, polycystic kidney disease, Ehlers-Danlos', 'Female sex, age 40-60', 'Prior aneurysm or SAH'],
      pathophysiology: [
        { mechanism: 'Sudden arterial rupture into CSF spaces under arterial pressure', sign: 'Thunderclap headache, vomiting, transient LOC' },
        { mechanism: 'Blood irritates the meninges', sign: 'Neck stiffness after 6-12 hours, photophobia, fever' },
        { mechanism: 'Aneurysm expansion compresses CN III', sign: 'Dilated pupil with ptosis and down-and-out eye (posterior communicating)' },
        { mechanism: 'Rebleeding peaks in the first 24 hours (4-14%)', sign: 'Sudden deterioration, herniation' },
        { mechanism: 'Delayed cerebral ischemia from vasospasm days 4-14 (peak 7-10)', sign: 'New focal deficit or drowsiness after clinical improvement' }
      ],
      diagnostics: {
        criteria: ['Ottawa SAH Rule (alert patients with new severe headache): investigate if any of: age ≥40, neck pain or stiffness, witnessed LOC, onset during exertion, thunderclap onset (instantly peaking), limited neck flexion on exam.', 'CT head within 6 hours of onset has about 100% sensitivity when read by a neuroradiologist on a modern scanner; sensitivity falls after 6 hours (about 85% at 5-7 days).', 'If CT negative and >6 hours: lumbar puncture (xanthochromia by spectrophotometry ≥12 hours; RBCs not clearing from tube 1 to 4) or CTA.', 'Severity: Hunt-Hess I-V and WFNS; modified Fisher predicts vasospasm.'],
        cutoffs: ['Hunt-Hess I-II good grade; IV-V poor grade (consider early EVD)', 'Hydrocephalus in about 20%', 'Hyponatremia (cerebral salt wasting) in up to 30%', 'Transcranial Doppler MCA velocity >120 cm/s suggests vasospasm; >200 severe'],
        goldStandard: 'Digital subtraction angiography locates the aneurysm; CTA is the first-line vascular study.'
      },
      management: {
        acute: [
          'Airway and ICU admission; analgesia and antiemetics; avoid antiplatelets and anticoagulants.',
          'BP: keep SBP <160 mmHg before the aneurysm is secured, avoid hypotension.',
          'Nimodipine 60 mg orally every 4 hours for 21 days (30 mg every 2 hours if hypotensive) to improve outcome.',
          'Reverse anticoagulation; maintain euvolemia and normal sodium (fludrocortisone or hypertonic saline for hyponatremia).',
          'Seizure treatment only if seizures occur.'
        ],
        definitive: [
          'Secure the aneurysm within 24 hours: endovascular coiling preferred when feasible (ISAT), clipping for complex or MCA aneurysms.',
          'Vasospasm: euvolemia, induced hypertension for delayed ischemia, intra-arterial vasodilators or angioplasty if refractory.',
          'Pharmacologic VTE prophylaxis starting 24 h after securing the aneurysm.',
          'Screening of family members in selected cases.'
        ],
        interventional: ['Endovascular coiling (with balloon or stent assistance) or surgical clipping', 'External ventricular drain for acute hydrocephalus and poor grade SAH', 'Intra-arterial vasodilator or balloon angioplasty for refractory vasospasm', 'Lumbar drain or shunt for chronic hydrocephalus']
      }
    },
    {
      id: 'cns-infection',
      name: 'Bacterial Meningitis vs. Viral Encephalitis',
      definition: 'Bacterial meningitis is purulent infection of the meninges; encephalitis is inflammation of the brain parenchyma (HSV most common sporadic cause). Both are neurological emergencies.',
      etiology: ['Bacterial: Streptococcus pneumoniae, Neisseria meningitidis, Listeria (age >50, immunosuppression, pregnancy), Haemophilus', 'Viral: HSV-1 (temporal lobe), VZV, enteroviruses, West Nile, arboviruses', 'Autoimmune encephalitis (anti-NMDAR), TB, cryptococcus in immunosuppression', 'Neurosurgical or post-traumatic: Staphylococcus, Gram-negative rods'],
      riskFactors: ['Age <5 or >60, college dormitories (meningococcus)', 'Immunosuppression, asplenia, HIV, alcoholism', 'CSF leak, otitis, sinusitis, pneumonia, endocarditis', 'Recent neurosurgery or head trauma'],
      pathophysiology: [
        { mechanism: 'Bacteria cross the blood-brain barrier and trigger cytokine release, raising permeability and ICP', sign: 'Headache, photophobia, fever, neck stiffness' },
        { mechanism: 'Vasculitis and cerebral edema', sign: 'Altered mentation, seizures, focal deficits, cranial neuropathies (CN VI, VII, VIII)' },
        { mechanism: 'Meningococcal endotoxin and DIC', sign: 'Petechial or purpuric rash, shock, adrenal hemorrhage' },
        { mechanism: 'HSV invades the temporal and orbitofrontal lobes', sign: 'Fever, personality change, aphasia, anosmia or olfactory hallucinations, seizures' }
      ],
      diagnostics: {
        criteria: ['Classic triad (fever, neck stiffness, altered mental status) is present in only about 44% of bacterial meningitis; 95% have at least two of four features including headache.', 'CSF bacterial: opening pressure >20-25 cmH2O, WBC >1,000/uL (neutrophil predominant), protein >200 mg/dL, glucose <40 mg/dL or CSF:serum ratio <0.4, lactate >3.5-4 mmol/L, positive Gram stain (60-90% sensitivity).', 'CSF viral: WBC 10-500 lymphocytes, protein 50-100 mg/dL, normal glucose; HSV PCR sensitivity >95% (can be negative in first 72 hours: repeat).', 'CT before LP if: immunocompromise, history of CNS disease, new seizure within 1 week, papilledema, altered consciousness (GCS <10-11), focal deficit.'],
        cutoffs: ['Door-to-antibiotic ≤1 hour; do not delay antibiotics for CT or LP', 'Blood cultures positive in 50-80% before antibiotics', 'MRI in HSV: temporal lobe T2/FLAIR hyperintensity and restricted diffusion', 'Procalcitonin >0.5 ng/mL favors bacterial'],
        goldStandard: 'CSF culture and Gram stain for bacterial meningitis; CSF HSV PCR for encephalitis; MRI brain for encephalitis.'
      },
      management: {
        acute: [
          'Blood cultures, then dexamethasone 0.15 mg/kg every 6 hours for 4 days, started with or before the first antibiotic dose (benefit mostly pneumococcus).',
          'Empiric antibiotics: ceftriaxone 2 g IV every 12 h plus vancomycin 15-20 mg/kg every 8-12 h; add ampicillin 2 g every 4 h for age >50, immunosuppression, pregnancy (Listeria); meropenem or cefepime after neurosurgery.',
          'Acyclovir 10 mg/kg IV every 8 h empirically for any encephalitis features until HSV PCR is negative.',
          'Droplet isolation for 24 hours after antibiotics if meningococcus suspected; notify public health.',
          'Manage shock, seizures, and raised ICP.'
        ],
        definitive: [
          'Duration: pneumococcus 10-14 days; meningococcus 5-7 days; Listeria 21 days; HSV encephalitis acyclovir 14-21 days.',
          'Close contact prophylaxis for meningococcus: ciprofloxacin 500 mg single dose, rifampin, or ceftriaxone 250 mg IM.',
          'Stop dexamethasone if not pneumococcal; stop vancomycin once susceptible organism identified.',
          'Audiology after meningitis; vaccination review.'
        ],
        interventional: ['Lumbar puncture with opening pressure', 'EVD for hydrocephalus', 'Surgical drainage of subdural empyema or brain abscess', 'Source control (sinus or ear surgery)']
      }
    },
    {
      id: 'status-epilepticus',
      name: 'Status Epilepticus',
      definition: 'Seizure lasting ≥5 minutes, or two or more seizures without return to baseline. Refractory when it persists after a benzodiazepine and a second-line antiseizure drug; super-refractory beyond 24 hours of anesthetic therapy.',
      etiology: ['Antiseizure drug nonadherence or low levels', 'Acute: stroke, infection, trauma, tumor, hypoglycemia, hyponatremia, alcohol or benzodiazepine withdrawal', 'Toxic: isoniazid, tricyclics, bupropion, theophylline, cocaine', 'Eclampsia, autoimmune encephalitis'],
      riskFactors: ['Known epilepsy and missed doses', 'Structural brain lesions', 'Alcohol use disorder', 'Pregnancy and postpartum (eclampsia)'],
      pathophysiology: [
        { mechanism: 'Failure of seizure termination (GABA-A receptor internalization, glutamate overactivity)', sign: 'Benzodiazepine efficacy declines with time: treat early' },
        { mechanism: 'Sustained muscle activity and sympathetic surge', sign: 'Hyperthermia, lactic acidosis, rhabdomyolysis, arrhythmia' },
        { mechanism: 'Neuronal injury after 30-60 minutes', sign: 'Persistent encephalopathy; electrical seizures continue without motor signs (nonconvulsive status)' },
        { mechanism: 'Postictal depression of function', sign: 'Todd paresis and confusion up to 48 hours' }
      ],
      diagnostics: {
        criteria: ['Clinical diagnosis for convulsive status; EEG confirms nonconvulsive status in unexplained altered mentation.', 'Evaluate etiology: glucose, sodium, calcium, magnesium, toxicology, antiseizure drug levels, CT head, LP if fever, pregnancy test.'],
        cutoffs: ['5 minutes: treat; 20 minutes: second-line; 40 minutes: refractory', 'Lorazepam 0.1 mg/kg IV max 4 mg per dose (repeat once); diazepam 0.15-0.2 mg/kg max 10 mg; midazolam IM 10 mg (>40 kg), 5 mg (13-40 kg)', 'Levetiracetam 60 mg/kg max 4,500 mg; fosphenytoin 20 mg PE/kg max 1,500 mg; valproate 40 mg/kg max 3,000 mg (ESETT: equivalent efficacy, about 47%)', 'Continuous EEG for all refractory cases and for patients not awakening within 60 minutes'],
        goldStandard: 'EEG; clinical diagnosis for convulsive status.'
      },
      management: {
        acute: [
          '0-5 min: airway, oxygen, monitor, IV access, glucose; thiamine 100 mg before dextrose in malnourished or alcohol use; dextrose 25 g if glucose <60.',
          '5-20 min: benzodiazepine: IM midazolam 10 mg (no IV needed) or IV lorazepam 0.1 mg/kg (max 4 mg, repeat once) or IV diazepam; underdosing is the most common error.',
          '20-40 min: levetiracetam 60 mg/kg (max 4,500 mg), or fosphenytoin or valproate (avoid valproate in pregnancy, liver disease or mitochondrial disease).',
          '>40 min (refractory): intubate and start continuous midazolam (0.2 mg/kg bolus then 0.1-2 mg/kg/h) or propofol (2 mg/kg then 30-200 mcg/kg/min) with continuous EEG; ketamine or pentobarbital if refractory.',
          'Specific causes: isoniazid toxicity pyridoxine 5 g IV; eclampsia magnesium 4-6 g IV; hyponatremia hypertonic saline 100-150 mL.'
        ],
        definitive: [
          'Treat underlying cause (CNS infection, structural lesion, metabolic derangement).',
          'Maintenance antiseizure medication; ICU monitoring.',
          'Check for rhabdomyolysis and aspiration; treat hyperthermia.',
          'Neurology follow-up and medication adherence counseling.'
        ],
        interventional: ['Intubation and burst-suppression anesthesia for refractory status', 'Continuous EEG monitoring', 'Neurosurgical resection or immunotherapy (steroids, IVIG, plasma exchange) for structural or autoimmune causes', 'Ketogenic diet or immunotherapy in super-refractory status']
      }
    }
  ],
  differentials: {
    title: 'Acute focal neurological deficit and thunderclap headache: neurological diagnoses and mimics',
    rows: [
      { condition: 'Acute ischemic stroke', history: 'Sudden focal deficit, maximal at onset; atrial fibrillation, hypertension, diabetes; LKW known', exam: 'BE-FAST positive, aphasia or neglect, gaze deviation, NIHSS ≥6 in LVO', ecgLabs: 'Glucose normal, ECG often AF; troponin; INR/platelets for lysis safety', imagingFirstLine: 'Noncontrast CT: normal early; hyperdense MCA, loss of gray-white; ASPECTS', imagingGoldStandard: 'MRI DWI and CTA/angiography', contraindications: 'Thrombolysis if ICH, BP >185/110, glucose <50, INR >1.7, platelets <100,000, DOAC within 48 h; antiplatelets for 24 h after lysis; aggressive BP lowering without reperfusion' },
      { condition: 'Intracerebral hemorrhage', history: 'Headache, vomiting, evolving deficit over minutes to hours; hypertension or anticoagulant use', exam: 'Declining consciousness, hemiparesis, Cushing response; cerebellar ataxia and vomiting', ecgLabs: 'INR, platelets, anti-Xa; glucose; BP often >180', imagingFirstLine: 'Noncontrast CT: hyperdense hematoma', imagingGoldStandard: 'CTA with spot sign; MRI for cause', contraindications: 'Thrombolysis, antithrombotics; SBP <130; platelet transfusion for antiplatelet ICH without surgery; lumbar puncture with mass effect' },
      { condition: 'Subarachnoid hemorrhage', history: 'Thunderclap headache peaking in <1 minute, exertion, vomiting, neck pain, brief LOC', exam: 'Neck stiffness (delayed), CN III palsy, subhyaloid hemorrhage, drowsiness', ecgLabs: 'ECG changes (ST-T, QT prolongation), hyponatremia, troponin leak', imagingFirstLine: 'Noncontrast CT within 6 h (≈100% sensitivity); LP if >6 h and negative', imagingGoldStandard: 'Digital subtraction angiography (CTA first-line)', contraindications: 'Antithrombotics; SBP >160 untreated before securing; hypotension; nimodipine IV; delayed repair beyond 24 h' },
      { condition: 'Bacterial meningitis', history: 'Fever, headache, stiff neck, photophobia, vomiting; recent otitis, pneumonia, dorm living', exam: 'Meningism, petechiae, altered mental status, papilledema in some', ecgLabs: 'CSF WBC >1,000 PMN, protein >200, glucose <40, lactate >3.5; blood culture positive; leukocytosis', imagingFirstLine: 'CT only if indicated (immunocompromised, focal deficit, GCS <10-11, papilledema, seizure)', imagingGoldStandard: 'LP with CSF culture and Gram stain', contraindications: 'Delaying antibiotics for CT or LP; LP with mass effect or coagulopathy; steroids if septic shock without pneumococcus (not contraindicated); omitting ampicillin in older adults' },
      { condition: 'HSV encephalitis', history: 'Fever, behavior change, confusion, seizure, olfactory hallucinations over days', exam: 'Aphasia, memory deficits, focal seizures, no marked meningism', ecgLabs: 'CSF lymphocytic pleocytosis (10-500), RBCs, protein 50-100, glucose normal; HSV PCR positive', imagingFirstLine: 'CT often normal early', imagingGoldStandard: 'MRI temporal/orbitofrontal FLAIR hyperintensity; CSF HSV PCR', contraindications: 'Delay of acyclovir waiting for PCR; steroids as sole therapy; dosing without renal adjustment; stopping acyclovir after a single negative PCR in the first 72 h' },
      { condition: 'Status epilepticus and Todd paresis', history: 'Epilepsy, missed doses, alcohol withdrawal, head injury, convulsion witnessed', exam: 'Continuous seizure or repeated, postictal confusion, resolving hemiparesis', ecgLabs: 'Lactic acidosis, CK up, glucose, Na, Ca; antiseizure drug levels', imagingFirstLine: 'CT head (cause), glucose and electrolytes', imagingGoldStandard: 'EEG (nonconvulsive status)', contraindications: 'Underdosed benzodiazepines; phenytoin in absence status; valproate in pregnancy or hepatic failure; neuromuscular blockade without EEG; glucose before thiamine in alcohol use' },
      { condition: 'Cerebral venous sinus thrombosis', history: 'Headache over days, seizure, pregnancy or postpartum, oral contraceptives, hypercoagulable state', exam: 'Papilledema, focal deficits crossing arterial territories, seizures', ecgLabs: 'D-dimer elevated (sensitivity limited); CSF opening pressure high', imagingFirstLine: 'Noncontrast CT: dense sinus; often normal', imagingGoldStandard: 'MR or CT venography', contraindications: 'Lumbar puncture with elevated ICP before imaging; withholding anticoagulation because of venous hemorrhage (heparin is indicated)' },
      { condition: 'Metabolic and migraine mimics (hypoglycemia, hyponatremia, hemiplegic migraine)', history: 'Diabetes with insulin or sulfonylurea, alcohol, prior identical attacks with aura', exam: 'Hemiparesis with normal vascular findings, sweating, confusion; resolves with glucose', ecgLabs: 'Glucose <60 mg/dL; Na <125; toxicology', imagingFirstLine: 'Fingerstick glucose; CT to exclude hemorrhage', imagingGoldStandard: 'Resolution after correction; MRI normal', contraindications: 'Thrombolysis when glucose <50 and symptoms resolve with dextrose; triptans in hemiplegic migraine or suspected stroke' }
    ]
  },
  pearls: [
    'Check glucose first in every acute neurological presentation; it takes 10 seconds and prevents inappropriate stroke activation.',
    'Do not wait for INR, platelets or creatinine before lysis or CTA unless a coagulopathy or anticoagulant is suspected.',
    'Door-to-needle ≤60 minutes; each 15-minute delay lowers the chance of independence at discharge.',
    'NIHSS ≥6 with cortical signs predicts large vessel occlusion; go straight to CTA.',
    'In stroke mimics, the symptomatic ICH risk of thrombolysis is low (about 1%): do not withhold for fear of a mimic.',
    'CT within 6 hours of onset detects SAH in nearly all cases when read by a neuroradiologist; a negative CT after 6 hours requires LP or CTA.',
    'Nimodipine improves outcome after SAH by reducing delayed ischemia; it does not prevent angiographic vasospasm.',
    'Dexamethasone must be given with or before the first antibiotic dose in suspected bacterial meningitis.',
    'For suspected HSV encephalitis, start acyclovir 10 mg/kg every 8 hours and do not stop it after a single negative early PCR.',
    'In status epilepticus, give an adequate benzodiazepine dose early; most treatment failures are underdosing.'
  ],
  pitfalls: [
    { trap: 'Sending a stroke patient for MRI first or waiting for labs before CT', why: 'Every minute of delay loses neurons; CT excludes hemorrhage quickly', fix: 'Go straight to noncontrast CT plus CTA; add MRI later if needed.' },
    { trap: 'Lowering BP aggressively in ischemic stroke without lysis', why: 'The penumbra depends on collateral perfusion', fix: 'Permit up to 220/120 unless lysis or thrombectomy planned (then <185/110).' },
    { trap: 'Giving heparin or aspirin before CT for sudden headache or focal deficit', why: 'Hemorrhage must be excluded before antithrombotics', fix: 'Withhold all antithrombotics until CT is read.' },
    { trap: 'Dismissing a thunderclap headache after a normal CT beyond 6 hours', why: 'CT sensitivity drops over days; sentinel leaks often precede major rupture', fix: 'Perform LP (xanthochromia) or CTA; use the Ottawa SAH rule.' },
    { trap: 'Delaying antibiotics for CT or LP in suspected meningitis', why: 'Mortality rises with each hour of delay', fix: 'Draw cultures, give dexamethasone and antibiotics, then image if indicated.' },
    { trap: 'Missing HSV encephalitis because CT is normal and PCR is negative early', why: 'CT is normal in many early cases and PCR can be falsely negative in first 72 hours', fix: 'Start acyclovir empirically and repeat PCR in 3-7 days if suspicion remains.' },
    { trap: 'Missing posterior circulation stroke with a normal CT', why: 'CT sensitivity is poor in the posterior fossa', fix: 'Use MRI DWI and the HINTS examination in acute vestibular syndrome.' },
    { trap: 'Phenytoin first-line or underdosing lorazepam in status epilepticus', why: 'Benzodiazepine efficacy falls the longer seizures continue; underdosing is the most common error', fix: 'Give lorazepam 0.1 mg/kg (max 4 mg) or IM midazolam 10 mg early, then levetiracetam 60 mg/kg.' }
  ],
  cases: brainCases,
  references: [
    { title: 'Guidelines for the Early Management of Patients With Acute Ischemic Stroke: 2019 Update (AHA/ASA)', source: 'AHA/ASA', kind: 'Guideline', url: pubmed('Guidelines for the Early Management of Patients With Acute Ischemic Stroke 2019 Update to the 2018 Guidelines') },
    { title: '2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage', source: 'AHA/ASA', kind: 'Guideline', url: pubmed('2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage AHA ASA') },
    { title: '2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage', source: 'AHA/ASA', kind: 'Guideline', url: pubmed('2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage AHA ASA') },
    { title: 'European Stroke Organisation (ESO) guidelines on intravenous thrombolysis for acute ischaemic stroke (2021 update)', source: 'ESO', kind: 'Guideline', url: pubmed('European Stroke Organisation guidelines on intravenous thrombolysis for acute ischaemic stroke 2021 update') },
    { title: 'Practice Guidelines for the Management of Bacterial Meningitis', source: 'IDSA', kind: 'Guideline', url: pubmed('Practice Guidelines for the Management of Bacterial Meningitis IDSA') },
    { title: 'ESCMID guideline: diagnosis and treatment of acute bacterial meningitis', source: 'ESCMID', kind: 'Guideline', url: pubmed('ESCMID guideline diagnosis and treatment of acute bacterial meningitis') },
    { title: 'The Management of Encephalitis: Clinical Practice Guidelines', source: 'IDSA', kind: 'Guideline', url: pubmed('The Management of Encephalitis Clinical Practice Guidelines by the Infectious Diseases Society of America') },
    { title: 'Guideline: Treatment of Convulsive Status Epilepticus in Children and Adults', source: 'American Epilepsy Society', kind: 'Guideline', url: pubmed('Evidence-Based Guideline Treatment of Convulsive Status Epilepticus in Children and Adults American Epilepsy Society') },
    { title: 'Guidelines for the Evaluation and Management of Status Epilepticus', source: 'Neurocritical Care Society', kind: 'Guideline', url: pubmed('Neurocritical Care Society Guideline for the Evaluation and Management of Status Epilepticus') },
    { title: 'Clinical decision rule to identify subarachnoid hemorrhage: the Ottawa SAH Rule', source: 'PubMed search', kind: 'PubMed', url: pubmed('Ottawa Subarachnoid Hemorrhage Rule') },
    { title: 'Established Status Epilepticus Treatment Trial (ESETT)', source: 'PubMed search', kind: 'PubMed', url: pubmed('Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus ESETT') },
    { title: 'Mechanical thrombectomy 6 to 24 hours after stroke onset (DAWN and DEFUSE 3)', source: 'PubMed search', kind: 'PubMed', url: pubmed('DAWN DEFUSE 3 thrombectomy 6 to 24 hours after stroke') },
    { title: 'Initial assessment and management of acute stroke', source: 'UpToDate', kind: 'UpToDate', url: uptodate('initial assessment and management of acute stroke') },
    { title: 'Reperfusion therapy for acute ischemic stroke: IV thrombolysis and thrombectomy', source: 'UpToDate', kind: 'UpToDate', url: uptodate('intravenous thrombolytic therapy for acute ischemic stroke') },
    { title: 'Aneurysmal subarachnoid hemorrhage: clinical manifestations and diagnosis', source: 'UpToDate', kind: 'UpToDate', url: uptodate('aneurysmal subarachnoid hemorrhage clinical manifestations diagnosis') },
    { title: 'Clinical features and diagnosis of acute bacterial meningitis in adults', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute bacterial meningitis in adults treatment') },
    { title: 'Convulsive status epilepticus in adults: treatment and prognosis', source: 'UpToDate', kind: 'UpToDate', url: uptodate('convulsive status epilepticus in adults treatment') }
  ]
}
