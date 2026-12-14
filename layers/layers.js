var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 0.800000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 0.800000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_LP2B_2 = new ol.format.GeoJSON();
var features_LP2B_2 = format_LP2B_2.readFeatures(json_LP2B_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LP2B_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LP2B_2.addFeatures(features_LP2B_2);
var lyr_LP2B_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LP2B_2, 
                style: style_LP2B_2,
                popuplayertitle: 'LP2B',
                interactive: true,
                title: '<img src="styles/legend/LP2B_2.png" /> LP2B'
            });
var format_PERSILHAKATASTANAH_3 = new ol.format.GeoJSON();
var features_PERSILHAKATASTANAH_3 = format_PERSILHAKATASTANAH_3.readFeatures(json_PERSILHAKATASTANAH_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PERSILHAKATASTANAH_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PERSILHAKATASTANAH_3.addFeatures(features_PERSILHAKATASTANAH_3);
var lyr_PERSILHAKATASTANAH_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PERSILHAKATASTANAH_3, 
                style: style_PERSILHAKATASTANAH_3,
                popuplayertitle: 'PERSIL HAK ATAS TANAH',
                interactive: true,
    title: 'PERSIL HAK ATAS TANAH<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_0.png" /> Hak Guna Bangunan<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_1.png" /> Hak Milik<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_2.png" /> Hak Pakai<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_3.png" /> Hak Wakaf<br />\
    <img src="styles/legend/PERSILHAKATASTANAH_3_4.png" /> Kosong<br />' });
var format_POLARUANG_4 = new ol.format.GeoJSON();
var features_POLARUANG_4 = format_POLARUANG_4.readFeatures(json_POLARUANG_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_POLARUANG_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POLARUANG_4.addFeatures(features_POLARUANG_4);
var lyr_POLARUANG_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POLARUANG_4, 
                style: style_POLARUANG_4,
                popuplayertitle: 'POLA RUANG',
                interactive: true,
    title: 'POLA RUANG<br />\
    <img src="styles/legend/POLARUANG_4_0.png" /> Badan Air (BA)<br />\
    <img src="styles/legend/POLARUANG_4_1.png" /> Badan Jalan (BJ)<br />\
    <img src="styles/legend/POLARUANG_4_2.png" /> Hortikultura (P-2)<br />\
    <img src="styles/legend/POLARUANG_4_3.png" /> Jalur Hijau (RTH-8)<br />\
    <img src="styles/legend/POLARUANG_4_4.png" /> Kawasan Peruntukan Industri (KPI)<br />\
    <img src="styles/legend/POLARUANG_4_5.png" /> Pemakaman (RTH-7)<br />\
    <img src="styles/legend/POLARUANG_4_6.png" /> Perdagangan dan Jasa Skala SWP (K-3)<br />\
    <img src="styles/legend/POLARUANG_4_7.png" /> Perdagangan dan Jasa Skala WP (K-2)<br />\
    <img src="styles/legend/POLARUANG_4_8.png" /> Perkantoran (KT)<br />\
    <img src="styles/legend/POLARUANG_4_9.png" /> Perlindungan Setempat (PS)<br />\
    <img src="styles/legend/POLARUANG_4_10.png" /> Pertahanan dan Keamanan (HK)<br />\
    <img src="styles/legend/POLARUANG_4_11.png" /> Perumahan Kepadatan Rendah (R-4)<br />\
    <img src="styles/legend/POLARUANG_4_12.png" /> Perumahan Kepadatan Sedang (R-3)<br />\
    <img src="styles/legend/POLARUANG_4_13.png" /> Perumahan Kepadatan Tinggi (R-2)<br />\
    <img src="styles/legend/POLARUANG_4_14.png" /> Ruang Terbuka Non Hijau (RTNH)<br />\
    <img src="styles/legend/POLARUANG_4_15.png" /> SPU Skala Kecamatan (SPU-2)<br />\
    <img src="styles/legend/POLARUANG_4_16.png" /> SPU Skala Kelurahan (SPU-3)<br />\
    <img src="styles/legend/POLARUANG_4_17.png" /> SPU Skala Kota (SPU-1)<br />\
    <img src="styles/legend/POLARUANG_4_18.png" /> SPU Skala RW (SPU-4)<br />\
    <img src="styles/legend/POLARUANG_4_19.png" /> Taman Kelurahan (RTH-4)<br />\
    <img src="styles/legend/POLARUANG_4_20.png" /> Taman RW (RTH-5)<br />\
    <img src="styles/legend/POLARUANG_4_21.png" /> Tanaman Pangan (P-1)<br />\
    <img src="styles/legend/POLARUANG_4_22.png" /> Transportasi (TR)<br />\
    <img src="styles/legend/POLARUANG_4_23.png" /> <br />' });
