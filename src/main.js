import './style.css';
import { company, banner, features, services, contact } from './config.js';
import { formatVersion } from './version.js';
import { renderBanner, renderFeatures, renderServices } from './render.js';

const version = formatVersion(__APP_VERSION__);
const year = new Date().getFullYear();

document.title = `${company.name} · ${company.product}`;

document.querySelector('#banner').innerHTML = renderBanner(banner);
document.querySelector('#brand-name').textContent = company.name;
document.querySelector('#hero-product').textContent = company.product;
document.querySelector('#hero-tagline').textContent = company.tagline;
document.querySelector('#hero-description').textContent = company.description;
document.querySelector('#features').innerHTML = renderFeatures(features);
document.querySelector('#services').innerHTML = renderServices(services);

document.querySelector('#contact-note').textContent = contact.note;
const mail = document.querySelector('#contact-email');
mail.textContent = contact.email;
mail.href = `mailto:${contact.email}`;
document.querySelector('#contact-city').textContent = contact.city;

document.querySelector('#footer-text').textContent = `© ${year} ${company.name}`;
document.querySelector('#app-version').textContent = version;
