#target photoshop
// Esferas litofanía · Guías para Photoshop (Taller3D Panel)
// Pone guías de Photoshop (no se imprimen ni se exportan) con las zonas de la esfera:
//  18,4 %: debajo, la zona buena (caras, letras, figuras)
//  72,8 %: debajo, la imagen se estrecha bastante (solo fondo o detalles pequeños)
//  89,1 %: debajo, la base de la esfera, donde la imagen se junta en un punto (solo fondo liso)
//  25 %, 50 %, 75 % (y los bordes): cada franja es lo que se ve de frente desde un lado
(function(){
var es=String($.locale||app.locale||'es').toLowerCase().indexOf('es')===0;
function T(a,b){return es?a:b}
if(!app.documents.length){alert(T('Abre primero el diseño de la esfera.','Open the sphere design first.'));return}
var d=app.activeDocument,ru=app.preferences.rulerUnits;app.preferences.rulerUnits=Units.PIXELS;
try{
 var W=d.width.as('px'),H=d.height.as('px');
 function g(dir,pos){d.guides.add(dir,new UnitValue(Math.round(pos),'px'))}
 g(Direction.HORIZONTAL,H*0.184);g(Direction.HORIZONTAL,H*0.728);g(Direction.HORIZONTAL,H*0.891);
 g(Direction.VERTICAL,W*0.25);g(Direction.VERTICAL,W*0.5);g(Direction.VERTICAL,W*0.75);
 alert(T('Guías puestas.\n\nEntre la 1.ª y la 2.ª línea horizontal: zona buena (caras, letras, figuras).\nDebajo de la 2.ª: se estrecha, solo fondo o detalles pequeños.\nDebajo de la 3.ª: base de la esfera, solo fondo liso.\nLíneas verticales: cada franja es lo que se ve de frente desde un lado.\nLos bordes izquierdo y derecho se juntan en la esfera.\n\nLas guías no salen al exportar. Para quitarlas: Vista > Guías > Borrar guías.',
  'Guides added.\n\nBetween the 1st and 2nd horizontal line: good area (faces, letters, figures).\nBelow the 2nd: it narrows, only background or small details.\nBelow the 3rd: base of the sphere, only plain background.\nVertical lines: each strip is what you see from one side.\nThe left and right edges meet on the sphere.\n\nGuides are not exported. To remove them: View > Guides > Clear Guides.'));
}catch(e){alert(T('No se pudieron poner las guías: ','Could not add the guides: ')+e)}
app.preferences.rulerUnits=ru;
})();
