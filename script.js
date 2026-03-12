document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // 1. MAP INITIALIZATION
    // ========================================
    const campusCenter = {
        lat: -1.2501356060358255,
        lng: 36.8565147284929,
        zoom: 17
    };

    const map = L.map('map', {
        center: [campusCenter.lat, campusCenter.lng],
        zoom: 17,
        maxZoom: 18,
        minZoom: 14
    });

    // OpenStreetMap base layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
        minZoom: 14,
        noWrap: true
    }).addTo(map);

    setTimeout(() => {
        map.invalidateSize(true);
    }, 200);

    console.log('🗺️ Map initialized successfully');
    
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
        direction: L.layerGroup().addTo(map)  // For route lines
    };
    
    // ========================================
    // 4. SEARCH INDEX
    // ========================================
    const assetIndex = {};
    
    // ========================================
    // 5. DATA - BUILDINGS (YOUR EXISTING DATA)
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
    // 6. DATA - FOOTPATHS (YOUR EXISTING DATA)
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
    // 7. DATA - LAMPPOSTS (YOUR EXISTING DATA)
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
    // 8. DATA - BENCHES (YOUR EXISTING DATA)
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
                   <button class="direction-btn" onclick="openDirectionDialog(${building.coordinates[0][0]}, ${building.coordinates[0][1]}, '${building.name}')">
                     Get Directions
                    </button>
                    <button class="report-btn" onclick="window.openReportForm('${building.id || building.name}', 'building', ${building.coordinates[0][0]}, ${building.coordinates[0][1]})">
                        ⚠️ Report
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
    
    // ========================================
    // 10. DISPLAY FOOTPATHS
    // ========================================
    if (typeof pathData !== 'undefined' && pathData.length > 0) {
        console.log('Adding paths:', pathData.length);
        
        pathData.forEach(path => {
            L.polyline(path.coordinates, {
                color: '#cccccc',
                weight: 2.5,
                opacity: 0.7
            }).addTo(layers.paths);
        });
        
        console.log('✅ Paths added successfully!');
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
                        <button class="direction-btn" onclick="openDirectionDialog(${asset.coordinates[0]}, ${asset.coordinates[1]}, '${asset.id}')">
                            Get Directions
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
                        <button class="direction-btn" onclick="openDirectionDialog(${asset.coordinates[0]}, ${asset.coordinates[1]}, '${asset.id}')">
                         Get Directions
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
    // 13. FILTER FUNCTIONALITY
    // ========================================
    function filterAssets(filterType) {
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
    // 14. SEARCH FUNCTIONALITY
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
                        map.setView([building.coordinates[0][0], building.coordinates[0][1]], 18);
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
                map.setView([asset.coordinates[0], asset.coordinates[1]], 18);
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
                map.setView([building.coordinates[0][0], building.coordinates[0][1]], 17);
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
    // 15. LOCATION TOOLS
    // ========================================
    let userMarker = null;
    
    function locateUser() {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by this browser.");
            return;
        }
        
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                if (userMarker) map.removeLayer(userMarker);
                
                userMarker = L.marker([lat, lng], { icon: icons.user })
                    .addTo(map)
                    .bindPopup('You are here');
                
                map.setView([lat, lng], 17);
            },
            function(error) {
                alert("Location error: " + error.message);
            }
        );
    }
    
    // ========================================
    // 16. RESET VIEW FUNCTION
    // ========================================
    function resetView() {
        map.setView([campusCenter.lat, campusCenter.lng], 17);
        layers.direction.clearLayers();
        if (userMarker) {
            map.removeLayer(userMarker);
            userMarker = null;
        }
        console.log('View reset to campus center');
    }
    
    // ========================================
    // 17. REPORT FUNCTIONALITY (SIMPLIFIED)
    // ========================================
    let reports = JSON.parse(localStorage.getItem('assetReports')) || [];
    
    window.openReportForm = function(assetId, assetType, lat, lng) {
        const name = prompt("Enter your name:");
        if (!name) return;
        
        const issue = prompt("Describe the issue:");
        if (!issue) return;
        
        const report = {
            id: 'REP-' + Date.now(),
            assetId: assetId,
            assetType: assetType,
            reporterName: name,
            description: issue,
            status: 'pending',
            timestamp: new Date().toISOString()
        };
        
        reports.push(report);
        localStorage.setItem('assetReports', JSON.stringify(reports));
        alert("Report submitted!");
    };
    
    // ========================================
    // 18. MANAGEMENT LOGIN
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
                reportsBtn.innerHTML = `📋 View Reports (${reports.length})`;
            }
        } else {
            alert("Incorrect code. Access denied.");
        }
    };
    
    window.openReportsDashboard = function() {
        if (!isManagementMode) {
            alert("You must be in management mode first.");
            return;
        }
        
        let reportList = "Current Reports:\n";
        reports.forEach((r, i) => {
            reportList += `${i+1}. ${r.assetId} - ${r.status} - ${r.reporterName}\n`;
        });
        alert(reportList || "No reports");
    };
    
    // ========================================
    // 19. EVENT LISTENERS
    // ========================================
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterAssets(this.dataset.filter);
        });
    });
    
    document.getElementById('searchBtn').addEventListener('click', searchAsset);
    
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') searchAsset();
    });
    
    const locateBtn = document.getElementById('locateBtn');
    if (locateBtn) locateBtn.addEventListener('click', locateUser);
    
    const resetViewBtn = document.getElementById('resetViewBtn');
    if (resetViewBtn) resetViewBtn.addEventListener('click', resetView);
    
    window.addEventListener('resize', function() {
        setTimeout(() => map.invalidateSize(), 100);
    });

    // ========================================
    // 20. SIDEBAR TOGGLE
    // ========================================
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const closeBtn = document.getElementById('closeSidebar');

    function openSidebar() {
        if (sidebar) {
            sidebar.classList.add('open');
            if (menuToggle) menuToggle.style.display = 'none';
        }
    }

    function closeSidebar() {
        if (sidebar) {
            sidebar.classList.remove('open');
            if (menuToggle) menuToggle.style.display = 'flex';
            setTimeout(() => map.invalidateSize(), 300);
        }
    }

    if (menuToggle) menuToggle.addEventListener('click', openSidebar);
    if (closeBtn) closeBtn.addEventListener('click', closeSidebar);

    // ========================================
    // 21. DIRECTIONS WITH CANCEL OPTION
    // ========================================

    let startPoint = null;
    let endPoint = null;

    window.openDirectionDialog = function(destLat, destLng, destName) {
        endPoint = { lat: destLat, lng: destLng, name: destName };
        
        const choice = prompt(
            "Choose starting point:\n" +
            "1 - Use my current location\n" +
            "2 - Click on map\n" +
            "3 - Cancel / Clear Route\n" +
            "\nEnter 1, 2, or 3:"
        );
        
        // Option 3: Cancel and clear route
        if (choice === "3") {
            if (layers.direction) {
                layers.direction.clearLayers();
            }
            startPoint = null;
            endPoint = null;
            
            const panel = document.getElementById('directions-panel');
            if (panel) panel.style.display = 'none';
            
            map.getContainer().style.cursor = '';
            alert("✅ Route cleared");
            return;
        }
        
        if (choice === "1") {
            if (!navigator.geolocation) {
                alert("Geolocation not supported");
                return;
            }
            
            navigator.geolocation.getCurrentPosition(
                function(position) {
                    startPoint = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    drawRoute();
                },
                function(error) {
                    alert("Location error: " + error.message);
                }
            );
            
        } else if (choice === "2") {
            alert("Click anywhere on the map to set your starting point");
            map.getContainer().style.cursor = 'crosshair';
            
            map.once('click', function(e) {
                map.getContainer().style.cursor = '';
                startPoint = { lat: e.latlng.lat, lng: e.latlng.lng };
                drawRoute();
            });
        }
    };

    function drawRoute() {
        if (!startPoint || !endPoint) {
            alert("Missing start or end point");
            return;
        }
        
        layers.direction.clearLayers();
        
        const distance = calculateDistance(
            startPoint.lat, startPoint.lng,
            endPoint.lat, endPoint.lng
        );
        
        console.log("Drawing route from", startPoint, "to", endPoint);
        
        // Draw the line
        L.polyline([
            [startPoint.lat, startPoint.lng],
            [endPoint.lat, endPoint.lng]
        ], {
            color: '#ff0000',
            weight: 5,
            opacity: 1
        }).addTo(layers.direction);
        
        // Add start marker
        L.marker([startPoint.lat, startPoint.lng]).addTo(layers.direction)
            .bindPopup("Start");
        
        // Add end marker
        L.marker([endPoint.lat, endPoint.lng]).addTo(layers.direction)
            .bindPopup("Destination: " + endPoint.name);
        
        // Add distance label
        const midLat = (startPoint.lat + endPoint.lat) / 2;
        const midLng = (startPoint.lng + endPoint.lng) / 2;
        
        L.marker([midLat, midLng], {
            icon: L.divIcon({
                html: `<div style="background: white; padding: 5px 15px; border: 2px solid #ff0000; border-radius: 20px; font-weight: bold;">${Math.round(distance)}m</div>`,
                iconSize: [80, 30]
            })
        }).addTo(layers.direction);
        
        // Zoom to route
        map.fitBounds([
            [startPoint.lat, startPoint.lng],
            [endPoint.lat, endPoint.lng]
        ], { padding: [50, 50], maxZoom: 18 });
        
        // Show directions panel
        const panel = document.getElementById('directions-panel');
        if (panel) {
            const stepsDiv = document.getElementById('directions-steps');
            const distanceSpan = document.getElementById('route-distance');
            const timeSpan = document.getElementById('route-time');
            
            if (stepsDiv) {
                const time = Math.round(distance / 1.4 / 60);
                
                stepsDiv.innerHTML = `
                    <div style="padding: 12px; margin: 5px 0; background: #f8f9fa; border-left: 4px solid #ff0000; border-radius: 4px;">
                        <p><strong>📍 From:</strong> Your selected point</p>
                        <p><strong>🎯 To:</strong> ${endPoint.name}</p>
                        <p><strong>📏 Distance:</strong> ${Math.round(distance)} meters</p>
                        <p><strong>⏱️ Walking time:</strong> ${time} minute${time !== 1 ? 's' : ''}</p>
                    </div>
                `;
                
                if (distanceSpan) distanceSpan.textContent = Math.round(distance) + 'm';
                if (timeSpan) timeSpan.textContent = time + ' min';
            }
            
            panel.style.display = 'block';
        }
        
        console.log("✅ Route drawn");
    }

    
    // CLEAR ROUTE FUNCTION
    window.clearRoute = function() {
        
        if (layers.direction) {
            layers.direction.clearLayers();
            console.log("🧹 Route layers cleared");
        } else {
            console.warn("⚠️ layers.direction not found");
        }
        
        startPoint = null;
        endPoint = null;
        console.log("📍 Start and end points reset");
        
        const panel = document.getElementById('directions-panel');
        if (panel) {
            panel.style.display = 'none';
            console.log("📋 Directions panel hidden");
        }
       
        map.getContainer().style.cursor = '';
        
        const notification = document.createElement('div');
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.right = '20px';
        notification.style.background = '#e74c3c';
        notification.style.color = 'white';
        notification.style.padding = '10px 20px';
        notification.style.borderRadius = '5px';
        notification.style.zIndex = '3000';
        notification.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
        notification.style.fontWeight = 'bold';
        notification.innerHTML = '🗑️ Route cleared';
        document.body.appendChild(notification);
        
        // Remove the notification after 2 seconds
        setTimeout(() => {
            notification.remove();
        }, 2000);
        
        console.log("✅ Route successfully cleared");
    };
    document.addEventListener('DOMContentLoaded', function() {
        
        const clearBtn = document.getElementById('clearRouteBtn');
        
        if (clearBtn) {
            clearBtn.addEventListener('click', function() {
                window.clearRoute();  // Call the function
            });
            
            console.log("✅ Clear route button initialized");
        } else {
            console.warn("⚠️ Clear route button not found in HTML");
        }
    });

    document.addEventListener('keydown', function(e) {
        // Check if the pressed key is Escape
        if (e.key === 'Escape') {
            console.log("⌨️ Escape key pressed - clearing route");
            window.clearRoute();  // Call the same clear function
        }
    });

    // ========================================
    // 22. PATH ROUTING FUNCTIONS (OPTIONAL)
    // ========================================

    // Get all nodes from all paths
    function getAllPathNodes() {
        let nodes = [];
        pathData.forEach(path => {
            path.coordinates.forEach(coord => {
                nodes.push({ lat: coord[0], lng: coord[1] });
            });
        });
        return nodes;
    }

    // Find nearest node to any location
    function getNearestNode(lat, lng) {
        const nodes = getAllPathNodes();
        let nearest = null;
        let minDist = Infinity;

        nodes.forEach(node => {
            const d = calculateDistance(lat, lng, node.lat, node.lng);
            if (d < minDist) {
                minDist = d;
                nearest = node;
            }
        });
        return nearest;
    }

    // Path-based route function (optional)
    function drawPathBasedRoute() {
        if (!startPoint || !endPoint) return;
        
        layers.direction.clearLayers();
        
        const startNode = getNearestNode(startPoint.lat, startPoint.lng);
        const endNode = getNearestNode(endPoint.lat, endPoint.lng);
        
        const distance = calculateDistance(
            startPoint.lat, startPoint.lng,
            endPoint.lat, endPoint.lng
        );
        
        // Connect start to path
        L.polyline([
            [startPoint.lat, startPoint.lng],
            [startNode.lat, startNode.lng]
        ], { color: '#ff0000', weight: 5 }).addTo(layers.direction);
        
        // Follow footpaths
        pathData.forEach(path => {
            L.polyline(path.coordinates, {
                color: '#ff0000',
                weight: 4,
                opacity: 0.6
            }).addTo(layers.direction);
        });
        
        // Connect path to destination
        L.polyline([
            [endNode.lat, endNode.lng],
            [endPoint.lat, endPoint.lng]
        ], { color: '#ff0000', weight: 5 }).addTo(layers.direction);
        
        // Start marker
        L.marker([startPoint.lat, startPoint.lng])
            .addTo(layers.direction)
            .bindPopup("Start point");
        
        // Destination marker
        L.marker([endPoint.lat, endPoint.lng])
            .addTo(layers.direction)
            .bindPopup("Destination: " + endPoint.name);
        
        // Distance label
        const midLat = (startPoint.lat + endPoint.lat) / 2;
        const midLng = (startPoint.lng + endPoint.lng) / 2;
        
        L.marker([midLat, midLng], {
            icon: L.divIcon({
                html: `<div style="background:white;padding:5px 15px;border:2px solid red;border-radius:20px;font-weight:bold">${Math.round(distance)} m</div>`,
                iconSize: [80,30]
            })
        }).addTo(layers.direction);
        
        map.fitBounds([
            [startPoint.lat, startPoint.lng],
            [endPoint.lat, endPoint.lng]
        ], { padding: [50,50], maxZoom:18 });
    }

    window.closeDirectionsPanel = function() {
        const panel = document.getElementById('directions-panel');
        if (panel) panel.style.display = 'none';
    };

    // Calculate distance function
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

    console.log('✅ Map initialized successfully with working directions');
    
}); // End DOMContentLoaded