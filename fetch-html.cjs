const https = require('https');
const url = 'https://www.gethyped.nl/';

https.get(url, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Look for work list html
    const index = data.indexOf('Content dat scoort.');
    if (index !== -1) {
      console.log(data.substring(index - 500, index + 3500));
    } 
  });
});
