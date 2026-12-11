import type { SimCase } from '../../../types/clinical'
import { ST, o } from './helpers'

export const lungsMore: SimCase[] = [
{
  id: 'tension-pneumothorax',
  title: 'Collapse after central line placement',
  targetDifferential: 'Tension pneumothorax vs. PE vs. cardiac tamponade vs. anaphylaxis vs. hemothorax',
  vignette: 'A 66-year-old man with COPD in the ICU has a left subclavian central line placed with several needle passes. Within an hour he becomes acutely dyspneic, agitated and diaphoretic.',
  vitals: [{ label: 'BP', value: '70/40 mmHg' }, { label: 'HR', value: '140/min' }, { label: 'RR', value: '38/min' }, { label: 'SpO2', value: '82% on 15 L O2' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'He is gasping, with distended neck veins. The nurse asks whether to call radiology for a portable chest X-ray.', prompt: 'What is the best immediate action?',
      options: [
        o('Send for an urgent portable chest radiograph before any intervention', false, 'Dangerous delay. Tension pneumothorax is a clinical diagnosis and deterioration to arrest can occur within minutes.'),
        o('Call for help, give 100% oxygen, expose and examine the chest now, and prepare for immediate decompression', true, 'Correct. Obstructive shock after a thoracic procedure demands immediate bedside assessment; equipment for decompression should be ready before examination ends.'),
        o('Intubate and start positive-pressure ventilation for hypoxemia', false, 'Positive pressure converts a simple pneumothorax into a tension and abolishes venous return; intubation without drainage may cause arrest.'),
        o('Give a 1 L fluid bolus and recheck in 10 minutes', false, 'Fluids may transiently raise preload but do not relieve the mechanical obstruction and waste time.')
      ], teaching: 'Hypotension with JVD after a thoracic procedure is tension pneumothorax until proven otherwise; treat before imaging.' },
    { stage: ST.hx, reveal: 'Oxygen is running at 15 L/min; he is cyanotic and hypotensive.', prompt: 'What assessment is fastest and most discriminating?',
      options: [
        o('12-lead ECG to exclude myocardial infarction', false, 'Not discriminating and delays definitive treatment.'),
        o('Compare breath sounds and percussion on both sides, check tracheal position and subcutaneous emphysema, and perform a 10-second lung ultrasound for sliding if available', true, 'Correct. Absent breath sounds with hyperresonance, tracheal deviation away from the affected side and JVD confirm tension; absent lung sliding adds support but should not delay action.'),
        o('Arterial blood gas to confirm hypoxemia', false, 'Confirms what is already known and delays treatment.'),
        o('Wait for the pulmonologist to arrive', false, 'Unsafe. Tension pneumothorax requires immediate bedside treatment by the team present.')
      ], teaching: 'Three findings carry the diagnosis: unilateral absent breath sounds, hyperresonance, and hemodynamic collapse.' },
    { stage: ST.test, reveal: 'Left chest hyperresonant with absent breath sounds, trachea deviated to the right, JVP elevated, BP now 65/35.', prompt: 'What is the best next step?',
      options: [
        o('Obtain a supine portable chest radiograph to confirm', false, 'Delays life-saving decompression; supine films also miss anterior air.'),
        o('Perform immediate needle decompression (14-gauge, ≥5 cm catheter, 4th-5th intercostal space anterior axillary line) or finger thoracostomy, with imaging afterwards', true, 'Correct. This is a clinical diagnosis. Decompression restores venous return; the 5th ICS anterior axillary location lowers the failure rate from chest wall thickness at the 2nd ICS.'),
        o('CT chest to exclude hemothorax', false, 'CT is for hemodynamically stable patients; this patient is peri-arrest.'),
        o('Place a second central line for vasopressors first', false, 'Vasopressors do not treat obstructive shock.')
      ], teaching: 'Treat tension pneumothorax without imaging; confirm and secure with imaging after decompression.' },
    { stage: ST.mgmt, reveal: 'A rush of air follows needle insertion; BP rises to 105/62, SpO2 94%, HR 110.', prompt: 'Which plan is correct?',
      options: [
        o('Leave the needle in and monitor on the ward', false, 'Needles kink, dislodge and are only a temporizing measure; he needs a tube.'),
        o('Insert a chest tube (e.g., 24-28 Fr) in the 4th-5th ICS mid-axillary line, connect to underwater seal, then obtain a chest radiograph to confirm lung expansion and check central line position', true, 'Correct. Definitive drainage prevents recurrence of tension, especially with positive-pressure ventilation. The film also confirms the central line tip position.'),
        o('Remove the needle and observe, since the lung re-expanded', false, 'Air will recollect, particularly in COPD or on ventilation.'),
        o('Aspirate with a syringe and withdraw without a drain', false, 'Aspiration is for small stable primary spontaneous pneumothorax, not iatrogenic tension in COPD.')
      ], teaching: 'Avoid positive-pressure ventilation without a chest tube; every needle decompression needs a tube.' }
  ],
  debrief: {
    diagnosis: 'Iatrogenic left tension pneumothorax after subclavian central venous catheter insertion.',
    pivots: ['Hemodynamic collapse with JVD after a needle procedure redirected away from PE and sepsis.', 'Absent breath sounds with hyperresonance and tracheal deviation confirmed the diagnosis without imaging.', 'Needle decompression within minutes reversed the shock.', 'Chest tube secured the airway and enabled safe ventilation.'],
    mimicsExcluded: ['PE: asymmetric chest findings.', 'Tamponade: unilateral hyperresonance and absent breath sounds.', 'Hemothorax: dullness, not hyperresonance.', 'Anaphylaxis: no wheeze, rash or exposure.'],
    takeaways: ['Do not wait for a radiograph in suspected tension pneumothorax.', 'Decompress first, then drain.', 'Avoid intubation before drainage.', 'Confirm line position on the post-procedure film.']
  }
},
{
  id: 'life-threatening-asthma',
  title: 'Exhausted young woman with a silent chest',
  targetDifferential: 'Life-threatening asthma vs. anaphylaxis vs. foreign body vs. vocal cord dysfunction vs. pneumothorax',
  vignette: 'A 24-year-old woman with asthma (one ICU admission 2 years ago) has had 2 days of worsening cough after a cold and has used her inhaler every hour. She arrives drowsy, unable to complete a word, with a quiet chest.',
  vitals: [{ label: 'HR', value: '142/min' }, { label: 'RR', value: '36/min' }, { label: 'BP', value: '96/58 mmHg' }, { label: 'SpO2', value: '88% on 15 L O2' }],
  checkpoints: [
    { stage: ST.triage, reveal: 'Accessory muscle use, retractions, and a pulsus paradoxus of 28 mmHg. She is agitated and tries to pull off the mask.', prompt: 'What is the best immediate action?',
      options: [
        o('Give IV lorazepam to relieve anxiety and calm her breathing', false, 'Sedation without airway preparation removes respiratory drive in an exhausted patient and can cause arrest.'),
        o('Move to resuscitation, give continuous nebulized albuterol with ipratropium, IV methylprednisolone 125 mg, IV magnesium 2 g, obtain IV access, and call anesthesia/ICU early to prepare an airway plan', true, 'Correct. Maximal bronchodilation, early steroids and magnesium treat the mechanism while a skilled airway team is mobilized for impending respiratory failure.'),
        o('One albuterol nebulizer and reassess in 60 minutes in the waiting room', false, 'Life-threatening features need continuous monitoring and escalation.'),
        o('Send for CT chest to look for the cause', false, 'Transporting an unstable asthmatic is hazardous and does not change immediate treatment.')
      ], teaching: 'Life-threatening asthma features: silent chest, cyanosis, exhaustion, altered mentation, bradycardia, PEF below 33%.' },
    { stage: ST.hx, reveal: 'After 20 minutes of therapy she is no more alert. The ABG shows pH 7.31, PaCO2 42 mmHg, PaO2 58 mmHg.', prompt: 'How should the blood gas be interpreted?',
      options: [
        o('Normal PaCO2 is reassuring; step down to intermittent nebulizers', false, 'Dangerous misinterpretation. In severe obstruction she should be hyperventilating with a low PaCO2; a normal or rising value signals muscle fatigue and impending respiratory failure.'),
        o('Normal PaCO2 with acidosis in a tachypneic asthmatic indicates fatigue and impending failure; reassess markers: inability to speak, silent chest, pulsus paradoxus, mentation', true, 'Correct. The pH of 7.31 and PaCO2 of 42 show she can no longer clear CO2. These findings define life-threatening asthma and mandate preparation for intubation.'),
        o('Focus on allergy and pet exposure history first', false, 'Trigger history matters later; it does not alter current resuscitation.'),
        o('Wait for the chest radiograph before interpreting the gas', false, 'The gas is interpretable now and delays escalation.')
      ], teaching: 'In acute asthma, hypocapnia is expected; normocapnia is a red flag.' },
    { stage: ST.test, reveal: 'Peak flow cannot be measured. She remains tachycardic with a quiet chest.', prompt: 'Which additional test is appropriate?',
      options: [
        o('Formal spirometry to quantify obstruction', false, 'She cannot perform it, and forced maneuvers are unsafe in her condition.'),
        o('Portable chest radiograph or lung ultrasound after treatment is started (exclude pneumothorax, pneumonia, mucus plugging), potassium, lactate and ECG', true, 'Correct. These tests identify complications and mimics without delaying treatment; high-dose beta-agonists lower potassium and raise lactate.'),
        o('CT pulmonary angiography', false, 'No PE risk factors; transport of an unstable patient is dangerous.'),
        o('Allergy skin testing', false, 'Irrelevant to acute resuscitation.')
      ], teaching: 'Testing supports treatment; it never replaces it in a failing airway.' },
    { stage: ST.mgmt, reveal: 'Chest radiograph shows hyperinflation without pneumothorax. She is now unresponsive to voice, SpO2 85%, and fatiguing.', prompt: 'Which plan is correct?',
      options: [
        o('Trial of BiPAP with lorazepam sedation', false, 'NIV is not recommended routinely in severe asthma, and sedation without a secured airway is dangerous.'),
        o('Intubate with ketamine/rocuronium by the most experienced operator using a large ETT (≥8.0), then ventilate with low rate 6-10/min, tidal volume 6-8 mL/kg, long expiratory time (I:E 1:4-1:5), permissive hypercapnia; disconnect from the ventilator if hypotension suggests breath stacking; continue bronchodilators in the ICU', true, 'Correct. Positive-pressure ventilation worsens air trapping unless expiration is prolonged. Ketamine is a bronchodilator and maintains blood pressure.'),
        o('Intubate and ventilate at 20 breaths/min to normalize PaCO2', false, 'High rates cause breath stacking, auto-PEEP, barotrauma and cardiovascular collapse.'),
        o('Avoid intubation and continue nebulizers alone until PaCO2 rises above 60', false, 'Waiting for hypercapnia delays airway protection beyond the safe window.')
      ], teaching: 'Contraindication check: avoid sedatives without airway control, avoid beta-blockers, and avoid high ventilator rates.' }
  ],
  debrief: {
    diagnosis: 'Life-threatening acute asthma with impending respiratory failure.',
    pivots: ['Silent chest and exhaustion shifted triage to resuscitation.', 'Normal PaCO2 with acidosis was recognized as fatigue, not improvement.', 'Sedation was avoided until the airway plan existed.', 'Ventilation targeted prolonged expiration and permissive hypercapnia.'],
    mimicsExcluded: ['Anaphylaxis: no rash, angioedema or exposure.', 'Pneumothorax: no deviation or asymmetry on film.', 'Foreign body: no choking history.', 'Vocal cord dysfunction: hypoxemia and acidosis are inconsistent.'],
    takeaways: ['Normal or rising PaCO2 in severe asthma is a red flag.', 'Never sedate an exhausted asthmatic without a secured airway plan.', 'Ketamine and a large ETT with long exhalation time.', 'Treat early with steroids and magnesium.']
  }
}
]
