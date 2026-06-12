ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([680634.204513, 9182616.580046, 705935.641733, 9199383.201118]);
var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_AksesbilitasUniv_2 = new ol.format.GeoJSON();
var features_AksesbilitasUniv_2 = format_AksesbilitasUniv_2.readFeatures(json_AksesbilitasUniv_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_AksesbilitasUniv_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AksesbilitasUniv_2.addFeatures(features_AksesbilitasUniv_2);
var lyr_AksesbilitasUniv_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AksesbilitasUniv_2, 
                style: style_AksesbilitasUniv_2,
                popuplayertitle: 'Aksesbilitas Univ',
                interactive: true,
    title: 'Aksesbilitas Univ<br />\
    <img src="styles/legend/AksesbilitasUniv_2_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/AksesbilitasUniv_2_1.png" /> 2,4km (30 menit)<br />\
    <img src="styles/legend/AksesbilitasUniv_2_2.png" /> <br />' });
var format_PTNDISURABAYA_3 = new ol.format.GeoJSON();
var features_PTNDISURABAYA_3 = format_PTNDISURABAYA_3.readFeatures(json_PTNDISURABAYA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_PTNDISURABAYA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNDISURABAYA_3.addFeatures(features_PTNDISURABAYA_3);
var lyr_PTNDISURABAYA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNDISURABAYA_3, 
                style: style_PTNDISURABAYA_3,
                popuplayertitle: 'PTN DI SURABAYA',
                interactive: true,
    title: 'PTN DI SURABAYA<br />\
    <img src="styles/legend/PTNDISURABAYA_3_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNDISURABAYA_3_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNDISURABAYA_3_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNDISURABAYA_3_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNDISURABAYA_3_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNDISURABAYA_3_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNDISURABAYA_3_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNDISURABAYA_3_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNDISURABAYA_3_8.png" /> UPNV Jatim<br />\
    <img src="styles/legend/PTNDISURABAYA_3_9.png" /> <br />' });

lyr_Positron_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_AksesbilitasUniv_2.setVisible(true);lyr_PTNDISURABAYA_3.setVisible(true);
var layersList = [lyr_Positron_0,lyr_GoogleSatellite_1,lyr_AksesbilitasUniv_2,lyr_PTNDISURABAYA_3];
lyr_AksesbilitasUniv_2.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNDISURABAYA_3.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Foto': 'Foto', 'Deskripsi Univ': 'Deskripsi Univ', 'Tahun Didirikan': 'Tahun Didirikan', 'Fakultas': 'Fakultas', });
lyr_AksesbilitasUniv_2.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNDISURABAYA_3.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Foto': 'ExternalResource', 'Deskripsi Univ': 'TextEdit', 'Tahun Didirikan': 'Range', 'Fakultas': 'TextEdit', });
lyr_AksesbilitasUniv_2.set('fieldLabels', {'fid': 'inline label - always visible', 'Access': 'inline label - visible with data', });
lyr_PTNDISURABAYA_3.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'inline label - always visible', 'Kampus': 'inline label - always visible', 'Foto': 'inline label - always visible', 'Deskripsi Univ': 'inline label - always visible', 'Tahun Didirikan': 'inline label - always visible', 'Fakultas': 'no label', });
lyr_PTNDISURABAYA_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});