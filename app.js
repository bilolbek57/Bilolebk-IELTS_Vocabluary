/* ============================================================
   LEXORA IELTS — Complete Application Logic
   ============================================================ */

'use strict';

// ─── State ────────────────────────────────────────────────
let currentUser = null;
let currentSection = 'dashboard';
let learnSession = { words: [], index: 0, knownIds: new Set(), reviewIds: new Set(), flipped: false };
let quizSession = { words: [], index: 0, type: '', correct: 0, wrong: 0, xp: 0, matchSelected: null };
let appSettings = { theme: 'dark', accent: 'blue', dailyGoal: 10, sound: true };

// ─── Vocabulary Data ───────────────────────────────────────
const VOCAB_DATA = {
  environment: [
    { id:'env1', word:'ecosystem', definition:'A biological community of interacting organisms and their physical environment.', uzbek:'ekotizim', example:'The coral reef ecosystem supports thousands of marine species.', difficulty:'intermediate' },
    { id:'env2', word:'biodiversity', definition:'The variety of plant and animal life in a particular habitat.', uzbek:'biologik xilma-xillik', example:'Tropical rainforests are renowned for their incredible biodiversity.', difficulty:'intermediate' },
    { id:'env3', word:'deforestation', definition:'The action of clearing a wide area of trees for agricultural or commercial use.', uzbek:'o\'rmonlarni kesish', example:'Widespread deforestation has destroyed wildlife habitats across the Amazon.', difficulty:'intermediate' },
    { id:'env4', word:'sustainability', definition:'The ability to be maintained at a certain rate or level without depleting natural resources.', uzbek:'barqarorlik', example:'The company adopted sustainability practices to reduce its carbon footprint.', difficulty:'beginner' },
    { id:'env5', word:'carbon footprint', definition:'The total greenhouse gas emissions caused by an individual, event, organisation, or product.', uzbek:'karbon izi', example:'Switching to public transport can significantly reduce your carbon footprint.', difficulty:'beginner' },
    { id:'env6', word:'greenhouse gas', definition:'A gas that contributes to the greenhouse effect by absorbing infrared radiation.', uzbek:'issiqxona gazi', example:'Carbon dioxide is the most prevalent greenhouse gas from human activities.', difficulty:'intermediate' },
    { id:'env7', word:'renewable energy', definition:'Energy from a source that is not depleted when used, such as wind or solar power.', uzbek:'qayta tiklanadigan energiya', example:'Investments in renewable energy have grown dramatically over the past decade.', difficulty:'beginner' },
    { id:'env8', word:'pollution', definition:'The presence of harmful or poisonous substances in the environment.', uzbek:'ifloslantirish', example:'Industrial pollution has contaminated the river, killing most of the fish.', difficulty:'beginner' },
    { id:'env9', word:'habitat destruction', definition:'The process by which natural habitat is rendered unable to support the species present.', uzbek:'yashash muhitini yo\'q qilish', example:'Habitat destruction is the leading cause of species extinction globally.', difficulty:'intermediate' },
    { id:'env10', word:'ozone depletion', definition:'The thinning of Earth\'s ozone layer caused by chemical reactions with pollutants.', uzbek:'ozon qatlamining yupqalashishi', example:'Ozone depletion leads to increased ultraviolet radiation reaching Earth\'s surface.', difficulty:'advanced' },
    { id:'env11', word:'climate change', definition:'Long-term shifts in global temperatures and weather patterns, largely driven by human activities.', uzbek:'iqlim o\'zgarishi', example:'Climate change is causing more frequent and severe weather events worldwide.', difficulty:'beginner' },
    { id:'env12', word:'conservation', definition:'The protection and preservation of natural environments and wildlife.', uzbek:'muhofaza qilish', example:'Conservation efforts have helped increase the tiger population in India.', difficulty:'beginner' },
    { id:'env13', word:'erosion', definition:'The gradual destruction or diminishment of something by natural forces such as water or wind.', uzbek:'eroziya', example:'Soil erosion is a major problem in areas affected by heavy rainfall and deforestation.', difficulty:'intermediate' },
    { id:'env14', word:'desertification', definition:'The process by which fertile land becomes desert due to drought or human deforestation.', uzbek:'cho\'llashish', example:'Desertification threatens the livelihoods of millions in sub-Saharan Africa.', difficulty:'advanced' },
    { id:'env15', word:'toxic waste', definition:'Material that is harmful to living organisms when introduced into the environment.', uzbek:'zaharli chiqindilar', example:'Improper disposal of toxic waste has led to serious health problems in surrounding communities.', difficulty:'intermediate' },
    { id:'env16', word:'permafrost', definition:'A thick layer of soil beneath the ground surface that remains frozen year-round.', uzbek:'doimiy muzlik', example:'Melting permafrost releases methane, further accelerating climate change.', difficulty:'advanced' },
    { id:'env17', word:'ecological footprint', definition:'A measure of the impact of human activities on the environment in terms of the amount of land required.', uzbek:'ekologik iz', example:'Countries with high ecological footprints consume far more resources than the Earth can replenish.', difficulty:'advanced' },
    { id:'env18', word:'acid rain', definition:'Rainfall made acidic by atmospheric pollution, causing damage to forests and aquatic life.', uzbek:'kislota yomg\'iri', example:'Acid rain has severely damaged forests and lakes in parts of Europe and North America.', difficulty:'intermediate' },
    { id:'env19', word:'landfill', definition:'A site for the disposal of waste materials by burial, often causing environmental concerns.', uzbek:'axlat polигони', example:'Reducing plastic use is essential to decrease the amount of waste sent to landfills.', difficulty:'beginner' },
    { id:'env20', word:'overfishing', definition:'Depleting fish stocks by fishing more than can be sustained by natural reproduction.', uzbek:'haddan tashqari baliq ovi', example:'Overfishing has caused the collapse of several important commercial fish populations.', difficulty:'intermediate' },
    { id:'env21', word:'biome', definition:'A large naturally occurring community of flora and fauna occupying a major habitat.', uzbek:'biom', example:'The tropical rainforest biome contains the greatest biodiversity on Earth.', difficulty:'intermediate' },
    { id:'env22', word:'endangered species', definition:'A species that is at risk of extinction due to a rapid decrease in population.', uzbek:'yo\'q bo\'lib ketish xavfi ostidagi tur', example:'The Amur leopard is one of the most endangered species in the world.', difficulty:'beginner' },
    { id:'env23', word:'wetlands', definition:'Land areas saturated with water that support unique ecosystems.', uzbek:'botqoq yerlar', example:'Wetlands serve as vital habitat for migratory birds and amphibians.', difficulty:'intermediate' },
    { id:'env24', word:'carbon sequestration', definition:'The process of capturing and storing atmospheric carbon dioxide.', uzbek:'karbon ushlash', example:'Forests contribute to carbon sequestration by absorbing CO₂ from the atmosphere.', difficulty:'advanced' },
    { id:'env25', word:'eutrophication', definition:'Excessive richness of nutrients in a lake or water body causing dense plant growth and oxygen depletion.', uzbek:'evtrofikatsiya', example:'Agricultural runoff causes eutrophication, which creates dead zones in rivers and lakes.', difficulty:'advanced' },
  ],
  education: [
    { id:'edu1', word:'curriculum', definition:'The subjects comprising a course of study in a school or college.', uzbek:'o\'quv dasturi', example:'The school revised its curriculum to include more STEM subjects.', difficulty:'intermediate' },
    { id:'edu2', word:'pedagogy', definition:'The method and practice of teaching, especially as an academic subject.', uzbek:'pedagogika', example:'Modern pedagogy emphasises student-centred learning over rote memorisation.', difficulty:'advanced' },
    { id:'edu3', word:'literacy', definition:'The ability to read and write; competence or knowledge in a specified area.', uzbek:'savodxonlik', example:'Improving literacy rates is essential for economic development.', difficulty:'beginner' },
    { id:'edu4', word:'academic achievement', definition:'The outcome of education — the extent to which a student has attained their educational goals.', uzbek:'akademik yutuq', example:'Academic achievement is influenced by both individual ability and social factors.', difficulty:'intermediate' },
    { id:'edu5', word:'tuition', definition:'Teaching or instruction, especially of small groups; also refers to fees charged for education.', uzbek:'ta\'lim haqi', example:'University tuition fees have increased significantly over the last two decades.', difficulty:'beginner' },
    { id:'edu6', word:'scholarship', definition:'A grant or payment made to support a student\'s education, awarded on merit or need.', uzbek:'stipendiya', example:'She received a full scholarship to study medicine at Oxford University.', difficulty:'beginner' },
    { id:'edu7', word:'critical thinking', definition:'The objective analysis and evaluation of an issue in order to form a judgement.', uzbek:'tanqidiy fikrlash', example:'Critical thinking skills are essential for success in higher education.', difficulty:'intermediate' },
    { id:'edu8', word:'vocational training', definition:'Education designed to provide technical skills and knowledge for a specific occupation.', uzbek:'kasbiy ta\'lim', example:'Vocational training programmes help young people enter the workforce quickly.', difficulty:'intermediate' },
    { id:'edu9', word:'assessment', definition:'The evaluation or estimation of the nature, quality, or ability of someone or something.', uzbek:'baholash', example:'Continuous assessment is considered more effective than a single final exam.', difficulty:'intermediate' },
    { id:'edu10', word:'autonomy', definition:'The right or condition of self-government; freedom to act independently.', uzbek:'avtonomiya', example:'Students need autonomy in their learning to develop intrinsic motivation.', difficulty:'intermediate' },
    { id:'edu11', word:'enrolment', definition:'The action of officially registering as a member of an institution or on a course.', uzbek:'yozilish', example:'University enrolment rates have risen sharply in developing countries.', difficulty:'beginner' },
    { id:'edu12', word:'extracurricular', definition:'Relating to activities that are not part of the official school curriculum.', uzbek:'dasturdan tashqari', example:'Extracurricular activities help students develop social skills and leadership.', difficulty:'intermediate' },
    { id:'edu13', word:'inclusive education', definition:'An approach where students with and without disabilities learn together in the same classes.', uzbek:'inkluziv ta\'lim', example:'Inclusive education requires adequate resources and trained teachers.', difficulty:'advanced' },
    { id:'edu14', word:'standardised testing', definition:'A test that is administered and scored in a consistent manner across all test takers.', uzbek:'standartlashtirilgan test', example:'Critics argue that standardised testing does not reflect students\' true abilities.', difficulty:'intermediate' },
    { id:'edu15', word:'graduate', definition:'A person who has successfully completed a course of study or training.', uzbek:'bitiruvchi', example:'Graduates from top universities often have better job prospects.', difficulty:'beginner' },
    { id:'edu16', word:'dissertation', definition:'A long essay on a particular subject, written as a requirement for a university degree.', uzbek:'dissertatsiya', example:'She spent two years researching her doctoral dissertation on climate policy.', difficulty:'advanced' },
    { id:'edu17', word:'plagiarism', definition:'The practice of taking someone else\'s work and passing it off as one\'s own.', uzbek:'plagiatlik', example:'Plagiarism is a serious academic offence that can lead to expulsion.', difficulty:'intermediate' },
    { id:'edu18', word:'rote learning', definition:'Learning by repetition and memorisation without true understanding.', uzbek:'mexanik yod olish', example:'Rote learning may help pass exams but fails to develop deep understanding.', difficulty:'intermediate' },
    { id:'edu19', word:'e-learning', definition:'Learning conducted via electronic media, typically on the internet.', uzbek:'elektron ta\'lim', example:'The pandemic accelerated the adoption of e-learning across the world.', difficulty:'beginner' },
    { id:'edu20', word:'mentor', definition:'An experienced person who advises and guides a less experienced one.', uzbek:'mentor', example:'Having a mentor can significantly help young professionals develop their careers.', difficulty:'beginner' },
    { id:'edu21', word:'aptitude', definition:'A natural ability or talent for doing something.', uzbek:'qobiliyat', example:'The test measures students\' aptitude for mathematical reasoning.', difficulty:'intermediate' },
    { id:'edu22', word:'compulsory education', definition:'Education required by law up to a certain age.', uzbek:'majburiy ta\'lim', example:'Most countries have enacted laws making compulsory education mandatory until age 16.', difficulty:'intermediate' },
    { id:'edu23', word:'postgraduate', definition:'A student who has already completed their first degree and is pursuing further study.', uzbek:'magistratura', example:'She enrolled in a postgraduate programme in international relations.', difficulty:'beginner' },
    { id:'edu24', word:'numeracy', definition:'The ability to understand and work with numbers.', uzbek:'hisob savodxonligi', example:'Strong numeracy skills are increasingly important in data-driven workplaces.', difficulty:'intermediate' },
    { id:'edu25', word:'peer learning', definition:'An educational practice where students interact with each other to attain educational goals.', uzbek:'tengdoshdan o\'rganish', example:'Peer learning encourages collaboration and deepens understanding.', difficulty:'intermediate' },
  ],
  technology: [
    { id:'tec1', word:'algorithm', definition:'A process or set of rules followed by a computer to solve a problem.', uzbek:'algoritm', example:'The search engine uses a complex algorithm to rank web pages.', difficulty:'intermediate' },
    { id:'tec2', word:'artificial intelligence', definition:'The simulation of human intelligence processes by computer systems.', uzbek:'sun\'iy intellekt', example:'Artificial intelligence is transforming industries from healthcare to finance.', difficulty:'beginner' },
    { id:'tec3', word:'automation', definition:'The use of technology to perform tasks with minimal human assistance.', uzbek:'avtomatlashtirish', example:'Automation has increased factory productivity but also displaced some workers.', difficulty:'intermediate' },
    { id:'tec4', word:'bandwidth', definition:'A range of frequencies within a given band, used in data transmission.', uzbek:'kenglik', example:'Streaming high-definition video requires significant bandwidth.', difficulty:'intermediate' },
    { id:'tec5', word:'cybersecurity', definition:'The practice of protecting systems and networks from digital attacks.', uzbek:'kibxavfsizlik', example:'Cybersecurity threats are growing as more businesses move online.', difficulty:'intermediate' },
    { id:'tec6', word:'data mining', definition:'The process of discovering patterns in large data sets using statistical methods.', uzbek:'ma\'lumotlarni qazib olish', example:'Companies use data mining to understand customer behaviour and predict trends.', difficulty:'advanced' },
    { id:'tec7', word:'encryption', definition:'The process of converting information into a secure format to prevent unauthorised access.', uzbek:'shifrlash', example:'End-to-end encryption ensures that only the sender and receiver can read messages.', difficulty:'intermediate' },
    { id:'tec8', word:'innovation', definition:'The introduction of new ideas, methods, or technologies.', uzbek:'innovatsiya', example:'Silicon Valley is renowned as a hub of technological innovation.', difficulty:'beginner' },
    { id:'tec9', word:'machine learning', definition:'A type of AI that enables systems to learn from data without being explicitly programmed.', uzbek:'mashina o\'rganishi', example:'Machine learning models are used to detect fraud in financial transactions.', difficulty:'advanced' },
    { id:'tec10', word:'nanotechnology', definition:'The manipulation of matter on an atomic and molecular scale.', uzbek:'nanotexnologiya', example:'Nanotechnology has promising applications in drug delivery and cancer treatment.', difficulty:'advanced' },
    { id:'tec11', word:'virtual reality', definition:'A simulated experience that employs 3D near-eye displays to give the user an immersive experience.', uzbek:'virtual haqiqat', example:'Virtual reality is being used to train surgeons without risking patient safety.', difficulty:'beginner' },
    { id:'tec12', word:'blockchain', definition:'A decentralised digital ledger that records transactions across many computers securely.', uzbek:'blokcheyn', example:'Blockchain technology is the foundation of cryptocurrency transactions.', difficulty:'advanced' },
    { id:'tec13', word:'cloud computing', definition:'The delivery of computing services over the internet on a pay-as-you-go basis.', uzbek:'bulutli hisoblash', example:'Cloud computing allows businesses to scale their IT infrastructure efficiently.', difficulty:'intermediate' },
    { id:'tec14', word:'digital divide', definition:'The gap between those who have access to computers and the internet and those who do not.', uzbek:'raqamli bo\'linish', example:'The digital divide is a significant barrier to equal education in developing countries.', difficulty:'intermediate' },
    { id:'tec15', word:'Internet of Things', definition:'A network of physical devices embedded with sensors that can connect and exchange data.', uzbek:'narsalar interneti', example:'Smart home devices are a common example of Internet of Things technology.', difficulty:'intermediate' },
    { id:'tec16', word:'semiconductor', definition:'A substance with electrical conductivity between a conductor and an insulator.', uzbek:'yarimo\'tkazgich', example:'The global semiconductor shortage has disrupted car and electronics manufacturing.', difficulty:'advanced' },
    { id:'tec17', word:'obsolete', definition:'No longer produced or used; out of date.', uzbek:'eskirgan', example:'The old software became obsolete when the company upgraded its systems.', difficulty:'beginner' },
    { id:'tec18', word:'disruptive technology', definition:'An innovation that significantly alters the way consumers, industries, or businesses operate.', uzbek:'inqilobiy texnologiya', example:'Smartphones were a disruptive technology that transformed communication.', difficulty:'advanced' },
    { id:'tec19', word:'prototype', definition:'An early sample or model built to test a concept or process.', uzbek:'prototip', example:'Engineers built a prototype of the electric vehicle before mass production.', difficulty:'intermediate' },
    { id:'tec20', word:'scalability', definition:'The capacity to be easily expanded or upgraded on demand.', uzbek:'kengaytiriluvchi', example:'Scalability is a critical factor when choosing a software platform for a growing business.', difficulty:'advanced' },
    { id:'tec21', word:'5G', definition:'The fifth generation of mobile network technology, offering faster speeds.', uzbek:'5G', example:'5G technology will enable faster data transmission and support smart cities.', difficulty:'beginner' },
    { id:'tec22', word:'augmented reality', definition:'Technology that superimposes digital information onto the user\'s view of the real world.', uzbek:'kengaytirilgan haqiqat', example:'Augmented reality apps allow furniture retailers to show how items look in your home.', difficulty:'intermediate' },
    { id:'tec23', word:'open source', definition:'Software for which the original source code is made freely available and may be modified.', uzbek:'ochiq manba', example:'Many governments now require open source software to improve transparency.', difficulty:'intermediate' },
    { id:'tec24', word:'digital literacy', definition:'The ability to use information and communication technologies effectively.', uzbek:'raqamli savodxonlik', example:'Digital literacy has become an essential skill in the modern workforce.', difficulty:'beginner' },
    { id:'tec25', word:'quantum computing', definition:'A type of computing that uses quantum mechanical phenomena to solve problems exponentially faster.', uzbek:'kvant hisoblash', example:'Quantum computing may eventually break current encryption methods.', difficulty:'advanced' },
  ],
  health: [
    { id:'hea1', word:'pandemic', definition:'An outbreak of a disease that occurs over a wide geographic area and typically affects a significant proportion of the population.', uzbek:'pandemiya', example:'The COVID-19 pandemic disrupted healthcare systems around the world.', difficulty:'beginner' },
    { id:'hea2', word:'chronic disease', definition:'A condition that persists for a long time, often for the rest of the person\'s life.', uzbek:'surunkali kasallik', example:'Chronic diseases such as diabetes require ongoing management and lifestyle changes.', difficulty:'intermediate' },
    { id:'hea3', word:'immunity', definition:'The ability of an organism to resist a particular infection or toxin.', uzbek:'immunitet', example:'Natural immunity develops after recovering from an infectious disease.', difficulty:'beginner' },
    { id:'hea4', word:'vaccination', definition:'The administration of a vaccine to stimulate the immune system to fight disease.', uzbek:'vaksinatsiya', example:'Mass vaccination campaigns have eradicated smallpox globally.', difficulty:'beginner' },
    { id:'hea5', word:'epidemic', definition:'A widespread occurrence of an infectious disease in a community at a particular time.', uzbek:'epidemiya', example:'The cholera epidemic swept through the coastal cities after the flood.', difficulty:'intermediate' },
    { id:'hea6', word:'malnutrition', definition:'Lack of proper nutrition, caused by not having enough food or not eating the right foods.', uzbek:'to\'yib ovqatlanmaslik', example:'Malnutrition in early childhood can cause permanent developmental problems.', difficulty:'intermediate' },
    { id:'hea7', word:'mental health', definition:'A person\'s condition with regard to their psychological and emotional well-being.', uzbek:'ruhiy salomatlik', example:'Employers are increasingly recognising the importance of mental health in the workplace.', difficulty:'beginner' },
    { id:'hea8', word:'mortality rate', definition:'The number of deaths in a given time or place; the ratio of deaths to the population.', uzbek:'o\'lim darajasi', example:'Improvements in sanitation have dramatically reduced the infant mortality rate.', difficulty:'intermediate' },
    { id:'hea9', word:'antibiotic resistance', definition:'The ability of bacteria to withstand the effects of antibiotics.', uzbek:'antibiotiklarga chidamlilik', example:'Antibiotic resistance is one of the biggest global threats to public health.', difficulty:'advanced' },
    { id:'hea10', word:'sedentary lifestyle', definition:'A type of lifestyle with little or no physical activity.', uzbek:'harakatsiz hayot tarzi', example:'A sedentary lifestyle significantly increases the risk of obesity and heart disease.', difficulty:'intermediate' },
    { id:'hea11', word:'obesity', definition:'The condition of being very overweight, with a high BMI that poses health risks.', uzbek:'semirish', example:'Childhood obesity rates have tripled in many developed countries since the 1970s.', difficulty:'beginner' },
    { id:'hea12', word:'sanitation', definition:'Conditions relating to public health, especially the provision of clean drinking water and adequate sewage disposal.', uzbek:'sanitariya', example:'Poor sanitation causes thousands of preventable deaths in developing nations daily.', difficulty:'intermediate' },
    { id:'hea13', word:'holistic health', definition:'An approach to wellness that considers the whole person — body, mind, and spirit.', uzbek:'yaxlit salomatlik', example:'Holistic health practices combine conventional medicine with nutrition and stress management.', difficulty:'advanced' },
    { id:'hea14', word:'epidemiology', definition:'The branch of medicine dealing with the incidence and distribution of diseases.', uzbek:'epidemiologiya', example:'Epidemiology studies helped trace the spread of the infection to a single source.', difficulty:'advanced' },
    { id:'hea15', word:'pathogen', definition:'A bacterium, virus, or other microorganism that can cause disease.', uzbek:'patogen', example:'Pathogens can enter the body through contaminated food or infected individuals.', difficulty:'advanced' },
    { id:'hea16', word:'preventive medicine', definition:'Medical practice and research oriented to preventing disease rather than curing it.', uzbek:'profilaktik tibbiyot', example:'Preventive medicine includes regular screenings, vaccinations, and healthy lifestyle advice.', difficulty:'intermediate' },
    { id:'hea17', word:'life expectancy', definition:'The average period a person may expect to live.', uzbek:'o\'rtacha umr ko\'rish', example:'Life expectancy has increased significantly over the last century due to advances in medicine.', difficulty:'beginner' },
    { id:'hea18', word:'quarantine', definition:'The isolation of a person or animal who may have been exposed to infectious disease.', uzbek:'karantin', example:'Passengers who tested positive were placed in quarantine for ten days.', difficulty:'beginner' },
    { id:'hea19', word:'addiction', definition:'The fact or condition of being dependent on a substance or activity.', uzbek:'qaramlik', example:'Nicotine addiction is one of the hardest to overcome due to withdrawal symptoms.', difficulty:'intermediate' },
    { id:'hea20', word:'inflammation', definition:'A localised physical condition in which part of the body becomes reddened and swollen as a reaction to injury.', uzbek:'yallig\'lanish', example:'Chronic inflammation is linked to heart disease, diabetes, and certain cancers.', difficulty:'intermediate' },
    { id:'hea21', word:'diagnosis', definition:'The identification of the nature of an illness or problem by examination of the symptoms.', uzbek:'tashxis', example:'Early diagnosis of cancer greatly improves the chances of successful treatment.', difficulty:'beginner' },
    { id:'hea22', word:'genome', definition:'The complete set of genes or genetic material present in a cell or organism.', uzbek:'genom', example:'Mapping the human genome has opened new avenues for personalised medicine.', difficulty:'advanced' },
    { id:'hea23', word:'placebo', definition:'A harmless substance with no therapeutic effect used as a control in clinical trials.', uzbek:'platsebo', example:'The placebo effect shows that belief alone can influence physical health outcomes.', difficulty:'advanced' },
    { id:'hea24', word:'telemedicine', definition:'The remote diagnosis and treatment of patients using telecommunications technology.', uzbek:'teletibbiyot', example:'Telemedicine became widely adopted during the pandemic to reduce in-person visits.', difficulty:'intermediate' },
    { id:'hea25', word:'Well-being', definition:'The state of being comfortable, healthy, or happy.', uzbek:'farovonlik', example:'Workplace well-being programmes can increase productivity and reduce absenteeism.', difficulty:'beginner' },
  ],
  science: [
    { id:'sci1', word:'hypothesis', definition:'A supposition or proposed explanation made on the basis of limited evidence as a starting point for investigation.', uzbek:'gipoteza', example:'The scientist proposed a hypothesis that sunlight affects plant growth rates.', difficulty:'intermediate' },
    { id:'sci2', word:'empirical', definition:'Based on, concerned with, or verifiable by observation or experience rather than theory.', uzbek:'empirik', example:'The study\'s conclusions were based on empirical evidence gathered over five years.', difficulty:'advanced' },
    { id:'sci3', word:'quantum mechanics', definition:'A fundamental theory in physics describing the physical properties of nature at the scale of atoms.', uzbek:'kvant mexanikasi', example:'Quantum mechanics is essential for understanding the behaviour of subatomic particles.', difficulty:'advanced' },
    { id:'sci4', word:'evolution', definition:'The process by which species change over time through variation and natural selection.', uzbek:'evolyutsiya', example:'Charles Darwin\'s theory of evolution revolutionised our understanding of life on Earth.', difficulty:'beginner' },
    { id:'sci5', word:'photosynthesis', definition:'The process by which green plants use sunlight to synthesise nutrients from carbon dioxide and water.', uzbek:'fotosintez', example:'Photosynthesis is essential to life on Earth as it produces oxygen and organic matter.', difficulty:'intermediate' },
    { id:'sci6', word:'atomic structure', definition:'The arrangement of electrons, protons, and neutrons within an atom.', uzbek:'atom tuzilishi', example:'Understanding atomic structure is fundamental to chemistry and materials science.', difficulty:'advanced' },
    { id:'sci7', word:'experiment', definition:'A scientific procedure undertaken to make a discovery, test a hypothesis, or demonstrate a known fact.', uzbek:'tajriba', example:'The controlled experiment showed that the new drug reduced tumour growth by 40%.', difficulty:'beginner' },
    { id:'sci8', word:'peer review', definition:'The evaluation of scientific, academic, or professional work by others working in the same field.', uzbek:'tengdoshlar sharhi', example:'Research is only considered credible after it passes the peer review process.', difficulty:'intermediate' },
    { id:'sci9', word:'DNA', definition:'Deoxyribonucleic acid; the molecule carrying the genetic instructions for all living organisms.', uzbek:'DNK', example:'Scientists can now edit DNA using the CRISPR technique to remove genetic diseases.', difficulty:'beginner' },
    { id:'sci10', word:'catalyst', definition:'A substance that increases the rate of a chemical reaction without being consumed.', uzbek:'katalizator', example:'Enzymes act as biological catalysts in the human digestive system.', difficulty:'intermediate' },
    { id:'sci11', word:'relativity', definition:'Einstein\'s theory that space, time, and gravity are all interrelated.', uzbek:'nisbiylik', example:'The theory of relativity predicts that time moves slower near massive objects.', difficulty:'advanced' },
    { id:'sci12', word:'biodegradable', definition:'Capable of being decomposed by bacteria or other living organisms.', uzbek:'biologik parchalanuvchi', example:'The company replaced plastic packaging with biodegradable materials made from corn starch.', difficulty:'intermediate' },
    { id:'sci13', word:'variable', definition:'An element, feature, or factor that is liable to vary or change in a scientific experiment.', uzbek:'o\'zgaruvchi', example:'The researchers controlled all variables except room temperature in the experiment.', difficulty:'beginner' },
    { id:'sci14', word:'fusion', definition:'The process of joining two atomic nuclei to release energy; also, the combination of elements.', uzbek:'sintez', example:'Nuclear fusion powers the sun and could one day provide clean, limitless energy.', difficulty:'advanced' },
    { id:'sci15', word:'stem cells', definition:'Undifferentiated cells capable of developing into specialised cells in the body.', uzbek:'ildiz hujayralar', example:'Stem cell research offers hope for curing degenerative diseases like Parkinson\'s.', difficulty:'advanced' },
    { id:'sci16', word:'molecule', definition:'A group of atoms bonded together representing the smallest fundamental unit of a compound.', uzbek:'molekula', example:'A water molecule consists of two hydrogen atoms and one oxygen atom.', difficulty:'beginner' },
    { id:'sci17', word:'gravitational pull', definition:'The force of attraction exerted by the Earth or another celestial body on objects.', uzbek:'tortishish kuchi', example:'The gravitational pull of the moon causes ocean tides on Earth.', difficulty:'intermediate' },
    { id:'sci18', word:'polymers', definition:'Large molecules made up of repeating chains of smaller molecular units called monomers.', uzbek:'polimerlar', example:'Plastics are synthetic polymers used in a vast range of products.', difficulty:'advanced' },
    { id:'sci19', word:'combustion', definition:'The process of burning, in which a substance reacts with oxygen to give heat and light.', uzbek:'yonish', example:'The combustion of fossil fuels releases carbon dioxide into the atmosphere.', difficulty:'intermediate' },
    { id:'sci20', word:'isotope', definition:'Each of two or more forms of the same element that have the same number of protons but different neutrons.', uzbek:'izotop', example:'Carbon isotopes are used in radiocarbon dating to determine the age of ancient materials.', difficulty:'advanced' },
    { id:'sci21', word:'seismology', definition:'The branch of science concerned with earthquakes and the study of the Earth\'s vibrations.', uzbek:'seysmologiya', example:'Seismology has allowed scientists to map the interior structure of the Earth.', difficulty:'advanced' },
    { id:'sci22', word:'osmosis', definition:'The movement of water through a semi-permeable membrane from a less to a more concentrated solution.', uzbek:'osmoz', example:'Osmosis is a key process by which plant roots absorb water from the soil.', difficulty:'intermediate' },
    { id:'sci23', word:'velocity', definition:'The speed of something in a given direction.', uzbek:'tezlik', example:'The rocket reached a velocity sufficient to escape Earth\'s gravitational pull.', difficulty:'beginner' },
    { id:'sci24', word:'magnetism', definition:'A physical phenomenon produced by the motion of electric charges, resulting in attractive and repulsive forces.', uzbek:'magnit', example:'Magnetism is used in MRI machines to create detailed images of the body\'s interior.', difficulty:'intermediate' },
    { id:'sci25', word:'geothermal', definition:'Relating to or produced by the internal heat of the Earth.', uzbek:'geotermik', example:'Iceland uses geothermal energy to provide heating for most of its homes.', difficulty:'intermediate' },
  ],
  business: [
    { id:'bus1', word:'revenue', definition:'Income generated from normal business operations.', uzbek:'daromad', example:'The company\'s annual revenue exceeded $10 billion for the first time.', difficulty:'beginner' },
    { id:'bus2', word:'entrepreneur', definition:'A person who starts and runs a business, taking on financial risks.', uzbek:'tadbirkor', example:'The young entrepreneur launched three successful startups before the age of 30.', difficulty:'beginner' },
    { id:'bus3', word:'stakeholder', definition:'A person or organisation with an interest in or concern about a business.', uzbek:'manfaatdor tomon', example:'All stakeholders were consulted before the merger was finalised.', difficulty:'intermediate' },
    { id:'bus4', word:'market share', definition:'The portion of a market controlled by a particular company or product.', uzbek:'bozor ulushi', example:'The tech giant increased its market share by acquiring two smaller rivals.', difficulty:'intermediate' },
    { id:'bus5', word:'globalisation', definition:'The process by which businesses or organisations develop international influence or operations.', uzbek:'globalizatsiya', example:'Globalisation has both created opportunities and led to concerns about inequality.', difficulty:'intermediate' },
    { id:'bus6', word:'profit margin', definition:'The percentage of revenue remaining after all expenses have been deducted.', uzbek:'foyda marjasi', example:'The restaurant improved its profit margin by reducing food waste.', difficulty:'intermediate' },
    { id:'bus7', word:'supply chain', definition:'The network of all individuals, organisations, and resources involved in creating and selling a product.', uzbek:'ta\'minot zanjiri', example:'The pandemic exposed weaknesses in global supply chains.', difficulty:'intermediate' },
    { id:'bus8', word:'monopoly', definition:'The exclusive possession or control of the supply of a commodity or service.', uzbek:'monopoliya', example:'The government broke up the monopoly to encourage fair competition.', difficulty:'intermediate' },
    { id:'bus9', word:'inflation', definition:'A general increase in prices and fall in the purchasing value of money.', uzbek:'inflyatsiya', example:'High inflation erodes the purchasing power of ordinary workers.', difficulty:'beginner' },
    { id:'bus10', word:'venture capital', definition:'Financing provided by investors to startup companies with high growth potential.', uzbek:'venchur kapital', example:'The startup secured $5 million in venture capital to develop its software.', difficulty:'advanced' },
    { id:'bus11', word:'merger', definition:'The combination of two or more companies into a single, unified entity.', uzbek:'qo\'shilish', example:'The merger of the two banks created the country\'s largest financial institution.', difficulty:'intermediate' },
    { id:'bus12', word:'outsourcing', definition:'The practice of contracting work out to an external organisation.', uzbek:'autsorsing', example:'Many companies outsource their customer service operations to reduce costs.', difficulty:'intermediate' },
    { id:'bus13', word:'brand loyalty', definition:'The tendency of consumers to continue purchasing from the same brand repeatedly.', uzbek:'brend sadoqati', example:'Apple\'s brand loyalty is considered one of the strongest in the technology industry.', difficulty:'intermediate' },
    { id:'bus14', word:'fiscal policy', definition:'Government policy regarding taxation and spending to influence the economy.', uzbek:'fiskal siyosat', example:'The government adopted an expansionary fiscal policy to stimulate economic growth.', difficulty:'advanced' },
    { id:'bus15', word:'gross domestic product', definition:'The total value of goods and services produced in a country in a given year.', uzbek:'yalpi ichki mahsulot', example:'The country\'s GDP grew by 4% despite the challenging global economic environment.', difficulty:'intermediate' },
    { id:'bus16', word:'depreciation', definition:'The reduction in the value of an asset over time.', uzbek:'amortizatsiya', example:'The machinery\'s depreciation was factored into the company\'s annual accounts.', difficulty:'advanced' },
    { id:'bus17', word:'dividend', definition:'A sum of money paid regularly by a company to its shareholders from profits.', uzbek:'dividend', example:'Investors were pleased when the board announced a higher dividend payment.', difficulty:'intermediate' },
    { id:'bus18', word:'e-commerce', definition:'Commercial transactions conducted electronically on the internet.', uzbek:'elektron tijorat', example:'E-commerce sales have surged, challenging traditional brick-and-mortar retailers.', difficulty:'beginner' },
    { id:'bus19', word:'corporate social responsibility', definition:'A business approach that contributes to sustainable development through economic, social, and environmental benefits.', uzbek:'korporativ ijtimoiy mas\'uliyat', example:'Corporate social responsibility programmes build public trust and employee engagement.', difficulty:'advanced' },
    { id:'bus20', word:'competitive advantage', definition:'A condition that puts a company in a favourable position over competitors.', uzbek:'raqobat ustunligi', example:'Strong branding gives the company a significant competitive advantage in the luxury market.', difficulty:'intermediate' },
    { id:'bus21', word:'asset', definition:'A resource with economic value owned by a company or individual.', uzbek:'aktiv', example:'The company\'s most valuable asset is its large portfolio of patents.', difficulty:'beginner' },
    { id:'bus22', word:'liability', definition:'A company\'s financial debts or obligations that arise during business operations.', uzbek:'majburiyat', example:'The lawsuit represents a significant liability for the pharmaceutical company.', difficulty:'intermediate' },
    { id:'bus23', word:'niche market', definition:'A small, specialised segment of the market.', uzbek:'tor bozor', example:'The company identified a profitable niche market for luxury pet accessories.', difficulty:'intermediate' },
    { id:'bus24', word:'recession', definition:'A period of temporary economic decline during which trade and industrial activity are reduced.', uzbek:'retsessiya', example:'The recession led to widespread job losses and business closures.', difficulty:'beginner' },
    { id:'bus25', word:'marketing strategy', definition:'A business\'s overall plan for reaching its target audience and converting them into customers.', uzbek:'marketing strategiyasi', example:'Their digital marketing strategy focused on social media and influencer partnerships.', difficulty:'intermediate' },
  ],
  travel: [
    { id:'tra1', word:'itinerary', definition:'A planned route or journey, or the documentation describing it.', uzbek:'sayohat rejasi', example:'The travel agent prepared a detailed itinerary for the two-week European tour.', difficulty:'intermediate' },
    { id:'tra2', word:'indigenous', definition:'Originating or occurring naturally in a particular place; native.', uzbek:'mahalliy', example:'The tour guide introduced visitors to the indigenous customs of the local tribe.', difficulty:'advanced' },
    { id:'tra3', word:'nomadic', definition:'Living a lifestyle of moving from place to place rather than settling permanently.', uzbek:'ko\'chmanchi', example:'Nomadic communities in Central Asia have herded animals across the steppes for centuries.', difficulty:'intermediate' },
    { id:'tra4', word:'ecotourism', definition:'Tourism directed towards natural environments, intended to support conservation efforts.', uzbek:'ekoturizm', example:'Ecotourism in Costa Rica helps fund rainforest conservation.', difficulty:'intermediate' },
    { id:'tra5', word:'visa', definition:'An official authorisation permitting entry, transit, or residence in a country.', uzbek:'viza', example:'Travellers from many countries require a visa to enter the United States.', difficulty:'beginner' },
    { id:'tra6', word:'backpacking', definition:'Travelling with minimal luggage, typically on a budget and staying in hostels.', uzbek:'xurjunli sayohat', example:'Many students go backpacking across Southeast Asia during summer holidays.', difficulty:'beginner' },
    { id:'tra7', word:'cultural exchange', definition:'The sharing of ideas, customs, and arts between people of different backgrounds.', uzbek:'madaniy almashув', example:'The student exchange programme fostered cultural exchange between the two nations.', difficulty:'beginner' },
    { id:'tra8', word:'tourist attraction', definition:'A place of interest that visitors travel to see for its natural or cultural significance.', uzbek:'turistik diqqatga sazovor joy', example:'The Eiffel Tower is Paris\'s most famous tourist attraction.', difficulty:'beginner' },
    { id:'tra9', word:'expatriate', definition:'A person residing temporarily or permanently in a country other than their native country.', uzbek:'chet elda yashovchi', example:'Expatriates often form communities abroad to maintain their cultural identity.', difficulty:'advanced' },
    { id:'tra10', word:'heritage site', definition:'A location recognised as having special cultural, historical, or natural significance.', uzbek:'meros joyi', example:'The Great Wall of China is a UNESCO World Heritage Site.', difficulty:'intermediate' },
    { id:'tra11', word:'transit', definition:'The carrying of passengers through a place during travel; also, a brief stop at an airport.', uzbek:'tranzit', example:'The travellers had a six-hour transit in Dubai before their connecting flight.', difficulty:'beginner' },
    { id:'tra12', word:'destination', definition:'The place to which someone is travelling or a product being sent.', uzbek:'maqsad', example:'Japan has become one of the world\'s most popular travel destinations.', difficulty:'beginner' },
    { id:'tra13', word:'accommodation', definition:'A room, group of rooms, or building for lodging travellers.', uzbek:'turar joy', example:'Budget accommodation can be found near most major tourist attractions.', difficulty:'beginner' },
    { id:'tra14', word:'sustainable tourism', definition:'Tourism that takes full account of its current and future economic, social, and environmental impacts.', uzbek:'barqaror turizm', example:'Sustainable tourism aims to protect local cultures and natural environments.', difficulty:'intermediate' },
    { id:'tra15', word:'cruise', definition:'A holiday taken on a large ship calling at several ports.', uzbek:'kruiz', example:'The luxury cruise visited six Caribbean islands in ten days.', difficulty:'beginner' },
    { id:'tra16', word:'passport', definition:'An official government-issued document that identifies the holder and permits them to travel abroad.', uzbek:'pasport', example:'You must carry your passport when crossing international borders.', difficulty:'beginner' },
    { id:'tra17', word:'jet lag', definition:'A temporary disruption to the body\'s normal sleep and metabolic rhythms after crossing time zones.', uzbek:'vaqt mintaqasi ushlanishi', example:'She suffered from severe jet lag after flying from London to Sydney.', difficulty:'intermediate' },
    { id:'tra18', word:'pilgrimage', definition:'A journey to a sacred place as an act of religious devotion.', uzbek:'ziyorat', example:'Millions of Muslims travel to Mecca each year on pilgrimage.', difficulty:'intermediate' },
    { id:'tra19', word:'migration', definition:'The movement of people from one place to another, especially to find work or better living conditions.', uzbek:'migratsiya', example:'Economic migration has shaped the cultural landscape of many European cities.', difficulty:'intermediate' },
    { id:'tra20', word:'customs declaration', definition:'A formal document declaring goods brought into a country, subject to duties and regulations.', uzbek:'bojxona deklaratsiyasi', example:'Travellers must complete a customs declaration before entering some countries.', difficulty:'intermediate' },
    { id:'tra21', word:'archipelago', definition:'A group of islands clustered together in a body of water.', uzbek:'arxipelag', example:'The Philippines is an archipelago comprising more than 7,000 islands.', difficulty:'advanced' },
    { id:'tra22', word:'charter flight', definition:'A non-scheduled flight, usually booked for a specific group or purpose.', uzbek:'charter parvoz', example:'The sports team booked a charter flight to the international tournament.', difficulty:'intermediate' },
    { id:'tra23', word:'currency exchange', definition:'The conversion of one country\'s currency into another at an agreed rate.', uzbek:'valyuta ayirboshlash', example:'Travellers should compare currency exchange rates before converting money.', difficulty:'beginner' },
    { id:'tra24', word:'embassy', definition:'The official residence or offices of an ambassador in a foreign country.', uzbek:'elchixona', example:'Citizens should register with their country\'s embassy when staying abroad long-term.', difficulty:'beginner' },
    { id:'tra25', word:'overbooking', definition:'The practice of selling more tickets or reservations than there are available seats or rooms.', uzbek:'haddan ko\'p bron qilish', example:'Overbooking by the airline meant some passengers were denied boarding.', difficulty:'advanced' },
  ],
  society: [
    { id:'soc1', word:'demographics', definition:'Statistical data relating to the population and particular groups within it.', uzbek:'demografiya', example:'Demographics show that urban areas are ageing faster than rural communities.', difficulty:'intermediate' },
    { id:'soc2', word:'inequality', definition:'Difference in status, wealth, or opportunity between people within a society.', uzbek:'tengsizlik', example:'Income inequality is increasing in many developed nations.', difficulty:'beginner' },
    { id:'soc3', word:'governance', definition:'The system or manner in which an organisation, city, or country is controlled.', uzbek:'boshqaruv', example:'Good governance is essential for sustainable economic development.', difficulty:'intermediate' },
    { id:'soc4', word:'urbanisation', definition:'The process by which a large number of people move from rural to urban areas.', uzbek:'urbanizatsiya', example:'Rapid urbanisation has led to the growth of megacities across Asia and Africa.', difficulty:'intermediate' },
    { id:'soc5', word:'social mobility', definition:'The ability of individuals to move up or down the social scale within a society.', uzbek:'ijtimoiy harakatchanlik', example:'Education is often regarded as the key driver of social mobility.', difficulty:'intermediate' },
    { id:'soc6', word:'civil society', definition:'Society considered as a community of citizens living together, distinct from the state.', uzbek:'fuqarolik jamiyati', example:'Civil society organisations play a key role in holding governments accountable.', difficulty:'advanced' },
    { id:'soc7', word:'discrimination', definition:'The unjust treatment of different categories of people on grounds of race, age, sex, or disability.', uzbek:'kamsitish', example:'Laws against discrimination protect workers from unfair treatment in the workplace.', difficulty:'beginner' },
    { id:'soc8', word:'poverty', definition:'The state of being extremely poor, lacking basic necessities.', uzbek:'qashshoqlik', example:'Absolute poverty means lacking the means to meet basic survival needs.', difficulty:'beginner' },
    { id:'soc9', word:'welfare state', definition:'A system whereby the government undertakes to protect the health and social well-being of citizens.', uzbek:'ijtimoiy davlat', example:'Sweden\'s welfare state provides universal healthcare and generous unemployment benefits.', difficulty:'advanced' },
    { id:'soc10', word:'immigration policy', definition:'A government\'s rules and regulations governing who may enter and reside in the country.', uzbek:'immigratsiya siyosati', example:'Strict immigration policy has sparked debate about human rights obligations.', difficulty:'intermediate' },
    { id:'soc11', word:'gender equality', definition:'Equal rights, responsibilities, and opportunities for people of all genders.', uzbek:'gender tengligi', example:'Promoting gender equality in the workplace requires transparent pay policies.', difficulty:'beginner' },
    { id:'soc12', word:'social cohesion', definition:'The bonds that bring members of a society together in a shared sense of belonging.', uzbek:'ijtimoiy uyushqoqlik', example:'Social cohesion is strengthened when communities share common values and goals.', difficulty:'advanced' },
    { id:'soc13', word:'corruption', definition:'Dishonest or fraudulent conduct by those in power, typically involving bribery.', uzbek:'korrupsiya', example:'Corruption undermines public trust in government institutions.', difficulty:'beginner' },
    { id:'soc14', word:'referendum', definition:'A general vote by the electorate on a single political question.', uzbek:'referendum', example:'The country held a referendum on whether to leave the trading bloc.', difficulty:'intermediate' },
    { id:'soc15', word:'homelessness', definition:'The condition of lacking a fixed, regular, and adequate place to sleep.', uzbek:'uysizlik', example:'Rising rents have contributed to increasing homelessness in major cities.', difficulty:'beginner' },
    { id:'soc16', word:'civic engagement', definition:'Individual and collective actions designed to identify and address issues of public concern.', uzbek:'fuqarolik ishtiroki', example:'High civic engagement leads to stronger democracies and better public services.', difficulty:'advanced' },
    { id:'soc17', word:'austerity', definition:'Difficult economic conditions caused by government spending cuts or tax increases.', uzbek:'qattiqqo\'llik', example:'Austerity measures led to widespread protests and a fall in public services.', difficulty:'advanced' },
    { id:'soc18', word:'census', definition:'An official count or survey of a population, with details of sex, age, occupation, etc.', uzbek:'aholini ro\'yxatga olish', example:'The government conducts a national census every ten years to plan public services.', difficulty:'intermediate' },
    { id:'soc19', word:'segregation', definition:'The action of setting someone or something apart from others, especially on racial grounds.', uzbek:'segregatsiya', example:'Racial segregation was legally ended in the United States during the Civil Rights Movement.', difficulty:'intermediate' },
    { id:'soc20', word:'philanthropy', definition:'The desire to promote the welfare of others, expressed especially by the donation of money.', uzbek:'filantropiya', example:'The billionaire\'s philanthropy has funded schools and hospitals in developing countries.', difficulty:'advanced' },
    { id:'soc21', word:'democracy', definition:'A system of government by the whole population through elected representatives.', uzbek:'demokratiya', example:'Freedom of the press is considered a cornerstone of democracy.', difficulty:'beginner' },
    { id:'soc22', word:'caste system', definition:'A social structure in which classes are determined by hereditary status.', uzbek:'kasta tizimi', example:'Efforts to dismantle the caste system continue in many parts of South Asia.', difficulty:'intermediate' },
    { id:'soc23', word:'human rights', definition:'Rights regarded as belonging fundamentally to all people, regardless of nationality or status.', uzbek:'inson huquqlari', example:'The treaty obliges signatories to protect the human rights of all citizens.', difficulty:'beginner' },
    { id:'soc24', word:'refugee', definition:'A person who has been forced to leave their country to escape war, persecution, or natural disaster.', uzbek:'qochqin', example:'Millions of refugees crossed the border seeking safety and shelter.', difficulty:'beginner' },
    { id:'soc25', word:'meritocracy', definition:'A society in which people are promoted or rewarded based on their ability and achievements.', uzbek:'meritokratiya', example:'Many argue that a true meritocracy remains impossible due to systemic inequality.', difficulty:'advanced' },
  ],
  culture: [
    { id:'cul1', word:'heritage', definition:'Valued traditions, culture, and property inherited from the past.', uzbek:'meros', example:'The country takes great pride in its rich cultural heritage.', difficulty:'beginner' },
    { id:'cul2', word:'tradition', definition:'The transmission of customs or beliefs from generation to generation.', uzbek:'an\'ana', example:'The festival revives an ancient tradition dating back thousands of years.', difficulty:'beginner' },
    { id:'cul3', word:'diaspora', definition:'A scattered population whose origin lies in a separate geographic location.', uzbek:'diaspora', example:'The Irish diaspora maintained strong cultural ties with their homeland across generations.', difficulty:'advanced' },
    { id:'cul4', word:'multiculturalism', definition:'The presence of several distinct cultural or ethnic groups within a society.', uzbek:'ko\'p madaniyatlilik', example:'Canada embraces multiculturalism as a core part of its national identity.', difficulty:'intermediate' },
    { id:'cul5', word:'oral tradition', definition:'A form of cultural transmission where customs, knowledge, and stories are passed orally.', uzbek:'og\'zaki an\'ana', example:'Many indigenous peoples preserve their history through an oral tradition of storytelling.', difficulty:'intermediate' },
    { id:'cul6', word:'globalisation of culture', definition:'The spread of cultural elements across the world through communication and exchange.', uzbek:'madaniyat globallashuvi', example:'The globalisation of culture has led to concerns about the loss of local traditions.', difficulty:'advanced' },
    { id:'cul7', word:'folklore', definition:'The traditional beliefs, customs, and stories of a community passed through generations.', uzbek:'folklor', example:'Folklore from the region includes stories of magical creatures guarding ancient forests.', difficulty:'intermediate' },
    { id:'cul8', word:'assimilation', definition:'The process by which a person or group adopts the culture and customs of another group.', uzbek:'assimilyatsiya', example:'Immigrants often face pressure to assimilate into the dominant culture of their new country.', difficulty:'advanced' },
    { id:'cul9', word:'ritual', definition:'A religious or solemn ceremony consisting of a series of actions performed in a set order.', uzbek:'marosim', example:'The coming-of-age ritual marks the transition from childhood to adulthood.', difficulty:'intermediate' },
    { id:'cul10', word:'indigenous culture', definition:'The traditional customs and practices of the original inhabitants of a land.', uzbek:'mahalliy madaniyat', example:'Efforts to preserve indigenous culture include language revitalisation programmes.', difficulty:'intermediate' },
    { id:'cul11', word:'aesthetics', definition:'A set of principles concerned with the nature of beauty and artistic taste.', uzbek:'estetika', example:'Japanese aesthetics emphasise simplicity and harmony with nature.', difficulty:'advanced' },
    { id:'cul12', word:'iconography', definition:'The visual images and symbols used in a work of art to convey meaning.', uzbek:'ikonografiya', example:'The iconography of the painting reflects medieval Christian beliefs.', difficulty:'advanced' },
    { id:'cul13', word:'taboo', definition:'A social or religious custom prohibiting or forbidding discussion of a particular practice.', uzbek:'tabu', example:'In many cultures, discussing death openly remains a social taboo.', difficulty:'intermediate' },
    { id:'cul14', word:'vernacular', definition:'The language or dialect spoken by the ordinary people of a country or region.', uzbek:'xalq tili', example:'The writer used the local vernacular to make her characters feel authentic.', difficulty:'advanced' },
    { id:'cul15', word:'pillar of society', definition:'A person or institution regarded as central to the continuity of society.', uzbek:'jamiyat ustuni', example:'Libraries are considered pillars of society for preserving knowledge and culture.', difficulty:'intermediate' },
    { id:'cul16', word:'etiquette', definition:'The customary code of polite behaviour in society or among members of a group.', uzbek:'etiket', example:'Business etiquette varies significantly between Japanese and American cultures.', difficulty:'intermediate' },
    { id:'cul17', word:'stereotype', definition:'A widely held but fixed and oversimplified image of a type of person or thing.', uzbek:'stereotip', example:'Media representations often reinforce cultural stereotypes rather than challenge them.', difficulty:'beginner' },
    { id:'cul18', word:'art movement', definition:'A tendency or style in art with a specific philosophy shared by a group of artists.', uzbek:'san\'at harakati', example:'Impressionism was an art movement that revolutionised Western painting in the 19th century.', difficulty:'intermediate' },
    { id:'cul19', word:'cultural relativism', definition:'The principle that a person\'s beliefs and activities should be understood by others in terms of that person\'s culture.', uzbek:'madaniy nisbiylik', example:'Cultural relativism encourages us to evaluate practices within their own cultural context.', difficulty:'advanced' },
    { id:'cul20', word:'anthropology', definition:'The study of human societies, cultures, and their development.', uzbek:'antropologiya', example:'Anthropology helps us understand the diversity of human behaviour and social organisation.', difficulty:'advanced' },
    { id:'cul21', word:'mythology', definition:'A collection of myths belonging to a particular religious or cultural tradition.', uzbek:'mifologiya', example:'Greek mythology has influenced art and literature throughout Western civilisation.', difficulty:'intermediate' },
    { id:'cul22', word:'cuisine', definition:'A style or method of cooking, especially as characteristic of a particular country or region.', uzbek:'oshpazlik', example:'French cuisine is renowned worldwide for its sophistication and technique.', difficulty:'beginner' },
    { id:'cul23', word:'linguistic diversity', definition:'The variety of natural languages spoken across the world.', uzbek:'lingvistik xilma-xillik', example:'Linguistic diversity is threatened as smaller languages become extinct each year.', difficulty:'advanced' },
    { id:'cul24', word:'carnival', definition:'A period of public revelry involving processions, music, and dancing, often preceding Lent.', uzbek:'karnaval', example:'The Rio Carnival is the world\'s largest, attracting millions of visitors annually.', difficulty:'beginner' },
    { id:'cul25', word:'patronage', definition:'The support given by a patron to an artist, writer, or musician, often financially.', uzbek:'homiylik', example:'During the Renaissance, the Catholic Church\'s patronage funded the greatest artworks of the era.', difficulty:'advanced' },
  ],
  nature: [
    { id:'nat1', word:'habitat', definition:'The natural home or environment of an animal, plant, or other organism.', uzbek:'yashash muhiti', example:'The panda\'s natural habitat is the bamboo forests of central China.', difficulty:'beginner' },
    { id:'nat2', word:'fauna', definition:'The animals of a particular region, habitat, or geological period.', uzbek:'fauna', example:'The Amazon rainforest is home to the most diverse fauna on the planet.', difficulty:'intermediate' },
    { id:'nat3', word:'flora', definition:'The plants of a particular region, habitat, or geological period.', uzbek:'flora', example:'The Mediterranean flora is adapted to dry summers and mild, wet winters.', difficulty:'intermediate' },
    { id:'nat4', word:'precipitation', definition:'Rain, snow, sleet, or hail that falls to the ground.', uzbek:'yog\'ingarchilik', example:'The Amazon receives more than 2,000 mm of precipitation per year.', difficulty:'intermediate' },
    { id:'nat5', word:'glacier', definition:'A slowly moving mass of ice formed by accumulation of compacted snow.', uzbek:'muzlik', example:'Climate change is causing glaciers worldwide to retreat at an alarming rate.', difficulty:'intermediate' },
    { id:'nat6', word:'tectonic plates', definition:'The massive segments of Earth\'s crust that move slowly over time, causing earthquakes and volcanoes.', uzbek:'tektonik plitalar', example:'The movement of tectonic plates is responsible for the formation of mountain ranges.', difficulty:'advanced' },
    { id:'nat7', word:'biodiversity hotspot', definition:'A biogeographic region with a significant reservoir of biodiversity under threat.', uzbek:'biologik xilma-xillik markazlari', example:'The Philippines is one of the world\'s most important biodiversity hotspots.', difficulty:'advanced' },
    { id:'nat8', word:'watershed', definition:'An area of land that drains all the water to a common point.', uzbek:'suv havzasi', example:'Deforestation can severely disrupt a watershed, causing flooding and erosion.', difficulty:'intermediate' },
    { id:'nat9', word:'photosynthesis', definition:'The process by which plants use sunlight, water, and CO₂ to produce food.', uzbek:'fotosintez', example:'Algae performing photosynthesis in the ocean produce a significant amount of Earth\'s oxygen.', difficulty:'intermediate' },
    { id:'nat10', word:'predator', definition:'An animal that naturally preys on others.', uzbek:'yirtqich', example:'Wolves are apex predators that help regulate prey populations in their ecosystem.', difficulty:'beginner' },
    { id:'nat11', word:'sediment', definition:'Matter that settles to the bottom of a liquid; geological material deposited by water or wind.', uzbek:'cho\'kindi', example:'River sediment deposits create fertile floodplains that support agriculture.', difficulty:'intermediate' },
    { id:'nat12', word:'monsoon', definition:'A seasonal prevailing wind in the region of South and Southeast Asia, bringing heavy rains.', uzbek:'musson', example:'The monsoon season is critical for agriculture across South Asia.', difficulty:'intermediate' },
    { id:'nat13', word:'estuary', definition:'The tidal mouth of a large river, where it meets the sea.', uzbek:'daryo og\'zi', example:'Estuaries are vital breeding grounds for fish and migratory birds.', difficulty:'advanced' },
    { id:'nat14', word:'canopy', definition:'The uppermost branches of the trees in a forest, forming a more or less continuous layer.', uzbek:'daraxt soyaboni', example:'The forest canopy blocks most sunlight from reaching the forest floor.', difficulty:'intermediate' },
    { id:'nat15', word:'dormant', definition:'In a sleeping or resting state; temporarily inactive.', uzbek:'uyqudagi', example:'The volcano has been dormant for over 100 years but could erupt again.', difficulty:'intermediate' },
    { id:'nat16', word:'aquifer', definition:'A body of permeable rock that can contain or transmit groundwater.', uzbek:'suv qatlami', example:'Over-extraction from the aquifer has caused land subsidence in the region.', difficulty:'advanced' },
    { id:'nat17', word:'tundra', definition:'A vast, flat, treeless Arctic region where the subsoil is permanently frozen.', uzbek:'tundra', example:'The Siberian tundra stores enormous amounts of carbon in its permafrost.', difficulty:'intermediate' },
    { id:'nat18', word:'savanna', definition:'A grassy plain in tropical and subtropical regions, with few trees.', uzbek:'savanna', example:'The African savanna supports large herds of elephants, zebras, and wildebeest.', difficulty:'intermediate' },
    { id:'nat19', word:'spawn', definition:'(Of fish) to deposit eggs; also, to cause to multiply or grow.', uzbek:'tuxum qo\'ymoq', example:'Salmon return to the river where they were born to spawn.', difficulty:'intermediate' },
    { id:'nat20', word:'migration (animal)', definition:'The seasonal movement of animals from one region to another.', uzbek:'hayvon migratsiyasi', example:'The wildebeest migration in East Africa is the world\'s largest land animal movement.', difficulty:'beginner' },
    { id:'nat21', word:'defoliation', definition:'The removal of leaves from a tree, bush, or other plant.', uzbek:'barglarni to\'kish', example:'Acid rain causes defoliation of forests across Europe and North America.', difficulty:'advanced' },
    { id:'nat22', word:'nocturnal', definition:'Done, occurring, or active at night.', uzbek:'tungi', example:'Bats are nocturnal creatures that use echolocation to hunt insects.', difficulty:'intermediate' },
    { id:'nat23', word:'biosphere', definition:'The regions of the surface, atmosphere, and hydrosphere occupied by living organisms.', uzbek:'biosfera', example:'Human activity is profoundly changing the biosphere in ways that are difficult to reverse.', difficulty:'advanced' },
    { id:'nat24', word:'coral reef', definition:'A ridge of rock in the sea, formed by the growth and compaction of coral.', uzbek:'marjon rifi', example:'The Great Barrier Reef is the world\'s largest coral reef system.', difficulty:'beginner' },
    { id:'nat25', word:'symbiosis', definition:'Interaction between two different organisms living in close physical association, typically to the advantage of both.', uzbek:'simbioz', example:'The relationship between clownfish and anemones is a classic example of symbiosis.', difficulty:'advanced' },
  ],
};

