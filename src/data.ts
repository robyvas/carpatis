/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, BlogPost, OutletStore, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'rulada',
    name: 'Ruladă',
    category: 'specialități',
    description: 'O ruladă apetisantă din piept și pulpe de pui atent condimentate, legată manual și afumată lent la cald.',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 185, protein: 11.4, fat: 14.3, carbs: 2.6, salt: 1.8 },
    ingredients: ['Carne de pui (pulpă și piept)', 'Sare', 'Condimente naturale', 'Usturoi'],
    smokeType: 'Lemn de fag și cireș',
    isSignature: false
  },
  {
    id: 'gusa-porc-afumata',
    name: 'Gușă porc afumată',
    category: 'afumături',
    description: 'Gușă de porc fragedă, sărată manual și afumată tradițional la cald cu lemn de fag pentru o consistență delicioasă.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 423, protein: 4.2, fat: 45.0, carbs: 0.3, salt: 2.1 },
    ingredients: ['Gușă de porc', 'Sare grunjoasă', 'Usturoi', 'Condimente tradiționale'],
    smokeType: 'Lemn de fag uscat',
    isSignature: false
  },
  {
    id: 'toba',
    name: 'Tobă',
    category: 'afumături',
    description: 'Tobă tradițională preparată din piese selecționate de porc, fierte la foc domol în aspic natural și presate după rețeta de la fabrică.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 158, protein: 14.2, fat: 10.7, carbs: 1.2, salt: 1.9 },
    ingredients: ['Carne de porc', 'Organe de porc (limbă, inimă)', 'Șorici fraged', 'Usturoi', 'Condimente'],
    smokeType: 'Neafumată, fiartă în cazan tradițional',
    isSignature: false
  },
  {
    id: 'mici-traditionali',
    name: 'Mici',
    category: 'cârnați',
    description: 'Amestec suculent de carne de porc și vită, frământat cu supă caldă de oase, usturoi proaspăt zdrobit și condimente speciale românești.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 206, protein: 13.7, fat: 15.9, carbs: 2.1, salt: 1.8 },
    ingredients: ['Carne de porc (50%)', 'Carne de vită (40%)', 'Supă de oase', 'Usturoi proaspăt', 'Sare și bicarbonat'],
    smokeType: 'Neafumat (produs proaspăt de grătar)',
    isSignature: false
  },
  {
    id: 'caltabosi',
    name: 'Caltaboși',
    category: 'afumături',
    description: 'Caltaboș tradițional preparat din măruntaie fierte lent, îmbogățite cu ceapă înăbușită dulce și orez bob rotund, după rețeta clasică bucovineană.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 282, protein: 18.6, fat: 18.7, carbs: 9.8, salt: 2.0 },
    ingredients: ['Organe de porc fierte', 'Orez', 'Ceapă caramelizată', 'Sare', 'Piper', 'Nucșoară'],
    smokeType: 'Neafumat, fiert lent în membrană naturală',
    isSignature: false
  },
  {
    id: 'salam-de-vara',
    name: 'Salam de vară',
    category: 'salamuri',
    description: 'Salam fin de vară, preparat după o metodă clasică din carne de porc și vită, condimentat delicat cu piper și usturoi.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 267, protein: 14.3, fat: 22.8, carbs: 1.2, salt: 2.2 },
    ingredients: ['Carne de porc', 'Carne de vită', 'Sare', 'Piper negru', 'Usturoi'],
    smokeType: 'Fum cald din lemn de fag',
    isSignature: false
  },
  {
    id: 'salam-bucuresti',
    name: 'Salam București',
    category: 'salamuri',
    description: 'Un salam de renume cu o consistență fină și feliere perfectă, potrivit pentru platouri festive și sandvișuri.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 268, protein: 14.4, fat: 22.8, carbs: 1.2, salt: 2.1 },
    ingredients: ['Carne de porc', 'Carne de vită', 'Slănină', 'Sare și condimente specifice'],
    smokeType: 'Lemn de fag și stejar',
    isSignature: false
  },
  {
    id: 'salam-de-porc',
    name: 'Salam de porc',
    category: 'salamuri',
    description: 'Salam savuros din carne de porc, aromă pregnantă de usturoi și boabe fine de piper, feliat perfect.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 334, protein: 15.2, fat: 29.5, carbs: 2.0, salt: 2.3 },
    ingredients: ['Carne de porc', 'Slănină tare', 'Sare', 'Usturoi local', 'Condimente naturale'],
    smokeType: 'Fum cald de fag',
    isSignature: false
  },
  {
    id: 'salam-italian',
    name: 'Salam Italian',
    category: 'salamuri',
    description: 'Salam rafinat cu specific mediteranean, realizat cu grijă în inima Bucovinei din ingrediente bine proporționate.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 203, protein: 17.4, fat: 13.3, carbs: 3.3, salt: 2.0 },
    ingredients: ['Carne de porc', 'Sare', 'Coriandru', 'Nucșoară', 'Extract de drojdie'],
    smokeType: 'Fum cald din lemn de fag',
    isSignature: false
  },
  {
    id: 'salam-rustic',
    name: 'Salam Rustic',
    category: 'salamuri',
    description: 'Salam rustic cu o aromă caldă, lejer la gust și excelent asortat cu legume de sezon și caș proaspăt.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 137, protein: 11.2, fat: 8.5, carbs: 3.8, salt: 1.8 },
    ingredients: ['Carne de porc', 'Slănină', 'Sare', 'Extract de condimente', 'Piper'],
    smokeType: 'Fum cald de fag',
    isSignature: false
  },
  {
    id: 'salam-frantuzesc',
    name: 'Salam Frantuzesc',
    category: 'salamuri',
    description: 'Salam fin și elegant de inspirație franceză, cu o consistență compactă și gust subtil de plante aromatice.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 253, protein: 16.9, fat: 19.8, carbs: 1.7, salt: 2.1 },
    ingredients: ['Carne de porc selecționată', 'Sare', 'Cimbru de munte', 'Piper alb'],
    smokeType: 'Fum lent de fag și stejar',
    isSignature: false
  },
  {
    id: 'pate-casa',
    name: 'Pate Carpatis 100 g / 200 g',
    category: 'paté',
    description: 'Un pateu mătăsos copt la abur, combinat cu unt proaspăt, ceapă înăbușită dulce și ierburi aromate sălbatice.',
    image: '/pate.jpg',
    nutrition: { calories: 122, protein: 9.0, fat: 4.5, carbs: 11.3, salt: 1.5 },
    ingredients: ['Ficat de porc (35%)', 'Slănină de porc fragedă', 'Unt proaspăt', 'Ceapă caramelizată', 'Sare și piper'],
    smokeType: 'Neafumat, copt delicat la abur',
    isSignature: false
  },
  {
    id: 'salam-de-casa',
    name: 'Salam de casă',
    category: 'salamuri',
    description: 'Salamul nostru fanion, realizat după o rețetă neschimbată din 1991. Carne de porc atent fasonată, piper negru și usturoi din belșug.',
    image: '/salamdecasa.jpg',
    nutrition: { calories: 249, protein: 16.6, fat: 19.9, carbs: 0.9, salt: 2.1 },
    ingredients: ['Carne de porc (85%)', 'Usturoi proaspăt local', 'Sare iodată', 'Piper negru', 'Condimente naturale'],
    smokeType: 'Lemn de fag uscat',
    isSignature: true
  },
  {
    id: 'salam-demisec-poiana',
    name: 'Salam Demisec',
    category: 'salamuri',
    description: 'Salam demisec de calitate deosebită, maturat la rece și zvântat timp de mai multe zile în camerele noastre tradiționale.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 248, protein: 19.4, fat: 18.0, carbs: 2.1, salt: 2.2 },
    ingredients: ['Carne de porc', 'Slănină tare', 'Maturatori naturali', 'Sare', 'Piper'],
    smokeType: 'Fum rece din lemn de stejar și fag',
    isSignature: false
  },
  {
    id: 'salam-victoria',
    name: 'Salam Victoria',
    category: 'salamuri',
    description: 'Bucăți fragede de pulpă de porc fasonată manual, înglobate într-o pastă fină și copt lent în forme specifice.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 179, protein: 13.1, fat: 13.1, carbs: 2.2, salt: 1.9 },
    ingredients: ['Pulpă de porc (70%)', 'Carne de lucru porc', 'Apă rece de izvor', 'Sare', 'Condimente'],
    smokeType: 'Fum cald din lemn de fag',
    isSignature: false
  },
  {
    id: 'parizer-vita',
    name: 'Parizer Vită',
    category: 'salamuri',
    description: 'Parizer mătăsos realizat din carne proaspătă de vită, condimentat cu nucșoară și pregătit la abur.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 248, protein: 18.4, fat: 18.4, carbs: 2.3, salt: 1.8 },
    ingredients: ['Carne proaspătă de vită (80%)', 'Sare', 'Nucșoară', 'Usturoi extract'],
    smokeType: 'Copt la abur, neafumat',
    isSignature: false
  },
  {
    id: 'salam-taranesc',
    name: 'Salam Țărănesc',
    category: 'salamuri',
    description: 'Salam tradițional cu textură mozaicată fină, condimentat cu cimbru și piper pentru un gust robust.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 170, protein: 12.3, fat: 12.3, carbs: 2.4, salt: 2.0 },
    ingredients: ['Carne de porc', 'Slănină', 'Sare', 'Cimbru uscat', 'Condimente bio'],
    smokeType: 'Fum cald din lemn de fag',
    isSignature: false
  },
  {
    id: 'sunca-presata',
    name: 'Șuncă Presată',
    category: 'specialități',
    description: 'Șuncă fină din pulpă de porc degresată, fiartă în forme sub presiune pentru o frăgezime deosebită.',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 180, protein: 13.9, fat: 11.7, carbs: 4.7, salt: 1.7 },
    ingredients: ['Pulpă de porc (88%)', 'Apă', 'Sare marină', 'Zaharuri naturale'],
    smokeType: 'Neafumată, fiartă în baie de abur',
    isSignature: false
  },
  {
    id: 'parizer-pui',
    name: 'Parizer Pui',
    category: 'salamuri',
    description: 'Un parizer fin din piept și pulpe de pui, cu o culoare plăcută și un gust delicat care place copiilor.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 318, protein: 12.2, fat: 28.7, carbs: 2.7, salt: 1.8 },
    ingredients: ['Carne de pui (peste 60%)', 'Apă', 'Sare', 'Condimente naturale', 'Mirodenii'],
    smokeType: 'Neafumat, copt lent la temperatură controlată',
    isSignature: false
  },
  {
    id: 'sunca-pui',
    name: 'Șuncă de Pui',
    category: 'specialități',
    description: 'Șuncă delicată din piept de pui proaspăt de calitate superioară, marinată cu plante aromatice de munte.',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 131, protein: 12.1, fat: 7.4, carbs: 4.1, salt: 1.6 },
    ingredients: ['Piept de pui dezosat', 'Apă', 'Sare', 'Extract de drojdie', 'Condimente bio'],
    smokeType: 'Neafumată, fiartă la formă',
    isSignature: false
  },
  {
    id: 'parizer-afumat',
    name: 'Parizer Afumat',
    category: 'salamuri',
    description: 'Parizerul nostru clasic, supus unei afumări ușoare cu lemn de cireș pentru o nuanță subtilă de fum rustic.',
    image: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 326, protein: 16.5, fat: 27.8, carbs: 2.4, salt: 1.9 },
    ingredients: ['Carne de porc', 'Sare', 'Coriandru', 'Ierburi aromate', 'Fum natural'],
    smokeType: 'Fum cald cu lemn de cireș',
    isSignature: false
  },
  {
    id: 'muschi-file',
    name: 'Mușchi File',
    category: 'specialități',
    description: 'Mușchiuleț de porc extrem de slab și fin, curățat manual și afumat cu grijă. Are o textură catifelată, un gust delicat de fum și un conținut foarte redus de grăsime.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 121, protein: 16.6, fat: 5.3, carbs: 1.6, salt: 2.0 },
    ingredients: ['Mușchi de porc (96%)', 'Sare', 'Extract de condimente', 'Boabe de muștar'],
    smokeType: 'Lemn de fag uscat de esență tare',
    isSignature: false
  },
  {
    id: 'pastrama-porc',
    name: 'Pastramă Porc',
    category: 'specialități',
    description: 'Ceafă de porc fragedă marinată în baiț bogat cu usturoi local și ierburi aromatice de munte, apoi afumată lent la rece.',
    image: '/pastrama.jpg',
    nutrition: { calories: 121, protein: 16.4, fat: 5.6, carbs: 1.2, salt: 2.2 },
    ingredients: ['Ceafă de porc fasonată', 'Usturoi proaspăt', 'Boia dulce', 'Cimbru de munte', 'Sare'],
    smokeType: 'Lemn de fag la rece (max 25°C)',
    isSignature: true
  },
  {
    id: 'muschi-montana',
    name: 'Mușchi Montana',
    category: 'specialități',
    description: 'Specialitate de munte din mușchiuleț fin de porc marinat în sos de vin roșu și copt la fum dulce.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 131, protein: 17.3, fat: 6.2, carbs: 1.5, salt: 2.1 },
    ingredients: ['Mușchi de porc', 'Sos de vin roșu', 'Sare', 'Boia dulce de ardei'],
    smokeType: 'Lemn de fag și lemn de cireș',
    isSignature: false
  },
  {
    id: 'kaizer',
    name: 'Kaizer',
    category: 'afumături',
    description: 'Piept de porc cu straturi perfect echilibrate de carne și grăsime nobilă, afumat îndelung după datina bucovineană.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 196, protein: 9.6, fat: 16.5, carbs: 2.3, salt: 2.3 },
    ingredients: ['Piept de porc cu șorici', 'Sare', 'Usturoi', 'Extracte vegetale'],
    smokeType: 'Lemn de fag și fum dens la cald',
    isSignature: false
  },
  {
    id: 'ceafa-afumata',
    name: 'Ceafă afumată',
    category: 'afumături',
    description: 'Ceafă de porc fragedă, maturată lent cu sare grunjoasă și condimente bucovinene, apoi frumos rumenită la fum.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 189, protein: 11.7, fat: 14.7, carbs: 2.4, salt: 2.2 },
    ingredients: ['Ceafă de porc', 'Sare', 'Boia de ardei dulce', 'Usturoi'],
    smokeType: 'Fum cald de fag',
    isSignature: false
  },
  {
    id: 'sunculita-taraneasca',
    name: 'Șunculiță Țărănească',
    category: 'afumături',
    description: 'Slănină căutată pentru mic dejun, asortată cu multă carne macră, condimentată manual și afumată tradițional.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 140, protein: 13.1, fat: 8.2, carbs: 3.3, salt: 2.1 },
    ingredients: ['Slănină cu straturi de carne', 'Mărar uscat', 'Sare', 'Usturoi'],
    smokeType: 'Fum cald de fag',
    isSignature: false
  },
  {
    id: 'scarita-afumata',
    name: 'Scăriță afumată',
    category: 'afumături',
    description: 'Coaste întregi de porc cu carne fragedă (scăriță), bine condimentate și afumate la rece cu fag pentru ciorbe festive.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 287, protein: 3.5, fat: 0.1, carbs: 68.0, salt: 2.4 },
    ingredients: ['Coaste de porc cu os', 'Sare iodată', 'Condimente de munte'],
    smokeType: 'Lemn de fag la rece (max 25°C)',
    isSignature: false
  },
  {
    id: 'slanina-afumata',
    name: 'Slănină afumată',
    category: 'afumături',
    description: 'Slănină groasă, densă și fragedă, frecată manual cu sare grunjoasă, usturoi local și afumată lent la rece.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 287, protein: 3.5, fat: 0.1, carbs: 68.0, salt: 2.5 },
    ingredients: ['Slănină de porc de pe spate', 'Sare mare', 'Usturoi zdrobit'],
    smokeType: 'Lemn de fag la rece',
    isSignature: false
  },
  {
    id: 'costita-afumata',
    name: 'Costiță afumată',
    category: 'afumături',
    description: 'Costiță de porc cu os cu proporție optimă de carne macră, aromatizată la cald cu fum de lemn dulce.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 196, protein: 9.6, fat: 16.5, carbs: 2.3, salt: 2.2 },
    ingredients: ['Costiță de porc', 'Sare', 'Usturoi', 'Extracte vegetale'],
    smokeType: 'Fum cald din lemn de fag',
    isSignature: false
  },
  {
    id: 'rasol-porc-afumat',
    name: 'Rasol porc afumat',
    category: 'afumături',
    description: 'Ciolan întreg de porc cu șorici rumenit, fiert lent și afumat cu fag, perfect pentru a fi gătit cu fasole sau varză.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 326, protein: 16.0, fat: 29.0, carbs: 0.3, salt: 2.1 },
    ingredients: ['Ciolan de porc', 'Sare', 'Mirodenii', 'Fum natural'],
    smokeType: 'Fum cald de fag',
    isSignature: false
  },
  {
    id: 'carnati-trandafir',
    name: 'Cârnați trandafir',
    category: 'cârnați',
    description: 'Cârnați proaspeți-afumați, pregătiți din amestec proporționat de porc și vită, afumați lent cu lemn dulce de cireș și fag.',
    image: '/carnatitrandafir.jpg',
    nutrition: { calories: 251, protein: 18.2, fat: 19.1, carbs: 1.5, salt: 1.9 },
    ingredients: ['Carne de porc (60%)', 'Carne de vită (25%)', 'Usturoi proaspăt', 'Boia dulce de ardei', 'Sare și piper'],
    smokeType: 'Lemn de fag combinat cu lemn de cireș',
    isSignature: true
  },
  {
    id: 'carnati-rustic',
    name: 'Cârnați rustic',
    category: 'cârnați',
    description: 'Cârnați rustici de porc, ideali pentru prăjit sau pregătit pe grătar la sfârșit de săptămână.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 208, protein: 13.2, fat: 15.3, carbs: 4.4, salt: 2.0 },
    ingredients: ['Carne de porc', 'Slănină', 'Sare', 'Usturoi', 'Condimente rustice'],
    smokeType: 'Fum cald de fag',
    isSignature: false
  },
  {
    id: 'carnati-taranesti',
    name: 'Cârnați Țărănesc Carpatis',
    category: 'cârnați',
    description: 'Rețeta originală a mărcii: cârnați groși de casă pregătiți manual cu mirodenii bucovinene și usturoi din belșug.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 219, protein: 16.5, fat: 16.3, carbs: 1.6, salt: 2.1 },
    ingredients: ['Carne de porc grasă și slabă', 'Usturoi local zdrobit', 'Boia dulce', 'Cimbru', 'Sare'],
    smokeType: 'Fum cald din lemn de fag',
    isSignature: false
  },
  {
    id: 'cabanos',
    name: 'Cabanos',
    category: 'cârnați',
    description: 'Cârnați subțiri, crocanți la mușcătură și uscați fin, extrem de iubiți la gustări reci sau în excursii pe munte.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 217, protein: 15.4, fat: 16.5, carbs: 1.6, salt: 2.1 },
    ingredients: ['Carne de porc', 'Carne de vită', 'Sare', 'Extracte din condimente', 'Piper alb'],
    smokeType: 'Fum cald și uscare lentă pe fag',
    isSignature: false
  },
  {
    id: 'carnati-semiafumati',
    name: 'Cârnați semiafumați',
    category: 'cârnați',
    description: 'Cârnați ușor afumați, delicioși în mâncărurile calde de post cu fasole sau pur și simplu prăjiți în tigaie.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 172, protein: 10.2, fat: 12.8, carbs: 4.1, salt: 1.9 },
    ingredients: ['Carne de porc', 'Sare', 'Mirodenii naturale', 'Coriandru'],
    smokeType: 'Lemn de fag, afumare moderată',
    isSignature: false
  },
  {
    id: 'carnati-copti-extra',
    name: 'Cârnați copți Extra',
    category: 'cârnați',
    description: 'Cârnați copți special la cuptorul pe lemne înainte de afumare, de unde prind acea aromă formidabilă și rumenire deosebită.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 333, protein: 10.9, fat: 31.4, carbs: 1.6, salt: 2.2 },
    ingredients: ['Carne de porc grasă și slabă', 'Usturoi', 'Sare', 'Condimente coapte'],
    smokeType: 'Copți în cuptor pe lemne și apoi afumați pe fag',
    isSignature: false
  },
  {
    id: 'toba-curcan',
    name: 'Tobă Curcan',
    category: 'afumături',
    description: 'Un preparat ușor din carne de curcan (pulpă și piept), fierte lent în aspic natural și asamblate după standardele noastre.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 118, protein: 12.1, fat: 6.8, carbs: 2.2, salt: 1.8 },
    ingredients: ['Carne de curcan', 'Șorici de pui/curcan', 'Usturoi proaspăt', 'Sare și piper'],
    smokeType: 'Neafumată, fiartă lent la cazan',
    isSignature: false
  },
  {
    id: 'carnati-poiana',
    name: 'Cârnați Poiana',
    category: 'cârnați',
    description: 'Cârnați delicioși de casă, semi-uscați și afumați îndelung, cu o textură densă și gust intens de mirodenii.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 272, protein: 15.2, fat: 22.7, carbs: 1.8, salt: 2.0 },
    ingredients: ['Carne de porc', 'Condimente fine', 'Sare iodată', 'Piper negru măcinat'],
    smokeType: 'Fum cald și rece din lemn de fag',
    isSignature: false
  },
  {
    id: 'carnati-gratar',
    name: 'Cârnați grătar',
    category: 'cârnați',
    description: 'Cârnați proaspeți, bine proporționați, ideali pentru o friptură zemoasă la jar sau prăjiți la foc iute în tigaie.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 199, protein: 16.2, fat: 13.5, carbs: 3.1, salt: 1.8 },
    ingredients: ['Carne de porc', 'Carne de vită', 'Condimente proaspete de grătar', 'Sare'],
    smokeType: 'Neafumat (produs destinat gătirii rapide)',
    isSignature: false
  },
  {
    id: 'cremwursti-grosi',
    name: 'Cremwurști groși',
    category: 'cârnați',
    description: 'Cremwurști consistenți din amestec de porc și vită, pregătiți în membrană naturală pentru un plus de frăgezime.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 236, protein: 15.7, fat: 18.8, carbs: 0.9, salt: 1.7 },
    ingredients: ['Carne de porc (50%)', 'Carne de vită (30%)', 'Sare', 'Nucșoară', 'Usturoi extract'],
    smokeType: 'Fum cald cu lemn de fag',
    isSignature: false
  },
  {
    id: 'cremwursti-subtiri',
    name: 'Cremwurști subțiri',
    category: 'cârnați',
    description: 'Cremwurști delicați, subțiri și extrem de gustoși, excelenți pentru fierbere rapidă în diminețile de familie.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 244, protein: 14.4, fat: 19.7, carbs: 2.3, salt: 1.7 },
    ingredients: ['Carne de porc', 'Carne de pui', 'Sare', 'Ulei de rapiță', 'Extracte aromatice'],
    smokeType: 'Fum cald cu lemn de fag',
    isSignature: false
  },
  {
    id: 'cremwursti-piept-pui',
    name: 'Cremwurști piept pui',
    category: 'cârnați',
    description: 'Cremwurști excepționali, preparați dintr-un procent foarte ridicat de piept de pui curat, excelenți pentru micul dejun al copiilor.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
    nutrition: { calories: 277, protein: 11.2, fat: 24.2, carbs: 3.5, salt: 1.6 },
    ingredients: ['Piept de pui (75%)', 'Apă', 'Ulei vegetal', 'Sare marină', 'Mirodenii naturale'],
    smokeType: 'Fum cald cu lemn de cireș dulce',
    isSignature: false
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Secretele afumării artizanale: De ce folosim exclusiv lemn de fag și cireș uscat',
    slug: 'secretele-afumarii-artizanale-lemn-fag-cires',
    category: 'Meșteșug',
    date: '15 Iunie 2026',
    readTime: '5 min de citit',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    summary: 'Afumarea pe lemn de esență tare este inima gustului Carpatis. Află cum controlează maistrul nostru mezelar temperatura, densitatea fumului și fluxul de aer în afumătorile tradiționale de cărămidă.',
    metaDescription: 'Descoperă arta afumării tradiționale pe lemn de fag și cireș la fabrica Carpatis Suceava. Secretele unui gust de neegalat, transmis din generație în generație.',
    tags: ['Afumare naturală', 'Lemn fag', 'Proces artizanal', 'Bucovina', 'Tradiție'],
    content: [
      'În lumea modernă a producției de masă, unde totul se grăbește, noi, la Carpatis, alegem să ne oprim timpul în loc. Pentru noi, fumul nu este un simplu ingredient chimic adăugat din sticluțe cu pulverizator. Fumul este un meșteșug viu, un element sacru pe care îl stăpânim cu răbdare încă din anul 1991 în Suceava.',
      'Inima gustului mezelurilor noastre stă în cele două esențe lemnoase pe care le selectăm manual din pădurile Bucovinei: fagul uscat și lemnul dulce de cireș. Fagul este cel care oferă baza: un fum dens, stabil, cu o temperatură constantă, care pătrunde adânc în fibrele cărnii și asigură acea conservare naturală și acel gust rustic autentic. Lemnul de cireș este secretul maistrului nostru mezelar. Adăugat în momentele cheie ale procesului, fumul de cireș învăluie produsele într-un parfum fin, ușor fructat, și le conferă o culoare de un roșu-auriu profund și irezistibil.',
      'Procesul nu este automatizat. Maistrul verifică periodic culoarea jarului și direcția cureților de aer din turnurile noastre de afumare din cărămidă. Afumarea la rece, folosită pentru specialități precum Pastrama sau Mușchiul File, durează până la 48 de ore la temperaturi stricte sub 25°C. Este un exercițiu de disciplină și respect pentru materia primă, dar rezultatul este cel pe care îl cunoașteți: mezeluri curate, tari la atingere, cu un gust profund care nu dispare după ce ai tăiat prima felie.'
    ]
  },
  {
    id: '2',
    title: 'Cum să asamblezi un platou tradițional bucovinean de charcuterie care să impresioneze oaspeții',
    slug: 'trei-retete-gustari-bucovinene-sarbatoare',
    category: 'Gastronomie',
    date: '28 Mai 2026',
    readTime: '4 min de citit',
    image: '/salamdecasa.jpg',
    summary: 'Ghid practic despre arta asocierii mezelurilor artizanale cu brânzeturi maturate, ceapă roșie de water, hrean cu sfeclă și pâine coaptă pe vatră. Tradiția bucovineană reinterpretată modern.',
    metaDescription: 'Rețete și ghiduri pentru crearea unui platou autentic de mezeluri bucovinene. Sfaturi de servire și asocieri cu vinuri din Moldova pentru momente deosebite.',
    tags: ['Platouri mezeluri', 'Sfaturi servire', 'Hrean Bucovina', 'Salam de casă', 'Rețete'],
    content: [
      'O masă în Bucovina nu este niciodată doar despre a potoli foamea; este o sărbătoare a comunității, a ospitalității și a gustului bun. Când ai musafiri, platoul de primire vorbește despre respectul pe care li-l porți. Iată cum poți transforma o simplă gustare într-o experiență gastronomică memorabilă folosind mezelurile noastre artizanale Carpatis.',
      'Baza platoului trebuie să fie contrastul de texturi și arome. Începe prin a așeza feliile subțiri, aproape translucide, de Mușchi File și Pastramă de Porc, rulate delicat. Alături, adaugă rondele mai groase de Salam de Casă Bucovinean — acesta este piesa de rezistență, cu textura sa fermă și gustul pregnant de usturoi. Pentru culoare și structură, completează cu bucăți rustice de Tobă de Casă și felii rotunde de Ruladă de Pui Aurie.',
      'Secretul unui platou reușit stă însă în acompaniament. În Bucovina, mezelurile grase cer întotdeauna ceva acru sau iute. Adaugă neapărat o barieră mică de lut cu hrean ras proaspăt amestecat cu sfeclă roșie, ceapă roșie de apă tăiată fideluță și câțiva castraveți murați în saramură de izvor. Brânza proaspătă de burduf și cașul afumat completează perfect gustul intens de fum natural. Servește totul cu pâine neagră coaptă pe vatră cu coajă groasă și cartofii fierți la abur stropiți cu unt.'
    ]
  },
  {
    id: '3',
    title: 'Istoria de familie din spatele mărcii Carpatis: Peste 30 de ani de excelență culinară',
    slug: 'povestea-de-familie-carpatis-1991',
    category: 'Tradiție',
    date: '10 Aprilie 2026',
    readTime: '6 min de citit',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
    summary: 'Cum a început călătoria noastră într-un atelier modest din Suceava în anul 1991 și cum am reușit să ne păstrăm independența și valorile de familie într-o piață dominată de giganți industriali.',
    metaDescription: 'Află povestea fabricii de mezeluri Carpatis Suceava, o afacere de familie românească de succes fondată în 1991. Valori, pasiune și rețete neschimbate.',
    tags: ['Istoric 1991', 'Afacere familie', 'Suceava', 'Meșteri mezelari', 'Calitate'],
    content: [
      'În anul 1991, când România abia învăța primii pași ai libertății economice, o familie inimoasă din Suceava punea bazele a ceea ce avea să devină Carpatis. Totul a pornit dintr-o dorință simplă dar profundă: aceea de a oferi sucevenilor mezeluri adevărate, exact așa cum se făceau în gospodăriile bucovinene înainte de industrializarea forțată. Fără adaosuri inutile de amidon, fără coloranți artificiali de sinteză, doar carne curată, sare, usturoi local și fum de lemn.',
      'Primele șarje de salam de casă și cârnați trandafir au fost făcute într-un spațiu mic, unde tatăl și fiul lucrau umăr la umăr, legând manual fiecare baton cu sfoară de cânepă și supraveghind personal cazanele de fiert și afumătorile improvizate. Vestea despre "mezelurile de la Mirăuți" s-a răspândit rapid în cartierele Sucevei prin viu grai. Oamenii stăteau la coadă nu pentru că produsele erau ieftine, ci pentru că aveau gustul cinstit pe care îl credeau pierdut.',
      'Astăzi, după mai bine de trei decenii, fabrica s-a modernizat pentru a respecta cele mai riguroase standarde europene de siguranță alimentară, însă sufletul afacerii a rămas neschimbat. Suntem în continuare o afacere de familie integrată, unde deciziile se iau în jurul mesei, nu în consilii de administrație îndepărtate. Maistrul nostru mezelar este garantul rețetelor noastre din 1991. Fiecare produs care iese din porțile fabricii noastre poartă cu mândrie girul numelui nostru și promisiunea unui gust curat, onest și profund bucovinean.'
    ]
  }
];

