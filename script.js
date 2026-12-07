
/* =====================================
   URBAN AANGAN
   Beginner-friendly JavaScript prototype
===================================== */

// 1. DATABASE

const defaultSociety = {
    id: "green-heights",
    name: "Green Heights",
    address: "Sample Society, Pune",
    wings: 2,
    floors: 5,
    flatsPerFloor: 4,
    amenities: ["Garden", "Lift", "Parking"],
    setupPassword: "green123",
    setupLocked: true,
    certificates: "Demo certificate details",
    guidelines: "Maintain cleanliness and respect neighbours.",
    otherRooms: "Clubhouse, security room",
    createdAt: new Date().toISOString()
};

let database = JSON.parse(localStorage.getItem("urbanAanganDB"));

if (!database) {
    database = {
        societies: [defaultSociety],
        users: [
            {
                id: 1,
                societyId: "green-heights",
                name: "Demo Admin",
                email: "admin@urban.com",
                password: "admin123",
                phone: "9000000001",
                role: "admin"
            },
            {
                id: 2,
                societyId: "green-heights",
                name: "Demo Secretary",
                email: "secretary@urban.com",
                password: "secretary123",
                phone: "9000000002",
                role: "secretary",
                age: "40",
                gender: "Prefer not to say",
                profession: "Society Secretary",
                address: "Green Heights"
            },
            {
                id: 3,
                societyId: "green-heights",
                name: "Demo Resident",
                email: "resident@urban.com",
                password: "resident123",
                phone: "9000000003",
                role: "resident",
                flat: "A-101",
                age: "25",
                gender: "Prefer not to say",
                familyMembers: "3",
                profession: "Student",
                livingPreference: "Peaceful"
            },
            {
                id: 4,
                societyId: "green-heights",
                name: "Demo Community Group",
                email: "community@urban.com",
                password: "community123",
                phone: "9000000004",
                role: "community",
                groupName: "Green Heights Sports Club"
            }
        ],
        records: []
    };

    localStorage.setItem("urbanAanganDB", JSON.stringify(database));
}

let currentUser = JSON.parse(localStorage.getItem("urbanCurrentUser")) || null;


// 2. SAVE DATA

function saveDatabase() {
    localStorage.setItem("urbanAanganDB", JSON.stringify(database));
}

function saveCurrentUser() {
    localStorage.setItem("urbanCurrentUser", JSON.stringify(currentUser));
}


// 3. HELPER FUNCTIONS

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

function getSociety() {
    return database.societies.find(
        society => society.id === currentUser.societyId
    );
}

function getSocietyUsers() {
    return database.users.filter(
        user => user.societyId === currentUser.societyId
    );
}

function getRecords(type) {
    return database.records.filter(record =>
        record.societyId === currentUser.societyId &&
        record.type === type
    );
}

function addRecord(type, data) {
    database.records.push({
        id: Date.now(),
        societyId: currentUser.societyId,
        type: type,
        createdBy: currentUser.name,
        createdAt: new Date().toLocaleDateString(),
        ...data
    });

    saveDatabase();
}

function notify(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);
}


// 4. PAGE NAVIGATION

function showPage(pageName) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageName).classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}


// 5. SOCIETY DROPDOWNS

function updateSocietyDropdowns() {
    const loginSelect = document.getElementById("loginSociety");
    const registerSelect = document.getElementById("registerSociety");

    const options = database.societies.map(society => `
        <option value="${escapeHTML(society.id)}">
            ${escapeHTML(society.name)}
        </option>
    `).join("");

    loginSelect.innerHTML = options || `<option value="">No societies available</option>`;
    registerSelect.innerHTML = options || `<option value="">No societies available</option>`;
}


// 6. LOGIN / REGISTER TABS

function switchAuth(type) {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    loginForm.classList.toggle("hidden", type !== "login");
    registerForm.classList.toggle("hidden", type !== "register");

    document.getElementById("loginTab").classList.toggle("active", type === "login");
    document.getElementById("registerTab").classList.toggle("active", type === "register");
}

function updateRegistrationFields() {
    const role = document.getElementById("registerRole").value;

    const societySelection = document.getElementById("societySelection");
    const newSocietyFields = document.getElementById("newSocietyFields");
    const extraFields = document.getElementById("extraRegisterFields");

    const isAdmin = role === "admin";

    societySelection.classList.toggle("hidden", isAdmin);
    newSocietyFields.classList.toggle("hidden", !isAdmin);

    if (role === "resident") {
        extraFields.innerHTML = `
            <label>Flat number</label>
            <input name="flat" placeholder="Example: A-101" required>

            <label>Age</label>
            <input name="age" type="number" min="1">

            <label>Gender</label>
            <select name="gender">
                <option>Prefer not to say</option>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
            </select>

            <label>Profession</label>
            <input name="profession" placeholder="Your profession">

            <label>Number of family members</label>
            <input name="familyMembers" type="number" min="1">

            <label>Preferred living environment</label>
            <select name="livingPreference">
                <option>Peaceful</option>
                <option>Social and active</option>
                <option>Family friendly</option>
            </select>

            <label>Special property guidelines</label>
            <textarea name="propertyRules"
                placeholder="Any specific property-related information"></textarea>
        `;
    }

    else if (role === "secretary") {
        extraFields.innerHTML = `
            <label>Age</label>
            <input name="age" type="number" min="18">

            <label>Gender</label>
            <select name="gender">
                <option>Prefer not to say</option>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
            </select>

            <label>Profession</label>
            <input name="profession" placeholder="Profession">

            <label>Address</label>
            <input name="address" placeholder="Residential address">
        `;
    }

    else if (role === "community") {
        extraFields.innerHTML = `
            <label>Group name</label>
            <input name="groupName" placeholder="Example: Sports Club" required>

            <label>Group purpose</label>
            <input name="groupPurpose" placeholder="Sports, culture, welfare, etc.">

            <label>Number of members</label>
            <input name="memberCount" type="number" min="1">

            <label>Group contact / WhatsApp link</label>
            <input name="groupLink" placeholder="Optional group link">
        `;
    }

    else {
        extraFields.innerHTML = "";
    }
}

document.getElementById("registerRole").addEventListener(
    "change", updateRegistrationFields
);


// 7. REGISTRATION

document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const form = event.target;
    const role = document.getElementById("registerRole").value;

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const phone = document.getElementById("registerPhone").value.trim();
    const password = document.getElementById("registerPassword").value;

    if (database.users.some(user => user.email === email)) {
        notify("This email is already registered.");
        return;
    }

    let societyId;

    // Admin creates a new society
    if (role === "admin") {
        const societyName = document.getElementById("newSocietyName").value.trim();
        const address = document.getElementById("newSocietyAddress").value.trim();
        const setupPassword = document.getElementById("newSocietyPassword").value;

        const wings = Number(document.getElementById("newWings").value);
        const floors = Number(document.getElementById("newFloors").value);
        const flats = Number(document.getElementById("newFlats").value);

        if (!societyName || !setupPassword || !address) {
            notify("Please complete the society details.");
            return;
        }

        if (![wings, floors, flats].every(n =>
            Number.isInteger(n) && n > 0 && n <= 30
        )) {
            notify("Building numbers must be between 1 and 30.");
            return;
        }

        const id = "society-" + Date.now();

        const society = {
            id: id,
            name: societyName,
            address: address,
            wings: wings,
            floors: floors,
            flatsPerFloor: flats,
            amenities: document.getElementById("newAmenities").value
                .split(",").map(item => item.trim()).filter(Boolean),
            setupPassword: setupPassword,
            setupLocked: true,
            certificates: "",
            guidelines: "",
            otherRooms: "",
            createdAt: new Date().toISOString()
        };

        database.societies.push(society);
        societyId = id;
    }

    else {
        societyId = document.getElementById("registerSociety").value;

        if (!database.societies.some(society => society.id === societyId)) {
            notify("Please select a valid society.");
            return;
        }
    }

    const extra = {};

    form.querySelectorAll("[name]").forEach(field => {
        extra[field.name] = field.value.trim();
    });

    const newUser = {
        id: Date.now(),
        societyId: societyId,
        name: name,
        email: email,
        phone: phone,
        password: password,
        role: role,
        ...extra
    };

    database.users.push(newUser);
    saveDatabase();

    updateSocietyDropdowns();

    form.reset();
    updateRegistrationFields();
    switchAuth("login");

    document.getElementById("loginEmail").value = email;
    document.getElementById("loginRole").value = role;

    if (role === "admin") {
        document.getElementById("loginSociety").value = societyId;
    } else {
        document.getElementById("loginSociety").value = societyId;
    }

    notify("Registration successful. Please log in.");
});


// 8. LOGIN

document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const role = document.getElementById("loginRole").value;
    const societyId = document.getElementById("loginSociety").value;
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const user = database.users.find(item =>
        item.role === role &&
        item.societyId === societyId &&
        item.email === email &&
        item.password === password
    );

    if (!user) {
        notify("Incorrect details. Please try again.");
        return;
    }

    currentUser = user;
    saveCurrentUser();

    document.getElementById("loginForm").reset();

    openDashboard();
});


