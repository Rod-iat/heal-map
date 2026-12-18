var wms_layers = [];

var format_akr_south_wards_0 = new ol.format.GeoJSON();
var features_akr_south_wards_0 = format_akr_south_wards_0.readFeatures(json_akr_south_wards_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_akr_south_wards_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_akr_south_wards_0.addFeatures(features_akr_south_wards_0);
var lyr_akr_south_wards_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_akr_south_wards_0, 
                style: style_akr_south_wards_0,
                popuplayertitle: 'akr_south_wards',
                interactive: true,
                title: '<img src="styles/legend/akr_south_wards_0.png" /> akr_south_wards'
            });
var format_akr_south_hf_1 = new ol.format.GeoJSON();
var features_akr_south_hf_1 = format_akr_south_hf_1.readFeatures(json_akr_south_hf_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_akr_south_hf_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_akr_south_hf_1.addFeatures(features_akr_south_hf_1);
var lyr_akr_south_hf_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_akr_south_hf_1, 
                style: style_akr_south_hf_1,
                popuplayertitle: 'akr_south_hf',
                interactive: true,
                title: '<img src="styles/legend/akr_south_hf_1.png" /> akr_south_hf'
            });
var format_Wardpopulation_2 = new ol.format.GeoJSON();
var features_Wardpopulation_2 = format_Wardpopulation_2.readFeatures(json_Wardpopulation_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wardpopulation_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wardpopulation_2.addFeatures(features_Wardpopulation_2);
var lyr_Wardpopulation_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wardpopulation_2, 
                style: style_Wardpopulation_2,
                popuplayertitle: 'Ward population',
                interactive: true,
    title: 'Ward population<br />\
    <img src="styles/legend/Wardpopulation_2_0.png" /> 0 - 555<br />\
    <img src="styles/legend/Wardpopulation_2_1.png" /> 555 - 2947<br />\
    <img src="styles/legend/Wardpopulation_2_2.png" /> 2947 - 4504<br />\
    <img src="styles/legend/Wardpopulation_2_3.png" /> 4504 - 6190<br />\
    <img src="styles/legend/Wardpopulation_2_4.png" /> 6190 - 7546<br />' });
var format_Akuresouthhealthfacilities_3 = new ol.format.GeoJSON();
var features_Akuresouthhealthfacilities_3 = format_Akuresouthhealthfacilities_3.readFeatures(json_Akuresouthhealthfacilities_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Akuresouthhealthfacilities_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Akuresouthhealthfacilities_3.addFeatures(features_Akuresouthhealthfacilities_3);
var lyr_Akuresouthhealthfacilities_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Akuresouthhealthfacilities_3, 
                style: style_Akuresouthhealthfacilities_3,
                popuplayertitle: 'Akure south health facilities',
                interactive: true,
    title: 'Akure south health facilities<br />\
    <img src="styles/legend/Akuresouthhealthfacilities_3_0.png" /> Clinic<br />\
    <img src="styles/legend/Akuresouthhealthfacilities_3_1.png" /> Health Center<br />\
    <img src="styles/legend/Akuresouthhealthfacilities_3_2.png" /> Hospital<br />\
    <img src="styles/legend/Akuresouthhealthfacilities_3_3.png" /> Maternity Home<br />\
    <img src="styles/legend/Akuresouthhealthfacilities_3_4.png" /> Medical Center<br />\
    <img src="styles/legend/Akuresouthhealthfacilities_3_5.png" /> Primary Health Center<br />\
    <img src="styles/legend/Akuresouthhealthfacilities_3_6.png" /> Primary Health Clinic<br />\
    <img src="styles/legend/Akuresouthhealthfacilities_3_7.png" /> Specialist Hospital<br />\
    <img src="styles/legend/Akuresouthhealthfacilities_3_8.png" /> <br />' });

