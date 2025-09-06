let map;
function initMap() {
    const defaultLocation = { lat: 51.5074, lng: -0.1278 };
    map = new google.maps.Map(document.getElementById('map'), {
        center: defaultLocation,
        zoom: 14
    });
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const userLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };
            map.setCenter(userLocation);
            new google.maps.Marker({
                position: userLocation,
                map,
                title: 'You are here',
            });
            findCafes(userLocation);
        }, () => {
            alert('Geolocation failed, showing default location.');
            findCafes(defaultLocation);
        });
    }
    else {
        findCafes(defaultLocation);
    }
}
function findCafes(location) {
    const service = new google.maps.places.PlacesService(map);
    service.nearbySearch({
        location,
        radius: 2000,
        type: "cafe",
    }, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
            results.forEach((place) => addMarker(place));
        }
    });
}
function addMarker(place) {
    var _a, _b;
    if (!place.geometry || !place.geometry.location)
        return;
    const marker = new google.maps.Marker({
        position: place.geometry.location,
        map,
    });
    const infoWindow = new google.maps.InfoWindow({
        content: `<strong>${place.name}</strong><br>
              Rating: ${(_a = place.rating) !== null && _a !== void 0 ? _a : "N/A"}<br>
              Address: ${(_b = place.vicinity) !== null && _b !== void 0 ? _b : ""}`,
    });
    marker.addListener('click', () => {
        infoWindow.open(map, marker);
    });
}
window.initMap = initMap;
//# sourceMappingURL=app.js.map