// 9. LOGOUT

function logout() {
    currentUser = null;
    localStorage.removeItem("urbanCurrentUser");
    showPage("home");
    notify("You have logged out.");
}


// 10. ROLE-BASED DASHBOARD

const menus = {
    admin: [
        ["overview", "🏠 Overview"],
        ["setup", "🏢 Society Setup"],
        ["flats", "🏘️ Flat Directory"],
        ["guidelines", "📖 Guidelines"],
        ["notices", "📢 Notice Board"],
        ["emergency", "🚨 Emergency Contacts"],
        ["residents", "👥 Residents"],
        ["groups", "🤝 Community Groups"]
        ["ai-assistant", "🤖 AI Society Assistant"],
        ["smart-emergency", "🚨 Smart Emergency Communication"],
    ],

    secretary: [
        ["overview", "🏠 Overview"],
        ["profile", "👤 Secretary Profile"],
        ["meetings", "🗓️ Meeting Records"],
        ["expenses", "💰 Expenses"],
        ["notices", "📢 Notice Board"],
        ["bills", "🧾 Bills and Taxes"],
        ["maintenance", "🔧 Maintenance"],
        ["events", "🎉 Event Calendar"],
        ["emergency", "🚨 Emergency Contacts"],
        ["nearby", "📍 Nearby Essentials"],
        ["complaints", "🛠️ Complaints"],
        ["residents", "👥 Residents"],
        ["ai-assistant", "🤖 AI Society Assistant"],
        ["secretary-copilot", "🤖 AI Secretary Copilot"],
        ["predictive-maintenance", "🔧 Predictive Maintenance"],
        ["event-planner", "🎉 Smart Event Planner"],
        ["smart-emergency", "🚨 Smart Emergency Communication"],
    ],

    resident: [
        ["overview", "🏠 Overview"],
        ["profile", "👤 My Profile"],
        ["flats", "🏘️ Flat Directory"],
        ["guidelines", "📖 Society Guidelines"],
        ["notices", "📢 Notice Board"],
        ["complaints", "🛠️ Raise Complaint"],
        ["groups", "🤝 WhatsApp Groups"],
        ["events", "🎉 Events"],
        ["meetings", "🗓️ Meeting Attendance"],
        ["marketplace", "🛍️ Buy / Sell / Swap"],
        ["help", "❤️ Request Support"],
        ["emergency", "🚨 Emergency Contacts"]
        ["ai-assistant", "🤖 AI Society Assistant"],
        ["finance-explainer", "💰 AI Finance Explainer"],
        ["multilingual-assistant", "🌐 Multilingual Assistant"],
        ["smart-emergency", "🚨 Smart Emergency Communication"],
    ],

    community: [
        ["overview", "🏠 Overview"],
        ["profile", "👤 Group Profile"],
        ["groups", "🤝 Group Members"],
        ["events", "🎉 Group Events"],
        ["notices", "📢 Notice Board"],
        ["help", "❤️ Community Support"]
        ["ai-assistant", "🤖 AI Society Assistant"],
        ["multilingual-assistant", "🌐 Multilingual Assistant"],
        ["smart-emergency", "🚨 Smart Emergency Communication"],
    ]
};

function openDashboard() {
    const society = getSociety();

    document.getElementById("dashboardSociety").textContent = society.name;
    document.getElementById("dashboardName").textContent = currentUser.name;
    document.getElementById("dashboardRole").textContent = currentUser.role;

    const menu = document.getElementById("dashboardMenu");

    menu.innerHTML = menus[currentUser.role].map(item => `
        <button onclick="loadModule('${item[0]}')" data-module="${item[0]}">
            ${item[1]}
        </button>
    `).join("");

    showPage("dashboard");
    loadModule("overview");
}

function loadModule(moduleName) {
    if (!currentUser) return;

    document.querySelectorAll("#dashboardMenu button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.module === moduleName
        );
    });

    const allowed = menus[currentUser.role].some(item => item[0] === moduleName);

    if (!allowed) {
        notify("You do not have access to this section.");
        return;
    }

    const content = document.getElementById("dashboardContent");

    const renderers = {
        overview: renderOverview,
        "ai-assistant": renderSocietyAssistant,
        setup: renderSetup,
        "ai-assistant": renderSocietyAssistant,
        flats: renderFlats,
        "ai-assistant": renderSocietyAssistant,
        guidelines: renderGuidelines,
        "ai-assistant": renderSocietyAssistant,
        profile: renderProfile,
        "ai-assistant": renderSocietyAssistant,
        notices: renderNotices,
        "ai-assistant": renderSocietyAssistant,
        complaints: renderComplaints,
        "ai-assistant": renderSocietyAssistant,
        meetings: renderMeetings,
        "ai-assistant": renderSocietyAssistant,
        expenses: renderExpenses,
        "ai-assistant": renderSocietyAssistant,
        bills: renderBills,
        "ai-assistant": renderSocietyAssistant,
        maintenance: renderMaintenance,
        "ai-assistant": renderSocietyAssistant,
        events: renderEvents,
        "ai-assistant": renderSocietyAssistant,
        emergency: renderEmergency,
        "ai-assistant": renderSocietyAssistant,
        nearby: renderNearby,
        "ai-assistant": renderSocietyAssistant,
        residents: renderResidents,
        "ai-assistant": renderSocietyAssistant,
        groups: renderGroups,
        "ai-assistant": renderSocietyAssistant,
        marketplace: renderMarketplace,
        "ai-assistant": renderSocietyAssistant,
        help: renderHelp,
        "secretary-copilot": renderSecretaryCopilot,
        "finance-explainer": renderFinanceExplainer,
        "predictive-maintenance": renderPredictiveMaintenance,
        "event-planner": renderCommunityEventPlanner,
        "multilingual-assistant": renderMultilingualAssistant,
        "smart-emergency": renderEmergencyCommunication,
    
    };

    renderers[moduleName](content);
}


// 11. COMMON PAGE HEADING

function heading(title, description) {
    return `
        <h2>${title}</h2>
        <p class="module-intro">${description}</p>
    `;
}

function recordHTML(record, extra = "") {
    return `
        <div class="record">
            <strong>${escapeHTML(record.title || record.name || "Record")}</strong>
            <p>${escapeHTML(record.description || "")}</p>
            ${extra}
            <small>Added by ${escapeHTML(record.createdBy || "Society")}</small>
        </div>
    `;
}


// 12. OVERVIEW

function renderOverview(content) {
    const society = getSociety();
    const residents = getSocietyUsers().filter(u => u.role === "resident").length;

    const complaints = getRecords("complaint");
    const pending = complaints.filter(c => c.status !== "Resolved").length;

    content.innerHTML = `
        ${heading("Society Overview", "A quick look at your community.")}

        <div class="module-grid">
            <div class="module-card">
                <div class="number">${residents}</div>
                <h3>Residents</h3>
                <p>Registered residents</p>
            </div>

            <div class="module-card">
                <div class="number">${society.wings}</div>
                <h3>Wings</h3>
                <p>Building wings</p>
            </div>

            <div class="module-card">
                <div class="number">${society.wings * society.floors * society.flatsPerFloor}</div>
                <h3>Total Flats</h3>
                <p>Configured flats</p>
            </div>

            <div class="module-card">
                <div class="number">${pending}</div>
                <h3>Pending Complaints</h3>
                <p>Awaiting resolution</p>
            </div>
        </div>

        <div class="panel">
            <h3>Welcome to ${escapeHTML(society.name)}</h3>
            <p>${escapeHTML(society.address)}</p>
            <p>Every member has a role in building a happy society.</p>
        </div>
    `;
}


// 13. ADMIN SOCIETY SETUP

function renderSetup(content) {
    const society = getSociety();

    content.innerHTML = `
        ${heading("Society Setup", "Building details entered during society creation.")}

        <div class="panel">
            <h3>Society Information</h3>
            <p><strong>Name:</strong> ${escapeHTML(society.name)}</p>
            <p><strong>Address:</strong> ${escapeHTML(society.address)}</p>
            <p><strong>Wings:</strong> ${society.wings}</p>
            <p><strong>Floors per wing:</strong> ${society.floors}</p>
            <p><strong>Flats per floor:</strong> ${society.flatsPerFloor}</p>
            <p><strong>Amenities:</strong> ${escapeHTML(society.amenities.join(", "))}</p>
            <p><strong>Other rooms:</strong> ${escapeHTML(society.otherRooms || "Not specified")}</p>
            <p><strong>Certificates:</strong> ${escapeHTML(society.certificates || "Not added")}</p>
        </div>

        <div class="panel">
            <h3>Society Setup Protection</h3>
            <p>This society's initial building configuration is locked.</p>
            <p>Other accounts cannot change these details through this prototype.</p>
            <span class="status resolved">Configuration locked</span>
        </div>

        <div class="panel">
            <h3>Society Amenities</h3>
            <p>${escapeHTML(society.amenities.join(" • "))}</p>
        </div>
    `;
}


