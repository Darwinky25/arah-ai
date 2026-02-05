import * as OGL from 'ogl';
console.log('OGL Exports:', Object.keys(OGL));
try {
  const c = new OGL.Color('#ffffff');
  console.log('Color test:', c);
} catch (e) {
  console.error('Color error:', e);
}