var format_INFRASTRUKTURAIRLIMBAHDANB3_5 = new ol.format.GeoJSON();
var features_INFRASTRUKTURAIRLIMBAHDANB3_5 = format_INFRASTRUKTURAIRLIMBAHDANB3_5.readFeatures(json_INFRASTRUKTURAIRLIMBAHDANB3_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURAIRLIMBAHDANB3_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURAIRLIMBAHDANB3_5.addFeatures(features_INFRASTRUKTURAIRLIMBAHDANB3_5);
var lyr_INFRASTRUKTURAIRLIMBAHDANB3_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURAIRLIMBAHDANB3_5, 
                style: style_INFRASTRUKTURAIRLIMBAHDANB3_5,
                popuplayertitle: 'INFRASTRUKTUR AIR LIMBAH DAN B3',
                interactive: true,
    title: 'INFRASTRUKTUR AIR LIMBAH DAN B3<br />\
    <img src="styles/legend/INFRASTRUKTURAIRLIMBAHDANB3_5_0.png" /> IPAL Komunal Industri Rumah Tangga<br />\
    <img src="styles/legend/INFRASTRUKTURAIRLIMBAHDANB3_5_1.png" /> IPAL Skala Kawasan Tertentu/Permukiman<br />' });
var format_JARINGANENERGI_6 = new ol.format.GeoJSON();
var features_JARINGANENERGI_6 = format_JARINGANENERGI_6.readFeatures(json_JARINGANENERGI_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANENERGI_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANENERGI_6.addFeatures(features_JARINGANENERGI_6);
var lyr_JARINGANENERGI_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANENERGI_6, 
                style: style_JARINGANENERGI_6,
                popuplayertitle: 'JARINGAN ENERGI',
                interactive: true,
    title: 'JARINGAN ENERGI<br />\
    <img src="styles/legend/JARINGANENERGI_6_0.png" /> Saluran Udara Tegangan Menengah (SUTM)<br />\
    <img src="styles/legend/JARINGANENERGI_6_1.png" /> Saluran Udara Tegangan Rendah (SUTR)<br />\
    <img src="styles/legend/JARINGANENERGI_6_2.png" /> Saluran Udara Tegangan Tinggi (SUTT)<br />' });
var format_INFRASTRUKTURENERGI_7 = new ol.format.GeoJSON();
var features_INFRASTRUKTURENERGI_7 = format_INFRASTRUKTURENERGI_7.readFeatures(json_INFRASTRUKTURENERGI_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURENERGI_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURENERGI_7.addFeatures(features_INFRASTRUKTURENERGI_7);
var lyr_INFRASTRUKTURENERGI_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURENERGI_7, 
                style: style_INFRASTRUKTURENERGI_7,
                popuplayertitle: 'INFRASTRUKTUR ENERGI',
                interactive: true,
    title: 'INFRASTRUKTUR ENERGI<br />\
    <img src="styles/legend/INFRASTRUKTURENERGI_7_0.png" /> Gardu Distribusi<br />' });
var format_JARINGANPRASARANALAIN_8 = new ol.format.GeoJSON();
var features_JARINGANPRASARANALAIN_8 = format_JARINGANPRASARANALAIN_8.readFeatures(json_JARINGANPRASARANALAIN_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANPRASARANALAIN_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANPRASARANALAIN_8.addFeatures(features_JARINGANPRASARANALAIN_8);
var lyr_JARINGANPRASARANALAIN_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANPRASARANALAIN_8, 
                style: style_JARINGANPRASARANALAIN_8,
                popuplayertitle: 'JARINGAN PRASARANA LAIN',
                interactive: true,
    title: 'JARINGAN PRASARANA LAIN<br />\
    <img src="styles/legend/JARINGANPRASARANALAIN_8_0.png" /> Jalur Evakuasi Bencana<br />\
    <img src="styles/legend/JARINGANPRASARANALAIN_8_1.png" /> Jaringan Pejalan Kaki<br />\
    <img src="styles/legend/JARINGANPRASARANALAIN_8_2.png" /> Tanggul Penahan Longsor<br />' });
