const { Tree } = require('./binarySearchTree');

// Fonction pour générer un tableau de nombres aléatoires
function generateRandomArray(size, max) {
  const array = [];
  for (let i = 0; i < size; i++) {
    array.push(Math.floor(Math.random() * max));
  }
  return array;
}

console.log('=== SCRIPT DE PILOTE - ARBRE BINAIRE DE RECHERCHE ===\n');

// 1. Créer un arbre binaire de recherche à partir de nombres aléatoires < 100
console.log('1. Création d\'un arbre avec des nombres aléatoires < 100');
const randomArray = generateRandomArray(15, 100);
console.log('Tableau initial:', randomArray);
const tree = new Tree(randomArray);
console.log('\nArbre créé:');
tree.prettyPrint();

// 2. Vérifier que l'arbre est équilibré
console.log('\n2. Vérification de l\'équilibre:');
console.log('L\'arbre est équilibré?', tree.isBalanced());

// 3. Imprimer tous les éléments dans différents ordres
console.log('\n3. Parcours de l\'arbre:');

console.log('\nParcours en largeur (level order):');
const levelOrderValues = [];
tree.levelOrderForEach((node) => levelOrderValues.push(node.data));
console.log(levelOrderValues.join(', '));

console.log('\nParcours préfixe (pre-order):');
const preOrderValues = [];
tree.preOrderForEach((node) => preOrderValues.push(node.data));
console.log(preOrderValues.join(', '));

console.log('\nParcours infixe (in-order):');
const inOrderValues = [];
tree.inOrderForEach((node) => inOrderValues.push(node.data));
console.log(inOrderValues.join(', '));

console.log('\nParcours postfixe (post-order):');
const postOrderValues = [];
tree.postOrderForEach((node) => postOrderValues.push(node.data));
console.log(postOrderValues.join(', '));

// 4. Déséquilibrer l'arbre en ajoutant plusieurs nombres > 100
console.log('\n4. Déséquilibrage de l\'arbre avec des nombres > 100:');
const largeNumbers = [101, 150, 200, 250, 300, 350, 400];
console.log('Ajout des nombres:', largeNumbers.join(', '));
largeNumbers.forEach(num => tree.insert(num));
console.log('\nArbre après insertion:');
tree.prettyPrint();

// 5. Vérifier que l'arbre est déséquilibré
console.log('\n5. Vérification du déséquilibre:');
console.log('L\'arbre est équilibré?', tree.isBalanced());

// 6. Équilibrer l'arbre
console.log('\n6. Rééquilibrage de l\'arbre:');
tree.rebalance();
console.log('Arbre rééquilibré:');
tree.prettyPrint();

// 7. Vérifier que l'arbre est équilibré
console.log('\n7. Vérification de l\'équilibre après rééquilibrage:');
console.log('L\'arbre est équilibré?', tree.isBalanced());

// 8. Imprimer tous les éléments dans différents ordres
console.log('\n8. Parcours de l\'arbre rééquilibré:');

console.log('\nParcours en largeur (level order):');
const levelOrderValues2 = [];
tree.levelOrderForEach((node) => levelOrderValues2.push(node.data));
console.log(levelOrderValues2.join(', '));

console.log('\nParcours préfixe (pre-order):');
const preOrderValues2 = [];
tree.preOrderForEach((node) => preOrderValues2.push(node.data));
console.log(preOrderValues2.join(', '));

console.log('\nParcours infixe (in-order):');
const inOrderValues2 = [];
tree.inOrderForEach((node) => inOrderValues2.push(node.data));
console.log(inOrderValues2.join(', '));

console.log('\nParcours postfixe (post-order):');
const postOrderValues2 = [];
tree.postOrderForEach((node) => postOrderValues2.push(node.data));
console.log(postOrderValues2.join(', '));

// Démonstration supplémentaire des autres méthodes
console.log('\n=== DÉMONSTRATION DES AUTRES MÉTHODES ===\n');

// Test de find
console.log('Test de la méthode find():');
const searchValue = inOrderValues2[5] || inOrderValues2[0];
const foundNode = tree.find(searchValue);
console.log(`Recherche de ${searchValue}:`, foundNode ? `Trouvé (data: ${foundNode.data})` : 'Non trouvé');

// Test de height
console.log('\nTest de la méthode height():');
console.log(`Hauteur du nœud racine (${tree.root.data}):`, tree.height(tree.root.data));
if (tree.root.left) {
  console.log(`Hauteur du nœud gauche (${tree.root.left.data}):`, tree.height(tree.root.left.data));
}

// Test de depth
console.log('\nTest de la méthode depth():');
console.log(`Profondeur du nœud racine (${tree.root.data}):`, tree.depth(tree.root.data));
if (tree.root.left && tree.root.left.left) {
  console.log(`Profondeur d'un nœud feuille (${tree.root.left.left.data}):`, tree.depth(tree.root.left.left.data));
}

// Test de deleteItem
console.log('\nTest de la méthode deleteItem():');
const valueToDelete = inOrderValues2[3] || inOrderValues2[0];
console.log(`Suppression de la valeur ${valueToDelete}:`);
tree.deleteItem(valueToDelete);
tree.prettyPrint();
console.log('L\'arbre reste équilibré après suppression?', tree.isBalanced());

console.log('\n=== FIN DU SCRIPT ===');
