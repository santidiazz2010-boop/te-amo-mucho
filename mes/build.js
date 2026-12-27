const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
let html = read('index.html')
  .replace('<html lang="es">', '<html lang="es" data-standalone="true">')
  .replace('<link rel="stylesheet" href="styles.css">', () => '<style>\n' + read('styles.css') + '\n</style>')
  .replace('<script src="garden.js"></script>', () => '<script>\n' + read('garden.js').replace(/<\/script/gi, '<\\/script') + '\n</script>');
for (const [name,mime] of [['kitty-love-original.jpg','image/jpeg'],['kitty-heart.png','image/png']]) {
  const data = fs.readFileSync(path.join(__dirname,name)).toString('base64');
  html = html.replace('src="'+name+'"', 'src="data:'+mime+';base64,'+data+'"');
}
fs.writeFileSync(path.join(__dirname, 'Mi-jardin.html'), html);
console.log('Creado Mi-jardin.html');