const CATEGORY_META = {
  environment: { icon: '🌿', color: '#10B981', desc: 'Climate, ecology, and conservation' },
  education:   { icon: '📚', color: '#3B82F6', desc: 'Learning, schools, and academic life' },
  technology:  { icon: '💻', color: '#8B5CF6', desc: 'Innovation, computing, and digital world' },
  health:      { icon: '🏥', color: '#EF4444', desc: 'Medicine, wellness, and public health' },
  science:     { icon: '🔬', color: '#06B6D4', desc: 'Research, experiments, and discovery' },
  business:    { icon: '💼', color: '#F59E0B', desc: 'Economics, trade, and enterprise' },
  travel:      { icon: '✈️', color: '#EC4899', desc: 'Tourism, migration, and exploration' },
  society:     { icon: '🏛️', color: '#6366F1', desc: 'Social structures, politics, and rights' },
  culture:     { icon: '🎭', color: '#F97316', desc: 'Arts, heritage, and traditions' },
  nature:      { icon: '🌲', color: '#84CC16', desc: 'Wildlife, geography, and the natural world' },
};

// ─── Helpers ───────────────────────────────────────────────
const ls = {
  get: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  del: (k) => localStorage.removeItem(k),
};

function getAllWords() {
  const builtIn = Object.values(VOCAB_DATA).flat();
  const custom = ls.get('lexora_custom_words') || [];
  return [...builtIn, ...custom];
}

