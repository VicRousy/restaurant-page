const loadHomePage = () => {
  const content = document.getElementById('content');

  const div = document.createElement('div');
  div.innerHTML = `
    <h1>Welcome to The Golden Fork 🍴</h1>
    <p>Experience the finest dining in the city. Our chefs craft every dish with passion and the freshest ingredients.</p>
    <p>Open daily from 12pm - 10pm</p>
  `;

  content.appendChild(div);
};

export default loadHomePage;