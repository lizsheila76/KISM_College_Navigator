document.addEventListener('DOMContentLoaded', function() {
    
    // 1. MAP INITIALIZATION
        const campusCenter = {
        lat: -1.2501356060358255,
        lng: 36.8565147284929,
        zoom: 17
    };
    
    const map = L.map('map', {
        center: [campusCenter.lat, campusCenter.lng],
        zoom: 19,
        maxZoom: 21,
        minZoom: 14
    });
    
    // ESRI World Imagery base map
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles © Esri — Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
        maxZoom: 21,
        minZoom: 14
    }).addTo(map);
    
    // Force map to recalculate size after initialization
    setTimeout(() => {
        map.invalidateSize(true);
    }, 200);
    
    // ========================================
    // 2. CUSTOM ICONS
    // ========================================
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
        user: L.divIcon({
            className: 'user-location-marker',
            html: '📍',
            iconSize: [20, 20]
        })
    };
    
    // ========================================
    // 3. LAYER GROUPS
    // ========================================
    const layers = {
        buildings: L.layerGroup().addTo(map),
        paths: L.layerGroup().addTo(map),
        lampposts: L.layerGroup().addTo(map),
        benches: L.layerGroup().addTo(map),
        direction: L.layerGroup()  // Not added by default
    };
    
    // ========================================
    // 4. SEARCH INDEX
    // ========================================
    const assetIndex = {};
    
    // ========================================
    // 5. DATA - BUILDINGS
    // ========================================
    const buildingData = [
        {
            name: "National Titling Centre",
            id: "NTC",
            type: "L-BLOCK, Library",
            rooms: ["L114", "L112", "L109", "L104", "New Library"],
            coordinates: [
                [-1.25069617, 36.85685181],
                [-1.250638174, 36.856217342],
                [-1.250449572, 36.856235072],
                [-1.25050994, 36.85687007],
                [-1.25069617, 36.85685181]
            ]
        },
        {
            name: "Laboratories",
            id: "LAB",
            type: "Labs",
            rooms: ["Room 12", "Drawing Room", "Carto Lab", "Photo G Lab", "Survey Lab", "Printing Lab", "Computer Lab"],
            coordinates: [
                [-1.25035877, 36.85664729],
                [-1.25033197, 36.85636331],
                [-1.25025929, 36.85636909],
                [-1.25024831, 36.85626862],
                [-1.25017525, 36.85627254],
                [-1.25024110, 36.85665523],
                [-1.25035877, 36.85664729]
            ]
        },
        {
            name: "ADMINISTRATION",
            id: "ADM-1",
            type: "Admin",
            rooms: ["Registry", "Cash Office", "Procurement Office", "Registars Office", "Secretaries Office", "DD Academics Office"],
            coordinates: [
                [-1.25020694, 36.85662565],
                [-1.25013231, 36.85663239],
                [-1.250144946, 36.856730790],
                [-1.25010529, 36.85674054],
                [-1.25012420, 36.85690811],
                [-1.25023841, 36.85689278],
                [-1.25020694, 36.85662565]
            ]
        },
        {
            name: "CLASSROOMS",
            id: "CLS-1",
            type: "Classes",
            rooms: ["Rm 6,7,8", "Rm 9,10", "Rm 1", "Rm 2", "Rm 3", "Rm 4", "Rm 5", "Rm 11", "SMR", "Old Library", "Staff Room"],
            coordinates: [
                [-1.249993471, 36.856383922],
                [-1.249995290, 36.856407978],
                [-1.249953751, 36.856413142],
                [-1.249987109, 36.856687933],
                [-1.25014136, 36.85667213],
                [-1.25007591, 36.85629126],
                [-1.250005157, 36.856299186],
                [-1.25001535, 36.85638260],
                [-1.249993471, 36.856383922]
            ]
        },
        {
            name: "HOSTEL B",
            id: "Hostel-B001",
            type: "Hostel",
            coordinates: [
                [-1.24979637, 36.85638383],
                [-1.249749163, 36.856003012],
                [-1.249727623, 36.856005183],
                [-1.249719704, 36.855954249],
                [-1.249667416, 36.855959185],
                [-1.249720299, 36.856392154],
                [-1.24979637, 36.85638383]
            ]
        },
        {
            name: "HOSTEL A",
            id: "Hostel-A001",
            type: "Hostel",
            coordinates: [
                [-1.24956468, 36.85641014],
                [-1.24952056, 36.85603026],
                [-1.249502363, 36.856030311],
                [-1.249490291, 36.855980554],
                [-1.249438212, 36.855985429],
                [-1.24949263, 36.85641908],
                [-1.24956468, 36.85641014]
            ]
        },
        {
            name: "TRANSFORMER HOUSE",
            id: "TRF-1",
            type: "Transformer",
            coordinates: [
                [-1.249506734, 36.856501527],
                [-1.249441984, 36.856509437],
                [-1.249458065, 36.856649890],
                [-1.249524061, 36.856643362],
                [-1.249506734, 36.856501527]
            ]
        },
        {
            name: "DINING HALL",
            id: "DH-1",
            type: "DH",
            coordinates: [
                [-1.24960233, 36.85645853],
                [-1.24961074, 36.85652725],
                [-1.249630959, 36.856525793],
                [-1.249583169, 36.856591324],
                [-1.249709599, 36.856689308],
                [-1.249694548, 36.856708024],
                [-1.249716535, 36.856725331],
                [-1.249808308, 36.856608144],
                [-1.249686494, 36.856501247],
                [-1.249695486, 36.856487162],
                [-1.249652583, 36.856453954],
                [-1.24960233, 36.85645853]
            ]
        },
    ];
    
    // ========================================
    // 6. DATA - FOOTPATHS
    // ========================================
    const pathData = [
        {
            coordinates: [
                [-1.25001499, 36.85735544],
                [-1.25000442, 36.85700234],
                [-1.2501314, 36.8569931],
                [-1.25049166, 36.85700145],
                [-1.25060259, 36.85697546],
                [-1.25060117, 36.85687054]
            ]
        },
        {
            coordinates: [
                [-1.25000442, 36.85700234],
                [-1.24969192, 36.85675506],
                [-1.24955348, 36.85664287],
                [-1.24952173, 36.85643795],
            ]
        },
        {
            coordinates: [
                [-1.25000442, 36.85700234],
                [-1.24994235, 36.85679869],
                [-1.24997286, 36.85671997],
                [-1.25000744, 36.85670849],
            ]
        },
        {
            coordinates: [
                [-1.24983077, 36.85659882],
                [-1.24977878, 36.85646389],
                [-1.24975930, 36.85639642],
            ]
        },
        {
            coordinates: [
                [-1.24983077, 36.85659882],
                [-1.24971528, 36.85650154],
                [-1.24966293, 36.85644697],
                [-1.24958741, 36.85644670],
                [-1.24953411, 36.85645620],
                [-1.24952540, 36.85642301]
            ]
        },
        {
            coordinates: [
                [-1.24958741, 36.85644670],
                [-1.24956911, 36.85634229],
            ]
        },
        {
            coordinates: [
                [-1.24977878, 36.85646389],
                [-1.24983084, 36.85642575],
                [-1.24999056, 36.85640171],
            ]
        },
        {
            coordinates: [
                [-1.24983084, 36.85642575],
                [-1.24979796, 36.85626873],
                [-1.25039911, 36.85620316],
                [-1.25040239, 36.85613742],
                [-1.25043949, 36.85613573]
            ]
        },
        {
            coordinates: [
                [-1.25039911, 36.85620316],
                [-1.25053144, 36.85619675],
                [-1.25054616, 36.85621998]
            ]
        },
        {
            coordinates: [
                [-1.25039911, 36.85620316],
                [-1.25047143, 36.85678315],
                [-1.25050134, 36.85678081]
            ]
        },
        {
            coordinates: [
                [-1.25000442, 36.85700234],
                [-1.25005586, 36.85697092],
                [-1.25006081, 36.85689920],
                [-1.25008488, 36.85690316]
            ]
        },
        {
            coordinates: [
                [-1.25049166, 36.85700145],
                [-1.25047143, 36.85678315],
                [-1.25050134, 36.85678081],
            ]
        }
    ];
    
    // ========================================
    // 7. DATA - LAMPPOSTS
    // ========================================
    const lamppostData = [
        { id: "LP1", coordinates: [-1.24987506, 36.85738628], condition: "Not working", },
        { id: "LP2", coordinates: [-1.24977156, 36.85724965], condition: "Not working", },
        { id: "LP3", coordinates: [-1.24957395, 36.85696368], condition: "Not working", },
        { id: "LP4", coordinates: [-1.24945463, 36.85679420], condition: "Not working", },
        { id: "LP5", coordinates: [-1.24933494, 36.85662901], condition: "Not working", },
        { id: "LP6", coordinates: [-1.24921374, 36.85645243], condition: "Not working", },
        { id: "LP7", coordinates: [-1.24911999, 36.85627918], condition: "Not working", },
        { id: "LP8", coordinates: [-1.24923302, 36.85611549], condition: "Not working", },
        { id: "LP9", coordinates: [-1.24935638, 36.85594394], condition: "Not working", },
        { id: "LP10", coordinates: [-1.24947617, 36.85577762], condition: "Not working", },
        { id: "LP11", coordinates: [-1.24959004, 36.85561047], condition: "Not working", },
        { id: "LP12", coordinates: [-1.24971190, 36.85544340], condition: "Not working", },
        { id: "LP13", coordinates: [-1.24988855, 36.85538573], condition: "Not working", },
        { id: "LP14", coordinates: [-1.25006460, 36.85550848], condition: "Not working", },
        { id: "LP15", coordinates: [-1.25024311, 36.85564841], condition: "Not working", },
        { id: "LP16", coordinates: [-1.25039133, 36.85576408], condition: "Not working", },
        { id: "LP17", coordinates: [-1.25057604, 36.85590550], condition: "Not working", },
        { id: "LP19", coordinates: [-1.25109580, 36.85704659], condition: "Not working", },
        { id: "LP20", coordinates: [-1.25106562, 36.85738167], condition: "Not working", },
        { id: "LP21", coordinates: [-1.25066406, 36.85779923], condition: "Not working" },
        { id: "LP22", coordinates: [-1.25020554, 36.85751796], condition: "Not working" },
        { id: "LP23", coordinates: [-1.25005809, 36.85741946], condition: "Not working" },
        { id: "LP24", coordinates: [-1.25041830, 36.85702323], condition: "Working", },
        { id: "LP25", coordinates: [-1.25044262, 36.85733175], condition: "Not working", },
        { id: "LP26", coordinates: [-1.24998288, 36.85693767], condition: "Working", },
        { id: "LP27", coordinates: [-1.2498527, 36.8568011], condition: "Working", },
        { id: "LP28", coordinates: [-1.24961870, 36.85617223], condition: "Not working", },
        { id: "LP29", coordinates: [-1.24942773, 36.85618845], condition: "Working", },
        { id: "LP30", coordinates: [-1.24963059, 36.85645573], condition: "Working", },
        { id: "LP31", coordinates: [-1.24988466, 36.85636625], condition: "Not working", },
        { id: "LP32", coordinates: [-1.2498821, 36.8560331], condition: "Working", },
        { id: "LP18", coordinates: [-1.25012585, 36.85603567], condition: "Not Working", },
        { id: "LP18", coordinates: [-1.24953912, 36.85666872], condition: "Working", },
        { id: "LP18", coordinates: [-1.25005127, 36.85724503], condition: "Working", }
    ];
    
    // ========================================
    // 8. DATA - BENCHES
    // ========================================
    const benchData = [
        { id: "Bench1", coordinates: [-1.24992720, 36.85724401], material: "Metal", condition: "Good", },
        { id: "Bench2", coordinates: [-1.25020047, 36.85717394], material: "Metal", condition: "Good", },
        { id: "Bench3", coordinates: [-1.25019148, 36.85722139], material: "Metal", condition: "Good", },
        { id: "Bench4", coordinates: [-1.25027349, 36.85728314], material: "Metal", condition: "Good", },
        { id: "Bench5", coordinates: [-1.25027692, 36.85733655], material: "Metal", condition: "Good", },
        { id: "Bench6", coordinates: [-1.25033663, 36.85725918], material: "Metal", condition: "Good", },
        { id: "Bench7", coordinates: [-1.25037319, 36.85736673], material: "Metal", condition: "Good", },
        { id: "Bench8", coordinates: [-1.25042506, 36.85689006], material: "Metal", condition: "Good", },
        { id: "Bench9", coordinates: [-1.25040887, 36.85686692], material: "Metal", condition: "Good", },
        { id: "Bench10", coordinates: [-1.25041900, 36.85684487], material: "Metal", condition: "Good", },
        { id: "Bench11", coordinates: [-1.25041897, 36.85680864], material: "Metal", condition: "Good", },
        { id: "Bench12", coordinates: [-1.25039978, 36.85678213], material: "Metal", condition: "Good", },
        { id: "Bench13", coordinates: [-1.25040502, 36.85675598], material: "Metal", condition: "Good", },
        { id: "Bench14", coordinates: [-1.25038507, 36.85672275], material: "Metal", condition: "Good", },
        { id: "Bench15", coordinates: [-1.25047963, 36.85604734], material: "Metal", condition: "Good", },
        { id: "Bench16", coordinates: [-1.25049239, 36.85601968], material: "Metal", condition: "Good", },
        { id: "Bench17", coordinates: [-1.25016001, 36.85597513], material: "Metal", condition: "Good", },
        { id: "Bench18", coordinates: [-1.24992839, 36.85616619], material: "Metal", condition: "Good", },
        { id: "Bench19", coordinates: [-1.24992197, 36.85613333], material: "Metal", condition: "Good", },
        { id: "Bench20", coordinates: [-1.24990993, 36.85612250], material: "Metal", condition: "Good", },
        { id: "Bench21", coordinates: [-1.24988588, 36.85613373], material: "Metal", condition: "Good", },
        { id: "Bench22", coordinates: [-1.24988516, 36.85617482], material: "Metal", condition: "Good", },
        { id: "Bench23", coordinates: [-1.24990699, 36.85619983], material: "Metal", condition: "Good", },
        { id: "Bench24", coordinates: [-1.24992552, 36.85633634], material: "Metal", condition: "Good", },
        { id: "Bench25", coordinates: [-1.24989883, 36.85634103], material: "Metal", condition: "Good", },
        { id: "Bench26", coordinates: [-1.249836734, 36.856492543], material: "Metal", condition: "Good", },
        { id: "Bench27", coordinates: [-1.24973982, 36.85647656], material: "Metal", condition: "Good", },
        { id: "Bench28", coordinates: [-1.24940986, 36.85641202], material: "Metal", condition: "Good", },
        { id: "Bench29", coordinates: [-1.24942561, 36.85636419], material: "Metal", condition: "Good", },
        { id: "Bench30", coordinates: [-1.24959817, 36.85634911], material: "Metal", condition: "Good", },
        { id: "Bench31", coordinates: [-1.24961651, 36.85624993], material: "Metal", condition: "Good", },
        { id: "Bench32", coordinates: [-1.24961461, 36.85623163], material: "Metal", condition: "Good", },
        { id: "Bench33", coordinates: [-1.24958332, 36.85613024], material: "Metal", condition: "Good", },
        { id: "Bench34", coordinates: [-1.24957880, 36.85610858], material: "Metal", condition: "Good", },
        { id: "Bench35", coordinates: [-1.24958115, 36.85599932], material: "Metal", condition: "Good", },
        { id: "Bench36", coordinates: [-1.24957267, 36.85598027], material: "Metal", condition: "Good", }
    ];
    
    // ========================================
    // 9. DISPLAY BUILDINGS
    // ========================================
    buildingData.forEach(building => {
        const polygon = L.polygon(building.coordinates, {
            color: '#95a5a6',
            weight: 1,
            opacity: 0.6,
            fillColor: '#bdc3c7',
            fillOpacity: 0.15
        }).addTo(layers.buildings);
        
        // Create popup content with report button
        let roomsList = '';
        if (building.rooms && building.rooms.length > 0) {
            roomsList = `<p><strong>Rooms:</strong> ${building.rooms.join(', ')}</p>`;
        }
        
        const popupContent = `
            <div class="asset-popup">
                <h4>${building.name}</h4>
                <p><strong>ID:</strong> ${building.id || 'N/A'}</p>
                <p><strong>Type:</strong> ${building.type}</p>
                ${roomsList}
                <div style="display:flex; gap:5px; margin-top:10px;">
                    <button class="direction-btn" onclick="window.getDirections(${building.coordinates[0][0]}, ${building.coordinates[0][1]}, '${building.name}')">
                        📍 Directions
                    </button>
                    <button class="report-btn" onclick="window.openReportForm('${building.id || building.name}', 'building', ${building.coordinates[0][0]}, ${building.coordinates[0][1]})">
                        ⚠️ Report
                    </button>
                </div>
            </div>
        `;
        
        polygon.bindPopup(popupContent);
        
        // Add to search index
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
    
    // ========================================
    // 10. DISPLAY FOOTPATHS
    // ========================================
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
    
    // ========================================
    // 11. DISPLAY LAMPPOSTS
    // ========================================
    if (typeof lamppostData !== 'undefined') {
        lamppostData.forEach(asset => {
            const marker = L.marker([asset.coordinates[0], asset.coordinates[1]], {
                icon: icons.lamppost
            }).addTo(layers.lampposts);
            
            const popupContent = `
                <div class="asset-popup">
                    <h4>Lamppost ${asset.id}</h4>
                    <p><strong>Condition:</strong> ${asset.condition}</p>
                    <div style="display:flex; gap:5px; margin-top:10px;">
                        <button class="direction-btn" onclick="window.getDirections(${asset.coordinates[0]}, ${asset.coordinates[1]}, '${asset.id}')">
                            📍 Directions
                        </button>
                        <button class="report-btn" onclick="window.openReportForm('${asset.id}', 'lamppost', ${asset.coordinates[0]}, ${asset.coordinates[1]})">
                            ⚠️ Report
                        </button>
                    </div>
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
    
    // ========================================
    // 12. DISPLAY BENCHES
    // ========================================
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
                    <div style="display:flex; gap:5px; margin-top:10px;">
                        <button class="direction-btn" onclick="window.getDirections(${asset.coordinates[0]}, ${asset.coordinates[1]}, '${asset.id}')">
                            📍 Directions
                        </button>
                        <button class="report-btn" onclick="window.openReportForm('${asset.id}', 'bench', ${asset.coordinates[0]}, ${asset.coordinates[1]})">
                            ⚠️ Report
                        </button>
                    </div>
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
    
    // ========================================
    // 13. DIRECTION FUNCTIONALITY
    // ========================================
    let userMarker = null;
    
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
                
                const distance = calculateDistance(userLat, userLng, lat, lng);
                
                map.fitBounds([[userLat, userLng], [lat, lng]], { padding: [50, 50] });
                
                alert(` Distance to ${id}: ${distance.toFixed(1)} meterss`);
                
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
        const φ1 = lat1 * Math.PI / 180;
        const φ2 = lat2 * Math.PI / 180;
        const Δφ = (lat2 - lat1) * Math.PI / 180;
        const Δλ = (lon2 - lon1) * Math.PI / 180;
        
        const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        
        return R * c;
    }
    
    // ========================================
    // 14. FILTER FUNCTIONALITY
    // ========================================
    function filterAssets(filterType) {
        // Hide all layers first
        Object.values(layers).forEach(layer => {
            if (layer !== layers.direction) {
                map.removeLayer(layer);
            }
        });
        
        switch (filterType) {
            case 'all':
                map.addLayer(layers.buildings);
                map.addLayer(layers.paths);
                map.addLayer(layers.lampposts);
                map.addLayer(layers.benches);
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
            default:
                map.addLayer(layers.buildings);
                map.addLayer(layers.paths);
                map.addLayer(layers.lampposts);
                map.addLayer(layers.benches);
        }
    }
    
    // ========================================
    // 15. SEARCH FUNCTIONALITY
    // ========================================
    function searchAsset() {
        const searchTerm = document.getElementById('searchInput').value.trim().toUpperCase();
        
        if (!searchTerm) {
            alert('Please enter a search term');
            return;
        }
        
        // PRIORITY 1: EXACT ROOM MATCH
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
        
        // PRIORITY 2: EXACT ASSET MATCH
        const allAssets = [...(lamppostData || []), ...(benchData || [])];
        for (let asset of allAssets) {
            if (asset.id && asset.id.toUpperCase() === searchTerm) {
                map.setView([asset.coordinates[0], asset.coordinates[1]], 19);
                L.popup()
                    .setLatLng([asset.coordinates[0], asset.coordinates[1]])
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
        
        // PRIORITY 4: PARTIAL MATCHES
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
    
    // ========================================
    // 16. LOCATION TOOLS
    // ========================================
    function locateUser() {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by this browser.");
            return;
        }
        
        console.log("Attempting to get location...");
        
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                const accuracy = position.coords.accuracy;
                
                console.log(`Location found: (${lat}, ${lng}) with accuracy of ${accuracy}m`);
                
                if (userMarker) map.removeLayer(userMarker);
                if (window.userAccuracyCircle) map.removeLayer(window.userAccuracyCircle);
                
                userMarker = L.circleMarker([lat, lng], {
                    radius: 6,
                    color: '#3388ff',
                    weight: 2,
                    opacity: 1,
                    fillColor: '#3388ff',
                    fillOpacity: 0.4
                }).addTo(map);
                
                window.userAccuracyCircle = L.circle([lat, lng], {
                    radius: accuracy,
                    color: '#3388ff',
                    weight: 1,
                    opacity: 0.5,
                    fillColor: '#3388ff',
                    fillOpacity: 0.1
                }).addTo(map);
                
                if (accuracy > 50) {
                    alert(`Location found, but accuracy is low (${accuracy.toFixed(1)}m). Try moving to an open area for better results.`);
                }
                
                map.setView([lat, lng], 18);
            },
            function(error) {
                let message = "Location error: ";
                switch (error.code) {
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
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    }
    
    // ========================================
    // 17. RESET VIEW FUNCTION
    // ========================================
    function resetView() {
        map.setView([campusCenter.lat, campusCenter.lng], 19);
        layers.direction.clearLayers();
        if (userMarker) {
            map.removeLayer(userMarker);
            userMarker = null;
        }
        if (window.userAccuracyCircle) {
            map.removeLayer(window.userAccuracyCircle);
            window.userAccuracyCircle = null;
        }
        console.log('View reset to campus center');
    }
    
    // ========================================
    // 18. REPORT FUNCTIONALITY
    // ========================================
    
    // Store reports in localStorage
    let reports = JSON.parse(localStorage.getItem('assetReports')) || [];
    
    // Function to open report form
    window.openReportForm = function(assetId, assetType, lat, lng) {
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        modalOverlay.id = 'report-modal-overlay';
        
        const today = new Date().toISOString().split('T')[0];
        
        modalOverlay.innerHTML = `
            <div class="report-modal">
                <h3>⚠️ Report Issue: ${assetId}</h3>
                <form id="report-form" onsubmit="event.preventDefault(); window.submitReport();">
                    <input type="hidden" id="report-asset-id" value="${assetId}">
                    <input type="hidden" id="report-asset-type" value="${assetType}">
                    <input type="hidden" id="report-lat" value="${lat}">
                    <input type="hidden" id="report-lng" value="${lng}">
                    
                    <div class="form-group">
                        <label for="reporter-name">Your Name *</label>
                        <input type="text" id="reporter-name" required placeholder="Enter your name">
                    </div>
                    
                    <div class="form-group">
                        <label for="issue-type">Issue Type *</label>
                        <select id="issue-type" required>
                            <option value="">Select issue type</option>
                            <option value="Damaged/Broken">Damaged / Broken</option>
                            <option value="Not Working">Not Working</option>
                            <option value="Needs Maintenance">Needs Maintenance</option>
                            <option value="Safety Hazard">Safety Hazard</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="issue-description">Description *</label>
                        <textarea id="issue-description" required placeholder="Describe the issue in detail..."></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label for="issue-date">Date Observed</label>
                        <input type="date" id="issue-date" value="${today}">
                    </div>
                    
                    <div class="form-group">
                        <label for="reporter-email">Email (optional)</label>
                        <input type="email" id="reporter-email" placeholder="For follow-up">
                    </div>
                    
                    <div class="modal-actions">
                        <button type="button" class="cancel-btn" onclick="window.closeReportForm()">Cancel</button>
                        <button type="submit" class="submit-report-btn">Submit Report</button>
                    </div>
                </form>
                <div id="report-status"></div>
            </div>
        `;
        
        document.body.appendChild(modalOverlay);
    };
    
    window.closeReportForm = function() {
        const overlay = document.getElementById('report-modal-overlay');
        if (overlay) {
            overlay.remove();
        }
    };
    
    window.submitReport = function() {
        const assetId = document.getElementById('report-asset-id').value;
        const assetType = document.getElementById('report-asset-type').value;
        const lat = parseFloat(document.getElementById('report-lat').value);
        const lng = parseFloat(document.getElementById('report-lng').value);
        const reporterName = document.getElementById('reporter-name').value;
        const issueType = document.getElementById('issue-type').value;
        const description = document.getElementById('issue-description').value;
        const issueDate = document.getElementById('issue-date').value;
        const reporterEmail = document.getElementById('reporter-email').value;
        
        if (!reporterName || !issueType || !description) {
            showReportStatus('Please fill all required fields', 'error');
            return;
        }
        
        const report = {
            id: 'REP-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
            assetId: assetId,
            assetType: assetType,
            location: { lat, lng },
            reporterName: reporterName,
            issueType: issueType,
            description: description,
            issueDate: issueDate,
            reporterEmail: reporterEmail,
            status: 'pending',
            timestamp: new Date().toISOString()
        };
        
        reports.push(report);
        
        try {
            localStorage.setItem('assetReports', JSON.stringify(reports));
            
            showReportStatus('Report submitted successfully!', 'success');
            
            addReportMarker(report);
            
            setTimeout(() => {
                window.closeReportForm();
            }, 2000);
            
            console.log('Report saved:', report);
            
        } catch (error) {
            showReportStatus('Error saving report. Please try again.', 'error');
            console.error('Error:', error);
        }
    };
    
    function showReportStatus(message, type) {
        const statusDiv = document.getElementById('report-status');
        if (statusDiv) {
            statusDiv.className = `report-status ${type}`;
            statusDiv.textContent = message;
        }
    }
    
    function addReportMarker(report) {
        const reportIcon = L.divIcon({
            className: 'report-marker',
            html: '⚠️',
            iconSize: [24, 24]
        });
        
        if (!window.reportsLayer) {
            window.reportsLayer = L.layerGroup().addTo(map);
        }
        
        L.marker([report.location.lat, report.location.lng], {
            icon: reportIcon
        }).addTo(window.reportsLayer).bindPopup(`
            <b>⚠️ Issue Report</b><br>
            Asset: ${report.assetId}<br>
            Type: ${report.issueType}<br>
            Reported by: ${report.reporterName}<br>
            Status: ${report.status}<br>
            <small>${new Date(report.timestamp).toLocaleString()}</small>
        `);
    }
    
    function loadExistingReports() {
        reports.forEach(report => {
            addReportMarker(report);
        });
        console.log(`Loaded ${reports.length} existing reports`);
    }
    
    setTimeout(loadExistingReports, 1000);
    
    // ========================================
    // 19. MANAGEMENT LOGIN
    // ========================================
    let isManagementMode = false;
    
    window.promptForManagementCode = function() {
        const code = prompt("Enter management access code:");
        
        if (code === "Admin1" || code === "Manager2") {
            isManagementMode = true;
            alert("Management mode activated. You can now view reports.");
            const reportsBtn = document.getElementById('reportsDashboardBtn');
            if (reportsBtn) {
                reportsBtn.style.display = 'block';
            }
            updateReportsCount();
        } else {
            alert("Incorrect code. Access denied.");
        }
    };
    
    window.openReportsDashboard = function() {
        if (!isManagementMode) {
            alert("You must be in management mode first. Click 'Management Login'.");
            return;
        }
        
        reports = JSON.parse(localStorage.getItem('assetReports')) || [];
        
        let reportsHtml = '';
        
        if (reports.length === 0) {
            reportsHtml = '<p style="text-align:center; padding:20px;">No reports yet.</p>';
        } else {
            reports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
            
            reports.forEach(report => {
                const date = new Date(report.timestamp).toLocaleString();
                reportsHtml += `
                    <div style="border-bottom:1px solid #eee; padding:10px; margin-bottom:10px;">
                        <div style="display:flex; justify-content:space-between;">
                            <strong>${report.assetId} (${report.assetType})</strong>
                            <span style="background:${report.status === 'pending' ? '#f39c12' : (report.status === 'resolved' ? '#27ae60' : '#3498db')}; color:white; padding:2px 8px; border-radius:12px; font-size:12px;">
                                ${report.status}
                            </span>
                        </div>
                        <p><strong>Issue:</strong> ${report.issueType}</p>
                        <p><strong>Description:</strong> ${report.description}</p>
                        <p><strong>Reported by:</strong> ${report.reporterName}</p>
                        <p><small>${date}</small></p>
                        <div style="margin-top:10px;">
                            <button onclick="window.updateReportStatus('${report.id}', 'in-progress')" style="padding:3px 8px; margin-right:5px;">In Progress</button>
                            <button onclick="window.updateReportStatus('${report.id}', 'resolved')" style="padding:3px 8px; background:#27ae60; color:white;">Resolved</button>
                            <button onclick="window.zoomToReport(${report.location.lat}, ${report.location.lng})" style="padding:3px 8px;">📍 Zoom</button>
                        </div>
                    </div>
                `;
            });
        }
        
        const dashboardModal = document.createElement('div');
        dashboardModal.className = 'modal-overlay';
        dashboardModal.id = 'dashboard-modal';
        dashboardModal.innerHTML = `
            <div class="report-modal" style="max-width:700px;">
                <h3>📋 Asset Issue Reports</h3>
                <div style="max-height:500px; overflow-y:auto;">
                    ${reportsHtml}
                </div>
                <div style="margin-top:20px; text-align:right;">
                    <button onclick="window.closeDashboard()" style="padding:8px 16px;">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(dashboardModal);
    };
    
    window.closeDashboard = function() {
        const dashboard = document.getElementById('dashboard-modal');
        if (dashboard) dashboard.remove();
    };
    
    window.updateReportStatus = function(reportId, newStatus) {
        const reportIndex = reports.findIndex(r => r.id === reportId);
        if (reportIndex !== -1) {
            reports[reportIndex].status = newStatus;
            localStorage.setItem('assetReports', JSON.stringify(reports));
            window.closeDashboard();
            window.openReportsDashboard();
            alert(`Report status updated to: ${newStatus}`);
        }
    };
    
    window.zoomToReport = function(lat, lng) {
        map.setView([lat, lng], 19);
        window.closeDashboard();
    };
    
    function updateReportsCount() {
        const btn = document.getElementById('reportsDashboardBtn');
        if (btn) {
            const count = reports.length;
            btn.innerHTML = `📋 View Reports (${count})`;
        }
    }
    
    // ========================================
    // 20. EVENT LISTENERS
    // ========================================
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterAssets(this.dataset.filter);
        });
    });
    
    // Search button
    document.getElementById('searchBtn').addEventListener('click', searchAsset);
    
    // Search on Enter key
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') searchAsset();
    });
    
    // Location button
    const locateBtn = document.getElementById('locateBtn');
    if (locateBtn) {
        locateBtn.addEventListener('click', locateUser);
    }
    
    // Reset view button
    const resetViewBtn = document.getElementById('resetViewBtn');
    if (resetViewBtn) {
        resetViewBtn.addEventListener('click', resetView);
    }
    
    // Window resize handler
    window.addEventListener('resize', function() {
        setTimeout(() => {
            map.invalidateSize();
        }, 100);
    });
    
    console.log('Map initialized successfully!');
    
}); // End DOMContentLoaded