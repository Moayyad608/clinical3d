import type { OrganClinicalModule } from '../../types/clinical'
import { heartCases } from './cases/heartCases'
import { heartMore } from './cases/heartMore'

const uptodate = (q: string) => `https://www.uptodate.com/contents/search?search=${encodeURIComponent(q)}`
const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`

export const heart: OrganClinicalModule = {
  id: 'heart',
  name: 'Heart',
  system: 'cardiovascular',
  presentation: 'Acute chest pain and dyspnea: ACS, aortic dissection, pericarditis, acute decompensated heart failure.',
  bedside: {
    steps: [
      { phase: 'Stabilize', title: 'ABCDE and red flags', items: [
        'Airway/Breathing: SpO2 <90%, RR >30, stridor, accessory muscle use. Give oxygen only if SpO2 <90%; routine oxygen in normoxic ACS gives no benefit.',
        'Circulation: HR, bilateral arm BP, perfusion (cap refill, lactate), JVP. Two large-bore IVs, continuous monitor, defibrillator pads.',
        'Red flags: syncope, SBP <90 mmHg, pulse deficit, new neurological deficit, tearing pain radiating to back, ongoing pain >20 min, new murmur, JVD with clear lungs.',
        'ECG within 10 minutes of arrival; compare to prior tracings.'] },
      { phase: 'History', title: 'OPQRST plus discriminating questions', items: [
        'Onset: abrupt and maximal at onset (dissection) vs. crescendo over minutes (ACS) vs. days after viral illness (pericarditis).',
        'Provocation/Palliation: exertional and relieved by rest (ischemia); pleuritic, worse supine and better leaning forward (pericarditis); worse lying flat with dyspnea (heart failure).',
        'Quality: pressure/heaviness (ACS); ripping/tearing (dissection); sharp and pleuritic (pericarditis, PE).',
        'Radiation: arm, jaw (ACS); interscapular back (dissection); trapezius ridge (pericarditis, highly specific).',
        'Time: >20 min at rest suggests ACS or dissection; seconds suggests musculoskeletal.',
        'Ask: cocaine/amphetamine use, Marfan/Ehlers-Danlos, bicuspid valve, recent catheterization or cardiac surgery, uncontrolled hypertension, recent viral illness, orthopnea, PND, weight gain, missed diuretics, recent immobility or long travel.'] },
      { phase: 'Examine', title: 'Focused physical exam', items: [
        'Bilateral arm BP difference >20 mmHg, pulse deficit, new diastolic murmur of aortic regurgitation (dissection).',
        'Pericardial friction rub (three components, best heard leaning forward at end-expiration); Beck triad and pulsus paradoxus >10 mmHg (tamponade).',
        'JVP elevation, S3, bibasal crackles, hepatojugular reflux, peripheral edema, cool extremities (heart failure/cardiogenic shock).',
        'New mitral regurgitation murmur 2-7 days after MI (papillary muscle rupture); loud holosystolic murmur with thrill (VSD rupture).',
        'Unilateral leg swelling, tachypnea with clear lungs (PE).'] },
      { phase: 'Test', title: 'Initial bedside tests', items: [
        '12-lead ECG, repeat every 15-30 min if pain ongoing and first ECG non-diagnostic; add V7-V9 for posterior MI and V4R for RV infarct.',
        'High-sensitivity troponin at 0 h and 1-3 h (0/1 h or 0/2 h algorithm).',
        'Point-of-care ultrasound: regional wall motion abnormality, pericardial effusion/tamponade, IVC plethora, B-lines, RV dilation, aortic root >4 cm or intimal flap.',
        'Portable chest radiograph: pulmonary edema, widened mediastinum, pneumothorax, cardiomegaly.',
        'BMP, CBC, BNP/NT-proBNP, lactate, type and screen, coagulation panel, ABG if respiratory distress.'] }
    ],
    nextBestStep: [
      { when: 'ST elevation meeting STEMI criteria (or posterior/Sgarbossa-positive LBBB equivalent)', action: 'Activate cath lab now; aspirin 162-325 mg chewed; primary PCI with first-medical-contact-to-device ≤90 min (≤120 min if transferred).', urgent: true },
      { when: 'Tearing pain, pulse/BP differential, or widened mediastinum, ACS excluded or not typical', action: 'Hold antithrombotics. IV esmolol or labetalol to HR <60 and SBP <120 mmHg, analgesia, emergent CT angiography of the aorta (TEE if unstable). Call cardiothoracic surgery for type A.', urgent: true },
      { when: 'Hypotension, JVD, muffled heart sounds, effusion on POCUS', action: 'Emergency pericardiocentesis or surgical drainage; IV fluids as a bridge; avoid diuretics and vasodilators.', urgent: true },
      { when: 'Non-ischemic ECG, rising or elevated hs-troponin, dynamic changes absent', action: 'NSTE-ACS pathway: antithrombotics, risk score (GRACE), early invasive strategy (<24 h) if high risk; <2 h if refractory angina, hemodynamic or electrical instability.' },
      { when: 'Diffuse concave ST elevation with PR depression, pleuritic positional pain, friction rub', action: 'Acute pericarditis: NSAID plus colchicine; check troponin, echocardiogram, and high-risk features for admission.' },
      { when: 'Orthopnea, JVD, crackles, BNP elevated, congestion on imaging', action: 'Acute decompensated heart failure: IV loop diuretic, vasodilator if SBP >110, non-invasive ventilation if distressed; search for the precipitant (ischemia, arrhythmia, infection, nonadherence).' }
    ]
  },
  pathologies: [
    {
      id: 'acs',
      name: 'Acute Coronary Syndrome (STEMI / NSTEMI / Unstable Angina)',
      definition: 'Acute myocardial ischemia from plaque rupture or erosion with thrombus. STEMI: persistent ST elevation with transmural ischemia from complete occlusion. NSTEMI: ischemia with myocyte necrosis (troponin rise/fall) without persistent ST elevation. Unstable angina: ischemia without biomarker evidence of necrosis.',
      etiology: ['Type 1 MI: atherosclerotic plaque rupture/erosion with occlusive or sub-occlusive thrombus', 'Type 2 MI: supply-demand mismatch (sepsis, tachyarrhythmia, anemia, hypotension)', 'MINOCA: spontaneous coronary artery dissection, coronary vasospasm, embolism, Takotsubo, myocarditis', 'Cocaine-induced vasospasm and thrombosis'],
      riskFactors: ['Age (men ≥45, women ≥55)', 'Hypertension, diabetes, smoking, LDL-C elevation, low HDL-C', 'Family history of premature CAD (male first-degree relative <55, female <65)', 'Chronic kidney disease, HIV, inflammatory disease, cocaine/amphetamine use'],
      pathophysiology: [
        { mechanism: 'Subendocardial/transmural ischemia stimulates cardiac afferent fibers (T1-T4)', sign: 'Pressure-like pain radiating to left arm and jaw with diaphoresis (sympathetic surge)' },
        { mechanism: 'Ischemic LV systolic and diastolic dysfunction raises LV end-diastolic pressure', sign: 'Dyspnea, S3, pulmonary edema' },
        { mechanism: 'Transmural injury current of injury', sign: 'ST elevation in contiguous leads with reciprocal depression' },
        { mechanism: 'Inferior MI with RCA occlusion causes RV infarct and vagal activation', sign: 'Hypotension with clear lungs and JVD; bradycardia, AV block; preload-dependent state' },
        { mechanism: 'Necrosis weakens myocardium days 3-7', sign: 'Papillary muscle rupture (acute MR), VSD, or free-wall rupture (tamponade)' }
      ],
      diagnostics: {
        criteria: [
          'Fourth Universal Definition of MI: rise and/or fall of cardiac troponin with at least one value above the 99th percentile URL, plus at least one of: ischemic symptoms, new ischemic ECG changes, pathological Q waves, imaging evidence of new loss of viable myocardium or regional wall-motion abnormality, or coronary thrombus on angiography.',
          'STEMI ECG: new ST elevation at the J-point in ≥2 contiguous leads of ≥1 mm in all leads except V2-V3; in V2-V3 ≥2 mm in men ≥40 y, ≥2.5 mm in men <40 y, ≥1.5 mm in women.',
          'Posterior MI: ST depression ≥0.5 mm in V1-V3 with tall R waves; confirm with ST elevation ≥0.5 mm in V7-V9.',
          'Left bundle branch block: apply Sgarbossa/Smith-modified criteria (concordant ST elevation ≥1 mm, concordant ST depression ≥1 mm in V1-V3, or discordant ST elevation with ST/S ratio ≤ -0.25).'
        ],
        cutoffs: ['hs-troponin: ≥99th percentile with delta; 0/1 h algorithm rules out if very low baseline with small delta (assay-specific)', 'CK-MB useful only for re-infarction timing; not first-line', 'Reperfusion targets: door-to-balloon ≤90 min, FMC-to-device ≤120 min if transfer, door-to-needle ≤30 min for fibrinolysis', 'GRACE >140 or dynamic ST-T changes, GRACE-high: invasive strategy within 24 h'],
        goldStandard: 'Invasive coronary angiography (defines culprit lesion and anatomy); troponin is the gold-standard biomarker for myocardial necrosis.'
      },
      management: {
        acute: [
          'Aspirin 162-325 mg chewed, then 81 mg daily.',
          'P2Y12 inhibitor loading: ticagrelor 180 mg or prasugrel 60 mg (not if prior stroke/TIA); clopidogrel 600 mg if fibrinolysis or oral anticoagulant use.',
          'Anticoagulation: unfractionated heparin 60-70 U/kg bolus (max 5,000 U) for ACS, 70-100 U/kg for PCI; enoxaparin 1 mg/kg SC q12h alternative in NSTE-ACS.',
          'Sublingual/IV nitroglycerin for ongoing pain or hypertension; contraindicated with SBP <90 mmHg, RV infarct, or phosphodiesterase-5 inhibitor within 24-48 h.',
          'Oxygen only if SpO2 <90%; avoid morphine where possible (delays P2Y12 absorption).',
          'Oral beta-blocker within 24 h if no signs of heart failure, low-output state, PR >0.24 s, or high risk for cardiogenic shock.'
        ],
        definitive: [
          'High-intensity statin immediately (atorvastatin 80 mg); add ezetimibe then PCSK9 inhibitor if LDL-C ≥70 mg/dL.',
          'Dual antiplatelet therapy for 12 months (shorter in high bleeding risk).',
          'ACE inhibitor/ARB for LVEF ≤40%, hypertension, diabetes, or CKD; mineralocorticoid antagonist if LVEF ≤40% with heart failure or diabetes (K+ <5.0, eGFR >30).',
          'Cardiac rehabilitation, smoking cessation, risk-factor control.'
        ],
        interventional: [
          'STEMI: primary PCI if achievable within 120 min of first medical contact; otherwise fibrinolysis (tenecteplase) within 30 min of arrival, followed by transfer for angiography at 2-24 h.',
          'Cardiogenic shock or ongoing ischemia: immediate angiography regardless of timing.',
          'CABG preferred: left main stenosis >50%, multivessel CAD with diabetes or LVEF <50%, SYNTAX score >22, or failed PCI.',
          'Mechanical complications (papillary muscle rupture, VSD, free-wall rupture): emergent surgery with IABP bridge.'
        ]
      }
    },
    {
      id: 'dissection',
      name: 'Acute Aortic Dissection',
      definition: 'Intimal tear allowing blood to enter the media and create a false lumen. Stanford type A involves the ascending aorta (any extent); type B arises distal to the left subclavian artery.',
      etiology: ['Chronic hypertension and medial degeneration', 'Heritable thoracic aortic disease: Marfan, Loeys-Dietz, vascular Ehlers-Danlos, Turner', 'Bicuspid aortic valve, coarctation', 'Cocaine/amphetamines, pregnancy (third trimester), giant cell arteritis, iatrogenic (catheterization, cardiac surgery)', 'Blunt trauma'],
      riskFactors: ['Hypertension (most common)', 'Age 60-80, male sex', 'Known aortic aneurysm or aortic valve disease', 'Family history of aortic disease or sudden death', 'Fluoroquinolone exposure'],
      pathophysiology: [
        { mechanism: 'Sudden shear splits the media, creating tearing pain', sign: 'Abrupt, maximal-at-onset ripping chest or interscapular pain' },
        { mechanism: 'Root dilation or dissection of the commissures disrupts aortic valve coaptation', sign: 'Early diastolic decrescendo murmur with wide pulse pressure; acute heart failure' },
        { mechanism: 'False lumen compresses or shears off branch vessels', sign: 'Pulse deficit and arm BP difference >20 mmHg; stroke; mesenteric, renal or limb ischemia; spinal ischemia' },
        { mechanism: 'Retrograde extension into the pericardium', sign: 'Hemopericardium and tamponade (Beck triad, pulsus paradoxus) - leading cause of death in type A' },
        { mechanism: 'Coronary ostial involvement (right > left)', sign: 'Inferior STEMI; thrombolysis or antithrombotics here is catastrophic' }
      ],
      diagnostics: {
        criteria: [
          'Aortic Dissection Detection Risk Score (ADD-RS, 0-3): +1 high-risk condition (Marfan/connective tissue disease, family history, known aortic valve disease or aneurysm, recent aortic manipulation); +1 high-risk pain (abrupt, severe, ripping/tearing); +1 high-risk exam (pulse deficit, SBP differential >20 mmHg, focal neurological deficit with pain, new aortic regurgitation murmur with pain, hypotension/shock).',
          'ADD-RS 0 or 1 with D-dimer <500 ng/mL effectively excludes; ADD-RS ≥2 requires immediate imaging without D-dimer.'
        ],
        cutoffs: ['Mediastinal width >8 cm on supine CXR; CXR is normal in ~12-20%', 'Ascending aortic diameter ≥5.5 cm elective repair threshold (≥5.0 cm with Marfan or bicuspid + risk; 4.5 cm Loeys-Dietz)', 'Aortic root >4 cm on echo should prompt evaluation'],
        goldStandard: 'ECG-gated CT angiography of the entire aorta (test of choice, sensitivity and specificity >95%); TEE at the bedside for hemodynamically unstable patients; MRA when contrast is contraindicated and the patient is stable.'
      },
      management: {
        acute: [
          'Impulse control first: IV esmolol (500 mcg/kg bolus then 50-200 mcg/kg/min) or labetalol to HR 60 or lower.',
          'Then add vasodilator (nicardipine or clevidipine) to reach SBP 100-120 mmHg within 20 minutes; never start a vasodilator before beta-blockade (reflex tachycardia increases shear).',
          'If beta-blockers contraindicated (severe asthma, acute aortic regurgitation): IV diltiazem or verapamil.',
          'Opioid analgesia (fentanyl, morphine) to blunt sympathetic drive.',
          'Hypotension: suspect tamponade, rupture or acute AR; give volume/blood and go to the operating room; avoid pericardiocentesis unless peri-arrest.'
        ],
        definitive: [
          'Type B uncomplicated: optimal medical therapy with beta-blocker first line, ICU monitoring 24-48 h, surveillance CTA at 1, 3, 6, 12 months.',
          'Lifelong BP target <120/80 mmHg and avoidance of fluoroquinolones and isometric lifting.',
          'Genetic testing and imaging of first-degree relatives.'
        ],
        interventional: [
          'Type A: emergent open surgical repair (ascending/hemiarch replacement ± root or valve repair) - mortality rises about 1-2% per hour untreated.',
          'Type B complicated (malperfusion, rupture, refractory pain or hypertension, rapid expansion, periaortic hematoma): thoracic endovascular aortic repair (TEVAR) with or without fenestration.',
          'High-risk uncomplicated type B (aortic diameter >40 mm, false lumen >22 mm, entry tear >10 mm): consider TEVAR in the subacute phase.'
        ]
      }
    },
    {
      id: 'pericarditis',
      name: 'Acute Pericarditis',
      definition: 'Inflammation of the pericardium with or without effusion. Diagnosis requires at least two of four criteria.',
      etiology: ['Idiopathic/viral (coxsackie, echovirus, adenovirus, SARS-CoV-2): 80-90% in developed countries', 'Post-MI (early 1-3 days, late Dressler 2-8 weeks), post-pericardiotomy', 'Uremia, autoimmune (SLE, RA), neoplastic, radiation', 'Tuberculosis (leading cause worldwide)', 'Drugs: hydralazine, procainamide, isoniazid'],
      riskFactors: ['Recent viral illness', 'Recent myocardial infarction or cardiac surgery', 'Chronic kidney disease', 'Autoimmune disease, malignancy, HIV'],
      pathophysiology: [
        { mechanism: 'Inflamed visceral and parietal layers rub with cardiac motion', sign: 'Triphasic pericardial friction rub' },
        { mechanism: 'Phrenic nerve irritation of the adjacent diaphragmatic pleura; parietal pericardium sensory fibers', sign: 'Pleuritic pain radiating to trapezius ridge; relieved leaning forward, worse supine' },
        { mechanism: 'Epicardial inflammation causes diffuse subepicardial current of injury', sign: 'Diffuse concave-up ST elevation and PR depression (PR elevation in aVR)' },
        { mechanism: 'Exudate accumulates faster than the pericardium can stretch', sign: 'Tamponade: hypotension, JVD, muffled sounds, pulsus paradoxus, electrical alternans' }
      ],
      diagnostics: {
        criteria: ['ESC 2015: ≥2 of: (1) pericarditic chest pain, (2) pericardial rub, (3) new widespread ST elevation or PR depression, (4) new or worsening pericardial effusion.', 'Supportive: elevated CRP/ESR, evidence of pericardial inflammation on CMR (late gadolinium enhancement) or CT.'],
        cutoffs: ['Troponin elevation suggests myopericarditis (usually mild, low peak)', 'Effusion >20 mm diastolic (large) = high risk', 'Pulsus paradoxus >10 mmHg inspiratory fall in SBP suggests tamponade', 'High-risk features for admission: fever >38 °C, subacute onset, large effusion, tamponade, failure of NSAIDs after 1 week, immunosuppression, trauma, oral anticoagulation'],
        goldStandard: 'Clinical diagnosis with ECG and echocardiography; cardiac MRI shows inflammation; pericardial fluid analysis for specific etiology (TB: ADA >40 U/L, cytology, PCR).'
      },
      management: {
        acute: [
          'Ibuprofen 600 mg PO every 8 h or aspirin 750-1,000 mg every 8 h for 1-2 weeks, with gastric protection; taper by 25% weekly.',
          'Colchicine 0.5 mg daily (<70 kg) or 0.5 mg twice daily (≥70 kg) for 3 months; halves recurrence.',
          'Restrict strenuous exercise until symptoms resolve and CRP normalizes (about 3 months for athletes).',
          'Tamponade: urgent echo-guided pericardiocentesis or surgical window.'
        ],
        definitive: [
          'Corticosteroids (prednisone 0.2-0.5 mg/kg/day) only for NSAID contraindication or autoimmune/uremic etiology, because they increase recurrence.',
          'Recurrent pericarditis: add or re-start colchicine; rilonacept (IL-1 blocker) or anakinra for steroid-dependent disease.',
          'Treat underlying cause (dialysis for uremic, antituberculous therapy for TB).'
        ],
        interventional: ['Pericardiocentesis: tamponade, or purulent/tuberculous/neoplastic suspicion', 'Pericardiectomy for constrictive pericarditis refractory to medical therapy (NYHA III-IV)', 'Pericardial window for recurrent malignant effusion']
      }
    },
    {
      id: 'adhf',
      name: 'Acute Decompensated Heart Failure',
      definition: 'Acute or subacute worsening of heart failure symptoms and signs requiring urgent therapy. HFrEF: LVEF ≤40%; HFmrEF: 41-49%; HFpEF: ≥50% with structural/functional abnormality and elevated filling pressures.',
      etiology: ['Ischemic cardiomyopathy and acute MI', 'Hypertensive heart disease, valvular disease (acute MR/AR, aortic stenosis)', 'Arrhythmia (atrial fibrillation with rapid response), nonadherence to medications or sodium restriction', 'Infection, anemia, thyroid disease, NSAIDs, nondihydropyridine calcium channel blockers', 'Myocarditis, peripartum cardiomyopathy, tamponade'],
      riskFactors: ['Prior MI, hypertension, diabetes, atrial fibrillation', 'CKD, obesity, sleep apnea', 'Age >65, prior HF hospitalization', 'Alcohol and cardiotoxic chemotherapy (anthracyclines, trastuzumab)'],
      pathophysiology: [
        { mechanism: 'Raised LV end-diastolic pressure transmits to pulmonary capillaries (>25 mmHg wedge pressure exceeds oncotic pressure)', sign: 'Dyspnea, orthopnea, PND, crackles, pink frothy sputum' },
        { mechanism: 'Reduced stroke volume activates the RAAS and sympathetic system', sign: 'Sodium and water retention, tachycardia, cool extremities, narrow pulse pressure' },
        { mechanism: 'Elevated right-sided pressure with systemic venous congestion', sign: 'JVD, hepatomegaly, ascites, peripheral edema, hepatojugular reflux' },
        { mechanism: 'Rapid LV filling in early diastole into a stiff or overloaded ventricle', sign: 'S3 gallop; displaced apical impulse' },
        { mechanism: 'Low output and renal hypoperfusion', sign: 'Rising creatinine (cardiorenal syndrome), hyponatremia, altered mentation' }
      ],
      diagnostics: {
        criteria: ['Framingham: 2 major (PND, orthopnea, JVD, rales, cardiomegaly, acute pulmonary edema, S3, hepatojugular reflux) or 1 major plus 2 minor criteria.', 'Hemodynamic profile: warm-wet (most common), cold-wet (shock risk), warm-dry, cold-dry.'],
        cutoffs: ['BNP >100 pg/mL or NT-proBNP >300 pg/mL supports HF; BNP <100 or NT-proBNP <300 effectively rules out acute HF', 'Age-adjusted NT-proBNP rule-in: >450 (<50 y), >900 (50-75 y), >1,800 pg/mL (>75 y)', 'False lows: obesity; false highs: renal failure, atrial fibrillation, PE, sacubitril (use NT-proBNP)', 'LVEF ≤35% for ICD/CRT eligibility'],
        goldStandard: 'Transthoracic echocardiogram for ejection fraction and valvular disease; right heart catheterization (PCWP >18 mmHg, cardiac index <2.2 L/min/m²) for refractory shock or unclear volume status.'
      },
      management: {
        acute: [
          'IV loop diuretic: furosemide at 1-2.5 times the total daily oral dose as IV bolus (20-40 mg IV if diuretic-naive); reassess at 2 h: spot urine sodium >50-70 mEq/L or urine output >100-150 mL/h in first 6 h; if inadequate, double the dose.',
          'Vasodilator (IV nitroglycerin) for SBP >110 mmHg with pulmonary edema or hypertensive acute HF.',
          'Non-invasive positive pressure ventilation (CPAP/BiPAP) for respiratory distress or SpO2 <90% despite oxygen.',
          'Cold-wet with hypoperfusion: dobutamine or milrinone; norepinephrine in cardiogenic shock with SBP <90 mmHg.',
          'Treat precipitant: rate control or cardioversion, ACS reperfusion, antibiotics, correct anemia.',
          'Avoid morphine, nondihydropyridine calcium channel blockers in HFrEF, and NSAIDs.'
        ],
        definitive: [
          'HFrEF quadruple therapy before discharge when stable: ARNI (sacubitril/valsartan) or ACEi/ARB, evidence-based beta-blocker (carvedilol, metoprolol succinate, bisoprolol), mineralocorticoid antagonist, SGLT2 inhibitor (also benefit in HFmrEF/HFpEF).',
          'Hydralazine plus isosorbide dinitrate for self-identified Black patients with NYHA III-IV on optimal therapy.',
          'Continue beta-blocker unless shock; restart GDMT within 48 h of stabilization.',
          'Discharge target: euvolemia, follow-up within 7-14 days, daily weights, sodium restriction.'
        ],
        interventional: [
          'ICD for primary prevention: LVEF ≤35%, NYHA II-III after ≥3 months of GDMT, expected survival >1 year.',
          'CRT: LVEF ≤35%, sinus rhythm, LBBB with QRS ≥150 ms (class I); QRS 120-149 ms with LBBB class IIa.',
          'Revascularization for ischemic cardiomyopathy with viable myocardium; transcatheter or surgical valve repair for severe valvular disease.',
          'Refractory cardiogenic shock: temporary mechanical circulatory support (Impella, VA-ECMO), then LVAD or transplant evaluation.'
        ]
      }
    }
  ],
  differentials: {
    title: 'Chest pain and dyspnea: the six diagnoses you cannot miss',
    rows: [
      { condition: 'Acute coronary syndrome', history: 'Exertional or rest pressure >20 min, jaw/left-arm radiation, diaphoresis, nausea; risk factors for CAD', exam: 'Often normal; S4, new MR murmur, JVD with inferior/RV MI, Levine sign', ecgLabs: 'ST elevation with reciprocal changes or ST depression/T inversion; hs-troponin rise and fall', imagingFirstLine: 'ECG and bedside echo (regional wall motion abnormality)', imagingGoldStandard: 'Invasive coronary angiography', contraindications: 'Nitrates in RV infarct, SBP <90, or PDE-5 inhibitor use; fibrinolytics if aortic dissection suspected; prasugrel with prior stroke/TIA' },
      { condition: 'Acute aortic dissection', history: 'Abrupt, maximal at onset, tearing pain to back; hypertension, Marfan, cocaine use', exam: 'Pulse deficit, arm BP difference >20 mmHg, new AR murmur, neurological deficit, tamponade signs', ecgLabs: 'Normal or nonspecific; may show inferior STEMI (RCA involvement); D-dimer ≥500 ng/mL', imagingFirstLine: 'Chest radiograph (widened mediastinum) and POCUS (flap, root >4 cm, effusion)', imagingGoldStandard: 'ECG-gated CT angiography of the aorta; TEE if unstable', contraindications: 'Anticoagulants, antiplatelets, thrombolytics; vasodilator before beta-blocker; pericardiocentesis in contained tamponade; catheterization without CT' },
      { condition: 'Acute pericarditis', history: 'Pleuritic pain, worse supine/better leaning forward, recent viral illness, low-grade fever', exam: 'Triphasic friction rub (pathognomonic), pulsus paradoxus if effusion', ecgLabs: 'Diffuse concave ST elevation, PR depression, PR elevation in aVR; elevated CRP, mild troponin', imagingFirstLine: 'ECG and transthoracic echo (effusion)', imagingGoldStandard: 'Clinical criteria; cardiac MRI for inflammation', contraindications: 'Anticoagulation if hemorrhagic effusion; corticosteroids as first line (recurrence); strenuous exercise; thrombolysis' },
      { condition: 'Pulmonary embolism', history: 'Pleuritic pain with sudden dyspnea; immobilization, surgery, cancer, DVT, OCP use', exam: 'Tachypnea, tachycardia, hypoxemia, unilateral leg swelling, loud P2', ecgLabs: 'Sinus tachycardia; S1Q3T3, RBBB, T inversion V1-V4 in RV strain; elevated D-dimer, troponin, BNP', imagingFirstLine: 'Wells/YEARS score then D-dimer; CTPA for intermediate/high probability', imagingGoldStandard: 'CT pulmonary angiography (V/Q if contrast contraindicated); pulmonary angiography historically', contraindications: 'Systemic thrombolysis: prior intracranial hemorrhage, recent ischemic stroke (<3 months), active bleeding, recent neurosurgery; fluids in RV failure' },
      { condition: 'Boerhaave syndrome (esophageal rupture)', history: 'Severe retching/vomiting followed by chest pain; alcohol binge; recent endoscopy', exam: 'Mackler triad (vomiting, chest pain, subcutaneous emphysema), Hamman crunch, fever, rapid sepsis', ecgLabs: 'Leukocytosis; pleural fluid pH <6, amylase high; ECG normal or nonspecific', imagingFirstLine: 'Chest radiograph: left pleural effusion, pneumomediastinum, hydropneumothorax', imagingGoldStandard: 'CT chest with oral water-soluble contrast (or contrast esophagram)', contraindications: 'Barium (mediastinitis), blind nasogastric tube, oral intake, endoscopy with insufflation; anticoagulation' },
      { condition: 'Acute decompensated heart failure', history: 'Orthopnea, PND, weight gain, edema, nonadherence, prior HF or MI', exam: 'JVD, S3, bibasal crackles, hepatomegaly, peripheral edema, cool extremities', ecgLabs: 'Often arrhythmia, LVH, prior Q waves; BNP >100 / NT-proBNP >300; elevated creatinine', imagingFirstLine: 'Chest radiograph (Kerley B lines, cardiomegaly, effusions) and lung ultrasound (B-lines)', imagingGoldStandard: 'Echocardiography; right heart catheterization if refractory', contraindications: 'Non-dihydropyridine CCB in HFrEF, NSAIDs, aggressive IV fluids, morphine routine use, beta-blocker initiation in cold-wet shock' }
    ]
  },
  pearls: [
    'A normal initial ECG does not exclude ACS; posterior and RV infarcts hide on a 12-lead. Always add V7-V9 and V4R when inferior or ST depression in V1-V3.',
    'Inferior STEMI plus hypotension and clear lungs is RV infarct until proven otherwise: give fluids, avoid nitrates and diuretics.',
    'Pain radiating to the trapezius ridge is nearly specific for pericarditis because the phrenic nerve carries diaphragmatic sensation.',
    'PR depression with ST elevation in all leads except aVR/V1 is pericarditis; localized ST elevation with reciprocal depression is STEMI.',
    'Pericarditis plus Beck triad: do not give diuretics or nitrates; the heart depends on preload.',
    'Aortic regurgitation murmur plus chest pain: dissection involving the root. Arm BP difference >20 mmHg raises likelihood ratio about 5-fold.',
    'Wide mediastinum on supine portable film is not specific; a normal CXR never excludes dissection.',
    'Colchicine plus NSAID is the pericarditis regimen to quote on exams; avoid steroids first line.',
    'BNP is low in obesity and high in renal failure, atrial fibrillation and PE; use trends and clinical context.',
    'Cardiogenic shock after MI: look for mechanical complication (new murmur) 3-7 days later; echo immediately.'
  ],
  pitfalls: [
    { trap: 'Giving heparin and dual antiplatelets to every chest pain with ST changes', why: 'Inferior ST elevation can come from RCA dissection; antithrombotics expand the false lumen or cause hemopericardium', fix: 'Check bilateral arm pressures and pulse deficits, calculate ADD-RS, and image the aorta before anticoagulation when pretest probability is high.' },
    { trap: 'Calling diffuse ST elevation "STEMI" and sending to the cath lab', why: 'Pericarditis and early repolarization mimic STEMI; unnecessary catheterization carries risk', fix: 'Look for PR depression, concave morphology, no reciprocal changes, and ST/T-wave ratio >0.25 in V6; use bedside echo for wall motion.' },
    { trap: 'Troponin positive means NSTEMI', why: 'Troponin rises in PE, myocarditis, sepsis, renal failure, tachyarrhythmia, and heart failure', fix: 'Interpret rise/fall in context; the diagnosis requires an ischemic clinical picture.' },
    { trap: 'Treating CXR pulmonary edema in a hypotensive patient as simple HF with IV nitroglycerin and furosemide', why: 'Cold-wet shock, RV infarct, severe AS, and tamponade are preload-dependent', fix: 'Check perfusion, POCUS, and SBP before vasodilators or diuretics.' },
    { trap: 'Ruling out PE with a normal ECG and oxygen saturation', why: 'About 20% of PE patients have normal SpO2; ECG is often only tachycardia', fix: 'Apply Wells/YEARS and D-dimer, then CTPA.' },
    { trap: 'Anchoring on GERD in a vomiting patient with chest pain', why: 'Boerhaave carries mortality >30% if surgery is delayed >24 h', fix: 'Check for subcutaneous emphysema and order CT with water-soluble oral contrast.' },
    { trap: 'Reading CTPA/CT chest as normal on a non-gated study when aortic root disease is suspected', why: 'Motion artifact at the root mimics or hides a flap', fix: 'Request ECG-gated CTA of the entire aorta (chest, abdomen, pelvis).' },
    { trap: 'Starting steroids early in recurrent pericarditis', why: 'Steroids prolong the course and raise recurrence rates', fix: 'Use NSAID plus colchicine; reserve steroids for contraindications or specific etiologies.' }
  ],
  cases: [...heartCases, ...heartMore],
  references: [
    { title: '2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes', source: 'ACC/AHA', kind: 'Guideline', url: pubmed('2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes') },
    { title: '2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain', source: 'ACC/AHA', kind: 'Guideline', url: pubmed('2021 AHA/ACC Guideline for the Evaluation and Diagnosis of Chest Pain') },
    { title: '2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease', source: 'ACC/AHA', kind: 'Guideline', url: pubmed('2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease') },
    { title: '2015 ESC Guidelines for the diagnosis and management of pericardial diseases', source: 'ESC', kind: 'Guideline', url: pubmed('2015 ESC Guidelines for the diagnosis and management of pericardial diseases') },
    { title: '2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure', source: 'AHA/ACC/HFSA', kind: 'Guideline', url: pubmed('2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure') },
    { title: 'Fourth Universal Definition of Myocardial Infarction (2018)', source: 'ESC/ACC/AHA/WHF', kind: 'Guideline', url: pubmed('Fourth Universal Definition of Myocardial Infarction 2018') },
    { title: 'Initial evaluation and management of suspected acute coronary syndrome', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute coronary syndrome initial management') },
    { title: 'Clinical features and diagnosis of acute aortic dissection', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute aortic dissection diagnosis') },
    { title: 'Acute pericarditis: clinical presentation and diagnosis', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute pericarditis diagnosis treatment') },
    { title: 'Treatment of acute decompensated heart failure', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute decompensated heart failure diuretics') },
    { title: 'Aortic Dissection Detection Risk Score and D-dimer', source: 'PubMed search', kind: 'PubMed', url: pubmed('aortic dissection detection risk score D-dimer ADvISED') },
    { title: 'Colchicine for acute pericarditis (ICAP trial)', source: 'PubMed search', kind: 'PubMed', url: pubmed('colchicine acute pericarditis ICAP trial') }
  ]
}
