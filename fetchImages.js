const https = require('https');
const items = ['Vegetable_manchurian', 'Hakka_noodles', 'Fried_rice', 'Bhel_puri', 'Biryani', 'Chicken_lollipop', 'Shawarma', 'Samosa', 'Panipuri', 'Vada_pav', 'Thali'];

const fetchImage = (title) => {
  return new Promise((resolve) => {
    https.get(https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original&titles= + encodeURIComponent(title), res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const pages = JSON.parse(data).query.pages;
          const id = Object.keys(pages)[0];
          resolve(pages[id].original ? pages[id].original.source : null);
        } catch(e) { resolve(null); }
      });
    });
  });
};

(async () => {
  const results = {};
  for(let i of items) { results[i] = await fetchImage(i); }
  console.log(JSON.stringify(results, null, 2));
})();
