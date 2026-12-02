#target photoshop
// Esferas litofanía · Exportar PNG para la esfera (Taller3D Panel)
// Hace una copia de tu diseño con las capas visibles, la pasa a escala de grises de 8 bits
// y la guarda en PNG junto a tu archivo (nombre_esfera.png). Tu archivo original no se toca.
(function(){
var es=String($.locale||app.locale||'es').toLowerCase().indexOf('es')===0;
function T(a,b){return es?a:b}
if(!app.documents.length){alert(T('Abre primero el diseño de la esfera.','Open the sphere design first.'));return}
var src=app.activeDocument,name=src.name.replace(/\.[^\.]+$/,''),folder=null;
try{folder=src.path}catch(e){folder=Folder.selectDialog(T('¿En qué carpeta guardo el PNG?','Which folder should the PNG go to?'))}
if(!folder)return;
var dup=null;
try{
 dup=src.duplicate(name+'_esfera',true);
 dup.flatten();
 if(dup.mode!=DocumentMode.GRAYSCALE)dup.changeMode(ChangeMode.GRAYSCALE);
 if(dup.bitsPerChannel!=BitsPerChannelType.EIGHT)dup.bitsPerChannel=BitsPerChannelType.EIGHT;
 var f=new File(folder+'/'+name+'_esfera.png'),o=new PNGSaveOptions();o.compression=6;o.interlaced=false;
 dup.saveAs(f,o,true,Extension.LOWERCASE);
 dup.close(SaveOptions.DONOTSAVECHANGES);dup=null;
 alert(T('Listo. PNG guardado en:\n','Done. PNG saved to:\n')+f.fsName+T('\n\nSúbelo a «Esferas litofanía».','\n\nUpload it to «Lithophane spheres».'));
}catch(e){if(dup){try{dup.close(SaveOptions.DONOTSAVECHANGES)}catch(_){}}alert(T('No se pudo exportar: ','Could not export: ')+e)}
})();
