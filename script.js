document.addEventListener('DOMContentLoaded', function() {
    const campusCenter = {
        lat:-1.2501356060358255, 
        lng: 36.8565147284929,  
        zoom: 17
    };
    
    const map = L.map('map').setView([campusCenter.lat, campusCenter.lng], 19);
    
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles © Esri — Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    maxZoom: 21,
    minZoom: 14
}).addTo(map);
    
    setTimeout(() => {
        map.invalidateSize(true);
    }, 200);
    
    
  const icons = {
    lamppost: L.icon({
        iconUrl: 'images/lamppost.png',
        iconSize: [10, 10],
        popupAnchor: [0, -5]
    }),
    bench: L.icon({
        iconUrl: 'images/bench.png',   
        iconSize: [12, 12],
        popupAnchor: [0, -6]
    }),
    washroom: L.icon({
        iconUrl: 'images/washroom.png',  
        iconSize: [18, 18],
        popupAnchor: [0, -9]
    }),
    user: L.divIcon({
        className: 'user-location-marker',
        html: '📍',
        iconSize: [20, 20]
    })
};
    const layers = {
        buildings: L.layerGroup().addTo(map),
        paths: L.layerGroup().addTo(map),
        manholes: L.layerGroup().addTo(map),
        lampposts: L.layerGroup().addTo(map),
        benches: L.layerGroup().addTo(map),
        washrooms: L.layerGroup().addTo(map),
        direction: L.layerGroup()
    };  
   
    const assetIndex = {};

    const buildingData = [
    {
    name: "National Titling Centre",
    id: "NTC",  
    type: "L-BLOCK, Library",
    rooms: ["L114", "L112", "L109", "L104", "New Library"],
    coordinates: [
        [-1.25069617,36.85685181], 
        [-1.250638174,36.856217342],
        [-1.250449572,36.856235072],
        [-1.25050994,36.85687007], 
        [-1.25069617,36.85685181]  
    ]
},
 {
    name: "Laboratories",
    id: "LAB",  
    type: "Labs",
    rooms: ["Room 12", "Drawing Room", "Carto Lab", "Photo G Lab", "Survey Lab", "Printing Lab", "Computer Lab"],
    coordinates: [
        [-1.25035877,36.85664729], 
        [-1.25033197,36.85636331], 
        [-1.25025929,36.85636909],
        [-1.25024831,36.85626862],
        [-1.25017525,36.85627254], 
        [-1.25024110,36.85665523], 
        [-1.25035877,36.85664729]  
    ]
},
      {
    name: "ADMINISTRATION",
    id: "ADM-1",  
    type: "Admin",
    rooms: ["Registry", "Cash Office", "Procurement Office", "Registars Office", "Secretaries Office", "DD Academics Office"],
    coordinates: [
        [-1.25020694,36.85662565], 
        [-1.25013231,36.85663239], 
        [-1.250144946,36.856730790],
        [-1.25010529,36.85674054], 
        [-1.25012420,36.85690811],
        [-1.25023841,36.85689278],
        [-1.25020694,36.85662565] 
    ]
},
    {
    name: "CLASSROOMS",
    id: "CLS-1",  
    type: "Classes",
    rooms: ["Rm 6,7,8", "Rm 9,10", "Rm 1", "Rm 2", "Rm 3", "Rm 4", "Rm 5", "Rm 11","SMR", "Old Library", "Staff Room"],
    coordinates: [
        [-1.249993471,36.856383922], 
        [-1.249995290,36.856407978], 
        [-1.249953751,36.856413142], 
        [-1.249987109,36.856687933],
        [-1.25014136,36.85667213], 
        [-1.25007591,36.85629126],
        [-1.250005157,36.856299186],
        [-1.25001535,36.85638260],
        [-1.249993471,36.856383922]  
    ]
},
    {
    name: "HOSTEL B",
    id: "Hostel-B001",  
    type: "Hostel",
    coordinates: [
        [-1.24979637,36.85638383], 
        [-1.249749163,36.856003012], 
        [-1.249727623,36.856005183], 
        [-1.249719704,36.855954249], 
        [-1.249667416,36.855959185],
        [-1.249720299,36.856392154],
        [-1.24979637,36.85638383]  
    ]
},
    {
    name: "HOSTEL A",
    id: "Hostel-A001",  
    type: "Hostel",
    coordinates: [
        [-1.24956468,36.85641014], 
        [-1.24952056,36.85603026], 
        [-1.249502363,36.856030311], 
        [-1.249490291,36.855980554], 
        [-1.249438212,36.855985429],
        [-1.24949263,36.85641908],
        [-1.24956468,36.85641014] 
    ]
},
    {
    name: "TRANSFORMER HOUSE",
    id: "TRF-1",  
    type: "Transformer",
    coordinates: [
        [-1.249506734,36.856501527], 
        [-1.249441984,36.856509437],
        [-1.249458065,36.856649890], 
        [-1.249524061,36.856643362], 
        [-1.249506734,36.856501527]  
    ]
},
    {
    name: "DINING HALL",
    id: "DH-1",  
    type: "DH",
    coordinates: [
        [-1.24960233,36.85645853], 
        [-1.24961074,36.85652725], 
        [-1.249630959,36.856525793], 
        [-1.249583169,36.856591324],
        [-1.249709599,36.856689308],
        [-1.249694548,36.856708024],
        [-1.249716535,36.856725331],
        [-1.249808308,36.856608144],
        [-1.249686494,36.856501247],
        [-1.249695486,36.856487162],
        [-1.249652583,36.856453954],
        [-1.24960233,36.85645853]  
    ]
},
    ];

