import { sequelize, Tree, User, Order } from "../models/index.js";

//créations des arbres
console.log("🌱 Création des arbres...");
await Tree.create({
    name: "Erable japonnais", 
    description: "L’érable est l’un des arbres les plus populaires. II en existe différentes espèces allant de l’arbre nain à croissance lente, au grand arbre.Intemporels, les érables resplendissent par leurs feuillages typiques. Leur attractivité est grande et il est parfois délicat de faire un choix tranché. Toutefois, chaque variété dispose d’attraits spécifiques",
    species: "Sapindacées",
    price: 26.99,
    stock: 43,
    photo: "https://cdn.pixabay.com/photo/2018/09/22/11/31/maple-3695060_1280.jpg"
});

await Tree.create({
    name: "Chêne pédonculé",
    description: "Le chêne pédonculé est un arbre majestueux, symbole de force et de longévité. Il est très apprécié pour son bois et son feuillage dense.",
    species: "Fagacées",
    price: 34.50,
    stock: 30,
    photo: "https://cdn.pixabay.com/photo/2017/01/29/17/36/oak-tree-2018822_1280.jpg"
});

await Tree.create({
    name: "Bouleau verruqueux",
    description: "Le bouleau est reconnaissable à son écorce blanche et ses feuilles triangulaires. Il est souvent planté pour son aspect décoratif.",
    species: "Bétulacées",
    price: 19.99,
    stock: 25,
    photo: "https://cdn.pixabay.com/photo/2020/03/03/00/12/forest-4897254_1280.jpg"
});

await Tree.create({
    name: "Tilleul à grandes feuilles",
    description: "Le tilleul est apprécié pour son ombre généreuse et ses fleurs odorantes utilisées en infusion.",
    species: "Malvacées",
    price: 22.00,
    stock: 18,
    photo: "https://cdn.pixabay.com/photo/2019/11/19/12/02/tree-4637270_1280.jpg"
});

await Tree.create({
    name: "Platane commun",
    description: "Le platane est un arbre urbain par excellence, résistant à la pollution et offrant une large ombre.",
    species: "Platanacées",
    price: 28.90,
    stock: 20,
    photo: "https://cdn.pixabay.com/photo/2022/05/10/21/55/trees-7188119_1280.jpg"
});

await Tree.create({
    name: "Frêne élevé",
    description: "Le frêne est un arbre robuste, souvent utilisé pour l’alignement des routes et la fabrication d’outils.",
    species: "Oléacées",
    price: 24.50,
    stock: 15,
    photo: "https://cdn.pixabay.com/photo/2022/05/10/11/12/tree-7186835_1280.jpg"
});

await Tree.create({
    name: "Saule pleureur",
    description: "Le saule pleureur est célèbre pour ses longues branches tombantes et sa silhouette élégante près des points d’eau.",
    species: "Salicacées",
    price: 29.99,
    stock: 12,
    photo: "https://cdn.pixabay.com/photo/2018/08/28/17/08/weeping-willow-3637978_1280.jpg"
});

await Tree.create({
    name: "Cyprès de Leyland",
    description: "Le cyprès de Leyland est un conifère à croissance rapide, idéal pour constituer des haies occultantes.",
    species: "Cupressacées",
    price: 17.80,
    stock: 40,
    photo: "https://cdn.pixabay.com/photo/2017/12/23/17/30/tree-3035599_1280.jpg"
});

await Tree.create({
    name: "Poirier commun",
    description: "Le poirier est un arbre fruitier apprécié pour ses fruits savoureux et sa floraison printanière.",
    species: "Rosacées",
    price: 23.90,
    stock: 22,
    photo: "https://cdn.pixabay.com/photo/2017/09/03/09/03/pear-2709622_1280.jpg"
});

await Tree.create({
    name: "Cerisier du Japon",
    description: "Le cerisier du Japon est célèbre pour sa floraison spectaculaire au printemps, symbole de beauté éphémère.",
    species: "Rosacées",
    price: 31.00,
    stock: 16,
    photo: "https://cdn.pixabay.com/photo/2022/04/04/02/52/cherry-blossoms-7110279_1280.jpg"
});

await Tree.create({
    name: "Marronnier d’Inde",
    description: "Le marronnier d’Inde est un arbre ornemental apprécié pour ses grandes feuilles palmées et ses fleurs en grappes.",
    species: "Hippocastanacées",
    price: 27.50,
    stock: 14,
    photo: "https://cdn.pixabay.com/photo/2016/11/19/02/21/red-buckeye-1837702_1280.jpg"
});

await Tree.create({
    name: "Sapin pectiné",
    description: "Le sapin pectiné est un conifère majestueux, souvent utilisé comme arbre de Noël.",
    species: "Pinacées",
    price: 35.00,
    stock: 10,
    photo: "https://cdn.pixabay.com/photo/2022/09/10/17/21/fir-cones-7445424_1280.jpg"
});

await Tree.create({
    name: "Olivier européen",
    description: "L’olivier est un arbre méditerranéen emblématique, symbole de paix et de longévité.",
    species: "Oléacées",
    price: 39.99,
    stock: 8,
    photo: "https://cdn.pixabay.com/photo/2018/08/02/16/28/olive-tree-3579922_1280.jpg"
});

await Tree.create({
    name: "Arbre de Judée",
    description: "L’arbre de Judée est apprécié pour sa floraison rose vif au printemps et son port élégant.",
    species: "Fabacées",
    price: 21.50,
    stock: 19,
    photo: "https://cdn.pixabay.com/photo/2015/04/15/18/47/tree-of-judea-724395_1280.jpg"
});

await Tree.create({
    name: "Magnolia à grandes fleurs",
    description: "Le magnolia est un arbre ornemental remarquable par ses grandes fleurs blanches parfumées.",
    species: "Magnoliacées",
    price: 32.00,
    stock: 13,
    photo: "https://cdn.pixabay.com/photo/2017/03/17/22/10/tulip-magnolia-2152787_1280.jpg"
});
console.log("✅ Arbres créés\n");

await sequelize.close();


