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
    assert.doesNotMatch(projects, /github\.com\/aseknown\/ARworld/i);
    assert.match(projects, /assets\/previews\/worldspace\.png/);
    assert.doesNotMatch(projects, /worldspace-640\.webp/);
    assert.ok(existsSync(new URL("../assets/previews/worldspace.png", import.meta.url)));
  });

  test(`achievements are localized in ${lang} and the CV stays in English`, () => {
    const { elements } = render(lang);
    const cards = elements.get("achievementGrid").innerHTML;
    assert.equal((cards.match(/<article class="achievement-card">/g) || []).length, 8);
    assert.deepEqual([...cards.matchAll(/<strong>([^<]+)<\/strong>/g)].map(match => match[1]),
      lang === "en" ? ["15", "9", "24", "54", "2"] : ["۱۵", "۹", "۲۴", "۵۴", "۲"]);
    assert.match(cards, lang === "en" ? /scoped workforce integration test run/ : /اجرای محدود تست‌های یکپارچگی/);
    assert.match(cards, lang === "en" ? /pre-launch/ : /پیش از انتشار/);
    assert.match(cards, lang === "en" ? /<h3>SPARK, FileManager and LTE Modem<\/h3>/ : /<h3>SPARK، FileManager و LTE Modem<\/h3>/);
    assert.match(cards, lang === "en" ? /NOBKA now sells all three products/ : /NOBKA اکنون هر سه محصول را می‌فروشد/);
    assert.doesNotMatch(cards, /hosseinsam\.github\.io\/portfolio/);
    for (const slug of ["df5bc9cb741d", "205d6190cf86"]) assert.ok(cards.includes(slug));

    const resume = elements.get("resume").innerHTML;
    assert.deepEqual([...resume.matchAll(/<h2>([^<]+)<\/h2>/g)].map(match => match[1]), [
      "Professional Summary", "Key Achievements", "Professional Experience", "Selected Projects",
      "Technical Skills", "Education"
    ]);
    const [summary] = resume.match(/<section>\s*<h2>Professional Summary<\/h2>[\s\S]+?<\/section>/);
    assert.match(summary, /Django and PostgreSQL systems at Greenbank/);
    assert.match(summary, /At NOBKA, built React\/Redux device dashboards, a TypeScript browser messenger and a C# Windows file manager/);
    const [resumeAchievements] = resume.match(/<section class="resume-achievements">[\s\S]+?<\/section>/);
    assert.equal((resumeAchievements.match(/<li>/g) || []).length, 5);
    assert.match(resumeAchievements, /15 specialist agent roles, 9 lifecycle stages and 24 workflow transition rules/);
    assert.match(resumeAchievements, /54 passing tests in a scoped workforce integration test run/);
    assert.match(resumeAchievements, /GreenProof, a pre-launch/);
    assert.match(resumeAchievements, /SPARK, FileManager and LTE Modem.*three products NOBKA now sells/);
    assert.match(resume, /SSO, RBAC, policy-based authorization and object-level permissions/);
    assert.match(resume, /C# Windows file manager for encrypted serial communication/);
    assert.match(resume, /SPARK, an MQTT parking management product/);
    assert.match(resume, /multi-target Android AR with Unity and Vuforia/);
    const [education] = resume.match(/<section>\s*<h2>Education<\/h2>[\s\S]+?<\/section>/);
    assert.match(education, /Zanjan University.*2017–2022/);
    assert.equal((education.match(/<li>/g) || []).length, 4);
    for (const [project, technology] of [
      ["Commerce application", "Flutter, Dart and Firebase"],
      ["Street-sign recognition", "YOLO"],
      ["Market forecasting", "LSTM"],
      ["Auction marketplace", "MERN"],
    ]) assert.match(education, new RegExp(`<strong>${project}:</strong> [^<]+${technology}`));
    assert.doesNotMatch(resume, /Technical Publications|df5bc9cb741d|205d6190cf86/);
  });
}
