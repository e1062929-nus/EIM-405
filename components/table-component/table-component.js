

new gridjs.Grid({
  columns: ["Challenge ", "Description", "Phone Number"],
  data: [
    ["Sensor placement variability", "Different skin sites give varying readings", "Calibration and multi site standardization"],
    ["Thermal Condutivity", "Thermal conductivity of the device container to ensure accurate ambient temperature reading", "To be tested once a working device is available "],
    ["User Comfort", "Ensuring that user is comfortable while wearing the device and no irritation", "3D Printed enclosures that is lined with silicone for softer adhesion."],
    ["Sweat and Moisture Resistance", "Electronic intereference and loss of adhesion", "Sealed the compartment with silicone to maintain hydrophobic properties"],
    ["Power Limitation", "Unknown runtime", "To test when the device is ready and that the container would support wireless charging."],
  ],
}).render(document.getElementById("table-1"));


new gridjs.Grid({
  columns: ["Sensor ", "Part Number"],
  data: [
    ["Temperature Sensor", "TMP117"],
    ["IMU Sensor","ICM20948"],
    ["PPG and ECG","MAX86176"]
  ],
}).render(document.getElementById("table-2"));

new gridjs.Grid({
  columns: [" ", "RMSE °C"],
  data: [
    ["DataLogger VS HRPC", "0.9606 °C"],
    ["DataLogger VS Calera","0.2604 °C"],
    ["Calera VS HRPC","0.7549 °C"]
  ],
}).render(document.getElementById("table-3"));

class TableComponent extends HTMLElement {
  static get observedAttributes() {
    return ["subtitle"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, _, newValue) {
    this[name] = newValue;
  }

  render() {
    const div = document.createElement("div");
    div.innerHTML = `
    <slot></slot>
    <sub>${this.subtitle}</sub>
    <style>
      :host {
        display: block;
        text-align: center;
      }

      sub {
        font-size: 1rem;
        font-style: italic;
      }
    </style>
  `;

    this.shadowRoot.appendChild(div);
  }
}

customElements.define("table-component", TableComponent);