// 14. FLAT GRID

function renderFlats(content) {
    const society = getSociety();

    let html = heading(
        "Building and Flat Directory",
        "A visual view of wings, floors and flats."
    );

    for (let wing = 0; wing < society.wings; wing++) {
        const wingName = String.fromCharCode(65 + wing);

        html += `<div class="panel"><h3>Wing ${wingName}</h3>`;

        for (let floor = society.floors; floor >= 1; floor--) {
            html += `<p><strong>Floor ${floor}</strong></p><div class="flat-grid">`;

            for (let flat = 1; flat <= society.flatsPerFloor; flat++) {
                const flatNumber = `${wingName}-${floor}${String(flat).padStart(2, "0")}`;

                const occupied = database.users.some(user =>
                    user.societyId === society.id &&
                    user.flat === flatNumber
                );

                html += `
                    <div class="flat-box ${occupied ? "occupied" : ""}">
                        ${flatNumber}
                        <small>${occupied ? "Occupied" : "Available"}</small>
                    </div>
                `;
            }

            html += `</div>`;
        }

        html += `</div>`;
    }

    content.innerHTML = html;
}


// =====================================
// FEATURE 4: AI NEW RESIDENT GUIDE
// Free rule-based prototype
// =====================================

function generateNewResidentGuide() {
    const society = getSociety();

    return [
        {
            title: "1. Understand Your Society",
            description: "Start by learning about your society's rules, facilities, timings and common areas. Read the approved society guidelines before using shared facilities."
        },
        {
            title: "2. Maintenance and Payments",
            description: "Understand your monthly maintenance charges, payment deadlines and available payment methods. Contact the society secretary if you need clarification about a bill."
        },
        {
            title: "3. Registering Complaints",
            description: "If you face a plumbing, electrical, cleanliness or other maintenance issue, submit a complaint through the Complaints section of Urban Aangan."
        },
        {
            title: "4. Join Your Community",
            description: "Explore the Groups section to discover community activities and request access to relevant resident or interest-based groups."
        },
        {
            title: "5. Stay Updated",
            description: "Check the Notice Board regularly for society announcements, meetings, maintenance updates and important dates."
        },
        {
            title: "6. Participate in Society Events",
            description: "Explore upcoming events and participate in celebrations, activities and community initiatives to connect with your neighbours."
        },
        {
            title: "7. Know Emergency Procedures",
            description: "Understand your society's emergency instructions and important contact information. Contact the appropriate emergency services when immediate assistance is required."
        },
        {
            title: "8. Build a Better Community",
            description: "Respect your neighbours, maintain cleanliness, follow parking rules and contribute positively to a peaceful living environment."
        },
        {
            title: "Your Society's Rules",
            description: society.guidelines || "Contact your society secretary for the approved society guidelines."
        }
    ];
}


// 15. GUIDELINES


function renderGuidelines(content) {
    const society = getSociety();
    const guide = generateNewResidentGuide();

    content.innerHTML = `
        ${heading("Society Guidelines", "Rules that help everyone live comfortably.")}

        <div class="panel">
            <h3>Society Rules</h3>
            <p>${escapeHTML(society.guidelines || "Please contact the society secretary for the approved rules.")}</p>
        </div>

        <div class="panel">
            <h3>Basic Living Guidelines</h3>
            <p>• Respect neighbours and maintain peaceful surroundings.</p>
            <p>• Keep common areas clean.</p>
            <p>• Follow parking and waste disposal rules.</p>
            <p>• Avoid unnecessary noise during quiet hours.</p>
            <p>• Report safety and maintenance concerns responsibly.</p>
        </div>

        <div class="panel">
            <h3>Important Documents</h3>
            <p>${escapeHTML(society.certificates || "No certificate information added yet.")}</p>
        </div>

        <div class="panel">
            <h3>🤖 AI New Resident Guide</h3>
            <p>A simple onboarding guide to help your family settle into society life.</p>

            ${guide.map(item => `
                <div class="record">
                    <h4>${escapeHTML(item.title)}</h4>
                    <p>${escapeHTML(item.description)}</p>
                </div>
            `).join("")}

            <p><small>Free rule-based prototype guide</small></p>
        </div>
    `;
}



// 16. USER PROFILE

function renderProfile(content) {
    const user = currentUser;

    content.innerHTML = `
        ${heading("My Profile", "Your registered details.")}

        <div class="panel">
            <h3>${escapeHTML(user.name)}</h3>
            <p>Email: ${escapeHTML(user.email)}</p>
            <p>Phone: ${escapeHTML(user.phone || "Not provided")}</p>
            <p>Role: ${escapeHTML(user.role)}</p>
            <p>Age: ${escapeHTML(user.age || "Not provided")}</p>
            <p>Gender: ${escapeHTML(user.gender || "Not provided")}</p>
            <p>Profession: ${escapeHTML(user.profession || "Not provided")}</p>
            <p>Address: ${escapeHTML(user.address || "Not provided")}</p>
            <p>Flat: ${escapeHTML(user.flat || "Not applicable")}</p>
            <p>Family members: ${escapeHTML(user.familyMembers || "Not provided")}</p>
            <p>Preferred living standard: ${escapeHTML(user.livingPreference || "Not provided")}</p>
        </div>

        <p class="module-intro">
            Profile editing can be added as a later feature with verification.
        </p>
    `;
}


// =====================================
// FEATURE 2: SMART NOTICE SUMMARIZER
// Free rule-based prototype
// =====================================

function summarizeSocietyNotice(noticeText) {
    const text = String(noticeText || "").trim();

    if (!text) {
        return {
            summary: "No notice information available.",
            dates: [],
            actions: []
        };
    }

    const sentences = text
        .split(/[.!?]+/)
        .map(sentence => sentence.trim())
        .filter(sentence => sentence.length > 0);

    const summary = sentences
        .slice(0, 3)
        .join(". ");

    const datePattern =
        /\b(?:\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}|\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{2,4})\b/gi;

    const dates = [...new Set(text.match(datePattern) || [])];

    const actionKeywords = [
        "submit",
        "pay",
        "attend",
        "register",
        "collect",
        "contact",
        "inform",
        "bring",
        "avoid",
        "complete"
    ];

    const actions = sentences.filter(sentence =>
        actionKeywords.some(keyword =>
            sentence.toLowerCase().includes(keyword)
        )
    );

    return {
        summary: summary + (summary.endsWith(".") ? "" : "."),
        dates: dates,
        actions: actions
    };
}


// =====================================
// FEATURE 3: AI SOCIETY ASSISTANT
// Free rule-based prototype
// =====================================

function getSocietyAssistantReply(question) {
    const q = String(question || "").toLowerCase().trim();

    if (!q) {
        return "Please enter a question so I can help you.";
    }

    if (q.includes("complaint") || q.includes("problem")) {
        return "To report a problem, open the Complaints section from your dashboard and submit your complaint with the necessary details.";
    }

    if (q.includes("maintenance") || q.includes("bill") || q.includes("payment")) {
        return "You can check your society maintenance and payment-related information through the Bills or Maintenance section of your dashboard.";
    }

    if (q.includes("notice") || q.includes("announcement")) {
        return "Visit the Notice Board to read the latest society announcements. You can also use the Summarize Notice feature to understand important information quickly.";
    }

    if (q.includes("group") || q.includes("whatsapp") || q.includes("community")) {
        return "Open the Groups section to explore available community groups and their information.";
    }

    if (q.includes("water") || q.includes("electricity") || q.includes("power")) {
        return "For a water or electricity issue, submit a complaint through the Complaints section. For an urgent safety-related issue, use the Emergency section.";
    }

    if (q.includes("event") || q.includes("festival") || q.includes("celebration")) {
        return "Visit the Events section to explore upcoming society activities and community celebrations.";
    }

    if (q.includes("emergency") || q.includes("urgent") || q.includes("fire")) {
        return "For an emergency, open the Emergency section immediately and follow the available emergency instructions. Contact local emergency services when necessary.";
    }

    if (q.includes("secretary") || q.includes("admin") || q.includes("contact")) {
        return "For society administration-related queries, please contact your society secretary or administrator through the official communication channel.";
    }

    if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
        return "Hello! Welcome to Urban Aangan. I'm your Society Assistant. How can I help you today?";
    }

    return "I couldn't find a specific answer to that question. Please check the relevant section of your Urban Aangan dashboard or contact your society administrator.";
}


