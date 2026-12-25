import type photos from './images.json';
import type { Lang } from '../i18n';

export const alt: Record<keyof typeof photos, Record<Lang, string>> = {
  'hero-van': {
    es: 'Mercedes Sprinter blanca de CargaTaxi junto al mar y las palmeras',
    en: 'White CargaTaxi Mercedes Sprinter by the sea and palm trees',
    uk: 'Білий Mercedes Sprinter CargaTaxi біля моря та пальм',
    fr: 'Mercedes Sprinter blanc de CargaTaxi en bord de mer sous les palmiers',
  },
  'van-mountain': {
    es: 'Dos personas junto a la furgoneta en una carretera costera',
    en: 'Two people beside the van on a coastal road',
    uk: 'Двоє людей біля фургона на прибережній дорозі',
    fr: 'Deux personnes près du fourgon sur une route côtière',
  },
  'loading-sofa': {
    es: 'Dos operarios trasladan un sofá entre la casa y la furgoneta',
    en: 'Two movers carrying a sofa between a house and the van',
    uk: 'Двоє працівників несуть диван між будинком і фургоном',
    fr: 'Deux déménageurs portent un canapé entre la maison et le fourgon',
  },
  'customer-delivery': {
    es: 'Entrega de un paquete en la entrada de una tienda',
    en: 'Parcel handover outside a shop',
    uk: 'Передача пакунка біля магазину',
    fr: 'Remise d’un colis devant un magasin',
  },
  'furniture-packing': {
    es: 'Un operario protege un mueble de madera con film',
    en: 'A mover wrapping wooden furniture in protective film',
    uk: 'Працівник загортає дерев’яні меблі в захисну плівку',
    fr: 'Un déménageur enveloppe un meuble en bois de film protecteur',
  },
  'furniture-transport': {
    es: 'Traslado de una silla embalada y un mueble de madera',
    en: 'Movers handling a wrapped chair and wooden furniture',
    uk: 'Перенесення упакованого стільця та дерев’яних меблів',
    fr: 'Transport d’une chaise emballée et d’un meuble en bois',
  },
  'moving-fridge': {
    es: 'Dos operarios transportan un frigorífico sujeto a una carretilla',
    en: 'Two movers wheeling a fridge strapped to a trolley',
    uk: 'Двоє працівників везуть закріплений на візку холодильник',
    fr: 'Deux déménageurs déplacent un réfrigérateur sanglé sur un diable',
  },
  'warehouse-loading': {
    es: 'Carga de cajas de cartón a la salida del almacén',
    en: 'Cardboard boxes being loaded outside a warehouse',
    uk: 'Завантаження картонних коробок біля складу',
    fr: 'Chargement de cartons à la sortie d’un entrepôt',
  },
  'sofa-apartment': {
    es: 'Dos operarios llevan un sofá gris en un piso luminoso',
    en: 'Two movers carrying a grey sofa in a bright flat',
    uk: 'Двоє працівників несуть сірий диван у світлій квартирі',
    fr: 'Deux déménageurs portent un canapé gris dans un appartement lumineux',
  },
  'loading-boxes': {
    es: 'Carga de paquetes con una carretilla roja junto a la furgoneta',
    en: 'Parcels on a red trolley next to the van',
    uk: 'Завантаження коробок із червоного візка біля фургона',
    fr: 'Colis sur un diable rouge à côté du fourgon',
  },
  'van-interior': {
    es: 'Muebles, cajas y un sillón sujetos con cinchas dentro de la furgoneta',
    en: 'Furniture, boxes and an armchair held by straps inside the van',
    uk: 'Меблі, коробки та крісло зафіксовані ременями у фургоні',
    fr: 'Meubles, cartons et fauteuil sanglés dans le fourgon',
  },
  'moving-chair': {
    es: 'Dos operarios con una silla junto a las puertas traseras abiertas',
    en: 'Two movers with a chair at the open rear doors',
    uk: 'Двоє працівників зі стільцем біля відчинених задніх дверей',
    fr: 'Deux déménageurs avec une chaise devant les portes arrière ouvertes',
  },
};
