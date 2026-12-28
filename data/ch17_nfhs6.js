window.BPSC_CHAPTERS = window.BPSC_CHAPTERS || [];

window.BPSC_CHAPTERS.push({
  id: 'ch17_nfhs6_2023_24',
  chapterNumber: 17,
  title: 'NFHS-6 (2023–24) Key Data',
  subtitle: 'Demographics, Fertility, Health Insurance, Nutrition, Immunisation & Empowerment',
  source: 'Edu Teria डेढ़ वार्षिकी 2026 · p. 39',
  categories: [
    { id: 'demo_infra', label: 'Demographics & Access' },
    { id: 'fertility_maternal', label: 'Fertility & Maternal' },
    { id: 'nutrition_ncd', label: 'Nutrition, NCDs & Social' }
  ],
  questions: [
    {
      id: 'ch17_q1', cat: 'demo_infra', catLabel: 'Demographics & Access', page: 'p. 39', badge: 'BPSC Trap',
      text: 'According to NFHS-6 (2023–24), what is the share of India\'s elderly population (aged 60 and above) and the share of children under 15 years?',
      options: ['60+ years: 11.8% | Under 15: 26.5%', '60+ years: 12.9% | Under 15: 25.5%', '60+ years: 14.2% | Under 15: 22.0%', '60+ years: 10.5% | Under 15: 28.1%'],
      answer: 1,
      explanation: 'In NFHS-6, population aged 60+ rose from 11.8% (NFHS-5) to 12.9%, while population under 15 fell from 26.5% to 25.5% (and under-5 fell from 8.2% to 8.0%).',
      hook: 'NFHS-6 ageing shift: 60+ = 12.9% (up from 11.8%) · <15 = 25.5% (down from 26.5%).'
    },
    {
      id: 'ch17_q2', cat: 'demo_infra', catLabel: 'Demographics & Access', page: 'p. 39', badge: 'BPSC Trap',
      text: 'Under NFHS-6, health insurance coverage jumped sharply from 41.0% (NFHS-5) to 60.2%. Which statement about its rural–urban split is CORRECT?',
      options: ['Urban coverage (62.0%) is higher than rural coverage (56.4%)', 'Rural coverage (62.0%) is HIGHER than urban coverage (56.4%)', 'Both rural and urban coverage are equal at 60.2%', 'Rural coverage is below 50%'],
      answer: 1,
      explanation: 'Health insurance coverage rose to 60.2% overall, with RURAL areas (62.0%) outperforming URBAN areas (56.4%)!',
      hook: 'NFHS-6 Insurance = 60.2% total → Rural (62.0%) BEATS Urban (56.4%)!'
    },
    {
      id: 'ch17_q3', cat: 'demo_infra', catLabel: 'Demographics & Access', page: 'p. 39', badge: 'Numerical',
      text: 'Match the basic household infrastructure figures in NFHS-6 (2023–24):\n1. Population living in electrified households\n2. Population with improved drinking water source\n3. Households with at least one member having a bank/post office account',
      options: ['98.3% | 96.5% | 98.2%', '96.8% | 95.9% | 91.0%', '99.5% | 92.0% | 95.0%', '95.2% | 90.4% | 94.1%'],
      answer: 0,
      explanation: 'NFHS-6 household access: Electricity 98.3% (NFHS-5: 96.8%), Improved drinking water 96.5% (NFHS-5: 95.9%), Bank/Post office account 98.2%, Iodised salt 94.2%.',
      hook: 'NFHS-6 Access: Electricity 98.3% · Bank 98.2% · Water 96.5% · Iodised Salt 94.2%.'
    },
    {
      id: 'ch17_q4', cat: 'demo_infra', catLabel: 'Demographics & Access', page: 'p. 39', badge: 'BPSC Trap',
      text: 'In NFHS-6, the percentage of women using the internet nearly DOUBLED compared to NFHS-5 (33.3%). What are the NFHS-6 internet usage rates for women and men?',
      options: ['Women: 51.2% | Men: 72.4%', 'Women: 64.3% | Men: 80.5%', 'Women: 58.0% | Men: 78.2%', 'Women: 70.1% | Men: 85.0%'],
      answer: 1,
      explanation: 'Female internet usage jumped from 33.3% (NFHS-5) to 64.3% (NFHS-6), while male internet usage rose from 51.2% to 80.5%.',
      hook: 'NFHS-6 Internet: Women 33.3% → 64.3% (~2x); Men 51.2% → 80.5%.'
    },
    {
      id: 'ch17_q5', cat: 'fertility_maternal', catLabel: 'Fertility & Maternal', page: 'p. 39', badge: 'Core Fact',
      text: 'What is India\'s Total Fertility Rate (TFR) in NFHS-6 (2023–24), along with its urban and rural values?',
      options: ['Total: 1.9 | Urban: 1.5 | Rural: 2.0', 'Total: 2.0 (unchanged from NFHS-5) | Urban: 1.6 | Rural: 2.1', 'Total: 2.1 | Urban: 1.7 | Rural: 2.3', 'Total: 1.8 | Urban: 1.4 | Rural: 2.0'],
      answer: 1,
      explanation: 'India\'s TFR remains steady at 2.0 (same as NFHS-5), with Urban TFR at 1.6 and Rural TFR at 2.1.',
      hook: 'NFHS-6 TFR = 2.0 (flat) → Urban 1.6 · Rural 2.1.'
    },
    {
      id: 'ch17_q6', cat: 'fertility_maternal', catLabel: 'Fertility & Maternal', page: 'p. 39', badge: 'Numerical',
      text: 'Under NFHS-6, what happened to child marriage among women aged 20–24 (married before age 18)?',
      options: ['Fell from 23.3% (NFHS-5) to 20.1% overall (Rural 23.3% is double Urban 11.4%)', 'Fell from 26.8% to 15.2% overall', 'Rose from 23.3% to 25.0%', 'Fell to 11.4% nationally'],
      answer: 0,
      explanation: 'Child marriage among women (20–24) declined from 23.3% to 20.1%, though Rural (23.3%) remains double Urban (11.4%). Among men (25–29), marriage before 21 fell from 17.7% to 15.9%.',
      hook: 'Child marriage (women) = 23.3% → 20.1% (Rural 23.3% = 2× Urban 11.4%).'
    },
    {
      id: 'ch17_q7', cat: 'fertility_maternal', catLabel: 'Fertility & Maternal', page: 'p. 39', badge: 'BPSC Trap',
      text: 'Consider the following Family Planning findings from NFHS-6 (2023–24):\n1. Overall contraceptive use among married women (15–49) rose from 66.7% to 69.1%.\n2. Use of MODERN contraceptive methods fell from 56.4% to 52.7%.\n3. Female sterilisation is 36.5%, whereas male sterilisation is only 0.5%.\n\nWhich statements are correct?',
      options: ['1 and 3 only', '2 and 3 only', '1 and 2 only', '1, 2 and 3'],
      answer: 3,
      explanation: 'All three are exact NFHS-6 findings on p. 39! Notice the counterintuitive trap: overall contraception rose to 69.1%, yet MODERN method use dipped from 56.4% to 52.7% (unmet need fell from 9.4% to 8.5%).',
      hook: 'NFHS-6 Contraception: Total UP (69.1%) · Modern DOWN (52.7%) · Female sterilisation 36.5% vs Male 0.5%.'
    },
    {
      id: 'ch17_q8', cat: 'fertility_maternal', catLabel: 'Fertility & Maternal', page: 'p. 39', badge: 'BPSC Trap',
      text: 'In NFHS-6, institutional births rose from 88.6% to 90.6%, and C-section deliveries rose from 21.5% to 27.2%. What is the C-section rate in private hospitals vs. public hospitals?',
      options: ['Private: 54.1% | Public: 16.9%', 'Private: 47.4% | Public: 14.3%', 'Private: 38.2% | Public: 21.5%', 'Private: 61.9% | Public: 19.0%'],
      answer: 0,
      explanation: 'C-section deliveries jumped to 27.2% overall — very high in private hospitals (54.1%) compared to public hospitals (16.9%). Also note: institutional births in public facilities dipped from 61.9% to 58.6%.',
      hook: 'C-section = 27.2% total → Private 54.1% vs Public 16.9%.'
    },
    {
      id: 'ch17_q9', cat: 'fertility_maternal', catLabel: 'Fertility & Maternal', page: 'p. 39', badge: 'Numerical',
      text: 'According to NFHS-6, full immunisation coverage (12–23 months, based on vaccination card) and Rotavirus vaccination coverage increased to:',
      options: ['Full immunisation: 83.8% | Rotavirus: 36.4%', 'Full immunisation: 87.1% | Rotavirus: 85.4%', 'Full immunisation: 90.6% | Rotavirus: 78.0%', 'Full immunisation: 95.6% | Rotavirus: 85.4%'],
      answer: 1,
      explanation: 'Full immunisation rose from 83.8% to 87.1% (95.6% received most vaccines at public facilities), and Rotavirus coverage surged from 36.4% to 85.4%!',
      hook: 'NFHS-6 Vaccines: Full = 87.1% · Rotavirus = 36.4% → 85.4% · Public source = 95.6%.'
    },
    {
      id: 'ch17_q10', cat: 'nutrition_ncd', catLabel: 'Nutrition, NCDs & Social', page: 'p. 39', badge: 'BPSC Trap',
      text: 'Which of the following Child Malnutrition indicators in NFHS-6 (2023–24) showed the BIGGEST positive improvement compared to NFHS-5?',
      options: ['Stunting (height-for-age) — fell sharply from 35.5% to 29.3%', 'Wasting (weight-for-height) — fell from 19.3% to 19.0%', 'Underweight (weight-for-age) — fell from 32.1% to 31.8%', 'Exclusive breastfeeding (0–6 months) — fell from 63.7% to 55.8%'],
      answer: 0,
      explanation: 'Stunting dropped significantly from 35.5% to 29.3% (a major gain), while Wasting (19.0%) and Underweight (31.8%) stayed nearly flat. Note the warning sign: Exclusive breastfeeding up to 6 months fell from 63.7% to 55.8%!',
      hook: 'NFHS-6 Child Nutrition: Stunting BIG drop (35.5→29.3%) · Wasting 19.0% · Underweight 31.8% · Exclusive BF dropped (63.7→55.8%).'
    },
    {
      id: 'ch17_q11', cat: 'nutrition_ncd', catLabel: 'Nutrition, NCDs & Social', page: 'p. 39', badge: 'Numerical',
      text: 'In NFHS-6, breastfeeding within 1 hour of birth improved from 41.8% to 50.1%, while adequate diet for children aged 6–23 months reached:',
      options: ['11.0%', '15.3%', '29.3%', '37.8%'],
      answer: 1,
      explanation: 'Only 15.3% of children aged 6–23 months receive an adequate diet (up from 11.0% in NFHS-5).',
      hook: 'Adequate diet (6–23m) = 15.3% (up from 11.0%).'
    },
    {
      id: 'ch17_q12', cat: 'nutrition_ncd', catLabel: 'Nutrition, NCDs & Social', page: 'p. 39', badge: 'BPSC Trap',
      text: 'Regarding Adult Obesity (BMI ≥ 25.0) in NFHS-6 (2023–24), which figures are correct?',
      options: ['Women: 30.7% (Urban: 42.8%) | Men: 27.3%', 'Women: 24.0% | Men: 22.9%', 'Women: 19.7% | Men: 19.7%', 'Women: 17.8% | Men: 20.9%'],
      answer: 0,
      explanation: 'Obesity surged rapidly: Women rose from 24.0% to 30.7% (42.8% in urban areas!) and Men rose from 22.9% to 27.3%. (19.7% for both is Underweight BMI < 18.5; 17.8%/20.9% is high blood sugar).',
      hook: 'NFHS-6 Obesity: Women 30.7% (Urban 42.8%!) · Men 27.3%.'
    },
    {
      id: 'ch17_q13', cat: 'nutrition_ncd', catLabel: 'Nutrition, NCDs & Social', page: 'p. 39', badge: 'Numerical',
      text: 'In NFHS-6, what are the prevalence rates of Hypertension (high BP) and High/Very High Blood Sugar (Diabetes) among women and men?',
      options: ['Hypertension: Women 19.4%, Men 22.1% | Blood Sugar: Women 17.8%, Men 20.9%', 'Hypertension: Women 24.0%, Men 27.3% | Blood Sugar: Women 12.1%, Men 14.5%', 'Hypertension: Women 15.0%, Men 18.0% | Blood Sugar: Women 10.5%, Men 12.0%', 'Hypertension: Women 21.3%, Men 24.0% | Blood Sugar: Women 13.5%, Men 15.6%'],
      answer: 0,
      explanation: 'NFHS-6 NCDs: High/very high blood sugar — Women 17.8%, Men 20.9%; Hypertension — Women 19.4%, Men 22.1%.',
      hook: 'NFHS-6 NCDs: Diabetes 17.8% (W) / 20.9% (M) · BP 19.4% (W) / 22.1% (M).'
    },
    {
      id: 'ch17_q14', cat: 'nutrition_ncd', catLabel: 'Nutrition, NCDs & Social', page: 'p. 39', badge: 'Core Fact',
      text: 'Under Women\'s Empowerment in NFHS-6, women operating their own bank account rose from 78.6% to 89.0%, and spousal domestic violence (age 18–49) declined from 29.2% to:',
      options: ['25.4%', '22.3%', '18.8%', '15.9%'],
      answer: 1,
      explanation: 'Spousal domestic violence among women (18–49) dropped from 29.2% to 22.3%. Also: 89.0% participate in 3 key household decisions, 63.6% use own mobile phone, 79.2% (age 15–24) use hygienic menstrual methods, and 18.8% households have property in women\'s name.',
      hook: 'Empowerment: Own bank 89.0% · Own phone 63.6% · Domestic violence 29.2% → 22.3%.'
    },
    {
      id: 'ch17_q15', cat: 'nutrition_ncd', catLabel: 'Nutrition, NCDs & Social', page: 'p. 39', badge: 'Numerical',
      text: 'According to NFHS-6, what percentage of women and men consume Tobacco and Alcohol?',
      options: ['Tobacco: Women 8.4%, Men 36.3% | Alcohol: Women 1.1%, Men 18.9%', 'Tobacco: Women 8.9%, Men 38.0% | Alcohol: Women 1.3%, Men 22.4%', 'Tobacco: Women 5.2%, Men 28.5% | Alcohol: Women 0.8%, Men 15.0%', 'Tobacco: Women 10.1%, Men 41.2% | Alcohol: Women 2.0%, Men 24.5%'],
      answer: 0,
      explanation: 'NFHS-6: Tobacco use fell slightly to 8.4% (women, down from 8.9%) and 36.3% (men, down from 38.0%); Alcohol use is 1.1% (women) and 18.9% (men).',
      hook: 'Tobacco: 8.4% W / 36.3% M · Alcohol: 1.1% W / 18.9% M.'
    }
  ]
});
