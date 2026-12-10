const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "questions.js"), "utf8");
const context = {};
vm.createContext(context);
vm.runInContext(`${source}\nglobalThis.quizQuestions = allQuestions; globalThis.quizGroups = questionGroups;`, context);

const questions = context.quizQuestions;
const revisedIndices = [
    ...Array.from({ length: 15 }, (_, i) => i),
    ...Array.from({ length: 10 }, (_, i) => i + 30),
    ...Array.from({ length: 50 }, (_, i) => i + 40),
];

test("question bank contains 290 questions and lecture categories", () => {
    assert.equal(questions.length, 290);
    assert.equal(questions.filter(question => question.category === "zeszły rok").length, 40);
    assert.equal(questions.filter(question => question.category === "Salesforce — rozpoznawanie mechanizmów").length, 40);
    assert.ok(questions.some(question => question.category === "zeszły rok"));
    assert.ok(questions.some(question => question.category === "Lightning Web Components"));
    assert.ok(questions.some(question => question.category === "Flow i automatyzacja danych"));
});

test("every question has four distinct options and one valid answer", () => {
    for (const question of questions) {
        assert.ok(question.category, question.question);
        assert.equal(question.options.length, 4, question.question);
        assert.equal(new Set(question.options.map(option => option.trim().toLocaleLowerCase("pl"))).size, 4, question.question);
        assert.ok(question.options.every(option => typeof option === "string" && option.trim()), question.question);
        assert.ok(Number.isInteger(question.correct), question.question);
        assert.ok(question.correct >= 0 && question.correct < question.options.length, question.question);
    }
});

test("groups retain the original object schema", () => {
    for (const group of context.quizGroups) {
        assert.ok(group.name && group.questions.length);
        for (const question of group.questions) {
            assert.equal(typeof question.question, "string");
            assert.ok(Array.isArray(question.options));
            assert.ok(Number.isInteger(question.correct));
        }
    }
});

test("question stems are unique after Polish text normalization", () => {
    const normalize = value => value
        .normalize("NFKC")
        .toLocaleLowerCase("pl")
        .replace(/[^\p{L}\p{N}]+/gu, " ")
        .trim();
    const stems = questions.map(question => normalize(question.question));

    assert.equal(new Set(stems).size, questions.length);
    assert.ok(stems.every(Boolean));
});

test("last year's questions, answers and category remain unchanged", () => {
    const lastYear = questions.filter(question => question.category === "zeszły rok");
    const fingerprint = createHash("sha256").update(JSON.stringify(lastYear)).digest("hex");
    assert.equal(lastYear.length, 40);
    assert.equal(fingerprint, "0a2a1e98c27a9a0105ed42644271ca5204bccedcd928840554e02013ced47925");
});

test("revised questions have short, unique choices and valid single answers", () => {
    assert.equal(revisedIndices.length, 75);
    const stems = new Set();
    for (const index of revisedIndices) {
        const question = questions[index];
        assert.notEqual(question.category, "zeszły rok");
        assert.ok(!stems.has(question.question), question.question);
        stems.add(question.question);
        assert.equal(question.options.length, 4, question.question);
        assert.equal(new Set(question.options.map(option => option.trim().toLocaleLowerCase("pl"))).size, 4, question.question);
        for (const option of question.options) {
            assert.ok(option.trim().split(/\s+/u).length <= 4, `${question.question}: ${option}`);
        }
        assert.ok(Number.isInteger(question.correct) && question.correct >= 0 && question.correct < 4, question.question);
    }
});

