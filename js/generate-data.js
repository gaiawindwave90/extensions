import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

///////// TurboWarp
const officialExtensionsPath = resolve(root, "data", "tw-extensions.json");
const officialOutputPath = resolve(root, "data", "generated", "turbowarp.json");
const twExt = JSON.parse(readFileSync(officialExtensionsPath, "utf-8"));

const officialLibrary = {
  extensions: twExt
    .map((ext) => ({
      slug: `https://extensions.turbowarp.org/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://extensions.turbowarp.org/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['turbowarp'],
		icon: 'https://gaiawindwave90.github.io/extensions/img/icons/turbowarp.svg',
    })),
};

writeFileSync(officialOutputPath, JSON.stringify(officialLibrary, null, 2) + "\n");
console.log(`Generated ${officialLibrary.extensions.length} TurboWarp extensions`);

///////// PenguinMod
const penguinExtensionsPath = resolve(root, "data", "pm-extensions.json");
const penguinOutputPath = resolve(root, "data", "generated", "penguinmod.json");
const pmExt = JSON.parse(readFileSync(penguinExtensionsPath, "utf-8"));

const penguinLibrary = {
  extensions: pmExt
    .map((ext) => ({
      slug: `https://extensions.penguinmod.com/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://extensions.penguinmod.com/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['penguinmod'],
		icon: 'https://gaiawindwave90.github.io/extensions/img/icons/penguinmod.svg',
    })),
};

writeFileSync(penguinOutputPath, JSON.stringify(penguinLibrary, null, 2) + "\n");
console.log(`Generated ${penguinLibrary.extensions.length} PenguinMod extensions`);

///////// SharkPool
const sharkExtensionsPath = resolve(root, "data", "sp-extensions.json");
const sharkOutputPath = resolve(root, "data", "generated", "sharkpool.json");
const spExt = JSON.parse(readFileSync(sharkExtensionsPath, "utf-8"));

const sharkLibrary = {
  extensions: spExt
    .map((ext) => ({
      slug: `https://sharkpool-sp.github.io/SharkPools-Extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://sharkpool-sp.github.io/SharkPools-Extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['sharkpool'],
		icon: 'https://gaiawindwave90.github.io/extensions/img/icons/sharkpool.svg',
    })),
};

writeFileSync(sharkOutputPath, JSON.stringify(sharkLibrary, null, 2) + "\n");
console.log(`Generated ${sharkLibrary.extensions.length} SharkPool extensions`);

///////// Ark IDE
const arkExtensionsPath = resolve(root, "data", "ark-extensions.json");
const arkOutputPath = resolve(root, "data", "generated", "arkide.json");
const arkExt = JSON.parse(readFileSync(arkExtensionsPath, "utf-8"));

const arkLibrary = {
  extensions: arkExt
    .map((ext) => ({
      slug: `https://gaiawindwave90.github.io/arkide-extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://gaiawindwave90.github.io/arkide-extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['arkide'],
	  icon: 'https://gaiawindwave90.github.io/extensions/img/icons/arkide.png',
    })),
};

writeFileSync(arkOutputPath, JSON.stringify(arkLibrary, null, 2) + "\n");
console.log(`Generated ${arkLibrary.extensions.length} Ark IDE extensions`);
/////////

///////// Snail IDE
const snailExtensionsPath = resolve(root, "data", "snail-extensions.json");
const snailOutputPath = resolve(root, "data", "generated", "snailide.json");
const snailExt = JSON.parse(readFileSync(snailExtensionsPath, "utf-8"));

const snailLibrary = {
  extensions: snailExt
    .map((ext) => ({
      slug: `https://snail-ide.js.org/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://snail-ide.js.org/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['snailide'],
	  icon: 'https://gaiawindwave90.github.io/extensions/img/icons/snailide.svg',
    })),
};

writeFileSync(snailOutputPath, JSON.stringify(snailLibrary, null, 2) + "\n");
console.log(`Generated ${snailLibrary.extensions.length} Snail IDE extensions`);
/////////

///////// DinosaurMod
const dinoExtensionsPath = resolve(root, "data", "dm-extensions.json");
const dinoOutputPath = resolve(root, "data", "generated", "dinosaurmod.json");
const dmExt = JSON.parse(readFileSync(dinoExtensionsPath, "utf-8"));

const dinoLibrary = {
  extensions: dmExt
    .map((ext) => ({
      slug: `https://raw.githubusercontent.com/Dinosaurmod/extensions/refs/heads/main/src/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://raw.githubusercontent.com/Dinosaurmod/extensions/refs/heads/main/src/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['dinosaurmod'],
	  icon: 'https://gaiawindwave90.github.io/extensions/img/icons/dinosaurmod.svg',
    })),
};

