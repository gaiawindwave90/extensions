const PACKS = [
    "https://gaiawindwave90.github.io/extensions/data/generated/turbowarp.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/penguinmod.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/sharkpool.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/pooiod.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/axolay.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/arkide.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/snailide.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/dinosaurmod.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/electramod.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/gaiamod.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/potentiamod.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/omniblocks.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/cattymod.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/aftercode.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/nitrobolt.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/mistium.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/astraeditor.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/02engine.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/bilup.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/dash.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/capivaramod.json",
    "https://gaiawindwave90.github.io/extensions/data/generated/crispstrobe.json"
];

async function loadLibrary() {
    const library = document.getElementById("library");

    try {
        const responses = await Promise.all(
            PACKS.map(async url => {
                try {
                    const response = await fetch(url);
                    const json = await response.json();

                    return {
                        packUrl: url,
                        data: json
                    };
                } catch {
                    return null;
                }
            })
        );

        const extensions = [];

        responses.forEach(pack => {
            if (!pack) return;

            const list =
                pack.data.extensions ||
                pack.data.items ||
                [];

            list.forEach(ext => {
                extensions.push({
                    ...ext,
                    sourcePack: pack.packUrl
                });
            });
        });
        
        library.innerHTML = "";

        extensions.forEach(ext => {

     const authors = [
    ...(ext.original || []),
    ...(ext.by || [])
]
.map(author =>
    typeof author === "string"
        ? author
        : author?.name
)
.filter(Boolean)
.join(", ") || "Anon";

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
             <img width="100%"
            src="${ext.image}"
            onerror="this.onerror=null;this.src='https://gaiawindwave90.github.io/extensions/img/placeholder.png';"
          />
<h3>${ext.name}</h3>
<i class="author">${authors}</i>
<p class="description">${ext.description || "No description"}</p>
<center><img width="25px"
            src="${ext.icon}"/>
<p class="description">${ext.tag}</p>
${surpriseMode
    ? `<button class="loadExt">Load!</button>`
    : `
        <button class="view">View</button>
        <button class="copy">Copy</button>
        <button class="open">Open on PotentiaMod</button>
    `
}
</center>
            `;

            if (surpriseMode) {
    card.querySelector(".loadExt").onclick = () => {
        const url = ext.url || ext.slug || ext.href;

        if (!url) {
            alert("Extension URL not found.");
            return;
        }

        const messager =
            window.opener || window.parent;

        if (!messager) {
            alert("Failed to load to the editor");
            return;
        }

        const allowedOrigins = [
            "https://potentiamod.github.io",
            "https://gaiawindwave90.github.io/GaiaMod",
            "https://gaiamod-main.github.io",
            "http://localhost:8601" //development version
        ];

        // Use the embedding/opener origin when available.
        // The origin must match the actual receiving window.
        const origin = document.referrer
            ? new URL(document.referrer).origin
            : null;

        if (!origin || !allowedOrigins.includes(origin)) {
            alert("Unable to verify the editor origin.");
            return;
        }

        messager.postMessage({
            loadExt: url
        }, origin);
       alert("Loaded!\nPlease check the editor.");
};
} else {
card.querySelector(".view")
                .onclick = () =>
                    window.open(
                        ext.url ||
                        ext.slug ||
                        ext.href,
                        "_blank"
                    );
					
                    
	card.querySelector(".copy")
    .onclick = async () => {
        const url =
            ext.url ||
            ext.slug ||
            ext.href;

        try {
            await navigator.clipboard.writeText(url);
            alert("Copied!");
        } catch (err) {
            console.error("Copy failed:", err);
        }
    };
    
    card.querySelector(".open")
    .onclick = () => {
        const extensionUrl =
            ext.url ||
            ext.slug ||
            ext.href;

        window.open(
            "https://potentiamod.github.io/editor.html?extension=" +
            encodeURIComponent(extensionUrl),
            "_blank"
        );
    };
}
	
	    
					

            library.appendChild(card);
        });

    } catch (err) {
        library.innerHTML = "Failed to load packs.";
        console.error(err);
    }
}

loadLibrary();