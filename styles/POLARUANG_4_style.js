var size = 0;
var placement = 'point';
function categories_POLARUANG_4(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement, textAlign, offsetX, offsetY, overflow, repeat) {
    var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
    switch(valueStr) {
        case 'Badan Air':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(151,219,242,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Badan Jalan':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(235,30,30,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Hortikultura':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(230,255,75,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Jalur Hijau':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(15,245,0,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Kawasan Peruntukan Industri':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(105,0,0,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Pemakaman':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(90,255,0,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Perdagangan dan Jasa Skala SWP':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,165,165,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Perdagangan dan Jasa Skala WP':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,130,130,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Perkantoran':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(155,155,155,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Perlindungan Setempat':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(5,215,215,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Pertahanan dan Keamanan':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(155,0,255,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Perumahan Kepadatan Rendah':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,250,75,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Perumahan Kepadatan Sedang':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,240,5,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Perumahan Kepadatan Tinggi':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(255,220,0,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Ruang Terbuka Non Hijau':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(0,105,105,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'SPU Skala Kecamatan':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(155,50,155,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'SPU Skala Kelurahan':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(185,75,185,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'SPU Skala Kota':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(125,25,125,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'SPU Skala RW':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(215,100,215,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Taman Kelurahan':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(75,165,0,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Taman RW':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(80,195,0,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Tanaman Pangan':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(200,245,70,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Transportasi':
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(215,55,0,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
default:
            return [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(89,147,210,0.8)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
    }};

var style_POLARUANG_4 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("NAMOBJ");
    var labelFont = "13.0px \'Open Sans\', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "#fafafa";
    var bufferWidth = 1.2000000000000002;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'point';
    if (exp_label_POLARUANG_4_eval_expression(context) !== null && resolution > 0 && resolution < 2) {
        labelText = String(exp_label_POLARUANG_4_eval_expression(context));
    }
    
    var style = categories_POLARUANG_4(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement, textAlign, offsetX, offsetY, overflow, repeat);

    return style;
};
