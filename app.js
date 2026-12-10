// WORLD KNOWLEDGE — offline-first educational directory starter
// Lessons here are study outlines. Add licensed/openly licensed full lesson content as the library grows.
const SUBJECTS = [["World General Knowledge", "🌍", "general", "Countries, capitals, flags, currencies, continents, oceans, landmarks, world records, inventions, discoveries and international organizations.", ["Countries and capitals", "Flags and national symbols", "Currencies and economies", "Continents, oceans and landmarks", "International organizations", "Inventions and discoveries"]], ["World Geography", "🗺️", "general", "Physical and human geography, maps, borders, landforms, climate, population and natural resources.", ["Continents and oceans", "Countries, capitals and borders", "Mountains, rivers and deserts", "Climate and biomes", "Population and migration", "Maps and geographic coordinates"]], ["World History & Civilizations", "🏛️", "general", "Ancient civilizations, empires, revolutions, global events, Philippine history and historical research.", ["Early human societies", "Ancient civilizations", "Empires and trade routes", "Revolutions and nation-states", "Modern world history", "Philippine and Southeast Asian history"]], ["World Cultures & Society", "🌏", "general", "Languages, traditions, social institutions, anthropology, sociology, cultural heritage and indigenous knowledge.", ["Culture and identity", "Traditions and festivals", "Family and social institutions", "Anthropology and sociology", "Indigenous knowledge", "Cultural heritage"]], ["World Economy & Current Affairs", "📈", "general", "Global trade, development, currencies, international institutions, media literacy and responsible current-affairs study.", ["Global trade", "Economic development", "Currencies and exchange", "International institutions", "Media and information literacy", "Evaluating current-affairs sources"]], ["Science & Discoveries", "🔬", "general", "Scientific method, major discoveries, research literacy, inventions and developments across the sciences.", ["Scientific method", "Major scientific discoveries", "Inventions and innovators", "Research evidence", "Science communication", "Ethics in research"]], ["Medicine & Healthcare", "🩺", "courses", "Medicine, nursing, dentistry, pharmacy, midwifery, allied health, public health and health informatics.", ["Anatomy and physiology", "Nursing foundations", "Medical terminology", "Public health", "Pharmacology foundations", "Health research and ethics"]], ["Medical Specialties & Neuroscience", "🧠", "courses", "Cardiology, neurology, neurosurgery, pediatrics, psychiatry, anesthesiology, oncology and neuroscience.", ["Human nervous system", "Brain structure and function", "Cardiovascular foundations", "Medical specialty overview", "Clinical research literacy", "Patient safety and ethics"]], ["Psychology & Behavioral Science", "🧩", "courses", "Cognitive, developmental, social, educational, clinical, forensic and organizational psychology.", ["Introduction to psychology", "Learning and memory", "Development across the lifespan", "Social behavior", "Research methods", "Ethics in psychological practice"]], ["Nursing & Allied Health", "🩹", "courses", "Nursing, medical laboratory science, radiologic technology, physical therapy, occupational therapy and nutrition.", ["Fundamentals of patient care", "Infection prevention", "Clinical communication", "Human anatomy", "Health assessment concepts", "Professional ethics"]], ["Engineering", "⚙️", "courses", "Civil, mechanical, electrical, chemical, industrial, aerospace, biomedical, environmental and other engineering fields.", ["Engineering mathematics", "Engineering design process", "Materials and mechanics", "Safety and professional ethics", "Technical drawing", "Project management"]], ["Civil Engineering & Construction", "🌉", "courses", "Structural, geotechnical, transportation, water resources, construction materials, surveying and project management.", ["Statics and mechanics", "Surveying fundamentals", "Construction materials", "Structural concepts", "Soil mechanics foundations", "Transportation and water systems"]], ["Computer Science & IT", "💻", "courses", "Programming, algorithms, databases, networks, software engineering, web development and information systems.", ["Programming fundamentals", "Algorithms and data structures", "Computer systems", "Databases and SQL", "Networks and internet", "Software development lifecycle"]], ["AI, Data & Cybersecurity", "🤖", "courses", "Artificial intelligence, machine learning, data science, analytics, cloud computing, privacy and cybersecurity.", ["AI concepts and responsible use", "Data literacy", "Statistics for data science", "Machine learning overview", "Cybersecurity foundations", "Privacy and digital safety"]], ["Mathematics", "➗", "courses", "Arithmetic, algebra, geometry, trigonometry, calculus, linear algebra, discrete mathematics and proofs.", ["Number systems", "Algebra and equations", "Geometry and trigonometry", "Functions and graphs", "Calculus foundations", "Logic and proofs"]], ["Statistics & Actuarial Science", "📊", "courses", "Probability, statistical inference, regression, sampling, actuarial mathematics and risk.", ["Descriptive statistics", "Probability", "Distributions", "Sampling and estimation", "Hypothesis testing", "Regression and risk"]], ["Physics & Astronomy", "🔭", "courses", "Mechanics, electricity, magnetism, thermodynamics, optics, quantum physics, astronomy and cosmology.", ["Motion and forces", "Energy and momentum", "Waves and optics", "Electricity and magnetism", "Stars and galaxies", "Space science"]], ["Chemistry & Materials Science", "⚗️", "courses", "General, organic, inorganic, analytical and physical chemistry, polymers and materials.", ["Atoms and periodic table", "Chemical bonding", "Reactions and stoichiometry", "Acids and bases", "Organic chemistry foundations", "Materials and polymers"]], ["Biology & Life Sciences", "🧬", "courses", "Cell biology, genetics, microbiology, anatomy, physiology, botany, zoology, ecology and evolution.", ["Cells and organelles", "Genetics and inheritance", "Evolution", "Microorganisms", "Plant and animal biology", "Ecology"]], ["Business & Entrepreneurship", "💼", "courses", "Business administration, management, marketing, human resources, operations, strategy and entrepreneurship.", ["Business foundations", "Marketing principles", "Management and leadership", "Human resources", "Operations and supply chains", "Business planning"]], ["Finance, Banking & Investment", "💰", "courses", "Accounting, financial management, banking, financial markets, investment analysis, insurance and fintech.", ["Financial literacy", "Accounting foundations", "Banking systems", "Financial statements", "Investment and risk concepts", "Personal budgeting"]], ["Economics & Commerce", "🏦", "courses", "Microeconomics, macroeconomics, development, international trade, public finance and commerce.", ["Supply and demand", "Market structures", "National income", "Inflation and unemployment", "International trade", "Economic development"]], ["Law, Justice & Criminology", "⚖️", "courses", "Legal systems, constitutional, civil, criminal, administrative and international law, criminology and human rights.", ["Legal systems and sources", "Constitutional principles", "Criminal justice overview", "Civil law foundations", "Human rights", "Legal research and ethics"]], ["Government & International Relations", "🏛️", "courses", "Political science, public administration, diplomacy, governance, public policy and geopolitics.", ["Political systems", "Public administration", "Diplomacy", "International organizations", "Public policy", "Comparative government"]], ["Education & Teaching", "🎓", "courses", "Early childhood, elementary and secondary education, BSEd majors, special education, curriculum and assessment.", ["Foundations of education", "Child and adolescent development", "Lesson planning", "Teaching strategies", "Assessment and evaluation", "Inclusive education"]], ["Agriculture, Fisheries & Forestry", "🌱", "courses", "Crop and soil science, horticulture, agribusiness, livestock, fisheries, aquaculture and forestry.", ["Soil and crop basics", "Plant growth", "Animal production", "Aquaculture", "Forestry and conservation", "Agribusiness"]], ["Environment & Sustainability", "🌳", "courses", "Climate science, biodiversity, conservation, renewable energy, environmental management and sustainable development.", ["Ecosystems", "Climate systems", "Biodiversity", "Pollution and waste", "Renewable energy", "Sustainable development"]], ["Architecture & Urban Planning", "🏙️", "courses", "Architectural design, building technology, landscape and interior design, urban planning and sustainable cities.", ["Design principles", "Architectural drawing", "Building systems", "History of architecture", "Urban planning", "Sustainable design"]], ["Aviation & Aerospace", "✈️", "courses", "Aviation studies, aeronautics, aerospace systems, pilot theory, satellites and space missions.", ["Aviation fundamentals", "Principles of flight", "Aircraft systems overview", "Aviation weather", "Aerospace engineering overview", "Aviation safety"]], ["Maritime & Transportation", "🚢", "courses", "Marine transportation, nautical studies, naval architecture, marine engineering, logistics, ports and transport.", ["Maritime industry", "Navigation concepts", "Ship systems overview", "Port operations", "Logistics and supply chains", "Maritime safety"]], ["Arts, Music & Design", "🎨", "courses", "Fine arts, painting, sculpture, music, theater, film, animation, photography, fashion and graphic design.", ["Elements of art", "Drawing and composition", "Color theory", "Music fundamentals", "Visual communication", "Art history"]], ["Media & Journalism", "📡", "courses", "Journalism, broadcasting, media ethics, public relations, communication theory and digital publishing.", ["News literacy", "Reporting fundamentals", "Media ethics", "Broadcasting", "Public relations", "Digital publishing"]], ["Social Media & Digital Careers", "📱", "careers", "Creator economy, digital marketing, content strategy, audience development, platform literacy and online business.", ["Content planning", "Digital storytelling", "Audience research", "Platform safety", "Digital marketing basics", "Creator business literacy"]], ["Sports & Sports Science", "🏅", "courses", "International sports, rules, techniques, athletics, sports science, coaching and sports management.", ["Sports rules and history", "Exercise science", "Training principles", "Sports nutrition foundations", "Coaching and teamwork", "Sports management"]], ["Hospitality & Culinary Arts", "🍽️", "courses", "Hotel and restaurant management, tourism, culinary arts, baking, food safety and events.", ["Hospitality foundations", "Tourism systems", "Food safety", "Culinary techniques", "Hotel operations", "Event planning"]], ["Leadership, Royalty & Diplomacy", "👑", "careers", "Leadership, public administration, monarchies, dynasties, protocol, negotiation, diplomacy and organizational strategy.", ["Leadership theories", "Public service", "Monarchies and dynasties", "Diplomatic protocol", "Negotiation", "Ethical decision-making"]], ["Security Studies & Public Safety", "🛡️", "courses", "Public safety, criminal justice, emergency management, lawful security, disaster preparedness and community safety.", ["Community safety", "Emergency preparedness", "Disaster risk reduction", "Ethical interviewing", "Legal and human-rights principles", "Crisis communication"]], ["Research & Academic Skills", "📝", "careers", "Research methods, academic writing, critical thinking, citations, information literacy and project design.", ["Research questions", "Finding credible sources", "Research design", "Academic writing", "Citations and plagiarism prevention", "Presenting findings"]], ["Career Development & Life Skills", "🧭", "careers", "Career exploration, communication, teamwork, leadership, financial literacy, digital literacy and workplace skills.", ["Career planning", "Communication", "Teamwork", "Time management", "Financial literacy", "Workplace readiness"]], ["Philosophy & Ethics", "💡", "courses", "Logic, ethics, political philosophy, epistemology, metaphysics, applied ethics and critical thinking.", ["Branches of philosophy", "Logical reasoning", "Ethical frameworks", "Knowledge and evidence", "Political philosophy", "Applied ethics"]], ["Religion & Mythology", "🕊️", "general", "Comparative religion, world beliefs, sacred texts as cultural sources, Greek, Roman, Egyptian, Norse, Asian and Philippine mythology.", ["Comparative religion", "Myth and oral tradition", "Greek and Roman mythology", "Egyptian and Norse mythology", "Asian mythologies", "Religion and society"]], ["Literature & Languages", "📖", "courses", "World literature, novels, poetry, drama, grammar, linguistics, translation and creative writing.", ["Reading comprehension", "World literary traditions", "Poetry and drama", "Grammar and linguistics", "Creative writing", "Translation"]]];
const QUIZ = [["What is the largest ocean on Earth?", ["Atlantic", "Indian", "Pacific", "Arctic"], 2, "The Pacific Ocean is the largest."], ["What is the capital of Japan?", ["Seoul", "Tokyo", "Beijing", "Bangkok"], 1, "Tokyo is the capital of Japan."], ["Which field studies human behavior and mental processes?", ["Geology", "Psychology", "Astronomy", "Accounting"], 1, "Psychology studies behavior and mental processes."], ["Which branch of mathematics studies data and uncertainty?", ["Statistics", "Geometry", "Algebra", "Topology"], 0, "Statistics deals with collecting, analyzing and interpreting data."], ["What is the chemical formula for water?", ["CO2", "H2O", "O2", "NaCl"], 1, "Water is H₂O."], ["Which organ pumps blood around the body?", ["Liver", "Heart", "Lung", "Kidney"], 1, "The heart pumps blood through the circulatory system."], ["Which planet is known as the Red Planet?", ["Venus", "Mars", "Jupiter", "Mercury"], 1, "Mars appears reddish because of iron-rich dust."], ["What does AI commonly stand for?", ["Applied Internet", "Artificial Intelligence", "Automated Input", "Advanced Interface"], 1, "AI stands for artificial intelligence."], ["Which language is predominantly spoken in Brazil?", ["Spanish", "Portuguese", "French", "Italian"], 1, "Portuguese is Brazil's official language."], ["Which discipline studies supply, demand and resource allocation?", ["Economics", "Botany", "Linguistics", "Anatomy"], 0, "Economics studies choices, resources and economic systems."], ["What is the basic structural unit of living organisms?", ["Atom", "Cell", "Organ", "Tissue"], 1, "The cell is the basic unit of life."], ["Which engineering field commonly designs roads and bridges?", ["Civil", "Chemical", "Biomedical", "Petroleum"], 0, "Civil engineering includes infrastructure such as roads and bridges."], ["Which organization was established in 1945 to promote international cooperation?", ["United Nations", "ASEAN", "WHO", "WTO"], 0, "The United Nations was founded in 1945."], ["What is the currency of the Philippines?", ["Baht", "Peso", "Ringgit", "Rupiah"], 1, "The Philippine peso is the country's currency."], ["Which process allows green plants to use light energy to make sugars?", ["Fermentation", "Photosynthesis", "Evaporation", "Digestion"], 1, "Photosynthesis converts light energy into chemical energy."], ["What does GDP measure?", ["A country's land area", "The value of final goods and services produced", "Total rainfall", "Number of schools"], 1, "GDP measures the market value of final goods and services produced in a period."], ["Which subject examines past events using evidence?", ["History", "Chemistry", "Calculus", "Anatomy"], 0, "History studies and interprets the past."], ["What is the study of stars, planets and the universe?", ["Astronomy", "Sociology", "Criminology", "Accounting"], 0, "Astronomy is the scientific study of celestial objects and phenomena."], ["Which professional designs buildings and spatial environments?", ["Architect", "Pharmacist", "Journalist", "Veterinarian"], 0, "Architects plan and design buildings and spaces."], ["Which is a renewable energy source?", ["Coal", "Natural gas", "Solar", "Diesel"], 2, "Solar energy is replenished naturally by sunlight."]];