// FOOTPATHS 
const pathData = [
    {   coordinates: [
            [-1.25001499,36.85735544],
            [-1.25000442,36.85700234],
            [-1.2501314,36.8569931],
            [-1.25049166,36.85700145],
            [-1.25060259,36.85697546],
            [-1.25060117,36.85687054]  
        ]
    },
    {   coordinates: [
            [-1.25000442,36.85700234], 
            [-1.24969192,36.85675506],
            [-1.24955348,36.85664287],
            [-1.24952173,36.85643795], 
        ]
    },
    {   coordinates: [
            [-1.25000442,36.85700234],
            [-1.24994235,36.85679869],
            [-1.24997286,36.85671997],
            [-1.25000744,36.85670849],
        ]
    },
    {   coordinates: [
            [-1.24983077,36.85659882],
            [-1.24977878,36.85646389],
            [-1.24975930,36.85639642], 
        ]
    },
    {   coordinates: [
            [-1.24983077,36.85659882], 
            [-1.24971528,36.85650154],
            [-1.24966293,36.85644697],
            [-1.24958741,36.85644670],
            [-1.24953411,36.85645620],
            [-1.24952540,36.85642301]  
        ]
    },
    {   coordinates: [
            [-1.24958741,36.85644670],
            [-1.24956911,36.85634229], 
        ]
    },
    {   coordinates: [
            [-1.24977878,36.85646389], 
            [-1.24983084,36.85642575],
            [-1.24999056,36.85640171],
        ]
    },
    {   coordinates: [
            [-1.24983084,36.85642575], 
            [-1.24979796,36.85626873],
            [-1.25039911,36.85620316],
            [-1.25040239,36.85613742],
            [-1.25043949,36.85613573] 
        ]
    },
        {   coordinates: [
            [-1.25039911,36.85620316], 
            [-1.25053144,36.85619675],
            [-1.25054616,36.85621998]
        ]
    },
        {   coordinates: [
            [-1.25039911,36.85620316],
            [-1.25047143,36.85678315],
            [-1.25050134,36.85678081] 
        ]
    },
        {   coordinates: [
            [-1.25000442,36.85700234], 
            [-1.25005586,36.85697092],
            [-1.25006081,36.85689920],
            [-1.25008488,36.85690316]  
        ]
    },
        {   coordinates: [
            [-1.25049166,36.85700145], 
            [-1.25047143,36.85678315],
            [-1.25050134,36.85678081],
        ]
    }
];
const lamppostData = [
    { id: "LP1", coordinates: [-1.24987506,36.85738628], condition: "Not working",},
    { id: "LP2", coordinates: [-1.24977156,36.85724965], condition: "Not working",},
    { id: "LP3", coordinates: [-1.24957395,36.85696368], condition: "Not working",},
    { id: "LP4", coordinates: [-1.24945463,36.85679420], condition: "Not working",},
    { id: "LP5", coordinates: [-1.24933494,36.85662901], condition: "Not working",},
    { id: "LP6", coordinates: [-1.24921374,36.85645243], condition: "Not working",},
    { id: "LP7", coordinates: [-1.24911999,36.85627918], condition: "Not working",},
    { id: "LP8", coordinates: [-1.24923302,36.85611549], condition: "Not working",},
    { id: "LP9", coordinates: [-1.24935638,36.85594394], condition: "Not working",},
    { id: "LP10", coordinates: [-1.24947617,36.85577762], condition: "Not working",},
    { id: "LP11", coordinates: [-1.24959004,36.85561047], condition: "Not working",},
    { id: "LP12", coordinates: [-1.24971190,36.85544340], condition: "Not working",},
    { id: "LP13", coordinates: [-1.24988855,36.85538573], condition: "Not working",},
    { id: "LP14", coordinates: [-1.25006460,36.85550848], condition: "Not working",},
    { id: "LP15", coordinates: [-1.25024311,36.85564841], condition: "Not working",},
    { id: "LP16", coordinates: [-1.25039133,36.85576408], condition: "Not working",},
    { id: "LP17", coordinates: [-1.25057604,36.85590550], condition: "Not working",},
    { id: "LP19", coordinates: [-1.25109580,36.85704659], condition: "Not working",},
    { id: "LP20", coordinates: [-1.25106562,36.85738167], condition: "Not working",},
    { id: "LP21", coordinates: [-1.25066406,36.85779923], condition: "Not working"},
    { id: "LP22", coordinates: [-1.25020554,36.85751796], condition: "Not working"},
    { id: "LP23", coordinates: [-1.25005809,36.85741946], condition: "Not working"},
    { id: "LP24", coordinates: [-1.25041830,36.85702323], condition: "Working",},
    { id: "LP25", coordinates: [-1.25044262,36.85733175], condition: "Not working",},
    { id: "LP26", coordinates: [-1.24998288,36.85693767], condition: "Working",},
    { id: "LP27", coordinates: [-1.2498527,36.8568011], condition: "Working",},
    { id: "LP28", coordinates: [-1.24961870,36.85617223], condition: "Not working",},
    { id: "LP29", coordinates: [-1.24942773,36.85618845], condition: "Working",},
    { id: "LP30", coordinates: [-1.24963059,36.85645573], condition: "Working",},
    { id: "LP31", coordinates: [-1.24988466,36.85636625], condition: "Not working",},
    { id: "LP32", coordinates: [-1.2498821,36.8560331], condition: "Working",},
    { id: "LP18", coordinates: [-1.25012585,36.85603567], condition: "Not Working",},
    { id: "LP18", coordinates: [-1.24953912,36.85666872], condition: "Working",},
    { id: "LP18", coordinates: [-1.25005127,36.85724503], condition: "Working",}
];
const benchData = [
    { id: "Bench1", coordinates: [-1.24992720,36.85724401], material: "Metal", condition: "Good",},
    { id: "Bench2", coordinates: [-1.25020047,36.85717394], material: "Metal", condition: "Good",},
    { id: "Bench3", coordinates: [-1.25019148,36.85722139], material: "Metal", condition: "Good",},
    { id: "Bench4", coordinates: [-1.25027349,36.85728314], material: "Metal", condition: "Good",},
    { id: "Bench5", coordinates: [-1.25027692,36.85733655], material: "Metal", condition: "Good",},
    { id: "Bench6", coordinates: [-1.25033663,36.85725918], material: "Metal", condition: "Good",},
    { id: "Bench7", coordinates: [-1.25037319,36.85736673], material: "Metal", condition: "Good",},
    { id: "Bench8", coordinates: [-1.25042506,36.85689006], material: "Metal", condition: "Good",},
    { id: "Bench9", coordinates: [-1.25040887,36.85686692], material: "Metal", condition: "Good",},
    { id: "Bench10", coordinates: [-1.25041900,36.85684487], material: "Metal", condition: "Good",},
    { id: "Bench11", coordinates: [-1.25041897,36.85680864], material: "Metal", condition: "Good",},
    { id: "Bench12", coordinates: [-1.25039978,36.85678213], material: "Metal", condition: "Good",},
    { id: "Bench13", coordinates: [-1.25040502,36.85675598], material: "Metal", condition: "Good",},
    { id: "Bench14", coordinates: [-1.25038507,36.85672275], material: "Metal", condition: "Good",},
    { id: "Bench15", coordinates: [-1.25047963,36.85604734], material: "Metal", condition: "Good",},
    { id: "Bench16", coordinates: [-1.25049239,36.85601968], material: "Metal", condition: "Good",},
    { id: "Bench17", coordinates: [-1.25016001,36.85597513], material: "Metal", condition: "Good",},
    { id: "Bench18", coordinates: [-1.24992839,36.85616619], material: "Metal", condition: "Good",},
    { id: "Bench19", coordinates: [-1.24992197,36.85613333], material: "Metal", condition: "Good",},
    { id: "Bench20", coordinates: [-1.24990993,36.85612250], material: "Metal", condition: "Good",},
    { id: "Bench21", coordinates: [-1.24988588,36.85613373], material: "Metal", condition: "Good",},
    { id: "Bench22", coordinates: [-1.24988516,36.85617482], material: "Metal", condition: "Good",},
    { id: "Bench23", coordinates: [-1.24990699,36.85619983], material: "Metal", condition: "Good",},
    { id: "Bench24", coordinates: [-1.24992552,36.85633634], material: "Metal", condition: "Good",},
    { id: "Bench25", coordinates: [-1.24989883,36.85634103], material: "Metal", condition: "Good",},
    { id: "Bench26", coordinates: [-1.249836734,36.856492543], material: "Metal", condition: "Good",},
    { id: "Bench27", coordinates: [-1.24973982,36.85647656], material: "Metal", condition: "Good",},
    { id: "Bench28", coordinates: [-1.24940986,36.85641202], material: "Metal", condition: "Good",},
    { id: "Bench29", coordinates: [-1.24942561,36.85636419], material: "Metal", condition: "Good",},
    { id: "Bench30", coordinates: [-1.24959817,36.85634911], material: "Metal", condition: "Good",},
    { id: "Bench31", coordinates: [-1.24961651,36.85624993], material: "Metal", condition: "Good",},
    { id: "Bench32", coordinates: [-1.24961461,36.85623163], material: "Metal", condition: "Good",},
    { id: "Bench33", coordinates: [-1.24958332,36.85613024], material: "Metal", condition: "Good",},
    { id: "Bench34", coordinates: [-1.24957880,36.85610858], material: "Metal", condition: "Good",},
    { id: "Bench35", coordinates: [-1.24958115,36.85599932], material: "Metal", condition: "Good",},
    { id: "Bench36", coordinates: [-1.24957267,36.85598027], material: "Metal", condition: "Good",}
];
    