var format_INFRASTURKTURPRASARANALAIN_9 = new ol.format.GeoJSON();
var features_INFRASTURKTURPRASARANALAIN_9 = format_INFRASTURKTURPRASARANALAIN_9.readFeatures(json_INFRASTURKTURPRASARANALAIN_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTURKTURPRASARANALAIN_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTURKTURPRASARANALAIN_9.addFeatures(features_INFRASTURKTURPRASARANALAIN_9);
var lyr_INFRASTURKTURPRASARANALAIN_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTURKTURPRASARANALAIN_9, 
                style: style_INFRASTURKTURPRASARANALAIN_9,
                popuplayertitle: 'INFRASTURKTUR PRASARANA LAIN',
                interactive: true,
    title: 'INFRASTURKTUR PRASARANA LAIN<br />\
    <img src="styles/legend/INFRASTURKTURPRASARANALAIN_9_0.png" /> Tempat Evakuasi Sementara<br />\
    <img src="styles/legend/INFRASTURKTURPRASARANALAIN_9_1.png" /> Tempat Evakuasi Akhir<br />' });
var format_INFRASTRUKTURPERSAMPAHAN_10 = new ol.format.GeoJSON();
var features_INFRASTRUKTURPERSAMPAHAN_10 = format_INFRASTRUKTURPERSAMPAHAN_10.readFeatures(json_INFRASTRUKTURPERSAMPAHAN_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURPERSAMPAHAN_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURPERSAMPAHAN_10.addFeatures(features_INFRASTRUKTURPERSAMPAHAN_10);
var lyr_INFRASTRUKTURPERSAMPAHAN_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURPERSAMPAHAN_10, 
                style: style_INFRASTRUKTURPERSAMPAHAN_10,
                popuplayertitle: 'INFRASTRUKTUR PERSAMPAHAN',
                interactive: true,
    title: 'INFRASTRUKTUR PERSAMPAHAN<br />\
    <img src="styles/legend/INFRASTRUKTURPERSAMPAHAN_10_0.png" /> Tempat Penampungan Sementara (TPS)<br />\
    <img src="styles/legend/INFRASTRUKTURPERSAMPAHAN_10_1.png" /> Tempat Pengelolaan Sampah Reuse, Reduce, Recycle (TPS3R)<br />' });
var format_JARINGANSDAIR_11 = new ol.format.GeoJSON();
var features_JARINGANSDAIR_11 = format_JARINGANSDAIR_11.readFeatures(json_JARINGANSDAIR_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANSDAIR_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANSDAIR_11.addFeatures(features_JARINGANSDAIR_11);
var lyr_JARINGANSDAIR_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANSDAIR_11, 
                style: style_JARINGANSDAIR_11,
                popuplayertitle: 'JARINGAN SD AIR',
                interactive: true,
    title: 'JARINGAN SD AIR<br />\
    <img src="styles/legend/JARINGANSDAIR_11_0.png" /> Jaringan Irigasi Primer<br />\
    <img src="styles/legend/JARINGANSDAIR_11_1.png" /> Jaringan Irigasi Sekunder<br />\
    <img src="styles/legend/JARINGANSDAIR_11_2.png" /> Jaringan Irigasi Tersier<br />' });
var format_INFRATRUKTURSDAIR_12 = new ol.format.GeoJSON();
var features_INFRATRUKTURSDAIR_12 = format_INFRATRUKTURSDAIR_12.readFeatures(json_INFRATRUKTURSDAIR_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRATRUKTURSDAIR_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRATRUKTURSDAIR_12.addFeatures(features_INFRATRUKTURSDAIR_12);
var lyr_INFRATRUKTURSDAIR_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRATRUKTURSDAIR_12, 
                style: style_INFRATRUKTURSDAIR_12,
                popuplayertitle: 'INFRATRUKTUR SD AIR',
                interactive: true,
    title: 'INFRATRUKTUR SD AIR<br />\
    <img src="styles/legend/INFRATRUKTURSDAIR_12_0.png" /> Pintu Air<br />\
    <img src="styles/legend/INFRATRUKTURSDAIR_12_1.png" /> Prasarana Irigasi<br />\
    <img src="styles/legend/INFRATRUKTURSDAIR_12_2.png" /> Bendungan<br />' });