function getUserProgress() {
  if (!currentUser) return {};
  return ls.get(`lexora_progress_${currentUser.id}`) || {};
}

function saveUserProgress(prog) {
  if (!currentUser) return;
  ls.set(`lexora_progress_${currentUser.id}`, prog);
}

function getProgress(wordId) {
  const prog = getUserProgress();
  return prog[wordId] || { learned: false, difficult: false, favorite: false, reviews: 0 };
}

function setProgress(wordId, key, val) {
  const prog = getUserProgress();
  if (!prog[wordId]) prog[wordId] = { learned: false, difficult: false, favorite: false, reviews: 0 };
  prog[wordId][key] = val;
  saveUserProgress(prog);
}

function getUserData() {
  if (!currentUser) return {};
  return ls.get(`lexora_user_data_${currentUser.id}`) || { xp: 0, level: 1, streak: 0, lastActive: null, dailyCount: 0, dailyDate: null, activity: [], weeklyData: [0,0,0,0,0,0,0], heatmap: {} };
}

function saveUserData(data) {
  if (!currentUser) return;
  ls.set(`lexora_user_data_${currentUser.id}`, data);
}

function addXP(amount) {
  const data = getUserData();
  data.xp = (data.xp || 0) + amount;
  const newLevel = Math.floor(data.xp / 200) + 1;
  const leveledUp = newLevel > (data.level || 1);
  data.level = newLevel;
  data.weeklyData = data.weeklyData || [0,0,0,0,0,0,0];
  const dayIdx = new Date().getDay();
  data.weeklyData[dayIdx] = (data.weeklyData[dayIdx] || 0) + 1;
  const today = new Date().toISOString().slice(0,10);
  data.heatmap = data.heatmap || {};
  data.heatmap[today] = (data.heatmap[today] || 0) + amount;
  saveUserData(data);
  if (leveledUp) { showToast(`🎉 Level Up! You reached Level ${newLevel}!`, 'success'); triggerConfetti(); }
  updateUIAfterProgress();
  return amount;
}