// 5. ADD BUILDINGS TO MAP 
buildingData.forEach(building => {
    const polygon = L.polygon(building.coordinates, {
        color: '#95a5a6',      
        weight: 1,                
        opacity: 0.6,             
        fillColor: '#bdc3c7',    
        fillOpacity: 0.15        
    }).addTo(layers.buildings);
    
    
    let roomsList = '';
    if (building.rooms && building.rooms.length > 0) {
        roomsList = `<p><strong>Rooms:</strong> ${building.rooms.join(', ')}</p>`;
    }
    
    // In your building display code, update the popupContent
const popupContent = `
    <div class="asset-popup">
        <h4>${building.name}</h4>
        <p><strong>ID:</strong> ${building.id || 'N/A'}</p>
        <p><strong>Type:</strong> ${building.type}</p>
        ${roomsList}
        <div style="margin-top:10px; display:flex; gap:5px;">
            <button class="direction-btn" onclick="window.getDirections(${building.coordinates[0][0]}, ${building.coordinates[0][1]}, '${building.name}')">
                📍 Directions
            </button>
            <button class="report-btn" onclick="window.openReportForm('${building.id || building.name}', 'building', ${building.coordinates[0][0]}, ${building.coordinates[0][1]})">
                ⚠️ Report Issue
            </button>
        </div>
    </div>
`;
    
    polygon.bindPopup(popupContent);
    
    assetIndex[building.name.toUpperCase()] = { 
        type: 'building', 
        lat: building.coordinates[0][0], 
        lng: building.coordinates[0][1],
        name: building.name 
    };
    
    if (building.rooms && building.rooms.length > 0) {
        building.rooms.forEach(room => {
            assetIndex[room.toUpperCase()] = { 
                type: 'room', 
                lat: building.coordinates[0][0], 
                lng: building.coordinates[0][1],
                name: room,
                buildingName: building.name
            };
        });
    }
});

