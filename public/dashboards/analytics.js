const DATA = {"cat": [{"category": "Furniture", "total_sales": 728658.58, "avg_sales": 350.65, "num_orders": 2078}, {"category": "Office Supplies", "total_sales": 705422.33, "avg_sales": 119.38, "num_orders": 5909}, {"category": "Technology", "total_sales": 827455.87, "avg_sales": 456.4, "num_orders": 1813}], "reg": [{"region": "South", "total_sales": 389151.46, "avg_sales": 243.52}, {"region": "West", "total_sales": 710219.68, "avg_sales": 226.18}, {"region": "Central", "total_sales": 492646.91, "avg_sales": 216.36}, {"region": "East", "total_sales": 669518.73, "avg_sales": 240.4}], "mo": [{"period": "2015-01", "total_sales": 19546.16}, {"period": "2015-02", "total_sales": 11678.99}, {"period": "2015-03", "total_sales": 6716.04}, {"period": "2015-04", "total_sales": 12455.48}, {"period": "2015-05", "total_sales": 15165.05}, {"period": "2015-06", "total_sales": 11884.17}, {"period": "2015-07", "total_sales": 10075.74}, {"period": "2015-08", "total_sales": 26797.76}, {"period": "2015-09", "total_sales": 17158.93}, {"period": "2015-10", "total_sales": 10112.64}, {"period": "2015-11", "total_sales": 18349.76}, {"period": "2015-12", "total_sales": 17045.84}, {"period": "2016-01", "total_sales": 26938.92}, {"period": "2016-02", "total_sales": 34807.55}, {"period": "2016-03", "total_sales": 17719.65}, {"period": "2016-04", "total_sales": 20339.25}, {"period": "2016-05", "total_sales": 30992.96}, {"period": "2016-06", "total_sales": 50156.14}, {"period": "2016-07", "total_sales": 34516.19}, {"period": "2016-08", "total_sales": 47783.12}, {"period": "2016-09", "total_sales": 39001.5}, {"period": "2016-10", "total_sales": 19928.54}, {"period": "2016-11", "total_sales": 30358.91}, {"period": "2016-12", "total_sales": 17854.19}, {"period": "2017-01", "total_sales": 60321.01}, {"period": "2017-02", "total_sales": 68887.59}, {"period": "2017-03", "total_sales": 50691.11}, {"period": "2017-04", "total_sales": 59166.93}, {"period": "2017-05", "total_sales": 60260.88}, {"period": "2017-06", "total_sales": 33813.23}, {"period": "2017-07", "total_sales": 46313.61}, {"period": "2017-08", "total_sales": 35987.36}, {"period": "2017-09", "total_sales": 31405.45}, {"period": "2017-10", "total_sales": 34147.61}, {"period": "2017-11", "total_sales": 30552.25}, {"period": "2017-12", "total_sales": 43863.33}, {"period": "2018-01", "total_sales": 60508.07}, {"period": "2018-02", "total_sales": 67828.54}, {"period": "2018-03", "total_sales": 62233.74}, {"period": "2018-04", "total_sales": 55807.09}, {"period": "2018-05", "total_sales": 49044.52}, {"period": "2018-06", "total_sales": 48437.03}, {"period": "2018-07", "total_sales": 52317.64}, {"period": "2018-08", "total_sales": 36957.74}, {"period": "2018-09", "total_sales": 44323.07}, {"period": "2018-10", "total_sales": 26990.17}, {"period": "2018-11", "total_sales": 46651.56}, {"period": "2018-12", "total_sales": 36931.29}, {"period": "2019-01", "total_sales": 66001.05}, {"period": "2019-02", "total_sales": 40703.2}, {"period": "2019-03", "total_sales": 32627.87}, {"period": "2019-04", "total_sales": 36141.44}, {"period": "2019-05", "total_sales": 51433.71}, {"period": "2019-06", "total_sales": 38550.46}, {"period": "2019-07", "total_sales": 35902.26}, {"period": "2019-08", "total_sales": 22933.06}, {"period": "2019-09", "total_sales": 29536.29}, {"period": "2019-10", "total_sales": 37664.32}, {"period": "2019-11", "total_sales": 31141.46}, {"period": "2019-12", "total_sales": 26271.56}, {"period": "2020-01", "total_sales": 16008.04}, {"period": "2020-02", "total_sales": 23883.83}, {"period": "2020-03", "total_sales": 17592.4}, {"period": "2020-04", "total_sales": 16957.73}, {"period": "2020-05", "total_sales": 13434.33}, {"period": "2020-06", "total_sales": 23703.67}, {"period": "2020-07", "total_sales": 10225.8}], "wk": [{"day_type": "Weekday", "total_sales": 1645076.2, "avg_sales": 231.96, "num_orders": 7092}, {"day_type": "Weekend", "total_sales": 616460.59, "avg_sales": 227.64, "num_orders": 2708}], "temp": [{"temp_category": "Cold (<10\u00b0C)", "total_sales": 449609.12, "avg_sales": 253.16, "num_orders": 1776}, {"temp_category": "Mild (10-20\u00b0C)", "total_sales": 612188.44, "avg_sales": 239.04, "num_orders": 2561}, {"temp_category": "Warm (20-30\u00b0C)", "total_sales": 394804.54, "avg_sales": 228.21, "num_orders": 1730}, {"temp_category": "Hot (>30\u00b0C)", "total_sales": 38028.47, "avg_sales": 319.57, "num_orders": 119}]};

  // Ejes y leyenda en tinta tenue; rejilla recesiva sobre la banda; caja
  // flotante blanca sin contorno. Series solo en azules de la marca.
  Chart.defaults.color = '#5d6573';
  Chart.defaults.borderColor = '#d3ddea';
  Chart.defaults.font.family = "'Geist',system-ui,-apple-system,'Segoe UI',sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.plugins.legend.labels.boxWidth = 10;
  Chart.defaults.plugins.legend.labels.boxHeight = 10;
  Chart.defaults.plugins.legend.labels.font = { size: 12 };
  Chart.defaults.plugins.legend.labels.color = '#3d4f66';
  Chart.defaults.plugins.tooltip.backgroundColor = '#ffffff';
  Chart.defaults.plugins.tooltip.titleColor = '#233b5c';
  Chart.defaults.plugins.tooltip.bodyColor = '#2a3347';
  Chart.defaults.plugins.tooltip.borderWidth = 0;
  Chart.defaults.plugins.tooltip.cornerRadius = 8;
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.elements.line.borderWidth = 2;
  Chart.defaults.elements.point.radius = 0;
  Chart.defaults.elements.point.hoverRadius = 4;


