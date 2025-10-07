var APP_DATA = {
  "scenes": [
    {
      "id": "0-360-bedroom-01",
      "name": "360-Bedroom-01",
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
        }
      ],
      "faceSize": 1000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.518863514767565,
          "pitch": 0.5182634749192196,
          "rotation": 7.0685834705770345,
          "target": "1-360-living-01"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-360-living-01",
      "name": "360-Living-01",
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
        }
      ],
      "faceSize": 1000,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.431862387747021,
          "pitch": 0.46825767852887346,
          "rotation": 11.780972450961727,
          "target": "0-360-bedroom-01"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
