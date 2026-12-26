window.BLINDX = {

    // Branding
    // logo: .png | .jpg | .svg | .gif | .webm (3D animated) — transparent background recommended
    server: {
        pageTitle: "BLIND X Loading",
        name: "BLIND X",
        subtitle: "ROLEPLAY",
        badge: "Season 01 · Now Live",
        tagline: "A new city. A new story. Built by the community, played your way — welcome to the streets.",
        welcomeText: "Welcome,",
        defaultPlayerName: "Citizen",
        logo: "./assets/img/logo.svg",
        showLogo: true
    },

    // Theme
    theme: {
        accent: "#2afd23",
        background: "#030503",
        text: "#effff0",
        muted: "#8c9a8c"
    },

    // Background: mode "video" or "clean"
    background: {
        mode: "video",
        allowToggle: true,
        videos: [
            "./assets/video/background.webm"
        ],
        shuffle: false,
        crossfade: 1.2,
        poster: "./assets/img/poster.jpg",
        overlay: 1,
        videoSound: false,
        videoVolume: 40
    },

    // Music player
    music: {
        enabled: true,
        autoplay: true,
        shuffle: false,
        volume: 35,
        tracks: [
            { name: "Night Mashup", artist: "BLIND X Team", src: "./assets/music/Nighty_mashup.mp3" }
        ]
    },

    // Loading progress
    loading: {
        demoMode: false,
        completeText: "Ready — dropping you into the city",
        statuses: [
            { at: 0,  text: "Connecting to server..." },
            { at: 15, text: "Mounting resources..." },
            { at: 40, text: "Streaming world assets..." },
            { at: 65, text: "Building the city..." },
            { at: 88, text: "Finalizing your session..." }
        ],
        stages: [
            { at: 0,  label: "Connect" },
            { at: 20, label: "Resources" },
            { at: 50, label: "World" },
            { at: 85, label: "Session" }
        ],
        tipInterval: 7000,
        tips: [
            "Press F1 to open the radial menu and access most interactions.",
            "Read the rules before you start — staff are always watching the city.",
            "Need help? Open a ticket in our Discord and staff will assist you.",
            "Fear RP matters. Value your life like it's the only one you have.",
            "Use /report in-game to contact online staff members.",
            "Press H anytime on this screen to hide the UI and enjoy the view."
        ]
    },

    // Navigation tabs
    tabs: [
        { id: "home",     label: "Home" },
        { id: "rules",    label: "Rules",    title: "Server Rules",  kicker: "01 // GUIDELINES" },
        { id: "keybinds", label: "Keybinds", title: "Keybinds",      kicker: "02 // CONTROLS" },
        { id: "staff",    label: "Staff",    title: "Staff Team",    kicker: "03 // THE TEAM" },
        { id: "updates",  label: "Updates",  title: "Latest Updates", kicker: "04 // CHANGELOG" }
    ],

    // Server rules
    rules: [
        { title: "Respect Everyone",  text: "Be kind to all players and staff. Toxicity, hate speech and harassment are not tolerated." },
        { title: "No Cheating",       text: "Exploits, mod menus or any third-party advantage = permanent ban." },
        { title: "No RDM / VDM",      text: "Random deathmatch and vehicle deathmatch are strictly prohibited." },
        { title: "No Metagaming",     text: "Out-of-character info must never influence in-character actions." },
        { title: "No Powergaming",    text: "Don't force unrealistic actions or outcomes on other players." },
        { title: "Value Your Life",   text: "Always roleplay fear and keep immersion alive for everyone." }
    ],

    // Keybinds
    keybinds: [
        { key: "F1",  action: "Radial Menu" },
        { key: "E",   action: "Interact" },
        { key: "TAB", action: "Inventory" },
        { key: "M",   action: "Phone" },
        { key: "T",   action: "Chat" },
        { key: "B",   action: "Seatbelt" },
        { key: "Z",   action: "Voice Range" },
        { key: "X",   action: "Hands Up" },
        { key: "L",   action: "Lock Vehicle" },
        { key: "G",   action: "Engine" },
        { key: "F3",  action: "Emotes" },
        { key: "ESC", action: "Pause Menu" }
    ],

    // Staff team (optional avatar: { name, title, avatar })
    staff: [
        { role: "Founders",   members: [ { name: "Blind X", title: "Owner & Founder" } ] },
        { role: "Management", members: [ { name: "Alvin", title: "Head Admin" }, { name: "Rush", title: "Community Manager" } ] },
        { role: "Developers", members: [ { name: "Harry", title: "Lead Developer" }, { name: "Nova", title: "Scripter" } ] }
    ],

    // Changelog
    updates: [
        { version: "v1.2", date: "05 OCT 2026", title: "City Expansion", items: [ "New Vinewood hills housing", "Reworked police MDT", "Performance improvements" ] },
        { version: "v1.1", date: "20 SEP 2026", title: "Jobs Update",    items: [ "Trucker & mechanic jobs", "New car dealership", "Bug fixes" ] },
        { version: "v1.0", date: "01 SEP 2026", title: "Launch",         items: [ "BLIND X Roleplay is live!" ] }
    ],

    // Socials: discord | youtube | tiktok | instagram | facebook | twitch | globe | store
    socials: [
        { type: "discord", label: "Discord",     url: "https://discord.gg/your-invite" },
        { type: "store",   label: "Tebex Store", url: "https://your-store.tebex.io" },
        { type: "youtube", label: "YouTube",     url: "https://youtube.com/@your-channel" },
        { type: "tiktok",  label: "TikTok",      url: "https://tiktok.com/@your-page" },
        { type: "globe",   label: "Website",     url: "" }
    ],

    bootDuration: 1600
};
