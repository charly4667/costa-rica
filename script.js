/* Roc Visioncom — JavaScript vanilla pour HTML statique.
   Le HTML visible est directement dans les trois pages.
   Le bouton de langue alterne italien, français et anglais. */

const EMAILJS_CONFIG = {
  publicKey: "L6SG4a1DJKCm-53pz",
  serviceId: "service_dki3rmx",
  applicationTemplateId: "template_qvt2c2r",
  contactTemplateId: "template_7sln4re",
};

const rates = { personal: 3, business: 3.5, project: 4 };
const TERMS_VERSION = "2026-10-20";
const SIMULATION_MAX_AGE = 24 * 60 * 60 * 1000;
const languages = ["it", "fr", "en"];
let currentLanguage = localStorage.getItem("roc-language") || "it";
if (!languages.includes(currentLanguage)) currentLanguage = "it";

const translations = {
  fr: {
    "Un accompagnamento chiaro, dalla prima idea al progetto.": "Un accompagnement clair, de la première idée au projet.",
    "I tuoi dati vengono trattati con attenzione": "Vos données sont traitées avec attention",
    "Home": "Accueil", "Servizi": "Services", "Il progetto": "Le projet", "Chi siamo": "À propos", "Contatti": "Contact",
    "Richiedi un finanziamento": "Demander un financement", "Scopri i nostri servizi": "Découvrir nos services",
    "SOLUZIONI PER CIÒ CHE CONTA": "DES SOLUTIONS POUR CE QUI COMPTE",
    "Soluzioni finanziarie per trasformare i tuoi progetti in realtà.": "Des solutions financières pour transformer vos projets en réalité.",
    "Un accompagnamento semplice, digitale e trasparente per trovare la soluzione finanziaria più adatta alle tue esigenze.": "Un accompagnement simple, numérique et transparent pour trouver la solution financière la mieux adaptée à vos besoins.",
    "Valutazione personalizzata · Risposta chiara · Nessun impegno iniziale": "Évaluation personnalisée · Réponse claire · Aucun engagement initial",
    "Un progetto, una traiettoria": "Un projet, une trajectoire", "La tua situazione merita di essere compresa.": "Votre situation mérite d’être comprise.", "Scopri di più": "Découvrir plus",
    "Ascolto reale": "Une écoute réelle", "Risposte chiare": "Des réponses claires", "Supporto umano": "Un accompagnement humain", "Approccio responsabile": "Une approche responsable",
    "Ogni progetto comincia da una conversazione": "Chaque projet commence par une conversation", "IL NOSTRO APPROCCIO": "NOTRE APPROCHE",
    "Ogni progetto merita un vero ascolto.": "Chaque projet mérite une vraie écoute.",
    "Partiamo dalla tua realtà, non da una soluzione standard. Ti aiutiamo a capire le possibilità e a compiere il prossimo passo con maggiore chiarezza.": "Nous partons de votre réalité, pas d’une solution standard. Nous vous aidons à comprendre les possibilités et à avancer avec plus de clarté.",
    "Un approccio a misura di persona": "Une approche personnalisée", "Dal primo contatto alla risposta, restiamo disponibili.": "Du premier contact à la réponse, nous restons disponibles.", "La nostra visione": "Notre vision",
    "LE NOSTRE SOLUZIONI": "NOS SOLUTIONS", "Un finanziamento pensato per la tua realtà.": "Un financement pensé pour votre réalité.",
    "Soluzioni indicative per privati, professionisti e imprese. La valutazione definitiva dipende sempre dall’analisi della situazione.": "Des solutions indicatives pour particuliers, professionnels et entreprises. L’évaluation définitive dépend toujours de l’analyse de la situation.",
    "Finanziamento personale": "Financement personnel", "Finanziamento per imprese": "Financement professionnel", "Finanziamento per progetti": "Financement de projets", "Consulenza finanziaria": "Conseil financier",
    "Per un’esigenza personale, una nuova fase o un progetto di vita da affrontare con maggiore serenità.": "Pour un besoin personnel, une nouvelle étape ou un projet de vie à aborder plus sereinement.",
    "Per professionisti e piccole imprese che vogliono sviluppare la propria attività con una visione realistica.": "Pour les professionnels et petites entreprises qui souhaitent développer leur activité avec une vision réaliste.",
    "Per progetti immobiliari, professionali o personali che meritano un’analisi dedicata.": "Pour les projets immobiliers, professionnels ou personnels qui méritent une analyse dédiée.",
    "Un primo orientamento per capire quali informazioni preparare e quali domande porre.": "Un premier échange pour savoir quelles informations préparer et quelles questions poser.",
    "Tasso indicativo": "Taux indicatif", "Prossimo passo": "Prochaine étape", "Parliamone": "Échangeons", "Fai una simulazione": "Faire une simulation",
    "HAI UN PROGETTO?": "VOUS AVEZ UN PROJET ?", "Raccontaci dove vuoi arrivare.": "Parlez-nous de votre objectif.",
    "Presentaci il tuo progetto. Analizzeremo le informazioni fornite e ti guideremo verso le possibilità disponibili, senza promesse automatiche.": "Présentez-nous votre projet. Nous analyserons les informations fournies et vous guiderons vers les possibilités disponibles, sans promesse automatique.",
    "Inizia la tua richiesta": "Commencer votre demande", "I NOSTRI VALORI": "NOS VALEURS", "La fiducia si costruisce con i fatti.": "La confiance se construit par les faits.",
    "Un modo di lavorare italiano, concreto e attento alle persone.": "Une méthode de travail italienne, concrète et attentive aux personnes.",
    "Trasparenza": "Transparence", "Professionalità": "Professionnalisme", "Innovazione": "Innovation", "Affidabilità": "Fiabilité",
    "Più chiarezza, meno complessità.": "Plus de clarté, moins de complexité.", "Processo digitale": "Parcours numérique", "Assistenza personalizzata": "Assistance personnalisée", "Sicurezza dei dati": "Sécurité des données",
    "IL PROCESSO": "LE PARCOURS", "Un percorso semplice, passo dopo passo.": "Un parcours simple, étape par étape.", "Sai sempre cosa succede dopo. Il primo contatto non comporta alcun impegno.": "Vous savez toujours ce qui vient ensuite. Le premier contact est sans engagement.",
    "Presenta il tuo progetto": "Présentez votre projet", "Scegli una simulazione": "Choisissez une simulation", "Invia la richiesta": "Envoyez votre demande", "Valutazione successiva": "Évaluation ultérieure",
    "Un primo scambio per comprendere obiettivi, situazione e necessità.": "Un premier échange pour comprendre vos objectifs, votre situation et vos besoins.",
    "Indica tipo di finanziamento, importo e durata per una stima indicativa.": "Indiquez le type de financement, le montant et la durée pour obtenir une estimation indicative.",
    "Riceviamo le informazioni essenziali e ti ricontattiamo per il seguito.": "Nous recevons les informations essentielles et revenons vers vous pour la suite.",
    "Eventuali documenti o informazioni aggiuntive saranno richiesti solo se necessari.": "Les documents ou informations complémentaires ne seront demandés que si nécessaire.",
    "Un buon accompagnamento non decide al posto tuo: ti aiuta a decidere meglio.": "Un bon accompagnement ne décide pas à votre place : il vous aide à mieux décider.",
    "Cominciamo da una conversazione.": "Commençons par une conversation.", "Scrivici per una domanda generale o per presentarci il tuo progetto.": "Écrivez-nous pour une question générale ou pour nous présenter votre projet.",
    "Sede": "Adresse", "Italia · Su appuntamento": "Italie · Sur rendez-vous", "Telefono e messaggi": "Téléphone et messages", "Chiama": "Appeler", "Spese di istruttoria stimate (1,5%)": "Frais de dossier bancaires estimés (1,5 %)", "Spese bancarie stimate (1,5%)": "Frais bancaires estimés (1,5 %)", "comunicate direttamente dalla banca": "communiqués directement par la banque", "Spese di istruttoria applicate dalla banca": "Frais de dossier appliqués par la banque", "Il nostro team ti contatterà nel più breve tempo possibile via email o WhatsApp, utilizzando i recapiti forniti.": "Notre équipe vous contactera dans les plus brefs délais par e-mail ou WhatsApp, aux coordonnées que vous avez fournies.", "Accetto e dichiaro di aver letto i Termini e Condizioni.": "J’accepte et déclare avoir lu les Conditions générales.", "Leggi i Termini e Condizioni": "Lire les Conditions générales", "Stima pari all’1,5% dell’importo richiesto. La banca comunicherà direttamente beneficiario e modalità. Roc Visioncom non incassa questo importo.": "Estimation égale à 1,5 % du montant demandé. La banque communiquera directement le bénéficiaire et les modalités. Roc Visioncom n’encaisse pas ces frais.", "importo applicato dalla banca, non incluso nella rata": "frais de la banque, non inclus dans la mensualité", "SCRIVICI": "ÉCRIVEZ-NOUS", "Nome e cognome": "Nom et prénom", "Oggetto": "Objet", "Messaggio": "Message",
    "Accetto l’Informativa sulla Privacy.": "J’accepte la politique de confidentialité.", "Invia il messaggio": "Envoyer le message", "Servizi": "Services", "Privacy e informazioni legali": "Confidentialité et informations légales",
    "SIMULATORE": "SIMULATEUR", "Proietta la tua rata in pochi secondi.": "Estimez votre mensualité en quelques secondes.",
    "Scegli il tipo di finanziamento, l’importo e la durata per ottenere una prima stima indicativa.": "Choisissez le type de financement, le montant et la durée pour obtenir une première estimation indicative.",
    "LA TUA PROIEZIONE": "VOTRE PROJECTION", "Alcuni riferimenti per iniziare.": "Quelques repères pour commencer.", "Importo richiesto": "Montant demandé", "Durata desiderata": "Durée souhaitée", "Tipo di finanziamento": "Type de financement",
    "mesi": "mois", "Simulazione indicativa, senza impegno e non costituente un’offerta di credito.": "Simulation indicative, sans engagement et ne constituant pas une offre de crédit.",
    "Rata mensile stimata": "Mensualité estimée", "fuori assicurazione e costi eventuali": "hors assurance et éventuels frais", "Costo totale stimato": "Coût total estimé", "Interessi stimati": "Intérêts estimés", "Piano indicativo": "Plan indicatif", "Piano di ammortamento": "Tableau d’amortissement", "Mese": "Mois", "Rata": "Mensualité", "Interessi": "Intérêts", "Capitale": "Capital", "Saldo": "Solde", "Continua con la richiesta": "Continuer avec la demande",
    "RICHEdi UN FINANZIAMENTO": "DEMANDER UN FINANCEMENT", "RICHIEDI UN FINANZIAMENTO": "DEMANDER UN FINANCEMENT", "Raccontaci ciò che desideri costruire. Il modulo raccoglie le informazioni necessarie per aprire un primo scambio.": "Parlez-nous de ce que vous souhaitez construire. Le formulaire recueille les informations nécessaires pour un premier échange.",
    "UN PRIMO PASSO": "UNE PREMIÈRE ÉTAPE", "La tua richiesta, con chiarezza.": "Votre demande, en toute clarté.", "Risposta personalizzata": "Réponse personnalisée", "Primo scambio senza impegno": "Premier échange sans engagement", "Dati trattati con attenzione": "Données traitées avec attention",
    "La tua privacy è importante": "Votre vie privée est importante", "Tipo di progetto": "Type de projet", "Finalità del finanziamento": "Objet du financement", "Descrizione del progetto": "Description du projet", "Reddito mensile indicativo": "Revenu mensuel indicatif", "Spese mensili indicative": "Dépenses mensuelles indicatives", "Datore di lavoro / attività": "Employeur / activité", "Regione": "Région", "Comune": "Commune", "Professione": "Profession", "Numero di telefono": "Numéro de téléphone", "Tasso applicato": "Taux appliqué", "Durata desiderata (mesi)": "Durée souhaitée (mois)", "Invia la richiesta": "Envoyer la demande"
  },
  en: {
    "Un accompagnamento chiaro, dalla prima idea al progetto.": "Clear support, from the first idea to the finished project.", "I tuoi dati vengono trattati con attenzione": "Your data is handled with care",
    "Home": "Home", "Servizi": "Services", "Il progetto": "The project", "Chi siamo": "About us", "Contatti": "Contact", "Richiedi un finanziamento": "Request financing", "Scopri i nostri servizi": "Discover our services",
    "SOLUZIONI PER CIÒ CHE CONTA": "SOLUTIONS FOR WHAT MATTERS", "Soluzioni finanziarie per trasformare i tuoi progetti in realtà.": "Financial solutions to turn your projects into reality.", "Un accompagnamento semplice, digitale e trasparente per trovare la soluzione finanziaria più adatta alle tue esigenze.": "Simple, digital and transparent support to find the financial solution that fits your needs.", "Valutazione personalizzata · Risposta chiara · Nessun impegno iniziale": "Personal assessment · Clear answer · No initial commitment", "Un progetto, una traiettoria": "One project, one direction", "La tua situazione merita di essere compresa.": "Your situation deserves to be understood.", "Scopri di più": "Discover more", "Ascolto reale": "Real listening", "Risposte chiare": "Clear answers", "Supporto umano": "Human support", "Approccio responsabile": "Responsible approach",
    "Ogni progetto comincia da una conversazione": "Every project starts with a conversation", "IL NOSTRO APPROCCIO": "OUR APPROACH", "Ogni progetto merita un vero ascolto.": "Every project deserves to be truly heard.", "Partiamo dalla tua realtà, non da una soluzione standard. Ti aiutiamo a capire le possibilità e a compiere il prossimo passo con maggiore chiarezza.": "We start from your reality, not a standard solution. We help you understand the possibilities and take the next step with clarity.", "Un approccio a misura di persona": "A personal approach", "Dal primo contatto alla risposta, restiamo disponibili.": "From first contact to answer, we remain available.", "La nostra visione": "Our vision",
    "LE NOSTRE SOLUZIONI": "OUR SOLUTIONS", "Un finanziamento pensato per la tua realtà.": "Financing designed for your reality.", "Soluzioni indicative per privati, professionisti e imprese. La valutazione definitiva dipende sempre dall’analisi della situazione.": "Indicative solutions for individuals, professionals and businesses. Final assessment always depends on reviewing your situation.", "Finanziamento personale": "Personal financing", "Finanziamento per imprese": "Business financing", "Finanziamento per progetti": "Project financing", "Consulenza finanziaria": "Financial guidance", "Per un’esigenza personale, una nuova fase o un progetto di vita da affrontare con maggiore serenità.": "For a personal need, a new chapter or a life project to approach with greater peace of mind.", "Per professionisti e piccole imprese che vogliono sviluppare la propria attività con una visione realistica.": "For professionals and small businesses looking to grow with a realistic view.", "Per progetti immobiliari, professionali o personali che meritano un’analisi dedicata.": "For property, professional or personal projects that deserve dedicated review.", "Un primo orientamento per capire quali informazioni preparare e quali domande porre.": "Initial guidance to understand what information to prepare and which questions to ask.", "Tasso indicativo": "Indicative rate", "Prossimo passo": "Next step", "Parliamone": "Let's talk", "Fai una simulazione": "Run a simulation",
    "HAI UN PROGETTO?": "HAVE A PROJECT?", "Raccontaci dove vuoi arrivare.": "Tell us where you want to go.", "Presentaci il tuo progetto. Analizzeremo le informazioni fornite e ti guideremo verso le possibilità disponibili, senza promesse automatiche.": "Tell us about your project. We will review the information and guide you through the available possibilities, with no automatic promises.", "Inizia la tua richiesta": "Start your request", "I NOSTRI VALORI": "OUR VALUES", "La fiducia si costruisce con i fatti.": "Trust is built through facts.", "Un modo di lavorare italiano, concreto e attento alle persone.": "An Italian way of working: practical and people-focused.", "Trasparenza": "Transparency", "Professionalità": "Professionalism", "Innovazione": "Innovation", "Affidabilità": "Reliability", "Più chiarezza, meno complessità.": "More clarity, less complexity.", "Processo digitale": "Digital process", "Assistenza personalizzata": "Personal support", "Sicurezza dei dati": "Data security", "IL PROCESSO": "THE PROCESS", "Un percorso semplice, passo dopo passo.": "A simple step-by-step journey.", "Sai sempre cosa succede dopo. Il primo contatto non comporta alcun impegno.": "You always know what happens next. The first contact is commitment-free.", "Presenta il tuo progetto": "Present your project", "Scegli una simulazione": "Choose a simulation", "Invia la richiesta": "Submit your request", "Valutazione successiva": "Further assessment", "Un primo scambio per comprendere obiettivi, situazione e necessità.": "A first exchange to understand your goals, situation and needs.", "Indica tipo di finanziamento, importo e durata per una stimate indicativa.": "Choose the financing type, amount and duration for an indicative estimate.", "Riceviamo le informazioni essenziali e ti ricontattiamo per il seguito.": "We receive the essential information and contact you about the next step.", "Eventuali documenti o informazioni aggiuntive saranno richiesti solo se necessari.": "Additional documents or information will only be requested if needed.", "Un buon accompagnamento non decide al posto tuo: ti aiuta a decidere meglio.": "Good support does not decide for you: it helps you decide better.", "Cominciamo da una conversazione.": "Let's start with a conversation.", "Scrivici per una domanda generale o per presentarci il tuo progetto.": "Write to us with a general question or to introduce your project.",                     "Sede": "Location", "Italia · Su appuntamento": "Italy · By appointment", "Telefono e messaggi": "Phone and messages", "Chiama": "Call", "Spese di istruttoria stimate (1,5%)": "Estimated bank processing fee (1.5%)", "Spese bancarie stimate (1,5%)": "Estimated bank fees (1.5%)", "comunicate direttamente dalla banca": "communicated directly by the bank", "Spese di istruttoria applicate dalla banca": "Processing fees charged by the bank", "Il nostro team ti contatterà nel più breve tempo possibile via email o WhatsApp, utilizzando i recapiti forniti.": "Our team will contact you as soon as possible by email or WhatsApp using the contact details you provided.", "Accetto e dichiaro di aver letto i Termini e Condizioni.": "I accept and confirm that I have read the Terms and Conditions.", "Leggi i Termini e Condizioni": "Read the Terms and Conditions", "Stima pari all’1,5% dell’importo richiesto. La banca comunicherà direttamente beneficiario e modalità. Roc Visioncom non incassa questo importo.": "Estimate equal to 1.5% of the requested amount. The bank will communicate the beneficiary and payment details directly. Roc Visioncom does not collect this fee.", "importo applicato dalla banca, non incluso nella rata": "bank fee, not included in the monthly payment", "SCRIVICI": "WRITE TO US", "Nome e cognome": "Full name", "Oggetto": "Subject", "Messaggio": "Message", "Accetto l’Informativa sulla Privacy.": "I accept the Privacy Policy.", "Invia il messaggio": "Send message", "Privacy e informazioni legali": "Privacy and legal information",
    "SIMULATORE": "SIMULATOR", "Proietta la tua rata in pochi secondi.": "Project your payment in seconds.", "Scegli il tipo di finanziamento, l’importo e la durata per ottenere una prima stima indicativa.": "Choose the financing type, amount and duration for an initial indicative estimate.", "LA TUA PROIEZIONE": "YOUR PROJECTION", "Alcuni riferimenti per iniziare.": "A few starting references.", "Importo richiesto": "Requested amount", "Durata desiderata": "Desired duration", "Tipo di finanziamento": "Financing type", "mesi": "months", "Simulazione indicativa, senza impegno e non costituente un’offerta di credito.": "Indicative simulation, without commitment and not a credit offer.", "Rata mensile stimata": "Estimated monthly payment", "fuori assicurazione e costi eventuali": "excluding insurance and possible costs", "Costo totale stimato": "Estimated total cost", "Interessi stimati": "Estimated interest", "Piano indicativo": "Indicative plan", "Piano di ammortamento": "Amortization schedule", "Mese": "Month", "Rata": "Payment", "Interessi": "Interest", "Capitale": "Principal", "Saldo": "Balance", "Continua con la richiesta": "Continue with request",
    "RICHIEDI UN FINANZIAMENTO": "REQUEST FINANCING", "Raccontaci ciò che desideri costruire. Il modulo raccoglie le informazioni necessarie per aprire un primo scambio.": "Tell us what you want to build. The form collects the information needed for an initial exchange.", "UN PRIMO PASSO": "A FIRST STEP", "La tua richiesta, con chiarezza.": "Your request, with clarity.", "Risposta personalizzata": "Personal response", "Primo scambio senza impegno": "Commitment-free first exchange", "Dati trattati con attenzione": "Data handled with care", "La tua privacy è importante": "Your privacy matters", "Tipo di progetto": "Project type", "Finalità del finanziamento": "Financing purpose", "Descrizione del progetto": "Project description", "Reddito mensile indicativo": "Indicative monthly income", "Spese mensili indicative": "Indicative monthly expenses", "Datore di lavoro / attività": "Employer / activity", "Regione": "Region", "Comune": "Town / city", "Professione": "Profession", "Numero di telefono": "Phone number", "Tasso applicato": "Applied rate", "Durata desiderata (mesi)": "Desired duration (months)", "Invia la richiesta": "Send request"
  }
};