export const STORES: OutletStore[] = [
  {
    id: 'magazin-fabrica-suceava',
    county: 'Suceava',
    city: 'Suceava',
    address: 'Str. Mirăuți nr. 72 (Lângă Fabrica Carpatis)',
    phone: '0230 217 767',
    hours: 'Luni–Vineri: 07:00–16:00, Sâmbătă: 08:00–13:00, Duminică: Închis',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2685.297312151121!2d26.2691!3d47.6412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4734fc5ceffffff9%3A0x67396a6dfb0f7ab1!2sStrada%20Mir%C4%83u%C8%9Bi%2072%2C%20Suceava!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro'
  },
  {
    id: 'magazin-piata-suceava',
    county: 'Suceava',
    city: 'Suceava',
    address: 'Piața Centrală Suceava, Corp Nou B, Parter',
    phone: '0230 522 724',
    hours: 'Luni–Vineri: 07:30–17:00, Sâmbătă: 07:30–14:00, Duminică: Închis',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Piata%20Centrala%20Suceava%20Romania&t=&z=16&ie=UTF8&iwloc=&output=embed'
  },
  {
    id: 'magazin-botosani',
    county: 'Botoșani',
    city: 'Botoșani',
    address: 'Calea Națională nr. 48 (Vis-a-vis de Complexul Comercial)',
    phone: '0230 217 767',
    hours: 'Luni–Vineri: 08:00–17:30, Sâmbătă: 08:00–14:00, Duminică: Închis',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Calea%20Nationala%2048%2C%20Botosani%2C%20Romania&t=&z=16&ie=UTF8&iwloc=&output=embed'
  },
  {
    id: 'magazin-iasi',
    county: 'Iași',
    city: 'Iași',
    address: 'Bulevardul Alexandru cel Bun nr. 12, Bl. H4, Parter',
    phone: '0230 217 767',
    hours: 'Luni–Vineri: 08:00–19:00, Sâmbătă: 08:00–15:00, Duminică: Închis',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Bulevardul%20Alexandru%20cel%20Bun%2012%2C%20Iasi%2C%20Romania&t=&z=16&ie=UTF8&iwloc=&output=embed'
  },
  {
    id: 'magazin-neamt',
    county: 'Neamț',
    city: 'Piatra Neamț',
    address: 'Bulevardul Decebal, Bl. F6, Spațiu Comercial parter',
    phone: '0230 217 767',
    hours: 'Luni–Vineri: 08:00–18:00, Sâmbătă: 08:00–14:00, Duminică: Închis',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Bulevardul%20Decebal%20Piatra%20Neamt%20Romania&t=&z=16&ie=UTF8&iwloc=&output=embed'
  },
  {
    id: 'magazin-bacau',
    county: 'Bacău',
    city: 'Bacău',
    address: 'Strada 9 Mai nr. 22 (Lângă Piața Centrală Bacău)',
    phone: '0230 217 767',
    hours: 'Luni–Vineri: 08:00–18:00, Sâmbătă: 08:00–13:00, Duminică: Închis',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Strada%209%20Mai%2022%2C%20Bacau%2C%20Romania&t=&z=16&ie=UTF8&iwloc=&output=embed'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Maria Sandu',
    role: 'Client Fidel',
    location: 'Suceava',
    text: 'Găsesc aici gustul de odinioară, cel pe care îl știam de la bunici în copilărie la țară. Salamul de casă este excepțional și miroase a fum natural de fag, nu a arome artificiale. Se vede calitatea!',
    rating: 5
  },
  {
    id: 't2',
    name: 'Ionuț Bălănescu',
    role: 'Blogger Gastronomic',
    location: 'Iași',
    text: 'Afumătura aceea naturală pe lemn de esență tare se simte de la prima înghițitură. Produsele Carpatis nu sunt injectate cu apă, își păstrează densitatea și suculența. Mușchiul file este perfect maturat.',
    rating: 5
  },
  {
    id: 't3',
    name: 'Dragoș Vasiliu',
    role: 'Antreprenor local',
    location: 'Piatra Neamț',
    text: 'Un brand de familie din Suceava care face cinste Bucovinei noastre! Cârnații Trandafir afumați cu fag și cireș sunt nelipsiți de la grătarele noastre de weekend. Un gust curat, onest, fără chimicale.',
    rating: 5
  },
  {
    id: 't4',
    name: 'Elena Todiraș',
    role: 'Medic nutriționist',
    location: 'Botoșani',
    text: 'Apreciez foarte mult transparența valorilor nutriționale. Pentru copii cumpăr constant Rulada de pui aurie și Cremwurștii cu piept de pui. Conținutul de sare este excelent echilibrat, iar carnea este de cea mai bună calitate.',
    rating: 5
  }
];
