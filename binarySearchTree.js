// Classe Node pour représenter un nœud de l'arbre
class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

// Classe Tree pour l'arbre binaire de recherche
class Tree {
  constructor(array) {
    // Supprimer les doublons et trier le tableau
    const sortedArray = [...new Set(array)].sort((a, b) => a - b);
    this.root = this.buildTree(sortedArray);
  }

  // Construire un arbre binaire équilibré à partir d'un tableau trié
  buildTree(array) {
    if (array.length === 0) return null;

    const mid = Math.floor(array.length / 2);
    const node = new Node(array[mid]);

    node.left = this.buildTree(array.slice(0, mid));
    node.right = this.buildTree(array.slice(mid + 1));

    return node;
  }

  // Fonction pour afficher l'arbre de manière visuelle
  prettyPrint(node = this.root, prefix = '', isLeft = true) {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    }
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
  }

  // Insérer une valeur dans l'arbre
  insert(value, node = this.root) {
    // Si l'arbre est vide
    if (this.root === null) {
      this.root = new Node(value);
      return;
    }

    // Si on atteint une feuille
    if (node === null) {
      return new Node(value);
    }

    // Éviter les doublons
    if (value === node.data) {
      return node;
    }

    // Parcourir récursivement
    if (value < node.data) {
      node.left = this.insert(value, node.left);
    } else {
      node.right = this.insert(value, node.right);
    }

    return node;
  }

  // Trouver le nœud avec la valeur minimale (pour la suppression)
  findMin(node) {
    while (node.left !== null) {
      node = node.left;
    }
    return node;
  }

  // Supprimer une valeur de l'arbre
  deleteItem(value, node = this.root) {
    if (node === null) {
      return null;
    }

    if (value < node.data) {
      node.left = this.deleteItem(value, node.left);
    } else if (value > node.data) {
      node.right = this.deleteItem(value, node.right);
    } else {
      // Cas 1 : Nœud sans enfant ou avec un seul enfant
      if (node.left === null) {
        return node.right;
      } else if (node.right === null) {
        return node.left;
      }

      // Cas 2 : Nœud avec deux enfants
      // Trouver le successeur (plus petit nœud dans le sous-arbre droit)
      const successor = this.findMin(node.right);
      node.data = successor.data;
      node.right = this.deleteItem(successor.data, node.right);
    }

    return node;
  }

  // Trouver un nœud avec une valeur donnée
  find(value, node = this.root) {
    if (node === null || node.data === value) {
      return node;
    }

    if (value < node.data) {
      return this.find(value, node.left);
    } else {
      return this.find(value, node.right);
    }
  }

  // Parcours en largeur (level order) avec callback
  levelOrderForEach(callback) {
    if (!callback) {
      throw new Error('Une fonction de rappel est requise');
    }

    if (this.root === null) return;

    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift();
      callback(node);

      if (node.left !== null) {
        queue.push(node.left);
      }
      if (node.right !== null) {
        queue.push(node.right);
      }
    }
  }

  // Parcours en ordre (in-order: gauche, racine, droite)
  inOrderForEach(callback, node = this.root) {
    if (!callback) {
      throw new Error('Une fonction de rappel est requise');
    }

    if (node === null) return;

    this.inOrderForEach(callback, node.left);
    callback(node);
    this.inOrderForEach(callback, node.right);
  }

  // Parcours préfixe (pre-order: racine, gauche, droite)
  preOrderForEach(callback, node = this.root) {
    if (!callback) {
      throw new Error('Une fonction de rappel est requise');
    }

    if (node === null) return;

    callback(node);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
  }

  // Parcours postfixe (post-order: gauche, droite, racine)
  postOrderForEach(callback, node = this.root) {
    if (!callback) {
      throw new Error('Une fonction de rappel est requise');
    }

    if (node === null) return;

    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node);
  }

  // Calculer la hauteur d'un nœud
  height(value) {
    const node = this.find(value);
    if (node === null) return null;

    return this._calculateHeight(node);
  }

  _calculateHeight(node) {
    if (node === null) return -1;

    const leftHeight = this._calculateHeight(node.left);
    const rightHeight = this._calculateHeight(node.right);

    return Math.max(leftHeight, rightHeight) + 1;
  }

  // Calculer la profondeur d'un nœud
  depth(value) {
    return this._calculateDepth(value, this.root, 0);
  }

  _calculateDepth(value, node, currentDepth) {
    if (node === null) return null;

    if (node.data === value) return currentDepth;

    if (value < node.data) {
      return this._calculateDepth(value, node.left, currentDepth + 1);
    } else {
      return this._calculateDepth(value, node.right, currentDepth + 1);
    }
  }

  // Vérifier si l'arbre est équilibré
  isBalanced(node = this.root) {
    if (node === null) return true;

    const leftHeight = this._calculateHeight(node.left);
    const rightHeight = this._calculateHeight(node.right);

    // Vérifier la différence de hauteur et l'équilibre des sous-arbres
    if (Math.abs(leftHeight - rightHeight) <= 1 &&
        this.isBalanced(node.left) &&
        this.isBalanced(node.right)) {
      return true;
    }

    return false;
  }

  // Rééquilibrer l'arbre
  rebalance() {
    const values = [];
    
    // Collecter toutes les valeurs avec un parcours en ordre
    this.inOrderForEach((node) => {
      values.push(node.data);
    });

    // Reconstruire l'arbre avec les valeurs triées
    this.root = this.buildTree(values);
  }
}

module.exports = { Node, Tree };