const exactTranslations = {
  fr: { "Nome *": "Nom *", "Cognome *": "Prénom *", "Email *": "E-mail *", "Numero di telefono *": "Numéro de téléphone *", "Regione *": "Région *", "Comune *": "Commune *", "Professione *": "Profession *", "Datore di lavoro / attività *": "Employeur / activité *", "Finalità del finanziamento *": "Objet du financement *", "Descrizione del progetto *": "Description du projet *", "Reddito mensile indicativo *": "Revenu mensuel indicatif *", "Spese mensili indicative *": "Dépenses mensuelles indicatives *", "Importo richiesto * (5.000–500.000 €)": "Montant demandé * (5 000–500 000 €)", "Accetto l’Informativa sulla Privacy. *": "J’accepte la politique de confidentialité. *", "Invia la richiesta": "Envoyer la demande" },
  en: { "Nome *": "First name *", "Cognome *": "Last name *", "Email *": "Email *", "Numero di telefono *": "Phone number *", "Regione *": "Region *", "Comune *": "Town / city *", "Professione *": "Profession *", "Datore di lavoro / attività *": "Employer / activity *", "Finalità del finanziamento *": "Financing purpose *", "Descrizione del progetto *": "Project description *", "Reddito mensile indicativo *": "Indicative monthly income *", "Spese mensili indicative *": "Indicative monthly expenses *", "Importo richiesto * (5.000–500.000 €)": "Requested amount * (€5,000–€500,000)", "Accetto l’Informativa sulla Privacy. *": "I accept the Privacy Policy. *", "Invia la richiesta": "Send request" }
};
const extraTranslations = {
  fr: {
    "Simula la tua rata": "Estimez votre mensualité",
    "Per richiedere un finanziamento, completa prima la simulazione.": "Pour demander un financement, veuillez d’abord effectuer une simulation.",
    "Per vedere la stima e continuare, modifica il montant, la durata o il tipo di finanziamento.": "Pour afficher l’estimation et continuer, modifiez le montant, la durée ou le type de financement.",
    "Hai un progetto?": "Vous avez un projet ?",
    "Inizia con una simulazione semplice: vedrai una stima indicativa prima di inviare la tua richiesta.": "Commencez par une simulation simple : vous verrez une estimation indicative avant d’envoyer votre demande.",
    "Simula e richiedi": "Simuler puis faire une demande",
  },
  en: {
    "Simula la tua rata": "Estimate your monthly payment",
    "Per richiedere un finanziamento, completa prima la simulazione.": "To request financing, please complete the simulation first.",
    "Per vedere la stima e continuare, modifica il montant, la durata o il tipo di finanziamento.": "To view the estimate and continue, change the amount, duration, or financing type.",
    "Hai un progetto?": "Have a project?",
    "Inizia con una simulazione semplice: vedrai una stima indicativa prima di inviare la tua richiesta.": "Start with a simple simulation: see an indicative estimate before sending your request.",
    "Simula e richiedi": "Simulate and apply",
  },
};
function translateText(value) { return exactTranslations[currentLanguage]?.[value] || extraTranslations[currentLanguage]?.[value] || translations[currentLanguage]?.[value] || value; }
function applyLanguage(lang) {
  currentLanguage = languages.includes(lang) ? lang : "it";
  localStorage.setItem("roc-language", currentLanguage);
  document.documentElement.lang = currentLanguage;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest("script,style")) continue;
    const source = node.__rocSourceText || node.nodeValue.trim();
    if (!source) continue;
    node.__rocSourceText = source;
    const translated = translateText(source);
    if (translated !== source) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), translated);
  }
  document.querySelectorAll("[data-lang-toggle]").forEach((button) => { button.textContent = `◎ ${currentLanguage.toUpperCase()}`; });
  document.querySelectorAll("[placeholder]").forEach((element) => {
    const source = element.dataset.sourcePlaceholder || element.placeholder;
    element.dataset.sourcePlaceholder = source;
    element.placeholder = translateText(source);
  });
  if (window.refreshSimulator) window.refreshSimulator();
  if (window.refreshApplicationRate) window.refreshApplicationRate();
  if (window.refreshApplicationFee) window.refreshApplicationFee();
}
function setupLanguage() {
  document.querySelectorAll("[data-lang-toggle]").forEach((button) => button.addEventListener("click", (event) => {
    event.preventDefault();
    const next = languages[(languages.indexOf(currentLanguage) + 1) % languages.length];
    applyLanguage(next);
  }));
  applyLanguage(currentLanguage);
}

