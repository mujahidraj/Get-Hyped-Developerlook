const https = require('https');
const url = 'https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/css/gethyped-preview.webflow.shared.93fb7f9ca.min.css';

https.get(url, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const parts = data.split('}').filter(p => p.includes('.sw-'));
    console.log(parts.join('}\n') + '}');
  });
});