var format_JARINGANDRAINASE_13 = new ol.format.GeoJSON();
var features_JARINGANDRAINASE_13 = format_JARINGANDRAINASE_13.readFeatures(json_JARINGANDRAINASE_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANDRAINASE_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANDRAINASE_13.addFeatures(features_JARINGANDRAINASE_13);
var lyr_JARINGANDRAINASE_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANDRAINASE_13, 
                style: style_JARINGANDRAINASE_13,
                popuplayertitle: 'JARINGAN DRAINASE',
                interactive: true,
    title: 'JARINGAN DRAINASE<br />\
    <img src="styles/legend/JARINGANDRAINASE_13_0.png" /> Jaringan Drainase Sekunder<br />\
    <img src="styles/legend/JARINGANDRAINASE_13_1.png" /> Jaringan Drainase Tersier<br />' });
var format_JARINGANTELEKOMUNIKASI_14 = new ol.format.GeoJSON();
var features_JARINGANTELEKOMUNIKASI_14 = format_JARINGANTELEKOMUNIKASI_14.readFeatures(json_JARINGANTELEKOMUNIKASI_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANTELEKOMUNIKASI_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANTELEKOMUNIKASI_14.addFeatures(features_JARINGANTELEKOMUNIKASI_14);
var lyr_JARINGANTELEKOMUNIKASI_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANTELEKOMUNIKASI_14, 
                style: style_JARINGANTELEKOMUNIKASI_14,
                popuplayertitle: 'JARINGAN TELEKOMUNIKASI',
                interactive: true,
    title: 'JARINGAN TELEKOMUNIKASI<br />\
    <img src="styles/legend/JARINGANTELEKOMUNIKASI_14_0.png" /> Jaringan Serat Optik<br />' });
var format_INSFRASTRUKTURTELEKOMUNIKASI_15 = new ol.format.GeoJSON();
var features_INSFRASTRUKTURTELEKOMUNIKASI_15 = format_INSFRASTRUKTURTELEKOMUNIKASI_15.readFeatures(json_INSFRASTRUKTURTELEKOMUNIKASI_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INSFRASTRUKTURTELEKOMUNIKASI_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INSFRASTRUKTURTELEKOMUNIKASI_15.addFeatures(features_INSFRASTRUKTURTELEKOMUNIKASI_15);
var lyr_INSFRASTRUKTURTELEKOMUNIKASI_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INSFRASTRUKTURTELEKOMUNIKASI_15, 
                style: style_INSFRASTRUKTURTELEKOMUNIKASI_15,
                popuplayertitle: 'INSFRASTRUKTUR TELEKOMUNIKASI',
                interactive: true,
    title: 'INSFRASTRUKTUR TELEKOMUNIKASI<br />\
    <img src="styles/legend/INSFRASTRUKTURTELEKOMUNIKASI_15_0.png" /> Menara Base Transceiver Station (BTS)<br />' });
var format_JARINGANAIRMINUM_16 = new ol.format.GeoJSON();
var features_JARINGANAIRMINUM_16 = format_JARINGANAIRMINUM_16.readFeatures(json_JARINGANAIRMINUM_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANAIRMINUM_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANAIRMINUM_16.addFeatures(features_JARINGANAIRMINUM_16);
var lyr_JARINGANAIRMINUM_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANAIRMINUM_16, 
                style: style_JARINGANAIRMINUM_16,
                popuplayertitle: 'JARINGAN AIR MINUM',
                interactive: true,
    title: 'JARINGAN AIR MINUM<br />\
    <img src="styles/legend/JARINGANAIRMINUM_16_0.png" /> Jaringan Distribusi Pembagi<br />\
    <img src="styles/legend/JARINGANAIRMINUM_16_1.png" /> Jaringan Transmisi Air Baku<br />' });
var format_INFRASTRUKTURAIRMINUM_17 = new ol.format.GeoJSON();
var features_INFRASTRUKTURAIRMINUM_17 = format_INFRASTRUKTURAIRMINUM_17.readFeatures(json_INFRASTRUKTURAIRMINUM_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASTRUKTURAIRMINUM_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASTRUKTURAIRMINUM_17.addFeatures(features_INFRASTRUKTURAIRMINUM_17);
var lyr_INFRASTRUKTURAIRMINUM_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASTRUKTURAIRMINUM_17, 
                style: style_INFRASTRUKTURAIRMINUM_17,
                popuplayertitle: 'INFRASTRUKTUR AIR MINUM',
                interactive: true,
    title: 'INFRASTRUKTUR AIR MINUM<br />\
    <img src="styles/legend/INFRASTRUKTURAIRMINUM_17_0.png" /> Bangunan Penampung Air<br />' });
