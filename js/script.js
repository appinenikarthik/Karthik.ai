// animate skill bars on scroll into view
  const bars = document.querySelectorAll('.bar-fill');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.style.width = e.target.style.width; // trigger already-set width transition
        e.target.classList.add('filled');
      }
    });
  },{threshold:0.3});
  bars.forEach(b=>{
    const w = b.style.width;
    b.style.width = '0%';
    obs.observe(b);
    b.dataset.target = w;
  });
  const obs2 = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.style.width = e.target.dataset.target; }
    });
  },{threshold:0.3});
  bars.forEach(b=>obs2.observe(b));

  // canned AI assistant responses (static, content drawn directly from resume)
  const answers = {
    "what projects has karthik built?": "Karthik has built 3 main AI projects: a CNN-based Crop Disease Detection system (90% accuracy), an NLP-powered Resume Analyzer (85% accuracy) using spaCy NER, and a Conversational AI Chatbot using Gemini API + LangChain with RAG.",
    "what is his tech stack?": "Python, TensorFlow, Scikit-learn, Keras, OpenCV, spaCy, NLTK, LangChain, NumPy/Pandas for data work, MySQL for databases, and AWS/Azure for cloud. Tools-wise: Git, GitHub, VS Code, and Google Colab.",
    "why should i hire karthik?": "Karthik combines hands-on ML/DL/NLP/GenAI project experience with real shipped accuracy metrics (90%, 85%), hackathon experience, and a Google Student Ambassador background — showing both technical depth and the ability to communicate AI concepts clearly.",
    "tell me about the resume analyzer": "It's an NLP web app that compares resumes against job descriptions, using spaCy NER for skill extraction and generating personalized recommendations — built with Python, Scikit-learn, spaCy, NLTK, and Pandas, achieving 85% accuracy."
  };

  function addMsg(text, cls){
    const body = document.getElementById('chatBody');
    const div = document.createElement('div');
    div.className = 'msg ' + cls;
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  function askBot(q){
    addMsg(q, 'user');
    const key = q.toLowerCase();
    setTimeout(()=>{
      const reply = answers[key] || "That's a great question — feel free to reach out to Karthik directly via email for specifics on that!";
      addMsg(reply, 'bot');
    }, 400);
  }

  function askCustom(){
    const input = document.getElementById('chatInput');
    const val = input.value.trim();
    if(!val) return;
    addMsg(val, 'user');
    input.value = '';
    setTimeout(()=>{
      const lower = val.toLowerCase();
      let reply = "I'm a simple demo assistant for now — for detailed answers, reach out to Karthik directly at appinenikarthik@gmail.com.";
      for(const k in answers){
        if(lower.includes('project')) { reply = answers["what projects has karthik built?"]; break; }
        if(lower.includes('stack') || lower.includes('skill')) { reply = answers["what is his tech stack?"]; break; }
        if(lower.includes('hire') || lower.includes('why')) { reply = answers["why should i hire karthik?"]; break; }
        if(lower.includes('resume')) { reply = answers["tell me about the resume analyzer"]; break; }
      }
      addMsg(reply, 'bot');
    }, 400);
  }

  document.getElementById('chatInput').addEventListener('keypress', function(e){
    if(e.key === 'Enter') askCustom();
  });