function addActivity(text) {
  const data = getUserData();
  data.activity = data.activity || [];
  data.activity.unshift({ text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
  if (data.activity.length > 20) data.activity = data.activity.slice(0, 20);
  saveUserData(data);
}

function updateDailyCount() {
  const data = getUserData();
  const today = new Date().toISOString().slice(0, 10);
  if (data.dailyDate !== today) { data.dailyCount = 0; data.dailyDate = today; }
  data.dailyCount = (data.dailyCount || 0) + 1;
  if (data.lastActive !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    data.streak = data.lastActive === yesterday ? (data.streak || 0) + 1 : 1;
    data.lastActive = today;
  }
  saveUserData(data);
}

function getInitials(name) {
  return name ? name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase() : 'U';
}

// ─── Auth ──────────────────────────────────────────────────
function getUsers() { return ls.get('lexora_users') || []; }
function saveUsers(users) { ls.set('lexora_users', users); }
function getSession() { return ls.get('lexora_session'); }
function saveSession(user) { ls.set('lexora_session', user); }
function clearSession() { ls.del('lexora_session'); }

function showAuthPage(page) {
  document.querySelectorAll('.auth-page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if (target) target.classList.add('active');
  clearErrors();
}

function clearErrors() {
  document.querySelectorAll('.form-error, .form-success').forEach(el => {
    el.classList.add('hidden'); el.textContent = '';
  });
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.classList.remove('hidden'); }
}

function showSuccess(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.classList.remove('hidden'); }
}

function handleLogin(e) {
  e.preventDefault();
  const identifier = document.getElementById('login-identifier').value.trim();
  const password = document.getElementById('login-password').value;
  const remember = document.getElementById('remember-me').checked;
  const users = getUsers();
  const user = users.find(u => (u.username === identifier || u.email === identifier) && u.password === hashPassword(password));
  if (!user) { showError('login-error', 'Invalid username/email or password.'); return; }
  currentUser = user;
  if (remember) saveSession(user);
  enterApp();
}

function handleRegister(e) {
  e.preventDefault();
  const username = document.getElementById('reg-username').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const confirm = document.getElementById('reg-confirm').value;
  if (password !== confirm) { showError('register-error', 'Passwords do not match.'); return; }
  if (password.length < 6) { showError('register-error', 'Password must be at least 6 characters.'); return; }
  const users = getUsers();
  if (users.find(u => u.username === username)) { showError('register-error', 'Username already taken.'); return; }
  if (users.find(u => u.email === email)) { showError('register-error', 'Email already registered.'); return; }
  const newUser = { id: Date.now().toString(), username, email, password: hashPassword(password), createdAt: new Date().toISOString() };
  users.push(newUser);
  saveUsers(users);
  currentUser = newUser;
  saveSession(newUser);
  enterApp();
  showToast('🎉 Welcome to Bilolbek IELTS!', 'success');
}

function handleForgot(e) {
  e.preventDefault();
  const email = document.getElementById('forgot-email').value.trim();
  const users = getUsers();
  const user = users.find(u => u.email === email);
  if (!user) { showError('forgot-error', 'No account found with this email.'); return; }
  const newPassword = 'lexora' + Math.floor(1000 + Math.random() * 9000);
  user.password = hashPassword(newPassword);
  saveUsers(users);
  showSuccess('forgot-msg', `Password reset! Your temporary password is: ${newPassword}`);
}

function handleLogout() {
  clearSession();
  currentUser = null;
  document.getElementById('app-wrapper').classList.add('hidden');
  document.getElementById('auth-wrapper').classList.remove('hidden');
  showAuthPage('welcome');
}

function hashPassword(pw) {
  let hash = 0;
  for (let i = 0; i < pw.length; i++) hash = ((hash << 5) - hash) + pw.charCodeAt(i);
  return (hash >>> 0).toString(16);
}

function demoLogin() {
  let users = getUsers();
  let demo = users.find(u => u.username === 'demo');
  if (!demo) {
    demo = { id: 'demo_user', username: 'demo', email: 'demo@bilolbek.app', password: hashPassword('demo123'), createdAt: new Date().toISOString() };
    users.push(demo);
    saveUsers(users);
  }
  currentUser = demo;
  saveSession(demo);
  enterApp();
  showToast('Welcome to the demo account!', 'info');
}

// ─── App Entry ─────────────────────────────────────────────
function enterApp() {
  document.getElementById('auth-wrapper').classList.add('hidden');
  document.getElementById('app-wrapper').classList.remove('hidden');
  loadSettings();
  updateSidebarUser();
  renderDashboard();
  renderCategoriesGrid();
  renderCustomWords();
  renderAchievements();
  navigate('dashboard');
}

function togglePassword(inputId, btn) {
  const inp = document.getElementById(inputId);
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

function updatePasswordStrength(val) {
  const fill = document.getElementById('strength-fill');
  const label = document.getElementById('strength-label');
  if (!fill || !label) return;
  let score = 0;
  if (val.length >= 6) score++;
  if (val.length >= 10) score++;
  if (/[A-Z]/.test(val) && /[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  fill.className = 'strength-fill s' + score;
  label.textContent = score === 0 ? 'Too short' : labels[score - 1];
}

// ─── Navigation ────────────────────────────────────────────
function navigate(section) {
  currentSection = section;
  document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const el = document.getElementById(`section-${section}`);
  if (el) el.classList.add('active');
  const nav = document.querySelector(`.nav-item[data-section="${section}"]`);
  if (nav) nav.classList.add('active');
  const titles = { dashboard:'Dashboard', library:'Vocabulary Library', learn:'Learn Mode', quiz:'Quiz Mode', addwords:'Manage Words', search:'Search & Filter', stats:'Statistics', achievements:'Achievements', settings:'Settings' };
  const tt = document.getElementById('topbar-title');
  if (tt) tt.textContent = titles[section] || section;
  if (section === 'dashboard') renderDashboard();
  if (section === 'stats') renderStats();
  if (section === 'achievements') renderAchievements();
  if (section === 'search') performSearch();
  if (section === 'settings') renderSettings();
  if (section === 'learn') updateLearnCounts();
  if (window.innerWidth <= 768) closeSidebar();
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sidebar.classList.contains('open')) {
    closeSidebar();
  } else {
    sidebar.classList.add('open');
    overlay.classList.remove('hidden');
  }
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.add('hidden');
}

// ─── UI Updates ────────────────────────────────────────────
function updateSidebarUser() {
  if (!currentUser) return;
  const data = getUserData();
  const initials = getInitials(currentUser.username);
  document.getElementById('sidebar-avatar').textContent = initials;
  document.getElementById('topbar-avatar').textContent = initials;
  document.getElementById('sidebar-username').textContent = currentUser.username;
  document.getElementById('sidebar-level').textContent = `Level ${data.level || 1} · ${data.xp || 0} XP`;
  document.getElementById('sidebar-streak').textContent = data.streak || 0;
  document.getElementById('topbar-xp').textContent = `${data.xp || 0} XP`;
}

function updateUIAfterProgress() {
  updateSidebarUser();
  if (currentSection === 'dashboard') renderDashboard();
}

// ─── Dashboard ─────────────────────────────────────────────
function renderDashboard() {
  const data = getUserData();
  const prog = getUserProgress();
  const allWords = getAllWords();
  const learnedCount = Object.values(prog).filter(p => p.learned).length;
  const totalWords = allWords.length;
  const pct = totalWords > 0 ? Math.round((learnedCount / totalWords) * 100) : 0;

  const hr = new Date().getHours();
  const greeting = hr < 12 ? 'Good Morning! 👋' : hr < 17 ? 'Good Afternoon! ☀️' : 'Good Evening! 🌙';
  document.getElementById('hero-greeting').textContent = greeting;
  document.getElementById('hero-name').textContent = `Welcome back, ${currentUser?.username || 'Learner'}`;

  document.getElementById('stat-learned').textContent = learnedCount;
  document.getElementById('stat-streak').textContent = data.streak || 0;
  document.getElementById('stat-xp').textContent = data.xp || 0;
  document.getElementById('stat-level').textContent = data.level || 1;

  const ring = document.getElementById('dash-progress-ring');
  if (ring) {
    const circumference = 2 * Math.PI * 50;
    ring.style.strokeDashoffset = circumference - (pct / 100) * circumference;
    ring.style.strokeDasharray = circumference;
  }
  document.getElementById('dash-progress-pct').textContent = pct + '%';

  const goal = parseInt(appSettings.dailyGoal || 10);
  const today = new Date().toISOString().slice(0,10);
  const dailyCount = data.dailyDate === today ? (data.dailyCount || 0) : 0;
  const goalPct = Math.min((dailyCount / goal) * 100, 100);
  document.getElementById('daily-goal-badge').textContent = `${dailyCount}/${goal}`;
  document.getElementById('daily-goal-bar').style.width = goalPct + '%';
  document.getElementById('daily-goal-sub').textContent = dailyCount >= goal ? '🎉 Daily goal completed!' : `Learn ${goal - dailyCount} more words to reach your goal`;

  const actList = document.getElementById('activity-list');
  if (actList) {
    const acts = data.activity || [];
    actList.innerHTML = acts.length === 0
      ? '<p class="empty-state">No activity yet. Start learning!</p>'
      : acts.slice(0, 5).map(a => `<div class="activity-item"><span class="activity-dot"></span><span>${a.text}</span><span style="margin-left:auto;font-size:0.75rem;color:var(--text-dim)">${a.time}</span></div>`).join('');
  }

  const catGrid = document.getElementById('dash-categories');
  if (catGrid) {
    catGrid.innerHTML = Object.keys(CATEGORY_META).map(cat => {
      const words = VOCAB_DATA[cat] || [];
      const learned = words.filter(w => (prog[w.id] || {}).learned).length;
      const meta = CATEGORY_META[cat];
      return `<div class="cat-quick-item" onclick="navigate('library')">
        <span class="cat-quick-name">${meta.icon} ${cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
        <span class="cat-quick-count">${learned}/${words.length}</span>
      </div>`;
    }).join('');
  }
}

// ─── Library ───────────────────────────────────────────────
function renderCategoriesGrid() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;
  const prog = getUserProgress();
  grid.innerHTML = Object.entries(CATEGORY_META).map(([cat, meta]) => {
    const words = VOCAB_DATA[cat] || [];
    const learned = words.filter(w => (prog[w.id] || {}).learned).length;
    const pct = words.length > 0 ? Math.round((learned / words.length) * 100) : 0;
    return `<div class="category-card" onclick="openCategory('${cat}')" style="border-color: ${meta.color}22;">
      <div class="cat-icon">${meta.icon}</div>
      <h3 class="cat-name">${cat.charAt(0).toUpperCase() + cat.slice(1)}</h3>
      <p class="cat-desc">${meta.desc}</p>
      <div class="cat-meta">
        <span class="cat-count">${words.length} words</span>
        <div class="cat-progress-bar"><div class="cat-progress-fill" style="width:${pct}%;background:${meta.color}"></div></div>
        <span class="cat-pct" style="color:${meta.color}">${pct}%</span>
      </div>
    </div>`;
  }).join('');
}

function openCategory(cat) {
  document.getElementById('library-home').classList.add('hidden');
  document.getElementById('library-words').classList.remove('hidden');
  const meta = CATEGORY_META[cat];
  document.getElementById('words-cat-title').textContent = `${meta.icon} ${cat.charAt(0).toUpperCase() + cat.slice(1)}`;
  document.getElementById('words-cat-count').textContent = `${(VOCAB_DATA[cat] || []).length} words`;
  document.getElementById('word-filter-input').value = '';
  document.getElementById('word-difficulty-filter').value = '';
  document.getElementById('word-filter-input').dataset.cat = cat;
  renderWordGrid(VOCAB_DATA[cat] || []);
}

function showLibraryHome() {
  document.getElementById('library-home').classList.remove('hidden');
  document.getElementById('library-words').classList.add('hidden');
}

function filterWords(val) {
  const cat = document.getElementById('word-filter-input').dataset.cat;
  const search = (val || document.getElementById('word-filter-input').value || '').toLowerCase();
  const diff = document.getElementById('word-difficulty-filter').value;
  let words = VOCAB_DATA[cat] || [];
  if (search) words = words.filter(w => w.word.toLowerCase().includes(search) || w.definition.toLowerCase().includes(search));
  if (diff) words = words.filter(w => w.difficulty === diff);
  renderWordGrid(words);
}

function renderWordGrid(words) {
  const grid = document.getElementById('words-grid');
  if (!grid) return;
  const prog = getUserProgress();
  grid.innerHTML = words.map(w => {
    const p = prog[w.id] || {};
    return `<div class="word-card ${p.learned ? 'learned' : ''} ${p.difficult ? 'difficult' : ''}">
      <div class="word-header">
        <h3 class="word-title">${w.word}</h3>
        <div class="word-actions-sm">
          <button class="word-action-btn ${p.favorite ? 'active-fav' : ''}" onclick="toggleWordState('${w.id}','favorite',this)" title="Favorite">
            <svg viewBox="0 0 24 24" fill="${p.favorite ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </button>
          <button class="word-action-btn ${p.difficult ? 'active-diff' : ''}" onclick="toggleWordState('${w.id}','difficult',this)" title="Mark Difficult">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </button>
          <button class="word-action-btn ${p.learned ? 'active-learn' : ''}" onclick="toggleWordState('${w.id}','learned',this)" title="Mark Learned">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
          </button>
        </div>
      </div>
      <p class="word-definition">${w.definition}</p>
      ${w.uzbek ? `<p class="word-uzbek">🇺🇿 ${w.uzbek}</p>` : ''}
      ${w.example ? `<p class="word-example">"${w.example}"</p>` : ''}
      <div class="word-footer">
        <span class="difficulty-badge diff-${w.difficulty}">${w.difficulty}</span>
        <div class="status-badges">
          ${p.learned ? '<span class="status-dot learned" title="Learned"></span>' : ''}
          ${p.difficult ? '<span class="status-dot difficult" title="Difficult"></span>' : ''}
          ${p.favorite ? '<span class="status-dot favorite" title="Favorite"></span>' : ''}
        </div>
      </div>
    </div>`;
  }).join('') || '<p class="empty-state">No words found.</p>';
}

function toggleWordState(wordId, key, btn) {
  const p = getProgress(wordId);
  const newVal = !p[key];
  setProgress(wordId, key, newVal);
  if (key === 'learned' && newVal) {
    addXP(10); updateDailyCount();
    addActivity(`Learned: ${getAllWords().find(w=>w.id===wordId)?.word || wordId}`);
  }
  const cat = document.getElementById('word-filter-input').dataset.cat;
  if (cat) filterWords();
  renderCategoriesGrid();
  showToast(newVal ? `Marked as ${key}!` : `Removed from ${key}`, 'success');
}

// ─── Learn Mode ────────────────────────────────────────────
function updateLearnCounts() {
  const all = getAllWords();
  const prog = getUserProgress();
  document.getElementById('lo-all-count').textContent = all.length + ' words';
  document.getElementById('lo-diff-count').textContent = all.filter(w => (prog[w.id]||{}).difficult).length + ' words';
  document.getElementById('lo-fav-count').textContent = all.filter(w => (prog[w.id]||{}).favorite).length + ' words';
}

function showCategoryPicker() {
  const picker = document.getElementById('category-picker');
  picker.classList.toggle('hidden');
  document.getElementById('picker-grid').innerHTML = Object.entries(CATEGORY_META).map(([cat, meta]) =>
    `<div class="picker-item" onclick="startLearn('${cat}')">${meta.icon} ${cat.charAt(0).toUpperCase() + cat.slice(1)}</div>`
  ).join('');
}

function startLearn(type) {
  const all = getAllWords();
  const prog = getUserProgress();
  let words;
  if (type === 'all') words = shuffle([...all]).slice(0, 20);
  else if (type === 'difficult') words = all.filter(w => (prog[w.id]||{}).difficult);
  else if (type === 'favorites') words = all.filter(w => (prog[w.id]||{}).favorite);
  else words = shuffle([...(VOCAB_DATA[type] || [])]).slice(0, 20);

  if (words.length === 0) { showToast('No words in this set. Try another!', 'info'); return; }
  learnSession = { words, index: 0, knownIds: new Set(), reviewIds: new Set(), flipped: false };
  document.getElementById('learn-setup').classList.add('hidden');
  document.getElementById('learn-flashcard').classList.remove('hidden');
  document.getElementById('learn-complete').classList.add('hidden');
  renderFlashcard();
}

function renderFlashcard() {
  const { words, index } = learnSession;
  if (index >= words.length) { showLearningComplete(); return; }
  const w = words[index];
  const card = document.getElementById('flashcard');
  card.classList.remove('flipped');
  learnSession.flipped = false;

  document.getElementById('fc-counter').textContent = `${index + 1} / ${words.length}`;
  document.getElementById('fc-progress-fill').style.width = `${((index + 1) / words.length) * 100}%`;
  document.getElementById('fc-known').textContent = learnSession.knownIds.size;
  document.getElementById('fc-review').textContent = learnSession.reviewIds.size;

  const catName = w.id ? w.id.slice(0, 3) : '';
  const catMap = { env: 'environment', edu: 'education', tec: 'technology', hea: 'health', sci: 'science', bus: 'business', tra: 'travel', soc: 'society', cul: 'culture', nat: 'nature' };
  const catLabel = catMap[catName] || (w.category || 'custom');

  ['fc-category', 'fc-category-back'].forEach(id => document.getElementById(id).textContent = catLabel);
  document.getElementById('fc-difficulty').textContent = w.difficulty || '';
  document.getElementById('fc-word').textContent = w.word;
  document.getElementById('fc-word-back').textContent = w.word;
  document.getElementById('fc-definition').textContent = w.definition;
  document.getElementById('fc-uzbek').textContent = w.uzbek || '—';
  document.getElementById('fc-example').textContent = w.example || '';
}

function flipCard() {
  const card = document.getElementById('flashcard');
  card.classList.toggle('flipped');
  learnSession.flipped = !learnSession.flipped;
}

function prevCard() {
  if (learnSession.index > 0) { learnSession.index--; renderFlashcard(); }
}

function nextCard() {
  learnSession.index++;
  if (learnSession.index >= learnSession.words.length) showLearningComplete();
  else renderFlashcard();
}

function markLearned() {
  const w = learnSession.words[learnSession.index];
  if (w) {
    learnSession.knownIds.add(w.id);
    learnSession.reviewIds.delete(w.id);
    setProgress(w.id, 'learned', true);
    setProgress(w.id, 'difficult', false);
    addXP(10);
    updateDailyCount();
    addActivity(`Learned: ${w.word}`);
    playSound('correct');
  }
  nextCard();
}

function markDifficult() {
  const w = learnSession.words[learnSession.index];
  if (w) {
    learnSession.reviewIds.add(w.id);
    setProgress(w.id, 'difficult', true);
    addActivity(`Marked difficult: ${w.word}`);
  }
  nextCard();
}

function showLearningComplete() {
  const xpEarned = learnSession.knownIds.size * 10;
  document.getElementById('learn-flashcard').style.display = 'none';
  document.getElementById('learn-complete').classList.remove('hidden');
  document.getElementById('learn-complete').style.display = 'block';
  document.getElementById('cs-learned').textContent = learnSession.knownIds.size;
  document.getElementById('cs-review').textContent = learnSession.reviewIds.size;
  document.getElementById('cs-xp').textContent = `+${xpEarned}`;
  if (learnSession.knownIds.size > 0) triggerConfetti();
  renderCategoriesGrid();
}

function exitLearn() {
  document.getElementById('learn-setup').classList.remove('hidden');
  document.getElementById('learn-flashcard').classList.add('hidden');
  document.getElementById('learn-flashcard').style.display = '';
  document.getElementById('learn-complete').classList.add('hidden');
  updateLearnCounts();
}

// ─── Quiz ──────────────────────────────────────────────────
function startQuiz(type) {
  const all = getAllWords();
  if (all.length < 4) { showToast('Need at least 4 words to start a quiz!', 'info'); return; }
  const words = shuffle([...all]).slice(0, 10);
  quizSession = { words, index: 0, type, correct: 0, wrong: 0, xp: 0, matchSelected: null, matchPairs: [] };
  document.getElementById('quiz-setup').classList.add('hidden');
  document.getElementById('quiz-active').classList.remove('hidden');
  document.getElementById('quiz-results').classList.add('hidden');
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const { words, index, type } = quizSession;
  if (index >= words.length) { showQuizResults(); return; }
  document.getElementById('quiz-counter').textContent = `Question ${index + 1}/${words.length}`;
  document.getElementById('quiz-progress-fill').style.width = `${((index + 1) / words.length) * 100}%`;
  document.getElementById('quiz-xp-display').textContent = quizSession.xp;
  document.getElementById('quiz-correct-display').textContent = quizSession.correct;
  document.getElementById('quiz-feedback').classList.add('hidden');
  document.getElementById('quiz-feedback').className = 'quiz-feedback hidden';
  hideAllQuizPanels();

  if (type === 'mcq') renderMCQ();
  else if (type === 'fillblank') renderFillBlank();
  else if (type === 'match') renderMatch();
  else if (type === 'uzbek') renderUzbekQuiz();
}

function hideAllQuizPanels() {
  ['quiz-mcq-panel','quiz-fill-panel','quiz-match-panel','quiz-uzbek-panel'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
}

function renderMCQ() {
  const { words, index } = quizSession;
  const w = words[index];
  document.getElementById('quiz-mcq-panel').classList.remove('hidden');
  document.getElementById('quiz-word').textContent = w.word;
  document.getElementById('quiz-example-small').textContent = w.example ? `"${w.example.replace(new RegExp(w.word, 'gi'), '_____')}"` : '';
  const all = getAllWords();
  const distractors = shuffle(all.filter(x => x.id !== w.id)).slice(0, 3);
  const options = shuffle([w, ...distractors]);
  document.getElementById('quiz-options').innerHTML = options.map(opt =>
    `<button class="quiz-option" onclick="checkMCQ('${opt.id}', '${w.id}', this)">${opt.definition}</button>`
  ).join('');
}

function checkMCQ(selectedId, correctId, btn) {
  const correct = selectedId === correctId;
  const opts = document.querySelectorAll('.quiz-option');
  opts.forEach(o => { o.disabled = true; });
  if (correct) {
    btn.classList.add('correct');
    quizSession.correct++;
    const xp = 5;
    quizSession.xp += xp;
    addXP(xp);
    updateDailyCount();
    playSound('correct');
  } else {
    btn.classList.add('wrong');
    quizSession.wrong++;
    opts.forEach(o => { if (o.onclick?.toString()?.includes(correctId)) o.classList.add('correct'); });
    playSound('wrong');
  }
  const w = quizSession.words[quizSession.index];
  addActivity(`Quiz: ${w.word}`);
  showFeedback(correct, w);
}

function renderFillBlank() {
  const { words, index } = quizSession;
  const w = words[index];
  document.getElementById('quiz-fill-panel').classList.remove('hidden');
  const sentence = w.example ? w.example.replace(new RegExp(`\\b${w.word}\\b`, 'i'), '<span class="blank">_____</span>') : `The word _____ relates to: ${w.definition}`;
  document.getElementById('fill-sentence').innerHTML = sentence;
  document.getElementById('fill-hint').textContent = `Hint: ${w.definition.slice(0, 40)}...`;
  document.getElementById('fill-answer').value = '';
  document.getElementById('fill-result').classList.add('hidden');
  document.getElementById('fill-result').className = 'fill-result hidden';
  setTimeout(() => document.getElementById('fill-answer').focus(), 100);
}

function checkFill() {
  const answer = document.getElementById('fill-answer').value.trim().toLowerCase();
  const w = quizSession.words[quizSession.index];
  const correct = answer === w.word.toLowerCase() || answer === w.word.toLowerCase().replace(/[^a-z]/g, '');
  const res = document.getElementById('fill-result');
  res.classList.remove('hidden');
  if (correct) {
    res.textContent = `✅ Correct! "${w.word}"`;
    res.className = 'fill-result correct-r';
    quizSession.correct++;
    const xp = 10;
    quizSession.xp += xp;
    addXP(xp);
    updateDailyCount();
    playSound('correct');
  } else {
    res.textContent = `❌ Wrong. The answer is: "${w.word}"`;
    res.className = 'fill-result wrong-r';
    quizSession.wrong++;
    playSound('wrong');
  }
  addActivity(`Quiz fill: ${w.word}`);
  showFeedback(correct, w);
}

function renderMatch() {
  const { words, index } = quizSession;
  const w = words[index];
  document.getElementById('quiz-match-panel').classList.remove('hidden');
  const all = getAllWords();
  const group = shuffle([w, ...shuffle(all.filter(x => x.id !== w.id)).slice(0, 3)]);
  quizSession.matchGroup = group;
  quizSession.matchPairs = [];
  quizSession.matchSelectedWord = null;
  quizSession.matchSelectedDef = null;

  const wordEls = group.map(x => `<div class="match-item" data-word-id="${x.id}" onclick="selectMatchWord(this, '${x.id}')">${x.word}</div>`).join('');
  const defEls = shuffle([...group]).map(x => `<div class="match-item" data-def-id="${x.id}" onclick="selectMatchDef(this, '${x.id}')">${x.definition.slice(0,60)}...</div>`).join('');
  document.getElementById('match-words').innerHTML = wordEls;
  document.getElementById('match-defs').innerHTML = defEls;
}

function selectMatchWord(el, id) {
  document.querySelectorAll('#match-words .match-item').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  quizSession.matchSelectedWord = id;
  if (quizSession.matchSelectedDef) attemptMatch();
}

function selectMatchDef(el, id) {
  document.querySelectorAll('#match-defs .match-item').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  quizSession.matchSelectedDef = id;
  if (quizSession.matchSelectedWord) attemptMatch();
}

function attemptMatch() {
  const wId = quizSession.matchSelectedWord;
  const dId = quizSession.matchSelectedDef;
  const wordEl = document.querySelector(`#match-words [data-word-id="${wId}"]`);
  const defEl = document.querySelector(`#match-defs [data-def-id="${dId}"]`);
  if (wId === dId) {
    wordEl.classList.add('matched');
    defEl.classList.add('matched');
    quizSession.matchPairs.push(wId);
    if (quizSession.matchPairs.length === 4) {
      const xp = 8 * 4;
      quizSession.xp += xp;
      quizSession.correct += 4;
      addXP(xp);
      playSound('correct');
      showFeedback(true, quizSession.words[quizSession.index]);
    }
  } else {
    wordEl.classList.add('wrong-m');
    defEl.classList.add('wrong-m');
    setTimeout(() => { wordEl.classList.remove('wrong-m', 'selected'); defEl.classList.remove('wrong-m', 'selected'); }, 600);
    quizSession.wrong++;
    playSound('wrong');
  }
  quizSession.matchSelectedWord = null;
  quizSession.matchSelectedDef = null;
  document.querySelectorAll('.match-item').forEach(e => e.classList.remove('selected'));
}

function checkMatch() {
  if (quizSession.matchPairs.length < 4) { showToast('Match all pairs first!', 'info'); return; }
  nextQuestion();
}

function renderUzbekQuiz() {
  const { words, index } = quizSession;
  const w = words[index];
  document.getElementById('quiz-uzbek-panel').classList.remove('hidden');
  document.getElementById('quiz-uzbek-word').textContent = w.uzbek || w.definition.slice(0, 30) + '...';
  const all = getAllWords().filter(x => x.uzbek);
  const distractors = shuffle(all.filter(x => x.id !== w.id)).slice(0, 3);
  const options = shuffle([w, ...distractors]);
  document.getElementById('quiz-uzbek-options').innerHTML = options.map(opt =>
    `<button class="quiz-option" onclick="checkUzbekQuiz('${opt.id}', '${w.id}', this)">${opt.word}</button>`
  ).join('');
}

function checkUzbekQuiz(selectedId, correctId, btn) {
  const correct = selectedId === correctId;
  document.querySelectorAll('#quiz-uzbek-options .quiz-option').forEach(o => o.disabled = true);
  if (correct) {
    btn.classList.add('correct');
    quizSession.correct++;
    const xp = 12;
    quizSession.xp += xp;
    addXP(xp);
    updateDailyCount();
    playSound('correct');
  } else {
    btn.classList.add('wrong');
    quizSession.wrong++;
    playSound('wrong');
  }
  showFeedback(correct, quizSession.words[quizSession.index]);
}

function showFeedback(correct, word) {
  const fb = document.getElementById('quiz-feedback');
  const fc = document.getElementById('feedback-content');
  fb.classList.remove('hidden', 'correct-fb', 'wrong-fb');
  fb.classList.add(correct ? 'correct-fb' : 'wrong-fb');
  fc.innerHTML = correct
    ? `<strong>✅ Correct! +XP earned</strong><span>${word.definition}</span>`
    : `<strong>❌ Incorrect</strong><span>Correct answer: <b>${word.word}</b> — ${word.definition.slice(0,60)}...</span>`;
}

function nextQuestion() {
  quizSession.index++;
  if (quizSession.index >= quizSession.words.length) showQuizResults();
  else renderQuizQuestion();
}

function showQuizResults() {
  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-results').classList.remove('hidden');
  const total = quizSession.words.length;
  const correct = quizSession.correct;
  const accuracy = total > 0 ? Math.round((correct / (correct + quizSession.wrong)) * 100) : 0;
  document.getElementById('rs-score').textContent = `${correct}/${total}`;
  document.getElementById('rs-accuracy').textContent = `${accuracy}%`;
  document.getElementById('rs-xp').textContent = `+${quizSession.xp}`;
  const trophy = accuracy >= 80 ? '🏆' : accuracy >= 50 ? '🥈' : '🥉';
  document.getElementById('results-trophy').textContent = trophy;
  document.getElementById('results-title').textContent = accuracy >= 80 ? 'Excellent!' : accuracy >= 50 ? 'Good Job!' : 'Keep Practicing!';
  document.getElementById('results-subtitle').textContent = `You scored ${accuracy}% accuracy`;
  if (accuracy >= 80) triggerConfetti();
  addActivity(`Completed ${quizSession.type} quiz: ${accuracy}% accuracy`);
  renderAchievements();
}

function exitQuiz() {
  document.getElementById('quiz-setup').classList.remove('hidden');
  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-results').classList.add('hidden');
}

// ─── Add Words ─────────────────────────────────────────────
let editWordId = null;
function openWordModal(id = null) {
  editWordId = id;
  document.getElementById('modal-title').textContent = id ? 'Edit Word' : 'Add New Word';
  document.getElementById('edit-word-id').value = id || '';
  if (id) {
    const custom = ls.get('lexora_custom_words') || [];
    const w = custom.find(x => x.id === id);
    if (w) {
      document.getElementById('word-input-word').value = w.word;
      document.getElementById('word-input-category').value = w.category;
      document.getElementById('word-input-definition').value = w.definition;
      document.getElementById('word-input-uzbek').value = w.uzbek || '';
      document.getElementById('word-input-example').value = w.example || '';
      document.getElementById('word-input-difficulty').value = w.difficulty;
    }
  } else {
    document.getElementById('word-form').reset();
  }
  document.getElementById('word-modal').classList.remove('hidden');
}

function closeWordModal() {
  document.getElementById('word-modal').classList.add('hidden');
  editWordId = null;
}

function saveWord(e) {
  e.preventDefault();
  const word = document.getElementById('word-input-word').value.trim();
  const category = document.getElementById('word-input-category').value;
  const definition = document.getElementById('word-input-definition').value.trim();
  const uzbek = document.getElementById('word-input-uzbek').value.trim();
  const example = document.getElementById('word-input-example').value.trim();
  const difficulty = document.getElementById('word-input-difficulty').value;
  let custom = ls.get('lexora_custom_words') || [];
  if (editWordId) {
    const idx = custom.findIndex(x => x.id === editWordId);
    if (idx > -1) custom[idx] = { ...custom[idx], word, category, definition, uzbek, example, difficulty };
  } else {
    custom.push({ id: 'cw_' + Date.now(), word, category, definition, uzbek, example, difficulty, custom: true });
  }
  ls.set('lexora_custom_words', custom);
  closeWordModal();
  renderCustomWords();
  showToast(editWordId ? 'Word updated!' : 'Word added!', 'success');
}

function renderCustomWords() {
  const list = document.getElementById('custom-words-list');
  if (!list) return;
  const custom = ls.get('lexora_custom_words') || [];
  list.innerHTML = custom.length === 0
    ? '<p class="empty-state">No custom words yet. Add your first word!</p>'
    : custom.map(w => `<div class="custom-word-card">
        <div class="cw-header">
          <span class="cw-word">${w.word}</span>
          <div class="cw-actions">
            <button class="cw-btn cw-edit" onclick="openWordModal('${w.id}')">✏️</button>
            <button class="cw-btn cw-delete" onclick="deleteWord('${w.id}')">🗑️</button>
          </div>
        </div>
        <p class="cw-def">${w.definition}</p>
        <span class="cw-category">${w.category}</span>
      </div>`).join('');
}

function deleteWord(id) {
  if (!confirm('Delete this word?')) return;
  let custom = ls.get('lexora_custom_words') || [];
  custom = custom.filter(x => x.id !== id);
  ls.set('lexora_custom_words', custom);
  renderCustomWords();
  showToast('Word deleted.', 'info');
}

function exportWords() {
  const custom = ls.get('lexora_custom_words') || [];
  const blob = new Blob([JSON.stringify(custom, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'bilolbek_words.json'; a.click();
  URL.revokeObjectURL(url);
  showToast('Words exported!', 'success');
}

function importWords(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = JSON.parse(ev.target.result);
      if (!Array.isArray(data)) throw new Error('Invalid format');
      let custom = ls.get('lexora_custom_words') || [];
      custom = [...custom, ...data.map(w => ({ ...w, id: 'cw_' + Date.now() + Math.random() }))];
      ls.set('lexora_custom_words', custom);
      renderCustomWords();
      showToast(`Imported ${data.length} words!`, 'success');
    } catch { showToast('Invalid JSON file.', 'error'); }
  };
  reader.readAsText(file);
  e.target.value = '';
}

// ─── Search ────────────────────────────────────────────────
function performSearch() {
  const query = (document.getElementById('main-search')?.value || '').toLowerCase();
  const cat = document.getElementById('filter-category')?.value;
  const diff = document.getElementById('filter-difficulty')?.value;
  const status = document.getElementById('filter-status')?.value;
  const sort = document.getElementById('filter-sort')?.value || 'az';
  const prog = getUserProgress();
  let words = getAllWords();

  if (query) words = words.filter(w =>
    w.word.toLowerCase().includes(query) ||
    w.definition.toLowerCase().includes(query) ||
    (w.uzbek || '').toLowerCase().includes(query) ||
    (w.example || '').toLowerCase().includes(query)
  );
  if (cat) words = words.filter(w => {
    const catMap = { env:'environment', edu:'education', tec:'technology', hea:'health', sci:'science', bus:'business', tra:'travel', soc:'society', cul:'culture', nat:'nature' };
    const wCat = catMap[w.id?.slice(0,3)] || w.category || '';
    return wCat === cat;
  });
  if (diff) words = words.filter(w => w.difficulty === diff);
  if (status === 'learned') words = words.filter(w => (prog[w.id]||{}).learned);
  else if (status === 'difficult') words = words.filter(w => (prog[w.id]||{}).difficult);
  else if (status === 'favorite') words = words.filter(w => (prog[w.id]||{}).favorite);
  else if (status === 'new') words = words.filter(w => !((prog[w.id]||{}).learned));

  if (sort === 'az') words.sort((a,b) => a.word.localeCompare(b.word));
  else if (sort === 'za') words.sort((a,b) => b.word.localeCompare(a.word));
  else if (sort === 'difficulty') {
    const dOrder = { beginner:0, intermediate:1, advanced:2 };
    words.sort((a,b) => (dOrder[a.difficulty]||0) - (dOrder[b.difficulty]||0));
  }

  document.getElementById('search-results-info').textContent = `${words.length} result${words.length !== 1 ? 's' : ''} found`;
  const results = document.getElementById('search-results');
  results.innerHTML = words.length === 0
    ? '<p class="empty-state" style="grid-column:1/-1">No results found. Try a different search.</p>'
    : words.slice(0, 50).map(w => {
      const p = prog[w.id] || {};
      return `<div class="word-card">
        <div class="word-header">
          <h3 class="word-title">${highlight(w.word, query)}</h3>
          <div class="word-actions-sm">
            <button class="word-action-btn ${p.favorite ? 'active-fav' : ''}" onclick="toggleWordState('${w.id}','favorite',this)" title="Favorite">
              <svg viewBox="0 0 24 24" fill="${p.favorite?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </button>
          </div>
        </div>
        <p class="word-definition">${highlight(w.definition, query)}</p>
        ${w.uzbek ? `<p class="word-uzbek">🇺🇿 ${w.uzbek}</p>` : ''}
        <div class="word-footer"><span class="difficulty-badge diff-${w.difficulty}">${w.difficulty}</span></div>
      </div>`;
    }).join('');
}

function highlight(text, query) {
  if (!query) return text;
  return text.replace(new RegExp(`(${query})`, 'gi'), '<mark style="background:rgba(59,130,246,0.3);border-radius:2px;padding:0 2px">$1</mark>');
}

// ─── Statistics ────────────────────────────────────────────
function renderStats() {
  const prog = getUserProgress();
  const data = getUserData();

  const catProg = document.getElementById('cat-progress-list');
  if (catProg) {
    const colors = Object.values(CATEGORY_META).map(m => m.color);
    catProg.innerHTML = Object.entries(CATEGORY_META).map(([cat, meta], i) => {
      const words = VOCAB_DATA[cat] || [];
      const learned = words.filter(w => (prog[w.id]||{}).learned).length;
      const pct = words.length > 0 ? Math.round((learned / words.length) * 100) : 0;
      return `<div class="cat-prog-item">
        <span class="cat-prog-name">${meta.icon} ${cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
        <div class="cat-prog-bar"><div class="cat-prog-fill" style="width:${pct}%;background:${meta.color}"></div></div>
        <span class="cat-prog-pct">${pct}%</span>
      </div>`;
    }).join('');
  }

  const weekEl = document.getElementById('weekly-chart');
  if (weekEl) {
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const weekly = data.weeklyData || [0,0,0,0,0,0,0];
    const max = Math.max(...weekly, 1);
    weekEl.innerHTML = `<div class="weekly-bars">${days.map((d,i) => {
      const h = Math.round((weekly[i] / max) * 140);
      return `<div class="week-bar-wrap">
        <span class="week-count">${weekly[i]}</span>
        <div class="week-bar" style="height:${h}px;background:${weekly[i] > 0 ? 'linear-gradient(135deg,var(--accent),var(--accent-2))' : 'var(--surface)'}"></div>
        <span class="week-day">${d}</span>
      </div>`;
    }).join('')}</div>`;
  }

  const heatEl = document.getElementById('heatmap');
  if (heatEl) {
    const heatmap = data.heatmap || {};
    const cells = [];
    for (let i = 89; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
      const val = heatmap[d] || 0;
      const lvl = val === 0 ? '' : val < 20 ? 'h1' : val < 50 ? 'h2' : val < 100 ? 'h3' : 'h4';
      cells.push(`<div class="heat-cell ${lvl}" title="${d}: ${val} XP"></div>`);
    }
    heatEl.innerHTML = cells.join('');
  }

  const sumEl = document.getElementById('summary-list');
  if (sumEl) {
    const all = getAllWords();
    const learned = Object.values(prog).filter(p => p.learned).length;
    const difficult = Object.values(prog).filter(p => p.difficult).length;
    const favorites = Object.values(prog).filter(p => p.favorite).length;
    const pct = all.length > 0 ? Math.round((learned / all.length) * 100) : 0;
    sumEl.innerHTML = [
      { label: 'Total Words', value: all.length },
      { label: 'Words Learned', value: learned },
      { label: 'Difficult Words', value: difficult },
      { label: 'Favourites', value: favorites },
      { label: 'Completion', value: pct + '%' },
      { label: 'Total XP', value: data.xp || 0 },
      { label: 'Current Level', value: data.level || 1 },
      { label: 'Streak', value: (data.streak || 0) + ' days' },
    ].map(({ label, value }) => `<div class="summary-item"><span class="summary-label">${label}</span><span class="summary-value">${value}</span></div>`).join('');
  }
}

// ─── Achievements ──────────────────────────────────────────
const ACHIEVEMENTS = [
  { id:'first_word', name:'First Step', desc:'Learn your first word', icon:'🌱', req: (d,p) => Object.values(p).some(x => x.learned) },
  { id:'ten_words', name:'Word Collector', desc:'Learn 10 words', icon:'📖', req: (d,p) => Object.values(p).filter(x=>x.learned).length >= 10 },
  { id:'fifty_words', name:'Half Century', desc:'Learn 50 words', icon:'🏅', req: (d,p) => Object.values(p).filter(x=>x.learned).length >= 50 },
  { id:'hundred_words', name:'Centurion', desc:'Learn 100 words', icon:'💯', req: (d,p) => Object.values(p).filter(x=>x.learned).length >= 100 },
  { id:'streak_3', name:'On a Roll', desc:'3-day streak', icon:'🔥', req: (d) => (d.streak||0) >= 3 },
  { id:'streak_7', name:'Week Warrior', desc:'7-day streak', icon:'⚡', req: (d) => (d.streak||0) >= 7 },
  { id:'streak_30', name:'Iron Discipline', desc:'30-day streak', icon:'🦾', req: (d) => (d.streak||0) >= 30 },
  { id:'xp_100', name:'XP Hunter', desc:'Earn 100 XP', icon:'💫', req: (d) => (d.xp||0) >= 100 },
  { id:'xp_500', name:'XP Warrior', desc:'Earn 500 XP', icon:'⭐', req: (d) => (d.xp||0) >= 500 },
  { id:'xp_1000', name:'XP Legend', desc:'Earn 1000 XP', icon:'🌟', req: (d) => (d.xp||0) >= 1000 },
  { id:'level_5', name:'Rising Star', desc:'Reach Level 5', icon:'🚀', req: (d) => (d.level||1) >= 5 },
  { id:'level_10', name:'IELTS Master', desc:'Reach Level 10', icon:'👑', req: (d) => (d.level||1) >= 10 },
  { id:'all_fav', name:'Curator', desc:'Favourite 20 words', icon:'💎', req: (d,p) => Object.values(p).filter(x=>x.favorite).length >= 20 },
  { id:'quiz_master', name:'Quiz Master', desc:'Complete 5 quizzes', icon:'🧠', req: (d) => (d.quizCount||0) >= 5 },
  { id:'category_complete', name:'Category Champion', desc:'Complete a full category', icon:'🏆', req: (d,p) => Object.keys(CATEGORY_META).some(cat => (VOCAB_DATA[cat]||[]).every(w => (p[w.id]||{}).learned)) },
];

function renderAchievements() {
  const data = getUserData();
  const prog = getUserProgress();
  const grid = document.getElementById('achievements-grid');
  if (!grid) return;
  grid.innerHTML = ACHIEVEMENTS.map(ach => {
    const unlocked = ach.req(data, prog);
    return `<div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
      <div class="ach-icon">${ach.icon}</div>
      <h4 class="ach-name">${ach.name}</h4>
      <p class="ach-desc">${ach.desc}</p>
      ${unlocked ? '<p class="ach-unlock">✅ Unlocked!</p>' : '<p class="ach-unlock" style="color:var(--text-dim)">🔒 Locked</p>'}
    </div>`;
  }).join('');
}

// ─── Settings ──────────────────────────────────────────────
function renderSettings() {
  if (!currentUser) return;
  const data = getUserData();
  const initials = getInitials(currentUser.username);
  document.getElementById('profile-avatar').textContent = initials;
  document.getElementById('profile-username').textContent = currentUser.username;
  document.getElementById('profile-email').textContent = currentUser.email;
  document.getElementById('profile-level-badge').textContent = `Level ${data.level || 1}`;
  document.getElementById('profile-xp-badge').textContent = `${data.xp || 0} XP`;
  document.getElementById('profile-streak-badge').textContent = `🔥 ${data.streak || 0} day streak`;
  document.getElementById('daily-goal-select').value = appSettings.dailyGoal || 10;
  document.getElementById('sound-toggle').checked = appSettings.sound !== false;
  document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`theme-${appSettings.theme || 'dark'}`)?.classList.add('active');
  document.querySelectorAll('.accent-dot').forEach(d => {
    d.classList.toggle('active', d.dataset.accent === (appSettings.accent || 'blue'));
  });
}

function setTheme(theme) {
  appSettings.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`theme-${theme}`)?.classList.add('active');
  saveSettings();
}

function setAccent(accent) {
  appSettings.accent = accent;
  document.documentElement.setAttribute('data-accent', accent);
  document.querySelectorAll('.accent-dot').forEach(d => d.classList.toggle('active', d.dataset.accent === accent));
  saveSettings();
}

function saveDailyGoal(val) {
  appSettings.dailyGoal = parseInt(val);
  saveSettings();
  showToast(`Daily goal set to ${val} words`, 'success');
}

function saveSoundSetting(val) {
  appSettings.sound = val;
  saveSettings();
}

function saveSettings() {
  if (!currentUser) return;
  ls.set(`lexora_settings_${currentUser.id}`, appSettings);
}

function loadSettings() {
  if (!currentUser) return;
  const saved = ls.get(`lexora_settings_${currentUser.id}`);
  if (saved) appSettings = { ...appSettings, ...saved };
  document.documentElement.setAttribute('data-theme', appSettings.theme || 'dark');
  document.documentElement.setAttribute('data-accent', appSettings.accent || 'blue');
}

function resetProgress() {
  if (!confirm('Reset all learning progress? Your words will remain.')) return;
  if (currentUser) {
    ls.del(`lexora_progress_${currentUser.id}`);
    ls.del(`lexora_user_data_${currentUser.id}`);
  }
  renderDashboard();
  renderCategoriesGrid();
  renderAchievements();
  showToast('Progress reset successfully.', 'info');
  triggerConfetti();
}

function deleteAccount() {
  if (!confirm('Permanently delete your account and ALL data? This cannot be undone.')) return;
  if (currentUser) {
    ls.del(`lexora_progress_${currentUser.id}`);
    ls.del(`lexora_user_data_${currentUser.id}`);
    ls.del(`lexora_settings_${currentUser.id}`);
    let users = getUsers();
    users = users.filter(u => u.id !== currentUser.id);
    saveUsers(users);
  }
  handleLogout();
  showToast('Account deleted.', 'info');
}

// ─── Toast ─────────────────────────────────────────────────
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}

// ─── Sound ─────────────────────────────────────────────────
function playSound(type) {
  if (!appSettings.sound) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = type === 'correct' ? 880 : 220;
    osc.type = type === 'correct' ? 'sine' : 'sawtooth';
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc.start(); osc.stop(ctx.currentTime + 0.3);
  } catch {}
}