var format_PUSATPELAYANAN_18 = new ol.format.GeoJSON();
var features_PUSATPELAYANAN_18 = format_PUSATPELAYANAN_18.readFeatures(json_PUSATPELAYANAN_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PUSATPELAYANAN_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PUSATPELAYANAN_18.addFeatures(features_PUSATPELAYANAN_18);
var lyr_PUSATPELAYANAN_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PUSATPELAYANAN_18, 
                style: style_PUSATPELAYANAN_18,
                popuplayertitle: 'PUSAT PELAYANAN',
                interactive: true,
    title: 'PUSAT PELAYANAN<br />\
    <img src="styles/legend/PUSATPELAYANAN_18_0.png" /> Pusat Pelayanan Kota/Kawasan Perkotaan<br />\
    <img src="styles/legend/PUSATPELAYANAN_18_1.png" /> Pusat Lingkungan Kelurahan/Desa<br />\
    <img src="styles/legend/PUSATPELAYANAN_18_2.png" /> Sub Pusat Pelayanan Kota/Kawasan Perkotaan<br />' });
var format_JARINGANTRANSPORTASI_19 = new ol.format.GeoJSON();
var features_JARINGANTRANSPORTASI_19 = format_JARINGANTRANSPORTASI_19.readFeatures(json_JARINGANTRANSPORTASI_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANTRANSPORTASI_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANTRANSPORTASI_19.addFeatures(features_JARINGANTRANSPORTASI_19);
var lyr_JARINGANTRANSPORTASI_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANTRANSPORTASI_19, 
                style: style_JARINGANTRANSPORTASI_19,
                popuplayertitle: 'JARINGAN TRANSPORTASI',
                interactive: true,
    title: 'JARINGAN TRANSPORTASI<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_19_0.png" /> Jalan Kolektor Primer<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_19_1.png" /> Jalan Lingkungan Primer<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_19_2.png" /> Jalan Lingkungan Sekunder<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_19_3.png" /> Jalan Lokal Primer<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_19_4.png" /> Jalan Tol<br />\
    <img src="styles/legend/JARINGANTRANSPORTASI_19_5.png" /> Jaringan Jalur Kereta Api Antarkota<br />' });
var format_INFRASRTUKTURTRANSPORTASI_20 = new ol.format.GeoJSON();
var features_INFRASRTUKTURTRANSPORTASI_20 = format_INFRASRTUKTURTRANSPORTASI_20.readFeatures(json_INFRASRTUKTURTRANSPORTASI_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFRASRTUKTURTRANSPORTASI_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFRASRTUKTURTRANSPORTASI_20.addFeatures(features_INFRASRTUKTURTRANSPORTASI_20);
var lyr_INFRASRTUKTURTRANSPORTASI_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFRASRTUKTURTRANSPORTASI_20, 
                style: style_INFRASRTUKTURTRANSPORTASI_20,
                popuplayertitle: 'INFRASRTUKTUR TRANSPORTASI',
                interactive: true,
    title: 'INFRASRTUKTUR TRANSPORTASI<br />\
    <img src="styles/legend/INFRASRTUKTURTRANSPORTASI_20_0.png" /> Halte<br />\
    <img src="styles/legend/INFRASRTUKTURTRANSPORTASI_20_1.png" /> Jembatan<br />\
    <img src="styles/legend/INFRASRTUKTURTRANSPORTASI_20_2.png" /> Terminal Penumpang Tipe C<br />' });
var format_BATASSWPDANBLOK_21 = new ol.format.GeoJSON();
var features_BATASSWPDANBLOK_21 = format_BATASSWPDANBLOK_21.readFeatures(json_BATASSWPDANBLOK_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASSWPDANBLOK_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASSWPDANBLOK_21.addFeatures(features_BATASSWPDANBLOK_21);
var lyr_BATASSWPDANBLOK_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASSWPDANBLOK_21, 
                style: style_BATASSWPDANBLOK_21,
                popuplayertitle: 'BATAS SWP DAN BLOK',
                interactive: true,
                title: '<img src="styles/legend/BATASSWPDANBLOK_21.png" /> BATAS SWP DAN BLOK'
            });
var format_BATASDESA_22 = new ol.format.GeoJSON();
var features_BATASDESA_22 = format_BATASDESA_22.readFeatures(json_BATASDESA_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASDESA_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASDESA_22.addFeatures(features_BATASDESA_22);
var lyr_BATASDESA_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASDESA_22, 
                style: style_BATASDESA_22,
                popuplayertitle: 'BATAS DESA',
                interactive: true,
                title: '<img src="styles/legend/BATASDESA_22.png" /> BATAS DESA'
            });
