// Données géographiques du Tchad
const chadGeography = {
    "Batha": {
        prefectures: {
            "Ati": ["Ati", "Djedaa", "Koundjourou"],
            "Djedda": ["Djedda", "Am Sack", "Oum Hadjer"],
            "Fitri": ["Yao", "N'Goura", "Am Zoer"]
        }
    },
    "Borkou": {
        prefectures: {
            "Borkou": ["Borkou", "Kirdimi", "Yarda"],
            "Borkou Yala": ["Borkou Yala", "Kouba Olanga", "Yebibou"]
        }
    },
    "Chari-Baguirmi": {
        prefectures: {
            "Baguirmi": ["Massénya", "Dourbali", "Bokoro"],
            "Chari": ["N'Djamena", "Koundoul", "Lougoun"],
            "Loug Chari": ["Bousso", "Kouno", "Massenya"]
        }
    },
    "Ennedi": {
        prefectures: {
            "Ennedi Est": ["Amdjarass", "Kalait", "Bahaï"],
            "Ennedi Ouest": ["Fada", "Gouré", "Kalait"]
        }
    },
    "Guéra": {
        prefectures: {
            "Abtouyour": ["Bitkine", "Melfi", "Mongo"],
            "Barh Signaka": ["Melfi", "Mongo", "Bitkine"],
            "Guéra": ["Mongo", "Bitkine", "Melfi"]
        }
    },
    "Hadjer-Lamis": {
        prefectures: {
            "Dagana": ["Massakory", "Karal", "Kouloudia"],
            "Daru": ["Massakory", "Karal", "Kouloudia"],
            "Haraze Al Biar": ["Massakory", "Karal", "Kouloudia"]
        }
    },
    "Kanem": {
        prefectures: {
            "Kanem": ["Mao", "Nokou", "Rig Rig"],
            "Nord Kanem": ["Mao", "Nokou", "Rig Rig"]
        }
    },
    "Lac": {
        prefectures: {
            "Mamdi": ["Bol", "Liwa", "Ngouri"],
            "Wayi": ["Bol", "Liwa", "Ngouri"]
        }
    },
    "Logone-Occidental": {
        prefectures: {
            "Dodjé": ["Moundou", "Beinamar", "Gore"],
            "Guéni": ["Moundou", "Beinamar", "Gore"],
            "Lac Wey": ["Moundou", "Beinamar", "Gore"],
            "Ngourkosso": ["Moundou", "Beinamar", "Gore"]
        }
    },
    "Logone-Oriental": {
        prefectures: {
            "La Nya": ["Doba", "Bebedjia", "Gore"],
            "La Nya Pendé": ["Doba", "Bebedjia", "Gore"],
            "Kouh-Est": ["Doba", "Bebedjia", "Gore"],
            "Kouh-Ouest": ["Doba", "Bebedjia", "Gore"],
            "Monts de Lam": ["Doba", "Bebedjia", "Gore"],
            "Pendé": ["Doba", "Bebedjia", "Gore"]
        }
    },
    "Mandoul": {
        prefectures: {
            "Barh Sara": ["Koumra", "Moissala", "Bédjondo"],
            "Mandoul Occidental": ["Koumra", "Moissala", "Bédjondo"],
            "Mandoul Oriental": ["Koumra", "Moissala", "Bédjondo"]
        }
    },
    "Mayo-Kebbi-Est": {
        prefectures: {
            "Kabbia": ["Bongor", "Gounou Gaya", "Fianga"],
            "Mayo-Boneye": ["Bongor", "Gounou Gaya", "Fianga"],
            "Mayo-Lémié": ["Bongor", "Gounou Gaya", "Fianga"],
            "Mont d'Illi": ["Bongor", "Gounou Gaya", "Fianga"]
        }
    },
    "Mayo-Kebbi-Ouest": {
        prefectures: {
            "Lac Léré": ["Pala", "Léré", "Mayo-Dallah"],
            "Mayo-Dallah": ["Pala", "Léré", "Mayo-Dallah"]
        }
    },
    "Moyen-Chari": {
        prefectures: {
            "Barh Köh": ["Sarh", "Koumogo", "Kyabé"],
            "Grande Sido": ["Sarh", "Koumogo", "Kyabé"],
            "Lac Iro": ["Sarh", "Koumogo", "Kyabé"]
        }
    },
    "N'Djamena": {
        prefectures: {
            "N'Djamena": ["N'Djamena", "N'Djamena Fara", "N'Djamena Walia"]
        }
    },
    "Ouaddaï": {
        prefectures: {
            "Assoungha": ["Abéché", "Adré", "Am Zoer"],
            "Djourf Al Ahmar": ["Abéché", "Adré", "Am Zoer"],
            "Ouara": ["Abéché", "Adré", "Am Zoer"]
        }
    },
    "Salamat": {
        prefectures: {
            "Aboudeïa": ["Am Timan", "Aboudeïa", "Haraze Mangueigne"],
            "Barh Azoum": ["Am Timan", "Aboudeïa", "Haraze Mangueigne"],
            "Haraze Al Biar": ["Am Timan", "Aboudeïa", "Haraze Mangueigne"]
        }
    },
    "Sila": {
        prefectures: {
            "Djourouf Al Ahmar": ["Goz Beïda", "Koukou Angarana", "Adé"],
            "Kimiti": ["Goz Beïda", "Koukou Angarana", "Adé"]
        }
    },
    "Tandjilé": {
        prefectures: {
            "Tandjilé Est": ["Laï", "Dono Manga", "Guidari"],
            "Tandjilé Ouest": ["Laï", "Dono Manga", "Guidari"]
        }
    },
    "Tibesti": {
        prefectures: {
            "Tibesti Est": ["Bardaï", "Aouzou", "Zouar"],
            "Tibesti Ouest": ["Bardaï", "Aouzou", "Zouar"]
        }
    },
    "Wadi-Fira": {
        prefectures: {
            "Biltine": ["Biltine", "Guéréda", "Iriba"],
            "Dar Tama": ["Biltine", "Guéréda", "Iriba"],
            "Kobé": ["Biltine", "Guéréda", "Iriba"]
        }
    }
};

