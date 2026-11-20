import { Feature } from 'ol';
import { toStringXY } from 'ol/coordinate';
import { toLonLat } from 'ol/proj';

export default function createKmlDocument(features) {
    const documentImplementation = document.implementation;

    const kmlDoc = documentImplementation.createDocument(null, null);

    for (let i = 0; i < features.length; i++) {
        const feature = features[i];

        console.log(`${feature.name}: ${feature.gsmCoordinates}`);
    }

    return kmlDoc;
}

// Добавяне на свойства към Feature, които ще улеснят работата с него
Object.defineProperty(Feature.prototype, 'name', {
    get() {
        return this.get('name');
    }
});
Object.defineProperty(Feature.prototype, 'gsmCoordinates', {
    get() {
        const coordinates = toLonLat(this.getGeometry().getCoordinates());

        return toStringXY(coordinates, 6);
    }
});
