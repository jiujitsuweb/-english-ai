(()=> {
  const $ = id => document.getElementById(id);
  const config = window.APP_CONFIG || {};
  const ready = !!(config.URL && config.KEY && !config.URL.includes("COLE_") && !config.KEY.includes("COLE_"));
  let db = null, toastTimer = null, currentPhrase = 0, currentLevel = "Iniciante";

  const lessons = {
    "Iniciante": {
      title:"Cumprimentos em inglês", intro:"Aprenda a cumprimentar alguém e iniciar uma conversa.",
      phrases:[
        ["Good morning!","gud mór-nin","Bom dia!"],
        ["Good afternoon!","gud éf-ter-nún","Boa tarde!"],
        ["Good evening!","gud ív-nin","Boa noite! (ao chegar)"],
        ["How are you?","ráu ar iú","Como você está?"]
      ]
    },
    "Intermediário": {
      title:"Conversas do dia a dia", intro:"Use expressões comuns em situações cotidianas.",
      phrases:[
        ["What do you do?","uót du iú du","O que você faz?"],
        ["I'm looking for a job.","áim lú-kin for a djób","Estou procurando um emprego."],
        ["Could you help me?","kud iú rélp mi","Você poderia me ajudar?"],
        ["That sounds great!","dét sáunds greit","Isso parece ótimo!"]
      ]
    },
    "Avançado": {
      title:"Expresse suas opiniões", intro:"Pratique frases para argumentar e desenvolver ideias.",
      phrases:[
        ["From my point of view...","from mái point óv viú","Do meu ponto de vista..."],
        ["I strongly agree with you.","ái stróng-li agrí uíth iú","Concordo plenamente com você."],
        ["It depends on the situation.","it dipénds on dhâ sitchuêichân","Depende da situação."],
        ["Let me explain what I mean.","lét mi ekspléin uót ái mín","Deixe-me explicar o que quero dizer."]
      ]
    }
  };

  const vocabulary = [
    ["Hello","Olá","relôu","Cumprimentos"],["Water","Água","uóter","Básico"],
    ["Light","Luz","láit","Básico"],["Thank you","Obrigado(a)","thénk iú","Cumprimentos"],
    ["House","Casa","ráus","Básico"],["Beautiful","Bonito(a)","biútiful","Adjetivos"],
    ["Friend","Amigo(a)","frénd","Pessoas"],["Good morning","Bom dia","gud mór-nin","Cumprimentos"],
    ["Food","Comida","fúd","Básico"],["Happy","Feliz","répi","Adjetivos"],
    ["Work","Trabalho","uârk","Básico"],["Family","Família","fémili","Pessoas"]
  ];

  function showToast(message) {
    const el = $("toast"); if (!el) return;
    el.textContent = message; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.remove("show"),3000);
  }
  function setAuthTab(signup) {
    $("signupForm").classList.toggle("hide",!signup);
    $("loginForm").classList.toggle("hide",signup);
    $("signupTab").classList.toggle("active",signup);
    $("loginTab").classList.toggle("active",!signup);
    $("authMsg").textContent = "";
  }
  $("loginTab").addEventListener("click",()=>setAuthTab(false));
  $("signupTab").addEventListener("click",()=>setAuthTab(true));

  function navigate(view) {
    document.querySelectorAll(".view").forEach(section=>section.classList.add("hide"));
    const target = $(view); if (target) target.classList.remove("hide");
    document.querySelectorAll(".nav-item").forEach(button=>button.classList.toggle("active",button.dataset.view===view));
    const active = document.querySelector(`.nav-item[data-view="${view}"]`);
    $("currentSection").textContent = active ? active.textContent.trim() : "Minha conta";
    $("sidebar").classList.remove("open");
    if (view==="progress") syncProgressTime();
  }
  document.querySelectorAll(".nav-item").forEach(button=>button.addEventListener("click",()=>navigate(button.dataset.view)));
  document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>navigate(button.dataset.go)));
  $("menuToggle").addEventListener("click",()=>$("sidebar").classList.toggle("open"));

  function openApp(user) {
    $("authScreen").classList.add("hide"); $("appScreen").classList.remove("hide");
    const name = user.user_metadata?.display_name || user.email?.split("@")[0] || "aluno";
    $("studentName").textContent = name; $("topName").textContent = name;
    $("accountName").textContent = name; $("accountEmail").textContent = user.email || "";
    $("avatar").textContent = name.charAt(0).toUpperCase(); $("accountAvatar").textContent = name.charAt(0).toUpperCase();
    refreshTime(); navigate("home");
  }
  function formatTime(seconds) {
    const n = Math.max(0,Number(seconds)||0);
    return String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");
  }
  async function refreshTime() {
    if (!db) return;
    const {data,error} = await db.rpc("get_my_daily_status");
    if (!error && data && Number.isFinite(Number(data.seconds_remaining))) {
      $("timeLeft").textContent = formatTime(data.seconds_remaining);
      $("progressTime").textContent = formatTime(data.seconds_remaining);
    }
  }
  function syncProgressTime(){ $("progressTime").textContent=$("timeLeft").textContent; }

  $("signupForm").addEventListener("submit",async event=>{
    event.preventDefault();
    if(!db){$("authMsg").textContent="Não foi possível conectar ao serviço de contas.";return;}
    const name=$("name").value.trim(), password=$("password").value;
    if(name.length<2||password.length<9){$("authMsg").textContent="Confira seu nome e use uma senha com pelo menos 9 caracteres.";return;}
    const {data,error}=await db.auth.signUp({email:$("email").value.trim().toLowerCase(),password,options:{data:{display_name:name}}});
    $("authMsg").textContent=error?error.message:"Conta criada! Confira seu e-mail para confirmar o cadastro.";
    if(data.session&&data.user)openApp(data.user);
  });
  $("loginForm").addEventListener("submit",async event=>{
    event.preventDefault();
    if(!db){$("authMsg").textContent="Não foi possível conectar ao serviço de contas.";return;}
    const {data,error}=await db.auth.signInWithPassword({email:$("loginEmail").value.trim().toLowerCase(),password:$("loginPassword").value});
    if(error){$("authMsg").textContent="E-mail ou senha incorretos. Confira seus dados e tente novamente.";return;}
    openApp(data.user);
  });
  $("forgot").addEventListener("click",async()=>{
    if(!db){$("authMsg").textContent="Serviço de recuperação indisponível.";return;}
    const email=$("loginEmail").value.trim();
    if(!email){$("authMsg").textContent="Digite seu e-mail primeiro.";return;}
    const {error}=await db.auth.resetPasswordForEmail(email);
    $("authMsg").textContent=error?error.message:"Se o e-mail estiver cadastrado, você receberá um link de recuperação.";
  });
  $("logout").addEventListener("click",async()=>{if(db)await db.auth.signOut();location.reload();});

  function renderPhrase(){
    const lesson=lessons[currentLevel], phrase=lesson.phrases[currentPhrase];
    $("lessonTitle").textContent=lesson.title; $("lessonIntro").textContent=lesson.intro;
    $("phraseEnglish").textContent=phrase[0]; $("phraseSound").textContent=phrase[1];
    $("phraseTranslation").textContent=phrase[2]; $("phraseCount").textContent=(currentPhrase+1)+" / "+lesson.phrases.length;
    $("prevPhrase").disabled=currentPhrase===0; $("nextPhrase").textContent=currentPhrase===lesson.phrases.length-1?"Recomeçar ↻":"Próxima →";
  }
  document.querySelectorAll(".level-pill").forEach(button=>button.addEventListener("click",()=>{
    currentLevel=button.dataset.level; currentPhrase=0;
    document.querySelectorAll(".level-pill").forEach(item=>item.classList.toggle("selected",item===button));
    renderPhrase();
  }));
  $("prevPhrase").addEventListener("click",()=>{if(currentPhrase>0){currentPhrase--;renderPhrase();}});
  $("nextPhrase").addEventListener("click",()=>{const max=lessons[currentLevel].phrases.length-1;currentPhrase=currentPhrase>=max?0:currentPhrase+1;renderPhrase();});
  renderPhrase();

  document.querySelectorAll(".answer").forEach(button=>button.addEventListener("click",()=>{
    const correct=button.dataset.answer==="1";
    $("answerMsg").textContent=correct?"Muito bem! ✨ Você acertou.":"Quase! Tente novamente. Dica: “evening” é o período da noite.";
    $("answerMsg").style.color=correct?"#24966b":"#c17b31";
  }));

  function renderWords(filter=""){
    const grid=$("wordGrid"); grid.replaceChildren();
    const found=vocabulary.filter(item=>item.join(" ").toLowerCase().includes(filter.toLowerCase()));
    $("wordCount").textContent=found.length+" palavras";
    found.forEach(item=>{
      const card=document.createElement("article");card.className="word-card";
      const category=document.createElement("small");category.textContent=item[3].toUpperCase();
      const word=document.createElement("h3");word.textContent=item[0];
      const meaning=document.createElement("p");meaning.textContent=item[1];
      const pron=document.createElement("span");pron.className="pronunciation";pron.textContent="Pronúncia: "+item[2];
      card.append(category,word,meaning,pron);grid.append(card);
    });
    if(!found.length){const empty=document.createElement("p");empty.textContent="Nenhuma palavra encontrada.";grid.append(empty);}
  }
  $("wordSearch").addEventListener("input",event=>renderWords(event.target.value));
  renderWords();

  $("chatForm").addEventListener("submit",event=>{
    event.preventDefault();const value=$("chatText").value.trim();if(!value)return;
    const log=$("chatLog");
    const message=document.createElement("div");message.className="chat-message user";
    const label=document.createElement("span");label.className="bubble-label";label.textContent="VOCÊ";
    const text=document.createElement("p");text.textContent=value;message.append(label,text);log.append(message);
    $("chatText").value="";log.scrollTop=log.scrollHeight;
    const status=document.createElement("div");status.className="chat-message tutor";
    const statusLabel=document.createElement("span");statusLabel.className="bubble-label";statusLabel.textContent="PROFESSOR";
    const statusText=document.createElement("p");statusText.textContent="A conversa com o professor IA ainda não está conectada. Esta tela já está pronta; falta integrar o serviço de IA no servidor para responder às suas mensagens.";
    status.append(statusLabel,statusText);log.append(status);log.scrollTop=log.scrollHeight;
  });

  document.querySelectorAll(".vip-select").forEach(button=>button.addEventListener("click",async()=>{
    const plan=button.dataset.plan,price=button.dataset.price;
    $("vipMsg").textContent="Você selecionou "+price+". A solicitação de pagamento ainda não está ativa; a integração Pix será adicionada antes de receber cobranças.";
    showToast("Plano selecionado: "+price);
    if(db){
      const {error}=await db.from("payment_requests").insert({plan_code:plan,amount_cents:plan==="weekly"?1000:plan==="monthly"?5000:50000});
      if(!error)$("vipMsg").textContent="Plano selecionado: "+price+". Sua solicitação foi registrada como pendente. A cobrança Pix ainda precisa ser integrada.";
      else if(error.code!=="42501")$("vipMsg").textContent="Plano selecionado: "+price+". Ainda não foi possível registrar a solicitação no sistema.";
    }
  }));

  if(ready&&window.supabase){
    db=window.supabase.createClient(config.URL,config.KEY);
    db.auth.getSession().then(({data})=>{if(data.session)openApp(data.session.user);});
    db.auth.onAuthStateChange((event,session)=>{if(event==="SIGNED_OUT")location.reload();});
  } else {
    $("authMsg").textContent="A conexão de acesso ainda não está configurada.";
  }
})();
