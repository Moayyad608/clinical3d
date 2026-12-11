import type { SimCase } from '../../../types/clinical'

export const heartCases: SimCase[] = [{
  id: 'inferior-st-elevation',
  title: 'Tearing chest pain with inferior ST elevation',
  targetDifferential: 'Acute coronary syndrome vs. aortic dissection vs. pericarditis vs. PE vs. Boerhaave',
  vignette: 'A 58-year-old man with hypertension who stopped his medications 6 months ago arrives by ambulance 25 minutes after sudden, severe chest pain that began while lifting a heavy box. He is diaphoretic and writhing. The ECG shows ST elevation in II, III and aVF. The triage nurse asks whether to activate the cath lab.',
  vitals: [{ label: 'BP (right arm)', value: '188/102 mmHg' }, { label: 'HR', value: '104/min' }, { label: 'RR', value: '22/min' }, { label: 'SpO2', value: '96% RA' }, { label: 'Pain', value: '9/10' }],
  checkpoints: [
    { stage: 'Initial stabilization & triage',
      reveal: 'Airway is patent, SpO2 96%, two peripheral IV sites are available, and the monitor shows sinus tachycardia without ectopy.',
      prompt: 'What is the best immediate action?',
      options: [
        { text: 'Activate the cath lab, give aspirin 325 mg and a heparin bolus per STEMI protocol', correct: false, feedback: 'Premature and potentially fatal. Inferior ST elevation can reflect dissection flap involvement of the right coronary ostium. Antithrombotics extend the false lumen and cause hemopericardium. Protocols do not replace a differential for abrupt, maximal-onset pain.' },
        { text: 'Move to a monitored resuscitation bay, place two large-bore IVs, measure BP in both arms, give IV opioid analgesia, hold antithrombotics, and obtain a bedside echocardiogram', correct: true, feedback: 'Correct. Resuscitation, pain control (to blunt catecholamine-driven aortic shear) and a bilateral-arm BP comparison keep both ACS and dissection open while avoiding irreversible harm. POCUS can show a pericardial effusion, aortic root >4 cm or a flap in minutes.' },
        { text: 'Give sublingual nitroglycerin and reassess the pain in 5 minutes', correct: false, feedback: 'Low yield and diagnostically misleading. Nitrate response does not separate ischemic from non-ischemic pain; a vasodilator without prior beta-blockade raises dP/dt and reflex tachycardia, which can propagate a dissection.' },
        { text: 'Send a troponin and wait for the result before any other intervention', correct: false, feedback: 'Delay without benefit. Troponin takes time, can be normal early, and rises in dissection with coronary involvement. High-risk features demand immediate bedside assessment, not passive waiting.' }
      ],
      teaching: 'High-risk chest pain triage means securing the airway and circulation, monitoring, analgesia, and protecting against irreversible interventions until the life-threatening differential is addressed.' },
    { stage: 'Most discriminating history/exam',
      reveal: 'He is in a monitored bay, receiving IV fentanyl. His pain is now 6/10.',
      prompt: 'Which assessment most efficiently separates the leading diagnoses?',
      options: [
        { text: 'Ask about family history of coronary artery disease and cholesterol', correct: false, feedback: 'Low yield. Family history of CAD raises ACS pretest probability slightly but does not discriminate acute dissection, pericarditis or PE.' },
        { text: 'Characterize onset and quality (abrupt, maximal at onset, tearing, radiating to the back), measure BP in both arms, palpate pulses and listen for a diastolic murmur', correct: true, feedback: 'Correct. These are the three ADD-RS domains: high-risk pain, pulse deficit or arm BP difference >20 mmHg, and new aortic regurgitation murmur. A score of 2 or more places him in the high-risk group and mandates immediate aortic imaging.' },
        { text: 'Palpate the chest wall for reproducible tenderness', correct: false, feedback: 'Dangerous false reassurance. Chest wall tenderness does not exclude ACS or dissection and should never end the workup of high-risk pain.' },
        { text: 'Ask when he last ate and take an anesthetic history', correct: false, feedback: 'Premature. Preoperative questions matter after the diagnosis is made, not before discriminating features are sought.' }
      ],
      teaching: 'The question that discriminates is the one that changes the next test. Abrupt maximal-onset tearing pain plus an arm BP difference and diastolic murmur shifts probability from ACS to dissection.' },
    { stage: 'Next best diagnostic test',
      reveal: 'Right arm BP 188/102, left arm 142/80. A decrescendo diastolic murmur is heard at the left sternal border. His pain began abruptly and is maximal between the shoulder blades. ADD-RS = 3. The bedside echo shows a small pericardial effusion and an aortic root of 4.8 cm. BP is 150/80 on esmolol after pain control.',
      prompt: 'What is the best next diagnostic step?',
      options: [
        { text: 'Immediate coronary angiography', correct: false, feedback: 'Dangerous. Retrograde catheter manipulation in a dissected aorta can extend the flap or perforate it, anticoagulation is routinely used in the lab, and it delays surgery.' },
        { text: 'Measure D-dimer and discharge if below 500 ng/mL', correct: false, feedback: 'Inappropriate. D-dimer is only used to exclude dissection when ADD-RS is 0 or 1. With ADD-RS 3, imaging is required regardless of D-dimer.' },
        { text: 'Repeat troponin at 3 hours', correct: false, feedback: 'Low yield. A rising troponin would not change the need for aortic imaging and delays definitive diagnosis.' },
        { text: 'ECG-gated CT angiography of the entire aorta', correct: true, feedback: 'Correct. It is rapid and has sensitivity and specificity above 95%, defines Stanford type, entry tear, branch vessel involvement and coronary ostial extension. TEE is reserved for patients too unstable to travel.' }
      ],
      teaching: 'Match test to probability: low ADD-RS permits D-dimer, high ADD-RS goes straight to CTA, and unstable patients go to bedside TEE.' },
    { stage: 'Definitive management & contraindication check',
      reveal: 'CT angiography shows an intimal flap from the aortic root through the arch, extending into the right coronary ostium, with a moderate pericardial effusion. Stanford type A. HR is 58, SBP 112.',
      prompt: 'Which plan is correct?',
      options: [
        { text: 'Heparin infusion, clopidogrel load and PCI of the right coronary artery', correct: false, feedback: 'Wrong and harmful. The RCA lesion is a dissection extension, not thrombus; antithrombotics worsen hemopericardium and false-lumen extension.' },
        { text: 'Continue IV esmolol to HR below 60 and add nicardipine to maintain SBP 100-120 mmHg, withhold anticoagulants and antiplatelets, and proceed to emergent open surgical repair', correct: true, feedback: 'Correct. Type A dissection carries about 1-2% mortality per hour without surgery. Impulse control (heart rate first, then pressure) limits shear stress, and avoiding antithrombotics prevents bleeding into the pericardium or false lumen. Pericardiocentesis is avoided unless he is peri-arrest.' },
        { text: 'Thoracic endovascular repair (TEVAR) at the next available slot', correct: false, feedback: 'Reserved for complicated type B dissection. Ascending aortic involvement requires open surgery.' },
        { text: 'Systemic tenecteplase for presumed inferior STEMI', correct: false, feedback: 'Catastrophic. Fibrinolysis in dissection causes fatal hemorrhage and tamponade; aortic dissection is an absolute contraindication.' }
      ],
      teaching: 'Always run the contraindication check before reperfusion therapy: dissection, tamponade and bleeding risk are the things that turn a standard STEMI pathway into a lethal one.' }
  ],
  debrief: {
    diagnosis: 'Acute Stanford type A aortic dissection with right coronary ostial involvement (inferior ST elevation) and hemopericardium.',
    pivots: ['Abrupt, maximal-at-onset tearing pain redirected the differential away from crescendo ischemic ACS.', 'A bilateral arm BP difference over 20 mmHg and a new diastolic murmur raised ADD-RS to 3, mandating CTA before any antithrombotic.', 'Inferior ST elevation was a coronary complication, not primary ACS; recognizing that avoided fibrinolysis, heparin and PCI.', 'Impulse control (beta-blocker first, then vasodilator) and emergent surgery were prioritized over reperfusion.'],
    mimicsExcluded: ['ACS: pain onset, pulse deficit and murmur.', 'Pericarditis: no pleuritic or positional pain, no PR depression or rub.', 'Pulmonary embolism: hypertensive, no hypoxemia or leg findings.', 'Boerhaave: no vomiting history or subcutaneous emphysema.'],
    takeaways: ['STEMI criteria do not remove the need for a dissection screen in high-risk pain.', 'Calculate ADD-RS before using D-dimer; ADD-RS of 2 or more goes straight to imaging.', 'Never start antithrombotics or thrombolytics until dissection is addressed.', 'Beta-blocker before vasodilator; HR below 60 and SBP 100-120 mmHg.']
  }
}]
