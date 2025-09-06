let map: google.maps.Map;


function initMap(): void {
    const defaultLocation = {lat: 51.5074, lng: -0.1278};

    map = new google.maps.Map(
        document.getElementById('map') as HTMLElement, 
        {
            center: defaultLocation,
            zoom: 14
        }
    );

    if (navigator.geolocation){
        navigator.geolocation.getCurrentPosition(
            (position: GeolocationPosition) =>{
                const userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                map.setCenter(userLocation)

                new google.maps.Marker({
                    position: userLocation,
                    map,
                    title: 'You are here',
                });

                findCafes(userLocation);
            },

            () => {
                alert('Geolocation failed, showing default location.');
                findCafes(defaultLocation);
            }
        );
    }else{
        findCafes(defaultLocation)
    }
}

function findCafes(location: google.maps.LatLngLiteral){
    const service = new google.maps.places.PlacesService(map);

    service.nearbySearch({
        location,
        radius: 2000,
        type: "cafe",
    },
    (results: google.maps.places.PlaceResult[] | null, status: google.maps.places.PlacesServiceStatus) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results){
            results.forEach((place) => addMarker(place));
        }
    }
);
}

function addMarker(place: google.maps.places.PlaceResult): void{
    if (!place.geometry || !place.geometry.location) return;

    const marker = new google.maps.Marker({
        position: place.geometry.location,
        map,
    })

    const infoWindow = new google.maps.InfoWindow({
        content: `<strong>${place.name}</strong><br>
              Rating: ${place.rating ?? "N/A"}<br>
              Address: ${place.vicinity ?? ""}`,
    })

    marker.addListener('click', () => {
        infoWindow.open(map, marker)
    })
}

(window as any).initMap = initMap;