function renderSocietyAssistant(content) {
    content.innerHTML = `
        <div class="panel">
            <h2>AI Society Assistant</h2>
            <p>Your digital helper for everyday society-related questions.</p>

            <div id="society-chat-messages" class="panel">
                <p><strong>Urban Aangan:</strong> Hello! How can I help you today?</p>
            </div>

            <form id="society-assistant-form">
                <textarea
                    id="society-assistant-question"
                    placeholder="Ask me anything about your society..."
                    required
                ></textarea>
                <button type="submit">Send Message</button>
            </form>
        </div>
    `;

    const form = document.getElementById("society-assistant-form");
    const questionInput = document.getElementById("society-assistant-question");
    const messages = document.getElementById("society-chat-messages");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const question = questionInput.value.trim();
        if (!question) return;

        const reply = getSocietyAssistantReply(question);

        const questionElement = document.createElement("p");
        questionElement.innerHTML = "<strong>You:</strong> ";
        questionElement.appendChild(document.createTextNode(question));
        messages.appendChild(questionElement);

        const replyElement = document.createElement("p");
        replyElement.innerHTML = "<strong>Urban Aangan:</strong> ";
        replyElement.appendChild(document.createTextNode(reply));
        messages.appendChild(replyElement);

        questionInput.value = "";
        messages.scrollTop = messages.scrollHeight;
    });
}


 // =====================================
 // FEATURE 5: AI SECRETARY COPILOT
 // Free rule-based prototype
 // =====================================

function generateSecretaryContent(type, input) {
    const details = String(input || "").trim();

    if (!details) {
        return "Please enter some details to generate content.";
    }

    if (type === "notice") {
        return `SOCIETY NOTICE

Subject: ${details}

Dear Residents,

This is to inform all residents regarding the above matter.

All residents are requested to take the necessary action and cooperate with the society management.

For further information, please contact the society secretary.

Regards,
Society Management`;
    }

    if (type === "agenda") {
        return `SOCIETY MEETING AGENDA

Meeting Topic: ${details}

1. Welcome and introduction
2. Discussion of the main topic
3. Review of resident concerns
4. Discussion of required actions
5. Assignment of responsibilities
6. Questions and suggestions
7. Closing remarks`;
    }

    if (type === "summary") {
        const points = details
            .split(/[.!?\n]+/)
            .map(point => point.trim())
            .filter(Boolean);

        return `MEETING SUMMARY

Key Discussion Points:
${points.map((point, index) => `${index + 1}. ${point}`).join("\n")}

Suggested Next Steps:
1. Assign responsibilities.
2. Set deadlines for pending tasks.
3. Inform concerned residents.
4. Review progress in the next meeting.`;
    }

    if (type === "followup") {
        return `SECRETARY FOLLOW-UP PLAN

Pending Matter: ${details}

Suggested Actions:
1. Review the current status.
2. Contact the responsible person or department.
3. Set a reasonable completion deadline.
4. Update concerned residents.
5. Verify completion and close the matter.`;
    }

    return "Please select a valid secretary assistant task.";
}


function renderSecretaryCopilot(content) {
    content.innerHTML = `
        ${heading("AI Secretary Copilot", "Your smart assistant for everyday society administration.")}

        <div class="panel">
            <h3>Select a Task</h3>

            <select id="secretary-task">
                <option value="notice">Draft Society Notice</option>
                <option value="agenda">Generate Meeting Agenda</option>
                <option value="summary">Prepare Meeting Summary</option>
                <option value="followup">Create Follow-up Plan</option>
            </select>

            <textarea
                id="secretary-input"
                placeholder="Enter the topic, meeting notes or pending task details..."
                required
            ></textarea>

            <button type="button" id="generate-secretary-content">
                Generate Content
            </button>
        </div>

        <div class="panel">
            <h3>Generated Content</h3>
            <textarea
                id="secretary-output"
                placeholder="Your generated content will appear here..."
                rows="12"
                readonly
            ></textarea>
            <button type="button" id="copy-secretary-content">
                Copy Content
            </button>
        </div>

        <p><small>Free rule-based prototype. Review generated drafts before using them officially.</small></p>
    `;

    const task = document.getElementById("secretary-task");
    const input = document.getElementById("secretary-input");
    const output = document.getElementById("secretary-output");
    const generateButton = document.getElementById("generate-secretary-content");
    const copyButton = document.getElementById("copy-secretary-content");

    generateButton.addEventListener("click", function() {
        output.value = generateSecretaryContent(task.value, input.value);
    });

    copyButton.addEventListener("click", async function() {
        if (!output.value) {
            alert("Please generate some content first.");
            return;
        }

        try {
            await navigator.clipboard.writeText(output.value);
            alert("Content copied successfully!");
        } catch (error) {
            output.select();
            alert("Please copy the selected content manually.");
        }
    });
}


// =====================================
// FEATURE 6: AI FINANCE EXPLAINER
// Free rule-based prototype
// =====================================

function explainSocietyFinance(question) {
    const q = String(question || "").toLowerCase().trim();

    if (!q) {
        return "Please enter a finance-related question.";
    }

    if (q.includes("maintenance")) {
        return "Maintenance charges are collected from residents to manage common society expenses such as cleaning, security, repairs, electricity and facility maintenance.";
    }

    if (q.includes("sinking fund")) {
        return "A sinking fund is money collected and reserved for major future repairs and replacements, such as painting, structural repairs or lift replacement.";
    }

    if (q.includes("corpus fund")) {
        return "A corpus fund is a reserve amount maintained by a society for its long-term financial needs and future requirements.";
    }

    if (q.includes("outstanding") || q.includes("pending dues")) {
        return "Outstanding dues refer to payments that are still unpaid. Residents should check their bills and payment records or contact the society secretary for clarification.";
    }

    if (q.includes("expense") || q.includes("spending")) {
        return "Society expenses may include security, housekeeping, electricity, water, repairs, administration and common-area maintenance. Refer to the approved financial statement for actual amounts.";
    }

    if (q.includes("budget")) {
        return "A society budget is a financial plan estimating expected income and expenses over a specific period. It helps management plan maintenance and other activities.";
    }

    if (q.includes("audit")) {
        return "A financial audit is an examination of society accounts and records to check whether transactions and financial statements are properly maintained.";
    }

    if (q.includes("reserve fund")) {
        return "A reserve fund is money kept aside to handle future needs and unexpected expenses. Its permitted use depends on applicable society rules.";
    }

    return "I couldn't identify this financial term. Please check your society's approved financial statements or contact the secretary for verified information.";
}


function renderFinanceExplainer(content) {
    content.innerHTML = `
        ${heading("AI Finance Explainer", "Understand society finances without complicated financial terms.")}

        <div class="panel">
            <h3>Ask a Financial Question</h3>

            <textarea
                id="finance-question"
                placeholder="Example: What is a sinking fund?"
                required
            ></textarea>

            <button type="button" id="explain-finance">
                Explain in Simple Language
            </button>
        </div>

        <div class="panel">
            <h3>Simple Explanation</h3>
            <div id="finance-answer">
                <p>Your explanation will appear here.</p>
            </div>
        </div>

        <div class="panel">
            <h3>Try These Questions</h3>
            <button type="button" class="finance-example" data-question="What is maintenance?">Maintenance</button>
            <button type="button" class="finance-example" data-question="What is a sinking fund?">Sinking Fund</button>
            <button type="button" class="finance-example" data-question="What is a corpus fund?">Corpus Fund</button>
            <button type="button" class="finance-example" data-question="What are outstanding dues?">Outstanding Dues</button>
            <button type="button" class="finance-example" data-question="What is a society budget?">Society Budget</button>
        </div>

        <p><small>Free rule-based prototype. For actual amounts and payment records, refer to verified society accounts.</small></p>
    `;

    const questionInput = document.getElementById("finance-question");
    const answerBox = document.getElementById("finance-answer");

    function showFinanceAnswer(question) {
        const answer = explainSocietyFinance(question);

        answerBox.innerHTML = "";
        const paragraph = document.createElement("p");
        paragraph.textContent = answer;
        answerBox.appendChild(paragraph);
    }

    document.getElementById("explain-finance")
        .addEventListener("click", function() {
            showFinanceAnswer(questionInput.value);
        });

    document.querySelectorAll(".finance-example")
        .forEach(button => {
            button.addEventListener("click", function() {
                questionInput.value = button.dataset.question;
                showFinanceAnswer(button.dataset.question);
            });
        });
}


// =====================================
// FEATURE 7: PREDICTIVE MAINTENANCE
// Free rule-based prototype
// =====================================

function analyzePredictiveMaintenance() {
    const complaints = getRecords("complaint");

    const categories = {};

    complaints.forEach(complaint => {
        const category = complaint.aiCategory || "Other";

        categories[category] = (categories[category] || 0) + 1;
    });

    const suggestions = {
        Plumbing: "Inspect water pipelines, taps, pumps and drainage systems regularly.",
        Electrical: "Schedule inspections of wiring, electrical panels and common-area lighting.",
        Cleaning: "Review housekeeping schedules and increase cleaning checks in frequently reported areas.",
        Security: "Review security arrangements, access controls and common-area monitoring.",
        Parking: "Inspect parking arrangements, signage and vehicle movement areas.",
        Maintenance: "Schedule a general inspection of frequently reported facilities.",
        Other: "Review unresolved complaints and identify whether a preventive inspection is required."
    };

    const analysis = Object.entries(categories)
        .map(([category, count]) => ({
            category,
            count,
            suggestion: suggestions[category] || suggestions.Other
        }))
        .sort((a, b) => b.count - a.count);

    const total = complaints.length;

    let risk = "Low";

    if (total >= 10) {
        risk = "High";
    } else if (total >= 5) {
        risk = "Medium";
    }

    return {
        total,
        risk,
        analysis
    };
}


