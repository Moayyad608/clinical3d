import type { OrganClinicalModule } from '../../types/clinical'
import { kidneyCases } from './cases/kidneyCases'

const uptodate = (q: string) => `https://www.uptodate.com/contents/search?search=${encodeURIComponent(q)}`
const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`

export const kidneys: OrganClinicalModule = {
  id: 'kidneys',
  name: 'Kidneys & Urinary Tract',
  system: 'renal',
  presentation: 'Oliguria and acute kidney injury: pre-renal, intrinsic and post-renal causes, hyperkalemia emergencies, nephrotic vs. nephritic syndromes, and obstructive pyelonephritis.',
  bedside: {
    steps: [
      { phase: 'Stabilize', title: 'ABCDE, potassium and volume status', items: [
        'Get an ECG and a point-of-care potassium early in any oliguric or AKI patient: hyperkalemia kills before uremia does.',
        'Circulation: hypotension, tachycardia, orthostasis, JVP, capillary refill. Septic shock with AKI needs source control and MAP ≥65 mmHg.',
        'Airway/Breathing: pulmonary edema from oliguric overload; Kussmaul breathing from metabolic acidosis (pH <7.2).',
        'Place a bladder scan or Foley: post-void residual >200 mL or visible hydronephrosis means obstruction until proven otherwise.',
        'Red flags: K+ ≥6.5 mmol/L or ECG changes, pH <7.1, urine output <0.3 mL/kg/h for 24 h, fever with flank pain and obstruction, creatinine rise with hemoptysis, anuria.'] },
      { phase: 'History', title: 'Cause finders', items: [
        'Pre-renal: vomiting, diarrhea, bleeding, poor intake, heart failure, cirrhosis, sepsis; ACE inhibitor/ARB, diuretics, NSAIDs (the "triple whammy").',
        'Intrinsic: contrast, aminoglycosides, vancomycin plus piperacillin-tazobactam, PPIs and beta-lactams (interstitial nephritis), crush injury, seizures or statin use (rhabdomyolysis), recent pharyngitis or skin infection (post-infectious GN).',
        'Post-renal: prostatism, hesitancy, retention, anticholinergics, flank pain radiating to the groin, hematuria, pelvic malignancy, retroperitoneal disease.',
        'Glomerular: foamy urine, edema, periorbital swelling (nephrotic); tea-colored urine, hypertension (nephritic); hemoptysis, rash, arthralgia (vasculitis, lupus).',
        'Fever, rigors and flank pain with stones or instrumentation: infected obstructed system.'] },
      { phase: 'Examine', title: 'Volume and organ clues', items: [
        'Hypovolemia: low JVP, dry mucosa, orthostatic drop ≥20 mmHg SBP, cool peripheries. Hypervolemia: raised JVP, S3, crackles, edema, ascites.',
        'Palpable or percussable bladder; enlarged prostate on rectal exam; costovertebral angle tenderness.',
        'Rash, livedo, purpura, arthritis (vasculitis, lupus, cholesterol emboli, drug reaction).',
        'Pericardial rub, asterixis, bleeding: uremic complications requiring dialysis.',
        'Proximal muscle tenderness and dark urine: rhabdomyolysis.'] },
      { phase: 'Test', title: 'Initial bedside and laboratory tests', items: [
        'ECG: peaked T waves, PR prolongation, QRS widening, sine wave.',
        'BMP (K+, HCO3, BUN, creatinine), venous blood gas, glucose, CK, calcium/phosphate/uric acid, CBC with smear, lactate.',
        'Urinalysis with microscopy: muddy brown granular casts (ATN), hyaline casts (pre-renal), WBC casts (interstitial nephritis, pyelonephritis), RBC casts and dysmorphic RBCs (glomerulonephritis), oval fat bodies (nephrotic).',
        'Urine sodium, creatinine, urea and osmolality: FENa = (UNa x PCr) / (PNa x UCr) x 100; FEUrea = (UUrea x PCr) / (PUrea x UCr) x 100.',
        'Renal ultrasound or POCUS for hydronephrosis, kidney size and echogenicity; bladder scan; urine protein-to-creatinine ratio (UPCR), complement (C3/C4), ANCA, anti-GBM, ANA, ASO as indicated.'] }
    ],
    nextBestStep: [
      { when: 'K+ ≥6.5 mmol/L, or any ECG change of hyperkalemia (peaked T, wide QRS, loss of P waves)', action: 'Calcium gluconate 10% 30 mL IV over 5-10 min immediately, then insulin 5-10 U IV with dextrose 25 g, albuterol 10-20 mg nebulized, binder, and arrange dialysis if refractory.', urgent: true },
      { when: 'Fever, flank pain, hydronephrosis with an obstructing stone or mass', action: 'Obstructive pyelonephritis: sepsis bundle, broad antibiotics within 1 hour, and urgent decompression (ureteral stent or percutaneous nephrostomy). No lithotripsy or ureteroscopy in infected urine.', urgent: true },
      { when: 'Anuria, bladder scan residual >200 mL or bilateral hydronephrosis', action: 'Insert a Foley catheter or nephrostomy, monitor for post-obstructive diuresis (>200 mL/h for 2 h), replace urine losses with half-normal saline.', urgent: true },
      { when: 'Hypotension, dry mucosa, BUN:Cr >20, UNa <20, FENa <1% or FEUrea <35%', action: 'Pre-renal AKI: stop ACEi/ARB, diuretics and NSAIDs; give 500 mL balanced crystalloid boluses with reassessment; target UO >0.5 mL/kg/h and MAP ≥65.' },
      { when: 'FENa >2% (or FEUrea >50%), granular casts, no response to volume', action: 'Established ATN: remove nephrotoxins, optimize hemodynamics, renally dose drugs, monitor K+, and watch RRT indications.' },
      { when: 'Heavy proteinuria (UPCR >3.5 g/g), hypoalbuminemia, edema, lipiduria', action: 'Nephrotic syndrome: check secondary causes, start ACEi/ARB, diuretics, statin and refer for biopsy; anticoagulate if albumin <2.0-2.5 g/dL in membranous disease.' },
      { when: 'Hematuria with RBC casts, hypertension and creatinine rising over days to weeks', action: 'Nephritic syndrome or RPGN: send C3/C4, ANCA, anti-GBM, ANA; urgent biopsy; start pulse methylprednisolone 500-1,000 mg IV for 3 days if RPGN is suspected.' }
    ]
  },
  pathologies: [
    {
      id: 'aki',
      name: 'Acute Kidney Injury: Pre-renal vs. ATN vs. Post-renal',
      definition: 'KDIGO: rise in creatinine ≥0.3 mg/dL within 48 h, or ≥1.5 x baseline within 7 days, or urine output <0.5 mL/kg/h for 6 hours. Pre-renal AKI is hypoperfusion with preserved tubular function, ATN is ischemic or toxic tubular necrosis, and post-renal AKI is obstruction.',
      etiology: ['Pre-renal: hypovolemia, hemorrhage, sepsis, heart failure (cardiorenal), cirrhosis (hepatorenal), ACEi/ARB, NSAIDs, diuretics', 'ATN: prolonged ischemia, sepsis, contrast, aminoglycosides, vancomycin, rhabdomyolysis, hemolysis', 'Interstitial: PPIs, NSAIDs, beta-lactams, sulfonamides, checkpoint inhibitors', 'Post-renal: BPH, stones, pelvic malignancy, neurogenic bladder, clots, retroperitoneal fibrosis'],
      riskFactors: ['CKD (eGFR <60), diabetes, age >65', 'Heart failure, liver disease, sepsis, major surgery', 'Nephrotoxic drugs, contrast exposure', 'Hypovolemia, hypotension, anemia'],
      pathophysiology: [
        { mechanism: 'Falling renal perfusion triggers afferent vasodilation and efferent constriction (angiotensin II) to maintain GFR; ACEi/NSAIDs remove these defenses', sign: 'Rapid creatinine rise after starting ACEi, NSAIDs or diuretics in hypovolemia' },
        { mechanism: 'Avid sodium and water reabsorption (ADH, aldosterone), urea reabsorbed with water', sign: 'BUN:Cr >20, urine osmolality >500, UNa <20, FENa <1%, FEUrea <35%, hyaline casts' },
        { mechanism: 'Tubular cell necrosis and brush border loss, tubular casts and back-leak', sign: 'Muddy brown granular casts, FENa >2%, urine osmolality ~300, UNa >40' },
        { mechanism: 'Obstruction raises intratubular pressure, suppressing GFR; relief causes osmotic diuresis', sign: 'Hydronephrosis; anuria or fluctuating urine output; post-obstructive diuresis >200 mL/h' },
        { mechanism: 'Reduced K+ and H+ excretion', sign: 'Hyperkalemia, metabolic acidosis, uremia, volume overload' }
      ],
      diagnostics: {
        criteria: ['KDIGO staging: Stage 1 = creatinine 1.5-1.9 x baseline or ≥0.3 mg/dL rise, or UO <0.5 mL/kg/h for 6-12 h. Stage 2 = 2.0-2.9 x baseline or UO <0.5 for ≥12 h. Stage 3 = ≥3.0 x baseline, creatinine ≥4.0 mg/dL, initiation of RRT, or UO <0.3 mL/kg/h for ≥24 h or anuria ≥12 h.', 'Pre-renal vs. ATN: FENa <1% and FEUrea <35% favor pre-renal; FENa >2% and FEUrea >50% favor ATN.', 'FENa is unreliable with diuretics, contrast, sepsis, CKD or glomerulonephritis: use FEUrea (valid on diuretics).'],
        cutoffs: ['BUN:Cr >20:1 pre-renal (also GI bleed, steroids); urine osmolality >500 mOsm/kg pre-renal, <350 ATN', 'Bladder scan post-void residual >100-200 mL suggests retention; bladder pressure >20 mmHg with new organ failure suggests abdominal compartment syndrome', 'CK >5,000 U/L raises AKI risk in rhabdomyolysis', 'Urine protein >500 mg/day or dysmorphic RBCs: intrinsic glomerular disease'],
        goldStandard: 'Clinical: trajectory, urine sediment and indices, renal ultrasound; kidney biopsy for unexplained intrinsic AKI (suspected GN, AIN, myeloma).'
      },
      management: {
        acute: [
          'Remove the insult: stop ACEi/ARB, NSAIDs, diuretics, contrast and nephrotoxic antibiotics; renally dose all drugs.',
          'Volume: balanced crystalloid (lactated Ringer) in 500 mL boluses with reassessment in hypovolemia; avoid starch; do not give loop diuretics to prevent or treat AKI except for overload.',
          'MAP ≥65 mmHg with norepinephrine in septic shock; avoid dopamine "renal dose".',
          'Relieve obstruction: Foley or nephrostomy; monitor and replace post-obstructive diuresis.',
          'Monitor K+, HCO3, glucose, fluid balance and daily weights.'
        ],
        definitive: [
          'RRT indications (AEIOU): refractory Acidosis (pH <7.1), Electrolytes (K+ >6.5 refractory), Intoxication (lithium, toxic alcohols, salicylates), Overload unresponsive to diuretics, Uremia (pericarditis, encephalopathy, bleeding).',
          'Timing: no benefit of accelerated RRT in the absence of these indications (STARRT-AKI).',
          'Interstitial nephritis: stop the drug; prednisone 0.5-1 mg/kg if no improvement after 3-7 days.',
          'Avoid nephrotoxins for 3 months and follow creatinine and proteinuria after AKI.'
        ],
        interventional: ['Dialysis (intermittent or continuous) for the AEIOU indications', 'Nephrostomy or ureteral stent for obstruction', 'Biopsy for suspected GN, AIN or unexplained AKI after 7-10 days', 'Surgical decompression for abdominal compartment syndrome']
      }
    },
    {
      id: 'hyperkalemia',
      name: 'Hyperkalemia Emergency',
      definition: 'Serum potassium >5.5 mmol/L; moderate 6.0-6.4, severe ≥6.5 mmol/L, and any level with ECG changes is an emergency. Rule out pseudohyperkalemia (hemolysis, thrombocytosis, leukocytosis, fist clenching).',
      etiology: ['AKI and CKD (reduced excretion)', 'ACEi/ARB, spironolactone/eplerenone, trimethoprim, NSAIDs, heparin, potassium supplements, salt substitutes', 'Transcellular shifts: acidosis, insulin deficiency (DKA), beta-blockers, digoxin toxicity, succinylcholine', 'Cell breakdown: rhabdomyolysis, tumor lysis, hemolysis, burns', 'Adrenal insufficiency, type 4 RTA'],
      riskFactors: ['CKD, diabetes with hyporeninemic hypoaldosteronism', 'Heart failure on RAAS blockade', 'Oliguric AKI', 'Older age and polypharmacy'],
      pathophysiology: [
        { mechanism: 'Raised extracellular K+ reduces the resting membrane potential gradient and inactivates sodium channels', sign: 'Muscle weakness, ascending paralysis, paresthesia' },
        { mechanism: 'Delayed repolarization then slowed conduction', sign: 'Peaked T waves (K+ 5.5-6.5), PR prolongation, P wave loss, QRS widening (7-8), sine wave, VF or asystole' },
        { mechanism: 'Reduced distal K+ secretion with aldosterone antagonism', sign: 'Hyperkalemia with ACEi/MRA/TMP in CKD' },
        { mechanism: 'Insulin and beta-agonists drive K+ into cells but wear off in 4-6 hours', sign: 'Rebound hyperkalemia without removal' }
      ],
      diagnostics: {
        criteria: ['Confirm with a non-hemolyzed sample; treat first if ECG changes, K+ ≥6.5, or rapid rise.', 'ECG sequence: peaked T, PR prolongation, P loss, QRS widening, sine wave, VF/asystole; the ECG is insensitive, so a normal ECG does not exclude danger.'],
        cutoffs: ['K+ >5.5 mild-moderate; 6.0-6.4 moderate; ≥6.5 severe', 'QRS >120 ms or bradycardia indicates immediate calcium', 'pH <7.2 or HCO3 <22: consider bicarbonate', 'Glucose <250 mg/dL before insulin: add dextrose and monitor hourly for 4-6 hours'],
        goldStandard: 'Serum potassium (whole-blood gas analyzers give quick results) plus a 12-lead ECG.'
      },
      management: {
        acute: [
          'Membrane stabilization: calcium gluconate 10% 30 mL (3 g) IV over 5-10 min (repeat in 5 min if ECG unchanged); calcium chloride 10 mL via central line. Calcium is safe in digoxin toxicity.',
          'Shift: regular insulin 5-10 units IV (use 5 units in renal failure or low weight) with 25 g dextrose (50 mL D50), then hourly glucose for 4-6 h and D10 infusion if needed.',
          'Albuterol 10-20 mg nebulized (additive to insulin); sodium bicarbonate 150 mEq in D5W for pH <7.2.',
          'Remove: loop diuretic (furosemide 40-80 mg) if not hypovolemic; sodium zirconium cyclosilicate 10 g three times daily for 48 h or patiromer 8.4 g daily.',
          'Stop contributing drugs and review diet.'
        ],
        definitive: [
          'Treat the cause: relieve obstruction, restore perfusion, adrenal replacement, correct acidosis.',
          'Dialysis for refractory hyperkalemia, oliguric AKI, or rapid tissue breakdown.',
          'Chronic: low-K diet, loop or thiazide diuretics, SZC or patiromer to continue RAAS inhibitors in CKD/HF.'
        ],
        interventional: ['Emergent hemodialysis for K+ >6.5 refractory, ECG instability or anuria', 'Avoid sodium polystyrene as sole therapy (slow onset, bowel necrosis risk)', 'Cardiac arrest: calcium, insulin and dextrose, bicarbonate, and dialysis', 'Pacing if bradycardia unresponsive to calcium']
      }
    },
    {
      id: 'nephrotic',
      name: 'Nephrotic Syndrome',
      definition: 'Proteinuria >3.5 g/day (UPCR >3.5 g/g), serum albumin <3.0 g/dL, edema and hyperlipidemia with lipiduria. Podocyte injury or basement membrane disease increases glomerular permeability.',
      etiology: ['Minimal change disease (children; NSAIDs, Hodgkin lymphoma)', 'FSGS (HIV, heroin, obesity, APOL1)', 'Membranous nephropathy (anti-PLA2R; hepatitis B, SLE, malignancy, drugs)', 'Diabetic nephropathy, amyloidosis', 'Membranoproliferative disease'],
      riskFactors: ['Diabetes, obesity, hypertension', 'African ancestry (APOL1)', 'Autoimmune disease, chronic infection, malignancy', 'NSAID or gold/penicillamine use'],
      pathophysiology: [
        { mechanism: 'Podocyte foot process effacement raises albumin filtration', sign: 'Foamy urine, proteinuria >3.5 g/day' },
        { mechanism: 'Hypoalbuminemia lowers oncotic pressure; sodium retention by the collecting duct', sign: 'Periorbital and pitting edema, ascites, effusions' },
        { mechanism: 'Compensatory hepatic lipoprotein synthesis and urinary loss of lipoprotein lipase', sign: 'Hyperlipidemia, oval fat bodies, Maltese cross' },
        { mechanism: 'Loss of antithrombin III and immunoglobulins', sign: 'Renal vein thrombosis, DVT/PE, encapsulated organism infections' }
      ],
      diagnostics: {
        criteria: ['UPCR >3.5 g/g (24-hour urine >3.5 g), albumin <3.0 g/dL, edema, hyperlipidemia.', 'Nephritic features (hematuria, RBC casts, hypertension, AKI) are absent or mild.'],
        cutoffs: ['Albumin <2.5 g/dL in membranous disease: thrombosis risk rises (consider anticoagulation <2.0-2.5)', 'Anti-PLA2R positive: primary membranous nephropathy', 'eGFR decline or non-nephrotic range proteinuria after therapy', 'Children: proteinuria >40 mg/m²/h'],
        goldStandard: 'Kidney biopsy (electron microscopy shows foot process effacement in minimal change); not required in children with typical minimal change who respond to steroids.'
      },
      management: {
        acute: [
          'Loop diuretics (furosemide 40-80 mg) for edema; sodium restriction <2 g/day.',
          'ACEi or ARB to reduce proteinuria; statin for hyperlipidemia.',
          'Treat infections, avoid NSAIDs, vaccinate against pneumococcus.',
          'Evaluate for DVT, renal vein thrombosis if flank pain or hematuria.'
        ],
        definitive: [
          'Minimal change: prednisone 1 mg/kg/day (max 80 mg) for 4-16 weeks then taper.',
          'FSGS: steroids for primary disease; address secondary causes.',
          'Membranous: rituximab or calcineurin inhibitor for high-risk disease; supportive therapy for low risk.',
          'Diabetic nephropathy: SGLT2 inhibitor, ACEi/ARB, finerenone.'
        ],
        interventional: ['Biopsy before immunosuppression in adults', 'Anticoagulation (warfarin or DOAC) for thrombosis; prophylactic when albumin <2.0 in membranous nephropathy and low bleeding risk', 'Dialysis for progression to ESKD', 'Screen for malignancy in membranous nephropathy']
      }
    },
    {
      id: 'nephritic',
      name: 'Nephritic Syndrome and RPGN',
      definition: 'Glomerular inflammation with hematuria (dysmorphic RBCs, RBC casts), hypertension, oliguria, azotemia and mild-to-moderate proteinuria (<3.5 g/day). RPGN is a rapid loss of GFR (≥50% within 3 months) with crescents in >50% of glomeruli.',
      etiology: ['Post-streptococcal GN (1-3 weeks after pharyngitis, 3-6 weeks after skin infection; low C3)', 'IgA nephropathy (hematuria 1-3 days after infection; normal complement)', 'ANCA vasculitis (GPA, MPA), anti-GBM disease (Goodpasture), lupus nephritis (low C3/C4, anti-dsDNA)', 'Cryoglobulinemia, endocarditis-associated GN, MPGN'],
      riskFactors: ['Recent streptococcal infection', 'Autoimmune disease, hepatitis C, endocarditis', 'Smoking and hydrocarbon exposure (anti-GBM)', 'Age 50-70 (ANCA)'],
      pathophysiology: [
        { mechanism: 'Immune complex deposition and complement activation damages the capillary wall', sign: 'Dysmorphic RBCs and RBC casts, tea-colored urine' },
        { mechanism: 'Reduced GFR with sodium retention', sign: 'Oliguria, edema, hypertension, rising creatinine' },
        { mechanism: 'Crescent formation from fibrin and parietal epithelial proliferation', sign: 'Rapidly progressive loss of function' },
        { mechanism: 'Alveolar basement membrane cross-reactivity in anti-GBM and ANCA', sign: 'Pulmonary-renal syndrome with hemoptysis' }
      ],
      diagnostics: {
        criteria: ['Hematuria with RBC casts plus hypertension, edema and AKI.', 'Serology: low C3 (PSGN, MPGN, lupus), low C3 and C4 (lupus, cryoglobulinemia), normal complement (IgA, ANCA, anti-GBM); ASO/anti-DNase B; ANCA (MPO/PR3), anti-GBM, ANA/anti-dsDNA.'],
        cutoffs: ['RPGN: creatinine rises ≥50% within 3 months or doubles within weeks', 'Crescents in >50% of glomeruli on biopsy', 'ANCA plus Cr >5.7 mg/dL or alveolar hemorrhage: consider plasma exchange', 'Proteinuria <3.5 g/day typical; combined nephrotic-nephritic in MPGN/lupus'],
        goldStandard: 'Kidney biopsy with immunofluorescence and electron microscopy.'
      },
      management: {
        acute: [
          'Salt and water restriction, loop diuretics for edema, antihypertensives (ACEi/ARB if K+ and creatinine allow).',
          'PSGN: supportive; treat infection if present; usually resolves in 6-8 weeks.',
          'RPGN with suspected ANCA, anti-GBM or lupus: methylprednisolone 500-1,000 mg IV daily for 3 days after cultures and viral screens, without waiting for biopsy if severe.',
          'Dialysis for AEIOU indications.'
        ],
        definitive: [
          'ANCA vasculitis: glucocorticoids plus rituximab or cyclophosphamide; maintenance rituximab.',
          'Anti-GBM disease: plasma exchange, cyclophosphamide, steroids; poor renal recovery if Cr >5.7 mg/dL and oliguria.',
          'Lupus nephritis class III/IV: steroids plus mycophenolate or cyclophosphamide; belimumab, voclosporin.',
          'IgA nephropathy: ACEi/ARB, SGLT2 inhibitor, budesonide for high proteinuria.'
        ],
        interventional: ['Urgent kidney biopsy', 'Plasma exchange for anti-GBM and selected severe ANCA vasculitis', 'Renal replacement therapy', 'Transplant after quiescence']
      }
    },
    {
      id: 'urosepsis',
      name: 'Obstructive Pyelonephritis and Urosepsis',
      definition: 'Infection of the upper urinary tract proximal to an obstruction (stone, tumor, stricture, clot). Infected hydronephrosis (pyonephrosis) is a urologic emergency because antibiotics cannot reach the obstructed system.',
      etiology: ['Obstructing ureteral calculus (most common)', 'Ureteral stricture, tumor, BPH with retention, neurogenic bladder', 'Instrumentation, indwelling stents', 'E. coli (80%), Klebsiella, Proteus (urease, struvite), Enterococcus, Pseudomonas'],
      riskFactors: ['Prior stones, urinary tract abnormalities', 'Diabetes (emphysematous pyelonephritis)', 'Pregnancy, immunosuppression, elderly', 'Recent urologic instrumentation, indwelling catheters'],
      pathophysiology: [
        { mechanism: 'Obstruction raises intrapelvic pressure and traps infected urine', sign: 'Flank pain radiating to the groin, CVA tenderness' },
        { mechanism: 'Pyelovenous backflow delivers bacteria and endotoxin into the circulation', sign: 'Fever with rigors, tachycardia, hypotension, urosepsis' },
        { mechanism: 'Obstruction lowers GFR; tubular injury from sepsis', sign: 'Oliguria, AKI, hyperkalemia' },
        { mechanism: 'Urease-producing organisms alkalinize urine', sign: 'Struvite staghorn calculi, urine pH >7' }
      ],
      diagnostics: {
        criteria: ['Fever, flank pain, pyuria with hydronephrosis or stone on imaging = obstructive pyelonephritis.', 'qSOFA ≥2 or SOFA rise ≥2 with urinary source defines urosepsis; lactate >2 mmol/L.'],
        cutoffs: ['Stone size: <5 mm passes spontaneously in ~90%; 5-10 mm ~50%; >10 mm rarely', 'Noncontrast CT sensitivity ~95% for stones; ultrasound for hydronephrosis in pregnancy and young patients', 'Urine culture ≥10^3-10^5 CFU/mL with symptoms; blood cultures positive in 20-30%', 'Perinephric stranding, gas (emphysematous), abscess >3 cm on CT'],
        goldStandard: 'Noncontrast CT of the abdomen/pelvis (KUB) for stones and hydronephrosis; urine and blood cultures for pathogen identification.'
      },
      management: {
        acute: [
          'Sepsis bundle: blood and urine cultures, lactate, 30 mL/kg crystalloid for hypotension, vasopressors for MAP <65.',
          'Empiric antibiotics within 1 hour: ceftriaxone 1-2 g IV or piperacillin-tazobactam 4.5 g IV every 6 h; carbapenem if ESBL risk or prior resistant organism; avoid fluoroquinolones when local resistance >10%.',
          'Analgesia: acetaminophen and opioids; avoid NSAIDs when AKI or sepsis.',
          'Check K+, creatinine, pregnancy test and glucose.'
        ],
        definitive: [
          'Complete 7-14 days of antibiotics guided by culture and clinical response after drainage.',
          'Definitive stone treatment (ureteroscopy with laser lithotripsy, ESWL, PCNL) only after infection has resolved, typically 1-2 weeks later.',
          'Treat the cause: BPH, strictures, neurogenic bladder; metabolic stone prevention.',
          'Medical expulsive therapy (tamsulosin) is only for uninfected stones <10 mm.'
        ],
        interventional: ['Urgent decompression within hours: retrograde ureteral stent or percutaneous nephrostomy tube (equally effective)', 'Nephrostomy preferred in unstable patients or failed retrograde access', 'No ureteroscopy or ESWL in infected obstructed systems', 'Nephrectomy for emphysematous pyelonephritis with failure of drainage']
      }
    }
  ],
  differentials: {
    title: 'Oliguria and AKI: renal and extra-renal causes compared',
    rows: [
      { condition: 'Pre-renal AKI', history: 'Vomiting, diarrhea, bleeding, poor intake; ACEi/ARB, NSAIDs, diuretics', exam: 'Orthostasis, dry mucosa, low JVP, cool extremities', ecgLabs: 'BUN:Cr >20; UNa <20; FENa <1%; FEUrea <35%; urine osm >500; hyaline casts', imagingFirstLine: 'Renal ultrasound normal, IVC collapsible', imagingGoldStandard: 'Clinical: creatinine recovery within 24-72 h of volume repletion', contraindications: 'Loop diuretics for oliguria in hypovolemia; starch; dopamine; continuing ACEi/NSAID; contrast' },
      { condition: 'Acute tubular necrosis', history: 'Septic or hypotensive episode, contrast, aminoglycoside, vancomycin, rhabdomyolysis', exam: 'Often euvolemic or hypotensive, signs of sepsis', ecgLabs: 'FENa >2%; FEUrea >50%; UNa >40; urine osm ~300; muddy brown casts; K+ and HCO3 abnormal', imagingFirstLine: 'Ultrasound normal or enlarged echogenic kidneys', imagingGoldStandard: 'Biopsy rarely needed; clinical course (recovery over 1-3 weeks)', contraindications: 'Further nephrotoxins (NSAIDs, aminoglycosides, contrast); fluid overload; early RRT without indication; diuretics to "convert" oliguria' },
      { condition: 'Acute interstitial nephritis', history: 'New PPI, NSAID, beta-lactam, sulfonamide or checkpoint inhibitor 1-3 weeks ago', exam: 'Rash, fever, arthralgia in a minority', ecgLabs: 'Sterile pyuria, WBC casts, eosinophiluria (poor sensitivity), mild proteinuria <1 g/day', imagingFirstLine: 'Ultrasound normal or large kidneys', imagingGoldStandard: 'Kidney biopsy', contraindications: 'Continuing the offending drug; NSAIDs; delaying steroids >7 days in severe disease' },
      { condition: 'Post-renal obstruction', history: 'Prostatism, retention, stones, pelvic malignancy, anticholinergics, flank pain', exam: 'Palpable bladder, enlarged prostate, suprapubic fullness; anuria or fluctuating output', ecgLabs: 'PVR >100-200 mL; creatinine and K+ elevated; post-obstructive diuresis after relief', imagingFirstLine: 'Bladder scan and renal ultrasound (hydronephrosis)', imagingGoldStandard: 'Noncontrast CT or retrograde pyelography', contraindications: 'Diuretics and fluid boluses before relief; delay in decompression; NSAIDs; failing to monitor post-obstructive diuresis' },
      { condition: 'Obstructive pyelonephritis / urosepsis', history: 'Flank pain radiating to groin, fever, rigors, known stones, instrumentation', exam: 'CVA tenderness, hypotension, tachycardia, fever', ecgLabs: 'Pyuria, nitrites, leukocytosis, lactate up, creatinine up, positive cultures', imagingFirstLine: 'Ultrasound for hydronephrosis; noncontrast CT KUB', imagingGoldStandard: 'CT with stone and perinephric stranding; culture-directed therapy', contraindications: 'Ureteroscopy, ESWL or PCNL in infected obstructed urine; antibiotics alone; NSAIDs in AKI; aminoglycosides' },
      { condition: 'Nephrotic syndrome', history: 'Foamy urine, periorbital then leg edema, weight gain, recent NSAID, HIV, malignancy', exam: 'Anasarca, ascites, effusions, normal or mildly raised BP', ecgLabs: 'UPCR >3.5 g/g; albumin <3.0; cholesterol high; oval fat bodies; anti-PLA2R', imagingFirstLine: 'Ultrasound normal or enlarged kidneys; Doppler if thrombosis suspected', imagingGoldStandard: 'Kidney biopsy with EM', contraindications: 'Aggressive diuresis causing hypovolemia and AKI; NSAIDs; immobility; live vaccines on high-dose steroids' },
      { condition: 'Nephritic syndrome / RPGN', history: 'Sore throat or skin infection 1-6 weeks ago, tea-colored urine, hemoptysis, rash, arthralgias', exam: 'Hypertension, edema, oliguria, periorbital puffiness, rash', ecgLabs: 'Dysmorphic RBCs, RBC casts; low C3 in PSGN/lupus/MPGN; ANCA or anti-GBM positive; creatinine rising', imagingFirstLine: 'Ultrasound: normal-sized kidneys', imagingGoldStandard: 'Kidney biopsy: crescents in >50% of glomeruli', contraindications: 'Delay in steroids in RPGN; NSAIDs; ACEi in hyperkalemia or severe AKI; plasma exchange without indication' },
      { condition: 'Extra-renal mimics: hepatorenal syndrome, cardiorenal, rhabdomyolysis', history: 'Cirrhosis with ascites; decompensated heart failure; crush, seizure or statin use with dark urine', exam: 'Ascites and jaundice; JVD and edema; muscle swelling and pain', ecgLabs: 'HRS: urine Na <10, bland sediment; cardiorenal: BNP high; rhabdomyolysis: CK >5,000, urine dipstick blood without RBCs, hyperK, hypoCa', imagingFirstLine: 'Ultrasound for ascites; echocardiogram; US normal', imagingGoldStandard: 'ICA criteria (HRS); right heart cath if unclear; CK trend', contraindications: 'Diuretics and nephrotoxins in HRS; fluid overload in cardiorenal; bicarbonate or calcium for asymptomatic hypocalcemia in rhabdomyolysis' }
    ]
  },
  pearls: [
    'Always get an ECG in an oliguric patient: hyperkalemia is the first killer in AKI.',
    'Calcium does not lower potassium; it protects the heart for 30-60 minutes, so insulin, dextrose and removal must follow.',
    'Insulin lasts 4-6 hours and K+ rebounds; give 5 units in renal failure and check glucose hourly for 4-6 hours.',
    'FENa is unreliable on diuretics: use FEUrea (<35% pre-renal, >50% ATN).',
    'BUN:Cr >20 also occurs with GI bleeding, steroids and high protein intake, not only pre-renal states.',
    'Hydronephrosis with fever is a urologic emergency: decompress before definitive stone treatment.',
    'After relieving obstruction, watch for post-obstructive diuresis >200 mL/h for 2 hours and replace urine output with half-normal saline.',
    'Nephrotic syndrome with albumin <2.5 g/dL, especially membranous, carries a high clot risk.',
    'Low C3 narrows nephritic causes to PSGN, lupus, MPGN, and cryoglobulinemia; normal C3 suggests IgA or ANCA/anti-GBM.',
    'Contrast-induced AKI risk is low when eGFR is >45; do not withhold lifesaving contrast imaging.'
  ],
  pitfalls: [
    { trap: 'Waiting for a repeat potassium before treating a patient with ECG changes', why: 'Pseudohyperkalemia is common, but ECG changes make true hyperkalemia likely and arrhythmia can occur without warning', fix: 'Give IV calcium immediately, then confirm the potassium with a whole-blood gas sample.' },
    { trap: 'Giving insulin without dextrose, or the same dose in renal failure', why: 'Insulin clearance falls in AKI and hypoglycemia is the most common adverse event', fix: 'Use 5 units with 25 g dextrose, check glucose hourly for 4-6 hours.' },
    { trap: 'Using sodium polystyrene as the sole therapy for emergent hyperkalemia', why: 'Onset takes hours and bowel necrosis has been reported', fix: 'Use calcium, insulin and dextrose, albuterol, and SZC; arrange dialysis if refractory.' },
    { trap: 'Interpreting FENa >1% as ATN in a diuretic-treated patient', why: 'Loop diuretics raise urinary sodium and make FENa falsely high', fix: 'Use FEUrea and clinical response to volume.' },
    { trap: 'Treating oliguria with high-dose furosemide in hypovolemia', why: 'Diuretics worsen intravascular depletion and delay recognition of the cause', fix: 'Assess volume, stop causative drugs and give balanced fluid boluses before any diuretic.' },
    { trap: 'Missing infected obstruction because the ultrasound shows only mild hydronephrosis in a septic patient', why: 'Early obstruction may show minimal dilation, and dehydration reduces it', fix: 'Obtain noncontrast CT; decompress if there is a stone or obstructing lesion with sepsis.' },
    { trap: 'Performing ureteroscopy or lithotripsy immediately for an infected obstructing stone', why: 'Manipulating infected urine under pressure can precipitate septic shock', fix: 'Decompress first with a stent or nephrostomy, treat infection, then treat the stone.' },
    { trap: 'Starting steroids for nephrotic-range proteinuria in an adult without biopsy', why: 'Adult proteinuria has many causes; steroids do not help diabetic nephropathy, amyloid or most membranous disease', fix: 'Biopsy before immunosuppression, except typical pediatric minimal change.' }
  ],
  cases: kidneyCases,
  references: [
    { title: 'KDIGO Clinical Practice Guideline for Acute Kidney Injury', source: 'KDIGO', kind: 'Guideline', url: pubmed('KDIGO Clinical Practice Guideline for Acute Kidney Injury') },
    { title: 'KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases', source: 'KDIGO', kind: 'Guideline', url: pubmed('KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases') },
    { title: 'Clinical Practice Guidelines: Treatment of Acute Hyperkalaemia in Adults', source: 'UK Kidney Association', kind: 'Guideline', url: pubmed('Treatment of acute hyperkalaemia in adults UK Kidney Association clinical practice guideline') },
    { title: 'European Resuscitation Council Guidelines 2021: Cardiac arrest in special circumstances (hyperkalaemia)', source: 'ERC', kind: 'Guideline', url: pubmed('European Resuscitation Council Guidelines 2021 Cardiac arrest in special circumstances') },
    { title: 'Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021', source: 'SCCM/ESICM', kind: 'Guideline', url: pubmed('Surviving Sepsis Campaign International Guidelines for Management of Sepsis and Septic Shock 2021') },
    { title: 'EAU Guidelines on Urolithiasis', source: 'European Association of Urology', kind: 'Guideline', url: pubmed('EAU Guidelines on Urolithiasis') },
    { title: 'IDSA/ESCMID guideline for acute uncomplicated cystitis and pyelonephritis in women', source: 'IDSA', kind: 'Guideline', url: pubmed('International clinical practice guidelines for the treatment of acute uncomplicated cystitis and pyelonephritis in women') },
    { title: 'Timing of Initiation of Renal-Replacement Therapy in Acute Kidney Injury (STARRT-AKI)', source: 'PubMed search', kind: 'PubMed', url: pubmed('STARRT-AKI timing of initiation of renal replacement therapy') },
    { title: 'Acute kidney injury: causes and diagnostic approach', source: 'UpToDate', kind: 'UpToDate', url: uptodate('diagnostic approach to the adult with acute kidney injury') },
    { title: 'Treatment and prevention of hyperkalemia in adults', source: 'UpToDate', kind: 'UpToDate', url: uptodate('treatment and prevention of hyperkalemia in adults') },
    { title: 'Urinary indices in acute kidney injury: FENa and FEUrea', source: 'UpToDate', kind: 'UpToDate', url: uptodate('fractional excretion of sodium and urea acute kidney injury') },
    { title: 'Nephrotic syndrome in adults: etiology and diagnosis', source: 'UpToDate', kind: 'UpToDate', url: uptodate('nephrotic syndrome in adults evaluation') },
    { title: 'Glomerulonephritis: approach to the patient with nephritic syndrome and RPGN', source: 'UpToDate', kind: 'UpToDate', url: uptodate('rapidly progressive glomerulonephritis treatment') },
    { title: 'Acute complicated pyelonephritis and obstructive uropathy', source: 'UpToDate', kind: 'UpToDate', url: uptodate('acute complicated pyelonephritis infected hydronephrosis decompression') }
  ]
}