// Introductory reader chapters are guided study material, not complete accredited textbooks.

const YEAR_LABELS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
const QUESTION_TARGET = 1000;
let TEXTBOOKS = {};
let BANKS = {};
let quizPool = [], activeQuizMeta = {category:"",year:1};
let readerSubject = 0, readerTopic = 0;

async function loadLearningContent() {
  try {
    const [books, quizzes] = await Promise.all([
      fetch("./data/textbooks.json").then(r => { if(!r.ok) throw new Error("Textbooks unavailable"); return r.json(); }),
      fetch("./data/quiz-banks.json").then(r => { if(!r.ok) throw new Error("Quiz banks unavailable"); return r.json(); })
    ]);
    TEXTBOOKS = books; BANKS = quizzes;
    const totalQuestions = Object.values(BANKS).reduce((n, years) => n + Object.values(years).reduce((m, arr) => m + arr.length, 0), 0);
    const totalChapters = Object.values(TEXTBOOKS).reduce((n, book) => n + book.chapters.length, 0);
    const status = document.getElementById("contentStatus");
    if(status) status.textContent = `${Object.keys(TEXTBOOKS).length} collections · ${totalChapters} readable chapters · ${totalQuestions.toLocaleString()} practice questions loaded`;
  } catch (e) {
    const status = document.getElementById("contentStatus");
    if(status) status.textContent = "Learning content could not load. Open the app using its HTTPS website address once while online.";
  }
}
function openReader(index, topicIndex=0) {
  readerSubject=index; readerTopic=topicIndex;
  const s=SUBJECTS[index], book=TEXTBOOKS[s[0]], panel=$("detail");
  panel.replaceChildren(); panel.classList.add("show");
  if(!book){panel.append(safeText("h2","","Textbook not available"),safeText("p","","This collection's content file has not loaded yet."));return;}
  const ch=book.chapters[topicIndex];
  panel.append(safeText("div","muted",`${s[1]} TEXTBOOK · ${book.chapters.length} CHAPTERS`),
    safeText("h2","",s[0]),safeText("p","",book.description));
  const select=document.createElement("select"); select.setAttribute("aria-label","Choose textbook chapter");
  book.chapters.forEach((c,i)=>{const o=document.createElement("option");o.value=i;o.textContent=`Chapter ${i+1}: ${c.title}`;select.append(o)});
  select.value=String(topicIndex);select.addEventListener("change",()=>openReader(index,Number(select.value)));
  const tools=safeText("div","reader-tools","");tools.append(select);panel.append(tools);
  panel.append(safeText("h3","",`Chapter ${topicIndex+1}. ${ch.title}`));
  const objectives=safeText("article","lesson","");
  objectives.append(safeText("h3","","Learning objectives"));
  const objList=document.createElement("ul");ch.learningObjectives.forEach(x=>objList.append(safeText("li","",x)));objectives.append(objList);panel.append(objectives);
  ch.lesson.forEach(section=>{
    const article=safeText("article","lesson","");
    article.append(safeText("h3","",section.heading),safeText("p","",section.body));panel.append(article);
  });
  const terms=safeText("article","lesson","");terms.append(safeText("h3","","Key terms"));
  ch.keyTerms.forEach(k=>{terms.append(safeText("p","",`${k.term}: ${k.definition}`))});panel.append(terms);
  const review=safeText("article","lesson","");review.append(safeText("h3","","Check your understanding"));
  const ul=document.createElement("ol");ch.reviewQuestions.forEach(q=>ul.append(safeText("li","",q)));review.append(ul);panel.append(review);
  const nav=safeText("div","reader-nav","");
  if(topicIndex>0){const b=safeText("button","secondary","← Previous chapter");b.onclick=()=>openReader(index,topicIndex-1);nav.append(b)}
  if(topicIndex<book.chapters.length-1){const b=safeText("button","primary","Next chapter →");b.onclick=()=>openReader(index,topicIndex+1);nav.append(b)}
  const done=safeText("button","secondary","Mark chapter complete");
  done.onclick=()=>{const key=`${index}:${topicIndex}`,items=load("wk_chapters_done",[]);if(!items.includes(key))items.push(key);localStorage.setItem("wk_chapters_done",JSON.stringify(items));done.textContent="✓ Chapter completed"};
  nav.append(done);panel.append(nav);
  const quiz=safeText("button","secondary","Practice this category");quiz.onclick=()=>openQuizChooser(index);panel.append(quiz);
  panel.scrollIntoView({behavior:"smooth",block:"start"});
}
function openQuizChooser(subjectIndex=null) {
  const panel=$("detail");panel.replaceChildren();panel.classList.add("show");
  panel.append(safeText("div","muted","QUIZ LIBRARY"),safeText("h2","","Choose your practice quiz"),
    safeText("p","","Every collection has a question bank for each of the four year levels. Select a year to see the actual number of included questions."));
  const category=document.createElement("select");category.setAttribute("aria-label","Quiz category");
  SUBJECTS.forEach((s,i)=>{const o=document.createElement("option");o.value=i;o.textContent=s[0];category.append(o)});
  if(subjectIndex!==null)category.value=String(subjectIndex);
  const year=document.createElement("select");year.setAttribute("aria-label","Academic year");
  YEAR_LABELS.forEach((y,i)=>{const o=document.createElement("option");o.value=i+1;o.textContent=y;year.append(o)});
  const controls=safeText("div","reader-tools","");controls.append(category,year);panel.append(controls);
  const count=safeText("div","bank-count","");panel.append(count);
  const refresh=()=>{const name=SUBJECTS[Number(category.value)][0],yr=String(year.value),n=(BANKS[name]?.[yr]||[]).length;count.textContent=`${n} questions currently available · target: ${QUESTION_TARGET.toLocaleString()} per category/year`};
  category.addEventListener("change",refresh);year.addEventListener("change",refresh);refresh();
  const start=safeText("button","primary","Start this quiz");
  start.onclick=()=>{const name=SUBJECTS[Number(category.value)][0],yr=Number(year.value);quizPool=BANKS[name]?.[String(yr)]||[];activeQuizMeta={category:name,year:yr};
    if(!quizPool.length){panel.append(safeText("p","result","No questions are available for this selection yet."));return;}
    state.quizIndex=0;state.quizScore=0;showBankQuestion();};
  panel.append(start);
  panel.append(safeText("p","muted","The first content release contains 6 questions per category/year. The 1,000-question goal is a future expansion target; the app never labels a smaller bank as 1,000."));
}
function showBankQuestion(){
  const panel=$("detail");panel.replaceChildren();const q=quizPool[state.quizIndex];
  panel.append(safeText("div","muted",`${activeQuizMeta.category.toUpperCase()} · ${YEAR_LABELS[activeQuizMeta.year-1]} · QUESTION ${state.quizIndex+1} OF ${quizPool.length}`),safeText("h2","",q.question));
  q.choices.forEach((a,i)=>{const b=safeText("button","quiz-option",`${String.fromCharCode(65+i)}. ${a}`);b.onclick=()=>answerBankQuestion(i);panel.append(b)});
}
function answerBankQuestion(choice){
  const q=quizPool[state.quizIndex],panel=$("detail");panel.replaceChildren();const correct=choice===q.answer;if(correct)state.quizScore++;
  panel.append(safeText("h2","",correct?"Correct!":"Not quite"),safeText("p","",q.explanation));
  const next=safeText("button","primary",state.quizIndex===quizPool.length-1?"See results":"Next question");
  next.onclick=()=>{state.quizIndex++;if(state.quizIndex>=quizPool.length){panel.replaceChildren();panel.append(safeText("h2","","Quiz complete"),safeText("p","",`Score: ${state.quizScore} / ${quizPool.length}`),safeText("p","muted",`${activeQuizMeta.category} · ${YEAR_LABELS[activeQuizMeta.year-1]}`));const retry=safeText("button","secondary","Try again");retry.onclick=()=>{state.quizIndex=0;state.quizScore=0;showBankQuestion()};panel.append(retry);}else showBankQuestion()};
  panel.append(next);
}
const $ = id => document.getElementById(id);
const state = {view:"all", query:"", saved:load("wk_saved",[]), completed:load("wk_completed",[]), quizIndex:0, quizScore:0};
function load(k,fallback){try{return JSON.parse(localStorage.getItem(k)) ?? fallback}catch{return fallback}}
function store(){localStorage.setItem("wk_saved",JSON.stringify(state.saved));localStorage.setItem("wk_completed",JSON.stringify(state.completed))}
function safeText(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=text;return el}
function visibleSubjects(){
 let list=SUBJECTS.map((s,i)=>({...s,index:i}));
 if(state.view==="general")list=list.filter(s=>s[2]==="general");
 if(state.view==="courses")list=list.filter(s=>s[2]==="courses");
 if(state.view==="careers")list=list.filter(s=>s[2]==="careers");
 if(state.view==="saved")list=list.filter(s=>state.saved.includes(s.index));
 if(state.query){const q=state.query.toLowerCase();list=list.filter(s=>(s[0]+" "+s[3]+" "+s[4].join(" ")).toLowerCase().includes(q))}
 return list;
}
function render(){
 const list=visibleSubjects();$("grid").replaceChildren();
 $("collectionCount").textContent=`${list.length} collections`;
 $("progressStat").textContent=`${state.completed.length} completed lessons`;
 $("listTitle").textContent=state.view==="saved"?"Saved collections":state.view==="general"?"World general knowledge":state.view==="courses"?"Academic courses":state.view==="careers"?"Careers & skills":"Explore all collections";
 $("listHint").textContent=`${list.length} available`;
 if(!list.length){$("grid").append(safeText("div","empty","No matching collections. Try another search or filter."));return}
 list.forEach(s=>{
  const b=safeText("button","card","");b.setAttribute("aria-label",`Open ${s[0]}`);
  b.append(safeText("span","emoji",s[1]),safeText("strong","",s[0]),safeText("small","",s[3]));
  b.addEventListener("click",()=>openSubject(s.index));$("grid").append(b);
 });
}
function openSubject(index){
 const s=SUBJECTS[index],panel=$("detail");panel.replaceChildren();panel.classList.add("show");
 panel.append(safeText("div","muted",`${s[1]} ${s[2]==="general"?"WORLD KNOWLEDGE":s[2]==="careers"?"CAREERS & SKILLS":"ACADEMIC COLLECTION"}`));
 panel.append(safeText("h2","",s[0]),safeText("p","",s[3]),safeText("h3","","Study topics"));
 const ul=document.createElement("ul");
 s[4].forEach((topic,i)=>{const li=document.createElement("li");li.textContent=topic;ul.append(li)});
 panel.append(ul);
 panel.append(safeText("h3","","How to study this collection"));
 const steps=["Begin with introductory definitions and prerequisite concepts.","Use a reliable textbook, university open course or trusted reference for detailed explanations.","Make concise notes, diagrams and flashcards in your own words.","Practice retrieval: explain the concept without looking at your notes.","Check your understanding with exercises and revisit difficult topics."];
 const ol=document.createElement("ol");steps.forEach(t=>ol.append(safeText("li","",t)));panel.append(ol);
 const actions=safeText("div","actions","");
 const save=safeText("button","secondary",state.saved.includes(index)?"★ Saved — remove":"☆ Save collection");
 save.onclick=()=>{state.saved=state.saved.includes(index)?state.saved.filter(x=>x!==index):[...state.saved,index];store();openSubject(index);render()};
 const done=safeText("button","primary",state.completed.includes(index)?"✓ Marked complete":"Mark collection complete");
 done.onclick=()=>{state.completed=state.completed.includes(index)?state.completed.filter(x=>x!==index):[...state.completed,index];store();openSubject(index);render()};
 const readBtn=safeText("button","primary","📖 Read textbook chapters");readBtn.onclick=()=>openReader(index); const quizBtn=safeText("button","secondary","📝 Quiz by category/year");quizBtn.onclick=()=>openQuizChooser(index);
 const close=safeText("button","secondary","Close");close.onclick=()=>panel.classList.remove("show");
 actions.append(readBtn,quizBtn,save,done,close);panel.append(actions);panel.scrollIntoView({behavior:"smooth",block:"start"});
}
function startQuiz(){
 const panel=$("detail");panel.replaceChildren();panel.classList.add("show");state.quizIndex=0;state.quizScore=0;showQuestion();
 panel.scrollIntoView({behavior:"smooth",block:"start"});
}
function showQuestion(){
 const panel=$("detail");panel.replaceChildren();
 panel.append(safeText("div","muted",`PRACTICE QUIZ · QUESTION ${state.quizIndex+1} OF ${QUIZ.length}`));
 const q=QUIZ[state.quizIndex];panel.append(safeText("h2","",q[0]));
 q[1].forEach((answer,i)=>{const b=safeText("button","quiz-option",`${String.fromCharCode(65+i)}. ${answer}`);b.onclick=()=>answerQuestion(i);panel.append(b)});
}
function answerQuestion(choice){
 const q=QUIZ[state.quizIndex],panel=$("detail");panel.replaceChildren();
 const correct=choice===q[2];if(correct)state.quizScore++;
 panel.append(safeText("h2","",correct?"Correct!":"Not quite"),safeText("p","",q[3]));
 const next=safeText("button","primary",state.quizIndex===QUIZ.length-1?"See results":"Next question");
 next.onclick=()=>{state.quizIndex++;if(state.quizIndex>=QUIZ.length)showResults();else showQuestion()};panel.append(next);
}
function showResults(){
 const panel=$("detail");panel.replaceChildren();panel.append(safeText("h2","","Quiz complete"));
 panel.append(safeText("p","",`Your score: ${state.quizScore} out of ${QUIZ.length}.`));
 const restart=safeText("button","primary","Try again");restart.onclick=startQuiz;panel.append(restart);
}
function showProgress(){
 const panel=$("detail");panel.replaceChildren();panel.classList.add("show");
 panel.append(safeText("h2","","Your learning progress"),safeText("p","",`${state.completed.length} of ${SUBJECTS.length} collections marked complete.`));
 const ul=document.createElement("ul");state.completed.forEach(i=>ul.append(safeText("li","",SUBJECTS[i][0])));if(!state.completed.length)ul.append(safeText("li","","No completed collections yet."));panel.append(ul);
 const close=safeText("button","secondary","Close");close.onclick=()=>panel.classList.remove("show");panel.append(close);
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));state.view=b.dataset.view;render()}));
$("search").addEventListener("input",e=>{state.query=e.target.value.trim();render()});
$("quizHome").addEventListener("click",()=>openQuizChooser());$("reviewHome").addEventListener("click",()=>openReader(0));$("progressHome").addEventListener("click",showProgress);
render();
loadLearningContent();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