function renderPredictiveMaintenance(content) {
    const result = analyzePredictiveMaintenance();

    content.innerHTML = `
        ${heading("Predictive Maintenance Assistant", "Identify recurring issues and plan preventive maintenance.")}

        <div class="panel">
            <h3>Maintenance Overview</h3>
            <p><strong>Total Recorded Complaints:</strong> ${result.total}</p>
            <p><strong>Complaint Volume Indicator:</strong> ${escapeHTML(result.risk)}</p>
            <small>This indicator is based on total recorded complaints, not equipment failure probability.</small>
        </div>

        <div class="panel">
            <h3>Recurring Maintenance Issues</h3>

            ${
                result.analysis.length
                    ? result.analysis.map(item => `
                        <div class="record">
                            <h4>${escapeHTML(item.category)}</h4>
                            <p><strong>Reported Complaints:</strong> ${item.count}</p>
                            <p><strong>Preventive Suggestion:</strong> ${escapeHTML(item.suggestion)}</p>
                        </div>
                    `).join("")
                    : "<p>No complaint records available yet. Submit complaints to generate maintenance insights.</p>"
            }
        </div>

        <div class="panel">
            <h3>Maintenance Recommendations</h3>
            <p>• Review frequently reported issues.</p>
            <p>• Schedule regular facility inspections.</p>
            <p>• Track unresolved complaints.</p>
            <p>• Record completed preventive maintenance activities.</p>
        </div>

        <button type="button" onclick="loadModule('predictive-maintenance')">
            Refresh Analysis
        </button>

        <p><small>Free rule-based prototype analysis using existing society complaint records.</small></p>
    `;
}


// =====================================
// FEATURE 8: SMART COMMUNITY EVENT PLANNER
// Free rule-based prototype
// =====================================

function generateCommunityEventPlan(occasion, audience) {
    const event = String(occasion || "").trim();
    const group = String(audience || "All Residents").trim();

    if (!event) {
        return {
            title: "Please enter an event name.",
            description: "",
            activities: [],
            checklist: []
        };
    }

    const activities = {
        children: [
            "Drawing and colouring competition",
            "Fun games and quizzes",
            "Storytelling session"
        ],
        adults: [
            "Community networking",
            "Interactive games",
            "Cultural performances"
        ],
        seniors: [
            "Music and cultural activities",
            "Friendly group interaction",
            "Indoor games"
        ],
        all: [
            "Welcome and introductions",
            "Group activities",
            "Cultural performances",
            "Refreshments and interaction"
        ]
    };

    const selectedActivities =
        activities[group.toLowerCase()] || activities.all;

    return {
        title: event + " - Community Event Plan",

        description:
            `Join your neighbours for ${event}! ` +
            `This event is planned for ${group} to encourage ` +
            `participation, friendship and community bonding.`,

        activities: selectedActivities,

        checklist: [
            "Decide the event date and venue.",
            "Estimate the event budget.",
            "Assign responsibilities to volunteers.",
            "Arrange required materials and refreshments.",
            "Inform residents through the Notice Board.",
            "Check venue cleanliness and safety arrangements."
        ]
    };
}


function renderCommunityEventPlanner(content) {
    content.innerHTML = `
        ${heading("Smart Community Event Planner", "Bring your society together with better event planning.")}

        <div class="panel">
            <h3>Create an Event Plan</h3>

            <input
                type="text"
                id="event-occasion"
                placeholder="Enter event name (e.g. Diwali Celebration)"
                required
            >

            <label for="event-audience">Select Target Audience</label>

            <select id="event-audience">
                <option value="all">All Residents</option>
                <option value="children">Children</option>
                <option value="adults">Adults</option>
                <option value="seniors">Senior Citizens</option>
            </select>

            <button type="button" id="generate-event-plan">
                Generate Event Plan
            </button>
        </div>

        <div id="event-plan-result"></div>

        <p><small>Free rule-based prototype event planner.</small></p>
    `;

    const occasionInput = document.getElementById("event-occasion");
    const audienceInput = document.getElementById("event-audience");
    const resultBox = document.getElementById("event-plan-result");

    document.getElementById("generate-event-plan")
        .addEventListener("click", function() {
            const plan = generateCommunityEventPlan(
                occasionInput.value,
                audienceInput.value
            );

            if (!plan.activities.length) {
                resultBox.textContent = plan.title;
                return;
            }

            resultBox.innerHTML = `
                <div class="panel">
                    <h3>${escapeHTML(plan.title)}</h3>
                    <p>${escapeHTML(plan.description)}</p>

                    <h4>Suggested Activities</h4>
                    <ul>
                        ${plan.activities.map(activity =>
                            `<li>${escapeHTML(activity)}</li>`
                        ).join("")}
                    </ul>

                    <h4>Organizer Checklist</h4>
                    <ul>
                        ${plan.checklist.map(item =>
                            `<li>${escapeHTML(item)}</li>`
                        ).join("")}
                    </ul>
                </div>
            `;
        });
}


// =====================================
// FEATURE 9: MULTILINGUAL SOCIETY ASSISTANT
// Free dictionary-based prototype
// =====================================

function translateSocietyMessage(message, language) {
    const translations = {
        en: {
            greeting: "Welcome to Urban Aangan!",
            complaint: "Please register your complaint through the Complaints section.",
            notice: "Please check the Notice Board for society announcements.",
            payment: "Please check your maintenance bill and payment details.",
            emergency: "For emergencies, contact the appropriate emergency services immediately."
        },

        hi: {
            greeting: "अर्बन आंगन में आपका स्वागत है!",
            complaint: "कृपया शिकायत दर्ज करने के लिए शिकायत अनुभाग में जाएँ।",
            notice: "सोसाइटी की घोषणाओं के लिए नोटिस बोर्ड देखें।",
            payment: "कृपया अपना मेंटेनेंस बिल और भुगतान विवरण देखें।",
            emergency: "आपातकालीन स्थिति में तुरंत संबंधित आपातकालीन सेवाओं से संपर्क करें।"
        },

        mr: {
            greeting: "अर्बन आंगणमध्ये आपले स्वागत आहे!",
            complaint: "कृपया तक्रार नोंदवण्यासाठी तक्रार विभागात जा.",
            notice: "सोसायटीच्या घोषणांसाठी नोटीस बोर्ड पहा.",
            payment: "कृपया आपले मेंटेनन्स बिल आणि पेमेंट तपशील तपासा.",
            emergency: "आपत्कालीन परिस्थितीत त्वरित संबंधित आपत्कालीन सेवांशी संपर्क साधा."
        }
    };

    const text = String(message || "").toLowerCase();

    let category = "greeting";

    if (text.includes("complaint") || text.includes("problem") || text.includes("शिकायत") || text.includes("तक्रार")) {
        category = "complaint";
    } else if (text.includes("notice") || text.includes("announcement") || text.includes("नोटिस") || text.includes("नोटीस")) {
        category = "notice";
    } else if (text.includes("payment") || text.includes("maintenance") || text.includes("bill") || text.includes("भुगतान") || text.includes("मेंटेनन्स")) {
        category = "payment";
    } else if (text.includes("emergency") || text.includes("fire") || text.includes("आपातकाल") || text.includes("आपत्कालीन")) {
        category = "emergency";
    }

    const selectedLanguage = translations[language] || translations.en;

    return selectedLanguage[category];
}


function renderMultilingualAssistant(content) {
    content.innerHTML = `
        ${heading("Multilingual Society Assistant", "Society information in your preferred language.")}

        <div class="panel">
            <h3>Select Your Language</h3>

            <select id="society-language">
                <option value="en">English</option>
                <option value="hi">हिन्दी (Hindi)</option>
                <option value="mr">मराठी (Marathi)</option>
            </select>

            <h3>Enter Your Question</h3>

            <textarea
                id="multilingual-question"
                placeholder="Example: How do I register a complaint?"
            ></textarea>

            <button type="button" id="translate-society-message">
                Get Response
            </button>
        </div>

        <div class="panel">
            <h3>Translated Response</h3>
            <div id="multilingual-answer">
                <p>Your response will appear here.</p>
            </div>
        </div>

        <p><small>Free fixed-phrase multilingual prototype supporting English, Hindi and Marathi.</small></p>
    `;

    const language = document.getElementById("society-language");
    const question = document.getElementById("multilingual-question");
    const answer = document.getElementById("multilingual-answer");

    document.getElementById("translate-society-message")
        .addEventListener("click", function() {
            const response = translateSocietyMessage(
                question.value,
                language.value
            );

            answer.textContent = response;
        });
}


