var wms_layers = [];

var format_DATADOWANGANDOWANGAN_CLIP_0 = new ol.format.GeoJSON();
var features_DATADOWANGANDOWANGAN_CLIP_0 = format_DATADOWANGANDOWANGAN_CLIP_0.readFeatures(json_DATADOWANGANDOWANGAN_CLIP_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DATADOWANGANDOWANGAN_CLIP_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DATADOWANGANDOWANGAN_CLIP_0.addFeatures(features_DATADOWANGANDOWANGAN_CLIP_0);
var lyr_DATADOWANGANDOWANGAN_CLIP_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DATADOWANGANDOWANGAN_CLIP_0, 
                style: style_DATADOWANGANDOWANGAN_CLIP_0,
                popuplayertitle: 'DATA DOWANGAN — DOWANGAN_CLIP',
                interactive: true,
    title: 'DATA DOWANGAN — DOWANGAN_CLIP<br />\
    <img src="styles/legend/DATADOWANGANDOWANGAN_CLIP_0_0.png" /> Peternakan<br />\
    <img src="styles/legend/DATADOWANGANDOWANGAN_CLIP_0_1.png" /> Ekonomi/Jasa<br />\
    <img src="styles/legend/DATADOWANGANDOWANGAN_CLIP_0_2.png" /> Fasilitas Umum / Sosial<br />\
    <img src="styles/legend/DATADOWANGANDOWANGAN_CLIP_0_3.png" /> Padang<br />\
    <img src="styles/legend/DATADOWANGANDOWANGAN_CLIP_0_4.png" /> Pertanian<br />\
    <img src="styles/legend/DATADOWANGANDOWANGAN_CLIP_0_5.png" /> Tanah Terbuka<br />\
    <img src="styles/legend/DATADOWANGANDOWANGAN_CLIP_0_6.png" /> Perairan Darat<br />\
    <img src="styles/legend/DATADOWANGANDOWANGAN_CLIP_0_7.png" /> Permukiman<br />\
    <img src="styles/legend/DATADOWANGANDOWANGAN_CLIP_0_8.png" /> Instalasi<br />\
    <img src="styles/legend/DATADOWANGANDOWANGAN_CLIP_0_9.png" /> Industri<br />\
    <img src="styles/legend/DATADOWANGANDOWANGAN_CLIP_0_10.png" /> <br />' });

lyr_DATADOWANGANDOWANGAN_CLIP_0.setVisible(true);
var layersList = [lyr_DATADOWANGANDOWANGAN_CLIP_0];
lyr_DATADOWANGANDOWANGAN_CLIP_0.set('fieldAliases', {'NUB': 'NUB', 'RT': 'RT', 'RW': 'RW', 'Penguasaan': 'Penguasaan', 'Pem_Tanah': 'Pem_Tanah', 'Pengg_Umum': 'Pengg_Umum', 'Indi_Terla': 'Indi_Terla', 'Pema_Detai': 'Pema_Detai', });
lyr_DATADOWANGANDOWANGAN_CLIP_0.set('fieldImages', {'NUB': 'TextEdit', 'RT': 'TextEdit', 'RW': 'TextEdit', 'Penguasaan': 'TextEdit', 'Pem_Tanah': 'TextEdit', 'Pengg_Umum': 'TextEdit', 'Indi_Terla': 'TextEdit', 'Pema_Detai': 'TextEdit', });
lyr_DATADOWANGANDOWANGAN_CLIP_0.set('fieldLabels', {'NUB': 'no label', 'RT': 'no label', 'RW': 'no label', 'Penguasaan': 'no label', 'Pem_Tanah': 'no label', 'Pengg_Umum': 'no label', 'Indi_Terla': 'no label', 'Pema_Detai': 'no label', });
lyr_DATADOWANGANDOWANGAN_CLIP_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});