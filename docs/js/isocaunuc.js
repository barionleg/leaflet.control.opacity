		var map = new L.Map('map');

		var positron = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
			attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="http://cartodb.com/attributions">CartoDB</a>',
			maxNativeZoom: 19,
			maxZoom:24
		}).addTo(map);
    
		var point1 = L.latLng(45.483795, 36.545858),
		    point2 = L.latLng(45.483795, 50.646254),
		    point3 = L.latLng(40.263377, 36.545858);
		
	
		var	bounds = new L.LatLngBounds(point1, point2).extend(point3);

		map.fitBounds(bounds);

		var overlay = L.imageOverlay.rotated("./N2.png", point1, point2, point3, {
			opacity: 0.5,
			interactive: true,
			attribution: "нიsтОЯRµ©Å₾ d'building plan &copy; <a href='https://ecohomica.rf.gd'>finstituto Geogdráficor н²ОтыonнaluRი de EиspañA</a>"
		});
		
		
// 		var c = overlay.getCanvas2DContext()
		
		map.addLayer(overlay);

		overlay.on('dblclick',function (e) {
			console.log('Double click on image.');
			e.stop();
		});

		overlay.on('click',function (e) {
			console.log('Click on image.');
		});

		function setOverlayOpacity(opacity) {
			overlay.setOpacity(opacity);
		}