// ─── Confetti ──────────────────────────────────────────────
function triggerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: -10,
    w: 8 + Math.random() * 6,
    h: 6 + Math.random() * 4,
    r: Math.random() * Math.PI * 2,
    dr: (Math.random() - 0.5) * 0.2,
    vx: (Math.random() - 0.5) * 4,
    vy: 3 + Math.random() * 4,
    color: `hsl(${Math.random() * 360}, 80%, 60%)`,
  }));
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.r += p.dr; p.vy += 0.05;
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 120) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

// ─── Utils ────────────────────────────────────────────────
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ─── Keyboard Shortcuts ────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key === 'ArrowLeft' && currentSection === 'learn') prevCard();
  if (e.key === 'ArrowRight' && currentSection === 'learn') nextCard();
  if (e.key === ' ' && currentSection === 'learn') { e.preventDefault(); flipCard(); }
  if (e.key === 'l' && currentSection === 'learn') markLearned();
  if (e.key === 'd' && currentSection === 'learn') markDifficult();
  if (e.key === 'Escape') closeWordModal();
});

// ─── Auth Particles ────────────────────────────────────────
function createParticles() {
  const container = document.getElementById('auth-particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.style.cssText = `position:absolute;width:${2+Math.random()*3}px;height:${2+Math.random()*3}px;background:rgba(59,130,246,${0.1+Math.random()*0.3});border-radius:50%;left:${Math.random()*100}%;top:${Math.random()*100}%;animation:float-orb ${5+Math.random()*10}s ease-in-out infinite;animation-delay:${-Math.random()*10}s;pointer-events:none`;
    container.appendChild(p);
  }
}

