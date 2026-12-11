import type { OrganClinicalModule } from '../../types/clinical'
import { lungsCases } from './cases/lungsCases'
import { lungsMore } from './cases/lungsMore'

const uptodate = (q: string) => `https://www.uptodate.com/contents/search?search=${encodeURIComponent(q)}`
const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`

export const lungs: OrganClinicalModule = {
  id: 'lungs',
  name: 'Lungs & Pleura',
  system: 'respiratory',
  presentation: 'Acute dyspnea and hypoxemia: pulmonary embolism, pneumonia, obstructive exacerbations, pneumothorax, pleural effusion.',
  bedside: {
    steps: [
      { phase: 'Stabilize', title: 'ABCDE and red flags', items: [
        'Airway: stridor, drooling, voice change, angioedema; call for airway help early.',
        'Breathing: SpO2 <90% on room air, RR >30, accessory muscle use, inability to speak full sentences, silent chest, paradoxical abdominal movement, tracheal deviation.',
        'Titrate oxygen to SpO2 94-98%; in known COPD or CO2 retainers target 88-92%. Use high-flow nasal oxygen or NIV for persistent hypoxemia.',
        'Circulation: SBP <90 mmHg, HR >120, JVD (obstructive shock from PE or tension pneumothorax). Monitor, IV access, ECG.',
        'Red flags: altered mentation, exhaustion, PaCO2 rising toward normal in asthma, hemoptysis, unilateral absent breath sounds with hypotension.'] },
      { phase: 'History', title: 'Onset, trigger and discriminators', items: [
        'Onset: seconds-minutes (pneumothorax, PE, anaphylaxis, flash edema); hours-days (pneumonia, asthma/COPD exacerbation, effusion).',
        'Pleuritic pain: PE, pneumonia, pneumothorax, pericarditis. Fever, productive cough, rigors: pneumonia/empyema.',
        'Wheeze, trigger exposure, prior intubation, steroid use: asthma. Smoking >20 pack-years with sputum change: COPD.',
        'VTE risk: immobilization, surgery within 4 weeks, cancer, estrogen, prior DVT/PE, long travel, pregnancy.',
        'Tall thin male smoker, Marfan, recent diving, trauma or procedure (central line, biopsy): pneumothorax.',
        'Orthopnea, PND, edema: cardiogenic. Weight loss, night sweats, TB contact, asbestos: effusion/malignancy.'] },
      { phase: 'Examine', title: 'Focused respiratory exam', items: [
        'Percussion: hyperresonant with absent breath sounds (pneumothorax); stony dull with decreased tactile fremitus (effusion); dull with bronchial breathing, egophony (consolidation).',
        'Auscultation: diffuse expiratory wheeze (asthma/COPD), focal crackles (pneumonia), bibasal crackles (edema), pleural friction rub.',
        'Tracheal deviation AWAY from tension pneumothorax or large effusion; TOWARD lobar collapse.',
        'Unilateral leg swelling or calf tenderness, loud P2, RV heave (PE). JVD and S3 (heart failure).',
        'Sputum, cyanosis, pulsus paradoxus >25 mmHg in severe asthma, hyperinflation with barrel chest in COPD.'] },
      { phase: 'Test', title: 'Initial bedside tests', items: [
        'Pulse oximetry, venous or arterial blood gas (pH, PaCO2, PaO2/FiO2), lactate.',
        'Lung ultrasound (BLUE protocol): lung sliding present = pneumothorax unlikely; B-lines = edema; consolidation with air bronchograms; anechoic pleural fluid; RV dilation or McConnell sign on POCUS.',
        'Chest radiograph (do not delay treatment for tension pneumothorax); 12-lead ECG; troponin, BNP, CBC, BMP.',
        'Pretest probability tools: Wells or YEARS then D-dimer for PE; CURB-65 for pneumonia; peak flow for asthma.'] }
    ],
    nextBestStep: [
      { when: 'Hypotension, absent unilateral breath sounds, JVD, tracheal deviation', action: 'Tension pneumothorax: immediate needle decompression (anterior axillary line 4th-5th intercostal space or midclavicular 2nd space) then chest tube. Do not wait for imaging.', urgent: true },
      { when: 'Sustained SBP <90 mmHg for ≥15 min, or vasopressors, with PE suspected', action: 'High-risk PE: unfractionated heparin bolus and systemic thrombolysis (alteplase 100 mg over 2 h) unless contraindicated; bedside echo showing RV strain supports; catheter or surgical embolectomy if lysis fails or contraindicated.', urgent: true },
      { when: 'Wheeze with PEF <50% predicted, accessory muscle use, silent chest or normal PaCO2', action: 'Severe asthma: continuous albuterol, ipratropium, IV/PO prednisone 40-60 mg, IV magnesium 2 g; prepare for ketamine-based intubation.', urgent: true },
      { when: 'Fever, focal crackles/consolidation on imaging', action: 'Pneumonia: score severity (CURB-65, IDSA/ATS severe criteria), obtain cultures if admitted, start antibiotics within hours; check for parapneumonic effusion.' },
      { when: 'Unilateral dullness or blunted costophrenic angle on film (≥1 cm on lateral decubitus)', action: 'Ultrasound-guided thoracentesis: apply Light criteria; drain if pH <7.2, glucose <60, positive Gram stain, or pus.' },
      { when: 'Wells ≤4 (PE unlikely) and PERC fails, or YEARS items ≥1', action: 'D-dimer; if positive (≥500 ng/mL or age-adjusted) obtain CT pulmonary angiography. Start empiric anticoagulation if high probability while awaiting imaging.' },
      { when: 'Bilateral infiltrates, JVD, BNP high', action: 'Cardiogenic edema vs ARDS: echocardiogram; treat with diuretic and vasodilator if SBP >110; use NIV for work of breathing.' }
    ]
  },
  pathologies: [
    {
      id: 'pe',
      name: 'Pulmonary Embolism',
      definition: 'Obstruction of the pulmonary arterial tree by thrombus (usually from deep leg or pelvic veins). Risk-stratified as high-risk (hemodynamic instability), intermediate-risk (RV dysfunction and/or troponin elevation), or low-risk.',
      etiology: ['Deep vein thrombosis embolization (>90%)', 'Fat, air, amniotic fluid, septic and tumor emboli', 'Hypercoagulable states: factor V Leiden, antiphospholipid syndrome, malignancy, nephrotic syndrome'],
      riskFactors: ['Surgery or trauma, immobilization >3 days', 'Active cancer, prior VTE', 'Estrogen therapy, pregnancy/postpartum', 'Obesity, long-haul travel, indwelling central venous catheter'],
      pathophysiology: [
        { mechanism: 'Arterial occlusion creates ventilated but unperfused alveoli (dead space) and redistributes flow', sign: 'Dyspnea, tachypnea, hypoxemia, widened A-a gradient' },
        { mechanism: 'Pulmonary vascular resistance rises with vasoconstrictor release; RV afterload increases', sign: 'JVD, loud P2, RV heave, S1Q3T3, hypotension and syncope' },
        { mechanism: 'Infarction irritates the parietal pleura', sign: 'Pleuritic pain, hemoptysis, wedge-shaped peripheral opacity (Hampton hump)' },
        { mechanism: 'Reflex bronchoconstriction and surfactant loss', sign: 'Wheeze, atelectasis, small effusion' }
      ],
      diagnostics: {
        criteria: [
          'Wells score (two-tier): clinical DVT signs 3, PE most likely diagnosis 3, HR >100 1.5, immobilization/surgery ≤4 weeks 1.5, prior DVT/PE 1.5, hemoptysis 1, malignancy 1. Score ≤4 = PE unlikely; >4 = PE likely.',
          'PERC (all 8 negative excludes PE in low-risk): age <50, HR <100, SpO2 ≥95%, no hemoptysis, no estrogen use, no prior VTE, no unilateral leg swelling, no surgery/trauma within 4 weeks.',
          'YEARS: DVT signs, hemoptysis, PE most likely; D-dimer threshold 1,000 ng/mL if zero items, 500 ng/mL if ≥1 item.'
        ],
        cutoffs: ['D-dimer <500 ng/mL FEU excludes in low/intermediate probability; age-adjusted cutoff = age x 10 ng/mL for patients >50 y', 'sPESI ≥1 (age >80, cancer, chronic cardiopulmonary disease, HR ≥110, SBP <100, SpO2 <90%) = not low risk', 'RV/LV ratio >0.9 on CT or echo, troponin or BNP elevation = RV strain', 'High-risk PE: SBP <90 mmHg or drop ≥40 mmHg for ≥15 minutes, or vasopressor requirement'],
        goldStandard: 'CT pulmonary angiography (first-line); ventilation-perfusion scan when contrast is contraindicated, pregnancy or renal failure; invasive pulmonary angiography is historic.'
      },
      management: {
        acute: [
          'Hemodynamically stable: start anticoagulation immediately if probability is intermediate/high before imaging.',
          'Preferred: DOAC (apixaban 10 mg BID for 7 days then 5 mg BID; rivaroxaban 15 mg BID for 21 days then 20 mg daily) or LMWH (enoxaparin 1 mg/kg q12h).',
          'Unfractionated heparin (80 U/kg bolus, 18 U/kg/h) for high-risk, renal failure (CrCl <30) or when reperfusion may be needed.',
          'Cautious fluids (≤500 mL) only if RV not dilated; norepinephrine for hypotension; avoid intubation if possible because positive pressure collapses RV output.'
        ],
        definitive: [
          'Duration: 3 months for provoked PE; extended (indefinite) therapy for unprovoked or persistent risk factors, cancer (LMWH or DOAC), recurrent VTE.',
          'Antiphospholipid syndrome (triple positive): warfarin INR 2-3 rather than DOAC.',
          'Follow up at 3 months for persistent dyspnea: echocardiogram and V/Q scan to exclude chronic thromboembolic pulmonary hypertension.'
        ],
        interventional: [
          'Systemic thrombolysis (alteplase 100 mg over 2 h) for high-risk PE; 50 mg bolus in cardiac arrest.',
          'Absolute contraindications: prior intracranial hemorrhage, ischemic stroke within 3 months, intracranial neoplasm or AVM, active bleeding, aortic dissection, major head/spine trauma or surgery within 3 months.',
          'Catheter-directed therapy or surgical embolectomy: high-risk PE with contraindication or failure of lysis.',
          'Retrievable IVC filter: acute proximal DVT or PE with absolute contraindication to anticoagulation.'
        ]
      }
    },
    {
      id: 'cap',
      name: 'Community-Acquired Pneumonia',
      definition: 'Acute infection of the lung parenchyma acquired outside the hospital with a new infiltrate on imaging and compatible symptoms (cough, fever, dyspnea, sputum).',
      etiology: ['Streptococcus pneumoniae (most common bacterial)', 'Haemophilus influenzae, Moraxella catarrhalis', 'Atypicals: Mycoplasma, Chlamydophila, Legionella (urinary antigen, hyponatremia, diarrhea)', 'Viral: influenza, RSV, SARS-CoV-2; MRSA post-influenza; Pseudomonas in structural lung disease'],
      riskFactors: ['Age >65, COPD, smoking, alcohol use', 'Heart failure, diabetes, CKD', 'Immunosuppression, aspiration risk (dysphagia, stroke)', 'Recent hospitalization with IV antibiotics in the previous 90 days (MRSA/Pseudomonas risk)'],
      pathophysiology: [
        { mechanism: 'Alveolar filling with neutrophilic exudate causes consolidation and shunt', sign: 'Hypoxemia, bronchial breath sounds, egophony, dullness, increased vocal fremitus' },
        { mechanism: 'Cytokine release (IL-1, IL-6, TNF)', sign: 'Fever, rigors, tachycardia, leukocytosis' },
        { mechanism: 'Pleural inflammation extending from subpleural focus', sign: 'Pleuritic pain, friction rub, parapneumonic effusion' },
        { mechanism: 'Systemic dissemination', sign: 'Sepsis, bacteremia, confusion, hypotension' }
      ],
      diagnostics: {
        criteria: ['Clinical symptoms plus new infiltrate on chest radiograph (CT if radiograph negative with high suspicion).', 'CURB-65 (1 point each): Confusion, Urea >7 mmol/L (BUN >19 mg/dL), RR ≥30, BP SBP <90 or DBP ≤60, age ≥65. Score 0-1 outpatient, 2 admit, ≥3 consider ICU.', 'IDSA/ATS severe CAP: 1 major (vasopressor-requiring shock; invasive mechanical ventilation) or ≥3 minor criteria (RR ≥30, PaO2/FiO2 ≤250, multilobar infiltrates, confusion, BUN ≥20 mg/dL, WBC <4,000, platelets <100,000, temperature <36 C, hypotension needing aggressive fluids).'],
        cutoffs: ['SpO2 <90% or PaO2 <60 mmHg indicates hospital admission', 'Procalcitonin does not guide initiation of antibiotics in CAP', 'Legionella urinary antigen and pneumococcal antigen for severe disease', 'Blood and sputum cultures for severe CAP or MRSA/Pseudomonas risk'],
        goldStandard: 'Chest radiograph or CT with compatible clinical syndrome; microbiological identification by culture/PCR for etiology.'
      },
      management: {
        acute: [
          'Outpatient, no comorbidity: amoxicillin 1 g TID or doxycycline 100 mg BID (macrolide only if local pneumococcal resistance <25%).',
          'Outpatient, comorbidities: amoxicillin-clavulanate or cephalosporin plus macrolide/doxycycline, or respiratory fluoroquinolone monotherapy.',
          'Inpatient non-severe: beta-lactam (ceftriaxone 1-2 g) plus macrolide (azithromycin 500 mg) or fluoroquinolone monotherapy.',
          'Severe: beta-lactam plus macrolide or beta-lactam plus fluoroquinolone; add vancomycin/linezolid (MRSA) or antipseudomonal beta-lactam if prior isolation or risk factors.',
          'Oxygen, fluids for sepsis, VTE prophylaxis.'
        ],
        definitive: [
          'Minimum 5 days and afebrile with clinical stability (HR <100, RR <24, SBP >90, SpO2 >90%) for 48-72 h.',
          'Corticosteroids: consider hydrocortisone 200 mg/day only in severe CAP with septic shock; not routine otherwise.',
          'Follow-up chest radiograph at 6-8 weeks for smokers or age >50 to exclude underlying malignancy.',
          'Pneumococcal and influenza vaccination.'
        ],
        interventional: ['Chest tube drainage for complicated parapneumonic effusion or empyema', 'Intubation and lung-protective ventilation for respiratory failure', 'Bronchoscopy for failure to improve, suspected obstruction or opportunistic infection', 'Intrapleural tPA/DNase or VATS decortication for loculated empyema']
      }
    },
    {
      id: 'obstructive',
      name: 'Acute Asthma / COPD Exacerbation',
      definition: 'Acute worsening of airflow obstruction beyond day-to-day variation. Asthma exacerbation is reversible obstruction with inflammation and bronchospasm; COPD exacerbation is acute worsening of dyspnea, sputum volume or purulence (Anthonisen criteria).',
      etiology: ['Viral respiratory infection (most common trigger)', 'Allergen, cold air, exercise, NSAIDs/beta-blocker', 'Bacterial infection (COPD), air pollution, nonadherence', 'Mimics to exclude: PE, pneumothorax, pneumonia, heart failure'],
      riskFactors: ['Prior ICU admission or intubation for asthma', 'Poorly controlled asthma, oral steroid use, overuse of SABA (>1 canister/month)', 'COPD with FEV1 <50%, prior exacerbation, chronic hypoxemia'],
      pathophysiology: [
        { mechanism: 'Bronchospasm, mucosal edema and mucus plugs raise airway resistance', sign: 'Expiratory wheeze, prolonged expiration, accessory muscle use' },
        { mechanism: 'Air trapping and dynamic hyperinflation (auto-PEEP)', sign: 'Hyperresonance, barrel chest, pulsus paradoxus, hypotension after intubation' },
        { mechanism: 'V/Q mismatch and respiratory muscle fatigue', sign: 'Hypoxemia, then rising PaCO2 (normal PaCO2 in severe asthma is ominous)' },
        { mechanism: 'Extreme obstruction blocks airflow', sign: 'Silent chest' }
      ],
      diagnostics: {
        criteria: ['GINA severity (adult): mild-moderate PEF >50% predicted; severe PEF ≤50%, speaking in words, HR >120, RR >30; life-threatening: silent chest, cyanosis, bradycardia, confusion, PEF <33%.', 'Anthonisen type 1: increased dyspnea, sputum volume and purulence; antibiotics indicated for type 1, or 2 criteria including purulence, or need for ventilation.'],
        cutoffs: ['ABG: pH <7.35 with PaCO2 >45 mmHg in COPD indicates acute respiratory acidosis (NIV indication)', 'PaCO2 ≥42 mmHg in asthma with severe obstruction signals impending failure', 'Target SpO2 88-92% in COPD', 'Eosinophils >300/uL predict steroid benefit in COPD'],
        goldStandard: 'Clinical diagnosis; spirometry (FEV1/FVC <0.70 post-bronchodilator confirms COPD; reversibility >12% and 200 mL supports asthma) once stable.'
      },
      management: {
        acute: [
          'Albuterol 2.5-5 mg nebulized every 20 min x3 (or 4-10 puffs MDI with spacer), then as needed; add ipratropium 0.5 mg with first three doses.',
          'Prednisone 40-60 mg PO (or methylprednisolone 125 mg IV) within 1 hour; COPD 40 mg daily for 5 days.',
          'Severe asthma: magnesium sulfate 2 g IV over 20 min; consider epinephrine 0.3 mg IM in anaphylaxis.',
          'COPD with respiratory acidosis: BiPAP; antibiotics (doxycycline, amoxicillin-clavulanate, or azithromycin) for Anthonisen criteria.',
          'Avoid sedatives and high-flow unrestricted oxygen in COPD.'
        ],
        definitive: [
          'Asthma: inhaled corticosteroid-formoterol controller, written action plan, trigger control, follow-up within 7 days.',
          'COPD: LABA/LAMA, add ICS if eosinophils ≥300 or frequent exacerbations; pulmonary rehabilitation; smoking cessation; vaccination.',
          'Long-term oxygen for resting PaO2 ≤55 mmHg (or ≤59 with cor pulmonale/polycythemia).',
          'Biologics (omalizumab, mepolizumab, dupilumab) for severe eosinophilic or allergic asthma.'
        ],
        interventional: ['Intubation: refractory hypoxemia, pH <7.25, altered mentation, respiratory arrest; use ketamine, large tube, low rate (6-10/min), long expiratory time', 'ECMO for refractory status asthmaticus', 'Lung volume reduction or lung transplantation for end-stage emphysema']
      }
    },
    {
      id: 'pneumothorax',
      name: 'Pneumothorax (Spontaneous and Tension)',
      definition: 'Air in the pleural space. Primary spontaneous: no underlying lung disease. Secondary: underlying disease (COPD, cystic fibrosis, TB, Pneumocystis). Tension: one-way valve with progressive intrathoracic pressure and obstructive shock.',
      etiology: ['Rupture of apical subpleural blebs (primary)', 'Trauma, iatrogenic (central line, thoracentesis, biopsy, positive-pressure ventilation)', 'COPD/bullous disease, cystic fibrosis, Marfan syndrome, catamenial'],
      riskFactors: ['Tall thin young male smoker', 'Marfan syndrome, homocystinuria', 'Mechanical ventilation with high pressures', 'Diving, flying, prior pneumothorax'],
      pathophysiology: [
        { mechanism: 'Loss of negative pleural pressure causes lung collapse', sign: 'Sudden pleuritic pain and dyspnea; decreased breath sounds and hyperresonance' },
        { mechanism: 'Tension: air trapped raises intrathoracic pressure and shifts mediastinum', sign: 'Tracheal deviation, JVD, hypotension, tachycardia, obstructive shock' },
        { mechanism: 'Reduced ventilated lung', sign: 'Hypoxemia and tachypnea' }
      ],
      diagnostics: {
        criteria: ['Tension pneumothorax is a clinical diagnosis: do not wait for radiograph.', 'Upright chest radiograph: visceral pleural line with absent lung markings beyond it; lateral decubitus or expiratory films can help.'],
        cutoffs: ['Size: large if apex-to-cupola distance ≥3 cm (ACCP) or interpleural distance ≥2 cm at hilum (BTS)', 'Lung ultrasound: absent sliding with lung point confirms, sensitivity higher than supine radiograph', 'Deep sulcus sign on supine film'],
        goldStandard: 'CT chest identifies small or loculated collections and underlying bullae; radiograph or ultrasound suffices for routine diagnosis.'
      },
      management: {
        acute: [
          'Tension: needle decompression immediately (14-gauge, ≥5 cm needle, 4th-5th intercostal space anterior axillary line), followed by finger thoracostomy/chest tube; high-flow oxygen.',
          'Open chest wound: three-sided occlusive dressing.',
          'Stable primary spontaneous, <2 cm and minimal symptoms: observation with oxygen and repeat radiograph in 4-6 h.'
        ],
        definitive: [
          'Symptomatic or large primary: needle aspiration or small-bore (8-14 Fr) catheter drainage.',
          'Secondary: admit; chest tube usually required.',
          'Advise no flying for 2 weeks after resolution, no diving ever without pleurodesis; smoking cessation.'
        ],
        interventional: ['Persistent air leak >5-7 days', 'Second ipsilateral episode or first contralateral/bilateral episode', 'High-risk occupations (pilot, diver)', 'Treatment: VATS with bullectomy and pleurodesis/pleural abrasion']
      }
    },
    {
      id: 'effusion',
      name: 'Pleural Effusion and Empyema',
      definition: 'Abnormal fluid in the pleural space, classified by Light criteria as transudate (hydrostatic/oncotic imbalance) or exudate (inflammation, malignancy, infection, impaired lymphatics).',
      etiology: ['Transudates: heart failure, cirrhosis (hepatic hydrothorax), nephrotic syndrome, hypoalbuminemia, peritoneal dialysis', 'Exudates: parapneumonic/empyema, malignancy, PE, tuberculosis, rheumatoid arthritis, SLE, pancreatitis, Dressler syndrome, chylothorax, hemothorax'],
      riskFactors: ['Pneumonia, heart failure, cirrhosis', 'Malignancy (lung, breast, lymphoma, mesothelioma)', 'Asbestos exposure, TB exposure', 'Recent cardiac surgery or MI'],
      pathophysiology: [
        { mechanism: 'Fluid displaces lung and decreases chest wall expansion', sign: 'Dyspnea, dullness, decreased tactile fremitus and breath sounds' },
        { mechanism: 'Neutrophil infiltration and anaerobic glycolysis in infected fluid', sign: 'Low pH, low glucose, high LDH; fever and pleuritic pain' },
        { mechanism: 'Fibrin deposition forms septations', sign: 'Loculation, trapped lung, failure of simple drainage' },
        { mechanism: 'Large effusion compresses lung and displaces mediastinum', sign: 'Contralateral tracheal shift, severe dyspnea' }
      ],
      diagnostics: {
        criteria: ['Light criteria: exudate if ≥1 of pleural/serum protein >0.5, pleural/serum LDH >0.6, pleural LDH >2/3 of upper limit of normal serum LDH.', 'If diuresed patient with HF and borderline: serum-effusion albumin gradient >1.2 g/dL (or protein gradient >3.1) favors transudate.', 'Complicated parapneumonic (needs drainage): pH <7.2, glucose <60 mg/dL, LDH >1,000 U/L, positive Gram stain or culture, loculation; empyema = frank pus.'],
        cutoffs: ['Tuberculosis: lymphocytic exudate with ADA >40 U/L', 'Rheumatoid: glucose <30 mg/dL, pH <7.3, high RF', 'Chylothorax: triglycerides >110 mg/dL', 'Hemothorax: pleural fluid Hct >50% of blood Hct', 'Pancreatic: amylase >2x serum; pH <7.2 with esophageal rupture and salivary amylase'],
        goldStandard: 'Diagnostic thoracentesis with fluid analysis; thoracoscopy with pleural biopsy for undiagnosed exudates; chest ultrasound (detects ≥20 mL) guides sampling.'
      },
      management: {
        acute: [
          'Ultrasound-guided thoracentesis for symptomatic or unexplained effusion; remove ≤1.5 L per session to limit re-expansion pulmonary edema.',
          'Complicated parapneumonic/empyema: antibiotics and early chest tube drainage (small-bore 14 Fr acceptable).',
          'Heart failure: diuresis; cirrhosis: sodium restriction and diuretics, avoid chest tube.',
          'Tension physiology or respiratory failure: therapeutic drainage.'
        ],
        definitive: [
          'Loculated or infected: intrapleural tPA 10 mg plus DNase 5 mg twice daily for 3 days (MIST-2).',
          'Malignant effusion: therapeutic thoracentesis; if rapid recurrence and re-expansion, indwelling pleural catheter or talc pleurodesis.',
          'Tuberculous pleurisy: standard anti-TB regimen; treat the underlying cause of exudate.'
        ],
        interventional: ['VATS decortication for failed fibrinolytic therapy or persistent sepsis/trapped lung', 'Talc pleurodesis for recurrent malignant effusion with expandable lung', 'Thoracic duct ligation/embolization for refractory chylothorax']
      }
    }
  ],
  differentials: {
    title: 'Acute dyspnea: lung diseases and their extra-pulmonary mimics',
    rows: [
      { condition: 'Pulmonary embolism', history: 'Sudden dyspnea, pleuritic pain, hemoptysis; immobilization, cancer, estrogen, prior VTE', exam: 'Tachycardia, tachypnea, unilateral leg swelling, loud P2, clear lungs', ecgLabs: 'Sinus tachycardia, S1Q3T3, T inversion V1-V4; D-dimer ≥500; troponin/BNP up with RV strain; respiratory alkalosis', imagingFirstLine: 'CXR often normal (Westermark, Hampton hump rare); POCUS RV dilation', imagingGoldStandard: 'CT pulmonary angiography; V/Q scan if contrast contraindicated', contraindications: 'Thrombolysis with prior intracranial hemorrhage, stroke <3 months, active bleeding; fluid bolus >500 mL in RV failure; intubation if avoidable' },
      { condition: 'Community-acquired pneumonia', history: 'Fever, productive cough, rigors over 1-3 days, sick contacts, aspiration risk', exam: 'Focal crackles, bronchial breathing, egophony, dullness, tachypnea', ecgLabs: 'WBC >12 or <4, CRP up, BUN >19; hyponatremia (Legionella); hypoxemia', imagingFirstLine: 'CXR: lobar consolidation with air bronchograms; lung US consolidation', imagingGoldStandard: 'CT chest for complications; culture/PCR for microbiology', contraindications: 'Delaying antibiotics for imaging in sepsis; macrolide monotherapy if resistance >25%; fluoroquinolone in QT prolongation, tendinopathy risk; steroids for non-severe CAP' },
      { condition: 'Asthma / COPD exacerbation', history: 'Known disease, trigger, wheeze, nocturnal cough; smoking 20+ pack-years in COPD', exam: 'Diffuse expiratory wheeze, prolonged expiration, hyperinflation, pulsus paradoxus; silent chest = life-threatening', ecgLabs: 'ABG: respiratory alkalosis early, normal or high PaCO2 late; eosinophils; hypokalemia with beta-agonists', imagingFirstLine: 'CXR hyperinflation to exclude pneumonia/pneumothorax; peak flow', imagingGoldStandard: 'Spirometry when stable (FEV1/FVC <0.70 in COPD)', contraindications: 'Beta-blockers (especially non-selective), sedatives, unrestricted high-flow oxygen in COPD, NSAIDs in aspirin-exacerbated asthma' },
      { condition: 'Tension pneumothorax', history: 'Sudden pleuritic pain and dyspnea; trauma, central line, ventilation, tall thin smoker', exam: 'Hyperresonance, absent breath sounds, tracheal deviation, JVD, hypotension', ecgLabs: 'Hypoxemia, hypercapnia; ECG tachycardia or low voltage; pulse pressure narrow', imagingFirstLine: 'Clinical diagnosis; US absent sliding; CXR visceral pleural line', imagingGoldStandard: 'CT chest (non-urgent), not required for tension', contraindications: 'Delay for imaging; positive-pressure ventilation without drainage; nitrous oxide; air travel' },
      { condition: 'Cardiogenic pulmonary edema', history: 'Orthopnea, PND, edema, prior MI/HF, missed diuretics', exam: 'Bibasal crackles, S3, JVD, hepatojugular reflux, cool extremities', ecgLabs: 'BNP >100 / NT-proBNP >300; troponin; ischemic ECG changes', imagingFirstLine: 'CXR: cardiomegaly, Kerley B lines, bat-wing, effusions; B-lines on US', imagingGoldStandard: 'Echocardiography', contraindications: 'Diuretic or nitrate in RV infarct/hypotension; nondihydropyridine CCB in HFrEF; fluid resuscitation; morphine' },
      { condition: 'ARDS', history: 'Acute onset within 1 week of sepsis, pneumonia, aspiration, trauma, pancreatitis, transfusion', exam: 'Severe hypoxemia refractory to oxygen; bilateral crackles; no JVD', ecgLabs: 'PaO2/FiO2 ≤300 with PEEP ≥5; BNP not high; low compliance', imagingFirstLine: 'CXR/CT bilateral opacities not fully explained by effusions or cardiac failure', imagingGoldStandard: 'Berlin criteria: mild 200-300, moderate 100-200, severe ≤100 PaO2/FiO2', contraindications: 'Large tidal volumes (use 4-8 mL/kg predicted weight, plateau pressure <30 cmH2O); liberal fluids; routine steroids not recommended except as indicated' },
      { condition: 'Metabolic acidosis (DKA, sepsis, salicylate)', history: 'Polyuria, vomiting, diabetes, overdose; deep rapid breathing without chest symptoms', exam: 'Kussmaul respiration, clear lungs, dehydration, fruity breath', ecgLabs: 'Low bicarbonate, anion gap >12, glucose >250 with ketones; pH <7.3', imagingFirstLine: 'CXR normal; ECG hyperkalemia changes', imagingGoldStandard: 'ABG and anion gap calculation; serum ketones', contraindications: 'Intubation without maintaining hyperventilation (worsens acidosis); insulin before K+ ≥3.3 mEq/L; bicarbonate unless pH <6.9' }
    ]
  },
  pearls: [
    'Normal oxygen saturation does not exclude PE; PERC applies only to low pretest probability (gestalt <15%).',
    'In severe asthma a normal or rising PaCO2 signals fatigue and impending respiratory arrest.',
    'Light criteria misclassify about 25% of diuresed cardiac effusions as exudates: use the albumin gradient.',
    'Pleural fluid pH <7.2 or glucose <60 mg/dL means drain; pH <6 suggests esophageal rupture.',
    'Do not remove >1.5 L at one thoracentesis; stop with cough, chest tightness or pain.',
    'In COPD, titrate oxygen to 88-92%; hyperoxia causes hypercapnia via V/Q mismatch and Haldane effect.',
    'Post-influenza pneumonia with necrotizing features: cover MRSA with vancomycin or linezolid.',
    'Spontaneous pneumothorax in a patient on mechanical ventilation is a tension pneumothorax until drained.',
    'Needle decompression is a bridge; every needle decompression needs a chest tube.',
    'Berlin ARDS: treat with 6 mL/kg predicted body weight, PEEP titration, and prone positioning ≥12 h for PaO2/FiO2 <150.'
  ],
  pitfalls: [
    { trap: 'Waiting for a chest radiograph in a hypotensive patient with unilateral absent breath sounds', why: 'Tension pneumothorax kills within minutes and is a clinical diagnosis', fix: 'Decompress first; confirm afterward.' },
    { trap: 'Reading a supine portable film as no pneumothorax', why: 'Anterior air collects at the base (deep sulcus) and can be missed in up to 30-50%', fix: 'Use lung ultrasound or upright/decubitus film; CT when unsure.' },
    { trap: 'Calling a "normal" CXR in dyspnea with hypoxemia reassuring', why: 'PE, early pneumonia (first 24 h), asthma and anaphylaxis can have normal film', fix: 'Calculate pretest probability and proceed to CTPA, CT or ultrasound.' },
    { trap: 'Attributing wheeze to asthma in an elderly patient', why: 'Cardiac asthma from pulmonary edema, PE and anaphylaxis wheeze too', fix: 'Check BNP/echo, JVP, and history before treating as obstructive disease.' },
    { trap: 'CTPA read as negative because of poor opacification or motion', why: 'Subsegmental and central emboli missed in suboptimal studies', fix: 'Repeat with timing bolus or use V/Q scan if technically inadequate.' },
    { trap: 'Placing a chest tube in hepatic hydrothorax or draining pleural effusion in untreated heart failure', why: 'Persistent leak, protein loss, infection, rapid reaccumulation', fix: 'Treat the underlying disease; therapeutic thoracentesis only for symptoms.' },
    { trap: 'Missing a loculated empyema on upright radiograph', why: 'Loculations are not mobile and layering is absent', fix: 'Ultrasound or contrast CT; proceed to drainage if pH <7.2.' },
    { trap: 'Giving intravenous contrast-sensitive CTPA without considering renal failure or pregnancy alternatives', why: 'Contrast nephropathy risk and fetal radiation concern lead to missed diagnosis', fix: 'Use V/Q scan or lower-limb duplex; do not withhold anticoagulation.' }
  ],
  cases: [...lungsCases, ...lungsMore],
  references: [
    { title: 'Diagnosis and Treatment of Adults with Community-acquired Pneumonia (ATS/IDSA Guideline, 2019)', source: 'ATS/IDSA', kind: 'Guideline', url: pubmed('Diagnosis and Treatment of Adults with Community-acquired Pneumonia ATS IDSA 2019') },
    { title: '2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism', source: 'ESC/ERS', kind: 'Guideline', url: pubmed('2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism') },
    { title: 'Antithrombotic Therapy for VTE Disease: Second Update of the CHEST Guideline', source: 'CHEST', kind: 'Guideline', url: pubmed('Antithrombotic Therapy for VTE Disease Second Update of the CHEST Guideline') },
    { title: 'Global Strategy for Asthma Management and Prevention (GINA report)', source: 'GINA', kind: 'Guideline', url: 'https://ginasthma.org/reports/' },
    { title: 'Global Strategy for Prevention, Diagnosis and Management of COPD (GOLD report)', source: 'GOLD', kind: 'Guideline', url: 'https://goldcopd.org/' },
    { title: 'BTS Pleural Disease Guideline 2023', source: 'British Thoracic Society', kind: 'Guideline', url: pubmed('British Thoracic Society Pleural Disease Guideline 2023') },
    { title: 'Management of spontaneous pneumothorax: ACCP Delphi consensus statement', source: 'CHEST', kind: 'Guideline', url: pubmed('management of spontaneous pneumothorax ACCP Delphi consensus') },
    { title: 'Acute Respiratory Distress Syndrome: The Berlin Definition', source: 'JAMA 2012', kind: 'PubMed', url: pubmed('Acute Respiratory Distress Syndrome The Berlin Definition') },
    { title: 'Pleural effusions: Light criteria (Light RW, Ann Intern Med 1972)', source: 'PubMed search', kind: 'PubMed', url: pubmed('Light RW pleural effusions diagnostic separation of transudates and exudates') },
    { title: 'Pulmonary embolism: diagnosis and clinical probability scores', source: 'UpToDate', kind: 'UpToDate', url: uptodate('diagnosis of acute pulmonary embolism') },
    { title: 'Community-acquired pneumonia in adults: treatment', source: 'UpToDate', kind: 'UpToDate', url: uptodate('community-acquired pneumonia in adults treatment') },
    { title: 'Evaluation of pleural effusion and Light criteria', source: 'UpToDate', kind: 'UpToDate', url: uptodate('pleural effusion in adults diagnostic evaluation') },
    { title: 'Intrapleural tPA and DNase in pleural infection (MIST2)', source: 'PubMed search', kind: 'PubMed', url: pubmed('MIST2 intrapleural tPA DNase pleural infection') }
  ]
}