function createQuiz(initialStorage = {}) {
    const elements = new Map();
    let now = 0;
    let nextTimerId = 0;
    const timers = new Map();
    const makeElement = () => {
        const classes = new Set();
        const attributes = new Map();
        return {
        children: [],
        dataset: new Proxy({}, { set(target, key, value) { target[key] = String(value); return true; } }),
        style: {},
        classList: {
            add(name) { classes.add(name); },
            remove(name) { classes.delete(name); },
            contains(name) { return classes.has(name); },
            toggle(name, force) {
                if (force ?? !classes.has(name)) classes.add(name);
                else classes.delete(name);
            },
        },
        setAttribute(name, value) { attributes.set(name, String(value)); },
        getAttribute(name) { return attributes.get(name) ?? null; },
        addEventListener(name, callback) { this[name] = callback; },
        appendChild(child) { this.children.push(child); },
        set innerHTML(value) { this.children = []; },
        };
    };
    const document = {
        getElementById(id) {
            if (!elements.has(id)) elements.set(id, makeElement());
            return elements.get(id);
        },
        getElementsByName() { return [{ id: "procesy-wytwarzania-oprogramowania" }]; },
        createElement: makeElement,
        querySelectorAll(selector) {
            const options = elements.get("options-container").children;
            if (selector === ".option") return options;
            if (selector === ".option[aria-checked='true']") {
                return options.filter(option => option.getAttribute("aria-checked") === "true");
            }
            return [];
        },
    };
    const storage = new Map(Object.entries(initialStorage));
    const localStorage = {
        getItem(key) { return storage.get(key) ?? null; },
        setItem(key, value) { storage.set(key, value); },
        removeItem(key) { storage.delete(key); },
    };
    const app = {
        document, localStorage, alert() {},
        performance: { now: () => now },
        setInterval(callback) { const id = ++nextTimerId; timers.set(id, callback); return id; },
        clearInterval(id) { timers.delete(id); },
    };
    vm.createContext(app);
    vm.runInContext(source, app);
    vm.runInContext(fs.readFileSync(path.join(__dirname, "single_choice_script.js"), "utf8"), app);

    return {
        elements, storage, timers,
        advance(ms, runTimers = true) {
            now += ms;
            if (runTimers) for (const callback of [...timers.values()]) callback();
        },
    };
}

const previousKey = "procesy-wytwarzania-oprogramowania-v2";
const currentKey = "procesy-wytwarzania-oprogramowania-v5";
const previousV4Key = "procesy-wytwarzania-oprogramowania-v4";
const legacyKey = "procesy-wytwarzania-oprogramowania-v3";

test("normal quiz starts a fresh pool, filters by category and displays options A–D", () => {
    const { elements, storage, timers, advance } = createQuiz({ [previousKey]: "[999]" });
    assert.equal(JSON.parse(storage.get(currentKey)).length, 290);
    assert.equal(storage.get(previousKey), "[999]");
    const categoryButton = elements.get("category-buttons").children.find(button => button.innerText === "zeszły rok");
    assert.ok(categoryButton);
    categoryButton.click();
    elements.get("start-btn").click();
    assert.ok(questions.some(question =>
        question.category === "zeszły rok" && question.question === elements.get("question-text").textContent
    ));
    const options = elements.get("options-container").children;
    assert.deepEqual(
        options.map(element => element.textContent.slice(0, 3)),
        ["A. ", "B. ", "C. ", "D. "]
    );
    assert.equal(timers.size, 0);
    assert.ok(elements.get("question-timer").classList.contains("hidden"));
    advance(180000);
    const correctOptions = options.filter(option => option.dataset.isCorrect === "true");
    assert.equal(correctOptions.length, 1);
    correctOptions[0].click();
    assert.equal(elements.get("feedback-message").innerText, "Świetnie! Poprawna odpowiedź.");
    assert.equal(JSON.parse(storage.get(currentKey)).length, 270);
});

test("existing v3 progress is preserved and added and revised questions appear once", () => {
    const { elements, storage } = createQuiz({ [legacyKey]: "[0,5,249]" });
    const pool = JSON.parse(storage.get(currentKey));
    const expected = [...new Set([0, 5, 249, ...revisedIndices, ...Array.from({ length: 40 }, (_, i) => i + 250)])];
    assert.equal(pool.length, expected.length);
    assert.deepEqual([...pool].sort((a, b) => a - b), expected.sort((a, b) => a - b));
    assert.equal(storage.get(legacyKey), "[0,5,249]");
    elements.get("reset-pool-btn").click();
    assert.equal(JSON.parse(storage.get(currentKey)).length, 290);
});

