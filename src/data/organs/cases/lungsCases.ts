import type { SimCase } from '../../../types/clinical'

export const lungsCases: SimCase[] = [{
  id: 'postop-collapse',
  title: 'Sudden dyspnea and syncope after surgery',
  targetDifferential: 'Pulmonary embolism vs. tension pneumothorax vs. pneumonia vs. cardiogenic edema vs. anaphylaxis',
  vignette: 'A 54-year-old woman on postoperative day 9 after an open colectomy for colon cancer suddenly becomes short of breath on the ward and nearly faints walking to the bathroom. She has not been on pharmacologic VTE prophylaxis since day 3 because of a small wound hematoma. She is anxious and cool to the touch.',
  vitals: [{ label: 'BP', value: '84/50 mmHg' }, { label: 'HR', value: '128/min' }, { label: 'RR', value: '30/min' }, { label: 'SpO2', value: '86% RA' }, { label: 'Temp', value: '37.2 C' }],
  checkpoints: [
    { stage: 'Initial stabilization & triage',
      reveal: 'The rapid response team arrives. She can speak only in short phrases; lungs are clear to auscultation and she has JVD.',
      prompt: 'What is the best immediate action?',
      options: [
        { text: 'Intubate immediately for hypoxemia and shock', correct: false, feedback: 'Dangerous. Induction and positive-pressure ventilation reduce venous return and raise RV afterload; a failing RV can arrest on intubation. Avoid intubation in suspected massive PE unless unavoidable, and prepare vasopressors first.' },
        { text: 'High-flow oxygen, continuous monitoring, large-bore IV, norepinephrine ready, fluid limited to 500 mL, and bedside echocardiogram', correct: true, feedback: 'Correct. Hypotension with JVD and clear lungs is obstructive shock. RV overdistension worsens with large fluid volumes, so limited fluid and early vasopressor support protect coronary perfusion while the diagnosis is confirmed.' },
        { text: 'Give 2 L crystalloid rapidly for hypotension', correct: false, feedback: 'Harmful. Aggressive fluid distends the failing RV, shifts the septum and reduces LV filling, deepening shock.' },
        { text: 'Send to radiology for a portable chest radiograph before treatment', correct: false, feedback: 'Premature transport of an unstable patient. Radiographs are often normal in PE and do not change immediate management; bedside ultrasound is faster.' }
      ],
      teaching: 'Recognize obstructive shock patterns: hypotension plus JVD and clear lungs points to PE, tamponade, or tension pneumothorax, each needing a different but immediate intervention.' },
    { stage: 'Most discriminating history/exam',
      reveal: 'She is on a non-rebreather at 15 L/min with SpO2 92%, norepinephrine is connected and MAP is 62.',
      prompt: 'What assessment best estimates PE probability?',
      options: [
        { text: 'Ask about pack-years of smoking', correct: false, feedback: 'Low yield. Smoking history does not meaningfully change PE probability in this scenario.' },
        { text: 'Calculate Wells by examining the legs for DVT, checking JVP and P2, and confirming immobilization, surgery, cancer and hemoptysis history', correct: true, feedback: 'Correct. Clinical probability determines what test follows. Major surgery, active cancer and tachycardia are strong predictors, and unilateral leg swelling adds 3 points.' },
        { text: 'Auscultate for wheeze and start nebulized albuterol', correct: false, feedback: 'Clear lungs without wheeze make bronchospasm unlikely; bronchodilators waste time in a shocked patient.' },
        { text: 'Ask about fever and productive cough to rule out pneumonia', correct: false, feedback: 'Pneumonia is possible but would not explain obstructive shock with JVD and clear lungs; fever is absent.' }
      ],
      teaching: 'Pretest probability drives test selection: low probability allows D-dimer, high probability or shock bypasses it.' },
    { stage: 'Next best diagnostic test',
      reveal: 'Left calf is swollen and tender. JVP is elevated, P2 is loud, and the lungs remain clear. Wells score is 9 (DVT signs 3, PE most likely 3, HR >100 1.5, recent surgery/cancer 1.5). Norepinephrine 0.15 mcg/kg/min maintains MAP 65.',
      prompt: 'What is the most appropriate next test?',
      options: [
        { text: 'D-dimer', correct: false, feedback: 'Useless here. D-dimer is only used to rule out PE in low or intermediate probability; postoperative and cancer patients have elevated D-dimer anyway.' },
        { text: 'Bedside echocardiography for RV strain while starting unfractionated heparin; CT pulmonary angiography only if she stabilizes', correct: true, feedback: 'Correct. In suspected high-risk PE with instability, echo showing RV dilation, septal flattening, McConnell sign or reduced TAPSE justifies immediate therapy. CTPA requires transport and should follow stabilization.' },
        { text: 'Ventilation-perfusion scan', correct: false, feedback: 'Too slow for an unstable patient and best reserved for stable patients with contraindications to contrast.' },
        { text: 'Serial troponin and repeat vitals in 6 hours', correct: false, feedback: 'Unsafe delay. Troponin informs risk stratification but cannot exclude PE or treat shock.' }
      ],
      teaching: 'Unstable patient with high pretest probability: treat first, confirm with bedside echo, and image when safe.' },
    { stage: 'Definitive management & contraindication check',
      reveal: 'Echo: RV:LV ratio 1.3, septal flattening, TAPSE 10 mm, plethoric IVC. She has no history of intracranial disease, no active bleeding, and the colectomy wound has a small stable hematoma. Hemoglobin is 10.4.',
      prompt: 'Which management is most appropriate?',
      options: [
        { text: 'Therapeutic unfractionated heparin alone and observe in the ICU', correct: false, feedback: 'Inadequate. High-risk PE with sustained hypotension has high short-term mortality with anticoagulation alone; reperfusion is indicated.' },
        { text: 'Unfractionated heparin bolus and infusion plus systemic alteplase 100 mg over 2 hours, after checking for absolute contraindications; surgical or catheter embolectomy if lysis is unsafe', correct: true, feedback: 'Correct. Systemic thrombolysis is first-line in high-risk PE. She has no absolute contraindication (prior ICH, stroke within 3 months, active bleeding, intracranial neoplasm). Recent surgery is a relative contraindication that can be accepted in life-threatening PE, with embolectomy as the alternative if the bleeding risk is judged prohibitive.' },
        { text: 'Apixaban 10 mg twice daily and discharge planning', correct: false, feedback: 'Wrong. DOACs are for hemodynamically stable PE; shock requires parenteral anticoagulation and reperfusion.' },
        { text: 'Place an IVC filter and withhold anticoagulation', correct: false, feedback: 'Not indicated. A filter is reserved for acute proximal DVT or PE with an absolute contraindication to anticoagulation; it does not treat existing emboli.' }
      ],
      teaching: 'Contraindication checks separate absolute from relative. Life-threatening PE justifies accepting relative risks; absolute contraindications redirect to mechanical therapy.' }
  ],
  debrief: {
    diagnosis: 'High-risk (massive) acute pulmonary embolism with RV failure, provoked by recent major cancer surgery and immobilization.',
    pivots: ['Hypotension with JVD and clear lungs defined obstructive shock, steering away from pneumonia, edema and asthma.', 'Avoiding intubation and large fluid boluses protected the failing RV.', 'Wells 9 skipped D-dimer; bedside echo with RV strain justified treatment before CT.', 'Contraindication review distinguished relative (recent surgery) from absolute risks, allowing thrombolysis.'],
    mimicsExcluded: ['Tension pneumothorax: bilateral breath sounds and no tracheal deviation.', 'Pneumonia: no fever, sputum or focal signs.', 'Cardiogenic edema: clear lungs and RV-predominant failure on echo.', 'Anaphylaxis: no rash, wheeze or exposure.'],
    takeaways: ['Obstructive shock is treated by relieving obstruction, not by volume.', 'Do not use D-dimer when pretest probability is high or the patient is unstable.', 'Alteplase 100 mg over 2 hours is the standard systemic regimen for high-risk PE.', 'IVC filters are for absolute anticoagulation contraindication only.']
  }
}]
