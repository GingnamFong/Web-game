class ImageComponent extends HTMLElement {
    public constructor() {
        super();
        const shadow: ShadowRoot = this.attachShadow({ mode: "open" });
        const wrapper: HTMLDivElement = document.createElement("div");
        const img: HTMLImageElement = document.createElement("img");
        img.src = "/assets/img/rooms/Minimap.png";
        wrapper.appendChild(img);
        shadow.appendChild(wrapper);
    }
}
customElements.define("image-component", ImageComponent);