var group_RENCANASTRUKTURRUANGSISTEMTRANSPORTASI = new ol.layer.Group({
                                layers: [lyr_JARINGANTRANSPORTASI_19,lyr_INFRASRTUKTURTRANSPORTASI_20,],
                                fold: 'close',
                                title: 'RENCANA STRUKTUR RUANG SISTEM TRANSPORTASI'});
var group_RENCANASTRUKTURRUANGSISTEMPUSATPELAYANAN = new ol.layer.Group({
                                layers: [lyr_PUSATPELAYANAN_18,],
                                fold: 'close',
                                title: 'RENCANA STRUKTUR RUANG SISTEM PUSAT PELAYANAN'});
var group_RENCANASTRUKTURRUANGAIRMINUM = new ol.layer.Group({
                                layers: [lyr_JARINGANAIRMINUM_16,lyr_INFRASTRUKTURAIRMINUM_17,],
                                fold: 'close',
                                title: 'RENCANA STRUKTUR RUANG AIR MINUM'});
var group_RENCANASTRUKTURRUANGTELEKOMUNIKASI = new ol.layer.Group({
                                layers: [lyr_JARINGANTELEKOMUNIKASI_14,lyr_INSFRASTRUKTURTELEKOMUNIKASI_15,],
                                fold: 'close',
                                title: 'RENCANA STRUKTUR RUANG TELEKOMUNIKASI'});
var group_RENCANASTRUKTURRUANGDRAINASE = new ol.layer.Group({
                                layers: [lyr_JARINGANDRAINASE_13,],
                                fold: 'close',
                                title: 'RENCANA STRUKTUR RUANG DRAINASE'});
var group_RENCANASTRUKTURRUANGSUMBERDAYAAIR = new ol.layer.Group({
                                layers: [lyr_JARINGANSDAIR_11,lyr_INFRATRUKTURSDAIR_12,],
                                fold: 'close',
                                title: 'RENCANA STRUKTUR RUANG SUMBER DAYA AIR'});
var group_RENCANASTRUKTURRUANGPERSAMPAHAN = new ol.layer.Group({
                                layers: [lyr_INFRASTRUKTURPERSAMPAHAN_10,],
                                fold: 'close',
                                title: 'RENCANA STRUKTUR RUANG PERSAMPAHAN'});
var group_RENCANASTRUKTURRUANGPRASARANALAIN = new ol.layer.Group({
                                layers: [lyr_JARINGANPRASARANALAIN_8,lyr_INFRASTURKTURPRASARANALAIN_9,],
                                fold: 'close',
                                title: 'RENCANA STRUKTUR RUANG PRASARANA LAIN'});
var group_RENCANASTRUKTURRUANGENERGI = new ol.layer.Group({
                                layers: [lyr_JARINGANENERGI_6,lyr_INFRASTRUKTURENERGI_7,],
                                fold: 'close',
                                title: 'RENCANA STRUKTUR RUANG ENERGI'});
var group_RENCANASTRUKTURRUANGAIRLIMBAHDANB3 = new ol.layer.Group({
                                layers: [lyr_INFRASTRUKTURAIRLIMBAHDANB3_5,],
                                fold: 'close',
                                title: 'RENCANA STRUKTUR RUANG AIR LIMBAH DAN B3'});

