// Chat.js
import { handleInput } from "./Order.js";

class Chat extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="chat">
        <ul class="messages"></ul>
        <form>
          <input placeholder="Type..." />
          <button>Send</button>
        </form>
      </div>
    `;

    this.messages = this.querySelector(".messages");
    this.input = this.querySelector("input");

    this.querySelector("form").addEventListener("submit", e => {
      e.preventDefault();
      this.send();
    });

    this.start();
  }

  start() {
    const res = handleInput("");
    res.forEach(r => this.add(r, "bot"));
  }

  send() {
    const text = this.input.value;
    if (!text) return;

    this.add(text, "user");
    this.input.value = "";

    const res = handleInput(text);
    res.forEach(r => this.add(r, "bot"));
  }

  add(text, type) {
    const li = document.createElement("li");
    li.className = type;
    li.textContent = text;
    this.messages.appendChild(li);
  }
}

customElements.define("x-chat", Chat);