lyr_akr_south_wards_0.setVisible(true);lyr_akr_south_hf_1.setVisible(true);lyr_Wardpopulation_2.setVisible(true);lyr_Akuresouthhealthfacilities_3.setVisible(true);
var layersList = [lyr_akr_south_wards_0,lyr_akr_south_hf_1,lyr_Wardpopulation_2,lyr_Akuresouthhealthfacilities_3];
lyr_akr_south_wards_0.set('fieldAliases', {'country': 'country', 'iso3': 'iso3', 'state': 'state', 'statecode': 'statecode', 'lga': 'lga', 'lga_alt_na': 'lga_alt_na', 'ward': 'ward', 'ward_alt_n': 'ward_alt_n', 'ward_v1_gr': 'ward_v1_gr', 'ward_in_gr': 'ward_in_gr', 'multipart_': 'multipart_', 'source': 'source', 'date': 'date', 'area_sqkm': 'area_sqkm', });
lyr_akr_south_hf_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'unique_id': 'unique_id', 'latitude': 'latitude', 'longitude': 'longitude', 'country': 'country', 'iso': 'iso', 'state_stan': 'state_stan', 'lga_standa': 'lga_standa', 'ward_stand': 'ward_stand', 'ward_bdry': 'ward_bdry', 'ward_in_gr': 'ward_in_gr', 'facility_n': 'facility_n', 'alt_name': 'alt_name', 'settlement': 'settlement', 'facility_l': 'facility_l', 'facility_t': 'facility_t', 'facility_o': 'facility_o', 'facility_1': 'facility_1', 'functional': 'functional', 'date_creat': 'date_creat', 'sett_ext_t': 'sett_ext_t', 'mgrs_code': 'mgrs_code', 'input_data': 'input_data', 'input_da_1': 'input_da_1', 'nhfr_facil': 'nhfr_facil', 'gps_accura': 'gps_accura', 'sett_ext_d': 'sett_ext_d', 'dist_ward_': 'dist_ward_', 'flag1': 'flag1', 'flag2': 'flag2', 'flag3': 'flag3', 'flag4': 'flag4', 'flag5': 'flag5', 'flag6': 'flag6', 'issues': 'issues', 'flag_count': 'flag_count', });
lyr_Wardpopulation_2.set('fieldAliases', {'fid': 'fid', 'country': 'country', 'iso3': 'iso3', 'state': 'state', 'statecode': 'statecode', 'lga': 'lga', 'lga_alt_na': 'lga_alt_na', 'Ward name': 'Ward name', 'ward_alt_n': 'ward_alt_n', 'ward_v1_gr': 'ward_v1_gr', 'ward_in_gr': 'ward_in_gr', 'multipart_': 'multipart_', 'source': 'source', 'date': 'date', 'area_sqkm': 'area_sqkm', 'fid_count': 'fid_count', 'OBJECTID_count': 'OBJECTID_count', 'unique_id_count': 'unique_id_count', 'latitude_count': 'latitude_count', 'longitude_count': 'longitude_count', 'country_count': 'country_count', 'iso_count': 'iso_count', 'state_stan_count': 'state_stan_count', 'lga_standa_count': 'lga_standa_count', 'ward_stand_count': 'ward_stand_count', 'ward_bdry_count': 'ward_bdry_count', 'ward_in_gr_count': 'ward_in_gr_count', 'facility_n_count': 'facility_n_count', 'alt_name_count': 'alt_name_count', 'settlement_count': 'settlement_count', 'facility_l_count': 'facility_l_count', 'facility_t_count': 'facility_t_count', 'facility_o_count': 'facility_o_count', 'facility_1_count': 'facility_1_count', 'functional_count': 'functional_count', 'date_creat_count': 'date_creat_count', 'sett_ext_t_count': 'sett_ext_t_count', 'mgrs_code_count': 'mgrs_code_count', 'input_data_count': 'input_data_count', 'input_da_1_count': 'input_da_1_count', 'Mapped healthcare facilities': 'Mapped healthcare facilities', 'gps_accura_count': 'gps_accura_count', 'sett_ext_d_count': 'sett_ext_d_count', 'dist_ward__count': 'dist_ward__count', 'flag1_count': 'flag1_count', 'flag2_count': 'flag2_count', 'flag3_count': 'flag3_count', 'flag4_count': 'flag4_count', 'flag5_count': 'flag5_count', 'flag6_count': 'flag6_count', 'issues_count': 'issues_count', 'flag_count_count': 'flag_count_count', 'Estimated population': 'Estimated population', 'Estimated population by facility': 'Estimated population by facility', 'Facilities per 10,000 people': 'Facilities per 10,000 people', });
lyr_Akuresouthhealthfacilities_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'unique_id': 'unique_id', 'latitude': 'latitude', 'longitude': 'longitude', 'country': 'country', 'iso': 'iso', 'state_stan': 'state_stan', 'lga': 'lga', 'ward': 'ward', 'ward_bdry': 'ward_bdry', 'ward_in_gr': 'ward_in_gr', 'facility name': 'facility name', 'alt_name': 'alt_name', 'settlement': 'settlement', 'facility_l': 'facility_l', 'facility type': 'facility type', 'facility ownership': 'facility ownership', 'facility_1': 'facility_1', 'functional': 'functional', 'date_creat': 'date_creat', 'sett_ext_t': 'sett_ext_t', 'mgrs_code': 'mgrs_code', 'input_data': 'input_data', 'input_da_1': 'input_da_1', 'nhfr_facil': 'nhfr_facil', 'gps_accura': 'gps_accura', 'sett_ext_d': 'sett_ext_d', 'dist_ward_': 'dist_ward_', 'flag1': 'flag1', 'flag2': 'flag2', 'flag3': 'flag3', 'flag4': 'flag4', 'flag5': 'flag5', 'flag6': 'flag6', 'issues': 'issues', 'flag_count': 'flag_count', });
lyr_akr_south_wards_0.set('fieldImages', {'country': 'TextEdit', 'iso3': 'TextEdit', 'state': 'TextEdit', 'statecode': 'TextEdit', 'lga': 'TextEdit', 'lga_alt_na': 'TextEdit', 'ward': 'TextEdit', 'ward_alt_n': 'TextEdit', 'ward_v1_gr': 'TextEdit', 'ward_in_gr': 'TextEdit', 'multipart_': 'TextEdit', 'source': 'TextEdit', 'date': 'TextEdit', 'area_sqkm': 'TextEdit', });
lyr_akr_south_hf_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'unique_id': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'country': 'TextEdit', 'iso': 'TextEdit', 'state_stan': 'TextEdit', 'lga_standa': 'TextEdit', 'ward_stand': 'TextEdit', 'ward_bdry': 'TextEdit', 'ward_in_gr': 'TextEdit', 'facility_n': 'TextEdit', 'alt_name': 'TextEdit', 'settlement': 'TextEdit', 'facility_l': 'TextEdit', 'facility_t': 'TextEdit', 'facility_o': 'TextEdit', 'facility_1': 'TextEdit', 'functional': 'TextEdit', 'date_creat': 'TextEdit', 'sett_ext_t': 'TextEdit', 'mgrs_code': 'TextEdit', 'input_data': 'TextEdit', 'input_da_1': 'TextEdit', 'nhfr_facil': 'TextEdit', 'gps_accura': 'TextEdit', 'sett_ext_d': 'TextEdit', 'dist_ward_': 'TextEdit', 'flag1': 'TextEdit', 'flag2': 'TextEdit', 'flag3': 'TextEdit', 'flag4': 'TextEdit', 'flag5': 'TextEdit', 'flag6': 'TextEdit', 'issues': 'TextEdit', 'flag_count': 'TextEdit', });
lyr_Wardpopulation_2.set('fieldImages', {'fid': 'TextEdit', 'country': 'TextEdit', 'iso3': 'TextEdit', 'state': 'TextEdit', 'statecode': 'TextEdit', 'lga': 'TextEdit', 'lga_alt_na': 'TextEdit', 'Ward name': 'TextEdit', 'ward_alt_n': 'TextEdit', 'ward_v1_gr': 'TextEdit', 'ward_in_gr': 'TextEdit', 'multipart_': 'TextEdit', 'source': 'TextEdit', 'date': 'TextEdit', 'area_sqkm': 'TextEdit', 'fid_count': 'TextEdit', 'OBJECTID_count': 'TextEdit', 'unique_id_count': 'TextEdit', 'latitude_count': 'TextEdit', 'longitude_count': 'TextEdit', 'country_count': 'TextEdit', 'iso_count': 'TextEdit', 'state_stan_count': 'TextEdit', 'lga_standa_count': 'TextEdit', 'ward_stand_count': 'TextEdit', 'ward_bdry_count': 'TextEdit', 'ward_in_gr_count': 'TextEdit', 'facility_n_count': 'TextEdit', 'alt_name_count': 'TextEdit', 'settlement_count': 'TextEdit', 'facility_l_count': 'TextEdit', 'facility_t_count': 'TextEdit', 'facility_o_count': 'TextEdit', 'facility_1_count': 'TextEdit', 'functional_count': 'TextEdit', 'date_creat_count': 'TextEdit', 'sett_ext_t_count': 'TextEdit', 'mgrs_code_count': 'TextEdit', 'input_data_count': 'TextEdit', 'input_da_1_count': 'TextEdit', 'Mapped healthcare facilities': 'TextEdit', 'gps_accura_count': 'TextEdit', 'sett_ext_d_count': 'TextEdit', 'dist_ward__count': 'TextEdit', 'flag1_count': 'TextEdit', 'flag2_count': 'TextEdit', 'flag3_count': 'TextEdit', 'flag4_count': 'TextEdit', 'flag5_count': 'TextEdit', 'flag6_count': 'TextEdit', 'issues_count': 'TextEdit', 'flag_count_count': 'TextEdit', 'Estimated population': 'TextEdit', 'Estimated population by facility': 'TextEdit', 'Facilities per 10,000 people': 'TextEdit', });
lyr_Akuresouthhealthfacilities_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'unique_id': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'country': 'TextEdit', 'iso': 'TextEdit', 'state_stan': 'TextEdit', 'lga': 'TextEdit', 'ward': 'TextEdit', 'ward_bdry': 'TextEdit', 'ward_in_gr': 'TextEdit', 'facility name': 'TextEdit', 'alt_name': 'TextEdit', 'settlement': 'TextEdit', 'facility_l': 'TextEdit', 'facility type': 'TextEdit', 'facility ownership': 'TextEdit', 'facility_1': 'TextEdit', 'functional': 'TextEdit', 'date_creat': 'TextEdit', 'sett_ext_t': 'TextEdit', 'mgrs_code': 'TextEdit', 'input_data': 'TextEdit', 'input_da_1': 'TextEdit', 'nhfr_facil': 'TextEdit', 'gps_accura': 'TextEdit', 'sett_ext_d': 'TextEdit', 'dist_ward_': 'TextEdit', 'flag1': 'TextEdit', 'flag2': 'TextEdit', 'flag3': 'TextEdit', 'flag4': 'TextEdit', 'flag5': 'TextEdit', 'flag6': 'TextEdit', 'issues': 'TextEdit', 'flag_count': 'TextEdit', });
lyr_akr_south_wards_0.set('fieldLabels', {'country': 'hidden field', 'iso3': 'hidden field', 'state': 'hidden field', 'statecode': 'hidden field', 'lga': 'hidden field', 'lga_alt_na': 'hidden field', 'ward': 'inline label - always visible', 'ward_alt_n': 'hidden field', 'ward_v1_gr': 'hidden field', 'ward_in_gr': 'hidden field', 'multipart_': 'hidden field', 'source': 'hidden field', 'date': 'hidden field', 'area_sqkm': 'hidden field', });
lyr_akr_south_hf_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'unique_id': 'hidden field', 'latitude': 'hidden field', 'longitude': 'hidden field', 'country': 'hidden field', 'iso': 'hidden field', 'state_stan': 'hidden field', 'lga_standa': 'inline label - always visible', 'ward_stand': 'inline label - always visible', 'ward_bdry': 'hidden field', 'ward_in_gr': 'hidden field', 'facility_n': 'inline label - always visible', 'alt_name': 'hidden field', 'settlement': 'hidden field', 'facility_l': 'hidden field', 'facility_t': 'inline label - always visible', 'facility_o': 'inline label - always visible', 'facility_1': 'hidden field', 'functional': 'hidden field', 'date_creat': 'hidden field', 'sett_ext_t': 'hidden field', 'mgrs_code': 'hidden field', 'input_data': 'hidden field', 'input_da_1': 'hidden field', 'nhfr_facil': 'hidden field', 'gps_accura': 'hidden field', 'sett_ext_d': 'hidden field', 'dist_ward_': 'hidden field', 'flag1': 'hidden field', 'flag2': 'hidden field', 'flag3': 'hidden field', 'flag4': 'hidden field', 'flag5': 'hidden field', 'flag6': 'hidden field', 'issues': 'hidden field', 'flag_count': 'hidden field', });
lyr_Wardpopulation_2.set('fieldLabels', {'fid': 'hidden field', 'country': 'hidden field', 'iso3': 'hidden field', 'state': 'hidden field', 'statecode': 'hidden field', 'lga': 'hidden field', 'lga_alt_na': 'hidden field', 'Ward name': 'inline label - always visible', 'ward_alt_n': 'hidden field', 'ward_v1_gr': 'hidden field', 'ward_in_gr': 'hidden field', 'multipart_': 'hidden field', 'source': 'hidden field', 'date': 'hidden field', 'area_sqkm': 'hidden field', 'fid_count': 'hidden field', 'OBJECTID_count': 'hidden field', 'unique_id_count': 'hidden field', 'latitude_count': 'hidden field', 'longitude_count': 'hidden field', 'country_count': 'hidden field', 'iso_count': 'hidden field', 'state_stan_count': 'hidden field', 'lga_standa_count': 'hidden field', 'ward_stand_count': 'hidden field', 'ward_bdry_count': 'hidden field', 'ward_in_gr_count': 'hidden field', 'facility_n_count': 'hidden field', 'alt_name_count': 'hidden field', 'settlement_count': 'hidden field', 'facility_l_count': 'hidden field', 'facility_t_count': 'hidden field', 'facility_o_count': 'hidden field', 'facility_1_count': 'hidden field', 'functional_count': 'hidden field', 'date_creat_count': 'hidden field', 'sett_ext_t_count': 'hidden field', 'mgrs_code_count': 'hidden field', 'input_data_count': 'hidden field', 'input_da_1_count': 'hidden field', 'Mapped healthcare facilities': 'inline label - always visible', 'gps_accura_count': 'hidden field', 'sett_ext_d_count': 'hidden field', 'dist_ward__count': 'hidden field', 'flag1_count': 'hidden field', 'flag2_count': 'hidden field', 'flag3_count': 'hidden field', 'flag4_count': 'hidden field', 'flag5_count': 'hidden field', 'flag6_count': 'hidden field', 'issues_count': 'hidden field', 'flag_count_count': 'hidden field', 'Estimated population': 'inline label - always visible', 'Estimated population by facility': 'inline label - always visible', 'Facilities per 10,000 people': 'inline label - always visible', });
lyr_Akuresouthhealthfacilities_3.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'unique_id': 'hidden field', 'latitude': 'hidden field', 'longitude': 'hidden field', 'country': 'hidden field', 'iso': 'hidden field', 'state_stan': 'hidden field', 'lga': 'inline label - always visible', 'ward': 'inline label - always visible', 'ward_bdry': 'hidden field', 'ward_in_gr': 'hidden field', 'facility name': 'inline label - always visible', 'alt_name': 'hidden field', 'settlement': 'hidden field', 'facility_l': 'hidden field', 'facility type': 'inline label - always visible', 'facility ownership': 'inline label - always visible', 'facility_1': 'hidden field', 'functional': 'hidden field', 'date_creat': 'hidden field', 'sett_ext_t': 'hidden field', 'mgrs_code': 'hidden field', 'input_data': 'hidden field', 'input_da_1': 'hidden field', 'nhfr_facil': 'hidden field', 'gps_accura': 'hidden field', 'sett_ext_d': 'hidden field', 'dist_ward_': 'hidden field', 'flag1': 'hidden field', 'flag2': 'hidden field', 'flag3': 'hidden field', 'flag4': 'hidden field', 'flag5': 'hidden field', 'flag6': 'hidden field', 'issues': 'hidden field', 'flag_count': 'hidden field', });
lyr_Akuresouthhealthfacilities_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});