test("existing v4 progress preserves unrelated unseen questions and includes revisions once", () => {
    const { storage } = createQuiz({ [previousV4Key]: "[0,5,249,250]", [legacyKey]: "[99]" });
    const pool = JSON.parse(storage.get(currentKey));
    const expected = [...new Set([0, 5, 249, 250, ...revisedIndices])].sort((a, b) => a - b);
    assert.deepEqual([...pool].sort((a, b) => a - b), expected);
    assert.equal(storage.get(previousV4Key), "[0,5,249,250]");
});

test("v5 progress takes precedence over older pools and empty v4 still receives revisions", () => {
    const existing = createQuiz({ [currentKey]: "[42]", [previousV4Key]: "[0,249]" });
    assert.deepEqual(JSON.parse(existing.storage.get(currentKey)), [42]);
    const empty = createQuiz({ [previousV4Key]: "[]" });
    assert.deepEqual(
        JSON.parse(empty.storage.get(currentKey)).sort((a, b) => a - b),
        [...revisedIndices].sort((a, b) => a - b)
    );
});

test("exam expires unanswered questions, resets the timer, and scores the following answer", () => {
    const { elements, timers, advance } = createQuiz({ [currentKey]: "[0,1]" });
    elements.get("start-exam-btn").click();
    const timer = elements.get("question-timer");
    assert.equal(timer.innerText, "Pozostały czas: 1:30");
    assert.equal(timers.size, 1);
    const staleCallback = [...timers.values()][0];
    const expiredOptions = elements.get("options-container").children;
    advance(90000);
    assert.equal(timer.innerText, "Pozostały czas: 0:00");
    assert.equal(elements.get("feedback-message").innerText, "Czas minął. Pytanie nie zostało zaliczone.");
    assert.equal(timers.size, 0);
    expiredOptions.find(option => option.dataset.isCorrect === "true").click();
    assert.equal(elements.get("feedback-message").innerText, "Czas minął. Pytanie nie zostało zaliczone.");
    elements.get("next-btn").click();
    assert.equal(timer.innerText, "Pozostały czas: 1:30");
    assert.equal(timers.size, 1);
    staleCallback();
    assert.equal(timer.innerText, "Pozostały czas: 1:30");
    assert.equal(elements.get("feedback-message").innerText, "");
    const options = elements.get("options-container").children;
    options.find(option => option.dataset.isCorrect === "true").click();
    options.find(option => option.dataset.isCorrect === "true").click();
    assert.equal(timers.size, 0);
    advance(90000);
    assert.equal(elements.get("feedback-message").innerText, "Świetnie! Poprawna odpowiedź.");
    elements.get("next-btn").click();
    assert.equal(elements.get("score").innerText, "1.00 / 2 pkt (50%)");
    assert.ok(timer.classList.contains("hidden"));
});

test("deadline is enforced even when the timer callback is delayed", () => {
    const { elements, advance } = createQuiz({ [currentKey]: "[0]" });
    elements.get("start-exam-btn").click();
    const correct = elements.get("options-container").children.find(option => option.dataset.isCorrect === "true");
    advance(90000, false);
    correct.click();
    assert.equal(elements.get("question-timer").innerText, "Pozostały czas: 0:00");
    assert.equal(elements.get("feedback-message").innerText, "Czas minął. Pytanie nie zostało zaliczone.");
    elements.get("next-btn").click();
    assert.equal(elements.get("score").innerText, "0.00 / 1 pkt (0%)");
});

test("answer just before deadline wins and restart keeps exam mode", () => {
    const { elements, timers, advance } = createQuiz({ [currentKey]: "[0]" });
    elements.get("start-exam-btn").click();
    advance(89999);
    assert.equal(elements.get("question-timer").innerText, "Pozostały czas: 0:01");
    elements.get("options-container").children.find(option => option.dataset.isCorrect === "true").click();
    advance(1);
    assert.equal(elements.get("feedback-message").innerText, "Świetnie! Poprawna odpowiedź.");
    elements.get("next-btn").click();
    assert.equal(elements.get("score").innerText, "1.00 / 1 pkt (100%)");
    elements.get("restart-btn").click();
    assert.equal(elements.get("question-timer").innerText, "Pozostały czas: 1:30");
    assert.equal(timers.size, 1);
});