lyr_GoogleSatellite_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(false);lyr_LP2B_2.setVisible(false);lyr_PERSILHAKATASTANAH_3.setVisible(false);lyr_POLARUANG_4.setVisible(true);lyr_INFRASTRUKTURAIRLIMBAHDANB3_5.setVisible(false);lyr_JARINGANENERGI_6.setVisible(false);lyr_INFRASTRUKTURENERGI_7.setVisible(false);lyr_JARINGANPRASARANALAIN_8.setVisible(false);lyr_INFRASTURKTURPRASARANALAIN_9.setVisible(false);lyr_INFRASTRUKTURPERSAMPAHAN_10.setVisible(false);lyr_JARINGANSDAIR_11.setVisible(false);lyr_INFRATRUKTURSDAIR_12.setVisible(false);lyr_JARINGANDRAINASE_13.setVisible(false);lyr_JARINGANTELEKOMUNIKASI_14.setVisible(false);lyr_INSFRASTRUKTURTELEKOMUNIKASI_15.setVisible(false);lyr_JARINGANAIRMINUM_16.setVisible(false);lyr_INFRASTRUKTURAIRMINUM_17.setVisible(false);lyr_PUSATPELAYANAN_18.setVisible(false);lyr_JARINGANTRANSPORTASI_19.setVisible(false);lyr_INFRASRTUKTURTRANSPORTASI_20.setVisible(false);lyr_BATASSWPDANBLOK_21.setVisible(true);lyr_BATASDESA_22.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_GoogleHybrid_1,lyr_LP2B_2,lyr_PERSILHAKATASTANAH_3,lyr_POLARUANG_4,group_RENCANASTRUKTURRUANGAIRLIMBAHDANB3,group_RENCANASTRUKTURRUANGENERGI,group_RENCANASTRUKTURRUANGPRASARANALAIN,group_RENCANASTRUKTURRUANGPERSAMPAHAN,group_RENCANASTRUKTURRUANGSUMBERDAYAAIR,group_RENCANASTRUKTURRUANGDRAINASE,group_RENCANASTRUKTURRUANGTELEKOMUNIKASI,group_RENCANASTRUKTURRUANGAIRMINUM,group_RENCANASTRUKTURRUANGSISTEMPUSATPELAYANAN,group_RENCANASTRUKTURRUANGSISTEMTRANSPORTASI,lyr_BATASSWPDANBLOK_21,lyr_BATASDESA_22];
lyr_LP2B_2.set('fieldAliases', {'LP2B_2': 'LP2B_2', });
lyr_PERSILHAKATASTANAH_3.set('fieldAliases', {'TIPEHAK': 'TIPEHAK', });
lyr_POLARUANG_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'NAMZON': 'Nama Zona', 'KODZON': 'Kode Zona', 'NAMSZN': 'Nama Sub-Zona', 'KODSZN': 'Kode Sub-Zona', 'JNSRPR': 'Jenis Rencana Pola Ruang', 'KODEWP': 'Kode WP', 'KODSWP': 'Kode SWP', 'KODBLK': 'Kode Blok', 'KODSBL': 'Kode Sub-Blok', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'WADMKC': 'Wilayah Administrasi Kecamatan', 'WADMKD': 'Wilayah Administrasi Kelurahan/Desa', 'KKOP_1': 'Kawasan Keselamatan Operasi Penerbangan', 'LP2B_2': 'Lahan Pertanian Pangan Berkelanjutan', 'KRB_03': 'Kawasan Rawan Bencana', 'TOD_04': 'Kawasan Berorientasi Transit', 'TEB_05': 'Tempat Evakuasi Bencana', 'PUSLIT': 'Pusat Penelitian', 'CAGBUD': 'Kawasan Cagar Budaya', 'RESAIR': 'Kawasan Resapan Air', 'KSMPDN': 'Kawasan Sempadan', 'HANKAM': 'Kawasan Pertahanan dan Keamanan', 'KKARST': 'Kawasan Karst', 'PTBGMB': 'Kawasan Pertambangan Mineral dan Batubara', 'MGRSAT': 'Kawasan Migrasi Satwa', 'RDBUMI': 'Ruang Dalam Bumi', 'TPZ_00': 'Teknik Pengaturan Zonasi', 'REMARK': 'Catatan', 'LUASHA': 'Luas Area', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'KODSZ': 'KODSZ', });
lyr_INFRASTRUKTURAIRLIMBAHDANB3_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANENERGI_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURENERGI_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANPRASARANALAIN_8.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTURKTURPRASARANALAIN_9.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_INFRASTRUKTURPERSAMPAHAN_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANSDAIR_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRATRUKTURSDAIR_12.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANDRAINASE_13.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_JARINGANTELEKOMUNIKASI_14.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INSFRASTRUKTURTELEKOMUNIKASI_15.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANAIRMINUM_16.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASTRUKTURAIRMINUM_17.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_PUSATPELAYANAN_18.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_JARINGANTRANSPORTASI_19.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr_INFRASRTUKTURTRANSPORTASI_20.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_BATASSWPDANBLOK_21.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'KODSWP': 'KODSWP', 'KODBLK': 'KODBLK', });
lyr_BATASDESA_22.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'KODSWP': 'KODSWP', 'KODBLK': 'KODBLK', });
lyr_LP2B_2.set('fieldImages', {'LP2B_2': '', });
lyr_PERSILHAKATASTANAH_3.set('fieldImages', {'TIPEHAK': 'TextEdit', });
lyr_POLARUANG_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'NAMZON': 'TextEdit', 'KODZON': 'ValueMap', 'NAMSZN': 'Range', 'KODSZN': 'TextEdit', 'JNSRPR': 'ValueMap', 'KODEWP': 'TextEdit', 'KODSWP': 'TextEdit', 'KODBLK': 'TextEdit', 'KODSBL': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'KKOP_1': 'ValueMap', 'LP2B_2': 'ValueMap', 'KRB_03': 'ValueMap', 'TOD_04': 'ValueMap', 'TEB_05': 'ValueMap', 'PUSLIT': 'ValueMap', 'CAGBUD': 'ValueMap', 'RESAIR': 'ValueMap', 'KSMPDN': 'ValueMap', 'HANKAM': 'ValueMap', 'KKARST': 'ValueMap', 'PTBGMB': 'ValueMap', 'MGRSAT': 'ValueMap', 'RDBUMI': 'ValueMap', 'TPZ_00': 'TextEdit', 'REMARK': 'TextEdit', 'LUASHA': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'KODSZ': '', });
lyr_INFRASTRUKTURAIRLIMBAHDANB3_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANENERGI_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURENERGI_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANPRASARANALAIN_8.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTURKTURPRASARANALAIN_9.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_INFRASTRUKTURPERSAMPAHAN_10.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANSDAIR_11.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRATRUKTURSDAIR_12.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANDRAINASE_13.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_JARINGANTELEKOMUNIKASI_14.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INSFRASTRUKTURTELEKOMUNIKASI_15.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANAIRMINUM_16.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASTRUKTURAIRMINUM_17.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_PUSATPELAYANAN_18.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_JARINGANTRANSPORTASI_19.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_INFRASRTUKTURTRANSPORTASI_20.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_BATASSWPDANBLOK_21.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'KODSWP': 'TextEdit', 'KODBLK': 'TextEdit', });
lyr_BATASDESA_22.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'KODSWP': 'TextEdit', 'KODBLK': 'TextEdit', });
lyr_LP2B_2.set('fieldLabels', {'LP2B_2': 'no label', });
lyr_PERSILHAKATASTANAH_3.set('fieldLabels', {'TIPEHAK': 'no label', });
lyr_POLARUANG_4.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'NAMZON': 'inline label - always visible', 'KODZON': 'inline label - always visible', 'NAMSZN': 'inline label - always visible', 'KODSZN': 'inline label - always visible', 'JNSRPR': 'inline label - always visible', 'KODEWP': 'inline label - always visible', 'KODSWP': 'inline label - always visible', 'KODBLK': 'inline label - always visible', 'KODSBL': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'KKOP_1': 'inline label - always visible', 'LP2B_2': 'inline label - always visible', 'KRB_03': 'inline label - always visible', 'TOD_04': 'inline label - always visible', 'TEB_05': 'inline label - always visible', 'PUSLIT': 'inline label - always visible', 'CAGBUD': 'inline label - always visible', 'RESAIR': 'inline label - always visible', 'KSMPDN': 'inline label - always visible', 'HANKAM': 'inline label - always visible', 'KKARST': 'inline label - always visible', 'PTBGMB': 'inline label - always visible', 'MGRSAT': 'inline label - always visible', 'RDBUMI': 'inline label - always visible', 'TPZ_00': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'LUASHA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', 'KODSZ': 'inline label - always visible', });
lyr_INFRASTRUKTURAIRLIMBAHDANB3_5.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANENERGI_6.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURENERGI_7.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANPRASARANALAIN_8.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTURKTURPRASARANALAIN_9.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_INFRASTRUKTURPERSAMPAHAN_10.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANSDAIR_11.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRATRUKTURSDAIR_12.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANDRAINASE_13.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_JARINGANTELEKOMUNIKASI_14.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INSFRASTRUKTURTELEKOMUNIKASI_15.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANAIRMINUM_16.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASTRUKTURAIRMINUM_17.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_PUSATPELAYANAN_18.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_JARINGANTRANSPORTASI_19.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr_INFRASRTUKTURTRANSPORTASI_20.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_BATASSWPDANBLOK_21.set('fieldLabels', {'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'KODSWP': 'no label', 'KODBLK': 'no label', });
lyr_BATASDESA_22.set('fieldLabels', {'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'KODSWP': 'no label', 'KODBLK': 'no label', });
lyr_BATASDESA_22.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});