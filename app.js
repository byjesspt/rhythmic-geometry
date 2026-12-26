(() => {
  "use strict";
  let promptEvent=null, installButton=null;
  function standalone(){
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone===true;
  }
  function showInstall(){
    if(!installButton)return;
    installButton.hidden=standalone()||!promptEvent;
  }
  window.addEventListener("beforeinstallprompt",event=>{
    event.preventDefault();
    promptEvent=event;
    showInstall();
  });
  window.addEventListener("appinstalled",()=>{
    promptEvent=null;showInstall();
  });
  window.addEventListener("DOMContentLoaded",()=>{
    const title=document.querySelector("#rg .titleline");
    if(title){
      installButton=document.createElement("button");
      installButton.type="button";installButton.textContent="Instalar";
      installButton.title="Instalar Rhythmic Geometry no dispositivo";
      installButton.hidden=true;
      installButton.addEventListener("click",async()=>{
        if(!promptEvent)return;
        const event=promptEvent;promptEvent=null;showInstall();
        try { await event.prompt(); await event.userChoice; }
        catch(error){console.warn("Instalação não concluída",error);}
      });
      title.appendChild(installButton);showInstall();
    }
    if("serviceWorker" in navigator && window.isSecureContext){
      navigator.serviceWorker.register("./service-worker.js",{scope:"./"})
        .catch(error=>console.warn("Modo offline indisponível:",error));
    }
  },{once:true});
})();
