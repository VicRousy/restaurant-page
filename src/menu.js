const loadMenuPage = () => {
  const content = document.getElementById('content');
  content.innerHTML = '';

  const div = document.createElement('div');
  div.innerHTML = `
    <h1>Our Menu 🍽️</h1>
    <h3>Starters</h3>
    <p>Garlic Bread - $5</p>
    <p>Soup of the Day - $7</p>
    <h3>Mains</h3>
    <p>Grilled Salmon - $22</p>
    <p>Ribeye Steak - $35</p>
    <h3>Desserts</h3>
    <p>Chocolate Lava Cake - $9</p>
    <p>Ice Cream - $6</p>
  `;

  content.appendChild(div);
};

export default loadMenuPage;