const euro = (value) => new Intl.NumberFormat(currentLanguage === "fr" ? "fr-FR" : currentLanguage === "en" ? "en-GB" : "it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
const money = (value) => euro(Number(value) || 0);
const feeMoney = (value) => new Intl.NumberFormat(currentLanguage === "fr" ? "fr-FR" : currentLanguage === "en" ? "en-GB" : "it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(Number(value) || 0);
const processingFee = (amount) => (Number(amount) || 0) * 0.015;
function loan(amount, annualRate, months) { const principal = Number(amount) || 0; const n = Number(months) || 1; const monthlyRate = annualRate / 100 / 12; const payment = monthlyRate ? principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -n)) : principal / n; return { payment, total: payment * n, interest: payment * n - principal }; }
function rateFor(value) { return rates[value] || 3; }
function readSavedSimulation() {
  let simulation;
  try {
    simulation = JSON.parse(localStorage.getItem("roc-simulation") || "null");
  } catch (error) {
    console.error("Simulation locale non valida.", error);
    localStorage.removeItem("roc-simulation");
    return null;
  }

  if (!simulation || simulation.version !== 1 || !rates[simulation.financing_type]) return null;
  const amount = Number(simulation.requested_amount);
  const duration = Number(simulation.duration_months);
  const age = Date.now() - Number(simulation.simulated_at);
  if (
    !Number.isFinite(amount) || amount < 5000 || amount > 500000 ||
    !Number.isInteger(duration) || duration < 12 || duration > 120 ||
    !Number.isFinite(age) || age < 0 || age > SIMULATION_MAX_AGE
  ) {
    localStorage.removeItem("roc-simulation");
    return null;
  }
  return simulation;
}