writeFileSync(dinoOutputPath, JSON.stringify(dinoLibrary, null, 2) + "\n");
console.log(`Generated ${dinoLibrary.extensions.length} DinosaurMod extensions`);
/////////

///////// ElectraMod
const electraExtensionsPath = resolve(root, "data", "em-extensions.json");
const electraOutputPath = resolve(root, "data", "generated", "electramod.json");
const emExt = JSON.parse(readFileSync(electraExtensionsPath, "utf-8"));

const electraLibrary = {
  extensions: emExt
    .map((ext) => ({
      slug: `https://raw.githubusercontent.com/ElectraMod/ElectraMod-ExtensionsGallery/refs/heads/main/static/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://raw.githubusercontent.com/ElectraMod/ElectraMod-ExtensionsGallery/refs/heads/main/static/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['electramod'],
	  icon: 'https://gaiawindwave90.github.io/extensions/img/icons/electramod.svg',
    })),
};

writeFileSync(electraOutputPath, JSON.stringify(electraLibrary, null, 2) + "\n");
console.log(`Generated ${electraLibrary.extensions.length} ElectraMod extensions`);
/////////

///////// GaiaMod
const gaiaExtensionsPath = resolve(root, "data", "gm-extensions.json");
const gaiaOutputPath = resolve(root, "data", "generated", "gaiamod.json");
const gmExt = JSON.parse(readFileSync(gaiaExtensionsPath, "utf-8"));

const gaiaLibrary = {
  extensions: gmExt
    .map((ext) => ({
      slug: `https://gaiawindwave90.github.io/gm-extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://gaiawindwave90.github.io/gm-extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['gaiamod'],
	  icon: 'https://gaiawindwave90.github.io/extensions/img/icons/gaiamod.png',
    })),
};

writeFileSync(gaiaOutputPath, JSON.stringify(gaiaLibrary, null, 2) + "\n");
console.log(`Generated ${gaiaLibrary.extensions.length} GaiaMod extensions`);
/////////

///////// PotentiaMod
const potentiaExtensionsPath = resolve(root, "data", "pot-extensions.json");
const potentiaOutputPath = resolve(root, "data", "generated", "potentiamod.json");
const potExt = JSON.parse(readFileSync(potentiaExtensionsPath, "utf-8"));

const potentiaLibrary = {
  extensions: potExt
    .map((ext) => ({
      slug: `https://potentiamod.github.io/pot-extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://potentiamod.github.io/pot-extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['potentiamod'],
	  icon: 'https://gaiawindwave90.github.io/extensions/img/icons/potentiamod.svg',
    })),
};

writeFileSync(potentiaOutputPath, JSON.stringify(potentiaLibrary, null, 2) + "\n");
console.log(`Generated ${potentiaLibrary.extensions.length} PotentiaMod extensions`);
/////////

///////// OmniBlocks
const omniExtensionsPath = resolve(root, "data", "ob-extensions.json");
const omniOutputPath = resolve(root, "data", "generated", "omniblocks.json");
const obExt = JSON.parse(readFileSync(omniExtensionsPath, "utf-8"));

const omniLibrary = {
  extensions: obExt
    .map((ext) => ({
      slug: `https://omniblocks.org/extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://omniblocks.org/extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['omniblocks'],
	  icon: 'https://gaiawindwave90.github.io/extensions/img/icons/omniblocks.png',
    })),
};

writeFileSync(omniOutputPath, JSON.stringify(omniLibrary, null, 2) + "\n");
console.log(`Generated ${omniLibrary.extensions.length} OmniBlocks extensions`);
/////////

///////// DashBlocks
const dashExtensionsPath = resolve(root, "data", "dash-extensions.json");
const dashOutputPath = resolve(root, "data", "generated", "dash.json");
const dashExt = JSON.parse(readFileSync(dashExtensionsPath, "utf-8"));

