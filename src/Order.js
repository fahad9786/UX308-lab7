// Order.js
let currentState = welcoming;
let currentOrder = [];
let currentItem = {};

function interpretInput(input) {
  input = input.toLowerCase().trim();

  if (input.includes("recommend") || input.includes("idk")) return "recommend";
  if (input.includes("light")) return "couscous";
  if (input.includes("hungry")) return "tagine";

  return input;
}

export function handleInput(sInput) {
  return currentState(sInput);
}

export function clearInput() {
  currentState = welcoming;
  currentOrder = [];
  currentItem = {};
}

export function getOrder() {
  return currentOrder;
}

function welcoming() {
  currentState = choosingItem;
  return [
    "🌙 Welcome to Dar Medina 🇲🇦",
    "What are you feeling? light, filling, or want a recommendation?"
  ];
}

function choosingItem(sInput) {
  const input = interpretInput(sInput);

  if (input === "recommend") {
    currentItem = { name: "Tagine" };
    currentState = choosingSize;
    return ["Try our Lamb Tagine 🔥", "Small or large?"];
  }

  if (input.includes("tagine")) {
    currentItem = { name: "Tagine" };
    currentState = choosingSize;
    return ["Tagine it is 🏺", "Small or large?"];
  }

  if (input.includes("couscous")) {
    currentItem = { name: "Couscous" };
    currentState = choosingSize;
    return ["Couscous 🌿 good choice", "Small or large?"];
  }

  return ["Type tagine or couscous"];
}

function choosingSize(sInput) {
  const input = interpretInput(sInput);

  if (input.includes("small")) {
    currentItem.size = "Small";
    currentItem.price = currentItem.name === "Tagine" ? 14 : 12;
    currentState = choosingProtein;
    return ["Small 👍", "Pick protein: lamb, chicken, veggie"];
  }

  if (input.includes("large")) {
    currentItem.size = "Large";
    currentItem.price = currentItem.name === "Tagine" ? 20 : 18;
    currentState = choosingProtein;
    return ["Large 🔥", "Pick protein: lamb, chicken, veggie"];
  }

  return ["Small or large?"];
}

function choosingProtein(sInput) {
  const input = interpretInput(sInput);
  const match = ["lamb", "chicken", "veggie"].find(p => input.includes(p));

  if (match) {
    currentItem.protein = match;
    currentOrder.push({ ...currentItem });
    currentState = upselling;
    return ["Added 👍", "Drink? mint tea, mango lassi, water, or no"];
  }

  return ["Type lamb, chicken, or veggie"];
}

function upselling(sInput) {
  const input = interpretInput(sInput);

  if (input.includes("mint")) currentOrder.push({ name: "Mint Tea", price: 3 });
  else if (input.includes("mango")) currentOrder.push({ name: "Mango Lassi", price: 4 });
  else if (input.includes("water")) currentOrder.push({ name: "Water", price: 1 });

  currentState = addingMore;
  return ["Add another item? yes or no"];
}

function addingMore(sInput) {
  if (sInput.toLowerCase().startsWith("y")) {
    currentState = choosingItem;
    return ["What else?"];
  }

  currentState = done;
  return ["Done 🎉", summary()];
}

function done() {
  return ["Refresh to restart"];
}

function summary() {
  let total = 0;
  let text = "Order:\n";

  currentOrder.forEach(i => {
    text += `${i.name} $${i.price}\n`;
    total += i.price;
  });

  return text + `Total: $${total}`;
}