function setupMenu() {
  const button = document.querySelector("[data-menu-toggle]"); const panel = document.querySelector(".mobile-panel"); if (!button || !panel) return;
  button.addEventListener("click", () => { const open = panel.classList.toggle("open"); button.setAttribute("aria-expanded", String(open)); });
  panel.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => panel.classList.remove("open")));
}
function setupFinancingEntryLinks() {
  document.querySelectorAll('a[href="formulaire.html"]:not([data-contact-form-link])').forEach((link) => {
    link.href = "simulateur.html";
  });

  const homeCta = document.querySelector(".hero-actions .button-primary");
  if (homeCta && document.body.dataset.page === "home") {
    homeCta.href = "simulateur.html";
    homeCta.dataset.sourceText = "Simula la tua rata";
    homeCta.firstChild.textContent = "Simula la tua rata ";
  }
}
function setupHomeSimulationCta() {
  if (document.body.dataset.page !== "home") return;
  const services = document.querySelector("#servizi");
  if (!services) return;

  const section = document.createElement("section");
  section.className = "section home-simulation-cta";
  const container = document.createElement("div");
  container.className = "container";
  const box = document.createElement("div");
  box.className = "cta-box";
  const copy = document.createElement("div");
  const eyebrow = document.createElement("span");
  eyebrow.className = "eyebrow light";
  eyebrow.textContent = "UN PRIMO PASSO";
  const heading = document.createElement("h2");
  heading.textContent = "Hai un progetto?";
  const paragraph = document.createElement("p");
  paragraph.textContent = "Inizia con una simulazione semplice: vedrai una stima indicativa prima di inviare la tua richiesta.";
  const button = document.createElement("a");
  button.className = "button button-light";
  button.href = "simulateur.html";
  button.textContent = "Simula e richiedi";
  copy.append(eyebrow, heading, paragraph);
  box.append(copy, button);
  container.append(box);
  section.append(container);
  services.after(section);
}
function setupPhoneContacts() {
  const phoneNumber = "+1 873 727 5032";
  const phoneHref = "+18737275032";
  const whatsappHref = `https://wa.me/18737275032?text=${encodeURIComponent("Buongiorno, vorrei ricevere informazioni.")}`;

  const makeLink = (label, href, external = false) => {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    if (external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    return link;
  };

  document.querySelectorAll(".footer-grid > div:nth-child(3)").forEach((contacts) => {
    const actions = document.createElement("div");
    actions.className = "footer-contact-actions";
    actions.append(
      makeLink(phoneNumber, `tel:${phoneHref}`),
      makeLink("WhatsApp", whatsappHref, true),
      makeLink("SMS", `sms:${phoneHref}`)
    );
    contacts.append(actions);
  });

  const contactList = document.querySelector(".contact-list");
  if (contactList) {
    const phoneContact = document.createElement("div");
    phoneContact.className = "contact-phone";
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "☎";
    const details = document.createElement("div");
    const label = document.createElement("small");
    label.textContent = "Telefono e messaggi";
    const number = makeLink(phoneNumber, `tel:${phoneHref}`);
    number.className = "contact-phone-number";
    const actions = document.createElement("div");
    actions.className = "contact-channel-links";
    actions.append(
      makeLink("Chiama", `tel:${phoneHref}`),
      makeLink("WhatsApp", whatsappHref, true),
      makeLink("SMS", `sms:${phoneHref}`)
    );
    details.append(label, number, actions);
    phoneContact.append(icon, details);
    contactList.append(phoneContact);
  }
}
function setupConditionsPage() {
  const content = document.querySelector(".legal-content");
  if (!content || document.body.dataset.page !== "conditions") return;

  const section = document.createElement("section");
  const heading = document.createElement("h2");
  heading.textContent = "4. Spese di istruttoria applicate dalla banca";
  const paragraph = document.createElement("p");
  paragraph.textContent = "Per le richieste di finanziamento, la banca incaricata del trasferimento dei fondi applica spese di istruttoria pari all’1,5% dell’importo richiesto. Il calcolo è: importo richiesto × 0,015. Per esempio, su 10.000 € le spese stimate sono 150 €; su 25.000 € sono 375 €. L’importo mostrato sul sito è una stima basata sull’importo richiesto. La banca comunicherà direttamente al richiedente il beneficiario, le modalità e il momento dell’eventuale pagamento prima di qualsiasi transazione. Roc Visioncom non incassa queste spese e non richiede pagamenti, coordinate bancarie o documenti di pagamento attraverso questo sito. Prima di effettuare un pagamento, il richiedente deve verificare la richiesta contattando la banca tramite recapiti ufficiali reperiti in modo indipendente e può rivolgersi a un consulente per chiarimenti. L’invio di una richiesta non obbliga a pagare né garantisce l’approvazione o l’erogazione del finanziamento.";
  section.append(heading, paragraph);

  const numberedSections = content.querySelectorAll(":scope > section");
  const nextSection = numberedSections[3];
  if (nextSection) {
    nextSection.before(section);
    numberedSections.forEach((item, index) => {
      if (index >= 3) {
        const title = item.querySelector("h2");
        const match = title?.textContent.match(/^(\d+)\.\s/);
        if (match) title.textContent = title.textContent.replace(/^\d+\./, `${Number(match[1]) + 1}.`);
      }
    });
  } else {
    content.append(section);
  }
}
function setupApplicationTerms(form) {
  const privacyLabel = form.querySelector('input[name="privacy_accepted"]')?.closest("label");
  const amountField = form.querySelector('[name="requested_amount"]')?.closest(".form-field");
  if (!privacyLabel || !amountField) return;

  const feeField = document.createElement("div");
  feeField.className = "form-field fee-field";
  const feeLabel = document.createElement("label");
  feeLabel.htmlFor = "application-fee";
  feeLabel.textContent = "Spese di istruttoria stimate (1,5%)";
  const feeInput = document.createElement("input");
  feeInput.id = "application-fee";
  feeInput.name = "application_fee";
  feeInput.readOnly = true;
  feeInput.setAttribute("aria-describedby", "application-fee-note");
  const feeNote = document.createElement("p");
  feeNote.id = "application-fee-note";
  feeNote.className = "fee-disclosure";
  feeNote.textContent = "Stima pari all’1,5% dell’importo richiesto. La banca comunicherà direttamente beneficiario e modalità. Roc Visioncom non incassa questo importo.";
  feeField.append(feeLabel, feeInput, feeNote);
  amountField.after(feeField);

  const amountInput = form.querySelector('[name="requested_amount"]');
  const updateFee = () => {
    feeInput.value = feeMoney(processingFee(amountInput.value));
  };
  amountInput.addEventListener("input", updateFee);
  updateFee();
  window.refreshApplicationFee = updateFee;

  const termsLabel = document.createElement("label");
  termsLabel.className = "checkbox-field terms-checkbox";
  const termsCheckbox = document.createElement("input");
  termsCheckbox.type = "checkbox";
  termsCheckbox.name = "terms_accepted";
  termsCheckbox.value = "yes";
  termsCheckbox.required = true;
  const termsText = document.createElement("span");
  termsText.append(document.createTextNode("Accetto e dichiaro di aver letto i Termini e Condizioni. "));
  const termsLink = document.createElement("a");
  termsLink.href = "conditions.html";
  termsLink.target = "_blank";
  termsLink.rel = "noopener";
  termsLink.textContent = "Leggi i Termini e Condizioni";
  termsText.append(termsLink);
  termsLabel.append(termsCheckbox, termsText);

  const versionField = document.createElement("input");
  versionField.type = "hidden";
  versionField.name = "terms_version";
  versionField.value = TERMS_VERSION;
  const acceptedAtField = document.createElement("input");
  acceptedAtField.type = "hidden";
  acceptedAtField.name = "terms_accepted_at";
  termsCheckbox.addEventListener("change", () => {
    acceptedAtField.value = termsCheckbox.checked ? new Date().toISOString() : "";
  });
  privacyLabel.before(termsLabel, versionField, acceptedAtField);
}
function setupSimulator() {
  const amount = document.querySelector("#loan-amount");
  const months = document.querySelector("#loan-months");
  const type = document.querySelector("#loan-type");
  const body = document.querySelector("#amortization-body");
  if (!amount || !months || !type || !body) return;
  amount.type = "number";
  amount.classList.add("number-input");
  amount.step = "1";
  amount.inputMode = "decimal";
  months.type = "number";
  months.classList.add("number-input");
  months.step = "1";
  months.inputMode = "numeric";
  const continueButton = document.querySelector("#continue-request");
  let hasEditedSimulation = false;
  const simulationHint = document.createElement("p");
  simulationHint.className = "simulation-hint";
  simulationHint.textContent = "Per vedere la stima e continuare, modifica il montant, la durata o il tipo di finanziamento.";
  continueButton?.before(simulationHint);
  const results = document.querySelector(".result-cards");
  const feeCard = document.createElement("div");
  feeCard.className = "result-card fee-result";
  feeCard.innerHTML = '<span>Spese di istruttoria stimate (1,5%)</span><strong id="simulator-fee-result"></strong><small>importo applicato dalla banca, non incluso nella rata</small>';
  results?.classList.add("simulator-results");
  results?.append(feeCard);
  if (new URLSearchParams(window.location.search).get("required") === "1") {
    const notice = document.createElement("p");
    notice.className = "form-status error simulation-required";
    notice.textContent = "Per richiedere un finanziamento, completa prima la simulazione.";
    document.querySelector(".calculator-layout")?.before(notice);
  }

  const updateSchedule = (principal, annualRate, duration) => {
    const monthlyRate = annualRate / 100 / 12;
    const scheduledPayment = loan(principal, annualRate, duration).payment;
    let balance = principal;
    const rows = document.createDocumentFragment();

    for (let month = 1; month <= duration; month += 1) {
      const interest = balance * monthlyRate;
      const capital = month === duration ? balance : Math.min(balance, scheduledPayment - interest);
      const payment = capital + interest;
      balance = Math.max(0, balance - capital);
      const row = document.createElement("tr");

      [String(month), money(payment), money(interest), money(capital), money(balance)].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      rows.append(row);
    }

    body.replaceChildren(rows);
  };

  const update = () => {
    const rate = rateFor(type.value);
    const duration = Number(months.value);
    const principal = Number(amount.value);
    const isValid = amount.value !== "" && amount.checkValidity() && months.value !== "" && months.checkValidity();
    if (continueButton) continueButton.disabled = !isValid || !hasEditedSimulation;
    simulationHint.hidden = hasEditedSimulation;
    if (!isValid) {
      document.querySelector("#monthly-result").textContent = "—";
      document.querySelector("#total-result").textContent = "—";
      document.querySelector("#interest-result").textContent = "—";
      document.querySelector("#simulator-fee-result").textContent = "—";
      body.replaceChildren();
      return;
    }
    const result = loan(principal, rate, duration);
    document.querySelector("#rate-output").textContent = `${rate.toFixed(2).replace(".", ",")} %`;
    document.querySelector("#table-rate").textContent = `${rate.toFixed(2).replace(".", ",")} %`;
    document.querySelector("#monthly-result").textContent = money(result.payment);
    document.querySelector("#total-result").textContent = money(result.total);
    document.querySelector("#interest-result").textContent = money(result.interest);
    document.querySelector("#simulator-fee-result").textContent = feeMoney(processingFee(principal));
    updateSchedule(principal, rate, duration);
  };

  window.refreshSimulator = update;
  [amount, months, type].forEach((element) => element.addEventListener("input", () => {
    hasEditedSimulation = true;
    update();
  }));
  [amount, months].forEach((element) => element.addEventListener("change", () => {
    hasEditedSimulation = true;
    if (element.value !== "") {
      element.value = String(Math.min(Number(element.max), Math.max(Number(element.min), Number(element.value))));
    }
    update();
  }));
  continueButton?.addEventListener("click", () => {
    if (!amount.checkValidity() || !months.checkValidity()) {
      amount.reportValidity();
      months.reportValidity();
      return;
    }
    const rate = rateFor(type.value);
    const result = loan(amount.value, rate, months.value);
    localStorage.setItem("roc-simulation", JSON.stringify({
      version: 1,
      financing_type: type.value,
      requested_amount: amount.value,
      duration_months: months.value,
      annual_rate: `${rate.toFixed(2)} %`,
      estimated_payment: money(result.payment),
      estimated_total: money(result.total),
      estimated_interest: money(result.interest),
      application_fee: feeMoney(processingFee(amount.value)),
      simulated_at: Date.now(),
    }));
    window.location.href = "formulaire.html";
  });
  update();
}
function setupApplicationForm() {
  const form = document.querySelector("#application-form");
  if (!form) return;
  const simulation = readSavedSimulation();
  if (!simulation) {
    window.location.replace("simulateur.html?required=1");
    return;
  }
  const field = (name) => form.querySelector(`[name="${name}"]`);
  setupApplicationTerms(form);
  ["financing_type", "requested_amount", "duration_months"].forEach((name) => {
    if (field(name)) field(name).value = simulation[name];
  });
  const requestedAmount = field("requested_amount");
  requestedAmount.step = "1";
  const financingType = field("financing_type");
  const durationMonths = field("duration_months");
  const annualRate = field("annual_rate");
  const estimatedPayment = field("estimated_payment");
  const estimatedTotal = field("estimated_total");
  [financingType, requestedAmount, durationMonths, annualRate, estimatedPayment, estimatedTotal].forEach((input) => {
    if (input instanceof HTMLInputElement) input.readOnly = true;
  });
  const finance = field("financing_type");
  finance.disabled = true;
  const submittedFinance = document.createElement("input");
  submittedFinance.type = "hidden";
  submittedFinance.name = "financing_type";
  submittedFinance.value = simulation.financing_type;
  finance.after(submittedFinance);
  const amount = field("requested_amount");
  const duration = field("duration_months");
  amount.step = "1";
  const updateEstimate = () => {
    if (!amount.checkValidity() || !duration.checkValidity()) return;
    const rate = rateFor(finance.value);
    const result = loan(amount.value, rate, duration.value);
    field("annual_rate").value = `${rate.toFixed(2)} %`;
    field("estimated_payment").value = money(result.payment);
    field("estimated_total").value = money(result.total);
    if (window.refreshApplicationFee) window.refreshApplicationFee();
  };
  window.refreshApplicationRate = updateEstimate;
  updateEstimate();
  setupEmailForm(form, "application-status", EMAILJS_CONFIG.applicationTemplateId, "application");
}
function setupContactForm() { const form = document.querySelector("#contact-form"); if (form) setupEmailForm(form, "contact-status", EMAILJS_CONFIG.contactTemplateId, "contact"); }
function setupEmailForm(form, statusId, templateId, kind) {
  form.addEventListener("submit", async (event) => { event.preventDefault(); const status = document.querySelector(`#${statusId}`); const honeypot = form.querySelector('[name="website"]'); if (honeypot?.value) return; if (!form.checkValidity()) { form.reportValidity(); return; } if (EMAILJS_CONFIG.publicKey.startsWith("YOUR_") || EMAILJS_CONFIG.serviceId.startsWith("YOUR_") || templateId.startsWith("YOUR_")) { status.textContent = currentLanguage === "fr" ? "Configurez d’abord les clés EmailJS dans script.js." : currentLanguage === "en" ? "Configure the EmailJS keys in script.js first." : "Configura prima le chiavi EmailJS nel file script.js."; status.className = "form-status error"; return; } status.textContent = currentLanguage === "fr" ? "Envoi en cours…" : currentLanguage === "en" ? "Sending…" : "Invio in corso…"; const data = Object.fromEntries(new FormData(form).entries()); data.submitted_at = new Date().toLocaleString(currentLanguage === "fr" ? "fr-FR" : currentLanguage === "en" ? "en-GB" : "it-IT"); data.reply_to = data.email || data.contact_email || ""; try { await emailjs.send(EMAILJS_CONFIG.serviceId, templateId, data); status.textContent = kind === "application" ? (currentLanguage === "fr" ? "Merci. Votre demande a été envoyée." : currentLanguage === "en" ? "Thank you. Your request was sent." : "Grazie. La tua richiesta è stata inviata.") : (currentLanguage === "fr" ? "Merci. Votre message a été envoyé." : currentLanguage === "en" ? "Thank you. Your message was sent." : "Grazie. Il tuo messaggio è stato inviato."); status.className = "form-status success"; form.reset();   if (kind === "application") { localStorage.setItem("roc-application-result", JSON.stringify({ first_name: data.first_name || "", last_name: data.last_name || "", financing_type: data.financing_type || "", estimated_payment: data.estimated_payment || "", estimated_total: data.estimated_total || "", application_fee: data.application_fee || "" })); localStorage.removeItem("roc-simulation"); setTimeout(() => { window.location.href = "confirmation.html"; }, 1400); } } catch (error) { console.error(error); status.textContent = currentLanguage === "fr" ? "L’envoi a échoué. Vérifiez la configuration EmailJS." : currentLanguage === "en" ? "Sending failed. Check the EmailJS configuration." : "Invio non riuscito. Controlla la configurazione EmailJS."; status.className = "form-status error"; } });
}

function setupConfirmationPage() {
  const summary = document.querySelector("#confirmation-summary"); if (!summary) return;
  const followup = document.createElement("p");
  followup.className = "confirmation-followup";
  followup.textContent = "Il nostro team ti contatterà nel più breve tempo possibile via email o WhatsApp, utilizzando i recapiti forniti.";
  document.querySelector(".confirmation-card .form-disclaimer")?.before(followup);
  const emptyMessage = document.querySelector("#confirmation-empty");
  const result = JSON.parse(localStorage.getItem("roc-application-result") || "null");
  if (!result) return;
  const financeLabels = { personal: "Finanziamento personale", business: "Finanziamento per imprese", project: "Finanziamento per progetti" };
  const fullName = `${result.first_name || ""} ${result.last_name || ""}`.trim();
  const nameEl = document.querySelector("#confirmation-name"); if (nameEl) nameEl.textContent = fullName || "—";
  const typeEl = document.querySelector("#confirmation-type"); if (typeEl) typeEl.textContent = translateText(financeLabels[result.financing_type] || result.financing_type || "—");
  const paymentEl = document.querySelector("#confirmation-payment"); if (paymentEl) paymentEl.textContent = result.estimated_payment || "—";
  summary.hidden = false;
  if (emptyMessage) emptyMessage.hidden = true;
  localStorage.removeItem("roc-application-result");
}

document.addEventListener("DOMContentLoaded", () => { if (window.emailjs && !EMAILJS_CONFIG.publicKey.startsWith("YOUR_")) emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey }); setupFinancingEntryLinks(); setupHomeSimulationCta(); setupMenu(); setupPhoneContacts(); setupConditionsPage(); setupSimulator(); setupApplicationForm(); setupContactForm(); setupConfirmationPage(); setupLanguage(); });
