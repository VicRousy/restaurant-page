const loadContactPage = () => {
  const content = document.getElementById('content');
  content.innerHTML = '';

  const div = document.createElement('div');
  div.innerHTML = `
    <h1>Contact Us 📞</h1>
    <p>📍 123 Golden Street, Food City</p>
    <p>📞 +1 (555) 123-4567</p>
    <p>📧 hello@goldenfork.com</p>
    <p>🕐 Open daily 12pm - 10pm</p>
  `;

  content.appendChild(div);
};

export default loadContactPage;