import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const markup = read("index.html");
const i18nKeys = [...markup.matchAll(/data-i18n="([^"]+)"/g)].map(match => match[1]);

function render(initialLanguage) {
  const elements = new Map();
  const element = () => ({
    innerHTML: "", textContent: "", dataset: {}, classList: { add() {}, remove() {} },
    setAttribute() {}, addEventListener() {}, replaceChildren() {}, querySelectorAll() { return []; }
  });
  const translated = i18nKeys.map(key => ({ ...element(), dataset: { i18n: key } }));
  const document = {
    documentElement: element(),
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, element());
      return elements.get(id);
    },
    querySelector: element,
    querySelectorAll: selector => selector === "[data-i18n]" ? translated : [],
    createElement: element,
    createTextNode: value => value,
    addEventListener() {},
    dispatchEvent() {}
  };
  const context = vm.createContext({
    document, URL, Event,
    localStorage: { getItem: () => initialLanguage, setItem() {} },
    window: { matchMedia: () => ({ addEventListener() {} }) }
  });
  vm.runInContext(read("showcases.js"), context);
  vm.runInContext(read("app.js"), context);
  return { context, elements, translated, document };
}

for (const lang of ["en", "fa"]) {
  test(`portfolio renders complete orchestration and writing content in ${lang}`, () => {
    const { elements, translated, document } = render(lang);
    assert.equal(document.documentElement.lang, lang);
    assert.equal(document.documentElement.dir, lang === "fa" ? "rtl" : "ltr");
    for (const item of translated) assert.ok(item.textContent, item.dataset.i18n);
    const study = elements.get("orchestrationDetails").innerHTML;
    assert.equal((study.match(/<li>/g) || []).length, 9);
    assert.match(study, /Discover/);
    assert.match(study, /Complete/);
    assert.match(study, /evidence-limit/);
    assert.equal((study.match(/<dt>/g) || []).length, 3);
    const articles = elements.get("writingArticles").innerHTML;
    assert.equal((articles.match(/class="writing-card"/g) || []).length, 2);
    assert.match(articles, /df5bc9cb741d/);
    assert.match(articles, /205d6190cf86/);
    assert.match(articles, /rel="noopener noreferrer"/);
    const projects = elements.get("showcaseGrid").innerHTML;
    assert.match(projects, /https:\/\/app8741913550\.tgcloud\.ai\/welcome/);
    assert.match(projects, /https:\/\/t\.me\/worldarbot\?start=object_5/);
    assert.match(projects, /https:\/\/github\.com\/aseknown\/ARworld\/tree\/telegram/);
    assert.match(projects, /assets\/previews\/worldspace\.png/);
    assert.doesNotMatch(projects, /worldspace-640\.webp/);
    assert.ok(existsSync(new URL("../assets/previews/worldspace.png", import.meta.url)));
    assert.match(elements.get("resume").innerHTML, /AI Engineering Orchestration/);
  });
}