// ─── Init ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const loadingScreen = document.getElementById('loading-screen');

  const initApp = () => {
    loadingScreen.style.display = 'none';
    const session = getSession();
    if (session) {
      const users = getUsers();
      const user = users.find(u => u.id === session.id);
      if (user) {
        currentUser = user;
        enterApp();
        return;
      }
    }
    document.getElementById('auth-wrapper').classList.remove('hidden');
    createParticles();
  };

  loadingScreen.classList.add('fade-out');
  setTimeout(initApp, 300);
});

// SVG gradient for progress ring
document.addEventListener('DOMContentLoaded', () => {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.querySelector('.progress-ring');
  if (svg) {
    const defs = document.createElementNS(svgNS, 'defs');
    const grad = document.createElementNS(svgNS, 'linearGradient');
    grad.setAttribute('id', 'ringGrad');
    grad.setAttribute('x1', '0%'); grad.setAttribute('y1', '0%');
    grad.setAttribute('x2', '100%'); grad.setAttribute('y2', '100%');
    const s1 = document.createElementNS(svgNS, 'stop');
    s1.setAttribute('offset', '0%'); s1.setAttribute('stop-color', '#3B82F6');
    const s2 = document.createElementNS(svgNS, 'stop');
    s2.setAttribute('offset', '100%'); s2.setAttribute('stop-color', '#7C3AED');
    grad.appendChild(s1); grad.appendChild(s2);
    defs.appendChild(grad);
    svg.insertBefore(defs, svg.firstChild);
  }
});