const fmt = n => '$' + (n/1e6 >= 1 ? (n/1e6).toFixed(2) + 'M' : (n/1e3).toFixed(0) + 'K');
document.getElementById('k1').textContent = fmt(2261536.78);
document.getElementById('k2').textContent = (9800).toLocaleString('en-US');
document.getElementById('k3').textContent = '$' + (230.76905918367345).toFixed(2);
document.getElementById('k4').textContent = 'Technology';
document.getElementById('k5').textContent = 'West';
new Chart(document.getElementById('c1'), {type:'line', data:{labels:DATA.mo.map(r=>r.period), datasets:[{label:'Revenue', data:DATA.mo.map(r=>r.total_sales), borderColor:'#2c4a6e', backgroundColor:'rgba(44,74,110,.10)', tension:.3, fill:true}]}, options:{responsive:true, maintainAspectRatio:false, scales:{y:{ticks:{callback:v=>'$'+(v/1e3).toFixed(0)+'K'}}}}});
new Chart(document.getElementById('c2'), {type:'doughnut', data:{labels:DATA.reg.map(r=>r.region), datasets:[{data:DATA.reg.map(r=>r.total_sales), backgroundColor:['#2c4a6e','#9fc0e6','#567ca8','#13213a'], borderColor:'#e7eef7', borderWidth:2}]}, options:{responsive:true, maintainAspectRatio:false, cutout:'60%'}});
new Chart(document.getElementById('c3'), {type:'bar', data:{labels:DATA.cat.map(r=>r.category), datasets:[
  {label:'Total Sales', data:DATA.cat.map(r=>r.total_sales), backgroundColor:'#2c4a6e', borderRadius:4, yAxisID:'y'},
  {label:'Pedidos',     data:DATA.cat.map(r=>r.num_orders),  backgroundColor:'#9fc0e6', borderRadius:4, yAxisID:'y1'}
]}, options:{responsive:true, maintainAspectRatio:false, scales:{y:{position:'left', ticks:{callback:v=>'$'+(v/1e3).toFixed(0)+'K'}}, y1:{position:'right', grid:{display:false}}}}});
new Chart(document.getElementById('c4'), {type:'bar', data:{labels:DATA.temp.map(r=>r.temp_category), datasets:[{label:'Avg sales', data:DATA.temp.map(r=>r.avg_sales), backgroundColor:['#3b6290','#9fc0e6','#d9b27c','#9a4f1f'], borderRadius:4}]}, options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}}});
new Chart(document.getElementById('c5'), {type:'bar', data:{labels:DATA.wk.map(r=>r.day_type), datasets:[
  {label:'Avg sales', data:DATA.wk.map(r=>r.avg_sales), backgroundColor:['#2c4a6e','#567ca8'], borderRadius:4}
]}, options:{responsive:true, maintainAspectRatio:false, indexAxis:'y', plugins:{legend:{display:false}}}});