const dashLibrary = {
  extensions: dashExt
    .map((ext) => ({
      slug: `https://dashblocks.org/extensions/static/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://dashblocks.org/extensions/static/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['dash'],
	  icon: 'https://gaiawindwave90.github.io/extensions/img/icons/dashblocks.svg',
    })),
};

writeFileSync(dashOutputPath, JSON.stringify(dashLibrary, null, 2) + "\n");
console.log(`Generated ${dashLibrary.extensions.length} DashBlocks extensions`);
/////////

///////// NitroBolt
const nitroExtensionsPath = resolve(root, "data", "nb-extensions.json");
const nitroOutputPath = resolve(root, "data", "generated", "nitrobolt.json");
const nbExt = JSON.parse(readFileSync(nitroExtensionsPath, "utf-8"));

const nitroLibrary = {
  extensions: nbExt
    .map((ext) => ({
      slug: `https://extensions.nitrobolt.org/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://extensions.nitrobolt.org/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['nitrobolt'],
		icon: 'https://extensions.nitrobolt.org/favicon.ico',
    })),
};

writeFileSync(nitroOutputPath, JSON.stringify(nitroLibrary, null, 2) + "\n");
console.log(`Generated ${nitroLibrary.extensions.length} NitroBolt extensions`);
/////////

///////// AfterCode
const acExtensionsPath = resolve(root, "data", "ac-extensions.json");
const acOutputPath = resolve(root, "data", "generated", "aftercode.json");
const acExt = JSON.parse(readFileSync(acExtensionsPath, "utf-8"));

const acLibrary = {
  extensions: acExt
    .map((ext) => ({
      slug: `https://aftercode-official.github.io/Aftercode-extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://aftercode-official.github.io/Aftercode-extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['aftercode'],
	  icon: 'https://avatars.githubusercontent.com/u/319112398?s=200&v=4',
    })),
};

writeFileSync(acOutputPath, JSON.stringify(acLibrary, null, 2) + "\n");
console.log(`Generated ${acLibrary.extensions.length} AfterCode extensions`);
/////////

///////// MistWarp
const mistExtensionsPath = resolve(root, "data", "mist-extensions.json");
const mistOutputPath = resolve(root, "data", "generated", "mistium.json");
const mistExt = JSON.parse(readFileSync(mistExtensionsPath, "utf-8"));

const mistLibrary = {
  extensions: mistExt
    .map((ext) => ({
      slug: `https://extensions.mistium.com/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://extensions.mistium.com/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['mistium'],
	  icon: 'https://gaiawindwave90.github.io/extensions/img/icons/mistwarp.svg',
    })),
};

writeFileSync(mistOutputPath, JSON.stringify(mistLibrary, null, 2) + "\n");
console.log(`Generated ${mistLibrary.extensions.length} MistWarp extensions`);
/////////

///////// Astra Editor
const astraExtensionsPath = resolve(root, "data", "ae-extensions.json");
const astraOutputPath = resolve(root, "data", "generated", "astraeditor.json");
const aeExt = JSON.parse(readFileSync(astraExtensionsPath, "utf-8"));

const astraLibrary = {
  extensions: aeExt
    .map((ext) => ({
      slug: `https://editors.astras.top/extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://editors.astras.top/extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['astraeditor'],
		icon: 'https://gaiawindwave90.github.io/extensions/img/icons/astraeditor.png',
    })),
};

writeFileSync(astraOutputPath, JSON.stringify(astraLibrary, null, 2) + "\n");
console.log(`Generated ${astraLibrary.extensions.length} AstraEditor extensions`);

///////// 02Engine
const engineExtensionsPath = resolve(root, "data", "ztengine-extensions.json");
const engineOutputPath = resolve(root, "data", "generated", "02engine.json");
const engineExt = JSON.parse(readFileSync(engineExtensionsPath, "utf-8"));

const engineLibrary = {
  extensions: engineExt
    .map((ext) => ({
      slug: `https://extensions.02engine.02studio.xyz/extension/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://extensions.02engine.02studio.xyz/image/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['ztengines'],
		icon: 'https://editor.02engine.org/favicon.ico',
    })),
};

writeFileSync(engineOutputPath, JSON.stringify(engineLibrary, null, 2) + "\n");
console.log(`Generated ${engineLibrary.extensions.length} 02Engine extensions`);

///////// Bilup
const bilupExtensionsPath = resolve(root, "data", "bilup-extensions.json");
const bilupOutputPath = resolve(root, "data", "generated", "bilup.json");
const blExt = JSON.parse(readFileSync(bilupExtensionsPath, "utf-8"));

