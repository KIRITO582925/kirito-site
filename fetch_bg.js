const https = require('https');
const fs = require('fs');

https.get('https://arcticeee.carrd.co/', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        const match = data.match(/url\(['"]?(data:image\/svg\+xml;charset=utf8,[^'"]+)['"]?\)/);
        if(match) {
            fs.writeFileSync('bg.txt', match[1]);
            console.log('Success');
        } else {
            console.log('Not found');
        }
    });
});
