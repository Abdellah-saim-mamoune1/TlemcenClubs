// === Sample Data ===
const clubs = [
  {
    id: 1,
    name: "Tech Innovators",
    type: "Technology",
    description:
      "A club for tech enthusiasts passionate about coding, AI, and innovation. We host weekly workshops and hackathons to sharpen your skills.",
    members: 52,
    location: "Engineering Building, Room 204",
    founded: "2019",
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    logo: "https://img.icons8.com/color/96/artificial-intelligence.png"
  
  },
  {
    id: 2,
    name: "Green Future",
    type: "Environment",
    description:
      "We believe in a cleaner and greener planet. Join us in sustainability campaigns and eco-friendly campus projects.",
    members: 38,
    location: "Science Hall, Room 110",
    founded: "2017",
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    logo: "https://img.icons8.com/color/96/leaf.png"
  },
  {
    id: 3,
    name: "Sports United",
    type: "Sports",
    description:
      "Home of all athletes! Whether you love football, basketball, or running — we play hard and cheer louder!",
    members: 70,
    location: "Sports Complex, Arena 3",
    founded: "2015",
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    logo: "https://img.icons8.com/color/96/football2.png"
  },
  {
    id: 4,
    name: "Creative Minds",
    type: "Art",
    description:
      "A collective of artists and designers expressing creativity through painting, photography, and digital design.",
    members: 25,
    location: "Art Center, Room 45",
    founded: "2020",
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    logo: "https://img.icons8.com/color/96/paint-palette.png"
  }
];


// === Home Page ===
if (document.getElementById("clubsContainer")) {
  const searchInput = document.getElementById("searchInput");
  const typeSelect = document.getElementById("typeSelect");
  const container = document.getElementById("clubsContainer");

  function displayClubs(list) {
    container.innerHTML = "";
    if (list.length === 0) {
      container.innerHTML = `<p class="no-results">No clubs found 🥺</p>`;
      return;
    }

    list.forEach((club) => {
      const card = document.createElement("div");
      card.className = "club-card fade-in";
      card.innerHTML = `
      <div class="club-top">
  <div class="club-header">
    <img src="${club.logo}" alt="${club.name} logo" class="club-logo">
    <h2>${club.name}</h2>
  </div>
  <span class="type">${club.type}</span>
</div>

<p class="desc">${club.description.slice(0, 90)}...</p>

<div class="meta">
  <span><i class="fa-solid fa-users"></i> ${club.members} members</span>
  <span><i class="fa-solid fa-location-dot"></i> ${club.location}</span>
</div>

<button class="info-btn" onclick="viewClub(${club.id})">View Details</button>
`;
      container.appendChild(card);
    });
  }

  function filterClubs() {
    const search = searchInput.value.toLowerCase();
    const type = typeSelect.value;
    const filtered = clubs.filter(
      (club) =>
        club.name.toLowerCase().includes(search) &&
        (type === "" || club.type === type)
    );
    displayClubs(filtered);
  }

  searchInput.addEventListener("input", filterClubs);
  typeSelect.addEventListener("change", filterClubs);
  displayClubs(clubs);

  window.viewClub = (id) => {
    window.location.href = `club.html?id=${id}`;
  };
}

// === Club Info Page ===
if (document.getElementById("clubInfo")) {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const club = clubs.find((c) => c.id === id);
  const infoDiv = document.getElementById("clubInfo");

  if (!club) {
    infoDiv.innerHTML = "<p>Club not found.</p>";
  } else {
    infoDiv.innerHTML = `
      <div class="info-card fade-in">
        <img src="${club.logo}" alt="${club.name} logo" class="club-info-logo">
        <h2>${club.name}</h2>
        <p class="info-type">${club.type}</p>
        <p class="info-desc">${club.description}</p>
        <div class="details">
          <p><strong><i class="fa-solid fa-users"></i> Members:</strong> ${club.members}</p>
<p><strong><i class="fa-solid fa-location-dot"></i> Location:</strong> ${club.location}</p>
<p><strong><i class="fa-solid fa-calendar"></i> Founded:</strong> ${club.founded}</p>

        </div>
        <div class="links">
          ${club.facebook ? `<a href="${club.facebook}" target="_blank"><i class="fa-brands fa-facebook"></i> Facebook</a>` : ""}
          ${club.instagram ? `<a href="${club.instagram}" target="_blank"><i class="fa-brands fa-instagram"></i> Instagram</a>` : ""}
        </div>
      </div>
    `;
  }
}
