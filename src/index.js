const $links = document.getElementById('links');
const $name = document.querySelector('h1');
const $nickname = document.querySelector('h2');
const $description = document.querySelector('p');
const $avatar = document.querySelector('img');
const $footer = document.querySelector('body > div:last-child');


const data = {
  name: "Maximiliano Ramos",
  nickname: "@max_300",
  description: "Desarrollador web y entusiasta de ciberseguridad. Trabajo en proyectos como sistemas web, redes y plataformas digitales.",
  avatar: "https://i.pravatar.cc/300", // cámbiala por tu foto luego

  social: [
    {
      name: "GitHub",
      url: "https://github.com/",
      icon: "🐙"
    },
    {
      name: "LinkedIn",
      url: "#",
      icon: "💼"
    },
    {
      name: "Instagram",
      url: "https://instagram.com/",
      icon: "📸"
    }
  ],

  links: [
    {
      name: "💈 Proyecto Barbershop (Sistema de citas) 2.0",
      url: "#",
      color: "blue",
    },
    {
      name: "🌾 AgroMarket (Marketplace agrícola)",
      url: "#",
      color: "green",
    },
    {
      name: "🖥️ Configuración de servidores (NGINX + Linux)",
      url: "#",
      color: "gray",
    },
    {
      name: "🔐 Laboratorio de ciberseguridad",
      url: "#",
      color: "red",
    }
  ],

  footer: "© 2026 Maximiliano Ramos | Desarrollador Web 🚀"
};

const main = () => {

  // 🔹 Info principal
  $name.textContent = data.name;
  $nickname.textContent = data.nickname;
  $description.textContent = data.description;
  $avatar.src = data.avatar;

  // 🔹 Links (proyectos)
  $links.innerHTML = data.links.map(link => `
    <div class="bg-${link.color}-200 px-4 py-5 w-full flex justify-between rounded-xl mb-3 hover:shadow-lg hover:scale-[1.02] transition duration-200">
      <a class="text-sm font-bold text-${link.color}-700"
        href="${link.url}" target="_blank">
        ${link.name}
      </a>
      <span>🚀</span>
    </div>
  `).join('');

  // 🔹 Redes sociales (se agregan arriba de los links)
  const socialHTML = data.social.map(s => `
    <a href="${s.url}" target="_blank" class="text-xl hover:scale-125 transition">
      ${s.icon}
    </a>
  `).join('');

  const socialContainer = document.createElement('div');
  socialContainer.className = "flex gap-4 my-4 justify-center";
  socialContainer.innerHTML = socialHTML;

  $links.prepend(socialContainer);

  // 🔹 Footer
  $footer.textContent = data.footer;
};

document.addEventListener("DOMContentLoaded", main);