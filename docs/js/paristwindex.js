		var map = new L.Map('map');

		var positron = L.tileLayer('https://tile.mierune.co.jp/mierune/{z}/{x}/{y}.png', {
			attribution: '&copy; <a href="http://mierune.co.jp/">MEIRUNE</a> contributors, &copy; <a href="http://osm.org/copyright">OSM</a>',
			maxNativeZoom: 18,
			maxZoom:24
		}).addTo(map);
    
		var point1 = L.latLng(48.943891, 2.165272),
		    point2 = L.latLng(48.943915, 2.516851),
		    point3 = L.latLng(48.763177, 2.16530);
		
	
		var	bounds = new L.LatLngBounds(point1, point2).extend(point3);

		map.fitBounds(bounds);

		var overlay = L.imageOverlay.rotated("./28oomcsira.png", point1, point2, point3, {
			opacity: 0.8,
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