// =====================================
// FEATURE 10: SMART EMERGENCY COMMUNICATION
// Free rule-based prototype
// =====================================

function generateEmergencyCommunication(type, details) {
    const message = String(details || "").trim();

    if (!message) {
        return {
            priority: "",
            instruction: "",
            announcement: ""
        };
    }

    const emergencyTemplates = {
        fire: {
            priority: "Critical",
            instruction: "Raise the alarm, evacuate using safe exits, avoid lifts and contact the fire service. Do not re-enter until authorities declare the area safe."
        },
        medical: {
            priority: "High",
            instruction: "Contact emergency medical services immediately. Keep the affected person safe and seek assistance from trained responders."
        },
        water: {
            priority: "Medium",
            instruction: "Avoid using affected water facilities until the issue is checked. Inform society management and follow official updates."
        },
        electricity: {
            priority: "High",
            instruction: "Stay away from exposed wires and affected electrical equipment. Do not attempt repairs yourself. Contact qualified personnel."
        },
        security: {
            priority: "High",
            instruction: "Move to a safe location, avoid confrontation and contact the appropriate emergency services or security personnel."
        },
        general: {
            priority: "High",
            instruction: "Follow official society instructions, avoid spreading unverified information and contact the appropriate emergency services if anyone is in immediate danger."
        }
    };

    const selected = emergencyTemplates[type] || emergencyTemplates.general;

    return {
        priority: selected.priority,
        instruction: selected.instruction,
        announcement:
            `IMPORTANT SOCIETY EMERGENCY ANNOUNCEMENT\n\n` +
            `Category: ${type.toUpperCase()}\n` +
            `Priority: ${selected.priority}\n\n` +
            `Details: ${message}\n\n` +
            `Safety Instructions: ${selected.instruction}\n\n` +
            `Please remain calm and follow verified instructions from society management and emergency authorities.`
    };
}


function renderEmergencyCommunication(content) {
    content.innerHTML = `
        ${heading("Smart Emergency Communication", "Prepare clear and timely emergency announcements.")}

        <div class="panel">
            <h3>Create Emergency Announcement</h3>

            <label for="emergency-category">Emergency Category</label>

            <select id="emergency-category">
                <option value="fire">Fire Emergency</option>
                <option value="medical">Medical Emergency</option>
                <option value="water">Water Supply Issue</option>
                <option value="electricity">Electrical Emergency</option>
                <option value="security">Security Concern</option>
                <option value="general">Other Emergency</option>
            </select>

            <textarea
                id="emergency-details"
                placeholder="Describe the emergency situation..."
                required
            ></textarea>

            <button type="button" id="generate-emergency">
                Generate Emergency Alert
            </button>
        </div>

        <div id="emergency-result"></div>

        <p><small>Prototype only. Review all emergency instructions before sharing. This feature does not send alerts automatically.</small></p>
    `;

    const category = document.getElementById("emergency-category");
    const details = document.getElementById("emergency-details");
    const result = document.getElementById("emergency-result");

    document.getElementById("generate-emergency")
        .addEventListener("click", function() {
            const emergency = generateEmergencyCommunication(
                category.value,
                details.value
            );

            if (!emergency.announcement) {
                result.textContent = "Please enter emergency details.";
                return;
            }

            result.innerHTML = `
                <div class="panel">
                    <h3>Emergency Priority: ${escapeHTML(emergency.priority)}</h3>

                    <h4>Safety Instructions</h4>
                    <p>${escapeHTML(emergency.instruction)}</p>

                    <h4>Generated Announcement</h4>
                    <textarea id="emergency-announcement" rows="12" readonly></textarea>

                    <button type="button" id="copy-emergency">
                        Copy Announcement
                    </button>
                </div>
            `;

            document.getElementById("emergency-announcement").value =
                emergency.announcement;

            document.getElementById("copy-emergency")
                .addEventListener("click", async function() {
                    const announcement = emergency.announcement;

                    try {
                        await navigator.clipboard.writeText(announcement);
                        alert("Emergency announcement copied!");
                    } catch (error) {
                        const textarea = document.getElementById("emergency-announcement");
                        textarea.select();
                        alert("Please copy the selected announcement manually.");
                    }
                });
        });
}



// 17. NOTICE BOARD


function renderNotices(content) {
    const canPost = ["admin", "secretary"].includes(currentUser.role);
    const records = getRecords("notice");

    let html = heading("Notice Board", "Important society announcements.");

    if (canPost) {
        html += `
            <div class="panel">
                <h3>Publish a Notice</h3>
                <form data-record="notice">
                    <input name="title" placeholder="Notice title" required>
                    <textarea name="description" placeholder="Notice details" required></textarea>
                    <button>Publish Notice</button>
                </form>
            </div>
        `;
    }

    html += `<div class="panel"><h3>Latest Notices</h3>`;

    if (records.length) {
        html += records.map(record => `
            <div class="record">
                <h3>${escapeHTML(record.title || "Society Notice")}</h3>
                <p>${escapeHTML(record.description || "")}</p>
                <button type="button"
                    onclick="summarizeNoticeUI(${Number(record.id)})">
                    Summarize Notice
                </button>
                <div id="notice-summary-${Number(record.id)}"></div>
            </div>
        `).join("");
    } else {
        html += "<p>No notices have been published yet.</p>";
    }

    html += `</div>`;
    content.innerHTML = html;
}

function summarizeNoticeUI(noticeId) {
    const notice = getRecords("notice").find(
        record => Number(record.id) === Number(noticeId)
    );

    if (!notice) return;

    const result = summarizeSocietyNotice(notice.description);

    const output = document.getElementById(
        `notice-summary-${Number(noticeId)}`
    );

    if (!output) return;

    output.innerHTML = `
        <div class="panel">
            <h4>AI Notice Summary</h4>
            <p><strong>Quick Summary:</strong>
                ${escapeHTML(result.summary)}
            </p>

            <h4>Important Dates</h4>
            ${
                result.dates.length
                    ? `<ul>${result.dates.map(date =>
                        `<li>${escapeHTML(date)}</li>`
                    ).join("")}</ul>`
                    : "<p>No specific dates detected.</p>"
            }

            <h4>Required Actions</h4>
            ${
                result.actions.length
                    ? `<ul>${result.actions.map(action =>
                        `<li>${escapeHTML(action)}</li>`
                    ).join("")}</ul>`
                    : "<p>No specific actions detected.</p>"
            }

            <small>Free rule-based prototype analysis</small>
        </div>
    `;
}


// 18. COMPLAINTS

function renderComplaints(content) {
    const isResident = currentUser.role === "resident";
    const isManager = ["admin", "secretary"].includes(currentUser.role);

    let records = getRecords("complaint");

    if (isResident) {
        records = records.filter(record => record.userEmail === currentUser.email);
    }

    let html = heading("Complaints", "Raise issues and follow their progress.");

    if (isResident) {
        html += `
            <div class="panel">
                <h3>Raise a Complaint</h3>
                <form data-record="complaint">
                    <input name="title" placeholder="Complaint subject" required>
                    <select name="category">
                        <option>Maintenance</option>
                        <option>Water Supply</option>
                        <option>Electricity</option>
                        <option>Cleanliness</option>
                        <option>Security</option>
                        <option>Other</option>
                    </select>
                    <textarea name="description" placeholder="Describe your issue" required></textarea>
                    <button>Submit Complaint</button>
                </form>
            </div>
        `;
    }

    html += `<div class="panel"><h3>Complaint Records</h3>`;

    if (!records.length) {
        html += `<p>No complaints available.</p>`;
    }

    records.forEach(record => {
        html += `
            <div class="record">
                <strong>${escapeHTML(record.title)}</strong>
                <p>${escapeHTML(record.description)}</p>
                <p>Category: ${escapeHTML(record.category || "Other")}</p>
                <p>Submitted by: ${escapeHTML(record.createdBy)}</p>
                <span class="status ${record.status === "Resolved" ? "resolved" : ""}">
                    ${escapeHTML(record.status || "Pending")}
                </span>
        `;

        if (record.aiCategory) {
    html += `
        <div class="ai-analysis">
            <strong>Complaint Intelligence — Free Demo</strong>
            <p>Suggested Category: ${escapeHTML(record.aiCategory)}</p>
            <p>Suggested Priority: ${escapeHTML(record.aiPriority)}</p>
            <p>Responsible Department: ${escapeHTML(record.aiDepartment)}</p>
            <p>Reason: ${escapeHTML(record.aiReason)}</p>
            <p>Suggested Action: ${escapeHTML(record.aiSuggestedAction)}</p>
            <small>${escapeHTML(record.aiAnalysisMode)}</small>
        </div>
    `;
}

        if (isManager && record.status !== "Resolved") {
            html += `
                <br>
                <button class="small-btn" onclick="resolveComplaint(${record.id})">
                    Mark Resolved
                </button>
            `;
        }

        html += `</div>`;
    });

    html += `</div>`;
    content.innerHTML = html;
}

