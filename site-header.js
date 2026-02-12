
const headerTemplate = document.createElement('template');
headerTemplate.innerHTML = `
  <style>
    :host {
        display: block;
        position: sticky;
        top: 0;
        z-index: 1000;
    }
    header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 40px;
        background-color: #ffffff;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .logo a {
        font-weight: bold;
        text-decoration: none;
        color: var(--secondary-color);
        font-size: 1.5rem;
    }

    nav ul {
        list-style: none;
        display: flex;
        gap: 30px;
        margin: 0;
    }

    nav a {
        text-decoration: none;
        color: var(--secondary-color);
        font-weight: 500;
        transition: color 0.3s ease;
        position: relative;
    }

    nav a::after {
        content: '';
        position: absolute;
        width: 0;
        height: 2px;
        bottom: -5px;
        left: 50%;
        transform: translateX(-50%);
        background-color: var(--primary-color);
        transition: width 0.3s ease;
    }

    nav a:hover::after {
        width: 100%;
    }

    .cta-button {
        display: inline-block;
        padding: 10px 20px;
        background-color: var(--primary-color);
        color: white;
        text-decoration: none;
        border-radius: 50px;
        font-weight: bold;
        transition: all 0.3s ease;
    }

    .cta-button:hover {
        filter: brightness(1.1);
        transform: translateY(-2px);
    }

    @media (max-width: 768px) {
        header {
            flex-direction: column;
        }

        nav {
            margin: 20px 0;
        }
    }
  </style>
  <header>
    <div class="logo">
      <a href="#">WeGIVE</a>
    </div>
    <nav>
        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
    </nav>
    <a href="#" class="cta-button">Donate Now</a>
  </header>
`;

class SiteHeader extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.appendChild(headerTemplate.content.cloneNode(true));
    }
}

export default SiteHeader;
