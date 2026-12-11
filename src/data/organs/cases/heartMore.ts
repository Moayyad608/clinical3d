import type { SimCase } from '../../../types/clinical'
import { ST, o } from './helpers'

export const heartMore: SimCase[] = [
{
  id: 'pericarditis-vs-stemi',
  title: 'Young man with chest pain and diffuse ST elevation',
  targetDifferential: 'Acute pericarditis vs. anterior STEMI vs. early repolarization vs. myocarditis',
  vignette: 'A 27-year-old man presents with 2 days of sharp chest pain that began 5 days after an upper respiratory infection. The pain is worse lying flat and with deep inspiration. A triage ECG machine flags "ST elevation MI" in the anterior leads.',
  vitals: [{ label: 'BP', value: '128/76 mmHg' }, { label: 'HR', value: '96/min' }, { label: 'Temp', value: '38.0 C' }, { label: 'SpO2', value: '98% RA' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He is hemodynamically stable and anxious. The ECG shows ST elevation in I, II, aVL and V2-V6.', prompt: 'What is the best immediate action?',
      options: [
        o('Activate the cath lab and give a heparin bolus plus ticagrelor load for anterior STEMI', false, 'Premature anchoring on the machine read. Anticoagulation and dual antiplatelets in an inflamed pericardium can convert pericarditis into hemopericardium, and he has no ischemic features yet.'),
        o('Place on a monitor, repeat and review the 12-lead yourself, obtain IV access, and hold antithrombotics until the ECG pattern and a bedside echo are interpreted', true, 'Correct. Automated STEMI flags are common in pericarditis and early repolarization. Stable vitals buy minutes to read the ECG, repeat it and look for effusion on POCUS before any irreversible therapy.'),
        o('Give tenecteplase because PCI is not available for 3 hours', false, 'Dangerous. Fibrinolysis in pericarditis risks hemorrhagic effusion and tamponade; it is only for a confirmed STEMI where primary PCI is delayed.'),
        o('Discharge with reassurance after a single normal troponin', false, 'Unsafe. Myopericarditis can have troponin elevation, and effusion or tamponade must be excluded before disposition.')
      ], teaching: 'Automated ECG interpretation flags ST elevation without morphology. Stable patients give you time to read the tracing before committing to reperfusion.' },
    { stage: ST.hx, reveal: 'Vitals are unchanged. He is sitting forward on the stretcher, pain 5/10.', prompt: 'Which assessment best separates pericarditis from STEMI?',
      options: [
        o('List cardiac risk factors: cholesterol, family history, smoking and diabetes', false, 'Low yield in a 27-year-old; risk factors do not discriminate acute pericarditis from ACS in this setting.'),
        o('Ask whether pain changes with position and breathing, whether it radiates to the trapezius ridge, and auscultate leaning forward at end-expiration for a friction rub; check pulsus paradoxus and JVP', true, 'Correct. Pleuritic, positional pain relieved by leaning forward, trapezius radiation and a triphasic rub are the discriminating features, and pulsus paradoxus or JVD screens for tamponade.'),
        o('Press on the chest wall to see if the pain reproduces', false, 'Dangerous false reassurance. Reproducible tenderness does not exclude pericarditis, myocarditis or ACS.'),
        o('Ask him to jog in place to see if exertion provokes the pain', false, 'Unsafe provocation in unexplained ST elevation with possible myocarditis or effusion.')
      ], teaching: 'Pericarditis pain is pleuritic and positional; ischemic pain is pressure-like and exertional. The exam finding of a rub is nearly pathognomonic.' },
    { stage: ST.test, reveal: 'Pain worsens when supine and eases leaning forward. A three-component friction rub is heard at the left sternal border. No pulsus paradoxus, JVP normal. Sinus rhythm at 96.', prompt: 'What is the best next diagnostic step?',
      options: [
        o('Emergent coronary angiography to exclude an occluded LAD', false, 'Invasive and unnecessary. Diffuse concave ST elevation without reciprocal change is not a coronary territory, and angiography carries bleeding and contrast risks.'),
        o('Systematically read the ECG for diffuse concave ST elevation, PR depression with PR elevation in aVR, and no reciprocal ST depression, then obtain transthoracic echo, CRP and a troponin trend', true, 'Correct. These ECG features plus the rub meet 2 of 4 diagnostic criteria. Echo detects effusion and wall motion abnormality; CRP and troponin identify inflammation and myopericardial involvement.'),
        o('CT pulmonary angiography for pleuritic pain', false, 'Not indicated; PE is unlikely with low risk and a specific pericardial syndrome. It would add radiation and contrast.'),
        o('Cardiac MRI before any other evaluation', false, 'Useful later for myocarditis or recurrence, but not the first step in the acute workup.')
      ], teaching: 'Match the test to the criteria: the ESC diagnostic criteria use history, rub, ECG and effusion, so ECG morphology and bedside echo are first-line.' },
    { stage: ST.mgmt, reveal: 'ECG: concave ST elevation in I, II, V2-V6 with PR depression and PR elevation in aVR, no reciprocal changes. Echo: no effusion, normal EF. CRP 48 mg/L, hs-troponin minimally elevated and flat. He weighs 82 kg, has normal renal function and no ulcer history. No high-risk features.', prompt: 'Which plan is correct?',
      options: [
        o('Aspirin, heparin infusion and clopidogrel for presumed myocardial injury', false, 'Harmful. Anticoagulation increases the risk of hemopericardium and has no role in uncomplicated pericarditis.'),
        o('Prednisone 60 mg daily as first-line therapy', false, 'Corticosteroids prolong the course and increase recurrence; reserve for NSAID contraindications or specific etiologies.'),
        o('Urgent pericardiocentesis to drain inflammatory fluid', false, 'No effusion or tamponade is present; the procedure carries risk with no benefit.'),
        o('Ibuprofen 600 mg every 8 hours with gastric protection plus colchicine 0.5 mg twice daily for 3 months; restrict strenuous exercise; arrange 1-week follow-up and taper NSAID', true, 'Correct. NSAID plus colchicine is first line and reduces recurrence. He has no high-risk features (fever above 38 C is borderline, no effusion, no troponin surge), so outpatient care is acceptable after the NSAID contraindication check (CKD, ulcer, anticoagulation).')
      ], teaching: 'Before giving an NSAID, check renal function, GI bleeding risk and concurrent anticoagulation; the colchicine dose is weight-based (0.5 mg BID if ≥70 kg).' }
  ],
  debrief: {
    diagnosis: 'Acute idiopathic/viral pericarditis mimicking anterior STEMI.',
    pivots: ['Pleuritic, positional pain after a viral illness redirected the reading of the ECG.', 'Diffuse concave ST elevation with PR depression and no reciprocal change excluded a single coronary territory.', 'A friction rub plus ECG changes satisfied two diagnostic criteria; echo excluded effusion.', 'Withholding heparin, antiplatelets and thrombolytics avoided hemopericardium.'],
    mimicsExcluded: ['Anterior STEMI: diffuse distribution and no reciprocal depression.', 'Early repolarization: positive rub, fever, PR depression and dynamic course.', 'Myocarditis: flat low troponin and normal EF, though follow-up is needed.', 'PE: no hypoxemia, tachycardia out of proportion or risk factors.'],
    takeaways: ['Never trust the automated STEMI flag without reading morphology.', 'Colchicine plus NSAID is the pericarditis regimen; steroids are not first line.', 'Anticoagulation and thrombolysis in pericarditis cause hemopericardium.', 'Always screen for tamponade (JVP, pulsus paradoxus, echo).']
  }
},
{
  id: 'adhf-cardiogenic-shock',
  title: 'Pulmonary edema with hypotension and cool extremities',
  targetDifferential: 'Acute decompensated heart failure with cardiogenic shock vs. sepsis vs. PE vs. tamponade vs. acute MI',
  vignette: 'A 67-year-old woman with ischemic cardiomyopathy (EF 25%) ran out of furosemide two weeks ago. She arrives in severe respiratory distress, sitting bolt upright, with pink frothy sputum. Her skin is cool and clammy.',
  vitals: [{ label: 'BP', value: '82/58 mmHg' }, { label: 'HR', value: '118/min' }, { label: 'RR', value: '34/min' }, { label: 'SpO2', value: '84% RA' }, { label: 'Lactate', value: '4.1 mmol/L' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'She is anxious, speaking in single words, with bilateral crackles to the apices and JVD to the angle of the jaw.', prompt: 'What is the best immediate action?',
      options: [
        o('Give a 1 L crystalloid bolus for hypotension', false, 'Harmful. Hypotension here reflects pump failure with elevated filling pressures; extra volume worsens pulmonary edema and RV/LV distension.'),
        o('Keep her upright, start high-flow oxygen with BiPAP/CPAP, monitor continuously, obtain ECG and bedside echo, and prepare vasopressor/inotrope support without fluid loading', true, 'Correct. NIV reduces preload and work of breathing and recruits alveoli, and early monitoring permits titrated vasoactive support in cardiogenic shock.'),
        o('Give IV metoprolol 5 mg to control the heart rate of 118', false, 'Dangerous. The tachycardia is compensatory; beta-blockade in low output precipitates collapse. Beta-blockers are held in decompensation with hypoperfusion.'),
        o('Immediate rapid-sequence intubation with propofol', false, 'Induction agents cause vasodilation and loss of sympathetic tone, risking cardiac arrest. NIV is preferred first unless it fails.')
      ], teaching: 'Cold, wet physiology (hypotension, hypoperfusion, congestion) needs preload reduction and inotropic/vasopressor support, not volume or negative inotropes.' },
    { stage: ST.hx, reveal: 'On BiPAP, SpO2 improves to 93%. She is drowsy but arousable.', prompt: 'Which assessment is most useful next?',
      options: [
        o('Ask about her usual diet and weight over the last year', false, 'Low yield in the first minutes of shock; dietary history can follow stabilization.'),
        o('Define the hemodynamic profile (cool extremities, capillary refill, pulse pressure, mentation, lactate, JVP) and search for a precipitant: ischemia, arrhythmia, infection, nonadherence', true, 'Correct. A narrow pulse pressure with cold extremities and lactate 4.1 mmol/L defines the cold-wet profile, which dictates inotropes; identifying a precipitant guides definitive therapy.'),
        o('Auscultate for wheeze and give nebulized bronchodilators', false, 'Cardiac asthma is possible, but bronchodilators do not treat pulmonary edema and can worsen tachycardia.'),
        o('Calf palpation and Wells scoring for PE', false, 'PE is a mimic but is much less likely than decompensated cardiomyopathy with JVD and bilateral crackles.')
      ], teaching: 'The Stevenson profile (warm/cold, wet/dry) guides drug choice in acute HF.' },
    { stage: ST.test, reveal: 'Cold extremities, capillary refill 5 seconds, pulse pressure 24 mmHg, JVP elevated. ECG: sinus tachycardia, old Q waves. She reports 2 hours of chest pressure.', prompt: 'What is the next best diagnostic step?',
      options: [
        o('CT pulmonary angiography', false, 'Transport of an unstable patient and contrast load to a failing kidney without strong PE suspicion.'),
        o('Bedside echocardiography plus serial hs-troponin, lactate, BMP, and BNP, with a repeat 12-lead', true, 'Correct. Echo defines EF, valvular disease, RV function, effusion and mechanical complications; troponin and ECG identify an acute coronary precipitant that would prompt angiography.'),
        o('Exercise stress echocardiography', false, 'Contraindicated in decompensated heart failure and shock.'),
        o('BNP alone to confirm heart failure, then treat as simple edema', false, 'BNP does not provide hemodynamics or the cause and may delay recognition of shock or ischemia.')
      ], teaching: 'In shock, use bedside tools that change management immediately; BNP is for diagnosis in uncertainty, not for hemodynamic assessment.' },
    { stage: ST.mgmt, reveal: 'Echo: EF 20%, new inferior hypokinesis, no effusion, no severe MR. Troponin rising; ECG shows new inferior ST depression. MAP 58 mmHg.', prompt: 'Which plan is correct?',
      options: [
        o('Furosemide 80 mg IV plus a nitroglycerin infusion', false, 'Vasodilators with SBP below 90 mmHg collapse perfusion pressure; diuretic alone does not address low output.'),
        o('Start metoprolol succinate and sacubitril/valsartan per guideline-directed therapy', false, 'GDMT initiation is for stable patients; both agents worsen shock if started in hypotension.'),
        o('Stop IV fluids, start norepinephrine to MAP ≥65, add dobutamine or milrinone for low output, give IV loop diuretic once perfusion improves, hold beta-blocker and ACEi/ARNI, and call cardiology for urgent angiography and mechanical circulatory support evaluation', true, 'Correct. Cardiogenic shock from ischemia needs perfusion support, decongestion and revascularization; MCS (Impella/IABP) is considered for refractory shock.'),
        o('Morphine 4 mg IV and observation on the ward', false, 'Morphine increases mortality and respiratory depression in acute pulmonary edema, and observation ignores shock.')
      ], teaching: 'Contraindication check: no beta-blocker, vasodilator, or fluid bolus in cold-wet shock; restart GDMT only after hemodynamic stabilization.' }
  ],
  debrief: {
    diagnosis: 'Acute decompensated heart failure with ischemic cardiogenic shock (SCAI stage C), precipitated by nonadherence and acute inferior ischemia.',
    pivots: ['Hypotension with crackles and JVD pointed to pump failure, not hypovolemia.', 'Cold extremities and lactate 4.1 defined cold-wet physiology.', 'Echo and troponin revealed a new ischemic precipitant requiring angiography.', 'Avoiding fluids, beta-blockers, vasodilators and morphine prevented collapse.'],
    mimicsExcluded: ['Sepsis: no fever or source, with JVD and an EF of 20%.', 'PE: elevated filling pressures on the left with bilateral edema.', 'Tamponade: no effusion on echo.', 'Asthma: no wheeze response and frothy sputum.'],
    takeaways: ['Cold-wet shock means no fluids and no beta-blockers.', 'Use NIV early and avoid sedatives at induction.', 'Search for ischemia in every acute HF presentation.', 'GDMT is restarted after stabilization, not during shock.']
  }
}
]
