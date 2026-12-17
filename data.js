var APP_DATA = {
  "scenes": [
    {
      "id": "0-terrasse-entree",
      "name": "Terrasse d'entrée",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.7853981633974483,
        "pitch": 0.0785398163397449,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.5315264186250244,
          "pitch": 0.471238898038469,
          "rotation": 0,
          "target": "1-salle-restaurant"
        },
        {
          "yaw": -2.9059732045705586,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "8-tente-marocaine"
        },
        {
          "yaw": 2.5132741228718345,
          "pitch": 0.471238898038469,
          "rotation": 0,
          "target": "12-toit-terrasse"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-salle-restaurant",
      "name": "Salle de restaurant",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.39269908169872414,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.8064157758141308,
          "pitch": 0.942477796076938,
          "rotation": 0,
          "target": "0-terrasse-entree"
        },
        {
          "yaw": -2.552544031041707,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "2-salle-cote-jardin"
        },
        {
          "yaw": 0.5105088062083417,
          "pitch": 0.8639379797371932,
          "rotation": 0,
          "target": "3-bar"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-salle-cote-jardin",
      "name": "Salle côté jardin",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.0,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.3141592653589796,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "1-salle-restaurant"
        },
        {
          "yaw": -1.8849555921538759,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "6-terrasse-couverte"
        },
        {
          "yaw": 2.002765316663493,
          "pitch": 0.471238898038469,
          "rotation": 0,
          "target": "5-reserve-sanitaires"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-bar",
      "name": "Bar",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.0,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -0.39269908169872414,
          "pitch": 0.8639379797371932,
          "rotation": 0,
          "target": "1-salle-restaurant"
        },
        {
          "yaw": 1.9634954084936207,
          "pitch": 0.942477796076938,
          "rotation": 0,
          "target": "4-cuisine-pro"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-cuisine-pro",
      "name": "Cuisine professionnelle",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.1780972450961724,
        "pitch": 0.0785398163397449,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.7853981633974483,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "3-bar"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-reserve-sanitaires",
      "name": "Réserve & sanitaires",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.3141592653589796,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.3141592653589796,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "2-salle-cote-jardin"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-terrasse-couverte",
      "name": "Terrasse couverte",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.39269908169872414,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.3744467859455345,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "2-salle-cote-jardin"
        },
        {
          "yaw": -2.356194490192345,
          "pitch": 0.8639379797371932,
          "rotation": 0,
          "target": "7-jardin-bar-ete"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-jardin-bar-ete",
      "name": "Jardin & bar d'été",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.0,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.6703537555513246,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "6-terrasse-couverte"
        },
        {
          "yaw": -2.2776546738526,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "9-deck-piscine"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-tente-marocaine",
      "name": "Tente marocaine",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.5707963267948966,
        "pitch": 0.1570796326794898,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.5315264186250244,
          "pitch": 0.942477796076938,
          "rotation": 0,
          "target": "0-terrasse-entree"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-deck-piscine",
      "name": "Deck piscine",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.1780972450961724,
        "pitch": 0.0785398163397449,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.2776546738526005,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "7-jardin-bar-ete"
        },
        {
          "yaw": -1.4137166941154067,
          "pitch": 0.471238898038469,
          "rotation": 0,
          "target": "10-piscine"
        },
        {
          "yaw": -0.5890486225480862,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "11-salon-piscine"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-piscine",
      "name": "Piscine",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.5707963267948966,
        "pitch": 0.19634954084936207,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -0.4319689898685964,
          "pitch": 0.31415926535897926,
          "rotation": 0,
          "target": "11-salon-piscine"
        },
        {
          "yaw": 1.3744467859455345,
          "pitch": 0.27488935718910695,
          "rotation": 0,
          "target": "9-deck-piscine"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-salon-piscine",
      "name": "Salon de la piscine",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.39269908169872414,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.7853981633974483,
          "pitch": 0.471238898038469,
          "rotation": 0,
          "target": "9-deck-piscine"
        },
        {
          "yaw": 2.748893571891069,
          "pitch": 0.471238898038469,
          "rotation": 0,
          "target": "10-piscine"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-toit-terrasse",
      "name": "Toit-terrasse",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 1.1780972450961724,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -1.0210176124166825,
          "pitch": 0.8246680715673206,
          "rotation": 0,
          "target": "0-terrasse-entree"
        },
        {
          "yaw": 1.256637061435917,
          "pitch": 0.7068583470577033,
          "rotation": 0,
          "target": "14-appt1-cuisine"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-appt1-sejour",
      "name": "Appt 1 (étage) · Séjour",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.39269908169872414,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.1780972450961724,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "14-appt1-cuisine"
        },
        {
          "yaw": -1.1780972450961724,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "15-appt1-salon"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-appt1-cuisine",
      "name": "Appt 1 · Cuisine",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.39269908169872414,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -1.4529866022852793,
          "pitch": 0.471238898038469,
          "rotation": 0,
          "target": "12-toit-terrasse"
        },
        {
          "yaw": 1.4137166941154067,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "13-appt1-sejour"
        },
        {
          "yaw": 2.081305133003238,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "18-appt1-terrasse"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-appt1-salon",
      "name": "Appt 1 · Salon",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.39269908169872414,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -0.19634954084936207,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "18-appt1-terrasse"
        },
        {
          "yaw": 0.9032078879070659,
          "pitch": 0.5105088062083413,
          "rotation": 0,
          "target": "13-appt1-sejour"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-appt1-chambre",
      "name": "Appt 1 · Chambre",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.1780972450961724,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.7671458676442586,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "13-appt1-sejour"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-appt1-coin-salon",
      "name": "Appt 1 · Coin salon",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.5707963267948966,
        "pitch": 0.0785398163397449,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.002765316663493,
          "pitch": 0.7068583470577033,
          "rotation": 0,
          "target": "13-appt1-sejour"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-appt1-terrasse",
      "name": "Appt 1 · Loggia",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.1780972450961724,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.3744467859455345,
          "pitch": 0.7068583470577033,
          "rotation": 0,
          "target": "14-appt1-cuisine"
        },
        {
          "yaw": -2.709623663721197,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "15-appt1-salon"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-studio-cuisine",
      "name": "Studio (étage) · Cuisine",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.0,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -1.3351768777756623,
          "pitch": 0.7068583470577033,
          "rotation": 0,
          "target": "22-studio-terrasse"
        },
        {
          "yaw": 1.256637061435917,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "20-studio-sejour"
        },
        {
          "yaw": 1.492256510455152,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "21-studio-salle-eau"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-studio-sejour",
      "name": "Studio · Séjour",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.0,
        "pitch": 0.0785398163397449,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.452986602285279,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "19-studio-cuisine"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "21-studio-salle-eau",
      "name": "Studio · Salle d'eau",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.7068583470577033,
        "pitch": 0.0785398163397449,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.434734306532089,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "19-studio-cuisine"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "22-studio-terrasse",
      "name": "Studio · Terrasse",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.9634954084936207,
        "pitch": 0.0785398163397449,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.9032078879070659,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "19-studio-cuisine"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "23-appt2-sejour",
      "name": "Appt 2 (RDC) · Séjour-cuisine",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.39269908169872414,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.3351768777756623,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "24-appt2-coin-nuit"
        },
        {
          "yaw": -1.9242255003237485,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "25-appt2-terrasse"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "24-appt2-coin-nuit",
      "name": "Appt 2 · Coin nuit",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.7853981633974483,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.081305133003238,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "23-appt2-sejour"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "25-appt2-terrasse",
      "name": "Appt 2 · Terrasse",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 1.7671458676442586,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.552544031041707,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "23-appt2-sejour"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "26-appt3-couloir",
      "name": "Appt 3 (RDC) · Couloir d'accès",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 1.7671458676442586,
        "pitch": 0.0785398163397449,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.6493361431346412,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "27-appt3-sejour"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "27-appt3-sejour",
      "name": "Appt 3 · Séjour",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -2.670353755551324,
        "pitch": 0.11780972450961717,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.5132741228718345,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "26-appt3-couloir"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "La Table de Tétouan - Juvignac",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