function resolveComplaint(id) {
    const record = database.records.find(item =>
        item.id === id &&
        item.societyId === currentUser.societyId &&
        item.type === "complaint"
    );

    if (record && ["admin", "secretary"].includes(currentUser.role)) {
        record.status = "Resolved";
        saveDatabase();
        loadModule("complaints");
        notify("Complaint marked as resolved.");
    }
}


// 19. MEETINGS AND ATTENDANCE

function renderMeetings(content) {
    const isSecretary = currentUser.role === "secretary";
    const isResident = currentUser.role === "resident";

    let records = getRecords("meeting");

    let html = heading("Meetings", "Meeting schedules, minutes and attendance.");

    if (isSecretary) {
        html += `
            <div class="panel">
                <h3>Schedule a Meeting / Add Minutes</h3>
                <form data-record="meeting">
                    <input name="title" placeholder="Meeting title" required>
                    <input name="date" type="date" required>
                    <textarea name="description" placeholder="Agenda or meeting minutes" required></textarea>
                    <button>Save Meeting</button>
                </form>
            </div>
        `;
    }

    if (isResident) {
        html += `
            <div class="panel">
                <h3>Meeting Attendance</h3>
                <p>Record your attendance for a society meeting.</p>
                <form data-record="attendance">
                    <input name="title" placeholder="Meeting name" required>
                    <select name="attendance">
                        <option>Present</option>
                        <option>Unable to attend</option>
                    </select>
                    <button>Submit Attendance</button>
                </form>
            </div>
        `;
    }

    html += `<div class="panel"><h3>Meeting Records</h3>`;

    html += records.length
        ? records.map(record => recordHTML(record, `<p>Date: ${escapeHTML(record.date)}</p>`)).join("")
        : "<p>No meeting records yet.</p>";

    html += `</div>`;

    if (isSecretary) {
        const attendance = getRecords("attendance");
        html += `<div class="panel"><h3>Resident Attendance</h3>`;
        html += attendance.map(record => `
            <div class="record">
                <strong>${escapeHTML(record.createdBy)}</strong>
                <p>${escapeHTML(record.title)} — ${escapeHTML(record.attendance)}</p>
            </div>
        `).join("") || "<p>No attendance records yet.</p>";
        html += `</div>`;
    }

    content.innerHTML = html;
}


// 20. EXPENSES

function renderExpenses(content) {
    const isSecretary = currentUser.role === "secretary";
    const records = getRecords("expense");

    let html = heading("Society Expenses", "Maintain a simple record of society spending.");

    if (isSecretary) {
        html += `
            <div class="panel">
                <h3>Add Expense</h3>
                <form data-record="expense">
                    <input name="title" placeholder="Expense name" required>
                    <input name="amount" type="number" min="0" placeholder="Amount" required>
                    <input name="date" type="date">
                    <textarea name="description" placeholder="Expense details"></textarea>
                    <button>Save Expense</button>
                </form>
            </div>
        `;
    }

    const total = records.reduce((sum, item) => sum + Number(item.amount || 0), 0);

    html += `
        <div class="module-card">
            <div class="number">₹${total.toLocaleString("en-IN")}</div>
            <h3>Total Recorded Expenses</h3>
        </div>
        <div class="panel">
            <h3>Expense History</h3>
            ${records.map(record => `
                <div class="record">
                    <strong>${escapeHTML(record.title)}</strong>
                    <p>Amount: ₹${escapeHTML(record.amount)}</p>
                    <p>${escapeHTML(record.description)}</p>
                    <p>Date: ${escapeHTML(record.date)}</p>
                </div>
            `).join("") || "<p>No expenses recorded.</p>"}
        </div>
    `;

    content.innerHTML = html;
}


// 21. BILLS AND TAXES

function renderBills(content) {
    const records = getRecords("bill");
    let html = heading("Bills and Taxes", "Track society bills, taxes and payment reminders.");

    if (currentUser.role === "secretary") {
        html += `
            <div class="panel">
                <h3>Add a Due Bill</h3>
                <form data-record="bill">
                    <input name="title" placeholder="Bill / Tax name" required>
                    <input name="amount" type="number" placeholder="Amount" required>
                    <input name="date" type="date">
                    <select name="status">
                        <option>Due</option>
                        <option>Paid</option>
                    </select>
                    <button>Save Bill</button>
                </form>
            </div>
        `;
    }

    html += `<div class="panel"><h3>Bill Records</h3>`;

    html += records.map(record => `
        <div class="record">
            <strong>${escapeHTML(record.title)}</strong>
            <p>Amount: ₹${escapeHTML(record.amount)}</p>
            <p>Due date: ${escapeHTML(record.date)}</p>
            <span class="status ${record.status === "Paid" ? "resolved" : ""}">
                ${escapeHTML(record.status)}
            </span>
        </div>
    `).join("") || "<p>No bills added.</p>";

    html += `</div>`;
    content.innerHTML = html;
}


// 22. MAINTENANCE

function renderMaintenance(content) {
    const records = getRecords("maintenance");

    let html = heading("Maintenance Management", "Record maintenance work and updates.");

    if (currentUser.role === "secretary") {
        html += `
            <div class="panel">
                <h3>Add Maintenance Work</h3>
                <form data-record="maintenance">
                    <input name="title" placeholder="Maintenance work" required>
                    <input name="date" type="date">
                    <select name="status">
                        <option>Planned</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                    </select>
                    <textarea name="description" placeholder="Work details"></textarea>
                    <button>Save Maintenance Record</button>
                </form>
            </div>
        `;
    }

    html += `<div class="panel"><h3>Maintenance Records</h3>`;

    html += records.map(record => `
        <div class="record">
            <strong>${escapeHTML(record.title)}</strong>
            <p>${escapeHTML(record.description)}</p>
            <p>Date: ${escapeHTML(record.date)}</p>
            <span class="status">${escapeHTML(record.status)}</span>
        </div>
    `).join("") || "<p>No maintenance records yet.</p>";

    html += `</div>`;
    content.innerHTML = html;
}


// 23. EVENTS

function renderEvents(content) {
    const records = getRecords("event");
    const canAdd = ["secretary", "community"].includes(currentUser.role);

    let html = heading("Event Calendar", "Plan activities and community celebrations.");

    if (canAdd) {
        html += `
            <div class="panel">
                <h3>Schedule an Event</h3>
                <form data-record="event">
                    <input name="title" placeholder="Event name" required>
                    <input name="date" type="date" required>
                    <textarea name="description" placeholder="Event details"></textarea>
                    <button>Add Event</button>
                </form>
            </div>
        `;
    }

    html += `<div class="panel"><h3>Upcoming Events</h3>`;

    html += records.map(record => `
        <div class="record">
            <strong>${escapeHTML(record.title)}</strong>
            <p>Date: ${escapeHTML(record.date)}</p>
            <p>${escapeHTML(record.description)}</p>
        </div>
    `).join("") || "<p>No events scheduled yet.</p>";

    html += `</div>`;
    content.innerHTML = html;
}


// 24. EMERGENCY CONTACTS

function renderEmergency(content) {
    const records = getRecords("emergency");

    let html = heading("Emergency Contacts", "Keep important contacts accessible.");

    if (currentUser.role === "secretary") {
        html += `
            <div class="panel">
                <h3>Add Emergency Contact</h3>
                <form data-record="emergency">
                    <input name="title" placeholder="Contact name / Service" required>
                    <input name="phone" placeholder="Phone number" required>
                    <textarea name="description" placeholder="Details / Availability"></textarea>
                    <button>Save Contact</button>
                </form>
            </div>
        `;
    }

    html += `<div class="panel"><h3>Available Contacts</h3>`;

    html += records.map(record => `
        <div class="record">
            <strong>${escapeHTML(record.title)}</strong>
            <p>${escapeHTML(record.phone)}</p>
            <p>${escapeHTML(record.description)}</p>
        </div>
    `).join("") || "<p>No contacts have been added yet.</p>";

    html += `</div>`;
    content.innerHTML = html;
}


// 25. NEARBY ESSENTIAL STORES

function renderNearby(content) {
    const records = getRecords("nearby");

    let html = heading("Nearby Essentials", "Useful shops and services around your society.");

    if (currentUser.role === "secretary") {
        html += `
            <div class="panel">
                <h3>Add a Nearby Place</h3>
                <form data-record="nearby">
                    <input name="title" placeholder="Shop / Service name" required>
                    <input name="address" placeholder="Address" required>
                    <input name="link" placeholder="Google Maps link (optional)">
                    <input name="phone" placeholder="Contact number">
                    <button>Add Place</button>
                </form>
            </div>
        `;
    }

    html += `<div class="panel"><h3>Nearby Places</h3>`;

    html += records.map(record => `
        <div class="record">
            <strong>${escapeHTML(record.title)}</strong>
            <p>${escapeHTML(record.address)}</p>
            <p>${escapeHTML(record.phone)}</p>
            ${record.link ? `<a href="${safeLink(record.link)}" target="_blank" rel="noopener">View Map</a>` : ""}
        </div>
    `).join("") || "<p>No nearby places added.</p>";

    html += `</div>`;
    content.innerHTML = html;
}


