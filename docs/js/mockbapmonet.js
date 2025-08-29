		var map = new L.Map('map');

		var positron = L.tileLayer('https://tile.mierune.co.jp/mierune/{z}/{x}/{y}.png', {
			attribution: '&copy; <a href="http://mierune.co.jp/">MEIRUNE</a> contributors, &copy; <a href="http://osm.org/copyright">OSM</a>',
			maxNativeZoom: 18,
			maxZoom:24
		}).addTo(map);
    
		var point1 = L.latLng(55.74972397348254, 37.60379791259766),
		    point2 = L.latLng(55.74972397348254, 37.71675109863282),
		    point3 = L.latLng(55.67177651221138, 37.60379791259766);
		
	
		var	bounds = new L.LatLngBounds(point1, point2).extend(point3);

		map.fitBounds(bounds);

		var overlay = L.imageOverlay.rotated("./rpcmt.png", point1, point2, point3, {
			opacity: 0.4,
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