// ADD FOOTPATHS TO MAP 

if (typeof pathData !== 'undefined' && pathData.length > 0) {
    console.log('Adding paths:', pathData.length);
    
    pathData.forEach(path => {
        L.polyline(path.coordinates, {
            color: '#cccccc',       
            weight: 2.5,             
            opacity: 0.7,            
            smoothFactor: 1,
            lineCap: 'round',
            lineJoin: 'round'
        }).addTo(layers.paths);
    });
    
    console.log('✅ Paths added successfully!');
} else {
    console.log('No paths to add');
}
// ADD LAMPPOSTS TO MAP
if (typeof lamppostData !== 'undefined') {
    lamppostData.forEach(asset => {
        const marker = L.marker([asset.coordinates[0], asset.coordinates[1]], { 
            icon: icons.lamppost 
        }).addTo(layers.lampposts);
        
        const popupContent = `
            <div class="asset-popup">
                <h4>Lamppost ${asset.id}</h4>
                <p><strong>Condition:</strong> ${asset.condition}</p>
                <button class="direction-btn" onclick="window.getDirections(${asset.coordinates[0]}, ${asset.coordinates[1]}, '${asset.id}')">
                    📍 Get Directions
                </button>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        
        assetIndex[asset.id.toUpperCase()] = { 
            type: 'lamppost', 
            lat: asset.coordinates[0], 
            lng: asset.coordinates[1],
            name: asset.id 
        };
    });
}
// ADD BENCHES TO MAP

if (typeof benchData !== 'undefined') {
    benchData.forEach(asset => {
        const marker = L.marker([asset.coordinates[0], asset.coordinates[1]], { 
            icon: icons.bench 
        }).addTo(layers.benches);
        
        const popupContent = `
            <div class="asset-popup">
                <h4>Bench ${asset.id}</h4>
                <p><strong>Material:</strong> ${asset.material}</p>
                <p><strong>Condition:</strong> ${asset.condition}</p>
                <p><strong>Capacity:</strong> ${asset.capacity} people</p>
                <button class="direction-btn" onclick="window.getDirections(${asset.coordinates[0]}, ${asset.coordinates[1]}, '${asset.id}')">
                    📍 Get Directions
                </button>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        assetIndex[asset.id.toUpperCase()] = { 
            type: 'bench', 
            lat: asset.coordinates[0], 
            lng: asset.coordinates[1],
            name: asset.id 
        };
    });
}
// ADD WASHROOMS TO MAP
if (typeof washroomData !== 'undefined') {
    washroomData.forEach(asset => {
        const marker = L.marker([asset.coordinates[0], asset.coordinates[1]], { 
            icon: icons.washroom 
        }).addTo(layers.washrooms);
        
        const popupContent = `
            <div class="asset-popup">
                <h4>Washroom ${asset.id}</h4>
                <p><strong>Type:</strong> ${asset.type}</p>
                <p><strong>Gender:</strong> ${asset.gender}</p>
                <p><strong>Condition:</strong> ${asset.condition}</p>
                <button class="direction-btn" onclick="window.getDirections(${asset.coordinates[0]}, ${asset.coordinates[1]}, '${asset.id}')">
                    📍 Get Directions
                </button>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        
        assetIndex[asset.id.toUpperCase()] = { 
            type: 'washroom', 
            lat: asset.coordinates[0], 
            lng: asset.coordinates[1],
            name: asset.id 
        };
    });
}
    // 7. DIRECTION FUNCTIONALITY
    let userMarker = null;
    let directionLine = null;
    
    window.getDirections = function(lat, lng, id) {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }
        
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;
                
              
                layers.direction.clearLayers();
                
                const line = L.polyline([[userLat, userLng], [lat, lng]], {
                    color: '#e74c3c',
                    weight: 3,
                    dashArray: '5, 5'
                }).addTo(layers.direction);
                
                if (userMarker) map.removeLayer(userMarker);
                userMarker = L.marker([userLat, userLng], { icon: icons.user })
                    .addTo(map)
                    .bindPopup('You are here');
                
                // Calculate distance
                const distance = calculateDistance(userLat, userLng, lat, lng);
            
                map.fitBounds([[userLat, userLng], [lat, lng]], { padding: [50, 50] });
                
                alert(`📍 Distance to ${id}: ${distance.toFixed(1)} meters (straight line)`);
                
                const midLat = (userLat + lat) / 2;
                const midLng = (userLng + lng) / 2;
                L.marker([midLat, midLng], {
                    icon: L.divIcon({
                        className: 'distance-label',
                        html: `${distance.toFixed(0)}m`,
                        iconSize: [50, 20]
                    })
                }).addTo(layers.direction);
            },
            function(error) {
                alert("Could not get your location: " + error.message);
            }
        );
    };
    
    function calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371000;
        const φ1 = lat1 * Math.PI/180;
        const φ2 = lat2 * Math.PI/180;
        const Δφ = (lat2-lat1) * Math.PI/180;
        const Δλ = (lon2-lon1) * Math.PI/180;
        
        const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
                  Math.cos(φ1) * Math.cos(φ2) *
                  Math.sin(Δλ/2) * Math.sin(Δλ/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        
        return R * c;
    }

// 8. FILTER FUNCTIONALITY 
function filterAssets(filterType) {
    // Hide all layers first
    Object.values(layers).forEach(layer => {
        if (layer !== layers.direction) {
            map.removeLayer(layer);
        }
    });
    
    switch(filterType) {
        case 'all':
            map.addLayer(layers.buildings);
            map.addLayer(layers.paths);
            map.addLayer(layers.lampposts);
            map.addLayer(layers.benches);
            map.addLayer(layers.washrooms);
            break;
        case 'buildings':
            map.addLayer(layers.buildings);
            break;
        case 'paths':
            map.addLayer(layers.paths);
            break;
        case 'lampposts':
            map.addLayer(layers.lampposts);
            break;
        case 'benches':
            map.addLayer(layers.benches);
            break;
        case 'washrooms':
            map.addLayer(layers.washrooms);
            break;
        default:
            // If filter type not recognized, show all
            map.addLayer(layers.buildings);
            map.addLayer(layers.paths);
            map.addLayer(layers.lampposts);
            map.addLayer(layers.benches);
            map.addLayer(layers.washrooms);
    }
}
// ENHANCED SEARCH FUNCTIONALITY
function searchAsset() {
    const searchTerm = document.getElementById('searchInput').value.trim().toUpperCase();
    
    if (!searchTerm) {
        alert('Please enter a search term');
        return;
    }
    for (let building of buildingData) {
        if (building.rooms) {
            for (let room of building.rooms) {
                if (room.toUpperCase() === searchTerm) {
                    map.setView([building.coordinates[0][0], building.coordinates[0][1]], 19);
                    L.popup()
                        .setLatLng([building.coordinates[0][0], building.coordinates[0][1]])
                        .setContent(`<b>${room}</b><br>Located in ${building.name}`)
                        .openOn(map);
                    return;
                }
            }
        }
    }
    
    // PRIORITY 2: EXACT ASSET MATCH (Manholes, Lampposts, Benches)
    const allAssets = [...(manholeData || []), ...(lamppostData || []), ...(benchData || [])];
    for (let asset of allAssets) {
        if (asset.id && asset.id.toUpperCase() === searchTerm) {
            map.setView([asset.lat, asset.lng], 19);
            L.popup()
                .setLatLng([asset.lat, asset.lng])
                .setContent(`<b>${asset.id}</b><br>Asset found`)
                .openOn(map);
            return;
        }
    }
    
    // PRIORITY 3: EXACT BUILDING MATCH
    for (let building of buildingData) {
        if (building.name.toUpperCase() === searchTerm) {
            map.setView([building.coordinates[0][0], building.coordinates[0][1]], 18);
            L.popup()
                .setLatLng([building.coordinates[0][0], building.coordinates[0][1]])
                .setContent(`<b>${building.name}</b><br>Building found`)
                .openOn(map);
            return;
        }
    }
    
    // PRIORITY 4: PARTIAL MATCHES (Suggestions)
    let suggestions = [];
    
    buildingData.forEach(building => {
        if (building.rooms) {
            building.rooms.forEach(room => {
                if (room.toUpperCase().includes(searchTerm)) {
                    suggestions.push(`${room} (${building.name})`);
                }
            });
        }
    });

    allAssets.forEach(asset => {
        if (asset.id && asset.id.toUpperCase().includes(searchTerm)) {
            suggestions.push(asset.id);
        }
    });
    
    buildingData.forEach(building => {
        if (building.name.toUpperCase().includes(searchTerm)) {
            suggestions.push(building.name);
        }
    });
    
    if (suggestions.length > 0) {
        alert(`No exact match for "${searchTerm}". Did you mean:\n• ${suggestions.slice(0, 5).join('\n• ')}`);
    } else {
        alert(`No results found for "${searchTerm}"`);
    }
}

document.getElementById('searchBtn').addEventListener('click', searchAsset);

document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') searchAsset();
});
    
// ========================================
// 10. LOCATION TOOLS - ENHANCED WITH DEBUGGING
// ========================================
function locateUser() {
    if (!navigator.geolocation) {
        alert("Geolocation is not supported by this browser.");
        return;
    }

    // Optional: Show a "locating..." message
    console.log("Attempting to get location...");

    navigator.geolocation.getCurrentPosition(
        // --- Success Function ---
        function(position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            const accuracy = position.coords.accuracy; // Accuracy in meters

            console.log(`Location found: (${lat}, ${lng}) with accuracy of ${accuracy}m`);

            // Remove any previous user marker and accuracy circle
            if (userMarker) map.removeLayer(userMarker);
            if (window.userAccuracyCircle) map.removeLayer(window.userAccuracyCircle);

            // Create a subtle marker for your location
            userMarker = L.circleMarker([lat, lng], {
                radius: 6,
                color: '#3388ff',
                weight: 2,
                opacity: 1,
                fillColor: '#3388ff',
                fillOpacity: 0.4
            }).addTo(map);
            
            // Create a circle showing the accuracy of the location
            window.userAccuracyCircle = L.circle([lat, lng], {
                radius: accuracy,
                color: '#3388ff',
                weight: 1,
                opacity: 0.5,
                fillColor: '#3388ff',
                fillOpacity: 0.1
            }).addTo(map);

            // Give feedback about accuracy
            if (accuracy > 50) {
                alert(`Location found, but accuracy is low (${accuracy.toFixed(1)}m). Try moving to an open area for better results.`);
            }

            // Zoom to location
            map.setView([lat, lng], 18);
        },
        // --- Error Function ---
        function(error) {
            let message = "Location error: ";
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    message += "You denied the request for geolocation.";
                    break;
                case error.POSITION_UNAVAILABLE:
                    message += "Location information is unavailable.";
                    break;
                case error.TIMEOUT:
                    message += "The request to get your location timed out.";
                    break;
                default:
                    message += "An unknown error occurred.";
                    break;
            }
            alert(message);
            console.error(message, error);
        },
        // --- Options ---
        {
            enableHighAccuracy: true,  // Use GPS if available
            timeout: 10000,            // Wait up to 10 seconds
            maximumAge: 0              // Don't use a cached position
        }
    );
}

// 11. QR CODE GENERATION - FIXED VERSION
if (document.getElementById('qrCode')) {
    
    // Get the current page URL
    let currentUrl = window.location.href;
    
    // If it's a localhost address, provide instructions
    if (currentUrl.includes('127.0.0.1') || currentUrl.includes('localhost')) {
        // Show a message instead of a useless QR code
        document.getElementById('qrCode').innerHTML = '<div style="background:#f8f9fa; padding:5px; font-size:10px; text-align:center;">⚠️ For presentation, scan this QR code from your deployed version</div>';
        
        // Optionally, create a QR code with a placeholder message
        new QRCode(document.getElementById('qrCode'), {
            text: 'https://your-campus-map.netlify.app', // REPLACE WITH YOUR ACTUAL URL WHEN DEPLOYED
            width: 50,
            height: 50
        });
    } else {
        // If it's a real URL, create QR code normally
        new QRCode(document.getElementById('qrCode'), {
            text: currentUrl,
            width: 50,
            height: 50
        });
    }
}
    
    // ========================================
    // 12. EVENT LISTENERS
    // ========================================
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Apply filter
            filterAssets(this.dataset.filter);
        });
    });
    
    // Search button
    document.getElementById('searchBtn').addEventListener('click', searchAsset);
    
    // Search on Enter key
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') searchAsset();
    });
    
    // Locate button
    document.getElementById('locateBtn').addEventListener('click', locateUser);
    
    // Reset view button
    document.getElementById('resetViewBtn').addEventListener('click', resetView);
    
    // Handle window resize
    window.addEventListener('resize', function() {
        setTimeout(() => {
            map.invalidateSize();
        }, 100);
    });
    
    console.log('Map initialized successfully!');
    
}); // End DOMContentLoaded