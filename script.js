
document.addEventListener("DOMContentLoaded", ev => {
  // auto generate tabs
  const ctabs = document.querySelectorAll("#content > .content-tab");
  const n = ctabs.length;
  const tabs_elm = document.querySelector("#tabs");
  for (let i = 0; i < n; i++) {
    const tab = document.createElement("div");

    const irb = document.createElement("input");
    irb.type = "radio";
    irb.name = "tab-group";
    irb.id = `tab-${i}`;

    if (i == (n - 1)) irb.checked = true;
    else ctabs[i].classList.add("hide");

    const ltag = document.createElement("label");
    ltag.setAttribute("for", `tab-${i}`);
    ltag.innerText = i;

    ltag.onclick = ev => {
      for (let _ = 0; _ < n; _++) ctabs[_].classList.add("hide");
      ctabs[i].classList.remove("hide");
    }
    
    tab.appendChild(irb);
    tab.appendChild(ltag);
    tabs_elm.appendChild(tab);
  }

  document.querySelectorAll("img").forEach(img => {
    const wrapper = document.createElement("div");
    wrapper.className = "image";

    img.parentNode.insertBefore(wrapper, img);
    wrapper.appendChild(img);
  });
});

const resize_habdler = () => {
  document.documentElement.style.setProperty('--width', `${window.innerWidth}px`);
  document.documentElement.style.setProperty('--height', `${window.innerHeight}px`);
}

document.body.onresize = ev => resize_habdler();
resize_habdler();

document.oncontextmenu = ev => ev.preventDefault();
document.onselectstart = ev => ev.preventDefault();
DisableDevtool();