const bilupLibrary = {
  extensions: blExt
    .map((ext) => ({
      slug: `https://extensions.bilup.org/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://extensions.bilup.org/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['bilup'],
		icon: 'https://gaiawindwave90.github.io/extensions/img/icons/bilup.svg',
    })),
};

writeFileSync(bilupOutputPath, JSON.stringify(bilupLibrary, null, 2) + "\n");
console.log(`Generated ${bilupLibrary.extensions.length} Bilup extensions`);

///////// CattyMod
const cattyExtensionsPath = resolve(root, "data", "catty-extensions.json");
const cattyOutputPath = resolve(root, "data", "generated", "cattymod.json");
const cattyExt = JSON.parse(readFileSync(cattyExtensionsPath, "utf-8"));

const cattyLibrary = {
  extensions: cattyExt
    .map((ext) => ({
      slug: `https://cattymod.app/extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://cattymod.app/extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['cattymod'],
		icon: 'https://gaiawindwave90.github.io/extensions/img/icons/cattymod.svg',
    })),
};

writeFileSync(cattyOutputPath, JSON.stringify(cattyLibrary, null, 2) + "\n");
console.log(`Generated ${cattyLibrary.extensions.length} CattyMod extensions`);

///////// CapivaraMod
const capivaraExtensionsPath = resolve(root, "data", "capivara-extensions.json");
const capivaraOutputPath = resolve(root, "data", "generated", "capivaramod.json");
const cmExt = JSON.parse(readFileSync(capivaraExtensionsPath, "utf-8"));

const capivaraLibrary = {
  extensions: cmExt
    .map((ext) => ({
      slug: `https://capivaramod.github.io/extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://capivaramod.github.io/extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
		tag: ['capivaramod'],
		icon: 'https://capivaramod.github.io/favicon.ico',
    })),
};

writeFileSync(capivaraOutputPath, JSON.stringify(capivaraLibrary, null, 2) + "\n");
console.log(`Generated ${capivaraLibrary.extensions.length} CapybaraMod extensions`);

///////// CrispStrobe/BrickWright
const brickExtensionsPath = resolve(root, "data", "brickwright-extensions.json");
const brickOutputPath = resolve(root, "data", "generated", "crispstrobe.json");
const csExt = JSON.parse(readFileSync(brickExtensionsPath, "utf-8"));

const brickLibrary = {
  extensions: csExt
    .map((ext) => ({
      slug: `https://crispstrobe.github.io/extensions/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://crispstrobe.github.io/extensions/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['crispstrobe'],
	  icon: 'https://gaiawindwave90.github.io/extensions/img/icons/placeholder.svg',
    })),
};

writeFileSync(brickOutputPath, JSON.stringify(brickLibrary, null, 2) + "\n");
console.log(`Generated ${brickLibrary.extensions.length} CrispStrobe extensions`);
/////////

///////// Pooiod7
const pooExtensionsPath = resolve(root, "data", "pooid-extensions.json");
const pooOutputPath = resolve(root, "data", "generated", "pooiod.json");
const pooExt = JSON.parse(readFileSync(pooExtensionsPath, "utf-8"));

const pooLibrary = {
  extensions: pooExt
    .map((ext) => ({
      slug: `https://p7scratchextensions.pages.dev/ext/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://p7scratchextensions.pages.dev/ext/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['pooiod'],
	  icon: 'https://potentiamod.github.io/extensions/img/icons/placeholder.svg',
    })),
};

writeFileSync(pooOutputPath, JSON.stringify(pooLibrary, null, 2) + "\n");
console.log(`Generated ${pooLibrary.extensions.length} Pooiod7 extensions`);
/////////

///////// Axolay
const axoExtensionsPath = resolve(root, "data", "axolay-extensions.json");
const axoOutputPath = resolve(root, "data", "generated", "axolay.json");
const axExt = JSON.parse(readFileSync(axoExtensionsPath, "utf-8"));

const axoLibrary = {
  extensions: axExt
    .map((ext) => ({
      slug: `https://greedyallay.github.io/extensions/resources/${ext.url || ext.slug || ext.code}.js`,
      id: ext.id,
      name: ext.name,
      description: ext.description,
      image: `https://greedyallay.github.io/extensions/resources/${ext.thumb || ext.image || ext.banner}`,
	  by: [
            ...(ext.original || []),
            ...(ext.by || [])
        ].map(credit => credit.name),
	  tag: ['axolay'],
	  icon: 'https://potentiamod.github.io/extensions/img/icons/placeholder.svg',
    })),
};

writeFileSync(axoOutputPath, JSON.stringify(axoLibrary, null, 2) + "\n");
console.log(`Generated ${axoLibrary.extensions.length} Axolay extensions`);
/////////

console.log(`✓ Library generated successfully!`);