// 26. RESIDENT DIRECTORY

function renderResidents(content) {
    const residents = getSocietyUsers().filter(user =>
        user.role === "resident" || user.role === "secretary"
    );

    let html = heading("Resident Directory", "Members registered in this society.");

    html += `<div class="module-grid">`;

    residents.forEach(user => {
        html += `
            <div class="module-card">
                <h3>${escapeHTML(user.name)}</h3>
                <p>Flat: ${escapeHTML(user.flat || "Office")}</p>
                <p>Role: ${escapeHTML(user.role)}</p>
                <p>Contact: ${escapeHTML(user.phone || "Not shared")}</p>
            </div>
        `;
    });

    html += `</div>`;

    if (!residents.length) {
        html += "<p>No registered residents yet.</p>";
    }

    content.innerHTML = html;
}


// 27. COMMUNITY GROUPS

function renderGroups(content) {
    const records = getRecords("groupMember");
    const groupUsers = getSocietyUsers().filter(user => user.role === "community");

    let html = heading("Community Groups", "Connect through shared interests and activities.");

    if (currentUser.role === "community") {
        html += `
            <div class="panel">
                <h3>Add a Group Member</h3>
                <form data-record="groupMember">
                    <input name="title" placeholder="Member name" required>
                    <input name="flat" placeholder="Flat number">
                    <input name="age" type="number" placeholder="Age">
                    <input name="gender" placeholder="Gender (optional)">
                    <input name="contact" placeholder="Contact">
                    <input name="email" type="email" placeholder="Email">
                    <input name="memberRole" placeholder="Group-specific role">
                    <button>Add Member</button>
                </form>
            </div>
        `;
    }

    html += `<div class="panel"><h3>Registered Community Groups</h3>`;

    html += groupUsers.map(user => `
        <div class="record">
            <strong>${escapeHTML(user.groupName || user.name)}</strong>
            <p>Contact: ${escapeHTML(user.phone || "Not provided")}</p>
            <p>Purpose: ${escapeHTML(user.groupPurpose || "Community group")}</p>
            ${user.groupLink ? `<a href="${safeLink(user.groupLink)}" target="_blank" rel="noopener">Open Group Link</a>` : ""}
        </div>
    `).join("") || "<p>No community groups registered.</p>";

    html += `</div><div class="panel"><h3>Group Members</h3>`;

    html += records.map(record => `
        <div class="record">
            <strong>${escapeHTML(record.title)}</strong>
            <p>Flat: ${escapeHTML(record.flat)}</p>
            <p>Group role: ${escapeHTML(record.memberRole)}</p>
            <p>Contact: ${escapeHTML(record.contact)}</p>
        </div>
    `).join("") || "<p>No group members added yet.</p>";

    html += `</div>`;
    content.innerHTML = html;
}


// 28. MARKETPLACE

function renderMarketplace(content) {
    const records = getRecords("marketplace");

    let html = heading("Community Marketplace", "Buy, sell or swap household items with neighbours.");

    if (currentUser.role === "resident") {
        html += `
            <div class="panel">
                <h3>Post an Item</h3>
                <form data-record="marketplace">
                    <input name="title" placeholder="Item name" required>
                    <select name="itemAction">
                        <option>For Sale</option>
                        <option>For Swap</option>
                        <option>Free / Give Away</option>
                    </select>
                    <input name="amount" type="number" placeholder="Price (if applicable)">
                    <textarea name="description" placeholder="Item condition and details"></textarea>
                    <button>Post Item</button>
                </form>
            </div>
        `;
    }

    html += `<div class="panel"><h3>Available Items</h3>`;

    html += records.map(record => `
        <div class="record">
            <strong>${escapeHTML(record.title)}</strong>
            <p>${escapeHTML(record.itemAction)}</p>
            <p>${escapeHTML(record.description)}</p>
            <p>Price: ${escapeHTML(record.amount || "Not specified")}</p>
            <p>Posted by: ${escapeHTML(record.createdBy)}</p>
        </div>
    `).join("") || "<p>No items posted yet.</p>";

    html += `</div>`;
    content.innerHTML = html;
}


// 29. HELP AND SUPPORT

function renderHelp(content) {
    const records = getRecords("help");

    let html = heading("Community Help", "Ask for support or offer a helping hand.");

    html += `
        <div class="panel">
            <h3>Request Support</h3>
            <form data-record="help">
                <input name="title" placeholder="What help do you need?" required>
                <select name="category">
                    <option>Medical assistance</option>
                    <option>Education</option>
                    <option>Household help</option>
                    <option>Transport</option>
                    <option>Other</option>
                </select>
                <textarea name="description" placeholder="Share a few details"></textarea>
                <button>Submit Request</button>
            </form>
        </div>

        <div class="panel">
            <h3>Community Requests</h3>
            ${records.map(record => `
                <div class="record">
                    <strong>${escapeHTML(record.title)}</strong>
                    <p>${escapeHTML(record.category)}</p>
                    <p>${escapeHTML(record.description)}</p>
                    <p>Posted by: ${escapeHTML(record.createdBy)}</p>
                </div>
            `).join("") || "<p>No support requests yet.</p>"}
        </div>
    `;

    content.innerHTML = html;
}


// FREE COMPLAINT INTELLIGENCE CONNECTION

async function getComplaintAIAnalysis(description) {
    try {
        const response = await fetch(
            "http://localhost:5000/api/analyze-complaint",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    description: description
                })
            }
        );

        if (!response.ok) {
            throw new Error("Backend analysis failed");
        }

        const result = await response.json();

        if (!result.success) {
            throw new Error("Analysis was unsuccessful");
        }

        return result.analysis;

    } catch (error) {
        console.error("Complaint AI error:", error);
        return null;
    }
}


// 30. COMMON FORM SUBMISSION


// 30. COMMON FORM SUBMISSION WITH FREE COMPLAINT INTELLIGENCE

document.getElementById("dashboardContent").addEventListener("submit", async function(event) {

    const form = event.target;

    if (!form.matches("[data-record]")) return;

    event.preventDefault();

    const type = form.dataset.record;
    const data = {};

    form.querySelectorAll("[name]").forEach(field => {
        data[field.name] = field.value.trim();
    });

    const submitButton = form.querySelector("button");
    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Processing...";
    }

    let aiAnalysis = null;

    try {

        if (type === "complaint") {

            data.userEmail = currentUser.email;
            data.status = "Pending";

            // Analyse complaint using our free backend
            aiAnalysis = await getComplaintAIAnalysis(data.description);

            // Save AI recommendations separately
            if (aiAnalysis) {
                data.aiCategory = aiAnalysis.category;
                data.aiPriority = aiAnalysis.priority;
                data.aiDepartment = aiAnalysis.department;
                data.aiReason = aiAnalysis.reason;
                data.aiSuggestedAction = aiAnalysis.suggestedAction;
                data.aiAnalysisMode = aiAnalysis.analysisMode;
            }
        }

        addRecord(type, data);

        if (type === "complaint" && !aiAnalysis) {
            notify("Complaint saved. AI analysis unavailable.");
        } else if (type === "complaint") {
            notify("Complaint submitted and analysed successfully!");
        } else {
            notify("Information saved successfully.");
        }

        loadModule(
            type === "complaint" ? "complaints" :
            type === "event" ? "events" :
            type === "notice" ? "notices" :
            type === "meeting" || type === "attendance" ? "meetings" :
            type === "expense" ? "expenses" :
            type === "bill" ? "bills" :
            type === "maintenance" ? "maintenance" :
            type === "emergency" ? "emergency" :
            type === "nearby" ? "nearby" :
            type === "groupMember" ? "groups" :
            type === "marketplace" ? "marketplace" : "help"
        );

    } catch (error) {

        console.error("Form submission error:", error);
        notify("Something went wrong. Please try again.");

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Submit";
        }
    }
});


// 31. SAFE MAP LINKS

function safeLink(value) {
    try {
        const url = new URL(value);
        if (url.protocol === "https:" || url.protocol === "http:") {
            return escapeHTML(url.href);
        }
    } catch (error) {
        return "#";
    }

    return "#";
}


// 32. STARTUP

updateSocietyDropdowns();
updateRegistrationFields();

if (currentUser) {
    const savedUser = database.users.find(user =>
        user.id === currentUser.id &&
        user.societyId === currentUser.societyId
    );

    if (savedUser) {
        currentUser = savedUser;
        saveCurrentUser();
        openDashboard();
    } else {
        currentUser = null;
        localStorage.removeItem("urbanCurrentUser");
        showPage("home");
    }
} else {
    showPage("home");
}
