const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "questions.js"), "utf8");
const context = {};
vm.createContext(context);
vm.runInContext(`${source}\nglobalThis.quizQuestions = allQuestions; globalThis.quizGroups = questionGroups;`, context);

const questions = context.quizQuestions;

test("question bank contains 250 questions and lecture categories", () => {
    assert.equal(questions.length, 250);
    assert.equal(questions.filter(question => question.category === "zeszły rok").length, 40);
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

test("new bank starts a fresh pool, filters by category and displays options A–D", () => {
    const elements = new Map();
    const makeElement = () => ({
        children: [],
        dataset: {},
        style: {},
        classList: { add() {}, remove() {}, toggle() {} },
        setAttribute() {},
        addEventListener(name, callback) { this[name] = callback; },
        appendChild(child) { this.children.push(child); },
        set innerHTML(value) { this.children = []; },
    });
    const document = {
        getElementById(id) {
            if (!elements.has(id)) elements.set(id, makeElement());
            return elements.get(id);
        },
        getElementsByName() { return [{ id: "procesy-wytwarzania-oprogramowania" }]; },
        createElement: makeElement,
        querySelectorAll(selector) {
            return selector === ".option" ? elements.get("options-container").children : [];
        },
    };
    const previousKey = "procesy-wytwarzania-oprogramowania-v2";
    const currentKey = "procesy-wytwarzania-oprogramowania-v3";
    const storage = new Map([[previousKey, "[999]"]]);
    const localStorage = {
        getItem(key) { return storage.get(key) ?? null; },
        setItem(key, value) { storage.set(key, value); },
        removeItem(key) { storage.delete(key); },
    };
    const app = { document, localStorage, alert() {} };
    vm.createContext(app);
    vm.runInContext(source, app);
    vm.runInContext(fs.readFileSync(path.join(__dirname, "single_choice_script.js"), "utf8"), app);

    assert.equal(JSON.parse(storage.get(currentKey)).length, 250);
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
    const correctOptions = options.filter(option => option.dataset.isCorrect === true);
    assert.equal(correctOptions.length, 1);
    correctOptions[0].click();
    assert.equal(elements.get("feedback-message").innerText, "Świetnie! Poprawna odpowiedź.");
    assert.equal(JSON.parse(storage.get(currentKey)).length, 230);
});