// Initialisation de la géographie
document.addEventListener('DOMContentLoaded', function() {
    initializeGeography();
    loadProvinces();
});

// Initialisation de la géographie
function initializeGeography() {
    // Charger les provinces dans le select
    const provinceSelect = document.getElementById('province');
    if (provinceSelect) {
        loadProvinces();
    }
}

// Charger les provinces
function loadProvinces() {
    const provinceSelect = document.getElementById('province');
    if (!provinceSelect) return;

    // Vider le select
    provinceSelect.innerHTML = '<option value="">Sélectionnez une province</option>';

    // Ajouter les provinces
    Object.keys(chadGeography).forEach(province => {
        const option = document.createElement('option');
        option.value = province;
        option.textContent = province;
        provinceSelect.appendChild(option);
    });
}

// Charger les préfectures
function loadPrefectures() {
    const provinceSelect = document.getElementById('province');
    const prefectureSelect = document.getElementById('prefecture');
    const subPrefectureSelect = document.getElementById('subPrefecture');

    if (!provinceSelect || !prefectureSelect) return;

    const selectedProvince = provinceSelect.value;
    
    // Réinitialiser les selects dépendants
    prefectureSelect.innerHTML = '<option value="">Sélectionnez une préfecture</option>';
    prefectureSelect.disabled = true;
    
    if (subPrefectureSelect) {
        subPrefectureSelect.innerHTML = '<option value="">Sélectionnez une sous-préfecture</option>';
        subPrefectureSelect.disabled = true;
    }

    if (!selectedProvince) return;

    // Charger les préfectures de la province sélectionnée
    const provinceData = chadGeography[selectedProvince];
    if (provinceData && provinceData.prefectures) {
        Object.keys(provinceData.prefectures).forEach(prefecture => {
            const option = document.createElement('option');
            option.value = prefecture;
            option.textContent = prefecture;
            prefectureSelect.appendChild(option);
        });
        prefectureSelect.disabled = false;
    }
}

// Charger les sous-préfectures
function loadSubPrefectures() {
    const provinceSelect = document.getElementById('province');
    const prefectureSelect = document.getElementById('prefecture');
    const subPrefectureSelect = document.getElementById('subPrefecture');

    if (!provinceSelect || !prefectureSelect || !subPrefectureSelect) return;

    const selectedProvince = provinceSelect.value;
    const selectedPrefecture = prefectureSelect.value;

    // Réinitialiser le select des sous-préfectures
    subPrefectureSelect.innerHTML = '<option value="">Sélectionnez une sous-préfecture</option>';
    subPrefectureSelect.disabled = true;

    if (!selectedProvince || !selectedPrefecture) return;

    // Charger les sous-préfectures
    const provinceData = chadGeography[selectedProvince];
    if (provinceData && provinceData.prefectures && provinceData.prefectures[selectedPrefecture]) {
        provinceData.prefectures[selectedPrefecture].forEach(subPrefecture => {
            const option = document.createElement('option');
            option.value = subPrefecture;
            option.textContent = subPrefecture;
            subPrefectureSelect.appendChild(option);
        });
        subPrefectureSelect.disabled = false;
    }
}

// Obtenir les données d'une province
function getProvinceData(provinceName) {
    return chadGeography[provinceName] || null;
}

// Obtenir toutes les provinces
function getAllProvinces() {
    return Object.keys(chadGeography);
}

// Obtenir les préfectures d'une province
function getPrefectures(provinceName) {
    const provinceData = chadGeography[provinceName];
    return provinceData ? Object.keys(provinceData.prefectures) : [];
}

// Obtenir les sous-préfectures d'une préfecture
function getSubPrefectures(provinceName, prefectureName) {
    const provinceData = chadGeography[provinceName];
    if (!provinceData || !provinceData.prefectures) return [];
    
    return provinceData.prefectures[prefectureName] || [];
}

// Validation de la localisation
function validateLocation(province, prefecture, subPrefecture) {
    if (!province || !chadGeography[province]) {
        return { valid: false, message: 'Province invalide' };
    }

    const provinceData = chadGeography[province];
    if (!prefecture || !provinceData.prefectures[prefecture]) {
        return { valid: false, message: 'Préfecture invalide' };
    }

    if (subPrefecture && !provinceData.prefectures[prefecture].includes(subPrefecture)) {
        return { valid: false, message: 'Sous-préfecture invalide' };
    }

    return { valid: true, message: 'Localisation valide' };
}

// Recherche géographique
function searchLocation(query) {
    const results = [];
    const lowerQuery = query.toLowerCase();

    Object.keys(chadGeography).forEach(province => {
        // Recherche dans les provinces
        if (province.toLowerCase().includes(lowerQuery)) {
            results.push({
                type: 'province',
                name: province,
                fullPath: province
            });
        }

        // Recherche dans les préfectures
        const provinceData = chadGeography[province];
        if (provinceData && provinceData.prefectures) {
            Object.keys(provinceData.prefectures).forEach(prefecture => {
                if (prefecture.toLowerCase().includes(lowerQuery)) {
                    results.push({
                        type: 'prefecture',
                        name: prefecture,
                        province: province,
                        fullPath: `${prefecture}, ${province}`
                    });
                }

                // Recherche dans les sous-préfectures
                provinceData.prefectures[prefecture].forEach(subPrefecture => {
                    if (subPrefecture.toLowerCase().includes(lowerQuery)) {
                        results.push({
                            type: 'subPrefecture',
                            name: subPrefecture,
                            prefecture: prefecture,
                            province: province,
                            fullPath: `${subPrefecture}, ${prefecture}, ${province}`
                        });
                    }
                });
            });
        }
    });

    return results;
}

// Obtenir les statistiques géographiques
function getGeographyStats() {
    const stats = {
        totalProvinces: Object.keys(chadGeography).length,
        totalPrefectures: 0,
        totalSubPrefectures: 0
    };

    Object.values(chadGeography).forEach(province => {
        if (province.prefectures) {
            stats.totalPrefectures += Object.keys(province.prefectures).length;
            
            Object.values(province.prefectures).forEach(subPrefectures => {
                stats.totalSubPrefectures += subPrefectures.length;
            });
        }
    });

    return stats;
}

// Générer un rapport géographique
function generateGeographyReport() {
    const stats = getGeographyStats();
    const report = {
        stats: stats,
        provinces: []
    };

    Object.keys(chadGeography).forEach(province => {
        const provinceData = chadGeography[province];
        const provinceReport = {
            name: province,
            prefectures: Object.keys(provinceData.prefectures || {}).length,
            subPrefectures: 0
        };

        if (provinceData.prefectures) {
            Object.values(provinceData.prefectures).forEach(subPrefectures => {
                provinceReport.subPrefectures += subPrefectures.length;
            });
        }

        report.provinces.push(provinceReport);
    });

    return report;
}

// Export des fonctions pour utilisation dans d'autres fichiers
window.Geography = {
    loadProvinces,
    loadPrefectures,
    loadSubPrefectures,
    getProvinceData,
    getAllProvinces,
    getPrefectures,
    getSubPrefectures,
    validateLocation,
    searchLocation,
    getGeographyStats,
    generateGeographyReport,
    chadGeography
};
